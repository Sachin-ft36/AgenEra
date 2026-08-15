import React, { useState, useEffect, useRef } from 'react';
import { motion, AnimatePresence } from 'framer-motion';
import { Play, RotateCcw, Check, X, Terminal, Code2, Cpu, ArrowRight, ArrowDown, Database, Type, Zap, CheckCircle2 } from 'lucide-react';

export const ValueTypeOperationResultBlock: React.FC = () => {
  // Global Flow State
  const [currentPhase, setCurrentPhase] = useState<1 | 2 | 3>(1);
  const [animStep, setAnimStep] = useState<number>(0);
  const [isAnimating, setIsAnimating] = useState(false);

  // Interactive State
  const [selectedOp, setSelectedOp] = useState<string>('+ 1');
  const [predictionValue, setPredictionValue] = useState<string>('');
  const [predictionType, setPredictionType] = useState<string>('');
  const [hasPredicted, setHasPredicted] = useState(false);
  const [feedbackStatus, setFeedbackStatus] = useState<'none' | 'correct' | 'wrong_type' | 'wrong_value' | 'division_float'>('none');

  // Terminal State
  const [terminalLogs, setTerminalLogs] = useState<string[]>([]);

  // References
  const containerRef = useRef<HTMLDivElement>(null);
  const controlsRef = useRef<HTMLDivElement>(null);
  const terminalRef = useRef<HTMLDivElement>(null);

  useEffect(() => {
    if (terminalRef.current) {
      terminalRef.current.scrollTop = terminalRef.current.scrollHeight;
    }
  }, [terminalLogs]);

  // Helper to add logs with a slight delay
  const addLog = (msg: string) => {
    setTerminalLogs(prev => [...prev, msg]);
  };

  const getResult = (val: number, op: string) => {
    if (op === '+ 1') return val + 1;
    if (op === '- 1') return val - 1;
    if (op === '* 2') return val * 2;
    if (op === '/ 2') return val / 2;
    if (op === '+ 5') return val + 5;
    if (op === '/ 4') return val / 4;
    return val;
  };

  const getResultType = (op: string) => {
    if (op.includes('/')) return 'float';
    return 'int';
  };

  const getFormattedResult = (val: number, op: string) => {
    const res = getResult(val, op);
    if (getResultType(op) === 'float') {
      return res.toFixed(1); // e.g. 11.0
    }
    return res.toString();
  };

  // Run Computation Sequence
  const runComputation = () => {
    if (isAnimating) return;
    setIsAnimating(true);
    setAnimStep(0);
    setTerminalLogs([]);

    let baseVal = currentPhase === 3 ? 10 : 22;
    let baseName = currentPhase === 3 ? 'score' : 'age';
    let op = selectedOp;

    const steps = [
      { delay: 500, step: 1, log: `> Reading ${baseName}...` },
      { delay: 1500, step: 2, log: `> ${baseName} → ${baseVal}` },
      { delay: 2500, step: 3, log: `> Checking type: int` },
      { delay: 4000, step: 4, log: `> Applying operation: ${op}` },
      { delay: 5500, step: 5, log: `> Evaluating: ${baseVal} ${op}` },
      { delay: 7000, step: 6, log: `> Result → ${getFormattedResult(baseVal, op)}` },
      { delay: 8500, step: 7, log: `> Inspecting new type: type(result) → ${getResultType(op)}` },
      { delay: 10000, step: 8, log: `> Process complete.` },
    ];

    addLog(`$ python computation.py`);
    addLog(`${baseName} = ${baseVal}`);
    addLog(`result = ${baseName} ${op}`);
    addLog(`Running...`);

    steps.forEach(({ delay, step, log }) => {
      setTimeout(() => {
        setAnimStep(step);
        addLog(log);

        if (step === 8) {
          setIsAnimating(false);
          // Auto check prediction
          if (currentPhase >= 2 && predictionValue && predictionType) {
            const isValueCorrect = predictionValue.trim() === getFormattedResult(baseVal, op);
            const isTypeCorrect = predictionType === getResultType(op);

            if (isValueCorrect && isTypeCorrect) {
              setFeedbackStatus('correct');
            } else if (op.includes('/') && predictionValue.trim() === Math.floor(getResult(baseVal, op)).toString()) {
              setFeedbackStatus('division_float');
            } else if (!isValueCorrect) {
              setFeedbackStatus('wrong_value');
            } else {
              setFeedbackStatus('wrong_type');
            }
          }
        }
      }, delay);
    });
  };

  const resetLab = () => {
    setAnimStep(0);
    setIsAnimating(false);
    setTerminalLogs([]);
    setHasPredicted(false);
    setPredictionValue('');
    setPredictionType('');
    setFeedbackStatus('none');
  };

  const handleNextPhase = () => {
    if (currentPhase === 1) setCurrentPhase(2);
    else if (currentPhase === 2) {
      setCurrentPhase(3);
      setSelectedOp('+ 5'); // Default for phase 3
    }
    resetLab();

    // Auto-scroll only the documentation container when switching phases
    setTimeout(() => {
      if (controlsRef.current) {
        let parent = controlsRef.current.parentElement;
        while (parent) {
          const style = window.getComputedStyle(parent);
          if (style.overflowY === 'auto' || style.overflowY === 'scroll') {
            const parentRect = parent.getBoundingClientRect();
            const childRect = controlsRef.current.getBoundingClientRect();
            const scrollOffset = childRect.top - parentRect.top - 20;
            parent.scrollTo({
              top: parent.scrollTop + scrollOffset,
              behavior: 'smooth'
            });
            break;
          }
          parent = parent.parentElement;
        }
      }
    }, 50);
  };

  const baseVal = currentPhase === 3 ? 10 : 22;
  const baseName = currentPhase === 3 ? 'score' : 'age';
  const op = selectedOp;
  const resStr = getFormattedResult(baseVal, op);
  const resType = getResultType(op);

  return (
    <div ref={containerRef} style={{ width: '100%', margin: '0 0 40px 0', fontFamily: 'system-ui, -apple-system, sans-serif' }}>

      {/* 1. SECTION HERO */}
      <div style={{ textAlign: 'center', marginBottom: '50px', paddingTop: '20px', fontFamily: '"Inter", sans-serif' }}>
        <div style={{ color: '#94a3b8', fontSize: '0.85rem', fontWeight: 900, letterSpacing: '2px', marginBottom: '16px', textTransform: 'uppercase' }}>
          SECTION 02
        </div>
        <h1 style={{ fontSize: '2.25rem', fontWeight: 900, letterSpacing: '-1.5px', marginTop: 0, marginBottom: '16px', color: '#f8fafc' }}>
          Value &rarr; Type &rarr; Operation &rarr; Result
        </h1>
        <p style={{ fontSize: '1rem', color: '#94a3b8', maxWidth: '600px', margin: '0 auto', lineHeight: 1.5 }}>
          How Python turns a value and an operation into a new value.
        </p>
        <p style={{ fontSize: '1.05rem', color: '#64748b', marginTop: '12px' }}>
          Watch the computation happen step by step.
        </p>
      </div>

      {/* 2. TOP MENTAL MODEL TRANSITION */}
      <div style={{ display: 'flex', flexDirection: 'column', alignItems: 'center', gap: '20px', marginBottom: '12px', padding: '30px', background: 'rgba(255,255,255,0.02)', borderRadius: '24px', border: '1px solid rgba(255,255,255,0.05)' }}>
        <div style={{ display: 'flex', gap: '60px', alignItems: 'flex-start' }}>

          <div style={{ display: 'flex', flexDirection: 'column', alignItems: 'center' }}>
            <div style={{ fontSize: '0.75rem', color: '#64748b', letterSpacing: '1px', fontWeight: 700, marginBottom: '20px' }}>DAY 1 MENTAL MODEL</div>
            <div style={{ display: 'flex', flexDirection: 'column', alignItems: 'center', gap: '12px', background: 'rgba(0,0,0,0.4)', padding: '20px 30px', borderRadius: '16px', border: '1px solid rgba(255,255,255,0.05)' }}>
              <span style={{ color: '#94a3b8', fontFamily: '"JetBrains Mono", monospace' }}>name</span>
              <ArrowDown size={12} color="#475569" />
              <span style={{ color: '#f8fafc', fontFamily: '"JetBrains Mono", monospace' }}>value</span>
              <ArrowDown size={12} color="#475569" />
              <span style={{ color: '#2dd4bf', fontFamily: '"JetBrains Mono", monospace' }}>type</span>
            </div>
          </div>

          <div style={{ display: 'flex', alignItems: 'center', height: '180px' }}>
            <ArrowRight size={24} color="#c084fc" className="animate-pulse" />
          </div>

          <div style={{ display: 'flex', flexDirection: 'column', alignItems: 'center' }}>
            <div style={{ fontSize: '0.75rem', color: '#c084fc', letterSpacing: '1px', fontWeight: 700, marginBottom: '20px' }}>DAY 2 COMPUTATION PIPELINE</div>
            <div style={{ display: 'flex', flexDirection: 'column', alignItems: 'center', gap: '8px', background: 'rgba(168,85,247,0.05)', padding: '20px 30px', borderRadius: '16px', border: '1px solid rgba(168,85,247,0.2)' }}>
              <span style={{ color: '#f8fafc', fontFamily: '"JetBrains Mono", monospace' }}>value</span>
              <ArrowDown size={12} color="#c084fc" />
              <span style={{ color: '#f43f5e', fontFamily: '"JetBrains Mono", monospace' }}>operation</span>
              <ArrowDown size={12} color="#c084fc" />
              <span style={{ color: '#94a3b8', fontFamily: '"JetBrains Mono", monospace', fontSize: '0.8rem' }}>Python evaluates</span>
              <ArrowDown size={12} color="#c084fc" />
              <span style={{ color: '#10b981', fontFamily: '"JetBrains Mono", monospace' }}>result</span>
              <ArrowDown size={12} color="#c084fc" />
              <span style={{ color: '#38bdf8', fontFamily: '"JetBrains Mono", monospace' }}>new type</span>
            </div>
          </div>

        </div>
        <div style={{ color: '#94a3b8', fontSize: '0.95rem', fontStyle: 'italic', marginTop: '10px' }}>
          "Yesterday I learned what a value and type are. Today I am learning what Python can DO with that value."
        </div>
      </div>

      {/* 3. MAIN COMPUTATION LAB */}
      <div style={{ background: '#09090b', borderRadius: '24px', border: '1px solid #27272a', overflow: 'hidden', boxShadow: '0 25px 50px -12px rgba(0, 0, 0, 0.7)' }}>

        {/* IDE Header */}
        <div ref={controlsRef} style={{ display: 'flex', justifyContent: 'space-between', alignItems: 'center', padding: '16px 24px', background: '#121214', borderBottom: '1px solid #27272a' }}>
          <div style={{ display: 'flex', alignItems: 'center', gap: '12px' }}>
            <Code2 size={16} color="#a855f7" />
            <span style={{ color: '#e2e8f0', fontWeight: 600, fontSize: '0.95rem', letterSpacing: '1px' }}>PYTHON COMPUTATION LAB</span>
          </div>
          <div style={{ color: '#64748b', fontSize: '0.8rem', fontFamily: '"JetBrains Mono", monospace' }}>PYTHON 3.x</div>
        </div>

        {/* IDE Content Area (Split View) */}
        <div style={{ display: 'flex', flexWrap: 'wrap' }}>

          {/* Left Column: Code Editor & Controls */}
          <div style={{ flex: '1 1 350px', borderRight: '1px solid #27272a', padding: '24px' }}>

            {currentPhase === 1 && (
              <div style={{ marginBottom: '30px' }}>
                <div style={{ fontSize: '0.8rem', color: '#94a3b8', textTransform: 'uppercase', letterSpacing: '1px', marginBottom: '12px' }}>Case: age = 22</div>
              </div>
            )}

            {currentPhase >= 2 && (
              <div style={{ marginBottom: '16px', padding: '16px', background: 'rgba(255,255,255,0.03)', borderRadius: '16px', border: '1px solid rgba(255,255,255,0.05)' }}>
                <div style={{ fontSize: '0.85rem', color: '#c084fc', textTransform: 'uppercase', letterSpacing: '1px', marginBottom: '12px', fontWeight: 700 }}>
                  {currentPhase === 2 ? 'TRY AN OPERATION' : 'YOUR TURN'}
                </div>

                <div style={{ display: 'flex', gap: '24px' }}>
                  <div>
                    <div style={{ color: '#64748b', fontSize: '0.8rem', marginBottom: '4px' }}>Value:</div>
                    <div style={{ fontSize: '1.1rem', color: '#f8fafc', fontFamily: '"JetBrains Mono", monospace' }}>{baseVal}</div>
                  </div>
                  <div>
                    <div style={{ color: '#64748b', fontSize: '0.8rem', marginBottom: '4px' }}>Choose Operation:</div>
                    <div style={{ display: 'flex', gap: '8px', flexWrap: 'wrap' }}>
                      {(currentPhase === 2 ? ['+ 1', '- 1', '* 2', '/ 2'] : ['+ 5', '* 2', '/ 4']).map(o => (
                        <button
                          key={o}
                          onClick={() => {
                            if (!isAnimating && animStep === 0) {
                              setSelectedOp(o);
                              setHasPredicted(false);
                              setPredictionValue('');
                              setPredictionType('');
                            }
                          }}
                          disabled={isAnimating || animStep > 0}
                          style={{
                            padding: '8px 16px',
                            background: selectedOp === o ? 'rgba(244, 63, 94, 0.2)' : 'rgba(255,255,255,0.05)',
                            border: `1px solid ${selectedOp === o ? '#f43f5e' : 'rgba(255,255,255,0.1)'}`,
                            color: selectedOp === o ? '#f43f5e' : '#cbd5e1',
                            borderRadius: '8px',
                            fontFamily: '"JetBrains Mono", monospace',
                            cursor: (isAnimating || animStep > 0) ? 'not-allowed' : 'pointer',
                            transition: 'all 0.2s'
                          }}
                        >
                          {o}
                        </button>
                      ))}
                    </div>
                  </div>
                </div>

                {/* Prediction UI */}
                {currentPhase >= 2 && animStep === 0 && !hasPredicted && (
                  <motion.div initial={{ opacity: 0, y: 10 }} animate={{ opacity: 1, y: 0 }} style={{ marginTop: '16px', paddingTop: '16px', borderTop: '1px solid rgba(255,255,255,0.1)' }}>
                    <div style={{ fontSize: '0.9rem', color: '#f8fafc', marginBottom: '12px', fontWeight: 600 }}>Predict First: What will {baseVal} {selectedOp} produce?</div>

                    <div style={{ display: 'flex', gap: '16px', flexWrap: 'wrap' }}>
                      <div style={{ flex: 1, minWidth: '200px' }}>
                        <label style={{ display: 'block', color: '#94a3b8', fontSize: '0.8rem', marginBottom: '4px' }}>Result Value</label>
                        <input
                          type="text"
                          value={predictionValue}
                          onChange={(e) => setPredictionValue(e.target.value)}
                          placeholder="e.g. 42"
                          style={{ width: '100%', background: 'rgba(0,0,0,0.5)', border: '1px solid rgba(255,255,255,0.1)', color: '#fff', padding: '8px 12px', borderRadius: '8px', fontFamily: '"JetBrains Mono", monospace' }}
                        />
                      </div>
                      <div style={{ flex: 1, minWidth: '200px' }}>
                        <label style={{ display: 'block', color: '#94a3b8', fontSize: '0.8rem', marginBottom: '4px' }}>Result Type</label>
                        <select
                          value={predictionType}
                          onChange={(e) => setPredictionType(e.target.value)}
                          style={{ width: '100%', background: 'rgba(0,0,0,0.5)', border: '1px solid rgba(255,255,255,0.1)', color: '#fff', padding: '8px 12px', borderRadius: '8px', fontFamily: '"JetBrains Mono", monospace' }}
                        >
                          <option value="">Select type...</option>
                          <option value="int">int</option>
                          <option value="float">float</option>
                          <option value="str">str</option>
                          <option value="bool">bool</option>
                        </select>
                      </div>
                    </div>

                    <button
                      onClick={() => { setHasPredicted(true); runComputation(); }}
                      disabled={!predictionValue || !predictionType}
                      style={{ marginTop: '20px', padding: '10px 24px', background: (!predictionValue || !predictionType) ? '#333' : 'linear-gradient(135deg, #a855f7 0%, #7e22ce 100%)', color: (!predictionValue || !predictionType) ? '#666' : '#fff', border: 'none', borderRadius: '8px', fontWeight: 700, cursor: (!predictionValue || !predictionType) ? 'not-allowed' : 'pointer', display: 'flex', alignItems: 'center', gap: '8px' }}
                    >
                      <Play size={16} /> Run Prediction
                    </button>
                  </motion.div>
                )}
              </div>
            )}

            {/* Code Editor View */}
            <div style={{ background: '#000', borderRadius: '16px', border: '1px solid #333', padding: '24px', position: 'relative', overflow: 'hidden' }}>
              <div style={{ position: 'absolute', top: 0, left: 0, width: '40px', height: '100%', background: '#121214', borderRight: '1px solid #333', display: 'flex', flexDirection: 'column', alignItems: 'center', paddingTop: '24px', color: '#475569', fontSize: '0.85rem', fontFamily: '"JetBrains Mono", monospace', gap: '8px' }}>
                <div>1</div><div>2</div><div>3</div><div>4</div>
              </div>

              <div style={{ paddingLeft: '32px', fontFamily: '"JetBrains Mono", monospace', fontSize: '1rem', lineHeight: '1.8' }}>
                <div style={{ display: 'flex', alignItems: 'center', background: animStep >= 1 && animStep <= 3 ? 'rgba(168, 85, 247, 0.15)' : 'transparent', transition: 'background 0.3s', padding: '0 8px', borderRadius: '4px', marginLeft: '-8px' }}>
                  <span style={{ color: '#9cdcfe' }}>{baseName}</span>
                  <span style={{ color: '#d4d4d4', margin: '0 8px' }}>=</span>
                  <span style={{ color: '#b5cea8' }}>{baseVal}</span>
                </div>

                <div style={{ height: '28px' }}></div>

                <div style={{ display: 'flex', alignItems: 'center', background: animStep >= 4 && animStep <= 6 ? 'rgba(244, 63, 94, 0.15)' : 'transparent', transition: 'background 0.3s', padding: '0 8px', borderRadius: '4px', marginLeft: '-8px' }}>
                  <span style={{ color: '#9cdcfe' }}>result</span>
                  <span style={{ color: '#d4d4d4', margin: '0 8px' }}>=</span>

                  <span style={{ position: 'relative', display: 'inline-block', minWidth: '80px' }}>
                    <AnimatePresence mode="wait">
                      {animStep < 5 ? (
                        <motion.span key="expr1" initial={{ opacity: 0 }} animate={{ opacity: 1 }} exit={{ opacity: 0, y: -10 }} transition={{ duration: 0.3 }}>
                          <span style={{ color: '#9cdcfe' }}>{baseName}</span>
                          <span style={{ color: '#d4d4d4', margin: '0 8px' }}>{op.split(' ')[0]}</span>
                          <span style={{ color: '#b5cea8' }}>{op.split(' ')[1]}</span>
                        </motion.span>
                      ) : animStep === 5 ? (
                        <motion.span key="expr2" initial={{ opacity: 0, y: 10 }} animate={{ opacity: 1, y: 0 }} exit={{ opacity: 0, y: -10 }} transition={{ duration: 0.3 }}>
                          <span style={{ color: '#b5cea8' }}>{baseVal}</span>
                          <span style={{ color: '#d4d4d4', margin: '0 8px' }}>{op.split(' ')[0]}</span>
                          <span style={{ color: '#b5cea8' }}>{op.split(' ')[1]}</span>
                        </motion.span>
                      ) : (
                        <motion.span key="expr3" initial={{ opacity: 0, y: 10 }} animate={{ opacity: 1, y: 0 }} transition={{ duration: 0.3 }}>
                          <span style={{ color: '#b5cea8' }}>{resStr}</span>
                        </motion.span>
                      )}
                    </AnimatePresence>
                  </span>
                </div>

              </div>
            </div>

            <div style={{ display: 'flex', justifyContent: 'space-between', alignItems: 'center', marginTop: '24px' }}>
              {/* Removed standalone Run Computation button because Run Prediction does it now, 
                  unless currentPhase < 2 (which is Phase 1) */}
              {currentPhase < 2 && (
                <button
                  onClick={runComputation}
                  disabled={isAnimating}
                  style={{
                    display: 'flex', alignItems: 'center', gap: '8px',
                    padding: '8px 16px', background: isAnimating ? '#333' : 'linear-gradient(135deg, #a855f7 0%, #7e22ce 100%)',
                    color: '#fff', border: 'none', borderRadius: '12px', fontWeight: 700, fontSize: '1rem',
                    cursor: isAnimating ? 'not-allowed' : 'pointer',
                    boxShadow: isAnimating ? 'none' : '0 4px 15px rgba(168, 85, 247, 0.4)',
                    transition: 'all 0.2s',
                  }}
                >
                  <Play size={18} fill="currentColor" /> {animStep > 0 && animStep < 8 ? 'Computing...' : 'Run Computation'}
                </button>
              )}

              {animStep === 8 && (
                <button
                  onClick={resetLab}
                  style={{ display: 'flex', alignItems: 'center', gap: '8px', padding: '12px 20px', background: 'transparent', border: '1px solid rgba(255,255,255,0.2)', color: '#cbd5e1', borderRadius: '12px', cursor: 'pointer', transition: 'all 0.2s' }}
                >
                  <RotateCcw size={16} /> Reset
                </button>
              )}
            </div>

            {/* Execution Terminal Moved to Left Column */}
            <div style={{ background: '#0a0a0a', border: '1px solid #27272a', borderRadius: '12px', padding: '16px 24px', marginTop: '24px', flex: 1, display: 'flex', flexDirection: 'column' }}>
              <div style={{ display: 'flex', alignItems: 'center', gap: '8px', marginBottom: '12px' }}>
                <Terminal size={16} color="#64748b" />
                <span style={{ color: '#94a3b8', fontSize: '0.8rem', textTransform: 'uppercase', letterSpacing: '1px', fontWeight: 600 }}>Execution Terminal</span>
              </div>
              <div ref={terminalRef} style={{ fontFamily: '"JetBrains Mono", monospace', fontSize: '0.9rem', color: '#d4d4d4', flex: 1, overflowY: 'auto', paddingRight: '8px', minHeight: '150px' }}>
                <AnimatePresence>
                  {terminalLogs.map((log, i) => (
                    <motion.div key={i} initial={{ opacity: 0, x: -5 }} animate={{ opacity: 1, x: 0 }} style={{ marginBottom: '4px', color: log.startsWith('>') ? '#38bdf8' : log.startsWith('$') ? '#10b981' : '#d4d4d4' }}>
                      {log}
                    </motion.div>
                  ))}
                </AnimatePresence>
                {isAnimating && (
                  <motion.div animate={{ opacity: [1, 0, 1] }} transition={{ duration: 1, repeat: Infinity }} style={{ width: '8px', height: '16px', background: '#d4d4d4', display: 'inline-block', marginTop: '4px' }} />
                )}
              </div>
            </div>

          </div>

          {/* Right Column: Visual Pipeline */}
          <div style={{ flex: '1 1 280px', padding: '24px', background: 'rgba(255,255,255,0.01)' }}>
            <div style={{ fontSize: '0.8rem', color: '#64748b', textTransform: 'uppercase', letterSpacing: '1px', marginBottom: '12px', fontWeight: 700 }}>COMPUTATION PIPELINE</div>

            <div style={{ display: 'flex', flexDirection: 'column', gap: '8px' }}>

              {/* VALUE Stage */}
              <motion.div animate={{ opacity: animStep >= 1 ? 1 : 0.3, scale: animStep === 1 || animStep === 2 ? 1.05 : 1 }} style={{ padding: '10px', background: 'rgba(45, 212, 191, 0.1)', border: `1px solid ${animStep >= 1 ? '#2dd4bf' : '#333'}`, borderRadius: '12px', position: 'relative' }}>
                <div style={{ fontSize: '0.7rem', color: '#94a3b8', fontWeight: 700, letterSpacing: '1px' }}>STEP 01: VALUE</div>
                {animStep >= 2 && (
                  <motion.div initial={{ opacity: 0 }} animate={{ opacity: 1 }} style={{ marginTop: '8px' }}>
                    <div style={{ fontSize: '1.1rem', color: '#f8fafc', fontFamily: '"JetBrains Mono", monospace' }}>{baseVal}</div>
                    {animStep >= 3 && (
                      <motion.div initial={{ opacity: 0 }} animate={{ opacity: 1 }} style={{ fontSize: '0.8rem', color: '#2dd4bf', marginTop: '4px' }}>type: int</motion.div>
                    )}
                  </motion.div>
                )}
              </motion.div>

              <div style={{ display: 'flex', justifyContent: 'center' }}>
                <ArrowDown size={16} color={animStep >= 4 ? '#f43f5e' : '#333'} />
              </div>

              {/* OPERATION Stage */}
              <motion.div animate={{ opacity: animStep >= 4 ? 1 : 0.3, scale: animStep === 4 ? 1.05 : 1 }} style={{ padding: '10px', background: 'rgba(244, 63, 94, 0.1)', border: `1px solid ${animStep >= 4 ? '#f43f5e' : '#333'}`, borderRadius: '12px' }}>
                <div style={{ fontSize: '0.7rem', color: '#94a3b8', fontWeight: 700, letterSpacing: '1px' }}>STEP 02: OPERATION</div>
                {animStep >= 4 && (
                  <motion.div initial={{ opacity: 0 }} animate={{ opacity: 1 }} style={{ marginTop: '8px' }}>
                    <div style={{ fontSize: '1.1rem', color: '#f8fafc', fontFamily: '"JetBrains Mono", monospace' }}>{op}</div>
                  </motion.div>
                )}
              </motion.div>

              <div style={{ display: 'flex', justifyContent: 'center' }}>
                <ArrowDown size={16} color={animStep >= 5 ? '#eab308' : '#333'} />
              </div>

              {/* EVALUATION Stage */}
              <motion.div animate={{ opacity: animStep >= 5 ? 1 : 0.3, scale: animStep === 5 ? 1.05 : 1 }} style={{ padding: '10px', background: 'rgba(234, 179, 8, 0.1)', border: `1px solid ${animStep >= 5 ? '#eab308' : '#333'}`, borderRadius: '12px' }}>
                <div style={{ fontSize: '0.7rem', color: '#94a3b8', fontWeight: 700, letterSpacing: '1px' }}>STEP 03: EVALUATION</div>
                {animStep >= 5 && (
                  <motion.div initial={{ opacity: 0 }} animate={{ opacity: 1 }} style={{ marginTop: '8px' }}>
                    <div style={{ fontSize: '1rem', color: '#f8fafc', fontFamily: '"JetBrains Mono", monospace' }}>{baseVal} {op}</div>
                    {animStep >= 6 && (
                      <motion.div initial={{ opacity: 0, height: 0 }} animate={{ opacity: 1, height: 'auto' }} style={{ display: 'flex', flexDirection: 'column', alignItems: 'center', marginTop: '8px' }}>
                        <ArrowDown size={12} color="#eab308" />
                        <div style={{ fontSize: '1rem', color: '#eab308', fontFamily: '"JetBrains Mono", monospace', marginTop: '4px' }}>{resStr}</div>
                      </motion.div>
                    )}
                  </motion.div>
                )}
              </motion.div>

              <div style={{ display: 'flex', justifyContent: 'center' }}>
                <ArrowDown size={16} color={animStep >= 7 ? '#38bdf8' : '#333'} />
              </div>

              {/* RESULT Stage */}
              <motion.div animate={{ opacity: animStep >= 7 ? 1 : 0.3, scale: animStep >= 7 ? 1.05 : 1 }} style={{ padding: '10px', background: 'rgba(56, 189, 248, 0.1)', border: `1px solid ${animStep >= 7 ? '#38bdf8' : '#333'}`, borderRadius: '12px' }}>
                <div style={{ fontSize: '0.7rem', color: '#94a3b8', fontWeight: 700, letterSpacing: '1px' }}>STEP 04: RESULT</div>
                {animStep >= 7 && (
                  <motion.div initial={{ opacity: 0 }} animate={{ opacity: 1 }} style={{ marginTop: '8px' }}>
                    <div style={{ fontSize: '1.8rem', color: '#f8fafc', fontFamily: '"JetBrains Mono", monospace', fontWeight: 700 }}>{resStr}</div>
                    <motion.div initial={{ opacity: 0 }} animate={{ opacity: 1 }} transition={{ delay: 0.5 }} style={{ fontSize: '0.9rem', color: '#38bdf8', marginTop: '4px' }}>
                      type: {resType}
                    </motion.div>
                  </motion.div>
                )}
              </motion.div>

            </div>
          </div>
        </div>
      </div>

      {/* 4. POST COMPUTATION PANELS */}
      {animStep === 8 && (
        <motion.div initial={{ opacity: 0, y: 20 }} animate={{ opacity: 1, y: 0 }} style={{ marginTop: '40px' }}>

          {/* Prediction Feedback */}
          {feedbackStatus !== 'none' && (
            <div style={{
              background: feedbackStatus === 'correct' ? 'rgba(16, 185, 129, 0.1)' : 'rgba(239, 68, 68, 0.1)',
              border: `1px solid ${feedbackStatus === 'correct' ? '#10b981' : '#ef4444'}`,
              borderRadius: '16px', padding: '24px', marginBottom: '12px', display: 'flex', gap: '20px', alignItems: 'flex-start'
            }}>
              {feedbackStatus === 'correct' ? <CheckCircle2 size={32} color="#10b981" style={{ flexShrink: 0 }} /> : <X size={32} color="#ef4444" style={{ flexShrink: 0 }} />}
              <div>
                <h3 style={{ color: feedbackStatus === 'correct' ? '#10b981' : '#f8fafc', fontSize: '1rem', margin: '0 0 8px 0' }}>
                  {feedbackStatus === 'correct' ? 'Excellent Prediction!' : `Prediction Check: Wait, why ${resStr}?`}
                </h3>

                {feedbackStatus === 'correct' && (
                  <p style={{ color: '#cbd5e1', margin: 0 }}>You correctly guessed that `{baseVal} ${op}` produces `{resStr}` (type: `{resType}`).</p>
                )}

                {feedbackStatus === 'division_float' && (
                  <>
                    <p style={{ color: '#e2e8f0', lineHeight: 1.5, marginBottom: '16px', marginTop: 0 }}>
                      You predicted `{predictionValue}`, but Python produced `{resStr}` (a float).
                    </p>
                    <div style={{ background: 'rgba(0,0,0,0.4)', padding: '10px', borderRadius: '8px', borderLeft: '4px solid #ef4444', color: '#cbd5e1' }}>
                      <strong>Python 3 Rule:</strong> Division with `/` <em>always</em> produces a floating-point result, even if it divides perfectly evenly!
                    </div>
                  </>
                )}

                {feedbackStatus === 'wrong_value' && (
                  <p style={{ color: '#e2e8f0', lineHeight: 1.5, margin: 0 }}>
                    You predicted the value would be `{predictionValue}`, but it evaluated to `{resStr}`.
                  </p>
                )}

                {feedbackStatus === 'wrong_type' && (
                  <p style={{ color: '#e2e8f0', lineHeight: 1.5, margin: 0 }}>
                    You predicted the type would be `{predictionType}`, but `{resStr}` is actually a `{resType}`.
                  </p>
                )}
              </div>
            </div>
          )}

          <div style={{ display: 'grid', gridTemplateColumns: '1fr', gap: '24px', '@media (min-width: 1024px)': { gridTemplateColumns: '1fr 1fr' } } as any}>

            {/* What Changed? Panel */}
            <div style={{ background: '#121214', border: '1px solid #27272a', borderRadius: '24px', padding: '32px' }}>
              <div style={{ fontSize: '0.9rem', color: '#eab308', textTransform: 'uppercase', letterSpacing: '1px', marginBottom: '12px', fontWeight: 700 }}>WHAT CHANGED?</div>

              <div style={{ display: 'flex', alignItems: 'center', justifyContent: 'space-between' }}>

                <div style={{ flex: 1, background: 'rgba(45, 212, 191, 0.05)', border: '1px solid rgba(45, 212, 191, 0.2)', borderRadius: '16px', padding: '20px', textAlign: 'center' }}>
                  <div style={{ fontSize: '0.8rem', color: '#94a3b8', marginBottom: '12px' }}>BEFORE</div>
                  <div style={{ color: '#2dd4bf', fontFamily: '"JetBrains Mono", monospace', marginBottom: '4px' }}>{baseName}</div>
                  <div style={{ fontSize: '2rem', color: '#f8fafc', fontFamily: '"JetBrains Mono", monospace', fontWeight: 700, marginBottom: '4px' }}>{baseVal}</div>
                  <div style={{ color: '#64748b', fontSize: '0.9rem' }}>int</div>
                </div>

                <div style={{ padding: '0 16px', display: 'flex', flexDirection: 'column', alignItems: 'center' }}>
                  <div style={{ fontSize: '0.9rem', color: '#f43f5e', fontFamily: '"JetBrains Mono", monospace', marginBottom: '4px', fontWeight: 700 }}>{op}</div>
                  <ArrowRight size={24} color="#f43f5e" />
                </div>

                <div style={{ flex: 1, background: 'rgba(56, 189, 248, 0.05)', border: '1px solid rgba(56, 189, 248, 0.2)', borderRadius: '16px', padding: '20px', textAlign: 'center' }}>
                  <div style={{ fontSize: '0.8rem', color: '#94a3b8', marginBottom: '12px' }}>AFTER</div>
                  <div style={{ color: '#38bdf8', fontFamily: '"JetBrains Mono", monospace', marginBottom: '4px' }}>result</div>
                  <div style={{ fontSize: '2rem', color: '#f8fafc', fontFamily: '"JetBrains Mono", monospace', fontWeight: 700, marginBottom: '4px' }}>{resStr}</div>
                  <div style={{ color: '#64748b', fontSize: '0.9rem' }}>{resType}</div>
                </div>

              </div>
              <p style={{ color: '#cbd5e1', textAlign: 'center', marginTop: '24px', fontSize: '0.95rem' }}>
                The result is a <strong style={{ color: '#fff' }}>new value</strong>. Python gives that new value its own type.
              </p>
            </div>

            {/* Beginner Explanation */}
            <div style={{ background: '#121214', border: '1px solid #27272a', borderRadius: '24px', padding: '32px' }}>
              <div style={{ fontSize: '0.9rem', color: '#38bdf8', textTransform: 'uppercase', letterSpacing: '1px', marginBottom: '12px', fontWeight: 700 }}>WHAT JUST HAPPENED?</div>

              <div style={{ display: 'flex', flexDirection: 'column', gap: '8px' }}>
                {[
                  `Python found the value stored in \`${baseName}\` (${baseVal}).`,
                  `It read the operation \`${op}\`.`,
                  `It evaluated the expression \`${baseVal} ${op}\`.`,
                  `It created the result \`${resStr}\`.`,
                  `The new result is a \`${resType}\`.`
                ].map((text, i) => (
                  <div key={i} style={{ display: 'flex', gap: '16px', alignItems: 'flex-start' }}>
                    <div style={{ width: '24px', height: '24px', borderRadius: '12px', background: 'rgba(56, 189, 248, 0.1)', color: '#38bdf8', display: 'flex', alignItems: 'center', justifyContent: 'center', fontSize: '0.8rem', fontWeight: 700, flexShrink: 0 }}>
                      {i + 1}
                    </div>
                    <div style={{ color: '#e2e8f0', fontSize: '0.95rem', lineHeight: 1.5 }}>
                      {text.split('`').map((part, idx) =>
                        idx % 2 === 1 ? <code key={idx} style={{ color: '#a855f7', background: 'rgba(168, 85, 247, 0.1)', padding: '2px 6px', borderRadius: '4px', fontFamily: '"JetBrains Mono", monospace' }}>{part}</code> : part
                      )}
                    </div>
                  </div>
                ))}
              </div>
            </div>

          </div>

          <div style={{ display: 'flex', justifyContent: 'center', marginTop: '40px' }}>
            {currentPhase < 3 ? (
              <button
                onClick={handleNextPhase}
                style={{ padding: '14px 32px', background: '#f8fafc', color: '#000', border: 'none', borderRadius: '12px', fontWeight: 800, fontSize: '1.05rem', cursor: 'pointer', boxShadow: '0 4px 15px rgba(255,255,255,0.2)', transition: 'transform 0.2s' }}
                onMouseEnter={e => e.currentTarget.style.transform = 'translateY(-2px)'}
                onMouseLeave={e => e.currentTarget.style.transform = 'translateY(0)'}
              >
                {currentPhase === 1 ? 'Try An Operation' : 'Final Challenge'} →
              </button>
            ) : (
              <div style={{ padding: '16px 32px', background: 'rgba(16, 185, 129, 0.1)', color: '#10b981', border: '1px solid #10b981', borderRadius: '12px', fontWeight: 800, fontSize: '1.05rem', display: 'flex', alignItems: 'center', gap: '12px' }}>
                <CheckCircle2 size={24} /> Module Complete
              </div>
            )}
          </div>
        </motion.div>
      )}

    </div>
  );
};
