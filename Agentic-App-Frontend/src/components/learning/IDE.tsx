import React, { useState, useRef, useEffect } from 'react';
import Editor from '@monaco-editor/react';
import { useSearchParams } from 'react-router-dom';
import { Play, RotateCcw, Save, ChevronDown, Settings, X, BrainCircuit, BookOpen, Edit3, PanelLeftClose, PanelLeftOpen, FileCode, FileText } from 'lucide-react';
import { useLearningStore } from '../../store/useLearningStore';

import { FileExplorer } from './FileExplorer';
import { PythonEngine } from '../../engines/PythonEngine';
import { SQLEngine } from '../../engines/SQLEngine';

import { WorkspaceManager } from '../../services/WorkspaceManager';
import { AIBrainPanel } from './AIBrainPanel';
import { AIPracticeCard } from './AIPracticeCard';
import { DAY_PROJECT_SPECS } from './ProjectBriefView';

import { LinuxTerminalPanel } from './workspaces/LinuxTerminalPanel';

import { Terminal } from 'xterm';
import { FitAddon } from '@xterm/addon-fit';
import { WebglAddon } from '@xterm/addon-webgl';
import 'xterm/css/xterm.css';
import { io, Socket } from 'socket.io-client';

export const IDE: React.FC = () => {
  const [searchParams] = useSearchParams();
  const subjectId = searchParams.get('subject') || 'python';

  const { files, setFiles, activeFileIndex, setActiveFileIndex, loadingFiles, activeMissionId, activeTaskId, dayData, projectTests, setProjectTests, isAIBrainOpen, setIsAIBrainOpen, setPendingAiQuery } = useLearningStore();
  const isProjectMode = activeMissionId === 'project_mission';

  const [activeBottomTab, setActiveBottomTab] = useState<'output' | 'tests'>('output');
  const [lastRunError, setLastRunError] = useState<string | null>(null);
  const [isSubmitting, setIsSubmitting] = useState(false);
  const [isExplorerOpen, setIsExplorerOpen] = useState(true);
  const [closedTabs, setClosedTabs] = useState<string[]>([]);

  // Automatically un-close a tab if it becomes the active file (e.g. clicked in explorer)
  useEffect(() => {
    if (files[activeFileIndex] && closedTabs.includes(files[activeFileIndex].name)) {
      setClosedTabs(prev => prev.filter(name => name !== files[activeFileIndex].name));
    }
  }, [activeFileIndex, files, closedTabs]);

  // Ctrl+B / Cmd+B keyboard shortcut to toggle Explorer, Ctrl+S for Save
  useEffect(() => {
    const handleKeyDown = (e: KeyboardEvent) => {
      if ((e.ctrlKey || e.metaKey) && e.key.toLowerCase() === 'b') {
        e.preventDefault();
        setIsExplorerOpen(prev => !prev);
      }
      if ((e.ctrlKey || e.metaKey) && e.key.toLowerCase() === 's') {
        e.preventDefault();
        if (files[activeFileIndex]) {
          WorkspaceManager.setWorkspaceScope(subjectId);
          WorkspaceManager.saveFile(files[activeFileIndex].name, files[activeFileIndex].code);
        }
      }
    };
    window.addEventListener('keydown', handleKeyDown);
    return () => window.removeEventListener('keydown', handleKeyDown);
  }, [files, activeFileIndex, subjectId]);

  useEffect(() => {
    const activeMission = dayData?.missions?.find((m: any) => m.id === activeMissionId);
    const activeTask = activeMission?.tasks?.find((t: any) => t.id === activeTaskId);

    const dayParam = searchParams.get('day') || 'day001';
    const dayIdParam = dayData?.id || dayParam;
    let activeDayKey = dayIdParam.toLowerCase().replace(/[^a-z0-9]/g, '');
    const dayMatch = activeDayKey.match(/^day(\d+)$/);
    if (dayMatch) {
      activeDayKey = `day${dayMatch[1].padStart(3, '0')}`;
    }

    // Crucial: Set the backend scope to the current day (e.g., day001)
    WorkspaceManager.setWorkspaceScope(activeDayKey);

    let missionFolder = 'python';
    if (activeMission?.icon) {
      missionFolder = activeMission.icon === 'python' ? 'python' : (activeMission.icon === 'dsa' ? 'dsa' : activeMission.icon);
    } else if (activeMissionId?.includes('dsa')) {
      missionFolder = 'dsa';
    } else if (activeMissionId?.includes('sql')) {
      missionFolder = 'sql';
    } else if (subjectId === 'js') {
      missionFolder = 'js';
    }

    // File structure is now scoped INSIDE the day's isolated workspace
    const folderName = `${missionFolder}`;

    if (activeMissionId === 'project_mission') {
      const projName = activeTask?.projectName || activeTask?.projectDetails?.title || activeTask?.title?.replace(/^[0-9️⃣🔟1️⃣2️⃣3️⃣4️⃣5️⃣6️⃣7️⃣8️⃣9️⃣\s\.\-—:_⭐]+/gu, '').trim() || "Core Project";
      const nameLower = projName.toLowerCase();
      const isNumberAnalyzer = nameLower.includes('number') || nameLower.includes('analyzer');

      let coreProjectStarter = activeTask?.starterCode;

      if (!coreProjectStarter) {
        coreProjectStarter = `# ${projName}\n`;
      }

      const fileExt = subjectId === 'js' ? '.js' : (subjectId === 'sql' ? '.sql' : '.py');
      const currentFiles = useLearningStore.getState().files;
      const targetName = `${folderName}/miniproject${fileExt}`;

      const checkName = activeDayKey === 'day008' ? `${folderName}/main.py` : targetName;
      const existingIdx = currentFiles.findIndex(f => f.name === checkName);

      if (existingIdx !== -1) {
        setActiveFileIndex(existingIdx);
      } else {
        if (activeDayKey === 'day008') {
          // Initialize Day 8 with multiple files for full stack
          setFiles([
            ...currentFiles,
            { name: `${folderName}/main.py`, code: coreProjectStarter },
            { name: `${folderName}/students.json`, code: '{\n  "101": {"name": "Sachin", "marks": 95},\n  "102": {"name": "Amit", "marks": 88}\n}' },
            { name: `${folderName}/ranking.sql`, code: '-- Advanced Bonus: Implement SQL Ranking here\n-- Use ROW_NUMBER(), RANK(), and DENSE_RANK()\n\nSELECT * FROM students;\n' },
            { name: `${folderName}/api_test.sh`, code: '# Advanced Bonus: Test API using cURL\n# Ensure you write standard curl GET/POST commands\n\ncurl -X GET http://localhost:8000/students\n' }
          ]);
          setActiveFileIndex(currentFiles.length); // Focus main.py
        } else {
          setFiles([...currentFiles, { name: targetName, code: coreProjectStarter }]);
          setActiveFileIndex(currentFiles.length);
        }
      }

      if (activeTask?.tests && activeTask.tests.length > 0) {
        setProjectTests(activeTask.tests);
      } else if (isNumberAnalyzer) {
        setProjectTests([
          { name: 'Test 1: Enter & Parse Numbers', input: '1\n10 25 18 25 42 7\n10\n', expected: 'Loaded 6 numbers', status: 'Pending', color: '#eab308' },
          { name: 'Test 2: Display All Numbers', input: '1\n10 25 18 25 42 7\n2\n10\n', expected: '10, 25, 18, 25, 42, 7', status: 'Pending', color: '#eab308' },
          { name: 'Test 3: Find Maximum Value', input: '1\n10 25 18 25 42 7\n3\n10\n', expected: '42', status: 'Pending', color: '#eab308' },
          { name: 'Test 4: Find Minimum Value', input: '1\n10 25 18 25 42 7\n4\n10\n', expected: '7', status: 'Pending', color: '#eab308' },
          { name: 'Test 5: Calculate Average', input: '1\n10 25 18 25 42 7\n5\n10\n', expected: '21.16', status: 'Pending', color: '#eab308' },
          { name: 'Test 6: Filter Even & Odd Numbers', input: '1\n10 25 18 25 42 7\n6\n7\n10\n', expected: 'Evens: 10, 18, 42 | Odds: 25, 25, 7', status: 'Pending', color: '#eab308' },
          { name: 'Test 7: Search Number Index Position', input: '1\n10 25 18 25 42 7\n8\n25\n10\n', expected: 'Found at Position(s): 2, 4', status: 'Pending', color: '#eab308' },
          { name: 'Test 8: Check Duplicate Numbers', input: '1\n10 25 18 25 42 7\n9\n10\n', expected: 'Duplicates: 25', status: 'Pending', color: '#eab308' },
          { name: 'Test 9: Exit Program Gracefully', input: '10\n', expected: 'Thank You', status: 'Pending', color: '#eab308' },
        ]);
      } else {
        const dayIdParam = dayData?.id || searchParams.get('day') || 'day003';
        let activeDayKey = dayIdParam.toLowerCase().replace(/[^a-z0-9]/g, '');
        const dayMatch = activeDayKey.match(/^day(\d+)$/);
        if (dayMatch) {
          activeDayKey = `day${dayMatch[1].padStart(3, '0')}`;
        }
        const spec = DAY_PROJECT_SPECS[activeDayKey];

        const reqs = (spec?.requirements) || activeTask?.projectDetails?.requirements || [
          "Take user input properly",
          "Execute core logic",
          "Handle basic edge cases",
          "Exit gracefully"
        ];
        setProjectTests(reqs.map((r: string, idx: number) => ({
          name: `Test ${idx + 1}: ${r.split(':')[0]}`,
          input: '',
          expected: 'Pass',
          status: 'Pending',
          color: '#eab308'
        })));
      }
    } else {
      // Regular Task Mode: Load task-specific code & tests
      const rawTitle = activeTask?.title ? activeTask.title.replace(/^[0-9️⃣🔟1️⃣2️⃣3️⃣4️⃣5️⃣6️⃣7️⃣8️⃣9️⃣\s\.\-—:_⭐🚀⚡🎯💡✨🔥🏆📌📚⚙️🛠️]+/gu, '').replace(/^[^\w\s]+/u, '').trim() : 'Task';

      let fileExt = '.py';
      let commentPrefix = '#';
      if (activeMissionId === 'sql_mission' || subjectId === 'sql' || activeMissionId?.includes('sql')) {
        fileExt = '.sql';
        commentPrefix = '--';
      } else if (activeMissionId === 'git_ai_mission' || activeMissionId?.includes('linux') || subjectId === 'git' || subjectId === 'linux') {
        fileExt = '.sh';
        commentPrefix = '#';
      } else if (subjectId === 'js' || activeMissionId?.includes('js')) {
        fileExt = '.js';
        commentPrefix = '//';
      }
      
      // Force Python for python missions regardless of subjectId in URL
      if (activeMissionId?.includes('python') || activeMissionId?.includes('dsa') || activeMissionId?.includes('project')) {
         fileExt = '.py';
         commentPrefix = '#';
      }

      const isPractice = activeMissionId?.includes('practice') || activeTask?.type?.includes('practice') || rawTitle.toLowerCase().includes('practice');
      let fileName = isPractice ? `${folderName}/practice${fileExt}` : `${folderName}/${rawTitle.toLowerCase().replace(/\s+/g, '_')}${fileExt}`;
      
      // Prevent creating dummy files for reading/video tasks. Route them to the main workspace file instead.
      if (activeTask?.type === 'doc' || activeTask?.type === 'video' || activeTask?.type === 'questions') {
        fileName = `${folderName}/main${fileExt}`;
      }

      let starterCode = '';
      if (activeTask?.tasks && Array.isArray(activeTask.tasks) && activeTask.tasks.length > 0) {
        const codingTasks = activeTask.tasks.filter((t: any) => {
          const lower = (t.title || t.name || '').toLowerCase();
          return !lower.includes('ai review') && !lower.includes('session summary') && !lower.includes('mission complete');
        });

        if (codingTasks.length > 0) {
          starterCode = `${commentPrefix} ${rawTitle}\n\n`;
          codingTasks.forEach((subTask: any, i: number) => {
            // eslint-disable-next-line no-misleading-character-class, no-useless-escape
            const subTitle = subTask.name ? subTask.name.replace(/^[0-9️⃣🔟1️⃣2️⃣3️⃣4️⃣5️⃣6️⃣7️⃣8️⃣9️⃣\s\.\-—:_⭐🚀⚡🎯💡✨🔥🏆📌📚⚙️🛠️]+/gu, '').trim() : `Problem ${i + 1}`;
            starterCode += `${commentPrefix} Problem ${i + 1}: ${subTitle}\n${commentPrefix} Write your code for this task below:\n\n\n`;
          });
        } else {
          starterCode = activeTask?.starterCode || `${commentPrefix} ${rawTitle}\n${commentPrefix} Write your code for this task below:\n\n`;
        }
      } else {
        starterCode = activeTask?.starterCode || `${commentPrefix} ${rawTitle}\n${commentPrefix} Write your code for this task below:\n\n`;
      }

      const currentFiles = useLearningStore.getState().files;
      const existingIdx = currentFiles.findIndex(f => f.name === fileName);

      if (existingIdx !== -1) {
        setActiveFileIndex(existingIdx);
      } else {
        setFiles([...currentFiles, { name: fileName, code: starterCode }]);
        setActiveFileIndex(currentFiles.length);
      }

      if (activeTask?.tests && activeTask.tests.length > 0) {
        setProjectTests(activeTask.tests);
      } else {
        setProjectTests([
          { name: `Test 1: ${rawTitle} Execution`, input: '', expected: 'Correct Output', status: 'Pending', color: '#eab308' },
          { name: `Test 2: ${rawTitle} Logic Check`, input: '', expected: 'Pass', status: 'Pending', color: '#eab308' }
        ]);
      }
    }
  }, [activeMissionId, activeTaskId, dayData, subjectId]);

  // Listen for 1-click "Run in Studio" from Documentation
  useEffect(() => {
    const handleLoadIDECode = (e: CustomEvent<{ code: string }>) => {
      if (e.detail && e.detail.code) {
        const newCode = e.detail.code;
        const currentFiles = useLearningStore.getState().files;

        let demoFileName = 'demo_snippet.py';
        if (subjectId === 'sql' || activeMissionId === 'sql_mission') {
          demoFileName = 'demo_snippet.sql';
        } else if (subjectId === 'js') {
          demoFileName = 'demo_snippet.js';
        }

        // Search if demo_snippet file tab already exists
        const existingIdx = currentFiles.findIndex(f => f.name === demoFileName);
        const updatedFiles = [...currentFiles];
        let targetIndex = 0;

        if (existingIdx !== -1) {
          // Update demo snippet file without overwriting user's active solution file
          updatedFiles[existingIdx] = { ...updatedFiles[existingIdx], code: newCode };
          targetIndex = existingIdx;
        } else {
          // Add a brand new separate tab for the snippet
          updatedFiles.push({ name: demoFileName, code: newCode });
          targetIndex = updatedFiles.length - 1;
        }

        const targetFileObj = updatedFiles[targetIndex];

        // Set active file tab to the separate demo snippet file
        setFiles(updatedFiles);
        setActiveFileIndex(targetIndex);

        // Pre-save to backend disk immediately
        WorkspaceManager.setWorkspaceScope(subjectId);
        WorkspaceManager.saveFile(demoFileName, newCode);

        // Instantly trigger execution for the specific demo_snippet file
        setTimeout(() => {
          handleRunCode(targetFileObj);
        }, 200);
      }
    };

    const handleSyncIDECode = (e: CustomEvent<{ code: string }>) => {
      if (e.detail && e.detail.code !== undefined) {
        const newCode = e.detail.code;
        const currentFiles = useLearningStore.getState().files;

        let demoFileName = 'demo_snippet.py';
        if (subjectId === 'sql' || activeMissionId === 'sql_mission') {
          demoFileName = 'demo_snippet.sql';
        } else if (subjectId === 'js') {
          demoFileName = 'demo_snippet.js';
        }

        const existingIdx = currentFiles.findIndex(f => f.name === demoFileName);
        const updatedFiles = [...currentFiles];
        let targetIndex = 0;

        if (existingIdx !== -1) {
          updatedFiles[existingIdx] = { ...updatedFiles[existingIdx], code: newCode };
          targetIndex = existingIdx;
        } else {
          updatedFiles.push({ name: demoFileName, code: newCode });
          targetIndex = updatedFiles.length - 1;
        }

        setFiles(updatedFiles);
        setActiveFileIndex(targetIndex);
      }
    };

    window.addEventListener('LOAD_IDE_CODE' as any, handleLoadIDECode as any);
    window.addEventListener('SYNC_IDE_CODE' as any, handleSyncIDECode as any);
    return () => {
      window.removeEventListener('LOAD_IDE_CODE' as any, handleLoadIDECode as any);
      window.removeEventListener('SYNC_IDE_CODE' as any, handleSyncIDECode as any);
    };
  }, [subjectId, activeMissionId]);

  const terminalContainerRef = useRef<HTMLDivElement | null>(null);
  const socketRef = useRef<Socket | null>(null);
  const terminalRef = useRef<Terminal | null>(null);
  const fitAddonRef = useRef<FitAddon | null>(null);
  const isCompilerRunningRef = useRef<boolean>(false);
  const [ideMessage, setIdeMessage] = useState<string | null>(null);

  useEffect(() => {
    if (ideMessage) {
      const timer = setTimeout(() => setIdeMessage(null), 4000);
      return () => clearTimeout(timer);
    }
  }, [ideMessage]);

  useEffect(() => {
    if (activeBottomTab === 'output' && terminalContainerRef.current && !terminalRef.current) {
      const term = new Terminal({
        cursorBlink: true,
        convertEol: true,
        theme: {
          background: '#070913',
          foreground: '#f8fafc',
          cursor: '#a855f7',
          black: '#0f172a',
          red: '#f87171',
          green: '#34d399',
          yellow: '#fbbf24',
          blue: '#60a5fa',
          magenta: '#c084fc',
          cyan: '#38bdf8',
          white: '#f8fafc'
        },
        fontFamily: "'Fira Code', 'JetBrains Mono', Consolas, monospace",
        fontSize: 14,
        lineHeight: 1.3
      });
      const fitAddon = new FitAddon();
      term.loadAddon(fitAddon);
      term.open(terminalContainerRef.current);

      try {
        const webgl = new WebglAddon();
        term.loadAddon(webgl);
      } catch (e) { }

      terminalRef.current = term;
      fitAddonRef.current = fitAddon;

      const socket = io('http://localhost:8000', {
        query: { subjectId: WorkspaceManager.getWorkspaceScope() }
      });
      socketRef.current = socket;

      socket.on('terminal.incData', (data) => {
        // Only write socket PTY data if clean compiler isn't executing
        if (!isCompilerRunningRef.current) {
          term.write(data);
        }
      });

      term.onData((data) => {
        socket.emit('terminal.toTerm', data);
      });

      term.attachCustomKeyEventHandler((e) => {
        // Handle Ctrl+V Paste
        if (e.ctrlKey && e.code === 'KeyV' && e.type === 'keydown') {
          navigator.clipboard.readText().then(text => {
            socket.emit('terminal.toTerm', text);
          });
          return false;
        }
        // Handle Ctrl+C Copy
        if (e.ctrlKey && e.code === 'KeyC' && e.type === 'keydown') {
          if (term.hasSelection()) {
            navigator.clipboard.writeText(term.getSelection());
            term.clearSelection();
            return false;
          }
        }
        return true;
      });

      let isMounted = true;
      const handleResize = () => {
        if (!isMounted) return;
        try {
          fitAddon.fit();
          if (socket.connected) {
            socket.emit('terminal.resize', { cols: term.cols, rows: term.rows });
          }
        } catch (e) { }
      };

      window.addEventListener('resize', handleResize);
      setTimeout(() => { if (isMounted) handleResize(); }, 100);

      return () => {
        isMounted = false;
        window.removeEventListener('resize', handleResize);
        socket.disconnect();
        term.dispose();
        terminalRef.current = null;
      };
    }
  }, [activeBottomTab, dayData?.id, searchParams.get('day')]);

  const handleRunCode = async (targetFileOverride?: { name: string; code: string } | React.MouseEvent) => {
    setActiveBottomTab('output');
    let term = terminalRef.current;
    const currentFiles = useLearningStore.getState().files;
    const currentIdx = useLearningStore.getState().activeFileIndex;

    let activeFile = currentFiles[currentIdx] || files[activeFileIndex] || { name: 'demo_snippet.py', code: '' };
    if (targetFileOverride && 'name' in targetFileOverride && typeof targetFileOverride.name === 'string') {
      activeFile = targetFileOverride as { name: string; code: string };
    }

    if (activeTaskId) {
      useLearningStore.getState().recordEvidence(activeTaskId, 'code_run', true);
    }

    if (!term) {
      if (terminalContainerRef.current) {
        term = new Terminal({
          theme: { background: 'var(--bg-panel)', foreground: '#ffffff' },
          fontFamily: "'Fira Code', 'JetBrains Mono', Consolas, monospace",
          fontSize: 14,
        });
        const fitAddon = new FitAddon();
        term.loadAddon(fitAddon);
        term.open(terminalContainerRef.current);
        terminalRef.current = term;
        fitAddonRef.current = fitAddon;
        
        try { fitAddon.fit(); } catch(e) {}
      } else {
        console.error("Terminal container not found");
        return;
      }
    }

    isCompilerRunningRef.current = true;
    term.clear();
    setLastRunError(null);
    let cmdPrefix = activeFile.name.endsWith('.js') ? 'node' : (activeFile.name.endsWith('.sh') ? 'bash' : 'python');
    if (activeFile.name.endsWith('.sql')) cmdPrefix = 'sqlite3';
    term.writeln(`\x1b[1;34m$ ${cmdPrefix} ${activeFile.name}\x1b[0m`);

    // 1. Clean Backend Compiler API execution (Zero mangled PTY text & 0 red ^C!)
    try {
      const res = await fetch('http://localhost:8000/api/run-code', {
        method: 'POST',
        headers: { 'Content-Type': 'application/json' },
        body: JSON.stringify({ subjectId: WorkspaceManager.getWorkspaceScope(), filename: activeFile.name, code: activeFile.code })
      });
      if (res.ok) {
        const data = await res.json();
        if (data.output) {
          data.output.split('\n').forEach((line: string) => term.writeln(line));
        }
        if (data.error) {
          term.writeln(`\x1b[1;31m${data.error}\x1b[0m`);
          setLastRunError(data.error);
        }
        if (!data.output && !data.error) {
          term.writeln('\x1b[90m(Program finished with no output)\x1b[0m');
        }
        setTimeout(() => { isCompilerRunningRef.current = false; }, 300);
        
        // Refresh workspace to reflect any newly generated files (e.g., .db files)
        useLearningStore.getState().refreshWorkspace();
        return;
      }
    } catch (err) {
      console.warn("Backend compiler API unavailable, falling back to in-browser compiler.");
    }

    // Custom SQL Execution logic in Terminal
    if (activeFile.name.endsWith('.sql')) {
      term.writeln(`\x1b[90m> Using Backend SQLite Engine...\x1b[0m`);
      try {
        const tables = await SQLEngine.getTables();
        if (activeFile.code.toLowerCase().includes('students') && !tables.some(t => t.name === 'students')) {
          await SQLEngine.execute("CREATE TABLE students (roll_no INTEGER, name TEXT, marks INTEGER, department TEXT);");
          await SQLEngine.execute("INSERT INTO students VALUES (101, 'Sachin', 95, 'CS'), (102, 'Amit', 88, 'IT'), (103, 'Riya', 95, 'CS'), (104, 'Ankit', 80, 'IT');");
        }

        const sqlResult = await SQLEngine.execute(activeFile.code);
        if (sqlResult.error) {
           term.writeln(`\x1b[1;31mSQL Error: ${sqlResult.error}\x1b[0m`);
           setLastRunError(sqlResult.error);
        } else if (sqlResult.rows && sqlResult.rows.length > 0) {
           term.writeln(`\x1b[32mQuery successful. Returned ${sqlResult.rows.length} rows.\x1b[0m`);
           const cols = Object.keys(sqlResult.rows[0]);
           term.writeln(`\x1b[1;36m${cols.join('\t|\t')}\x1b[0m`);
           term.writeln(`\x1b[90m${'-'.repeat(cols.length * 15)}\x1b[0m`);
           sqlResult.rows.slice(0, 20).forEach((row: any) => {
              term.writeln(cols.map(c => row[c]).join('\t|\t'));
           });
        } else {
           term.writeln(`\x1b[32mQuery executed successfully. (0 rows returned)\x1b[0m`);
        }
      } catch (err: any) {
        term.writeln(`\x1b[1;31mExecution Error: ${err.message}\x1b[0m`);
      }
      setTimeout(() => { isCompilerRunningRef.current = false; }, 300);
      return;
    }


    // 2. In-browser Python/JS compiler execution fallback
    const handleTerminalInput = async (promptText: string) => {
      return new Promise<string>((resolve) => {
        term!.write(promptText);
        let inputStr = '';
        const disposable = term!.onData((data) => {
          if (data === '\r') {
            term!.writeln('');
            disposable.dispose();
            resolve(inputStr);
          } else if (data === '\x7F') { // backspace
            if (inputStr.length > 0) {
              inputStr = inputStr.slice(0, -1);
              term!.write('\b \b');
            }
          } else {
            inputStr += data;
            term!.write(data);
          }
        });
      });
    };

    let result = activeFile.name.endsWith('.js')
      ? PythonEngine.executeJS(activeFile.code)
      : await PythonEngine.executePython(activeFile.code, handleTerminalInput);

    if (result.output) {
      result.logs.forEach(line => term.writeln(line));
    } else if (!result.error) {
      term.writeln('\x1b[90m(Program finished with no output)\x1b[0m');
    }

    if (result.error) {
      term.writeln(`\x1b[1;31m${result.error}\x1b[0m`);
      setLastRunError(result.error);
    }

    setTimeout(() => { isCompilerRunningRef.current = false; }, 300);
  };

  const handleSubmitCode = async () => {
    if (isSubmitting) return;

    setIsSubmitting(true);

    // Execute code first
    await handleRunCode();

    // Set status to Running for all test cases
    setProjectTests((prev: any[]) => prev.map((t: any) => ({ ...t, status: 'Running', color: '#3b82f6' })));

    setTimeout(() => {
      const activeFile = files[activeFileIndex] || { code: '' };
      const code = activeFile.code || '';

      setProjectTests((prev: any[]) => {
        const newTests = prev.map((t: any, idx: number) => {
        let passed = false;

        if (isProjectMode) {
          const dayIdParam = dayData?.id || (typeof window !== 'undefined' ? new URLSearchParams(window.location.search).get('day') : '') || 'day003';
          let activeDayKey = dayIdParam.toLowerCase().replace(/[^a-z0-9]/g, '');
          const dayMatch = activeDayKey.match(/^day(\d+)$/);
          if (dayMatch) {
            activeDayKey = `day${dayMatch[1].padStart(3, '0')}`;
          }

          if (activeDayKey === 'day008') {
            // Day 008: Student Performance & Ranking Analytics System (Core 6 Requirements)
            const cLower = code.toLowerCase();
            if (idx === 0) passed = cLower.includes('global') && (cLower.includes('count') || cLower.includes('operation'));
            else if (idx === 1) passed = cLower.includes('students = {}') || cLower.includes('dict()') || cLower.includes('{') || code.includes('students');
            else if (idx === 2) passed = cLower.includes('del ') || cLower.includes('.pop') || cLower.includes('.update');
            else if (idx === 3) passed = cLower.includes('rank') || cLower.includes('sort') || cLower.includes('lambda');
            else if (idx === 4) passed = cLower.includes('if') && (cLower.includes('>') || cLower.includes('<') || cLower.includes('len') || cLower.includes('in students'));
            else if (idx === 5) passed = cLower.includes('import json') || cLower.includes('json.dump') || cLower.includes('json.load');
            else passed = code.trim().length > 50;
          } else {
            // Default (Day 005 CLI Number Analyzer)
            const hasMenu = code.includes('display_menu') || code.includes('Number Analyzer') || code.includes('10.');
            const hasInput = code.includes('input(') || code.includes('.split()');
            const hasMaxMin = code.includes('max(') || code.includes('min(') || code.includes('>');
            const hasAvg = code.includes('sum(') || code.includes('/') || code.includes('avg');
            const hasEvenOdd = code.includes('% 2') || code.includes('even') || code.includes('odd');
            const hasSearch = code.includes('enumerate') || code.includes('find') || code.includes('index') || code.includes('search');
            const hasDuplicates = code.includes('set(') || code.includes('in seen') || code.includes('duplicate');
            const hasExit = code.includes('break') || code.includes('exit') || code.includes('10');

            if (idx === 0) passed = hasInput && hasMenu;
            else if (idx === 1) passed = hasInput && (code.includes('print') || code.includes('for'));
            else if (idx === 2) passed = hasMaxMin;
            else if (idx === 3) passed = hasMaxMin;
            else if (idx === 4) passed = hasAvg;
            else if (idx === 5) passed = hasEvenOdd;
            else if (idx === 6) passed = hasSearch;
            else if (idx === 7) passed = hasDuplicates;
            else if (idx === 8) passed = hasExit;
            else passed = code.trim().length > 50;
          }
        } else {
          // Verify code for regular task
          const hasCode = code.trim().length > 20;
          const noPlaceholderPass = !code.includes('Write your code for this task below:\n\n\n');
          passed = hasCode && noPlaceholderPass;
        }

        const newTest = {
          ...t,
          status: passed ? 'Passed' : 'Failed',
          color: passed ? '#10b981' : '#ef4444'
        };
        return newTest;
      });
      
      // If all tests pass, mark task as completed (if not using strict evidence check)
      const allPassed = newTests.every(t => t.status === 'Passed');
      if (allPassed && activeTaskId) {
        useLearningStore.getState().recordEvidence(activeTaskId, 'tests_passed', true);
        useLearningStore.getState().toggleTaskCompleted(activeTaskId, 100);
      }
      
      return newTests;
    });
    setIsSubmitting(false);
  }, 800);
  };

  const handleReset = () => {
    const defaultCode = "# Write your code here\nprint(\"Hello, World!\")";
    const newFiles = [...files];
    if (newFiles[activeFileIndex]) {
      newFiles[activeFileIndex].code = defaultCode;
      setFiles(newFiles);
    }
    if (terminalRef.current) {
      terminalRef.current.clear();
      terminalRef.current.writeln('\x1b[1;32mPython 3.11.4 Environment (Reset)\x1b[0m\r\n');
    }
  };
  const handleAiHint = () => {
    const currentCode = files[activeFileIndex]?.code || '';
    const activeMission = dayData?.missions?.find((m: any) => m.id === activeMissionId);
    const activeTask = activeMission?.tasks?.find((t: any) => t.id === activeTaskId) || activeMission?.tasks?.[0];
    // eslint-disable-next-line no-misleading-character-class, no-useless-escape
    const projName = activeTask?.projectName || activeTask?.projectDetails?.title || activeTask?.title?.replace(/^[0-9️⃣🔟1️⃣2️⃣3️⃣4️⃣5️⃣6️⃣7️⃣8️⃣9️⃣\s\.\-—:_⭐]+/gu, '').trim() || "Core Project";

    let starterCode = activeTask?.starterCode;
    if (!starterCode) {
      starterCode = `# ${projName}\n`;
    }

    if (currentCode.trim() === starterCode.trim() || currentCode.trim() === '') {
      setIdeMessage("Please try writing some code yourself first before asking for a hint! Give it your best shot.");
      return;
    }

    const unpassedTestIndex = projectTests.findIndex(t => t.status !== 'Passed');
    const requirements = activeTask?.projectDetails?.requirements || [];
    const currentReq = (unpassedTestIndex >= 0 && unpassedTestIndex < requirements.length)
      ? requirements[unpassedTestIndex]
      : "the current project steps";

    setIsAIBrainOpen(true);
    setPendingAiQuery(`I am working on this requirement: "${currentReq}". I've tried writing some code but I'm stuck. Can you analyze my code and give me a small hint on what to do next? Please ONLY give a conceptual hint, DO NOT give the direct answer or full solution code.`);
  };

  const handleExplainError = () => {
    if (!lastRunError) {
      setIdeMessage("No error found in the last run! Try running your code first to see if it generates an error.");
      return;
    }
    setIsAIBrainOpen(true);
    setPendingAiQuery(`I am getting this error when I run my code:\n\n\`\`\`\n${lastRunError}\n\`\`\`\n\nCan you explain what this error means conceptually and how I might fix it? Please don't just give the solution code, guide me to it.`);
  };

  return (
    <>
      <div style={{ position: 'relative', flex: 1, display: 'flex', background: 'var(--bg-panel)', borderRadius: '12px', border: '1px solid #333', overflow: 'hidden', minWidth: 0, maxWidth: '100%', zoom: 0.8 }}>

        <div style={{ flex: 1, display: 'flex', minWidth: 0 }}>
          <FileExplorer isExplorerOpen={isExplorerOpen} setIsExplorerOpen={setIsExplorerOpen} />

          <div style={{ flex: 1, display: 'flex', flexDirection: 'column', overflow: 'hidden', minWidth: 0 }}>
            <div style={{ display: 'flex', alignItems: 'center', justifyContent: 'space-between', padding: '0 20px', height: '50px', borderBottom: 'none', background: '#252526', overflowX: 'auto', overflowY: 'hidden', minHeight: '50px' }}>
              <div style={{ display: 'flex', alignItems: 'center', gap: '15px', height: '100%', minWidth: 0 }}>
                {/* VS Code Explorer Toggle Icon */}
                <div
                  onClick={() => setIsExplorerOpen(!isExplorerOpen)}
                  style={{
                    cursor: 'pointer',
                    width: '28px',
                    height: '28px',
                    borderRadius: '6px',
                    display: 'flex',
                    alignItems: 'center',
                    justifyContent: 'center',
                    background: isExplorerOpen ? 'rgba(168, 85, 247, 0.15)' : 'rgba(255,255,255,0.05)',
                    border: isExplorerOpen ? '1px solid rgba(168, 85, 247, 0.3)' : '1px solid rgba(255,255,255,0.08)',
                    transition: 'all 0.2s ease'
                  }}
                  title={isExplorerOpen ? "Hide File Explorer (Ctrl+B)" : "Show File Explorer (Ctrl+B)"}
                >
                  {isExplorerOpen ? <PanelLeftClose size={15} color="#d8b4fe" /> : <PanelLeftOpen size={15} color="#a1a1aa" />}
                </div>

                {isProjectMode ? (
                  <div style={{ display: 'flex', alignItems: 'center', color: '#fff', fontWeight: 600, fontSize: '0.9rem', gap: '8px' }}>
                    <span style={{ color: '#a1a1aa' }}>&lt;/&gt;</span> Workspace
                  </div>
                ) : (
                  <>
                    <div style={{ display: 'flex', alignItems: 'center', color: '#fff', fontWeight: 600, fontSize: '0.85rem', borderBottom: '2px solid #a855f7', cursor: 'pointer' }}>Code Editor</div>
                    <div style={{ display: 'flex', alignItems: 'center', color: '#a1a1aa', fontSize: '0.85rem', cursor: 'pointer', transition: 'color 0.2s' }} onMouseEnter={(e) => e.currentTarget.style.color = '#fff'} onMouseLeave={(e) => e.currentTarget.style.color = '#a1a1aa'}>Notes</div>
                    <div style={{ display: 'flex', alignItems: 'center', color: '#a1a1aa', fontSize: '0.85rem', cursor: 'pointer', transition: 'color 0.2s' }} onMouseEnter={(e) => e.currentTarget.style.color = '#fff'} onMouseLeave={(e) => e.currentTarget.style.color = '#a1a1aa'}>Resources</div>
                  </>
                )}
              </div>
              <div style={{ display: 'flex', alignItems: 'center', gap: '15px', color: '#a1a1aa', fontSize: '0.8rem' }}>
                <button
                  onClick={() => setIsAIBrainOpen(true)}
                  style={{ background: 'var(--bg-card)', color: '#d8b4fe', border: '1px solid rgba(168, 85, 247, 0.4)', padding: '6px 14px', borderRadius: '8px', cursor: 'pointer', display: 'flex', alignItems: 'center', gap: '6px', fontSize: '0.75rem', fontWeight: 600, boxShadow: '0 1px 3px rgba(0,0,0,0.1)' }}
                >
                  <BrainCircuit size={14} color="#a855f7" /> AI Learning Brain
                </button>
                <div style={{ display: 'flex', alignItems: 'center', gap: '5px', cursor: 'pointer' }}>{subjectId === 'python' ? 'Python 3' : 'JavaScript'} <ChevronDown size={14} /></div>
                <Settings size={14} style={{ cursor: 'pointer' }} />
              </div>
            </div>

            <div style={{ display: 'flex', alignItems: 'flex-end', height: '40px', borderBottom: 'none', background: '#252526', overflowX: 'auto' }}>
              {loadingFiles && <div style={{ color: '#a1a1aa', fontSize: '0.8rem', padding: '0 10px' }}>Loading workspace...</div>}
              {!loadingFiles && files.map((file, idx) => {
                const isFolder = file.name.endsWith('/');
                if (isFolder || closedTabs.includes(file.name)) return null;
                const nodeName = file.name.split('/').pop() || '';
                return (
                  <div key={idx} onClick={() => setActiveFileIndex(idx)} style={{
                    height: '100%',
                    padding: '0 20px',
                    background: activeFileIndex === idx ? '#1e1e1e' : 'transparent',
                    borderTop: 'none',
                    borderRight: '1px solid rgba(255,255,255,0.05)',
                    borderBottom: 'none',
                    display: 'flex',
                    alignItems: 'center',
                    gap: '10px',
                    fontSize: '13px',
                    color: activeFileIndex === idx ? '#fff' : '#888',
                    cursor: 'pointer',
                    whiteSpace: 'nowrap'
                  }}>
                    {nodeName.endsWith('.py') ? <FileCode size={14} color="#eab308" /> : (nodeName.endsWith('.js') ? <FileCode size={14} color="#eab308" /> : <FileText size={14} color="#10b981" />)}
                    {nodeName}
                    <div
                      onClick={async (e) => {
                        e.stopPropagation();

                        setClosedTabs(prev => [...prev, file.name]);

                        let newIdx = activeFileIndex;
                        if (activeFileIndex === idx) {
                          const nextAvailable = files.findIndex((f, i) => !f.name.endsWith('/') && i !== idx && !closedTabs.includes(f.name));
                          if (nextAvailable !== -1) {
                            newIdx = nextAvailable;
                          }
                        }

                        setActiveFileIndex(newIdx);
                      }}
                      style={{
                        display: 'flex',
                        alignItems: 'center',
                        justifyContent: 'center',
                        width: '20px',
                        height: '20px',
                        borderRadius: '4px',
                        transition: 'background 0.2s',
                        marginLeft: '4px'
                      }}
                      onMouseEnter={(e) => e.currentTarget.style.background = 'rgba(255, 255, 255, 0.1)'}
                      onMouseLeave={(e) => e.currentTarget.style.background = 'transparent'}
                    >
                      <X size={14} color={activeFileIndex === idx ? "#cccccc" : "#71717a"} />
                    </div>
                  </div>
                );
              })}
            </div>

            <>
              <div style={{ flex: 1, position: 'relative', background: 'var(--bg-panel)', minHeight: '300px' }}>
                  {!loadingFiles && files.length > 0 && files[activeFileIndex] && !files[activeFileIndex].name.endsWith('/') && !closedTabs.includes(files[activeFileIndex].name) && (
                    <Editor
                      height="100%"
                      language={
                        files[activeFileIndex].name.endsWith('.js') ? 'javascript' : 
                        files[activeFileIndex].name.endsWith('.sql') ? 'sql' :
                        (files[activeFileIndex].name.endsWith('.sh') || files[activeFileIndex].name.endsWith('.bash')) ? 'shell' :
                        files[activeFileIndex].name.endsWith('.json') ? 'json' :
                        files[activeFileIndex].name.endsWith('.md') ? 'markdown' :
                        (subjectId === 'python' ? 'python' : 'javascript')
                      }
                      theme="vs-dark"
                      value={files[activeFileIndex].code}
                      onChange={(v) => {
                        const newFiles = [...files];
                        newFiles[activeFileIndex].code = v || '';
                        setFiles(newFiles);
                      }}
                      options={{
                        minimap: { enabled: false },
                        fontSize: 15,
                        lineHeight: 24,
                        fontFamily: "'Fira Code', 'JetBrains Mono', 'Cascadia Code', Consolas, monospace",
                        fontLigatures: true,
                        padding: { top: 14, bottom: 14 },
                        scrollBeyondLastLine: false,
                        smoothScrolling: true,
                        cursorBlinking: 'smooth',
                        cursorSmoothCaretAnimation: 'on',
                        renderLineHighlight: 'all',
                        bracketPairColorization: { enabled: true },
                        guides: { bracketPairs: true, indentation: true },
                        renderValidationDecorations: 'off',
                        glyphMargin: false,
                        folding: true,
                        automaticLayout: true
                      }}
                    />
                  )}
                  {!loadingFiles && files.length > 0 && files[activeFileIndex] && files[activeFileIndex].name.endsWith('/') && (
                    <div style={{ padding: '20px', color: '#a1a1aa', fontSize: '0.85rem' }}>
                      Select a file to edit
                    </div>
                  )}
                  {ideMessage && (
                    <div style={{ position: 'absolute', top: '10px', left: '50%', transform: 'translateX(-50%)', background: 'rgba(244, 63, 94, 0.95)', color: '#fff', padding: '10px 20px', borderRadius: '8px', zIndex: 100, fontSize: '0.9rem', fontWeight: 600, boxShadow: '0 4px 12px rgba(0,0,0,0.5)', whiteSpace: 'nowrap' }}>
                      {ideMessage}
                    </div>
                  )}
                </div>

                <div style={{ padding: '10px 20px', borderTop: '1px solid #222', borderBottom: '1px solid #222', display: 'flex', flexWrap: 'wrap', gap: '10px', justifyContent: 'space-between', alignItems: 'center', background: 'var(--bg-panel)' }}>
                  <div style={{ display: 'flex', gap: '10px', flexWrap: 'wrap' }}>
                    <button
                      onClick={handleRunCode}
                      style={{
                        background: 'linear-gradient(135deg, #10b981 0%, #059669 100%)',
                        color: '#ffffff',
                        border: 'none',
                        padding: '7px 18px',
                        borderRadius: '7px',
                        cursor: 'pointer',
                        display: 'flex',
                        alignItems: 'center',
                        gap: '6px',
                        fontSize: '0.82rem',
                        fontWeight: 800,
                        boxShadow: '0 2px 5px rgba(0,0,0,0.2)',
                        transition: 'all 0.15s ease'
                      }}
                      onMouseEnter={(e) => { e.currentTarget.style.transform = 'translateY(-1px)'; }}
                      onMouseLeave={(e) => { e.currentTarget.style.transform = 'translateY(0)'; }}
                    >
                      <Play size={13} fill="#ffffff" /> {files[activeFileIndex]?.name.endsWith('.sql') ? 'Run Query' : (files[activeFileIndex]?.name.endsWith('.sh') || files[activeFileIndex]?.name.endsWith('.bash')) ? 'Run Script' : 'Run Code'}
                    </button>

                    <button
                      onClick={() => setIsAIBrainOpen(true)}
                      style={{
                        background: 'var(--bg-card)',
                        color: '#e9d5ff',
                        border: '1px solid rgba(168, 85, 247, 0.45)',
                        padding: '7px 14px',
                        borderRadius: '7px',
                        cursor: 'pointer',
                        display: 'flex',
                        alignItems: 'center',
                        gap: '6px',
                        fontSize: '0.82rem',
                        fontWeight: 700,
                        boxShadow: '0 1px 3px rgba(0,0,0,0.1)'
                      }}
                    >
                      <BrainCircuit size={14} color="#c084fc" /> Ask AI Brain
                    </button>

                    <button
                      onClick={handleReset}
                      style={{
                        background: 'var(--bg-card)',
                        color: '#cbd5e1',
                        border: '1px solid rgba(255,255,255,0.1)',
                        padding: '7px 12px',
                        borderRadius: '7px',
                        cursor: 'pointer',
                        display: 'flex',
                        alignItems: 'center',
                        gap: '6px',
                        fontSize: '0.82rem',
                        fontWeight: 600
                      }}
                    >
                      <RotateCcw size={13} /> Reset
                    </button>

                    <button
                      onClick={() => {
                        if (files[activeFileIndex]) {
                          WorkspaceManager.setWorkspaceScope(subjectId);
                          WorkspaceManager.saveFile(files[activeFileIndex].name, files[activeFileIndex].code);
                        }
                      }}
                      style={{
                        background: 'var(--bg-card)',
                        color: '#cbd5e1',
                        border: '1px solid rgba(255,255,255,0.1)',
                        padding: '7px 12px',
                        borderRadius: '7px',
                        cursor: 'pointer',
                        display: 'flex',
                        alignItems: 'center',
                        gap: '6px',
                        fontSize: '0.82rem',
                        fontWeight: 600
                      }}
                    >
                      <Save size={13} /> Save
                    </button>
                  </div>

                  <button
                    onClick={handleSubmitCode}
                    disabled={isSubmitting}
                    style={{
                      background: isSubmitting ? '#9333ea' : 'linear-gradient(135deg, #a855f7 0%, #7e22ce 100%)',
                      color: '#ffffff',
                      border: 'none',
                      padding: '7px 22px',
                      borderRadius: '7px',
                      cursor: isSubmitting ? 'not-allowed' : 'pointer',
                      fontSize: '0.82rem',
                      fontWeight: 800,
                      boxShadow: '0 2px 5px rgba(0,0,0,0.2)',
                      transition: 'all 0.15s ease'
                    }}
                    onMouseEnter={(e) => { if (!isSubmitting) e.currentTarget.style.transform = 'translateY(-1px)'; }}
                    onMouseLeave={(e) => { if (!isSubmitting) e.currentTarget.style.transform = 'translateY(0)'; }}
                  >
                    {isSubmitting ? 'Running Tests...' : 'Submit Code'}
                  </button>
                </div>

                <div style={{ height: '300px', background: 'var(--bg-panel)', display: 'flex' }}>
                  <div style={{ flex: 1, display: 'flex', flexDirection: 'column', borderRight: isProjectMode ? '1px solid rgba(255,255,255,0.05)' : 'none' }}>
                    <div style={{ padding: '0 20px', borderBottom: '1px solid rgba(255,255,255,0.05)', fontSize: '0.8rem', color: '#a1a1aa', display: 'flex', justifyContent: 'space-between', alignItems: 'center' }}>
                      <div style={{ display: 'flex', gap: '25px' }}>
                        <span onClick={() => setActiveBottomTab('output')} style={{ color: activeBottomTab === 'output' || isProjectMode ? '#fff' : '#a1a1aa', borderBottom: activeBottomTab === 'output' || isProjectMode ? '2px solid #a855f7' : '2px solid transparent', padding: '10px 0', fontWeight: activeBottomTab === 'output' || isProjectMode ? 600 : 400, cursor: 'pointer', transition: 'color 0.2s' }}>Terminal</span>
                        {!isProjectMode && (
                          <span onClick={() => setActiveBottomTab('tests')} style={{ color: activeBottomTab === 'tests' ? '#fff' : '#a1a1aa', borderBottom: activeBottomTab === 'tests' ? '2px solid #a855f7' : '2px solid transparent', padding: '10px 0', fontWeight: activeBottomTab === 'tests' ? 600 : 400, cursor: 'pointer', transition: 'color 0.2s' }}>Tests</span>
                        )}
                        {isProjectMode && (
                          <span style={{ color: '#a1a1aa', padding: '10px 0', cursor: 'pointer' }}>Output</span>
                        )}
                      </div>
                      <span style={{ cursor: 'pointer', transition: 'color 0.2s' }} onMouseEnter={(e) => e.currentTarget.style.color = '#fff'} onMouseLeave={(e) => e.currentTarget.style.color = '#a1a1aa'} onClick={() => { if (terminalRef.current) terminalRef.current.clear(); }}>Clear</span>
                    </div>

                    {(activeBottomTab === 'output' || isProjectMode) && (
                      <div style={{ flex: 1, padding: '10px 10px 10px 20px', overflow: 'hidden', display: 'flex', flexDirection: 'column' }}>
                        <div style={{ flex: 1, width: '100%', height: '100%', display: (files[activeFileIndex]?.name.endsWith('.sh') || files[activeFileIndex]?.name.endsWith('.bash')) ? 'block' : 'none' }}>
                          <LinuxTerminalPanel />
                        </div>
                        <div ref={terminalContainerRef} style={{ flex: 1, width: '100%', height: '100%', display: !(files[activeFileIndex]?.name.endsWith('.sh') || files[activeFileIndex]?.name.endsWith('.bash')) ? 'block' : 'none' }} />
                      </div>
                    )}
                    {(!isProjectMode && activeBottomTab === 'tests') && (
                      <div style={{ padding: '15px 20px', fontSize: '0.85rem', color: '#a1a1aa', flex: 1 }}>
                        Test cases will appear here.
                      </div>
                    )}
                  </div>

                  {/* Right Pane for Tests in Project Mode */}
                  {isProjectMode && (
                    <div style={{ flex: 1, display: 'flex', flexDirection: 'column', background: 'var(--bg-panel)' }}>
                      <div style={{ padding: '0 20px', borderBottom: '1px solid rgba(255,255,255,0.05)', fontSize: '0.8rem', color: '#fff', display: 'flex', justifyContent: 'space-between', alignItems: 'center', height: '37px' }}>
                        <span style={{ fontWeight: 600 }}>Tests</span>
                        <span style={{ color: '#a1a1aa', cursor: 'pointer' }}>View All</span>
                      </div>
                      <div style={{ padding: '15px 20px', flex: 1, overflowY: 'auto', display: 'flex', flexDirection: 'column', gap: '15px' }}>
                        {projectTests.map((t, i) => (
                          <div key={i} style={{ display: 'flex', justifyContent: 'space-between', alignItems: 'center', fontSize: '0.85rem' }}>
                            <div style={{ display: 'flex', alignItems: 'center', gap: '10px', color: '#e2e8f0' }}>
                              <div style={{ width: '14px', height: '14px', borderRadius: '50%', border: `1px solid ${t.color}`, display: 'flex', alignItems: 'center', justifyContent: 'center' }}>
                                {t.status === 'Passed' && <div style={{ width: '6px', height: '6px', borderRadius: '50%', background: t.color }}></div>}
                                {t.status === 'Running' && <div style={{ width: '6px', height: '6px', borderRadius: '50%', background: t.color, animation: 'pulse 1.5s infinite' }}></div>}
                              </div>
                              {t.name}
                            </div>
                            <span style={{ color: t.color, fontSize: '0.75rem', fontWeight: 600 }}>{t.status}</span>
                          </div>
                        ))}
                      </div>
                    </div>
                  )}
                </div>
              </>

            {/* AI Footer for Project Mode */}
            {isProjectMode && (
              <div style={{ borderTop: '1px solid #222', padding: '12px 20px', display: 'flex', justifyContent: 'space-between', alignItems: 'center', background: 'var(--bg-panel)' }}>
                <div style={{ display: 'flex', alignItems: 'center', gap: '10px', color: '#a1a1aa', fontSize: '0.85rem' }}>
                  <div style={{ width: '24px', height: '24px', borderRadius: '50%', border: '1px solid rgba(168, 85, 247, 0.5)', display: 'flex', alignItems: 'center', justifyContent: 'center', color: '#a855f7' }}>+</div>
                  Stuck somewhere? Get AI help.
                </div>
                <div style={{ display: 'flex', gap: '15px' }}>
                  <button
                    onClick={handleAiHint}
                    style={{ background: 'transparent', border: '1px solid rgba(168, 85, 247, 0.4)', color: '#d8b4fe', padding: '6px 16px', borderRadius: '6px', display: 'flex', alignItems: 'center', gap: '8px', fontSize: '0.8rem', cursor: 'pointer' }}
                  >
                    <BrainCircuit size={14} /> AI Hint
                  </button>
                  <button
                    onClick={handleExplainError}
                    style={{ background: 'transparent', border: '1px solid rgba(239, 68, 68, 0.4)', color: '#fca5a5', padding: '6px 16px', borderRadius: '6px', display: 'flex', alignItems: 'center', gap: '8px', fontSize: '0.8rem', cursor: 'pointer' }}
                  >
                    <Settings size={14} /> Explain Error
                  </button>
                  <button
                    onClick={() => { setIsAIBrainOpen(true); setPendingAiQuery("My code works, but is there a way I can make it cleaner, more efficient, or more Pythonic? Please give me feedback, not just the solution."); }}
                    style={{ background: 'transparent', border: '1px solid rgba(59, 130, 246, 0.4)', color: '#93c5fd', padding: '6px 16px', borderRadius: '6px', display: 'flex', alignItems: 'center', gap: '8px', fontSize: '0.8rem', cursor: 'pointer' }}
                  >
                    <Settings size={14} /> Improve Code
                  </button>
                </div>
              </div>
            )}
          </div>
        </div>
      </div>

      {/* Floating Action Buttons - hide in Project Mode */}
      {!isProjectMode && (
        <div style={{ position: 'absolute', bottom: '12px', right: '25px', display: 'flex', gap: '15px', zIndex: 100 }}>
          <div style={{ width: '45px', height: '45px', borderRadius: '50%', background: '#181825', border: '1px solid rgba(255,255,255,0.1)', display: 'flex', alignItems: 'center', justifyContent: 'center', cursor: 'pointer', boxShadow: '0 4px 15px rgba(0,0,0,0.4)', transition: 'background 0.2s' }}>
            <BookOpen size={18} color="#a1a1aa" />
          </div>
          <div style={{ width: '45px', height: '45px', borderRadius: '50%', background: '#181825', border: '1px solid rgba(255,255,255,0.1)', display: 'flex', alignItems: 'center', justifyContent: 'center', cursor: 'pointer', boxShadow: '0 4px 15px rgba(0,0,0,0.4)', transition: 'background 0.2s' }}>
            <Edit3 size={18} color="#a1a1aa" />
          </div>
          <div
            onClick={() => setIsAIBrainOpen(true)}
            title="Open AI Brain Mentor"
            style={{ width: '48px', height: '48px', borderRadius: '50%', background: 'var(--bg-card)', border: '1px solid rgba(255,255,255,0.2)', display: 'flex', alignItems: 'center', justifyContent: 'center', cursor: 'pointer', boxShadow: '0 2px 5px rgba(0,0,0,0.2)', transition: 'transform 0.2s' }}
          >
            <BrainCircuit size={20} color="#fff" />
          </div>
        </div>
      )}

      <AIPracticeCard />
      <AIBrainPanel isOpen={isAIBrainOpen} onClose={() => setIsAIBrainOpen(false)} />
    </>
  );
};
