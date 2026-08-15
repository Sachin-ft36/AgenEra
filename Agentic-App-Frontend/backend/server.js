const express = require('express');
const cors = require('cors');
const http = require('http');
const { Server } = require('socket.io');
const os = require('os');
const pty = require('node-pty');
const fs = require('fs');
const path = require('path');
const { spawn } = require('child_process');
const sqlite3 = require('sqlite3').verbose();

const app = express();
app.use(cors());
app.use(express.json());

const server = http.createServer(app);
const io = new Server(server, {
  cors: { origin: '*', methods: ['GET', 'POST'] }
});

const baseWorkspaceDir = path.join(__dirname, '..', 'workspace');

// Helper to recursively get files
const getAllFiles = (dirPath, arrayOfFiles = []) => {
  if (!fs.existsSync(dirPath)) return arrayOfFiles;
  
  const files = fs.readdirSync(dirPath);

  files.forEach(function(file) {
    const fullPath = path.join(dirPath, file);
    if (fs.statSync(fullPath).isDirectory()) {
      // Check if directory is empty
      if (fs.readdirSync(fullPath).length === 0) {
        // To preserve empty directories, we add them with a trailing slash
        arrayOfFiles.push(fullPath + '/');
      } else {
        arrayOfFiles = getAllFiles(fullPath, arrayOfFiles);
      }
    } else {
      arrayOfFiles.push(fullPath);
    }
  });

  return arrayOfFiles;
};

app.get('/api/list-files', (req, res) => {
  const subjectId = req.query.subjectId || 'python';
  const subjectDir = path.join(baseWorkspaceDir, subjectId);
  
  if (!fs.existsSync(subjectDir)) {
    // Return default state
    return res.json([{ name: 'main.py', code: '# Write your code here\n' }]);
  }

  const filePaths = getAllFiles(subjectDir);
  const files = filePaths.map(filePath => {
    // Check if it's an empty folder marker
    const isFolder = filePath.endsWith('/');
    const cleanPath = isFolder ? filePath.slice(0, -1) : filePath;
    
    let relativePath = path.relative(subjectDir, cleanPath).replace(/\\/g, '/');
    if (isFolder) relativePath += '/';
    
    let code = '';
    if (!isFolder) {
      code = fs.readFileSync(cleanPath, 'utf-8');
    }
    
    return { name: relativePath, code };
  });

  if (files.length === 0) {
    return res.json([{ name: 'main.py', code: '# Write your code here\n' }]);
  }

  res.json(files);
});

app.post('/api/save-file', (req, res) => {
  const { subjectId, filename, code } = req.body;
  if (!filename) return res.status(400).send('Filename required');
  
  const subjectDir = path.join(baseWorkspaceDir, subjectId || 'python');
  
  // If it's a folder, filename will end with /
  const isFolder = filename.endsWith('/');
  const cleanFilename = isFolder ? filename.slice(0, -1) : filename;
  const filePath = path.join(subjectDir, cleanFilename);
  
  // Create parent directories if they don't exist
  const dirPath = isFolder ? filePath : path.dirname(filePath);
  if (!fs.existsSync(dirPath)) {
    fs.mkdirSync(dirPath, { recursive: true });
  }
  
  if (!isFolder) {
     fs.writeFileSync(filePath, code);
  }
  
  res.send({ success: true, path: filePath });
});

app.post('/api/delete-file', (req, res) => {
  const { subjectId, filename } = req.body;
  if (!filename) return res.status(400).send('Filename required');
  
  const subjectDir = path.join(baseWorkspaceDir, subjectId || 'python');
  const isFolder = filename.endsWith('/');
  const cleanFilename = isFolder ? filename.slice(0, -1) : filename;
  const filePath = path.join(subjectDir, cleanFilename);
  
  if (fs.existsSync(filePath)) {
     if (fs.statSync(filePath).isDirectory()) {
         fs.rmSync(filePath, { recursive: true, force: true });
     } else {
         fs.unlinkSync(filePath);
     }
  }
  res.send({ success: true });
});

app.post('/api/create-folder', (req, res) => {
  const { subjectId, foldername } = req.body;
  if (!foldername) return res.status(400).send('Foldername required');
  
  const subjectDir = path.join(baseWorkspaceDir, subjectId || 'python');
  const dirPath = path.join(subjectDir, foldername);
  
  if (!fs.existsSync(dirPath)) {
    fs.mkdirSync(dirPath, { recursive: true });
  }
  res.send({ success: true, path: dirPath });
});

app.post('/api/run-query', (req, res) => {
  const { subjectId, query, dbName = 'school.db' } = req.body;
  if (!query) return res.status(400).send('Query required');

  const subjectDir = path.join(baseWorkspaceDir, subjectId || 'python');
  if (!fs.existsSync(subjectDir)) {
    fs.mkdirSync(subjectDir, { recursive: true });
  }

  const dbPath = path.join(subjectDir, dbName);
  const db = new sqlite3.Database(dbPath, (err) => {
    if (err) return res.json({ error: err.message });
  });

  const isSelect = query.trim().toLowerCase().startsWith('select') || query.trim().toLowerCase().startsWith('pragma');
  
  if (isSelect) {
    db.all(query, [], (err, rows) => {
      db.close();
      if (err) return res.json({ error: err.message });
      res.json({ results: rows });
    });
  } else {
    db.run(query, function(err) {
      db.close();
      if (err) return res.json({ error: err.message });
      res.json({ results: [{ changes: this.changes, lastID: this.lastID }] });
    });
  }
});

app.post('/api/run-code', (req, res) => {
  const { subjectId, filename, code } = req.body;
  if (!filename) return res.status(400).send('Filename required');
  
  const subjectDir = path.join(baseWorkspaceDir, subjectId || 'python');
  if (!fs.existsSync(subjectDir)) {
    fs.mkdirSync(subjectDir, { recursive: true });
  }

  const filePath = path.join(subjectDir, filename);
  if (code !== undefined) {
    fs.writeFileSync(filePath, code);
  }

  let command = 'python';
  if (subjectId === 'javascript' || filename.endsWith('.js')) command = 'node';
  else if (filename.endsWith('.sh') || filename.endsWith('.bash')) command = 'bash';
  let args = [filePath];

  let output = '';
  let errorOutput = '';

  const child = spawn(command, args, { 
    cwd: subjectDir,
    env: { ...process.env, PYTHONIOENCODING: 'utf-8' }
  });
  let responded = false;

  const timeout = setTimeout(() => {
    if (responded) return;
    responded = true;
    child.kill();
    res.json({ output: output.trim(), error: 'Execution Timeout (exceeded 5 seconds)' });
  }, 5000);

  child.stdout.on('data', (data) => { output += data.toString(); });
  child.stderr.on('data', (data) => { errorOutput += data.toString(); });

  child.on('close', (exitCode) => {
    clearTimeout(timeout);
    if (responded) return;
    responded = true;
    res.json({
      output: output.trim(),
      error: errorOutput.trim() || (exitCode !== 0 && !output ? `Process exited with code ${exitCode}` : null)
    });
  });
});


app.post('/api/run-tests', (req, res) => {
  const { subjectId, filename, tests } = req.body;
  if (!filename || !tests || !Array.isArray(tests)) return res.status(400).send('Invalid request');
  
  const subjectDir = path.join(baseWorkspaceDir, subjectId || 'python');
  const filePath = path.join(subjectDir, filename);
  
  if (!fs.existsSync(filePath)) return res.status(404).send('File not found');
  
  const results = [];
  
  const runTest = (index) => {
    if (index >= tests.length) {
      return res.json({ results });
    }
    const test = tests[index];
    let output = '';
    
    const child = spawn(subjectId === 'python' ? 'python' : 'node', [filePath], { cwd: subjectDir });
    
    const timeout = setTimeout(() => {
      child.kill();
      results.push({ name: test.name, passed: false, error: 'Timeout - missing input?' });
      runTest(index + 1);
    }, 2000);
    
    child.stdout.on('data', (data) => { output += data.toString(); });
    child.stderr.on('data', (data) => { output += data.toString(); });
    
    child.on('close', (code) => {
      clearTimeout(timeout);
      // Remove whitespace to make checking easier if needed, but includes is fine.
      const passed = test.expected ? output.includes(test.expected) : code === 0;
      results.push({ name: test.name, passed, output: output.trim() });
      runTest(index + 1);
    });
    
    if (test.input) {
      child.stdin.write(test.input);
      child.stdin.end();
    }
  };
  
  runTest(0);
});

const shell = os.platform() === 'win32' ? 'powershell.exe' : 'bash';

io.on('connection', (socket) => {
  const subjectId = socket.handshake.query.subjectId || 'python';
  const subjectDir = path.join(baseWorkspaceDir, subjectId);
  
  if (!fs.existsSync(subjectDir)) {
    fs.mkdirSync(subjectDir, { recursive: true });
  }

  console.log(`Client connected to terminal socket: ${socket.id} in ${subjectDir}`);

  const ptyProcess = pty.spawn(shell, [], {
    name: 'xterm-color',
    cols: 80,
    rows: 24,
    cwd: subjectDir,
    env: process.env
  });

  ptyProcess.onData((data) => {
    socket.emit('terminal.incData', data);
  });

  socket.on('terminal.toTerm', (data) => {
    ptyProcess.write(data);
  });

  socket.on('terminal.resize', (size) => {
    if (size && size.cols && size.rows) {
      try {
        ptyProcess.resize(size.cols, size.rows);
      } catch (err) {}
    }
  });

  socket.on('disconnect', () => {
    console.log('Client disconnected:', socket.id);
    ptyProcess.kill();
  });
});

const PORT = 8000;
server.listen(PORT, () => {
  console.log(`Terminal Server is running on port ${PORT}`);
});
