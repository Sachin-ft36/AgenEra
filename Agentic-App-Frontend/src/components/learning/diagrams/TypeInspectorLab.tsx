import React, { useState, useEffect, useRef } from 'react';
import { motion, AnimatePresence } from 'framer-motion';
import { Terminal as TerminalIcon, Play, Code, CheckCircle2, FlaskConical, Binary, Type, Hash, ToggleLeft, ArrowRight, ArrowDown, Lock, Eye, AlertCircle, Copy, AlertTriangle, RefreshCw, Box, XCircle, ChevronRight } from 'lucide-react';

const codeLines = [
  { num: 1, code: 'value_a = 22', highlight: false },
  { num: 2, code: 'value_b = 22.5', highlight: false },
  { num: 3, code: 'value_c = "22"', highlight: false },
  { num: 4, code: 'value_d = True', highlight: false },
  { num: 5, code: '', highlight: false },
  { num: 6, code: 'print(type(value_a))', highlight: true, val: 'a', res: "<class 'int'>" },
  { num: 7, code: 'print(type(value_b))', highlight: true, val: 'b', res: "<class 'float'>" },
  { num: 8, code: 'print(type(value_c))', highlight: true, val: 'c', res: "<class 'str'>" },
  { num: 9, code: 'print(type(value_d))', highlight: true, val: 'd', res: "<class 'bool'>" }
];

const actualTypes: Record<string, string> = {
  a: 'int', b: 'float', c: 'str', d: 'bool'
};

export const TypeInspectorLab: React.FC = () => {
  const [predictions, setPredictions] = useState<Record<string, string>>({
    a: '', b: '', c: '', d: ''
  });
  
  const [runState, setRunState] = useState<'idle' | 'running' | 'completed'>('idle');
  const [activeLineIdx, setActiveLineIdx] = useState<number>(-1);
  const [terminalOutput, setTerminalOutput] = useState<string[]>([]);
  
  // Special case lab states
  const [specialCaseStep, setSpecialCaseStep] = useState(0);
  
  // Interactive lab states
  const [interactiveVal, setInteractiveVal] = useState('22');
  const [interactiveState, setInteractiveState] = useState<'idle'|'inspecting'|'done'>('idle');
  const [interactiveResult, setInteractiveResult] = useState<any>(null);

  const allPredicted = Object.values(predictions).every(v => v !== '');

  const handlePredict = (key: string, val: string) => {
    if (runState !== 'idle') return; // prevent change after run
    setPredictions(prev => ({ ...prev, [key]: val }));
  };

  const handleRun = () => {
    if (!allPredicted || runState !== 'idle') return;
    setRunState('running');
    setTerminalOutput(['$ python type_inspector.py', 'Inspecting values...']);
    
    // Sequence of animations
    let step = 0;
    const highlightLines = codeLines.map((l, idx) => ({ ...l, idx })).filter(l => l.highlight);
    
    const interval = setInterval(() => {
      if (step < highlightLines.length) {
        const line = highlightLines[step];
        setActiveLineIdx(line.idx);
        
        setTimeout(() => {
          setTerminalOutput(prev => [...prev, `value_${line.val} → ${line.res}`]);
        }, 500); // Terminal delay

        step++;
      } else {
        clearInterval(interval);
        setTimeout(() => {
          setActiveLineIdx(-1);
          setTerminalOutput(prev => [...prev, '', 'Process complete.']);
          setRunState('completed');
        }, 800);
      }
    }, 1500);
  };
  
  const runSpecialCase = () => {
    setSpecialCaseStep(1);
    setTimeout(() => setSpecialCaseStep(2), 1000);
    setTimeout(() => setSpecialCaseStep(3), 2000);
    setTimeout(() => setSpecialCaseStep(4), 3000);
  };
  
  const runInteractive = () => {
    if (!interactiveVal) return;
    setInteractiveState('inspecting');
    
    setTimeout(() => {
      let type = 'str';
      let meaning = 'Text';
      
      let parsed = interactiveVal.trim();
      if (parsed === 'True' || parsed === 'False') {
        type = 'bool'; meaning = 'Logical state';
      } else if (!isNaN(Number(parsed)) && parsed !== '') {
        if (parsed.includes('.')) {
          type = 'float'; meaning = 'Decimal number';
        } else {
          type = 'int'; meaning = 'Whole number';
        }
      }
      
      if (parsed.startsWith('"') || parsed.startsWith("'")) {
        type = 'str'; meaning = 'Text';
      }

      setInteractiveResult({
        val: parsed,
        type: type,
        meaning: meaning
      });
      setInteractiveState('done');
    }, 1500);
  };

  return (
    <div style={{ width: '100%', color: '#f8fafc', fontFamily: 'system-ui, -apple-system, sans-serif', margin: '0 0 60px 0', display: 'flex', flexDirection: 'column', alignItems: 'center' }}>
      
      {/* 1. Section Header */}
      <div style={{ textAlign: 'center', marginBottom: '10px', paddingTop: '20px' }}>
        <h2 style={{ fontSize: '0.85rem', textTransform: 'uppercase', letterSpacing: '2px', color: '#a1a1aa', margin: '0 0 12px 0', fontWeight: 500 }}>
          SECTION 03
        </h2>
        <div style={{ display: 'flex', alignItems: 'center', justifyContent: 'center', gap: '12px', marginBottom: '16px' }}>
          <FlaskConical size={28} color="#a855f7" />
          <h1 style={{ fontSize: '2.5rem', color: '#f8fafc', margin: 0, fontWeight: 800, letterSpacing: '-0.5px' }}>
            Build a Tiny Type Inspector
          </h1>
        </div>
        <p style={{ fontSize: '1.15rem', color: '#e2e8f0', margin: '0 0 12px 0' }}>
          Predict the type of each value, then ask Python to verify it.
        </p>
        <p style={{ fontSize: '0.95rem', color: '#a855f7', margin: 0, fontWeight: 600, display: 'flex', alignItems: 'center', justifyContent: 'center', gap: '8px' }}>
          <Lock size={16} /> Don't guess randomly. Make a prediction first.
        </p>
      </div>

      <div style={{ width: '100%', maxWidth: '1000px', display: 'flex', flexDirection: 'column', gap: '32px' }}>
        
        {/* Top Row: Workspace and Predictions */}
        <div style={{ display: 'grid', gridTemplateColumns: '1fr', gap: '24px', '@media (min-width: 768px)': { gridTemplateColumns: '3fr 2fr' } } as any}>
          
          {/* 2. Mini Python Workspace */}
          <div style={{ background: '#18181b', borderRadius: '12px', border: '1px solid #3f3f46', overflow: 'hidden', boxShadow: '0 10px 30px rgba(0,0,0,0.5)', display: 'flex', flexDirection: 'column' }}>
            <div style={{ background: '#27272a', padding: '10px 16px', display: 'flex', justifyContent: 'space-between', alignItems: 'center', borderBottom: '1px solid #3f3f46' }}>
              <div style={{ display: 'flex', gap: '6px' }}>
                <div style={{ width: 12, height: 12, borderRadius: '50%', background: '#ef4444' }}></div>
                <div style={{ width: 12, height: 12, borderRadius: '50%', background: '#f59e0b' }}></div>
                <div style={{ width: 12, height: 12, borderRadius: '50%', background: '#10b981' }}></div>
              </div>
              <div style={{ color: '#a1a1aa', fontSize: '0.85rem', display: 'flex', alignItems: 'center', gap: '8px', fontFamily: '"JetBrains Mono", monospace' }}>
                <TerminalIcon size={14} color="#3b82f6" /> type_inspector.py
              </div>
              <div style={{ color: '#52525b', fontSize: '0.8rem' }}>Python</div>
            </div>
            
            <div style={{ padding: '20px', fontFamily: '"JetBrains Mono", monospace', fontSize: '0.95rem', lineHeight: 1.6, overflowX: 'auto', flex: 1 }}>
              {codeLines.map((line, idx) => {
                const isActive = activeLineIdx === idx;
                return (
                  <div key={idx} style={{ 
                    display: 'flex', 
                    padding: '2px 8px', 
                    background: isActive ? 'rgba(59, 130, 246, 0.15)' : 'transparent',
                    borderLeft: isActive ? '3px solid #3b82f6' : '3px solid transparent',
                    transition: 'all 0.2s',
                    position: 'relative'
                  }}>
                    <span style={{ color: '#52525b', width: '30px', userSelect: 'none' }}>
                      {String(line.num).padStart(2, '0')}
                    </span>
                    <span style={{ color: isActive ? '#f8fafc' : '#d1d5db' }}>
                      {line.code.split(' ').map((word, i) => {
                        if (word.match(/^[0-9.]+$/)) return <span key={i} style={{ color: '#2dd4bf' }}>{word} </span>;
                        if (word.includes('value_')) return <span key={i} style={{ color: '#94a3b8' }}>{word} </span>;
                        if (word.includes('"')) return <span key={i} style={{ color: '#facc15' }}>{word} </span>;
                        if (word === 'True') return <span key={i} style={{ color: '#f472b6' }}>{word} </span>;
                        if (word.startsWith('print')) return <span key={i} style={{ color: '#60a5fa' }}>print<span style={{ color: '#f8fafc' }}>{word.slice(5)}</span> </span>;
                        return <span key={i}>{word} </span>;
                      })}
                    </span>
                    {isActive && (
                      <motion.span 
                        initial={{ opacity: 0 }} 
                        animate={{ opacity: [0, 1, 0] }} 
                        transition={{ repeat: Infinity, duration: 0.8 }}
                        style={{ width: '8px', height: '18px', background: '#3b82f6', display: 'inline-block', marginLeft: '2px', verticalAlign: 'middle' }}
                      />
                    )}
                    
                    {isActive && (
                      <motion.div initial={{ opacity: 0, x: 20 }} animate={{ opacity: 1, x: 0 }} style={{ position: 'absolute', right: 10, top: 4, fontSize: '0.75rem', color: '#60a5fa', display: 'flex', alignItems: 'center', gap: '6px' }}>
                        <Eye size={12} /> Python is inspecting {line.val ? `value_${line.val}` : ''}...
                      </motion.div>
                    )}
                  </div>
                );
              })}
            </div>

            <div style={{ padding: '12px 16px', background: '#18181b', borderTop: '1px solid #3f3f46', display: 'flex', justifyContent: 'space-between', alignItems: 'center' }}>
              <button 
                onClick={handleRun}
                disabled={!allPredicted || runState !== 'idle'}
                style={{
                  background: (!allPredicted || runState !== 'idle') ? '#3f3f46' : '#10b981',
                  color: (!allPredicted || runState !== 'idle') ? '#a1a1aa' : '#000',
                  border: 'none', padding: '8px 24px', borderRadius: '6px',
                  display: 'flex', alignItems: 'center', gap: '8px',
                  fontSize: '0.9rem', fontWeight: 700, cursor: (!allPredicted || runState !== 'idle') ? 'not-allowed' : 'pointer',
                  transition: 'all 0.2s',
                  boxShadow: (!allPredicted || runState !== 'idle') ? 'none' : '0 4px 14px rgba(16, 185, 129, 0.4)'
                }}
              >
                {runState === 'running' ? <RefreshCw size={16} className="spin-anim" /> : <Play size={16} fill="currentColor" />} 
                {runState === 'running' ? 'Running...' : runState === 'completed' ? 'Completed' : 'Run Python'}
              </button>
              <button style={{ background: 'transparent', border: '1px solid #3f3f46', color: '#a1a1aa', padding: '6px 12px', borderRadius: '6px', display: 'flex', alignItems: 'center', gap: '6px', fontSize: '0.8rem', cursor: 'pointer' }}>
                <Copy size={14} /> Copy Code
              </button>
            </div>
          </div>

          {/* 3. Prediction Phase */}
          <div style={{ background: 'rgba(24, 24, 27, 0.6)', borderRadius: '12px', border: '1px solid rgba(255,255,255,0.05)', padding: '24px', display: 'flex', flexDirection: 'column' }}>
            <h3 style={{ margin: '0 0 16px 0', color: '#f8fafc', fontSize: '1.1rem', display: 'flex', alignItems: 'center', gap: '8px' }}>
              <Eye size={18} color="#a855f7" /> Before you run it
            </h3>
            
            <div style={{ display: 'flex', flexDirection: 'column', gap: '16px', flex: 1 }}>
              {['a', 'b', 'c', 'd'].map(key => {
                const isSelected = predictions[key] !== '';
                const lineCode = codeLines.find(l => l.code.includes(`value_${key} =`))?.code || '';
                return (
                  <div key={key} style={{ display: 'flex', flexDirection: 'column', gap: '6px' }}>
                    <div style={{ fontFamily: '"JetBrains Mono", monospace', fontSize: '0.9rem', color: '#d1d5db' }}>
                      {lineCode}
                    </div>
                    <select 
                      value={predictions[key]} 
                      onChange={(e) => handlePredict(key, e.target.value)}
                      disabled={runState !== 'idle'}
                      style={{ 
                        width: '100%', padding: '10px 12px', background: '#09090b', 
                        border: `1px solid ${isSelected ? '#a855f7' : '#3f3f46'}`, 
                        borderRadius: '8px', color: isSelected ? '#f8fafc' : '#a1a1aa',
                        outline: 'none', cursor: runState !== 'idle' ? 'not-allowed' : 'pointer',
                        fontSize: '0.95rem'
                      }}
                    >
                      <option value="" disabled>[ Select type ▼ ]</option>
                      <option value="int">int (integer)</option>
                      <option value="float">float (decimal)</option>
                      <option value="str">str (string/text)</option>
                      <option value="bool">bool (boolean)</option>
                    </select>
                  </div>
                )
              })}
            </div>
            
            {!allPredicted && (
              <div style={{ marginTop: '20px', padding: '12px', background: 'rgba(245, 158, 11, 0.1)', border: '1px solid rgba(245, 158, 11, 0.3)', borderRadius: '8px', color: '#fbbf24', fontSize: '0.85rem', display: 'flex', alignItems: 'flex-start', gap: '8px' }}>
                <AlertCircle size={16} style={{ flexShrink: 0, marginTop: '2px' }} />
                <span>Predict all 4 types before running the code.</span>
              </div>
            )}
          </div>
        </div>

        {/* 4. Terminal Output */}
        <AnimatePresence>
          {runState !== 'idle' && (
            <motion.div 
              initial={{ opacity: 0, height: 0 }} 
              animate={{ opacity: 1, height: 'auto' }}
              style={{ background: '#000', borderRadius: '12px', border: '1px solid #333', overflow: 'hidden', boxShadow: '0 10px 30px rgba(0,0,0,0.8)' }}
            >
              <div style={{ background: '#111', padding: '8px 16px', display: 'flex', alignItems: 'center', borderBottom: '1px solid #222' }}>
                <TerminalIcon size={14} color="#a1a1aa" style={{ marginRight: '8px' }} />
                <span style={{ color: '#a1a1aa', fontSize: '0.8rem', fontFamily: '"JetBrains Mono", monospace' }}>Terminal</span>
              </div>
              <div style={{ padding: '20px', fontFamily: '"JetBrains Mono", monospace', fontSize: '0.95rem', color: '#e2e8f0', minHeight: '150px', display: 'flex', flexDirection: 'column', gap: '8px' }}>
                {terminalOutput.map((line, i) => (
                  <motion.div key={i} initial={{ opacity: 0, x: -10 }} animate={{ opacity: 1, x: 0 }}>
                    {line.includes('value_') ? (
                      <span>
                        <span style={{ color: '#94a3b8' }}>{line.split('→')[0]}</span>
                        <span style={{ color: '#a855f7' }}>→</span>
                        <span style={{ color: line.includes('int') ? '#2dd4bf' : line.includes('float') ? '#60a5fa' : line.includes('str') ? '#facc15' : '#f472b6' }}>
                          {line.split('→')[1]}
                        </span>
                      </span>
                    ) : (
                      <span style={{ color: line.startsWith('$') ? '#10b981' : '#a1a1aa' }}>{line}</span>
                    )}
                  </motion.div>
                ))}
                {runState === 'running' && (
                  <motion.div animate={{ opacity: [0, 1, 0] }} transition={{ repeat: Infinity, duration: 0.8 }} style={{ width: '8px', height: '16px', background: '#e2e8f0', marginTop: '8px' }} />
                )}
              </div>
            </motion.div>
          )}
        </AnimatePresence>

        {/* 7. Prediction VS Reality */}
        <AnimatePresence>
          {runState === 'completed' && (
            <motion.div 
              initial={{ opacity: 0, y: 20 }} 
              animate={{ opacity: 1, y: 0 }}
              style={{ background: 'rgba(24, 24, 27, 0.8)', border: '1px solid rgba(255,255,255,0.1)', borderRadius: '16px', padding: '32px' }}
            >
              <h3 style={{ margin: '0 0 12px 0', color: '#f8fafc', fontSize: '1.3rem', textAlign: 'center' }}>Prediction vs Reality</h3>
              
              <div style={{ display: 'grid', gridTemplateColumns: '1fr 1fr 1fr', gap: '16px', marginBottom: '16px', color: '#a1a1aa', fontSize: '0.85rem', textTransform: 'uppercase', letterSpacing: '1px', fontWeight: 600, padding: '0 16px' }}>
                <div>Value</div>
                <div>Your Prediction</div>
                <div>Python Result</div>
              </div>

              <div style={{ display: 'flex', flexDirection: 'column', gap: '12px' }}>
                {['a', 'b', 'c', 'd'].map(key => {
                  const valCode = codeLines.find(l => l.code.includes(`value_${key} =`))?.code.split('=')[1].trim();
                  const pred = predictions[key];
                  const actual = actualTypes[key];
                  const isCorrect = pred === actual;
                  
                  return (
                    <div key={key} style={{ display: 'grid', gridTemplateColumns: '1fr 1fr 1fr', gap: '16px', background: 'rgba(0,0,0,0.3)', padding: '16px', borderRadius: '12px', alignItems: 'center', border: `1px solid ${isCorrect ? 'rgba(16, 185, 129, 0.2)' : 'rgba(239, 68, 68, 0.2)'}` }}>
                      <div style={{ fontFamily: '"JetBrains Mono", monospace', fontSize: '1rem', color: '#e2e8f0' }}>{valCode}</div>
                      
                      <div style={{ color: '#94a3b8', display: 'flex', alignItems: 'center', gap: '8px' }}>
                        <span style={{ padding: '4px 10px', background: '#18181b', borderRadius: '6px', border: '1px solid #3f3f46' }}>{pred}</span>
                      </div>
                      
                      <div style={{ display: 'flex', alignItems: 'center', gap: '12px' }}>
                        {isCorrect ? (
                          <div style={{ color: '#10b981', display: 'flex', alignItems: 'center', gap: '8px', fontWeight: 600 }}>
                            <CheckCircle2 size={18} /> {actual}
                          </div>
                        ) : (
                          <div style={{ color: '#ef4444', display: 'flex', flexDirection: 'column', gap: '4px' }}>
                            <div style={{ display: 'flex', alignItems: 'center', gap: '8px', fontWeight: 600 }}>
                              <XCircle size={18} /> {actual}
                            </div>
                          </div>
                        )}
                      </div>
                    </div>
                  );
                })}
              </div>

              {/* Educational feedback for mistakes */}
              {Object.keys(actualTypes).some(k => predictions[k] !== actualTypes[k]) && (
                <div style={{ marginTop: '24px', padding: '20px', background: 'rgba(239, 68, 68, 0.05)', border: '1px solid rgba(239, 68, 68, 0.2)', borderRadius: '12px' }}>
                  <h4 style={{ color: '#fca5a5', margin: '0 0 12px 0', display: 'flex', alignItems: 'center', gap: '8px' }}>
                    <AlertTriangle size={18} /> Python gave you a different result.
                  </h4>
                  <p style={{ color: '#e2e8f0', margin: '0 0 12px 0', lineHeight: 1.6 }}>
                    Look carefully at the value and ask what kind of thing it represents.
                  </p>
                  {predictions['c'] !== 'str' && (
                    <div style={{ padding: '12px', background: 'rgba(0,0,0,0.3)', borderRadius: '8px', color: '#facc15', fontSize: '0.95rem' }}>
                      <strong>Hint for "22":</strong> Look closely at the quotation marks. Python treats anything wrapped in quotes as text.
                    </div>
                  )}
                  <button 
                    onClick={() => {
                      setRunState('idle');
                      setTerminalOutput([]);
                      setPredictions({a: '', b: '', c: '', d: ''});
                    }}
                    style={{ marginTop: '16px', background: '#3f3f46', color: '#f8fafc', border: 'none', padding: '8px 16px', borderRadius: '6px', cursor: 'pointer' }}
                  >
                    Try Again
                  </button>
                </div>
              )}
            </motion.div>
          )}
        </AnimatePresence>

        {/* 8. Special Case: 22 vs "22" */}
        {runState === 'completed' && Object.keys(actualTypes).every(k => predictions[k] === actualTypes[k]) && (
          <motion.div initial={{ opacity: 0 }} animate={{ opacity: 1 }} transition={{ delay: 0.5 }} style={{ marginTop: '20px' }}>
            <div style={{ background: 'linear-gradient(145deg, rgba(59, 130, 246, 0.1), rgba(168, 85, 247, 0.1))', border: '1px solid rgba(168, 85, 247, 0.3)', borderRadius: '16px', padding: '32px' }}>
              <h3 style={{ margin: '0 0 12px 0', color: '#f8fafc', fontSize: '1.4rem', textAlign: 'center' }}>
                Why does <code style={{ color: '#facc15' }}>"22"</code> behave differently from <code style={{ color: '#2dd4bf' }}>22</code>?
              </h3>
              
              <div style={{ display: 'grid', gridTemplateColumns: '1fr 1fr', gap: '24px', marginBottom: '32px' }}>
                <div style={{ background: 'rgba(0,0,0,0.4)', borderRadius: '12px', padding: '20px', border: '1px solid rgba(45, 212, 191, 0.3)' }}>
                  <div style={{ fontSize: '2rem', fontFamily: '"JetBrains Mono", monospace', color: '#2dd4bf', textAlign: 'center', marginBottom: '16px' }}>22</div>
                  <div style={{ display: 'flex', flexDirection: 'column', gap: '8px', color: '#a1a1aa' }}>
                    <div style={{ display: 'flex', justifyContent: 'space-between' }}><span>TYPE:</span> <span style={{ color: '#2dd4bf', fontWeight: 600 }}>int</span></div>
                    <div style={{ display: 'flex', justifyContent: 'space-between' }}><span>MEANING:</span> <span style={{ color: '#f8fafc' }}>number</span></div>
                  </div>
                </div>
                
                <div style={{ background: 'rgba(0,0,0,0.4)', borderRadius: '12px', padding: '20px', border: '1px solid rgba(250, 204, 21, 0.3)' }}>
                  <div style={{ fontSize: '2rem', fontFamily: '"JetBrains Mono", monospace', color: '#facc15', textAlign: 'center', marginBottom: '16px' }}>"22"</div>
                  <div style={{ display: 'flex', flexDirection: 'column', gap: '8px', color: '#a1a1aa' }}>
                    <div style={{ display: 'flex', justifyContent: 'space-between' }}><span>TYPE:</span> <span style={{ color: '#facc15', fontWeight: 600 }}>str</span></div>
                    <div style={{ display: 'flex', justifyContent: 'space-between' }}><span>MEANING:</span> <span style={{ color: '#f8fafc' }}>text</span></div>
                  </div>
                </div>
              </div>

              <div style={{ textAlign: 'center', marginBottom: '24px' }}>
                <button 
                  onClick={runSpecialCase}
                  style={{ background: '#a855f7', color: '#fff', border: 'none', padding: '10px 24px', borderRadius: '8px', fontSize: '1rem', fontWeight: 600, cursor: 'pointer', display: 'flex', alignItems: 'center', gap: '8px', margin: '0 auto' }}
                >
                  <Play size={18} fill="currentColor" /> Run Addition Test
                </button>
              </div>

              <AnimatePresence>
                {specialCaseStep > 0 && (
                  <motion.div initial={{ height: 0, opacity: 0 }} animate={{ height: 'auto', opacity: 1 }} style={{ overflow: 'hidden' }}>
                    <div style={{ background: '#000', borderRadius: '12px', padding: '20px', fontFamily: '"JetBrains Mono", monospace', border: '1px solid #333', color: '#e2e8f0', display: 'flex', flexDirection: 'column', gap: '12px' }}>
                      {specialCaseStep >= 1 && <div>$ python -c 'print(22 + 5)'</div>}
                      {specialCaseStep >= 2 && <div style={{ color: '#2dd4bf', fontWeight: 700, fontSize: '1.1rem' }}>27</div>}
                      {specialCaseStep >= 3 && <div style={{ marginTop: '12px' }}>$ python -c 'print("22" + "5")'</div>}
                      {specialCaseStep >= 4 && <div style={{ color: '#facc15', fontWeight: 700, fontSize: '1.1rem' }}>"225"</div>}
                    </div>
                  </motion.div>
                )}
              </AnimatePresence>

              {specialCaseStep >= 4 && (
                <motion.div initial={{ opacity: 0 }} animate={{ opacity: 1 }} style={{ marginTop: '24px', padding: '20px', background: 'rgba(168, 85, 247, 0.1)', borderLeft: '4px solid #a855f7', fontSize: '1.1rem', lineHeight: 1.6 }}>
                  <strong>Python does not decide based only on what the value looks like.</strong><br/>
                  The value's type matters. When Python sees two numbers, it does math. When it sees two strings of text, it glues them together.
                </motion.div>
              )}
            </div>
            
            {/* 11. Educational Explanation */}
            <div style={{ marginTop: '32px', textAlign: 'center' }}>
              <h3 style={{ color: '#a1a1aa', fontSize: '1.1rem' }}>What did Python actually do?</h3>
              <p style={{ color: '#e2e8f0', fontSize: '1.1rem', maxWidth: '600px', margin: '16px auto', lineHeight: 1.6 }}>
                When you call <code>type(value)</code>, Python checks the kind of value stored there and reports its type.
              </p>
              <div style={{ display: 'inline-flex', flexDirection: 'column', alignItems: 'center', gap: '12px', background: 'rgba(24, 24, 27, 0.5)', padding: '24px', borderRadius: '16px', border: '1px solid rgba(255,255,255,0.05)' }}>
                <div style={{ background: '#3f3f46', padding: '6px 16px', borderRadius: '20px' }}>value</div>
                <ArrowDown size={20} color="#a1a1aa" />
                <div style={{ background: '#3b82f6', padding: '6px 16px', borderRadius: '20px', color: '#fff' }}>type(value)</div>
                <ArrowDown size={20} color="#a1a1aa" />
                <div style={{ color: '#d1d5db' }}>Python identifies the type</div>
                <ArrowDown size={20} color="#a1a1aa" />
                <div style={{ background: '#a855f7', padding: '6px 16px', borderRadius: '20px', color: '#fff' }}>type information returned</div>
              </div>
            </div>

            {/* 9. Interactive Type Inspector */}
            <div style={{ marginTop: '40px', background: '#18181b', border: '1px solid #3f3f46', borderRadius: '16px', padding: '32px' }}>
              <h3 style={{ margin: '0 0 12px 0', color: '#f8fafc', fontSize: '1.3rem', display: 'flex', alignItems: 'center', gap: '8px' }}>
                <FlaskConical size={20} color="#3b82f6" /> Try Your Own Value
              </h3>
              <div style={{ display: 'flex', gap: '16px', flexWrap: 'wrap', alignItems: 'center' }}>
                <div style={{ display: 'flex', flexDirection: 'column', gap: '8px', flex: 1, minWidth: '200px' }}>
                  <label style={{ color: '#a1a1aa', fontSize: '0.85rem', textTransform: 'uppercase', letterSpacing: '1px' }}>Enter a Python value:</label>
                  <input 
                    type="text" 
                    value={interactiveVal}
                    onChange={(e) => setInteractiveVal(e.target.value)}
                    style={{ background: '#09090b', border: '1px solid #3f3f46', padding: '12px 16px', borderRadius: '8px', color: '#f8fafc', fontFamily: '"JetBrains Mono", monospace', fontSize: '1.1rem', outline: 'none' }}
                  />
                </div>
                <button 
                  onClick={runInteractive}
                  style={{ background: '#3b82f6', color: '#fff', border: 'none', padding: '12px 24px', borderRadius: '8px', fontSize: '1rem', fontWeight: 600, cursor: 'pointer', height: 'fit-content', marginTop: 'auto' }}
                >
                  Inspect Value
                </button>
              </div>
              <div style={{ display: 'flex', gap: '12px', marginTop: '16px', fontSize: '0.85rem' }}>
                <span style={{ color: '#a1a1aa' }}>Examples:</span>
                <span onClick={() => setInteractiveVal('42')} style={{ color: '#3b82f6', cursor: 'pointer', textDecoration: 'underline' }}>42</span>
                <span onClick={() => setInteractiveVal('3.14')} style={{ color: '#3b82f6', cursor: 'pointer', textDecoration: 'underline' }}>3.14</span>
                <span onClick={() => setInteractiveVal('"hello"')} style={{ color: '#3b82f6', cursor: 'pointer', textDecoration: 'underline' }}>"hello"</span>
                <span onClick={() => setInteractiveVal('False')} style={{ color: '#3b82f6', cursor: 'pointer', textDecoration: 'underline' }}>False</span>
              </div>

              {interactiveState !== 'idle' && (
                <div style={{ marginTop: '32px', background: '#000', padding: '24px', borderRadius: '12px', border: '1px solid #222', display: 'flex', flexDirection: 'column', alignItems: 'center', gap: '16px' }}>
                  <div style={{ fontFamily: '"JetBrains Mono", monospace', fontSize: '1.3rem', color: '#e2e8f0' }}>{interactiveVal}</div>
                  
                  {interactiveState === 'inspecting' ? (
                    <motion.div animate={{ rotate: 360 }} transition={{ repeat: Infinity, duration: 1, ease: 'linear' }}>
                      <RefreshCw size={24} color="#60a5fa" />
                    </motion.div>
                  ) : (
                    <>
                      <ArrowDown size={20} color="#a1a1aa" />
                      <div style={{ color: '#60a5fa', fontFamily: '"JetBrains Mono", monospace' }}>type(...)</div>
                      <ArrowDown size={20} color="#a1a1aa" />
                      <div style={{ background: 'rgba(59, 130, 246, 0.1)', border: '1px solid rgba(59, 130, 246, 0.3)', padding: '10px 20px', borderRadius: '8px', color: '#60a5fa', fontFamily: '"JetBrains Mono", monospace', fontSize: '1.1rem', fontWeight: 600 }}>
                        &lt;class '{interactiveResult?.type}'&gt;
                      </div>
                      <ArrowDown size={20} color="#a1a1aa" />
                      <div style={{ color: '#d1d5db', fontSize: '1.1rem' }}>{interactiveResult?.meaning}</div>
                    </>
                  )}
                </div>
              )}
            </div>

            {/* 12 & 13. Instructions and DoD */}
            <div style={{ display: 'grid', gridTemplateColumns: '1fr', gap: '24px', marginTop: '40px', '@media (min-width: 768px)': { gridTemplateColumns: '1fr 1fr' } } as any}>
              <div style={{ background: 'rgba(16, 185, 129, 0.05)', border: '1px solid rgba(16, 185, 129, 0.2)', padding: '24px', borderRadius: '16px' }}>
                <h3 style={{ margin: '0 0 16px 0', fontSize: '1.1rem', color: '#10b981', display: 'flex', alignItems: 'center', gap: '8px', textTransform: 'uppercase', letterSpacing: '1px' }}>
                  <Box size={18} /> Mission
                </h3>
                <ol style={{ margin: 0, paddingLeft: '20px', color: '#d1d5db', fontSize: '1rem', lineHeight: 1.8, display: 'flex', flexDirection: 'column', gap: '8px' }}>
                  <li>Read each value.</li>
                  <li>Predict its type.</li>
                  <li>Run the program.</li>
                  <li>Compare your prediction with Python.</li>
                  <li>Investigate any mismatch.</li>
                </ol>
              </div>

              <div style={{ background: 'rgba(168, 85, 247, 0.05)', border: '1px solid rgba(168, 85, 247, 0.2)', padding: '24px', borderRadius: '16px' }}>
                <h3 style={{ margin: '0 0 16px 0', fontSize: '1.1rem', color: '#c084fc', display: 'flex', alignItems: 'center', gap: '8px', textTransform: 'uppercase', letterSpacing: '1px' }}>
                  <CheckCircle2 size={18} /> Definition of Done
                </h3>
                <p style={{ color: '#a1a1aa', fontSize: '0.95rem', margin: '0 0 16px 0' }}>You are finished when you can:</p>
                <div style={{ display: 'flex', flexDirection: 'column', gap: '10px', color: '#d1d5db', fontSize: '0.95rem' }}>
                  {['identify int', 'identify float', 'identify str', 'identify bool', 'use type(value)', 'explain why 22 and "22" are different', 'predict before running code'].map((txt, i) => (
                    <div key={i} style={{ display: 'flex', alignItems: 'center', gap: '8px' }}>
                      <CheckCircle2 size={16} color="#c084fc" /> {txt}
                    </div>
                  ))}
                </div>
              </div>
            </div>

          </motion.div>
        )}

      </div>
      
      <style>
        {`
          .spin-anim {
            animation: spin 1s linear infinite;
          }
          @keyframes spin {
            100% { transform: rotate(360deg); }
          }
        `}
      </style>
    </div>
  );
};
