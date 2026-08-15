import React, { useState, useEffect, useRef } from 'react';
import { Play, Terminal as TerminalIcon, FileCode2, CheckCircle2, AlertTriangle, Eye, ArrowRight, Brain, Code, Box, ListChecks } from 'lucide-react';
import { useLearningStore } from '../../../store/useLearningStore';
import { InteractionBlock } from '../blocks/InteractionBlock';
// PART 1 & 2: Preview Program
const PreviewProgram = () => {
  const { activeTaskId, recordEvidence } = useLearningStore();
  const [isRunning, setIsRunning] = useState(false);
  const [termState, setTermState] = useState(0); 

  useEffect(() => {
    if (termState >= 5 && activeTaskId) {
      recordEvidence(activeTaskId, 'req_fpb_preview', true);
    }
  }, [termState, activeTaskId, recordEvidence]);

  const handleRun = () => {
    if (isRunning) return;
    setIsRunning(true);
    setTermState(1);
    
    setTimeout(() => setTermState(2), 1500); 
    setTimeout(() => setTermState(3), 2500);
    setTimeout(() => setTermState(4), 4000); 
    setTimeout(() => {
      setTermState(5);
      setIsRunning(false);
    }, 5000);
  };

  return (
    <div style={{ margin: '32px 0' }}>
      <div style={{ display: 'flex', alignItems: 'center', gap: '12px', marginBottom: '16px' }}>
        <h3 style={{ margin: 0, color: '#f4f4f5', fontSize: '1.1rem', display: 'flex', alignItems: 'center', gap: '8px' }}>
          <FileCode2 color="#a855f7" /> Your First Program
        </h3>
        <div style={{ background: 'rgba(168, 85, 247, 0.1)', color: '#d8b4fe', padding: '4px 12px', borderRadius: '100px', fontSize: '0.8rem', fontWeight: 600 }}>
          Input → Process → Output
        </div>
      </div>
      
      <InteractionBlock type="interactive" isCompleted={termState >= 5}>
      <div style={{ display: 'flex', gap: '24px', flexWrap: 'wrap' }}>
        {/* Editor */}
        <div style={{ flex: '1 1 400px', background: '#18181b', borderRadius: '12px', border: '1px solid #27272a' }}>
          <div style={{ background: '#27272a', padding: '12px 16px', display: 'flex', justifyContent: 'space-between', alignItems: 'center', borderBottom: '1px solid #3f3f46', borderTopLeftRadius: '11px', borderTopRightRadius: '11px' }}>
            <div style={{ color: '#a1a1aa', fontSize: '0.85rem', display: 'flex', alignItems: 'center', gap: '8px' }}>
              <FileCode2 size={14} /> main.py
            </div>
            <div style={{ position: 'relative' }}>
              {!isRunning && termState === 0 && (
                <div style={{
                  position: 'absolute',
                  right: '20px',
                  bottom: 'calc(100% + 20px)',
                  display: 'flex',
                  alignItems: 'center',
                  gap: '6px',
                  color: '#ef4444',
                  fontFamily: '"Caveat", "Comic Sans MS", cursive',
                  fontSize: '1.1rem',
                  fontWeight: 400,
                  whiteSpace: 'nowrap',
                  pointerEvents: 'none',
                  zIndex: 50
                }}>
                  Click here to run! 
                  <svg width="22" height="22" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2" strokeLinecap="round" strokeLinejoin="round">
                    <path d="M4 9c5.5 0 10 4.5 10 10"/>
                    <path d="M10 15l4 4 4-4"/>
                  </svg>
                </div>
              )}
              <button 
                onClick={handleRun}
                disabled={isRunning}
                style={{
                  display: 'flex', alignItems: 'center', gap: '6px', 
                  background: isRunning ? 'rgba(255,255,255,0.1)' : 'linear-gradient(135deg, #10b981, #059669)',
                  border: 'none', color: '#fff', padding: '6px 16px', borderRadius: '6px',
                  cursor: isRunning ? 'default' : 'pointer', fontWeight: 600, fontSize: '0.85rem',
                  boxShadow: isRunning ? 'none' : '0 0 15px rgba(16, 185, 129, 0.3)'
                }}
              >
                <Play size={14} /> {isRunning ? 'Running...' : 'Run Program'}
              </button>
            </div>
          </div>
          
          <div style={{ padding: '24px', fontFamily: '"JetBrains Mono", monospace', fontSize: '0.95rem', lineHeight: 1.7, color: '#e2e8f0' }}>
            <div style={{ background: termState === 1 ? 'rgba(16, 185, 129, 0.15)' : 'transparent', padding: '0 8px', borderRadius: '4px', margin: '0 -8px', transition: 'background 0.3s' }}>
              <span style={{ color: '#52525b', marginRight: '16px', userSelect: 'none' }}>01</span>
              {termState === 1 && <span style={{ color: '#10b981', marginRight: '8px', fontSize: '0.7rem' }}>▶</span>}
              <span style={{ color: '#e2e8f0' }}>name</span> <span style={{ color: '#a855f7' }}>=</span> <span style={{ color: '#3b82f6' }}>input</span>(<span style={{ color: '#fcd34d' }}>"What is your name? "</span>)
            </div>
            <div style={{ background: termState === 3 ? 'rgba(16, 185, 129, 0.15)' : 'transparent', padding: '0 8px', borderRadius: '4px', margin: '0 -8px', transition: 'background 0.3s' }}>
              <span style={{ color: '#52525b', marginRight: '16px', userSelect: 'none' }}>02</span>
              {termState === 3 && <span style={{ color: '#10b981', marginRight: '8px', fontSize: '0.7rem' }}>▶</span>}
              <span style={{ color: '#e2e8f0' }}>age</span> <span style={{ color: '#a855f7' }}>=</span> <span style={{ color: '#3b82f6' }}>int</span>(<span style={{ color: '#3b82f6' }}>input</span>(<span style={{ color: '#fcd34d' }}>"How old are you? "</span>))
            </div>
            <div style={{ padding: '0 8px' }}><span style={{ color: '#52525b', marginRight: '16px', userSelect: 'none' }}>03</span></div>
            <div style={{ background: termState === 5 ? 'rgba(16, 185, 129, 0.15)' : 'transparent', padding: '0 8px', borderRadius: '4px', margin: '0 -8px', transition: 'background 0.3s' }}>
              <span style={{ color: '#52525b', marginRight: '16px', userSelect: 'none' }}>04</span>
              {termState === 5 && <span style={{ color: '#10b981', marginRight: '8px', fontSize: '0.7rem' }}>▶</span>}
              <span style={{ color: '#3b82f6' }}>print</span>(<span style={{ color: '#fcd34d' }}>"Hello"</span>, name)
            </div>
            <div style={{ background: termState === 5 ? 'rgba(16, 185, 129, 0.15)' : 'transparent', padding: '0 8px', borderRadius: '4px', margin: '0 -8px', transition: 'background 0.3s' }}>
              <span style={{ color: '#52525b', marginRight: '16px', userSelect: 'none' }}>05</span>
              <span style={{ color: '#3b82f6' }}>print</span>(<span style={{ color: '#fcd34d' }}>"Next year you will be"</span>, age <span style={{ color: '#a855f7' }}>+</span> <span style={{ color: '#f97316' }}>1</span>)
            </div>
          </div>
        </div>

        {/* Terminal */}
        <div style={{ flex: '1 1 300px', background: '#000', borderRadius: '12px', border: '1px solid #27272a', display: 'flex', flexDirection: 'column', overflow: 'hidden' }}>
          <div style={{ background: '#18181b', padding: '12px 16px', borderBottom: '1px solid #27272a', display: 'flex', alignItems: 'center', gap: '8px', color: '#a1a1aa', fontSize: '0.85rem' }}>
            <TerminalIcon size={14} /> Terminal
            
            {isRunning && (
              <div style={{ marginLeft: 'auto', display: 'flex', alignItems: 'center', gap: '6px', color: '#38bdf8', fontSize: '0.75rem', fontWeight: 600 }}>
                <div style={{ width: '8px', height: '8px', borderRadius: '50%', background: '#38bdf8', animation: 'pulse 1.5s infinite' }} />
                {termState === 1 || termState === 3 ? 'WAITING FOR INPUT' : 'RUNNING'}
              </div>
            )}
          </div>
          
          <div style={{ padding: '24px', fontFamily: '"JetBrains Mono", monospace', fontSize: '0.95rem', color: '#a1a1aa', flex: 1, display: 'flex', flexDirection: 'column' }}>
            {termState >= 1 && (
              <div style={{ animation: 'fadeIn 0.3s' }}>
                What is your name? {termState === 1 && <span className="animate-pulse">|</span>}
                {termState >= 2 && <span style={{ color: '#fff' }}>Sachin</span>}
              </div>
            )}
            {termState >= 3 && (
              <div style={{ animation: 'fadeIn 0.3s' }}>
                How old are you? {termState === 3 && <span className="animate-pulse">|</span>}
                {termState >= 4 && <span style={{ color: '#fff' }}>22</span>}
              </div>
            )}
            {termState >= 5 && (
              <div style={{ marginTop: '16px', color: '#fff', animation: 'fadeIn 0.3s' }}>
                <div>Hello Sachin</div>
                <div>Next year you will be 23</div>
              </div>
            )}

            {(termState === 1 || termState === 3) && (
              <div style={{ marginTop: 'auto', background: 'rgba(56, 189, 248, 0.1)', border: '1px solid rgba(56, 189, 248, 0.3)', padding: '12px', borderRadius: '8px', color: '#bae6fd', fontSize: '0.85rem', display: 'flex', alignItems: 'flex-start', gap: '8px', animation: 'fadeIn 0.5s' }}>
                <Brain size={16} style={{ marginTop: '2px', flexShrink: 0 }} />
                <div>
                  <strong>Python reached input().</strong><br/>
                  It is waiting for the user to type something.
                </div>
              </div>
            )}
          </div>
        </div>
      </div>
      </InteractionBlock>
    </div>
  );
};

// PART 3: Program Anatomy
const ProgramAnatomy = () => {
  const { activeTaskId, recordEvidence } = useLearningStore();
  const [hoverLine, setHoverLine] = useState<number | null>(null);
  const [hasHovered, setHasHovered] = useState(false);

  useEffect(() => {
    if (hoverLine !== null && !hasHovered) {
      setHasHovered(true);
      if (activeTaskId) recordEvidence(activeTaskId, 'req_fpb_anatomy', true);
    }
  }, [hoverLine, hasHovered, activeTaskId, recordEvidence]);

  const getExplanation = () => {
    switch(hoverLine) {
      case 1: return { role: 'Gets information from the user.', type: 'input' };
      case 2: return { role: 'Gets age and converts it into a number.', type: 'conversion' };
      case 4: return { role: 'Shows a result.', type: 'output' };
      case 5: return { role: 'Calculates age + 1 and shows it.', type: 'output' };
      default: return null;
    }
  };

  const exp = getExplanation();

  return (
    <div style={{ margin: '48px 0', background: 'rgba(24, 24, 27, 0.5)', borderRadius: '16px', padding: '32px', border: '1px solid rgba(255,255,255,0.05)' }}>
      <h3 style={{ margin: '0 0 12px 0', color: '#f4f4f5', display: 'flex', alignItems: 'center', gap: '8px' }}>
        <Eye color="#a855f7" /> Program Anatomy
      </h3>
      <p style={{ color: '#a1a1aa', marginBottom: '24px', fontSize: '0.95rem' }}>Move your mouse pointer over the lines of code to understand what each instruction does.</p>
      
      <InteractionBlock type="interactive" isCompleted={hasHovered}>
      <div style={{ display: 'flex', gap: '32px', flexWrap: 'wrap' }}>
        <div style={{ flex: '1 1 350px', display: 'flex', flexDirection: 'column', gap: '8px' }}>
          {[
            { id: 1, code: <span>name = input("What is your name? ")</span> },
            { id: 2, code: <span>age = int(input("How old are you? "))</span> },
            { id: 3, code: <span></span> },
            { id: 4, code: <span>print("Hello", name)</span> },
            { id: 5, code: <span>print("Next year you will be", age + 1)</span> }
          ].map(line => (
            <div 
              key={line.id}
              onMouseEnter={() => line.id !== 3 && setHoverLine(line.id)}
              onMouseLeave={() => setHoverLine(null)}
              style={{
                padding: '12px 16px', borderRadius: '8px',
                background: hoverLine === line.id ? 'rgba(168, 85, 247, 0.15)' : 'transparent',
                border: `1px solid ${hoverLine === line.id ? 'rgba(168, 85, 247, 0.3)' : 'transparent'}`,
                cursor: line.id !== 3 ? 'pointer' : 'default',
                fontFamily: '"JetBrains Mono", monospace', fontSize: '0.95rem', color: '#e2e8f0',
                transition: 'all 0.2s', display: 'flex', gap: '16px'
              }}
            >
              <span style={{ color: '#52525b', userSelect: 'none' }}>0{line.id}</span>
              {line.code}
            </div>
          ))}
        </div>

        <div style={{ flex: '1 1 300px' }}>
          {exp ? (
            <div style={{ background: 'linear-gradient(135deg, #18181b, #09090b)', padding: '24px', borderRadius: '12px', border: '1px solid #3f3f46', boxShadow: '0 20px 40px rgba(0,0,0,0.4)', animation: 'fadeIn 0.3s ease' }}>
              <div style={{ fontSize: '0.8rem', color: '#a855f7', fontWeight: 700, letterSpacing: '1px', marginBottom: '8px' }}>LINE 0{hoverLine}</div>
              <div style={{ fontFamily: '"JetBrains Mono", monospace', color: '#fff', marginBottom: '16px', padding: '12px', background: '#000', borderRadius: '6px' }}>
                {hoverLine === 1 && 'name = input(...)'}
                {hoverLine === 2 && 'age = int(input(...))'}
                {hoverLine === 4 && 'print(...)'}
                {hoverLine === 5 && 'print(...)'}
              </div>
              <div style={{ fontSize: '0.8rem', color: '#a1a1aa', fontWeight: 600, letterSpacing: '1px', marginBottom: '4px' }}>ROLE</div>
              <div style={{ color: '#f4f4f5', fontSize: '1.05rem', lineHeight: 1.5 }}>{exp.role}</div>
            </div>
          ) : (
            <div style={{ height: '100%', display: 'flex', alignItems: 'center', justifyContent: 'center', color: '#52525b', border: '1px dashed #27272a', borderRadius: '12px', padding: '32px', textAlign: 'center' }}>
              Move your mouse pointer over a line of code to see what it does.
            </div>
          )}
        </div>
      </div>
      </InteractionBlock>
    </div>
  );
};

// PART 8 & 9: Trace & Split View
const BuildItStepByStep = () => {
  const { activeTaskId, recordEvidence } = useLearningStore();
  const [stage, setStage] = useState(1);
  const [val, setVal] = useState('');
  
  useEffect(() => {
    if (stage === 4 && activeTaskId) {
      recordEvidence(activeTaskId, 'req_fpb_step_by_step', true);
    }
  }, [stage, activeTaskId, recordEvidence]);
  
  const handleNext = () => setStage(s => Math.min(s + 1, 4));

  return (
    <div style={{ margin: '48px 0' }}>
      <h3 style={{ color: '#f4f4f5', fontSize: '1.1rem', display: 'flex', alignItems: 'center', gap: '8px', marginBottom: '24px' }}>
        <Code color="#38bdf8" /> Build It Step By Step
      </h3>

      <InteractionBlock type="interactive" isCompleted={stage === 4}>
      <div style={{ display: 'flex', gap: '12px', marginBottom: '24px', overflowX: 'auto', paddingBottom: '8px' }}>
        {[
          { id: 1, name: 'Stage 01: Ask Name' },
          { id: 2, name: 'Stage 02: Store Value' },
          { id: 3, name: 'Stage 03: Add Age' },
          { id: 4, name: 'Stage 04: Produce Output' }
        ].map(s => (
          <button 
            key={s.id}
            onClick={() => setStage(s.id)}
            style={{
              padding: '10px 16px', borderRadius: '8px', fontWeight: 600, fontSize: '0.9rem',
              background: stage === s.id ? 'rgba(56, 189, 248, 0.15)' : 'transparent',
              color: stage === s.id ? '#bae6fd' : '#71717a',
              border: `1px solid ${stage === s.id ? 'rgba(56, 189, 248, 0.5)' : '#27272a'}`,
              cursor: 'pointer', whiteSpace: 'nowrap'
            }}
          >
            {s.name}
          </button>
        ))}
      </div>

      <div style={{ background: '#09090b', padding: '32px', borderRadius: '16px', border: '1px solid #27272a' }}>
        {stage === 1 && (
          <div className="animate-fadeIn">
            <h4 style={{ color: '#e0f2fe', margin: '0 0 16px 0' }}>Goal: Ask the user for their name.</h4>
            <p style={{ color: '#a1a1aa', marginBottom: '24px' }}>Use <code>input()</code> to ask the user something.</p>
            <div style={{ background: '#18181b', borderRadius: '12px', border: '1px solid #27272a', padding: '24px', fontFamily: '"JetBrains Mono", monospace' }}>
              <span style={{ color: '#52525b', marginRight: '16px' }}>01</span>
              <input 
                type="text" 
                value={val}
                onChange={e => setVal(e.target.value)}
                placeholder='# Your first instruction...'
                style={{
                  background: 'transparent', border: 'none', color: '#e2e8f0', fontSize: '1rem', width: '300px', outline: 'none'
                }}
              />
            </div>
            {val.includes('input(') && (
              <div style={{ marginTop: '24px', padding: '16px', background: 'rgba(16, 185, 129, 0.1)', border: '1px solid rgba(16, 185, 129, 0.3)', borderRadius: '8px', color: '#d1fae5', display: 'flex', alignItems: 'center', gap: '8px' }}>
                <CheckCircle2 size={18} /> Great! You used input(). Now let's store it.
                <button onClick={handleNext} style={{ marginLeft: 'auto', background: '#10b981', border: 'none', padding: '6px 16px', borderRadius: '6px', color: '#000', fontWeight: 600, cursor: 'pointer' }}>Next Stage</button>
              </div>
            )}
          </div>
        )}

        {stage === 2 && (
          <div className="animate-fadeIn">
            <h4 style={{ color: '#e0f2fe', margin: '0 0 16px 0' }}>Goal: Give the user's answer a name.</h4>
            <div style={{ display: 'flex', alignItems: 'center', gap: '24px', marginBottom: '32px' }}>
              <div style={{ padding: '16px', background: '#18181b', border: '1px solid #3f3f46', borderRadius: '8px', color: '#fff', textAlign: 'center' }}>
                <div style={{ fontSize: '0.8rem', color: '#a1a1aa', marginBottom: '8px' }}>USER ANSWER</div>
                <div style={{ fontFamily: '"JetBrains Mono", monospace', color: '#fcd34d' }}>"Sachin"</div>
              </div>
              <ArrowRight color="#71717a" />
              <div style={{ padding: '16px', background: 'rgba(168, 85, 247, 0.1)', border: '1px solid rgba(168, 85, 247, 0.3)', borderRadius: '8px', color: '#fff', textAlign: 'center' }}>
                <div style={{ fontSize: '0.8rem', color: '#d8b4fe', marginBottom: '8px' }}>name</div>
                <div style={{ fontFamily: '"JetBrains Mono", monospace', color: '#fcd34d' }}>"Sachin"</div>
              </div>
            </div>
            <p style={{ color: '#a1a1aa', borderLeft: '3px solid #a855f7', paddingLeft: '16px' }}>
              A name lets the program refer to a value later.
            </p>
            <div style={{ marginTop: '24px' }}>
              <button onClick={handleNext} style={{ background: '#38bdf8', border: 'none', padding: '8px 24px', borderRadius: '6px', color: '#000', fontWeight: 600, cursor: 'pointer' }}>Next Stage</button>
            </div>
          </div>
        )}

        {stage === 3 && (
          <div className="animate-fadeIn">
            <h4 style={{ color: '#e0f2fe', margin: '0 0 16px 0' }}>Goal: Ask for the user's age.</h4>
            <div style={{ background: '#18181b', padding: '24px', borderRadius: '12px', border: '1px solid #27272a', display: 'flex', flexDirection: 'column', gap: '16px' }}>
              <div style={{ fontFamily: '"JetBrains Mono", monospace', color: '#e2e8f0' }}>
                <span style={{ color: '#e2e8f0' }}>age</span> <span style={{ color: '#a855f7' }}>=</span> <span style={{ color: '#3b82f6' }}>int</span>(<span style={{ color: '#3b82f6' }}>input</span>(<span style={{ color: '#fcd34d' }}>"How old are you? "</span>))
              </div>
              
              <div style={{ display: 'flex', alignItems: 'center', gap: '16px', flexWrap: 'wrap', marginTop: '16px' }}>
                <div style={{ background: '#000', padding: '12px 16px', borderRadius: '6px', border: '1px solid #3f3f46', flex: 1, minWidth: '200px' }}>
                  <div style={{ color: '#a1a1aa', fontSize: '0.8rem', marginBottom: '8px' }}>Terminal</div>
                  <div style={{ fontFamily: '"JetBrains Mono", monospace', color: '#fff' }}>How old are you? 22</div>
                </div>
                
                <div style={{ display: 'flex', alignItems: 'center', gap: '12px', background: 'rgba(56, 189, 248, 0.05)', padding: '16px', borderRadius: '8px', border: '1px solid rgba(56, 189, 248, 0.2)' }}>
                  <div style={{ textAlign: 'center' }}>
                    <div style={{ fontSize: '0.75rem', color: '#7dd3fc', marginBottom: '4px' }}>input()</div>
                    <div style={{ fontFamily: '"JetBrains Mono", monospace', color: '#fcd34d' }}>"22"</div>
                  </div>
                  <ArrowRight size={16} color="#7dd3fc" />
                  <div style={{ textAlign: 'center' }}>
                    <div style={{ fontSize: '0.75rem', color: '#7dd3fc', marginBottom: '4px' }}>int()</div>
                    <div style={{ fontFamily: '"JetBrains Mono", monospace', color: '#f97316' }}>22</div>
                  </div>
                  <ArrowRight size={16} color="#7dd3fc" />
                  <div style={{ textAlign: 'center' }}>
                    <div style={{ fontSize: '0.75rem', color: '#7dd3fc', marginBottom: '4px' }}>age</div>
                    <div style={{ fontFamily: '"JetBrains Mono", monospace', color: '#f97316' }}>22</div>
                  </div>
                  <div style={{ background: 'rgba(249, 115, 22, 0.1)', color: '#fdba74', padding: '4px 8px', borderRadius: '4px', fontSize: '0.75rem', fontWeight: 'bold', marginLeft: '8px' }}>int</div>
                </div>
              </div>
            </div>
            <div style={{ marginTop: '24px' }}>
              <button onClick={handleNext} style={{ background: '#38bdf8', border: 'none', padding: '8px 24px', borderRadius: '6px', color: '#000', fontWeight: 600, cursor: 'pointer' }}>Next Stage</button>
            </div>
          </div>
        )}

        {stage === 4 && (
          <div className="animate-fadeIn">
            <h4 style={{ color: '#e0f2fe', margin: '0 0 16px 0' }}>Goal: Produce Output.</h4>
            <div style={{ background: '#18181b', padding: '24px', borderRadius: '12px', border: '1px solid #27272a', marginBottom: '24px' }}>
              <div style={{ fontFamily: '"JetBrains Mono", monospace', color: '#e2e8f0', marginBottom: '16px' }}>
                <span style={{ color: '#3b82f6' }}>print</span>(<span style={{ color: '#fcd34d' }}>"Hello"</span>, name)<br/>
                <span style={{ color: '#3b82f6' }}>print</span>(<span style={{ color: '#fcd34d' }}>"Next year you will be"</span>, age <span style={{ color: '#a855f7' }}>+</span> <span style={{ color: '#f97316' }}>1</span>)
              </div>
              <p style={{ color: '#a1a1aa', margin: 0, fontSize: '0.95rem' }}>Python calculates <code>age + 1</code>, and then <code>print()</code> displays the result.</p>
            </div>
            <div style={{ background: '#000', padding: '16px', borderRadius: '8px', border: '1px solid #3f3f46' }}>
              <div style={{ color: '#a1a1aa', fontSize: '0.8rem', marginBottom: '8px' }}>Terminal Output</div>
              <div style={{ fontFamily: '"JetBrains Mono", monospace', color: '#fff' }}>
                Hello Sachin<br/>
                Next year you will be 23
              </div>
            </div>
          </div>
        )}
      </div>
      </InteractionBlock>
    </div>
  );
};

// PART 12 & 13: Break It Intentionally
const BreakItDebug = () => {
  const { activeTaskId, recordEvidence } = useLearningStore();
  const [ran, setRan] = useState(false);

  useEffect(() => {
    if (ran && activeTaskId) {
      recordEvidence(activeTaskId, 'req_fpb_break_it', true);
    }
  }, [ran, activeTaskId, recordEvidence]);

  return (
    <div style={{ margin: '48px 0', border: '1px solid #ef4444', borderRadius: '16px', padding: '32px', background: 'rgba(239, 68, 68, 0.05)' }}>
      <h3 style={{ margin: '0 0 16px 0', color: '#fca5a5', display: 'flex', alignItems: 'center', gap: '8px' }}>
        <AlertTriangle color="#ef4444" /> Break It Intentionally
      </h3>
      <p style={{ color: '#f87171', marginBottom: '24px' }}>Run this broken version. Do not immediately explain it. Inspect the runtime value.</p>
      
      <InteractionBlock type="interactive" isCompleted={ran}>
      <div style={{ display: 'flex', gap: '24px', flexWrap: 'wrap' }}>
        <div style={{ flex: '1 1 300px' }}>
          <div style={{ background: '#18181b', padding: '16px', borderRadius: '8px', border: '1px solid #3f3f46', fontFamily: '"JetBrains Mono", monospace' }}>
            <div><span style={{ color: '#e2e8f0' }}>age</span> <span style={{ color: '#a855f7' }}>=</span> <span style={{ color: '#3b82f6' }}>input</span>(<span style={{ color: '#fcd34d' }}>"How old are you? "</span>)</div>
            <div style={{ marginTop: '8px' }}><span style={{ color: '#3b82f6' }}>print</span>(age <span style={{ color: '#a855f7' }}>+</span> <span style={{ color: '#f97316' }}>1</span>)</div>
          </div>
          <button 
            onClick={() => setRan(true)}
            style={{ marginTop: '16px', background: '#ef4444', color: '#fff', border: 'none', padding: '8px 16px', borderRadius: '6px', fontWeight: 600, cursor: 'pointer', display: 'flex', alignItems: 'center', gap: '8px' }}
          >
            <Play size={14} /> Run Broken Code
          </button>
        </div>

        {ran && (
          <div style={{ flex: '1 1 300px', animation: 'fadeIn 0.4s' }}>
            <div style={{ background: '#000', padding: '16px', borderRadius: '8px', border: '1px solid #ef4444' }}>
              <div style={{ color: '#ef4444', fontWeight: 'bold', marginBottom: '12px' }}>✕ TYPE ERROR</div>
              <div style={{ color: '#fca5a5', fontSize: '0.9rem', lineHeight: 1.6 }}>
                <span style={{ color: '#a1a1aa' }}>Python has:</span> "22"<br/>
                <span style={{ color: '#a1a1aa' }}>You tried:</span> "22" + 1<br/>
                <br/>
                Text and numbers cannot be combined this way.
              </div>
            </div>
            
            <div style={{ marginTop: '16px', background: 'rgba(24, 24, 27, 0.8)', padding: '16px', borderRadius: '8px', border: '1px solid #3f3f46' }}>
              <div style={{ fontSize: '0.8rem', color: '#a1a1aa', fontWeight: 'bold', marginBottom: '8px' }}>DEBUG CHECK</div>
              <div style={{ fontSize: '0.9rem', color: '#d4d4d8', display: 'grid', gridTemplateColumns: '1fr auto', gap: '8px' }}>
                <span>1. What value did Python receive?</span> <span style={{ color: '#fcd34d' }}>"22"</span>
                <span>2. What type is it?</span> <span style={{ color: '#38bdf8' }}>str</span>
                <span>3. What operation did we attempt?</span> <span style={{ color: '#a855f7' }}>+ 1</span>
                <span>4. What does the operation require?</span> <span style={{ color: '#f97316' }}>number</span>
                <span style={{ gridColumn: '1 / -1', marginTop: '8px', color: '#10b981' }}>5. What should we change? Convert the input using <code>int()</code>.</span>
              </div>
            </div>
          </div>
        )}
      </div>
      </InteractionBlock>
    </div>
  );
};

// PART 14: Definition of Done
const Checklist = () => {
  const { activeTaskId, recordEvidence } = useLearningStore();
  const [checked, setChecked] = useState<Record<number, boolean>>({});

  const allChecked = Object.values(checked).filter(Boolean).length === 9;

  useEffect(() => {
    if (allChecked && activeTaskId) {
      recordEvidence(activeTaskId, 'req_fpb_checklist', true);
    }
  }, [allChecked, activeTaskId, recordEvidence]);

  return (
    <div style={{ margin: '48px 0', background: 'linear-gradient(180deg, #18181b 0%, #09090b 100%)', borderRadius: '16px', padding: '32px', border: '1px solid #27272a' }}>
      <h3 style={{ margin: '0 0 12px 0', color: '#f4f4f5', display: 'flex', alignItems: 'center', gap: '8px' }}>
        <ListChecks color="#10b981" /> Can You Run Your First Program?
      </h3>
      <InteractionBlock type="checkpoint" isCompleted={allChecked}>
      <div style={{ display: 'flex', flexDirection: 'column', gap: '12px' }}>
        {[
          "I can ask the user for input.",
          "I can store an answer in a name.",
          "I know input() gives text.",
          "I can convert numeric text with int().",
          "I can calculate with an integer.",
          "I can display output with print().",
          "I can run the program.",
          "I can find a simple type error.",
          "I can fix it and run again."
        ].map((task, i) => (
          <label key={i} style={{ display: 'flex', alignItems: 'center', gap: '12px', cursor: 'pointer', padding: '8px', borderRadius: '8px', background: checked[i] ? 'rgba(16, 185, 129, 0.1)' : 'transparent', border: `1px solid ${checked[i] ? 'rgba(16, 185, 129, 0.2)' : 'transparent'}`, transition: 'all 0.2s' }}>
            <div style={{ width: '20px', height: '20px', borderRadius: '4px', border: `2px solid ${checked[i] ? '#10b981' : '#52525b'}`, display: 'flex', alignItems: 'center', justifyContent: 'center', background: checked[i] ? '#10b981' : 'transparent' }}>
              {checked[i] && <CheckCircle2 size={14} color="#000" />}
            </div>
            <input type="checkbox" style={{ display: 'none' }} checked={checked[i] || false} onChange={() => setChecked(p => ({...p, [i]: !p[i]}))} />
            <span style={{ color: checked[i] ? '#d1fae5' : '#a1a1aa', fontSize: '0.95rem' }}>{task}</span>
          </label>
        ))}
      </div>
      </InteractionBlock>
    </div>
  );
};

// PART 15: Final Mental Model
const FinalMentalModel = () => {
  return (
    <div style={{ margin: '48px 0', background: '#000', borderRadius: '16px', padding: '40px', border: '1px solid #27272a', textAlign: 'center' }}>
      <h3 style={{ margin: '0 0 32px 0', color: '#f4f4f5' }}>A Python Program Is a Set of Instructions</h3>
      
      <div style={{ display: 'flex', flexDirection: 'column', alignItems: 'center', gap: '16px' }}>
        <div style={{ padding: '12px 24px', background: '#18181b', borderRadius: '8px', border: '1px solid #3f3f46', color: '#fff' }}>
          <div style={{ fontSize: '0.8rem', color: '#a1a1aa' }}>USER</div>
          <div>22</div>
        </div>
        
        <ArrowRight size={20} color="#52525b" style={{ transform: 'rotate(90deg)' }} />
        
        <div style={{ padding: '12px 24px', background: 'rgba(56, 189, 248, 0.1)', borderRadius: '8px', border: '1px solid rgba(56, 189, 248, 0.3)', color: '#bae6fd' }}>
          <div style={{ fontSize: '0.8rem', color: '#7dd3fc' }}>input()</div>
          <div style={{ fontFamily: '"JetBrains Mono", monospace' }}>"22" (str)</div>
        </div>
        
        <ArrowRight size={20} color="#52525b" style={{ transform: 'rotate(90deg)' }} />
        
        <div style={{ padding: '12px 24px', background: 'rgba(16, 185, 129, 0.1)', borderRadius: '8px', border: '1px solid rgba(16, 185, 129, 0.3)', color: '#d1fae5' }}>
          <div style={{ fontSize: '0.8rem', color: '#6ee7b7' }}>int()</div>
          <div style={{ fontFamily: '"JetBrains Mono", monospace' }}>22 (int)</div>
        </div>
        
        <ArrowRight size={20} color="#52525b" style={{ transform: 'rotate(90deg)' }} />
        
        <div style={{ padding: '12px 24px', background: 'rgba(168, 85, 247, 0.1)', borderRadius: '8px', border: '1px solid rgba(168, 85, 247, 0.3)', color: '#e9d5ff' }}>
          <div style={{ fontSize: '0.8rem', color: '#d8b4fe' }}>process</div>
          <div style={{ fontFamily: '"JetBrains Mono", monospace' }}>age + 1 → 23</div>
        </div>
        
        <ArrowRight size={20} color="#52525b" style={{ transform: 'rotate(90deg)' }} />
        
        <div style={{ padding: '12px 24px', background: '#18181b', borderRadius: '8px', border: '1px solid #3f3f46', color: '#fff' }}>
          <div style={{ fontSize: '0.8rem', color: '#a1a1aa' }}>print()</div>
          <div style={{ fontFamily: '"JetBrains Mono", monospace' }}>Next year you will be 23</div>
        </div>
      </div>
    </div>
  );
};

export const FirstProgramBuildLab: React.FC = () => {
  return (
    <div style={{ fontFamily: 'system-ui, -apple-system, sans-serif' }}>
      <style>{`
        @keyframes pulse {
          0%, 100% { opacity: 1; }
          50% { opacity: 0.3; }
        }
        @keyframes fadeIn {
          from { opacity: 0; transform: translateY(5px); }
          to { opacity: 1; transform: translateY(0); }
        }
      `}</style>
      
      <PreviewProgram />
      <ProgramAnatomy />
      <BuildItStepByStep />
      <BreakItDebug />
      <Checklist />
      <FinalMentalModel />
      
    </div>
  );
};
