const express = require('express');
const cors = require('cors');
const http = require('http');
const { Server } = require('socket.io');
const os = require('os');
const pty = require('node-pty');
const fs = require('fs');
const path = require('path');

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
