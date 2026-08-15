import React, { useRef, useEffect } from 'react';
import { Terminal } from 'xterm';
import { FitAddon } from '@xterm/addon-fit';
import 'xterm/css/xterm.css';
import { LinuxEngine } from '../../../engines/LinuxEngine';

export const LinuxTerminalPanel: React.FC = () => {
  const terminalContainerRef = useRef<HTMLDivElement | null>(null);
  const terminalRef = useRef<Terminal | null>(null);
  const fitAddonRef = useRef<FitAddon | null>(null);
  const inputBufferRef = useRef<string>('');
  const historyRef = useRef<string[]>([]);
  const historyIndexRef = useRef<number>(-1);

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
        fontFamily: "'Fira Code', 'JetBrains Mono', Consolas, monospace",
        fontSize: 14,
        lineHeight: 1.3
      });

      const fitAddon = new FitAddon();
      term.loadAddon(fitAddon);
      term.open(terminalContainerRef.current);

      terminalRef.current = term;
      fitAddonRef.current = fitAddon;

      // Welcome Banner
      term.writeln('\x1b[1;32mWelcome to AgenEra Ubuntu Linux Sandbox (Bash 5.2)\x1b[0m');
      term.writeln('\x1b[90mType Linux commands below, press Tab to autocomplete.\x1b[0m');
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

      let isMounted = true;
      const handleResize = () => {
        if (!isMounted) return;
        try {
          fitAddon.fit();
        } catch (e) {}
      };
      window.addEventListener('resize', handleResize);
      setTimeout(handleResize, 100);

      return () => {
        isMounted = false;
        window.removeEventListener('resize', handleResize);
        term.dispose();
        terminalRef.current = null;
      };
    }
  }, []);

  return <div ref={terminalContainerRef} style={{ width: '100%', height: '100%' }} />;
};
