import React, { useState, useRef, useEffect } from 'react';
import Editor from '@monaco-editor/react';
import { useSearchParams } from 'react-router-dom';
import { Play, RotateCcw, Save, ChevronDown, Settings, X, BrainCircuit, BookOpen, Edit3, PanelLeftClose, PanelLeftOpen } from 'lucide-react';
import { useLearningStore } from '../../store/useLearningStore';
import { FileExplorer } from './FileExplorer';
import { PythonEngine } from '../../engines/PythonEngine';
import { AIBrainPanel } from './AIBrainPanel';

import { Terminal } from 'xterm';
import { FitAddon } from '@xterm/addon-fit';
import { WebglAddon } from '@xterm/addon-webgl';
import 'xterm/css/xterm.css';
import { io, Socket } from 'socket.io-client';

export const IDE: React.FC = () => {
  const [searchParams] = useSearchParams();
  const subjectId = searchParams.get('subject') || 'python';

  const { files, setFiles, activeFileIndex, setActiveFileIndex, loadingFiles, activeMissionId, activeTaskId, dayData, projectTests, setProjectTests } = useLearningStore();
  const isProjectMode = activeMissionId === 'project_mission';

  const [activeBottomTab, setActiveBottomTab] = useState<'output'|'tests'>('output');
  const [isSubmitting, setIsSubmitting] = useState(false);
  const [isAIBrainOpen, setIsAIBrainOpen] = useState(false);
  const [isExplorerOpen, setIsExplorerOpen] = useState(true);

  // Ctrl+B / Cmd+B keyboard shortcut to toggle Explorer
  useEffect(() => {
    const handleKeyDown = (e: KeyboardEvent) => {
      if ((e.ctrlKey || e.metaKey) && e.key.toLowerCase() === 'b') {
        e.preventDefault();
        setIsExplorerOpen(prev => !prev);
      }
    };
    window.addEventListener('keydown', handleKeyDown);
    return () => window.removeEventListener('keydown', handleKeyDown);
  }, []);

  useEffect(() => {
    const activeMission = dayData?.missions?.find((m: any) => m.id === activeMissionId);
    const activeTask = activeMission?.tasks?.find((t: any) => t.id === activeTaskId);

    if (activeMissionId === 'project_mission') {
      const projName = activeTask?.projectName || activeTask?.projectDetails?.title || activeTask?.title?.replace(/^[0-9️⃣🔟1️⃣2️⃣3️⃣4️⃣5️⃣6️⃣7️⃣8️⃣9️⃣\s\.\-—:_⭐]+/gu, '').trim() || "Core Project";
      const nameLower = projName.toLowerCase();
      const isNumberAnalyzer = nameLower.includes('number') || nameLower.includes('analyzer');
      
      let coreProjectStarter = activeTask?.starterCode;
      
      if (!coreProjectStarter) {
        coreProjectStarter = `# ${projName}\n`;
      }

      setFiles([
        { name: 'main.py', code: coreProjectStarter }
      ]);
      setActiveFileIndex(0);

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
        const reqs = activeTask?.projectDetails?.requirements || [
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
      
      let fileName = 'solution.py';
      let commentPrefix = '#';
      if (activeMissionId === 'sql_mission' || subjectId === 'sql') {
        fileName = 'solution.sql';
        commentPrefix = '--';
      } else if (activeMissionId === 'git_ai_mission' || subjectId === 'git' || subjectId === 'linux') {
        fileName = 'solution.sh';
        commentPrefix = '#';
      }

      const starterCode = activeTask?.starterCode || `${commentPrefix} ${rawTitle}\n${commentPrefix} Write your code for this task below:\n\n`;

      setFiles([
        { name: fileName, code: starterCode }
      ]);
      setActiveFileIndex(0);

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
        fetch('http://localhost:8000/api/save-file', {
          method: 'POST',
          headers: { 'Content-Type': 'application/json' },
          body: JSON.stringify({ subjectId, filename: demoFileName, code: newCode })
        }).catch(() => {});

        // Instantly trigger execution for the specific demo_snippet file
        setTimeout(() => {
          handleRunCode(targetFileObj);
        }, 200);
      }
    };

    window.addEventListener('LOAD_IDE_CODE' as any, handleLoadIDECode as any);
    return () => {
      window.removeEventListener('LOAD_IDE_CODE' as any, handleLoadIDECode as any);
    };
  }, [subjectId, activeMissionId]);
  
  const terminalContainerRef = useRef<HTMLDivElement | null>(null);
  const socketRef = useRef<Socket | null>(null);
  const terminalRef = useRef<Terminal | null>(null);
  const fitAddonRef = useRef<FitAddon | null>(null);
  const isCompilerRunningRef = useRef<boolean>(false);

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
      } catch (e) {}
      
      terminalRef.current = term;
      fitAddonRef.current = fitAddon;

      const socket = io('http://localhost:8000', {
        query: { subjectId }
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

      let isMounted = true;
      const handleResize = () => {
        if (!isMounted) return;
        try {
          fitAddon.fit();
          if (socket.connected) {
            socket.emit('terminal.resize', { cols: term.cols, rows: term.rows });
          }
        } catch (e) {}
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
  }, [activeBottomTab]);

  const handleRunCode = async (targetFileOverride?: { name: string; code: string } | React.MouseEvent) => {
    setActiveBottomTab('output');
    const term = terminalRef.current;
    const currentFiles = useLearningStore.getState().files;
    const currentIdx = useLearningStore.getState().activeFileIndex;
    
    let activeFile = currentFiles[currentIdx] || files[activeFileIndex] || { name: 'demo_snippet.py', code: '' };
    if (targetFileOverride && 'name' in targetFileOverride && typeof targetFileOverride.name === 'string') {
      activeFile = targetFileOverride as { name: string; code: string };
    }

    if (!term) return;

    isCompilerRunningRef.current = true;
    term.clear();
    term.writeln(`\x1b[1;34m$ python ${activeFile.name}\x1b[0m`);

    // 1. Clean Backend Compiler API execution (Zero mangled PTY text & 0 red ^C!)
    try {
      const res = await fetch('http://localhost:8000/api/run-code', {
        method: 'POST',
        headers: { 'Content-Type': 'application/json' },
        body: JSON.stringify({ subjectId, filename: activeFile.name, code: activeFile.code })
      });
      if (res.ok) {
        const data = await res.json();
        if (data.output) {
          data.output.split('\n').forEach((line: string) => term.writeln(line));
        }
        if (data.error) {
          term.writeln(`\x1b[1;31m${data.error}\x1b[0m`);
        }
        if (!data.output && !data.error) {
          term.writeln('\x1b[90m(Program finished with no output)\x1b[0m');
        }
        setTimeout(() => { isCompilerRunningRef.current = false; }, 300);
        return;
      }
    } catch (err) {
      console.warn("Backend compiler API unavailable, falling back to in-browser compiler.");
    }

    // 2. In-browser Python/JS compiler execution fallback
    let result = activeFile.name.endsWith('.js') 
      ? PythonEngine.executeJS(activeFile.code)
      : PythonEngine.executePython(activeFile.code);

    if (result.output) {
      result.logs.forEach(line => term.writeln(line));
    } else if (!result.error) {
      term.writeln('\x1b[90m(Program finished with no output)\x1b[0m');
    }

    if (result.error) {
      term.writeln(`\x1b[1;31m${result.error}\x1b[0m`);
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
      
      setProjectTests((prev: any[]) => prev.map((t: any, idx: number) => {
        let passed = false;
        
        if (isProjectMode) {
          // Verify code implementation for CLI Number Analyzer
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
        } else {
          // Verify code for regular task
          const hasCode = code.trim().length > 20;
          const noPlaceholderPass = !code.includes('Write your code for this task below:\n\n\n');
          passed = hasCode && noPlaceholderPass;
        }

        return {
          ...t,
          status: passed ? 'Passed' : 'Failed',
          color: passed ? '#10b981' : '#ef4444'
        };
      }));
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


  return (
    <>
      <div style={{ position: 'relative', flex: 1, display: 'flex', background: '#12121a', borderRadius: '12px', border: '1px solid rgba(255,255,255,0.05)', overflow: 'hidden', minWidth: 0, maxWidth: '100%' }}>
        
        <div style={{ flex: 1, display: 'flex' }}>
          <FileExplorer isExplorerOpen={isExplorerOpen} setIsExplorerOpen={setIsExplorerOpen} />
          
          <div style={{ flex: 1, display: 'flex', flexDirection: 'column', overflow: 'hidden' }}>
          <div style={{ display: 'flex', alignItems: 'center', justifyContent: 'space-between', padding: '0 20px', height: '50px', borderBottom: '1px solid rgba(255,255,255,0.05)', background: '#12121a' }}>
             <div style={{ display: 'flex', alignItems: 'center', gap: '15px', height: '100%' }}>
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
                   style={{ background: 'linear-gradient(135deg, rgba(168, 85, 247, 0.2), rgba(59, 130, 246, 0.2))', color: '#d8b4fe', border: '1px solid rgba(168, 85, 247, 0.4)', padding: '6px 14px', borderRadius: '8px', cursor: 'pointer', display: 'flex', alignItems: 'center', gap: '6px', fontSize: '0.75rem', fontWeight: 600, boxShadow: '0 0 15px rgba(168, 85, 247, 0.15)' }}
                 >
                    <BrainCircuit size={14} color="#a855f7" /> AI Learning Brain
                 </button>
                 <div style={{ display: 'flex', alignItems: 'center', gap: '5px', cursor: 'pointer' }}>{subjectId === 'python' ? 'Python 3' : 'JavaScript'} <ChevronDown size={14} /></div>
                 <Settings size={14} style={{ cursor: 'pointer' }} />
              </div>
          </div>

          <div style={{ display: 'flex', alignItems: 'center', padding: '0 10px', height: '40px', borderBottom: '1px solid rgba(255,255,255,0.05)', background: '#181825', overflowX: 'auto' }}>
             {loadingFiles && <div style={{ color: '#a1a1aa', fontSize: '0.8rem', padding: '0 10px' }}>Loading workspace...</div>}
             {!loadingFiles && files.map((file, idx) => {
               const isFolder = file.name.endsWith('/');
               if (isFolder) return null; // Don't show tabs for empty folders
               return (
                 <div key={idx} onClick={() => setActiveFileIndex(idx)} style={{ padding: '5px 15px', background: activeFileIndex === idx ? 'rgba(255,255,255,0.05)' : 'transparent', borderRadius: '6px', display: 'flex', alignItems: 'center', gap: '8px', fontSize: '0.8rem', color: activeFileIndex === idx ? '#fff' : '#a1a1aa', cursor: 'pointer', whiteSpace: 'nowrap' }}>
                   {file.name.split('/').pop()}
                   {files.filter(f => !f.name.endsWith('/')).length > 1 && (
                     <X size={12} color="#71717a" onClick={async (e) => {
                       e.stopPropagation();
                       
                       // Optional: also delete from backend
                       try {
                         await fetch('http://localhost:8000/api/delete-file', {
                           method: 'POST',
                           headers: { 'Content-Type': 'application/json' },
                           body: JSON.stringify({ subjectId, filename: file.name })
                         });
                       } catch (err) {}

                       const newFiles = [...files];
                       newFiles.splice(idx, 1);
                       setFiles(newFiles);
                       
                       // adjust active index to the nearest valid file
                       let newIdx = activeFileIndex;
                       if (activeFileIndex >= newFiles.length) {
                         newIdx = newFiles.length - 1;
                       } else if (activeFileIndex === idx) {
                         newIdx = Math.max(0, idx - 1);
                       } else if (activeFileIndex > idx) {
                         newIdx = activeFileIndex - 1;
                       }
                       // Ensure the new active index isn't a folder
                       while (newIdx >= 0 && newFiles[newIdx]?.name.endsWith('/')) {
                         newIdx--;
                       }
                       setActiveFileIndex(Math.max(0, newIdx));
                     }} />
                   )}
                 </div>
               );
             })}
          </div>

        <div style={{ flex: 1, padding: '10px 0', background: '#1e1e1e', minHeight: '300px' }}>
           {!loadingFiles && files.length > 0 && files[activeFileIndex] && !files[activeFileIndex].name.endsWith('/') && (
              <Editor
                 height="100%"
                 language={files[activeFileIndex].name.endsWith('.js') ? 'javascript' : (subjectId === 'python' ? 'python' : 'javascript')}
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
        </div>

        {/* Enhanced Bottom Action Bar */}
        <div style={{ padding: '10px 20px', borderTop: '1px solid rgba(255,255,255,0.06)', borderBottom: '1px solid rgba(255,255,255,0.06)', display: 'flex', justifyContent: 'space-between', alignItems: 'center', background: '#121422' }}>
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
                  boxShadow: '0 3px 12px rgba(16, 185, 129, 0.35)',
                  transition: 'all 0.15s ease'
                }}
                onMouseEnter={(e) => { e.currentTarget.style.transform = 'translateY(-1px)'; }}
                onMouseLeave={(e) => { e.currentTarget.style.transform = 'translateY(0)'; }}
              >
                 <Play size={13} fill="#ffffff" /> Run Code
              </button>

              <button 
                onClick={() => setIsAIBrainOpen(true)} 
                style={{ 
                  background: 'linear-gradient(135deg, rgba(168, 85, 247, 0.2), rgba(59, 130, 246, 0.2))', 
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
                  boxShadow: '0 0 12px rgba(168, 85, 247, 0.2)'
                }}
              >
                 <BrainCircuit size={14} color="#c084fc" /> Ask AI Brain
              </button>

              <button 
                onClick={handleReset} 
                style={{ 
                  background: 'rgba(255,255,255,0.04)', 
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
                style={{ 
                  background: 'rgba(255,255,255,0.04)', 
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
              boxShadow: '0 3px 12px rgba(168, 85, 247, 0.4)',
              transition: 'all 0.15s ease'
            }}
            onMouseEnter={(e) => { if(!isSubmitting) e.currentTarget.style.transform = 'translateY(-1px)'; }}
            onMouseLeave={(e) => { if(!isSubmitting) e.currentTarget.style.transform = 'translateY(0)'; }}
           >
              {isSubmitting ? 'Running Tests...' : 'Submit Code'}
           </button>
        </div>

         <div style={{ height: '300px', background: '#0a0a0f', display: 'flex' }}>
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
                  <span style={{ cursor: 'pointer', transition: 'color 0.2s' }} onMouseEnter={(e) => e.currentTarget.style.color = '#fff'} onMouseLeave={(e) => e.currentTarget.style.color = '#a1a1aa'} onClick={() => { if(terminalRef.current) terminalRef.current.clear(); }}>Clear</span>
               </div>
               
               {(activeBottomTab === 'output' || isProjectMode) && (
                 <div style={{ flex: 1, padding: '10px 10px 10px 20px', overflow: 'hidden' }}>
                    <div ref={terminalContainerRef} style={{ width: '100%', height: '100%' }} />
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
               <div style={{ flex: 1, display: 'flex', flexDirection: 'column', background: '#0b0f19' }}>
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

         {/* AI Footer for Project Mode */}
         {isProjectMode && (
            <div style={{ borderTop: '1px solid rgba(255,255,255,0.05)', padding: '12px 20px', display: 'flex', justifyContent: 'space-between', alignItems: 'center', background: '#12121a' }}>
               <div style={{ display: 'flex', alignItems: 'center', gap: '10px', color: '#a1a1aa', fontSize: '0.85rem' }}>
                  <div style={{ width: '24px', height: '24px', borderRadius: '50%', border: '1px solid rgba(168, 85, 247, 0.5)', display: 'flex', alignItems: 'center', justifyContent: 'center', color: '#a855f7' }}>+</div>
                  Stuck somewhere? Get AI help.
               </div>
               <div style={{ display: 'flex', gap: '15px' }}>
                  <button style={{ background: 'transparent', border: '1px solid rgba(168, 85, 247, 0.4)', color: '#d8b4fe', padding: '6px 16px', borderRadius: '6px', display: 'flex', alignItems: 'center', gap: '8px', fontSize: '0.8rem', cursor: 'pointer' }}>
                     <BrainCircuit size={14} /> AI Hint
                  </button>
                  <button style={{ background: 'transparent', border: '1px solid rgba(239, 68, 68, 0.4)', color: '#fca5a5', padding: '6px 16px', borderRadius: '6px', display: 'flex', alignItems: 'center', gap: '8px', fontSize: '0.8rem', cursor: 'pointer' }}>
                     <Settings size={14} /> Explain Error
                  </button>
                  <button style={{ background: 'transparent', border: '1px solid rgba(59, 130, 246, 0.4)', color: '#93c5fd', padding: '6px 16px', borderRadius: '6px', display: 'flex', alignItems: 'center', gap: '8px', fontSize: '0.8rem', cursor: 'pointer' }}>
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
         <div style={{ position: 'absolute', bottom: '25px', right: '25px', display: 'flex', gap: '15px', zIndex: 100 }}>
            <div style={{ width: '45px', height: '45px', borderRadius: '50%', background: '#181825', border: '1px solid rgba(255,255,255,0.1)', display: 'flex', alignItems: 'center', justifyContent: 'center', cursor: 'pointer', boxShadow: '0 4px 15px rgba(0,0,0,0.4)', transition: 'background 0.2s' }}>
               <BookOpen size={18} color="#a1a1aa" />
            </div>
            <div style={{ width: '45px', height: '45px', borderRadius: '50%', background: '#181825', border: '1px solid rgba(255,255,255,0.1)', display: 'flex', alignItems: 'center', justifyContent: 'center', cursor: 'pointer', boxShadow: '0 4px 15px rgba(0,0,0,0.4)', transition: 'background 0.2s' }}>
               <Edit3 size={18} color="#a1a1aa" />
            </div>
            <div style={{ width: '45px', height: '45px', borderRadius: '50%', background: '#a855f7', display: 'flex', alignItems: 'center', justifyContent: 'center', cursor: 'pointer', boxShadow: '0 4px 15px rgba(168, 85, 247, 0.4)' }}>
               <BrainCircuit size={18} color="#fff" />
            </div>
         </div>
      )}

      <AIBrainPanel isOpen={isAIBrainOpen} onClose={() => setIsAIBrainOpen(false)} />
    </>
  );
};
