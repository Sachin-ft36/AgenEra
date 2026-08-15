import React, { useRef, useEffect, useState } from 'react';
import { Terminal } from 'xterm';
import { FitAddon } from '@xterm/addon-fit';
import { 
  PlaySquare, Terminal as TerminalIcon, History, RotateCcw, 
  Folder, File, FolderOpen, ChevronRight, ChevronDown 
} from 'lucide-react';
import 'xterm/css/xterm.css';
import { LinuxEngine, type LinuxFileNode } from '../../../engines/LinuxEngine';

export const LinuxWorkspace: React.FC = () => {
  const terminalContainerRef = useRef<HTMLDivElement | null>(null);
  const terminalRef = useRef<Terminal | null>(null);
  const fitAddonRef = useRef<FitAddon | null>(null);
  const inputBufferRef = useRef<string>('');
  const historyRef = useRef<string[]>([]);
  const historyIndexRef = useRef<number>(-1);

  const [activeRightTab, setActiveRightTab] = useState<'quick' | 'explorer' | 'history'>('quick');
  const [commandHistory, setCommandHistory] = useState<string[]>([]);

  const [isCompleted, setIsCompleted] = useState<boolean>(false);
  const [expandedFolders, setExpandedFolders] = useState<Record<string, boolean>>({
    'home': true,
    'student': true,
    'projects': true,
    'notes': true
  });

  const quickCommands = [
    { cmd: 'whatis grep', desc: 'Inspect grep manual summary' },
    { cmd: 'man grep', desc: 'View complete grep man page' },
    { cmd: 'ls -la', desc: 'List directory files & details' },
    { cmd: 'pwd', desc: 'Print working directory' },
    { cmd: 'cat notes/todo.txt', desc: 'Print todo notes file' },
    { cmd: 'grep "Linux" notes/todo.txt', desc: 'Filter matching lines' },
    { cmd: 'ps aux', desc: 'List running processes' },
    { cmd: 'whoami', desc: 'Print current username' }
  ];

  const getPromptString = (cwd: string) => {
    const displayCwd = cwd === '/home/student' ? '~' : cwd.replace('/home/student', '~');
    return `\x1b[1;32mstudent@codedex\x1b[0m:\x1b[1;34m${displayCwd}\x1b[0m$ `;
  };

  const writePrompt = (term: Terminal) => {
    term.write(`\r\n${getPromptString(LinuxEngine.getCwd())}`);
  };

  const processCommand = async (term: Terminal, commandText: string) => {
    const trimmed = commandText.trim();
    if (trimmed) {
      historyRef.current.unshift(trimmed);
      historyIndexRef.current = -1;
      setCommandHistory(prev => Array.from(new Set([trimmed, ...prev])));

      // Mission Validation for grep lesson
      if (trimmed.toLowerCase().includes('whatis grep') || trimmed.toLowerCase().includes('man grep')) {
        if (!isCompleted) {
          setIsCompleted(true);
        }
      }

      const res = await LinuxEngine.executeCommand(trimmed);
      if (res.shouldClear) {
        term.clear();
      } else if (res.output) {
        term.write(`\r\n${res.output.replace(/\n/g, '\r\n')}`);
      }
    }
    writePrompt(term);
  };

  useEffect(() => {
    if (terminalContainerRef.current && !terminalRef.current) {
      const term = new Terminal({
        cursorBlink: true,
        theme: {
          background: '#070913',
          foreground: '#4ade80',
          cursor: '#22c55e',
          selectionBackground: 'rgba(34, 197, 94, 0.3)'
        },
        fontFamily: "'Fira Code', Consolas, monospace",
        fontSize: 14
      });

      const fitAddon = new FitAddon();
      term.loadAddon(fitAddon);
      term.open(terminalContainerRef.current);

      terminalRef.current = term;
      fitAddonRef.current = fitAddon;

      // Welcome Banner
      term.writeln('\x1b[1;32mWelcome to AgenEra Ubuntu Linux Sandbox (Bash 5.2)\x1b[0m');
      term.writeln('\x1b[90mType Linux commands below, press Tab to autocomplete, or click items in the sidebar.\x1b[0m');
      term.write(getPromptString(LinuxEngine.getCwd()));

      term.onData((data) => {
        if (data === '\r') {
          // Enter
          const cmd = inputBufferRef.current;
          inputBufferRef.current = '';
          processCommand(term, cmd);
        } else if (data === '\x7f') {
          // Backspace
          if (inputBufferRef.current.length > 0) {
            inputBufferRef.current = inputBufferRef.current.slice(0, -1);
            term.write('\b \b');
          }
        } else if (data === '\t') {
          // Tab Autocompletion
          const buffer = inputBufferRef.current;
          const matches = LinuxEngine.autocomplete(buffer);
          if (matches.length === 1) {
            const parts = buffer.split(/\s+/);
            if (parts.length === 1) {
              const completed = matches[0] + ' ';
              while (inputBufferRef.current.length > 0) {
                term.write('\b \b');
                inputBufferRef.current = inputBufferRef.current.slice(0, -1);
              }
              inputBufferRef.current = completed;
              term.write(completed);
            } else {
              const lastPart = parts[parts.length - 1];
              const prefix = buffer.substring(0, buffer.length - lastPart.length);
              const completed = prefix + matches[0];
              while (inputBufferRef.current.length > 0) {
                term.write('\b \b');
                inputBufferRef.current = inputBufferRef.current.slice(0, -1);
              }
              inputBufferRef.current = completed;
              term.write(completed);
            }
          } else if (matches.length > 1) {
            term.write(`\r\n${matches.join('  ')}`);
            writePrompt(term);
            term.write(inputBufferRef.current);
          }
        } else if (data === '\x03') {
          // Ctrl + C
          term.write('^C');
          inputBufferRef.current = '';
          writePrompt(term);
        } else if (data === '\x0c') {
          // Ctrl + L (Clear)
          term.clear();
          inputBufferRef.current = '';
          term.write(getPromptString(LinuxEngine.getCwd()));
        } else if (data === '\x1b[A') {
          // Up Arrow
          if (historyRef.current.length > 0) {
            if (historyIndexRef.current < historyRef.current.length - 1) {
              historyIndexRef.current++;
              const prevCmd = historyRef.current[historyIndexRef.current];
              while (inputBufferRef.current.length > 0) {
                term.write('\b \b');
                inputBufferRef.current = inputBufferRef.current.slice(0, -1);
              }
              inputBufferRef.current = prevCmd;
              term.write(prevCmd);
            }
          }
        } else if (data === '\x1b[B') {
          // Down Arrow
          if (historyIndexRef.current > 0) {
            historyIndexRef.current--;
            const nextCmd = historyRef.current[historyIndexRef.current];
            while (inputBufferRef.current.length > 0) {
              term.write('\b \b');
              inputBufferRef.current = inputBufferRef.current.slice(0, -1);
            }
            inputBufferRef.current = nextCmd;
            term.write(nextCmd);
          } else if (historyIndexRef.current === 0) {
            historyIndexRef.current = -1;
            while (inputBufferRef.current.length > 0) {
              term.write('\b \b');
              inputBufferRef.current = inputBufferRef.current.slice(0, -1);
            }
          }
        } else if (data.length === 1 && data >= ' ') {
          inputBufferRef.current += data;
          term.write(data);
        }
      });

      const handleResize = () => {
        try {
          fitAddon.fit();
        } catch (e) {}
      };
      window.addEventListener('resize', handleResize);
      setTimeout(handleResize, 100);

      return () => {
        window.removeEventListener('resize', handleResize);
        term.dispose();
        terminalRef.current = null;
      };
    }
  }, []);

  const runQuickCommand = (command: string) => {
    if (terminalRef.current) {
      terminalRef.current.write(command);
      inputBufferRef.current = '';
      processCommand(terminalRef.current, command);
      terminalRef.current.focus();
    }
  };

  const handleResetFS = () => {
    LinuxEngine.resetFS();
    if (terminalRef.current) {
      terminalRef.current.clear();
      terminalRef.current.writeln('\x1b[1;33m[FS Reset] Virtual Ubuntu filesystem restored to initial state.\x1b[0m');
      writePrompt(terminalRef.current);
      terminalRef.current.focus();
    }
  };

  const toggleFolder = (folderPath: string) => {
    setExpandedFolders(prev => ({ ...prev, [folderPath]: !prev[folderPath] }));
  };

  const renderFileTree = (node: LinuxFileNode, pathPrefix: string = '') => {
    const currentPath = pathPrefix ? `${pathPrefix}/${node.name}` : node.name;
    const isExpanded = expandedFolders[currentPath] ?? true;

    if (node.type === 'dir') {
      return (
        <div key={currentPath} style={{ marginLeft: pathPrefix ? '12px' : '0' }}>
          <div
            onClick={() => toggleFolder(currentPath)}
            style={{
              display: 'flex',
              alignItems: 'center',
              gap: '6px',
              padding: '4px 6px',
              borderRadius: '5px',
              cursor: 'pointer',
              color: '#38bdf8',
              fontSize: '0.78rem',
              fontWeight: 700
            }}
          >
            {isExpanded ? <ChevronDown size={14} /> : <ChevronRight size={14} />}
            {isExpanded ? <FolderOpen size={14} color="#38bdf8" /> : <Folder size={14} color="#38bdf8" />}
            <span>{node.name}</span>
          </div>

          {isExpanded && node.children && (
            <div style={{ display: 'flex', flexDirection: 'column' }}>
              {Object.values(node.children).map(child => renderFileTree(child, currentPath))}
            </div>
          )}
        </div>
      );
    }

    return (
      <div
        key={currentPath}
        onClick={() => {
          let relativePath = currentPath.replace(/^home\/student\/?/, '');
          if (!relativePath) relativePath = node.name;
          runQuickCommand(`cat ${relativePath}`);
        }}
        style={{
          marginLeft: '24px',
          display: 'flex',
          alignItems: 'center',
          justifyContent: 'space-between',
          padding: '3px 6px',
          borderRadius: '5px',
          cursor: 'pointer',
          color: '#cbd5e1',
          fontSize: '0.75rem',
          fontFamily: 'monospace'
        }}
        title={`Click to run "cat ${node.name}"`}
      >
        <div style={{ display: 'flex', alignItems: 'center', gap: '6px' }}>
          <File size={13} color="#a7f3d0" />
          <span>{node.name}</span>
        </div>
        <span style={{ fontSize: '0.65rem', color: '#64748b' }}>{node.size}B</span>
      </div>
    );
  };

  const rootFS = LinuxEngine.getFilesystemTree();

  return (
    <div style={{ flex: 1, display: 'flex', flexDirection: 'column', background: '#070913', borderRadius: '12px', border: '1px solid rgba(255,255,255,0.07)', overflow: 'hidden' }}>
      
      {/* Header Bar */}
      <div style={{ display: 'flex', alignItems: 'center', justifyContent: 'space-between', padding: '0 18px', height: '48px', borderBottom: '1px solid rgba(255,255,255,0.06)', background: '#101322' }}>
        <div style={{ display: 'flex', gap: '20px', height: '100%', alignItems: 'center' }}>
          <div style={{ color: '#fff', fontWeight: 800, fontSize: '0.85rem', display: 'flex', alignItems: 'center', gap: '8px' }}>
            <PlaySquare size={16} color="#34d399" />
            Linux Terminal Workspace
          </div>
          <span style={{ color: '#34d399', fontSize: '0.72rem', fontFamily: 'monospace', background: 'rgba(52, 211, 153, 0.12)', border: '1px solid rgba(52, 211, 153, 0.25)', padding: '2px 8px', borderRadius: '8px', fontWeight: 700 }}>
            student@codedex:~$
          </span>
        </div>
        <div style={{ display: 'flex', alignItems: 'center', gap: '14px', color: '#94a3b8', fontSize: '0.78rem' }}>
          <button
            onClick={handleResetFS}
            style={{
              background: 'rgba(255,255,255,0.05)',
              border: '1px solid rgba(255,255,255,0.1)',
              color: '#cbd5e1',
              padding: '4px 10px',
              borderRadius: '6px',
              cursor: 'pointer',
              fontSize: '0.72rem',
              fontWeight: 700,
              display: 'flex',
              alignItems: 'center',
              gap: '6px',
              transition: 'all 0.2s ease'
            }}
            onMouseEnter={(e) => { e.currentTarget.style.background = 'rgba(255,255,255,0.1)'; e.currentTarget.style.color = '#fff'; }}
            onMouseLeave={(e) => { e.currentTarget.style.background = 'rgba(255,255,255,0.05)'; e.currentTarget.style.color = '#cbd5e1'; }}
            title="Reset filesystem to initial state"
          >
            <RotateCcw size={12} /> Reset FS
          </button>
          <span style={{ color: '#34d399', fontWeight: 700, display: 'flex', alignItems: 'center', gap: '6px' }}>
            ● Connected (Ubuntu Bash 5.2)
          </span>
        </div>
      </div>



      {/* Main Terminal + Sidebar Split */}
      <div style={{ flex: 1, display: 'flex', overflow: 'hidden' }}>
        {/* Terminal Area */}
        <div style={{ flex: 1, padding: '12px', display: 'flex', flexDirection: 'column' }}>
          <div ref={terminalContainerRef} style={{ width: '100%', height: '100%' }} />
        </div>

        {/* Sidebar Tabs & Interactive Content */}
        <div style={{ width: '300px', borderLeft: '1px solid rgba(255,255,255,0.06)', background: '#0e111d', display: 'flex', flexDirection: 'column' }}>
          
          {/* Sidebar Tab Switcher */}
          <div style={{ display: 'flex', borderBottom: '1px solid rgba(255,255,255,0.06)', background: '#090b14' }}>
            <button
              onClick={() => setActiveRightTab('quick')}
              style={{
                flex: 1,
                padding: '9px 4px',
                background: activeRightTab === 'quick' ? 'rgba(52, 211, 153, 0.12)' : 'transparent',
                border: 'none',
                borderBottom: activeRightTab === 'quick' ? '2px solid #34d399' : 'none',
                color: activeRightTab === 'quick' ? '#34d399' : '#94a3b8',
                fontSize: '0.72rem',
                fontWeight: 800,
                cursor: 'pointer',
                display: 'flex',
                alignItems: 'center',
                justifyContent: 'center',
                gap: '4px'
              }}
            >
              <TerminalIcon size={12} /> Commands
            </button>
            <button
              onClick={() => setActiveRightTab('explorer')}
              style={{
                flex: 1,
                padding: '9px 4px',
                background: activeRightTab === 'explorer' ? 'rgba(56, 189, 248, 0.12)' : 'transparent',
                border: 'none',
                borderBottom: activeRightTab === 'explorer' ? '2px solid #38bdf8' : 'none',
                color: activeRightTab === 'explorer' ? '#38bdf8' : '#94a3b8',
                fontSize: '0.72rem',
                fontWeight: 800,
                cursor: 'pointer',
                display: 'flex',
                alignItems: 'center',
                justifyContent: 'center',
                gap: '4px'
              }}
            >
              <Folder size={12} /> Explorer
            </button>
            <button
              onClick={() => setActiveRightTab('history')}
              style={{
                flex: 1,
                padding: '9px 4px',
                background: activeRightTab === 'history' ? 'rgba(168, 85, 247, 0.12)' : 'transparent',
                border: 'none',
                borderBottom: activeRightTab === 'history' ? '2px solid #a855f7' : 'none',
                color: activeRightTab === 'history' ? '#c084fc' : '#94a3b8',
                fontSize: '0.72rem',
                fontWeight: 800,
                cursor: 'pointer',
                display: 'flex',
                alignItems: 'center',
                justifyContent: 'center',
                gap: '4px'
              }}
            >
              <History size={12} /> History
            </button>
          </div>

          {/* TAB 1: QUICK COMMANDS */}
          {activeRightTab === 'quick' && (
            <div style={{ flex: 1, overflowY: 'auto', padding: '10px', display: 'flex', flexDirection: 'column', gap: '6px' }}>
              {quickCommands.map((item, idx) => (
                <div
                  key={idx}
                  onClick={() => runQuickCommand(item.cmd)}
                  style={{
                    padding: '8px 10px',
                    background: 'rgba(255,255,255,0.03)',
                    border: '1px solid rgba(255,255,255,0.06)',
                    borderRadius: '8px',
                    cursor: 'pointer',
                    transition: 'all 0.2s ease'
                  }}
                  onMouseEnter={(e) => { e.currentTarget.style.background = 'rgba(16, 185, 129, 0.12)'; e.currentTarget.style.borderColor = 'rgba(16, 185, 129, 0.3)'; }}
                  onMouseLeave={(e) => { e.currentTarget.style.background = 'rgba(255,255,255,0.03)'; e.currentTarget.style.borderColor = 'rgba(255,255,255,0.06)'; }}
                >
                  <code style={{ color: '#34d399', fontSize: '0.78rem', fontWeight: 800, fontFamily: 'monospace', display: 'block' }}>
                    $ {item.cmd}
                  </code>
                  <span style={{ color: '#94a3b8', fontSize: '0.68rem', marginTop: '2px', display: 'block', fontWeight: 600 }}>
                    {item.desc}
                  </span>
                </div>
              ))}
            </div>
          )}

          {/* TAB 2: LIVE FILESYSTEM TREE EXPLORER */}
          {activeRightTab === 'explorer' && (
            <div style={{ flex: 1, overflowY: 'auto', padding: '10px', display: 'flex', flexDirection: 'column', gap: '4px' }}>
              <div style={{ fontSize: '0.7rem', color: '#94a3b8', fontWeight: 700, marginBottom: '6px', paddingLeft: '4px' }}>
                📁 Virtual Ubuntu File Tree (/home/student)
              </div>
              {renderFileTree(rootFS)}
            </div>
          )}

          {/* TAB 3: COMMAND HISTORY */}
          {activeRightTab === 'history' && (
            <div style={{ flex: 1, overflowY: 'auto', padding: '10px', display: 'flex', flexDirection: 'column', gap: '6px' }}>
              <div style={{ fontSize: '0.72rem', color: '#94a3b8', fontWeight: 800, marginBottom: '4px', display: 'flex', alignItems: 'center', gap: '6px' }}>
                <History size={13} color="#a855f7" /> Executed Command History
              </div>
              {commandHistory.length === 0 ? (
                <div style={{ color: '#64748b', fontSize: '0.72rem', fontStyle: 'italic', padding: '14px 6px', textAlign: 'center' }}>
                  No commands executed yet. Type commands in terminal to record history.
                </div>
              ) : (
                commandHistory.map((cmd, i) => (
                  <div
                    key={i}
                    onClick={() => runQuickCommand(cmd)}
                    style={{
                      color: '#e2e8f0',
                      fontSize: '0.74rem',
                      fontFamily: 'monospace',
                      cursor: 'pointer',
                      padding: '6px 10px',
                      borderRadius: '6px',
                      background: 'rgba(255,255,255,0.02)',
                      border: '1px solid rgba(255,255,255,0.04)',
                      transition: 'all 0.15s ease'
                    }}
                    onMouseEnter={(e) => { e.currentTarget.style.color = '#34d399'; e.currentTarget.style.background = 'rgba(52, 211, 153, 0.1)'; }}
                    onMouseLeave={(e) => { e.currentTarget.style.color = '#e2e8f0'; e.currentTarget.style.background = 'rgba(255,255,255,0.02)'; }}
                  >
                    › {cmd}
                  </div>
                ))
              )}
            </div>
          )}

        </div>
      </div>
    </div>
  );
};
