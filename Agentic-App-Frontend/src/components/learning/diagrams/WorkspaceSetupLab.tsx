import React, { useState, useEffect, useRef } from 'react';
import {
  Code2, Terminal, FolderGit2, Play, CheckCircle2, ChevronRight,
  RotateCcw, AlertTriangle, Check, FileCode, Bot, Circle
} from 'lucide-react';
import { useLearningStore } from '../../../store/useLearningStore';
import { InteractionBlock } from '../blocks/InteractionBlock';

export const WorkspaceSetupLab: React.FC = () => {
  const terminalRef = useRef<HTMLDivElement>(null);
  const contentTopRef = useRef<HTMLDivElement>(null);
  const recordEvidence = useLearningStore(state => state.recordEvidence);
  const activeTaskId = useLearningStore(state => state.activeTaskId);

  // State for step tracking
  const [activeStep, setActiveStep] = useState(1);
  const [completedSteps, setCompletedSteps] = useState<number[]>([]);

  // State for Step 1
  const [activeTool, setActiveTool] = useState<string | null>(null);
  const [toolChecked, setToolChecked] = useState({ editor: false, python: false, terminal: false, workspace: false });

  // State for Step 2 & 3 (Editor)
  const defaultCode = 'print("Hello, Python")';
  const errorCode = 'print("Hello, Python"';

  const [editorCode, setEditorCode] = useState(defaultCode);
  const [runState, setRunState] = useState<'idle' | 'executing' | 'success' | 'error' | 'final_success'>('idle');
  const [terminalOutput, setTerminalOutput] = useState<string[]>(['$ python main.py']);

  // Lab logic state
  const [hasRunOnce, setHasRunOnce] = useState(false);
  const [hasChangedCode, setHasChangedCode] = useState(false);
  const [hasSeenError, setHasSeenError] = useState(false);
  const [hasFixedError, setHasFixedError] = useState(false);
  const [hasCompletedFinal, setHasCompletedFinal] = useState(false);

  // Check completion
  const checkProgress = () => {
    let count = 0;
    if (Object.values(toolChecked).every(v => v)) count++;
    if (hasRunOnce) count++;
    if (hasChangedCode) count++;
    if (hasSeenError && hasFixedError) count++;
    if (hasCompletedFinal) count++;
    return count;
  };
  const verifiedCount = checkProgress();

  useEffect(() => {
    if (Object.values(toolChecked).every(v => v) && !completedSteps.includes(1)) {
      setCompletedSteps(prev => [...prev, 1]);
      if (activeTaskId) recordEvidence(activeTaskId, 'req_setup_tools', true);
    }
  }, [toolChecked]);

  useEffect(() => {
    if (hasChangedCode && !completedSteps.includes(2)) {
      setCompletedSteps(prev => [...prev, 2]);
      if (activeTaskId) recordEvidence(activeTaskId, 'req_setup_run', true);
    }
  }, [hasChangedCode]);

  useEffect(() => {
    if (hasFixedError && !completedSteps.includes(3)) {
      setCompletedSteps(prev => [...prev, 3]);
      if (activeTaskId && hasCompletedFinal) recordEvidence(activeTaskId, 'req_setup_verify', true);
    }
  }, [hasFixedError, hasCompletedFinal]);

  useEffect(() => {
    if (terminalRef.current) {
      terminalRef.current.scrollTop = terminalRef.current.scrollHeight;
    }
  }, [terminalOutput, runState]);

  const handleRun = () => {
    setRunState('executing');

    // Simulate execution delay
    setTimeout(() => {
      let newOutput = [...terminalOutput];

      // Syntax Error Check (Intentionally missing parenthesis)
      if (editorCode === errorCode || (editorCode.includes('print(') && !editorCode.includes(')'))) {
        newOutput.push('  File "main.py", line 1');
        newOutput.push(`    ${editorCode}`);
        newOutput.push('          ^');
        newOutput.push('SyntaxError: unexpected EOF while parsing');
        setTerminalOutput(newOutput);
        setRunState('error');
        if (!hasSeenError) setHasSeenError(true);
        return;
      }

      // Final Challenge Check (needs 3 prints)
      const prints = editorCode.split('\\n').filter(l => l.trim().startsWith('print('));
      if (prints.length >= 3 && hasFixedError && activeStep === 3) {
        // Extract string values
        const outputLines = prints.map(line => {
          const match = line.match(/print\\(["'](.+)["']\\)/);
          return match ? match[1] : '';
        });
        newOutput.push(...outputLines);
        setTerminalOutput(newOutput);
        setRunState('final_success');
        setHasCompletedFinal(true);
        if (activeTaskId) recordEvidence(activeTaskId, 'req_setup_verify', true);
        return;
      }

      // Normal Run Check
      const simpleMatch = editorCode.match(/print\s*\(\s*["'](.*?)["']\s*\)/);
      if (simpleMatch) {
        newOutput.push(simpleMatch[1]);
        setTerminalOutput(newOutput);
        setRunState('success');
        if (!hasRunOnce) setHasRunOnce(true);
        if (hasRunOnce && editorCode !== defaultCode) setHasChangedCode(true);
        if (hasSeenError) setHasFixedError(true);
      } else {
        newOutput.push('Error: Code does not output anything recognizable.');
        setTerminalOutput(newOutput);
        setRunState('error');
      }
    }, 1500); // 1.5s animation
  };

  const handleToolClick = (tool: string) => {
    setActiveTool(tool);
    setToolChecked(prev => ({ ...prev, [tool]: true }));
  };

  return (
    <div style={{ width: '100%', margin: '40px auto', fontFamily: '"Inter", sans-serif', color: '#e2e8f0' }}>

      {/* ==========================================
          2. HERO & PROGRESS
      ========================================== */}
      <section style={{ textAlign: 'center', marginBottom: '60px' }}>
        <div style={{ color: '#94a3b8', fontSize: '0.85rem', fontWeight: 800, letterSpacing: '0.15em', textTransform: 'uppercase', marginBottom: '16px' }}>
          SECTION 02
        </div>
        <h1 style={{ fontSize: 'clamp(2rem, 4vw, 3rem)', fontWeight: 900, margin: '0 0 16px 0', color: '#f8fafc', letterSpacing: '-0.02em' }}>
          Build Your Engineering Workspace
        </h1>
        <p style={{ fontSize: '1.25rem', color: '#94a3b8', maxWidth: '600px', margin: '0 auto 16px auto', lineHeight: 1.6 }}>
          Before we write serious code, let's make sure your tools can actually run it.
        </p>
        <p style={{ fontSize: '0.95rem', color: '#64748b', maxWidth: '500px', margin: '0 auto 32px auto' }}>
          You don't need a complicated setup. You need a reliable place to write code, run it, and see what happened.
        </p>

        <div style={{
          background: 'rgba(52, 211, 153, 0.05)',
          border: '1px solid rgba(52, 211, 153, 0.2)',
          display: 'inline-flex',
          alignItems: 'center',
          gap: '12px',
          padding: '8px 20px',
          borderRadius: '100px'
        }}>
          <div style={{ fontSize: '0.8rem', fontWeight: 800, color: '#34d399', letterSpacing: '1px' }}>WORKSPACE SETUP</div>
          <div style={{ width: '1px', height: '14px', background: 'rgba(52, 211, 153, 0.3)' }} />
          <div style={{ fontSize: '0.9rem', fontWeight: 700, color: '#f8fafc' }}>
            {verifiedCount} / 5 VERIFIED
          </div>
        </div>
      </section>

      {/* ==========================================
          4. STEP NAVIGATION
      ========================================== */}
      <div ref={contentTopRef} style={{ display: 'flex', gap: '40px', alignItems: 'flex-start', position: 'relative' }}>
        
        {/* LEFT SIDEBAR: NAVIGATION */}
        <div style={{ width: '320px', flexShrink: 0, position: 'sticky', top: '100px' }}>
          <div style={{ marginBottom: '24px' }}>
            <div style={{ display: 'flex', alignItems: 'center', gap: '12px', marginBottom: '12px' }}>
              <div style={{ width: '24px', height: '1px', background: '#3b82f6' }} />
              <h3 style={{ fontSize: '0.85rem', fontWeight: 800, color: '#94a3b8', margin: 0, textTransform: 'uppercase', letterSpacing: '0.15em' }}>
                Lab Navigation
              </h3>
              <div style={{ flex: 1, height: '1px', background: 'rgba(255,255,255,0.05)' }} />
            </div>
            <p style={{ fontSize: '0.95rem', color: '#64748b', margin: 0, paddingLeft: '36px' }}>
              Follow the instructions and click the tabs below to proceed to the next step.
            </p>
          </div>
          <div style={{ display: 'flex', flexDirection: 'column', background: '#0a0a0c', border: '1px solid #27272a', borderRadius: '16px', overflow: 'hidden', marginBottom: '40px', boxShadow: '0 4px 20px rgba(0,0,0,0.2)' }}>
        {[
          { num: 1, title: 'Meet Your Tools' },
          { num: 2, title: 'Run Your First Program' },
          { num: 3, title: 'Verify Your Workspace' }
        ].map(step => {
          const isActive = activeStep === step.num;
          const isCompleted = completedSteps.includes(step.num);
          const isNext = !isActive && !isCompleted && step.num === Math.max(1, ...completedSteps) + 1;

          return (
            <div
              key={step.num}
              onClick={() => {
                setActiveStep(step.num);
                const scrollContainer = document.querySelector('.content-scroll-container');
                if (scrollContainer) {
                  scrollContainer.scrollTop = 0;
                }
              }}
              onMouseEnter={(e) => {
                if (!isActive) {
                  e.currentTarget.style.background = 'rgba(255,255,255,0.03)';
                }
              }}
              onMouseLeave={(e) => {
                if (!isActive) {
                  e.currentTarget.style.background = isCompleted ? 'rgba(16, 185, 129, 0.02)' : 'transparent';
                }
              }}
              style={{
                background: isActive ? 'rgba(59, 130, 246, 0.08)' : isCompleted ? 'rgba(16, 185, 129, 0.02)' : 'transparent',
                borderBottom: step.num !== 3 ? '1px solid #1f1f22' : 'none',
                padding: '24px 20px',
                cursor: 'pointer',
                transition: 'all 0.2s ease',
                display: 'flex',
                alignItems: 'center',
                gap: '16px',
                position: 'relative',
              }}
            >
              {isActive && <div style={{ position: 'absolute', left: 0, top: 0, bottom: 0, width: '4px', background: '#3b82f6', borderTopRightRadius: '4px', borderBottomRightRadius: '4px' }} />}
              <div style={{
                width: '36px', height: '36px', borderRadius: '50%',
                background: isActive ? '#3b82f6' : isCompleted ? '#10b981' : '#18181b',
                color: isActive || isCompleted ? '#fff' : '#64748b',
                display: 'flex', alignItems: 'center', justifyContent: 'center',
                transition: 'all 0.2s ease',
                boxShadow: isNext ? '0 0 15px rgba(59, 130, 246, 0.3)' : 'none',
                animation: isNext ? 'pulse 2s infinite' : 'none'
              }}>
                {isCompleted ? <Check size={18} /> : isActive ? <Circle fill="currentColor" size={14} /> : <Circle size={18} />}
              </div>
              <div>
                <div style={{ fontSize: '0.8rem', fontWeight: 700, color: isActive ? '#60a5fa' : isCompleted ? '#34d399' : '#64748b', marginBottom: '6px', textTransform: 'uppercase' }}>STEP {step.num}</div>
                <div style={{ fontSize: '1.1rem', fontWeight: 800, color: isActive || isCompleted ? '#f8fafc' : '#94a3b8' }}>{step.title}</div>
              </div>
            </div>
          );
        })}
          </div>
        </div>

        {/* RIGHT AREA: STEP CONTENT */}
        <div style={{ flex: 1, minWidth: 0 }}>

      {/* ==========================================
          STEP 1: MEET YOUR TOOLS
      ========================================== */}
      {activeStep === 1 && (
        <InteractionBlock type="read" isCompleted={completedSteps.includes(1)}>
          <div style={{ padding: '0 20px' }}>
            <h2 style={{ fontSize: '1.75rem', fontWeight: 800, color: '#f8fafc', marginBottom: '8px' }}>Meet Your Tools</h2>
            <p style={{ color: '#94a3b8', marginBottom: '32px' }}>
              Understand what each part of your development environment does. <span style={{ color: '#60a5fa', fontWeight: 600, background: 'rgba(59, 130, 246, 0.1)', padding: '2px 8px', borderRadius: '4px' }}>Click on each to learn more.</span>
            </p>

            <div style={{ display: 'grid', gridTemplateColumns: 'repeat(auto-fit, minmax(200px, 1fr))', gap: '20px' }}>
              {[
                { id: 'editor', t: 'CODE EDITOR', icon: Code2, desc: 'Where you write and edit code.', color: '#3b82f6' },
                { id: 'python', t: 'PYTHON', icon: Bot, desc: 'The interpreter that executes your Python code.', color: '#eab308' },
                { id: 'terminal', t: 'TERMINAL', icon: Terminal, desc: 'Where you run commands and see program output.', color: '#10b981' },
                { id: 'workspace', t: 'WORKSPACE', icon: FolderGit2, desc: 'Your organized project area.', color: '#a855f7' }
              ].map(tool => (
                <div
                  key={tool.id}
                  onClick={() => handleToolClick(tool.id)}
                  style={{
                    background: activeTool === tool.id ? `${tool.color}15` : '#111',
                    border: `1px solid ${activeTool === tool.id ? tool.color : '#27272a'}`,
                    padding: '24px',
                    borderRadius: '16px',
                    cursor: 'pointer',
                    transition: 'all 0.2s',
                    boxShadow: activeTool === tool.id ? `0 10px 30px ${tool.color}15` : 'none',
                    transform: activeTool === tool.id ? 'translateY(-4px)' : 'none'
                  }}
                >
                  <div style={{ display: 'flex', justifyContent: 'space-between' }}>
                    <tool.icon size={28} color={tool.color} />
                    {toolChecked[tool.id as keyof typeof toolChecked] && <CheckCircle2 size={20} color="#34d399" />}
                  </div>
                  <h3 style={{ fontSize: '1.1rem', fontWeight: 700, color: '#f8fafc', marginTop: '16px', marginBottom: '8px' }}>{tool.t}</h3>
                  <p style={{ fontSize: '0.85rem', color: '#94a3b8', margin: 0, lineHeight: 1.5 }}>{tool.desc}</p>
                </div>
              ))}
            </div>

            {/* Educational Mini Panel */}
            {activeTool && (
              <div style={{ marginTop: '32px', background: '#050505', border: '1px solid #222', borderRadius: '16px', padding: '32px' }}>
                {activeTool === 'editor' && (
                  <div>
                    <h4 style={{ color: '#60a5fa', marginBottom: '16px', fontSize: '0.9rem', fontWeight: 800 }}>HOW IT WORKS</h4>
                    <div style={{ background: '#1e1e1e', border: '1px solid #333', borderRadius: '8px', overflow: 'hidden' }}>
                      <div style={{ background: '#2d2d2d', padding: '8px 16px', fontSize: '0.75rem', color: '#9cdcfe' }}>main.py</div>
                      <div style={{ padding: '16px', fontFamily: 'monospace', fontSize: '0.9rem', color: '#d4d4d4' }}>
                        <span style={{ color: '#858585', marginRight: '16px' }}>1</span>
                        <span style={{ color: '#c586c0' }}>print</span>(<span style={{ color: '#ce9178' }}>"Hello"</span>)
                      </div>
                    </div>
                    <p style={{ marginTop: '16px', color: '#94a3b8', fontSize: '0.95rem' }}>This is where your program is written. It provides syntax highlighting and autocompletion.</p>
                  </div>
                )}
                {activeTool === 'python' && (
                  <div>
                    <h4 style={{ color: '#facc15', marginBottom: '16px', fontSize: '0.9rem', fontWeight: 800 }}>THE INTERPRETER</h4>
                    <div style={{ display: 'flex', alignItems: 'center', gap: '16px', justifyContent: 'center' }}>
                      <div style={{ padding: '16px', background: '#111', borderRadius: '8px', border: '1px solid #333' }}>Your Code</div>
                      <ArrowRight size={20} color="#64748b" />
                      <div style={{ padding: '16px', background: 'rgba(234, 179, 8, 0.1)', color: '#facc15', borderRadius: '8px', border: '1px solid rgba(234, 179, 8, 0.3)', fontWeight: 700 }}>Python Interpreter</div>
                      <ArrowRight size={20} color="#64748b" />
                      <div style={{ padding: '16px', background: '#111', borderRadius: '8px', border: '1px solid #333' }}>Result</div>
                    </div>
                    <p style={{ marginTop: '16px', color: '#94a3b8', fontSize: '0.95rem', textAlign: 'center' }}>Python reads your file from top to bottom, executing the instructions one by one.</p>
                  </div>
                )}
                {activeTool === 'terminal' && (
                  <div>
                    <h4 style={{ color: '#34d399', marginBottom: '16px', fontSize: '0.9rem', fontWeight: 800 }}>THE TERMINAL</h4>
                    <div style={{ background: '#000', padding: '16px', borderRadius: '8px', border: '1px solid #222', fontFamily: 'monospace', color: '#d1d5db' }}>
                      <div style={{ display: 'flex', gap: '8px', marginBottom: '8px' }}>
                        <span style={{ color: '#10b981' }}>$</span> python main.py
                      </div>
                      <div>Hello</div>
                    </div>
                    <p style={{ marginTop: '16px', color: '#94a3b8', fontSize: '0.95rem' }}>The terminal is where you issue commands to the computer and where the text output of your program is displayed.</p>
                  </div>
                )}
                {activeTool === 'workspace' && (
                  <div>
                    <h4 style={{ color: '#c084fc', marginBottom: '16px', fontSize: '0.9rem', fontWeight: 800 }}>FOLDER STRUCTURE</h4>
                    <div style={{ fontFamily: 'monospace', color: '#cbd5e1', background: '#111', padding: '16px', borderRadius: '8px', border: '1px solid #333' }}>
                      <div style={{ display: 'flex', alignItems: 'center', gap: '8px' }}><FolderGit2 size={16} color="#60a5fa" /> workspace/</div>
                      <div style={{ display: 'flex', alignItems: 'center', gap: '8px', paddingLeft: '24px', marginTop: '8px' }}><FileCode size={16} color="#34d399" /> main.py</div>
                    </div>
                    <p style={{ marginTop: '16px', color: '#94a3b8', fontSize: '0.95rem' }}>A dedicated folder ensures Python can find your files when you run them.</p>
                  </div>
                )}
              </div>
            )}

            {/* Step 1 First Check */}
            <div style={{ marginTop: '40px', background: 'rgba(59, 130, 246, 0.05)', border: '1px solid rgba(59, 130, 246, 0.2)', padding: '32px', borderRadius: '16px' }}>
              <h4 style={{ fontSize: '0.85rem', fontWeight: 800, color: '#60a5fa', marginBottom: '8px', letterSpacing: '1px' }}>ENVIRONMENT CHECK</h4>
              <h3 style={{ fontSize: '1.25rem', fontWeight: 700, color: '#f8fafc', margin: '0 0 16px 0' }}>Let's see whether Python is available.</h3>

              <div style={{ background: '#000', border: '1px solid #222', borderRadius: '12px', overflow: 'hidden' }}>
                <div style={{ background: '#111', borderBottom: '1px solid #222', padding: '8px 16px', fontSize: '0.75rem', color: '#64748b', fontWeight: 600 }}>TERMINAL</div>
                <div style={{ padding: '24px', fontFamily: 'monospace', fontSize: '0.9rem', color: '#e2e8f0' }}>
                  <div style={{ marginBottom: '16px' }}><span style={{ color: '#34d399' }}>$</span> python --version</div>
                  <div style={{ color: '#94a3b8', marginBottom: '24px' }}>Python 3.12.0</div>
                  <div style={{ color: '#34d399', display: 'flex', alignItems: 'center', gap: '8px' }}>
                    <CheckCircle2 size={16} /> Python detected in environment
                  </div>
                </div>
              </div>
              <p style={{ marginTop: '24px', color: '#94a3b8', fontSize: '0.9rem', display: 'flex', alignItems: 'start', gap: '12px' }}>
                <AlertTriangle size={18} color="#facc15" style={{ flexShrink: 0, marginTop: '2px' }} />
                <span><strong>WHY ARE WE DOING THIS?</strong> A program is just text until something executes it. We must ensure the Python interpreter is ready to read your text and follow its instructions.</span>
              </p>
            </div>

            <div style={{ display: 'flex', justifyContent: 'flex-end', marginTop: '32px' }}>
              <button
                onClick={() => setActiveStep(2)}
                disabled={verifiedCount < 1}
                style={{
                  background: verifiedCount >= 1 ? '#f8fafc' : '#27272a',
                  color: verifiedCount >= 1 ? '#0f172a' : '#64748b',
                  border: 'none', padding: '12px 24px', borderRadius: '8px', fontSize: '0.9rem', fontWeight: 700, cursor: verifiedCount >= 1 ? 'pointer' : 'not-allowed',
                  display: 'flex', alignItems: 'center', gap: '8px'
                }}
              >
                PROCEED TO STEP 2 <ChevronRight size={18} />
              </button>
            </div>
          </div>
        </InteractionBlock>
      )}

      {/* ==========================================
          STEP 2: RUN YOUR FIRST PROGRAM
      ========================================== */}
      {(activeStep === 2 || activeStep === 3) && (
        <InteractionBlock type={activeStep === 2 ? 'interactive' : 'checkpoint'} isCompleted={activeStep === 2 ? completedSteps.includes(2) : completedSteps.includes(3)}>
          <div style={{ padding: '0 20px' }}>
            <h2 style={{ fontSize: '1.75rem', fontWeight: 800, color: '#f8fafc', marginBottom: '8px' }}>
              {activeStep === 2 ? 'Run Your First Program' : 'Verify Your Workspace'}
            </h2>
            <p style={{ color: '#94a3b8', marginBottom: '32px' }}>
              {activeStep === 2 ? "Now let's make the computer do something." : "Complete the final checks to verify your workspace is ready."}
            </p>

            <div style={{ display: 'grid', gridTemplateColumns: '1fr 1fr', gap: '40px', alignItems: 'start' }}>

              {/* Left Column: Editor & Terminal */}
              <div style={{ display: 'flex', flexDirection: 'column', gap: '24px' }}>
                {/* Visual Pipeline Animation */}
                <div style={{ display: 'flex', alignItems: 'center', justifyContent: 'space-between', padding: '16px', background: '#111', borderRadius: '12px', border: '1px solid #222' }}>
                  <div style={{ display: 'flex', flexDirection: 'column', alignItems: 'center', gap: '8px' }}>
                    <div style={{ color: runState === 'executing' ? '#60a5fa' : '#475569' }}><Code2 size={24} /></div>
                    <div style={{ fontSize: '0.7rem', fontWeight: 700, color: '#64748b' }}>EDITOR</div>
                  </div>
                  <div style={{ flex: 1, height: '2px', background: runState === 'executing' ? '#3b82f6' : '#333', margin: '0 16px', position: 'relative', overflow: 'hidden' }}>
                    {runState === 'executing' && <div style={{ position: 'absolute', top: 0, left: 0, height: '100%', width: '30%', background: '#60a5fa', animation: 'slide 1.5s infinite linear' }} />}
                  </div>
                  <div style={{ display: 'flex', flexDirection: 'column', alignItems: 'center', gap: '8px' }}>
                    <div style={{ color: runState === 'executing' ? '#eab308' : '#475569' }}><Bot size={24} /></div>
                    <div style={{ fontSize: '0.7rem', fontWeight: 700, color: '#64748b' }}>PYTHON</div>
                  </div>
                  <div style={{ flex: 1, height: '2px', background: runState === 'executing' ? '#eab308' : '#333', margin: '0 16px', position: 'relative', overflow: 'hidden' }}>
                    {runState === 'executing' && <div style={{ position: 'absolute', top: 0, left: 0, height: '100%', width: '30%', background: '#facc15', animation: 'slide 1.5s infinite linear 0.2s' }} />}
                  </div>
                  <div style={{ display: 'flex', flexDirection: 'column', alignItems: 'center', gap: '8px' }}>
                    <div style={{ color: runState === 'success' || runState === 'final_success' ? '#34d399' : runState === 'error' ? '#f43f5e' : '#475569' }}><Terminal size={24} /></div>
                    <div style={{ fontSize: '0.7rem', fontWeight: 700, color: '#64748b' }}>TERMINAL</div>
                  </div>
                </div>

                {/* Mini Code Editor */}
                <div style={{ background: '#1e1e1e', border: '1px solid #333', borderRadius: '12px', overflow: 'hidden', boxShadow: '0 10px 30px rgba(0,0,0,0.5)' }}>
                  <div style={{ background: '#2d2d2d', display: 'flex', justifyContent: 'space-between', alignItems: 'center', padding: '8px 16px' }}>
                    <div style={{ fontSize: '0.75rem', color: '#9cdcfe', display: 'flex', alignItems: 'center', gap: '8px' }}>
                      <FileCode size={14} /> main.py
                    </div>
                    <div style={{ display: 'flex', gap: '8px' }}>
                      <button onClick={() => setEditorCode(defaultCode)} style={{ background: 'transparent', border: 'none', color: '#64748b', cursor: 'pointer' }} title="Reset"><RotateCcw size={14} /></button>
                      <button
                        onClick={handleRun}
                        disabled={runState === 'executing'}
                        style={{ background: '#10b981', color: '#fff', border: 'none', padding: '4px 12px', borderRadius: '4px', fontSize: '0.75rem', fontWeight: 700, display: 'flex', alignItems: 'center', gap: '4px', cursor: 'pointer' }}
                      >
                        <Play size={12} fill="currentColor" /> RUN
                      </button>
                    </div>
                  </div>
                  <div style={{ display: 'flex' }}>
                    <div style={{ padding: '16px 8px', background: '#1e1e1e', color: '#858585', fontSize: '0.9rem', fontFamily: 'monospace', textAlign: 'right', borderRight: '1px solid #333', minWidth: '32px' }}>
                      {editorCode.split('\\n').map((_, i) => <div key={i}>{i + 1}</div>)}
                    </div>
                    <textarea
                      value={editorCode}
                      onChange={(e) => setEditorCode(e.target.value)}
                      spellCheck={false}
                      style={{
                        width: '100%',
                        background: 'transparent',
                        border: 'none',
                        color: '#d4d4d4',
                        padding: '16px',
                        fontFamily: 'monospace',
                        fontSize: '0.9rem',
                        resize: 'none',
                        outline: 'none',
                        minHeight: '120px',
                        lineHeight: 1.5
                      }}
                    />
                  </div>
                </div>

                {/* Simulated Terminal */}
                <div style={{ background: '#000', border: '1px solid #222', borderRadius: '12px', overflow: 'hidden' }}>
                  <div style={{ background: '#111', borderBottom: '1px solid #222', padding: '8px 16px', fontSize: '0.75rem', color: '#64748b', fontWeight: 600 }}>TERMINAL</div>
                  <div ref={terminalRef} style={{ padding: '16px', fontFamily: 'monospace', fontSize: '0.85rem', color: '#e2e8f0', minHeight: '150px', maxHeight: '200px', overflowY: 'auto' }}>
                    {terminalOutput.map((line, i) => (
                      <div key={i} style={{ color: line.includes('Error') ? '#f43f5e' : line.startsWith('$') ? '#34d399' : '#e2e8f0', marginBottom: '4px' }}>
                        {line}
                      </div>
                    ))}
                    {runState === 'executing' && <div style={{ color: '#64748b', animation: 'pulse 1s infinite' }}>Executing...</div>}
                  </div>
                </div>
              </div>

              {/* Right Column: Instructions & Feedback */}
              <div style={{ display: 'flex', flexDirection: 'column', gap: '24px' }}>

                {/* Step 2 Feedback */}
                {activeStep === 2 && (
                  <>
                    <div style={{ background: '#111', border: '1px solid #222', padding: '24px', borderRadius: '12px' }}>
                      <h4 style={{ fontSize: '1rem', fontWeight: 700, color: '#f8fafc', marginBottom: '16px' }}>1. Run the starter code</h4>
                      {runState === 'success' && !hasChangedCode ? (
                        <div style={{ color: '#34d399', display: 'flex', alignItems: 'center', gap: '8px', fontSize: '0.9rem', fontWeight: 700 }}>
                          <CheckCircle2 size={18} /> PROGRAM RAN SUCCESSFULLY
                        </div>
                      ) : (
                        <p style={{ color: '#94a3b8', fontSize: '0.9rem', margin: 0 }}>Click the green RUN button in the editor to execute `print("Hello, Python")`.</p>
                      )}
                    </div>

                    <div style={{ background: '#111', border: '1px solid #222', padding: '24px', borderRadius: '12px', opacity: hasRunOnce ? 1 : 0.5 }}>
                      <h4 style={{ fontSize: '1rem', fontWeight: 700, color: '#f8fafc', marginBottom: '16px' }}>2. Change one thing</h4>
                      {hasChangedCode ? (
                        <div style={{ color: '#34d399', display: 'flex', alignItems: 'center', gap: '8px', fontSize: '0.9rem', fontWeight: 700 }}>
                          <CheckCircle2 size={18} /> CODE CHANGED AND EXECUTED
                        </div>
                      ) : (
                        <p style={{ color: '#94a3b8', fontSize: '0.9rem', margin: 0 }}>Great. Now change the message to your own name. Establish the first engineering loop: WRITE → RUN → OBSERVE.</p>
                      )}
                    </div>

                    <div style={{ display: 'flex', justifyContent: 'flex-end', marginTop: '16px' }}>
                      <button
                        onClick={() => { setActiveStep(3); setEditorCode(errorCode); setTerminalOutput(['$ python main.py']); setRunState('idle'); }}
                        disabled={!hasChangedCode}
                        style={{
                          background: hasChangedCode ? '#f8fafc' : '#27272a',
                          color: hasChangedCode ? '#0f172a' : '#64748b',
                          border: 'none', padding: '12px 24px', borderRadius: '8px', fontSize: '0.9rem', fontWeight: 700, cursor: hasChangedCode ? 'pointer' : 'not-allowed',
                          display: 'flex', alignItems: 'center', gap: '8px'
                        }}
                      >
                        PROCEED TO STEP 3 <ChevronRight size={18} />
                      </button>
                    </div>
                  </>
                )}

                {/* Step 3 Feedback */}
                {activeStep === 3 && (
                  <>
                    <div style={{ background: '#111', border: '1px solid #222', padding: '24px', borderRadius: '12px' }}>
                      <h4 style={{ fontSize: '1rem', fontWeight: 700, color: '#f8fafc', marginBottom: '16px' }}>3. Mini Debugging Moment</h4>
                      {!hasFixedError ? (
                        <>
                          <p style={{ color: '#f59e0b', fontSize: '0.9rem', fontWeight: 600, marginBottom: '8px' }}>Wait, there is a mistake in the code.</p>
                          <p style={{ color: '#94a3b8', fontSize: '0.9rem', margin: 0 }}>Run it first. Don't panic when you see the error. Read it. Locate the missing parenthesis, fix it, and run again.</p>
                        </>
                      ) : (
                        <div style={{ color: '#34d399', display: 'flex', alignItems: 'center', gap: '8px', fontSize: '0.9rem', fontWeight: 700 }}>
                          <CheckCircle2 size={18} /> ERROR FIXED
                        </div>
                      )}
                    </div>

                    <div style={{ background: 'rgba(59, 130, 246, 0.05)', border: '1px solid rgba(59, 130, 246, 0.2)', padding: '24px', borderRadius: '12px', opacity: hasFixedError ? 1 : 0.5 }}>
                      <h4 style={{ fontSize: '1rem', fontWeight: 800, color: '#60a5fa', marginBottom: '16px' }}>FINAL CHALLENGE: INDEPENDENT RUN</h4>
                      {!hasCompletedFinal ? (
                        <>
                          <p style={{ color: '#e2e8f0', fontSize: '0.9rem', marginBottom: '12px' }}>Create a Python file that prints three lines:</p>
                          <ul style={{ color: '#94a3b8', fontSize: '0.85rem', paddingLeft: '20px', margin: '0 0 16px 0' }}>
                            <li>Print your name.</li>
                            <li>Print your current learning goal.</li>
                            <li>Print: "I am learning Python."</li>
                          </ul>
                          <p style={{ color: '#64748b', fontSize: '0.8rem', fontStyle: 'italic', margin: 0 }}>Use three separate print() statements on new lines.</p>
                        </>
                      ) : (
                        <div style={{ color: '#34d399', display: 'flex', alignItems: 'center', gap: '8px', fontSize: '0.9rem', fontWeight: 700 }}>
                          <CheckCircle2 size={18} /> CHALLENGE COMPLETED
                        </div>
                      )}
                    </div>
                  </>
                )}

              </div>
            </div>

            {/* Final Completion Card */}
            {hasCompletedFinal && (
              <div style={{ marginTop: '40px', background: 'linear-gradient(135deg, rgba(16, 185, 129, 0.1), transparent)', border: '1px solid rgba(16, 185, 129, 0.3)', padding: '40px', borderRadius: '24px' }}>
                <div style={{ display: 'flex', alignItems: 'center', gap: '16px', marginBottom: '24px' }}>
                  <div style={{ width: '48px', height: '48px', borderRadius: '50%', background: '#10b981', display: 'flex', alignItems: 'center', justifyContent: 'center' }}>
                    <Check size={24} color="#fff" />
                  </div>
                  <h2 style={{ fontSize: '2rem', fontWeight: 900, color: '#34d399', margin: 0 }}>WORKSPACE READY</h2>
                </div>

                <div style={{ display: 'grid', gridTemplateColumns: 'repeat(auto-fit, minmax(200px, 1fr))', gap: '12px', marginBottom: '32px' }}>
                  {[
                    "You can write Python code.",
                    "You can run Python code.",
                    "You can read terminal output.",
                    "You can make a change and rerun.",
                    "You experienced your first error.",
                    "You fixed the error."
                  ].map((text, i) => (
                    <div key={i} style={{ display: 'flex', alignItems: 'center', gap: '8px', color: '#e2e8f0', fontSize: '0.9rem' }}>
                      <CheckCircle2 size={16} color="#34d399" /> {text}
                    </div>
                  ))}
                </div>

                <div style={{ background: '#000', padding: '24px', borderRadius: '16px', border: '1px solid #222', textAlign: 'center' }}>
                  <div style={{ fontSize: '0.75rem', fontWeight: 800, color: '#a855f7', letterSpacing: '1px', marginBottom: '16px' }}>YOUR FIRST ENGINEERING LOOP</div>
                  <div style={{ display: 'flex', justifyContent: 'center', alignItems: 'center', gap: '12px', flexWrap: 'wrap', color: '#f8fafc', fontWeight: 700, fontSize: '0.9rem' }}>
                    WRITE <ArrowRight size={14} color="#64748b" /> RUN <ArrowRight size={14} color="#64748b" /> OBSERVE <ArrowRight size={14} color="#64748b" /> FIX <ArrowRight size={14} color="#64748b" /> VERIFY
                  </div>
                </div>

                <p style={{ textAlign: 'center', color: '#94a3b8', marginTop: '32px', fontSize: '1rem', fontStyle: 'italic' }}>
                  "You don't need to master the tools today. You only need to know how to use them well enough to start building."
                </p>
              </div>
            )}

          </div>
        </InteractionBlock>
      )}

        </div>
      </div>

      {/* ==========================================
          WORKSPACE STRUCTURE EXPLANATION
      ========================================== */}
      <section style={{ display: 'grid', gridTemplateColumns: 'repeat(auto-fit, minmax(300px, 1fr))', gap: '32px', marginTop: '60px' }}>
        <div style={{ background: '#0a0a0c', border: '1px solid #27272a', borderRadius: '24px', padding: '40px' }}>
          <h3 style={{ fontSize: '1.25rem', fontWeight: 800, color: '#f8fafc', marginBottom: '24px' }}>Workspace Structure</h3>
          <div style={{ background: '#000', border: '1px solid #222', padding: '24px', borderRadius: '12px', fontFamily: 'monospace', color: '#94a3b8', fontSize: '0.9rem', marginBottom: '24px' }}>
            <div style={{ color: '#e2e8f0' }}>MY-PYTHON-JOURNEY/</div>
            <div style={{ marginTop: '8px' }}>├── day-01/</div>
            <div>│   └── <span style={{ color: '#34d399' }}>main.py</span></div>
            <div style={{ marginTop: '8px' }}>├── day-02/</div>
            <div>│   └── <span style={{ color: '#34d399' }}>practice.py</span></div>
            <div style={{ marginTop: '8px' }}>└── projects/</div>
            <div>    └── mini-checkout/</div>
          </div>
          <p style={{ color: '#94a3b8', margin: 0, fontSize: '0.95rem', lineHeight: 1.6 }}>
            You don't need a perfect folder structure yet. You just need a place where your work can stay organized.
          </p>
        </div>

        <div style={{ background: '#0a0a0c', border: '1px solid #27272a', borderRadius: '24px', padding: '40px', display: 'flex', flexDirection: 'column', justifyContent: 'center' }}>
          <div style={{ fontSize: '0.8rem', fontWeight: 800, color: '#a855f7', letterSpacing: '1px', marginBottom: '16px' }}>WHY THIS MATTERS</div>
          <p style={{ color: '#e2e8f0', fontSize: '1.05rem', lineHeight: 1.6, marginBottom: '24px' }}>
            Later you will work with Python files, APIs, databases, LLMs, agents, and tools.
          </p>
          <p style={{ color: '#94a3b8', fontSize: '0.95rem', lineHeight: 1.6, marginBottom: '24px' }}>
            All of them require the same basic workflow:
          </p>
          <div style={{ display: 'flex', gap: '12px', color: '#60a5fa', fontWeight: 700, fontSize: '0.85rem' }}>
            <span>WRITE</span> → <span>RUN</span> → <span>OBSERVE</span> → <span>DEBUG</span> → <span>VERIFY</span>
          </div>
        </div>
      </section>

      <style>{`
        @keyframes fadeIn {
          from { opacity: 0; transform: translateY(10px); }
          to { opacity: 1; transform: translateY(0); }
        }
        @keyframes slide {
          from { transform: translateX(-100%); }
          to { transform: translateX(400%); }
        }
        @keyframes pulse {
          0%, 100% { opacity: 1; transform: scale(1); }
          50% { opacity: 0.85; transform: scale(0.98); }
        }
      `}</style>
    </div>
  );
};

// Helper component arrow
const ArrowRight = ({ size, color }: { size: number, color: string }) => (
  <svg xmlns="http://www.w3.org/2000/svg" width={size} height={size} viewBox="0 0 24 24" fill="none" stroke={color} strokeWidth="2" strokeLinecap="round" strokeLinejoin="round">
    <path d="M5 12h14"></path>
    <path d="m12 5 7 7-7 7"></path>
  </svg>
);
