import React, { useState, useRef, useEffect } from 'react';
import Editor from '@monaco-editor/react';
import { useSearchParams } from 'react-router-dom';
import { Play, RotateCcw, Save, ChevronDown, Settings, X, BrainCircuit, BookOpen, Edit3 } from 'lucide-react';
import { useLearningStore } from '../../store/useLearningStore';
import { FileExplorer } from './FileExplorer';

import { Terminal } from 'xterm';
import { FitAddon } from '@xterm/addon-fit';
import { WebglAddon } from '@xterm/addon-webgl';
import 'xterm/css/xterm.css';
import { io, Socket } from 'socket.io-client';

export const IDE: React.FC = () => {
  const [searchParams] = useSearchParams();
  const subjectId = searchParams.get('subject') || 'python';

  const { files, setFiles, activeFileIndex, setActiveFileIndex, fetchWorkspace, loadingFiles } = useLearningStore();

  useEffect(() => {
    fetchWorkspace(subjectId);
  }, [subjectId]);

  const [activeBottomTab, setActiveBottomTab] = useState<'output'|'tests'>('output');
  
  const terminalContainerRef = useRef<HTMLDivElement | null>(null);
  const socketRef = useRef<Socket | null>(null);
  const terminalRef = useRef<Terminal | null>(null);
  const fitAddonRef = useRef<FitAddon | null>(null);

  useEffect(() => {
    if (activeBottomTab === 'output' && terminalContainerRef.current && !terminalRef.current) {
      const term = new Terminal({
        cursorBlink: true,
        theme: {
          background: '#0a0a0f',
          foreground: '#e2e8f0', // standard VS code gray text, not entirely green
          cursor: '#a855f7'
        },
        fontFamily: 'Consolas, monospace',
        fontSize: 14
      });
      const fitAddon = new FitAddon();
      term.loadAddon(fitAddon);
      term.open(terminalContainerRef.current);
      
      try {
        const webgl = new WebglAddon();
        term.loadAddon(webgl);
      } catch (e) {
        console.warn('WebGL addon failed to load, falling back to canvas renderer.');
      }
      
      terminalRef.current = term;
      fitAddonRef.current = fitAddon;

      const socket = io('http://localhost:8000', {
        query: { subjectId }
      });
      socketRef.current = socket;

      socket.on('terminal.incData', (data) => {
        term.write(data);
      });

      term.onData((data) => {
        socket.emit('terminal.toTerm', data);
      });

      let isMounted = true;
      
      const handleResize = () => {
        if (!isMounted) return;
        try {
          fitAddon.fit();
          socket.emit('terminal.resize', { cols: term.cols, rows: term.rows });
        } catch (e) {
          // Ignore resize errors when container is invalid
        }
      };
      
      window.addEventListener('resize', handleResize);
      
      // Delay first fit to ensure layout is ready
      setTimeout(() => {
        if (isMounted) handleResize();
      }, 100);

      return () => {
        isMounted = false;
        window.removeEventListener('resize', handleResize);
        socket.disconnect();
        term.dispose();
        terminalRef.current = null;
      };
    }
  }, [activeBottomTab]);

  const handleRunCode = async () => {
    // Phase 2: Save the file to the workspace, then run it in the terminal
    if (socketRef.current && terminalRef.current) {
       const activeFile = files[activeFileIndex];
       try {
         await fetch('http://localhost:8000/api/save-file', {
           method: 'POST',
           headers: { 'Content-Type': 'application/json' },
           body: JSON.stringify({ subjectId, filename: activeFile.name, code: activeFile.code })
         });
         setActiveBottomTab('output');
         terminalRef.current.focus();
         
         if (activeFile.name.endsWith('.py')) {
            socketRef.current.emit('terminal.toTerm', `python ${activeFile.name}\r`);
         } else if (activeFile.name.endsWith('.js')) {
            socketRef.current.emit('terminal.toTerm', `node ${activeFile.name}\r`);
         } else {
            socketRef.current.emit('terminal.toTerm', `cat ${activeFile.name}\r`);
         }
       } catch (err) {
         console.error("Failed to save file:", err);
       }
    }
  };

  const handleReset = () => {
    const defaultCode = "# Write your code here"; 
    setFiles([{ name: 'main.py', code: defaultCode }]);
    setActiveFileIndex(0);
    if (socketRef.current && terminalRef.current) {
      socketRef.current.emit('terminal.toTerm', '\x03'); // Ctrl+C to cancel running process
      terminalRef.current.clear();
      socketRef.current.emit('terminal.toTerm', 'clear\r'); 
    }
  };

  return (
    <>
      <div style={{ flex: 1, display: 'flex', background: '#12121a', borderRadius: '12px', border: '1px solid rgba(255,255,255,0.05)', overflow: 'hidden' }}>
        <FileExplorer />
        
        <div style={{ flex: 1, display: 'flex', flexDirection: 'column', overflow: 'hidden' }}>
          <div style={{ display: 'flex', alignItems: 'center', justifyContent: 'space-between', padding: '0 20px', height: '50px', borderBottom: '1px solid rgba(255,255,255,0.05)', background: '#12121a' }}>
             <div style={{ display: 'flex', gap: '25px', height: '100%' }}>
                <div style={{ display: 'flex', alignItems: 'center', color: '#fff', fontWeight: 600, fontSize: '0.85rem', borderBottom: '2px solid #a855f7', cursor: 'pointer' }}>Code Editor</div>
                <div style={{ display: 'flex', alignItems: 'center', color: '#a1a1aa', fontSize: '0.85rem', cursor: 'pointer', transition: 'color 0.2s' }} onMouseEnter={(e) => e.currentTarget.style.color = '#fff'} onMouseLeave={(e) => e.currentTarget.style.color = '#a1a1aa'}>Notes</div>
                <div style={{ display: 'flex', alignItems: 'center', color: '#a1a1aa', fontSize: '0.85rem', cursor: 'pointer', transition: 'color 0.2s' }} onMouseEnter={(e) => e.currentTarget.style.color = '#fff'} onMouseLeave={(e) => e.currentTarget.style.color = '#a1a1aa'}>Resources</div>
             </div>
             <div style={{ display: 'flex', alignItems: 'center', gap: '15px', color: '#a1a1aa', fontSize: '0.8rem' }}>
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
                    fontSize: 14,
                    padding: { top: 10 },
                    scrollBeyondLastLine: false,
                    smoothScrolling: true
                 }}
              />
           )}
           {!loadingFiles && files.length > 0 && files[activeFileIndex] && files[activeFileIndex].name.endsWith('/') && (
              <div style={{ padding: '20px', color: '#a1a1aa', fontSize: '0.85rem' }}>
                Select a file to edit
              </div>
           )}
        </div>

        <div style={{ padding: '12px 20px', borderTop: '1px solid rgba(255,255,255,0.05)', borderBottom: '1px solid rgba(255,255,255,0.05)', display: 'flex', justifyContent: 'space-between', alignItems: 'center', background: '#181825' }}>
           <div style={{ display: 'flex', gap: '10px' }}>
              <button onClick={handleRunCode} style={{ background: '#10b981', color: '#fff', border: 'none', padding: '8px 16px', borderRadius: '6px', cursor: 'pointer', display: 'flex', alignItems: 'center', gap: '6px', fontSize: '0.85rem', fontWeight: 600 }}>
                 <Play size={14} fill="#fff" /> Run
              </button>
              <button onClick={handleReset} style={{ background: 'transparent', color: '#fff', border: '1px solid rgba(255,255,255,0.1)', padding: '8px 12px', borderRadius: '6px', cursor: 'pointer', display: 'flex', alignItems: 'center', gap: '6px', fontSize: '0.85rem' }}>
                 <RotateCcw size={14} /> Reset
              </button>
              <button style={{ background: 'transparent', color: '#fff', border: '1px solid rgba(255,255,255,0.1)', padding: '8px 12px', borderRadius: '6px', cursor: 'pointer', display: 'flex', alignItems: 'center', gap: '6px', fontSize: '0.85rem' }}>
                 <Save size={14} /> Save
              </button>
           </div>
           <button style={{ background: '#a855f7', color: '#fff', border: 'none', padding: '8px 24px', borderRadius: '6px', cursor: 'pointer', fontSize: '0.85rem', fontWeight: 600 }}>
              Submit Code
           </button>
        </div>

        <div style={{ height: '300px', background: '#0a0a0f', display: 'flex', flexDirection: 'column' }}>
           <div style={{ padding: '0 20px', borderBottom: '1px solid rgba(255,255,255,0.05)', fontSize: '0.8rem', color: '#a1a1aa', display: 'flex', justifyContent: 'space-between', alignItems: 'center' }}>
              <div style={{ display: 'flex', gap: '25px' }}>
                 <span onClick={() => setActiveBottomTab('output')} style={{ color: activeBottomTab === 'output' ? '#fff' : '#a1a1aa', borderBottom: activeBottomTab === 'output' ? '2px solid #a855f7' : '2px solid transparent', padding: '10px 0', fontWeight: activeBottomTab === 'output' ? 600 : 400, cursor: 'pointer', transition: 'color 0.2s' }}>Terminal</span>
                 <span onClick={() => setActiveBottomTab('tests')} style={{ color: activeBottomTab === 'tests' ? '#fff' : '#a1a1aa', borderBottom: activeBottomTab === 'tests' ? '2px solid #a855f7' : '2px solid transparent', padding: '10px 0', fontWeight: activeBottomTab === 'tests' ? 600 : 400, cursor: 'pointer', transition: 'color 0.2s' }}>Tests</span>
              </div>
              <span style={{ cursor: 'pointer', transition: 'color 0.2s' }} onMouseEnter={(e) => e.currentTarget.style.color = '#fff'} onMouseLeave={(e) => e.currentTarget.style.color = '#a1a1aa'} onClick={() => { if(terminalRef.current) terminalRef.current.clear(); }}>Clear</span>
           </div>
           
           {activeBottomTab === 'output' && (
             <div style={{ flex: 1, padding: '10px 10px 10px 20px', overflow: 'hidden' }}>
                <div ref={terminalContainerRef} style={{ width: '100%', height: '100%' }} />
             </div>
           )}
           {activeBottomTab === 'tests' && (
             <div style={{ padding: '15px 20px', fontSize: '0.85rem', color: '#a1a1aa', flex: 1 }}>
               Test cases will appear here.
             </div>
           )}
        </div>
        </div>
      </div>
      
      {/* Floating Action Buttons */}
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
    </>
  );
};
