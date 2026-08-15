import React, { useState, useEffect, useRef } from 'react';
import { motion, AnimatePresence } from 'framer-motion';
import { Terminal as TerminalIcon, Search, CheckCircle2, XCircle, Play, ChevronRight, Fingerprint, Lock, ShieldQuestion, Activity, CheckSquare, ChevronDown } from 'lucide-react';

interface CaseData {
  id: number;
  valStr: string;
  expected: string;
  type: 'standard' | 'expression';
  evalResult?: string;
  explanation: string;
  visualClue: string[];
}

const cases: CaseData[] = [
  { id: 1, valStr: '17', expected: 'int', type: 'standard', explanation: '17 contains no quotation marks and represents a whole number, so Python stores it as an int.', visualClue: ['no decimal', 'no quotes', 'numeric value'] },
  { id: 2, valStr: '17.0', expected: 'float', type: 'standard', explanation: '17.0 contains a decimal point, telling Python to store it as a floating-point number.', visualClue: ['decimal point'] },
  { id: 3, valStr: '"17"', expected: 'str', type: 'standard', explanation: 'The quotation marks "" explicitly tell Python to treat this as text (string).', visualClue: ['quotation marks'] },
  { id: 4, valStr: 'False', expected: 'bool', type: 'standard', explanation: 'False is not text saying "False". It is a fundamental boolean state.', visualClue: ['boolean keyword'] },
  { id: 5, valStr: '3 + 4', expected: 'int', type: 'expression', evalResult: '7', explanation: 'Python evaluates the expression 3 + 4 into the single value 7 before inspecting its type.', visualClue: ['arithmetic expression'] },
  { id: 6, valStr: '3 / 2', expected: 'float', type: 'expression', evalResult: '1.5', explanation: 'Division (/) in Python always produces a float, even if it divides evenly.', visualClue: ['division expression'] }
];

export const TypeDetectiveLab: React.FC = () => {
  const [currentCaseIndex, setCurrentCaseIndex] = useState(0);
  const [caseState, setCaseState] = useState<'predicting' | 'running' | 'completed' | 'finished'>('predicting');
  const [prediction, setPrediction] = useState<string>('');
  const [log, setLog] = useState<{id: number, valStr: string, actual: string, correct: boolean}[]>([]);
  const [reflection, setReflection] = useState('');
  
  // Animation states
  const [animStep, setAnimStep] = useState(0);
  const [terminalOutput, setTerminalOutput] = useState<string[]>([]);
  const [showComparison, setShowComparison] = useState(false);

  const activeCase = cases[currentCaseIndex];

  const topRef = useRef<HTMLDivElement>(null);
  const terminalRef = useRef<HTMLDivElement>(null);
  const comparisonRef = useRef<HTMLDivElement>(null);
  const finishedRef = useRef<HTMLDivElement>(null);

  const safeScrollTo = (ref: React.RefObject<HTMLDivElement | null>, center: boolean = false) => {
    if (!ref.current) return;
    const container = ref.current.closest('[style*="overflow-y: auto"], [style*="overflowY: auto"], [style*="overflow-y"], [style*="overflowY"]') as HTMLElement;
    if (container) {
      const containerRect = container.getBoundingClientRect();
      const elRect = ref.current.getBoundingClientRect();
      let targetTop = elRect.top - containerRect.top + container.scrollTop;
      if (center) {
        targetTop -= (containerRect.height / 2) - (elRect.height / 2);
      } else {
        targetTop -= 40; // padding
      }
      container.scrollTo({ top: targetTop, behavior: 'smooth' });
    } else {
      // fallback
      ref.current.scrollIntoView({ behavior: 'smooth', block: center ? 'center' : 'start' });
    }
  };

  useEffect(() => {
    if (caseState === 'running' && terminalRef.current) {
      setTimeout(() => safeScrollTo(terminalRef, true), 100);
    } else if (caseState === 'finished' && finishedRef.current) {
      setTimeout(() => safeScrollTo(finishedRef, false), 100);
    }
  }, [caseState, currentCaseIndex]);

  useEffect(() => {
    if (showComparison && comparisonRef.current) {
      setTimeout(() => safeScrollTo(comparisonRef, true), 100);
    }
  }, [showComparison]);

  const handlePredict = (type: string) => {
    if (caseState !== 'predicting') return;
    setPrediction(type);
  };

  const handleRun = () => {
    if (!prediction) return;
    setCaseState('running');
    setTerminalOutput(['$ python case_files.py', '> inspecting value...']);
    setAnimStep(1); // 1 = type(value)
    
    if (activeCase.type === 'expression') {
      setTimeout(() => {
        setAnimStep(2); // evaluate expression
        setTerminalOutput(prev => [...prev, `> evaluating expression ${activeCase.valStr} -> ${activeCase.evalResult}`]);
        setTimeout(() => {
          setAnimStep(3); // type(evalResult)
          setTerminalOutput(prev => [...prev, '> calling type()']);
          setTimeout(() => {
            setAnimStep(4); // result
            setTerminalOutput(prev => [...prev, `<class '${activeCase.expected}'>`]);
            finishRun();
          }, 1500);
        }, 1500);
      }, 1500);
    } else {
      setTimeout(() => {
        setAnimStep(3); // calling type
        setTerminalOutput(prev => [...prev, '> calling type()']);
        setTimeout(() => {
          setAnimStep(4); // result
          setTerminalOutput(prev => [...prev, `<class '${activeCase.expected}'>`]);
          finishRun();
        }, 1500);
      }, 1500);
    }
  };

  const finishRun = () => {
    setTimeout(() => {
      setCaseState('completed');
      setLog(prev => [...prev, { id: activeCase.id, valStr: activeCase.valStr, actual: activeCase.expected, correct: prediction === activeCase.expected }]);
    }, 1000);
  };

  const nextCase = () => {
    if (topRef.current) {
      setTimeout(() => {
        safeScrollTo(topRef, false);
      }, 100);
    }
    
    if (currentCaseIndex === 2 && !showComparison) {
      setShowComparison(true);
      return;
    }
    if (showComparison) setShowComparison(false);
    
    if (currentCaseIndex < cases.length - 1) {
      setCurrentCaseIndex(prev => prev + 1);
      setCaseState('predicting');
      setPrediction('');
      setAnimStep(0);
      setTerminalOutput([]);
    } else {
      setCaseState('finished');
    }
  };

  const getTypeColor = (type: string) => {
    switch(type) {
      case 'int': return '#2dd4bf';
      case 'float': return '#60a5fa';
      case 'str': return '#facc15';
      case 'bool': return '#f472b6';
      default: return '#a1a1aa';
    }
  };

  return (
    <div ref={topRef} style={{ width: '100%', color: '#f8fafc', fontFamily: 'system-ui, -apple-system, sans-serif', margin: '0 0 60px 0', display: 'flex', flexDirection: 'column', alignItems: 'center' }}>
      
      {/* Header */}
      <div style={{ textAlign: 'center', marginBottom: '10px', fontFamily: '"Inter", sans-serif' }}>
        <div className="text-[#94a3b8] text-sm font-extrabold tracking-widest mb-4 uppercase">
          SECTION 04
        </div>
        <div style={{ display: 'flex', alignItems: 'center', justifyContent: 'center', gap: '12px', marginBottom: '16px' }}>
          <ShieldQuestion size={36} color="#f43f5e" />
          <h1 style={{ fontSize: '2.25rem', fontWeight: 900, letterSpacing: '-1.5px', marginTop: 0, marginBottom: 0, color: '#f8fafc' }}>
            Type Detective
          </h1>
        </div>
        <p style={{ fontSize: '1.1rem', color: '#a1a1aa', margin: 0 }}>
          Predict the type. Run the inspection. Find out what Python sees.
        </p>
      </div>

      {caseState !== 'finished' && (
        <div style={{ width: '100%', maxWidth: '900px', display: 'flex', flexDirection: 'column', gap: '24px' }}>
          
          {/* Progress Header */}
          <div style={{ display: 'flex', justifyContent: 'space-between', alignItems: 'center', background: 'rgba(244, 63, 94, 0.1)', padding: '12px 24px', borderRadius: '12px', border: '1px solid rgba(244, 63, 94, 0.2)' }}>
            <div style={{ fontWeight: 700, color: '#f43f5e', fontSize: '1.1rem', letterSpacing: '1px' }}>
              CASE {String(currentCaseIndex + 1).padStart(2, '0')} / {String(cases.length).padStart(2, '0')}
            </div>
            <div style={{ display: 'flex', gap: '8px', alignItems: 'center' }}>
              {cases.map((c, i) => (
                <div key={i} style={{ display: 'flex', alignItems: 'center' }}>
                  <div style={{ 
                    width: 12, height: 12, borderRadius: '50%', 
                    background: i < currentCaseIndex ? '#f43f5e' : i === currentCaseIndex ? '#fff' : '#3f3f46',
                    boxShadow: i === currentCaseIndex ? '0 0 10px #fff' : 'none'
                  }} />
                  {i < cases.length - 1 && <div style={{ width: 20, height: 2, background: i < currentCaseIndex ? '#f43f5e' : '#3f3f46' }} />}
                </div>
              ))}
            </div>
            <div style={{ color: '#a1a1aa', fontSize: '0.9rem', fontWeight: 600 }}>
              Solved: {log.length} / {cases.length}
            </div>
          </div>

          {!showComparison ? (
            <>
              {/* Workspace */}
              <div style={{ background: '#18181b', borderRadius: '12px', border: '1px solid #3f3f46', overflow: 'hidden', boxShadow: '0 10px 30px rgba(0,0,0,0.5)' }}>
                <div style={{ background: '#27272a', padding: '10px 16px', display: 'flex', justifyContent: 'space-between', alignItems: 'center', borderBottom: '1px solid #3f3f46' }}>
                  <div style={{ display: 'flex', gap: '6px' }}>
                    <div style={{ width: 12, height: 12, borderRadius: '50%', background: '#ef4444' }}></div>
                    <div style={{ width: 12, height: 12, borderRadius: '50%', background: '#f59e0b' }}></div>
                    <div style={{ width: 12, height: 12, borderRadius: '50%', background: '#10b981' }}></div>
                  </div>
                  <div style={{ color: '#a1a1aa', fontSize: '0.85rem', display: 'flex', alignItems: 'center', gap: '8px', fontFamily: '"JetBrains Mono", monospace' }}>
                    <Fingerprint size={14} color="#f43f5e" /> CASE_FILES.PY
                  </div>
                  <div style={{ color: '#52525b', fontSize: '0.8rem' }}>PYTHON 3.x</div>
                </div>
                
                <div style={{ padding: '20px', fontFamily: '"JetBrains Mono", monospace', fontSize: '1rem', lineHeight: 1.6, display: 'flex' }}>
                  <div style={{ display: 'flex', flexDirection: 'column', color: '#52525b', paddingRight: '16px', userSelect: 'none' }}>
                    {[1,2,3,4,5,6,7,8,9,10,11].map(n => <div key={n}>{String(n).padStart(2, '0')}</div>)}
                  </div>
                  <div style={{ color: '#e2e8f0' }}>
                    <div style={{ color: '#64748b', fontStyle: 'italic' }}># Type Detective Case #{String(currentCaseIndex + 1).padStart(2, '0')}</div>
                    <div style={{ color: '#3b82f6' }}>cases <span style={{ color: '#f8fafc' }}>= [</span></div>
                    {cases.map((c, i) => (
                      <div key={i} style={{ 
                        paddingLeft: '24px', 
                        color: i === currentCaseIndex ? '#fff' : '#64748b',
                        background: i === currentCaseIndex ? 'rgba(244, 63, 94, 0.15)' : 'transparent',
                        borderLeft: i === currentCaseIndex ? '3px solid #f43f5e' : '3px solid transparent',
                        transition: 'all 0.3s'
                      }}>
                        {c.valStr}{i < cases.length - 1 ? ',' : ''}
                      </div>
                    ))}
                    <div>]</div>
                  </div>
                </div>
              </div>

              {/* Scroll Hint */}
              <AnimatePresence>
                {caseState === 'predicting' && !prediction && (
                  <motion.div 
                    initial={{ opacity: 0, height: 0 }} 
                    animate={{ opacity: 1, height: 'auto' }} 
                    exit={{ opacity: 0, height: 0 }}
                    style={{ display: 'flex', flexDirection: 'column', alignItems: 'center', gap: '8px', overflow: 'hidden' }}
                  >
                    <motion.div
                      animate={{ y: [0, 8, 0] }}
                      transition={{ duration: 1.5, repeat: Infinity, ease: 'easeInOut' }}
                      style={{ display: 'flex', flexDirection: 'column', alignItems: 'center', gap: '4px' }}
                    >
                      <div style={{ color: '#a1a1aa', fontSize: '0.85rem', textTransform: 'uppercase', letterSpacing: '1px', fontWeight: 600 }}>
                        Read carefully, then scroll down to predict
                      </div>
                      <ChevronDown size={24} color="#f43f5e" />
                    </motion.div>
                  </motion.div>
                )}
              </AnimatePresence>

              {/* Main Investigation Area */}
              <div style={{ display: 'grid', gridTemplateColumns: '1fr', gap: '24px', '@media (min-width: 768px)': { gridTemplateColumns: '1fr 1fr' } } as any}>
                
                {/* Left: Strategy & Prediction */}
                <div style={{ display: 'flex', flexDirection: 'column', gap: '16px' }}>
                  <div style={{ background: 'rgba(59, 130, 246, 0.05)', border: '1px solid rgba(59, 130, 246, 0.2)', padding: '20px', borderRadius: '12px' }}>
                    <h3 style={{ margin: '0 0 12px 0', fontSize: '0.9rem', color: '#60a5fa', textTransform: 'uppercase', letterSpacing: '1px' }}>Before you run</h3>
                    <div style={{ color: '#e2e8f0', fontSize: '1.1rem', marginBottom: '12px' }}>Look for visual clues:</div>
                    <div style={{ display: 'flex', alignItems: 'center', gap: '12px', background: '#000', padding: '12px', borderRadius: '8px', border: '1px solid #333' }}>
                      <div style={{ fontFamily: '"JetBrains Mono", monospace', fontSize: '1.1rem', color: '#f8fafc' }}>{activeCase.valStr}</div>
                      <div style={{ color: '#60a5fa' }}>→</div>
                      <div style={{ color: '#94a3b8', display: 'flex', flexDirection: 'column', gap: '4px', fontSize: '0.9rem' }}>
                        {activeCase.visualClue.map((clue, i) => (
                          <span key={i}>• {clue}</span>
                        ))}
                      </div>
                    </div>
                  </div>

                  <div style={{ background: 'rgba(24, 24, 27, 0.8)', border: '1px solid #3f3f46', padding: '20px', borderRadius: '12px' }}>
                    <h3 style={{ margin: '0 0 16px 0', fontSize: '1rem', color: '#f8fafc', display: 'flex', alignItems: 'center', gap: '8px' }}>
                      <Activity size={18} color="#f43f5e" /> What type do you predict?
                    </h3>
                    <div style={{ display: 'grid', gridTemplateColumns: '1fr 1fr', gap: '12px' }}>
                      {['int', 'float', 'str', 'bool'].map(t => (
                        <button
                          key={t}
                          onClick={() => handlePredict(t)}
                          disabled={caseState !== 'predicting'}
                          style={{
                            background: prediction === t ? 'rgba(244, 63, 94, 0.15)' : '#000',
                            border: `1px solid ${prediction === t ? '#f43f5e' : '#333'}`,
                            color: prediction === t ? '#f43f5e' : '#a1a1aa',
                            padding: '12px', borderRadius: '8px',
                            fontSize: '1rem', fontWeight: 600, fontFamily: '"JetBrains Mono", monospace',
                            cursor: caseState === 'predicting' ? 'pointer' : 'default',
                            transition: 'all 0.2s',
                            boxShadow: prediction === t ? '0 0 15px rgba(244, 63, 94, 0.2)' : 'none'
                          }}
                        >
                          {t}
                        </button>
                      ))}
                    </div>

                    <button 
                      onClick={handleRun}
                      disabled={caseState !== 'predicting' || !prediction}
                      style={{
                        width: '100%', marginTop: '20px',
                        background: caseState !== 'predicting' ? '#3f3f46' : prediction ? '#10b981' : '#27272a',
                        color: caseState !== 'predicting' ? '#a1a1aa' : prediction ? '#000' : '#a1a1aa',
                        border: 'none', padding: '14px', borderRadius: '8px',
                        fontSize: '1rem', fontWeight: 700, cursor: caseState === 'predicting' ? 'pointer' : 'default',
                        display: 'flex', alignItems: 'center', justifyContent: 'center', gap: '8px',
                        transition: 'all 0.3s'
                      }}
                    >
                      {caseState === 'predicting' && !prediction && <Lock size={16} />}
                      {caseState === 'predicting' && prediction && <Play size={16} fill="currentColor" />}
                      {caseState === 'predicting' && !prediction ? 'Make your prediction first' : caseState === 'predicting' ? 'Run Investigation' : 'Running...'}
                    </button>
                  </div>
                </div>

                {/* Right: Execution & Terminal */}
                <div ref={terminalRef} style={{ display: 'flex', flexDirection: 'column', gap: '16px' }}>
                  <AnimatePresence>
                    {caseState !== 'predicting' && (
                      <motion.div initial={{ opacity: 0, y: 20 }} animate={{ opacity: 1, y: 0 }} style={{ background: '#000', borderRadius: '12px', border: '1px solid #333', overflow: 'hidden' }}>
                        <div style={{ background: '#111', padding: '8px 16px', display: 'flex', alignItems: 'center', borderBottom: '1px solid #222' }}>
                          <TerminalIcon size={14} color="#a1a1aa" style={{ marginRight: '8px' }} />
                          <span style={{ color: '#a1a1aa', fontSize: '0.8rem', fontFamily: '"JetBrains Mono", monospace' }}>Terminal</span>
                        </div>
                        
                        <div style={{ padding: '24px', display: 'flex', flexDirection: 'column', gap: '16px' }}>
                          
                          {/* Visual Pipeline */}
                          <div style={{ display: 'flex', flexDirection: 'column', alignItems: 'center', gap: '12px', marginBottom: '16px' }}>
                            <div style={{ fontFamily: '"JetBrains Mono", monospace', fontSize: '1.4rem', color: '#f8fafc', padding: '8px 24px', border: '1px solid #333', borderRadius: '8px' }}>
                              {activeCase.valStr}
                            </div>
                            
                            {animStep >= 1 && (
                              <motion.div initial={{ opacity: 0, height: 0 }} animate={{ opacity: 1, height: 'auto' }} style={{ display: 'flex', flexDirection: 'column', alignItems: 'center' }}>
                                <div style={{ width: '2px', height: '24px', background: '#3f3f46' }}></div>
                                <div style={{ color: '#a1a1aa', fontSize: '0.8rem', textTransform: 'uppercase', marginBottom: '8px' }}>
                                  {activeCase.type === 'expression' && animStep === 1 ? 'Python evaluates' : 'Python Inspects'}
                                </div>
                                
                                {activeCase.type === 'expression' && animStep >= 2 && (
                                  <div style={{ fontFamily: '"JetBrains Mono", monospace', fontSize: '1.4rem', color: '#2dd4bf', padding: '8px 24px', border: '1px dashed #2dd4bf', borderRadius: '8px' }}>
                                    {activeCase.evalResult}
                                  </div>
                                )}
                                
                                {activeCase.type === 'expression' && animStep >= 2 && animStep < 3 && (
                                  <div style={{ width: '2px', height: '24px', background: '#3f3f46', marginTop: '12px' }}></div>
                                )}
                                
                                {animStep >= 3 && (
                                  <>
                                    {activeCase.type === 'expression' && <div style={{ width: '2px', height: '24px', background: '#3f3f46', marginTop: '12px' }}></div>}
                                    <div style={{ background: 'rgba(59, 130, 246, 0.1)', color: '#60a5fa', border: '1px solid rgba(59, 130, 246, 0.3)', padding: '6px 16px', borderRadius: '16px', fontFamily: '"JetBrains Mono", monospace', fontSize: '1.1rem' }}>
                                      type({activeCase.type === 'expression' ? activeCase.evalResult : 'value'})
                                    </div>
                                  </>
                                )}
                                
                                {animStep >= 4 && (
                                  <>
                                    <div style={{ width: '2px', height: '24px', background: '#3f3f46', marginTop: '12px' }}></div>
                                    <div style={{ color: getTypeColor(activeCase.expected), fontFamily: '"JetBrains Mono", monospace', fontSize: '1.3rem', fontWeight: 700 }}>
                                      {activeCase.expected}
                                    </div>
                                  </>
                                )}
                              </motion.div>
                            )}
                          </div>

                          {/* Terminal Output */}
                          <div style={{ fontFamily: '"JetBrains Mono", monospace', fontSize: '0.9rem', color: '#e2e8f0', minHeight: '100px', display: 'flex', flexDirection: 'column', gap: '6px', background: '#111', padding: '16px', borderRadius: '8px' }}>
                            {terminalOutput.map((line, i) => (
                              <motion.div key={i} initial={{ opacity: 0 }} animate={{ opacity: 1 }}>
                                {line.startsWith('$') ? <span style={{ color: '#10b981' }}>{line}</span> :
                                 line.startsWith('>') ? <span style={{ color: '#64748b' }}>{line}</span> :
                                 <span style={{ color: getTypeColor(activeCase.expected) }}>{line}</span>}
                              </motion.div>
                            ))}
                            {caseState === 'running' && <motion.div animate={{ opacity: [0,1,0] }} transition={{ repeat: Infinity, duration: 0.8 }} style={{ width: 8, height: 16, background: '#e2e8f0' }} />}
                          </div>
                        </div>
                      </motion.div>
                    )}
                  </AnimatePresence>

                  {/* Prediction vs Result */}
                  <AnimatePresence>
                    {caseState === 'completed' && (
                      <motion.div initial={{ opacity: 0, scale: 0.95 }} animate={{ opacity: 1, scale: 1 }} style={{ background: 'rgba(24, 24, 27, 0.9)', border: '1px solid #3f3f46', borderRadius: '12px', padding: '24px' }}>
                        <div style={{ display: 'grid', gridTemplateColumns: '1fr 1fr', gap: '16px', marginBottom: '24px' }}>
                          <div style={{ textAlign: 'center' }}>
                            <div style={{ fontSize: '0.8rem', color: '#a1a1aa', textTransform: 'uppercase', letterSpacing: '1px', marginBottom: '8px' }}>Your Prediction</div>
                            <div style={{ fontFamily: '"JetBrains Mono", monospace', fontSize: '1.3rem', color: getTypeColor(prediction), fontWeight: 700 }}>{prediction}</div>
                          </div>
                          <div style={{ textAlign: 'center', borderLeft: '1px solid #3f3f46' }}>
                            <div style={{ fontSize: '0.8rem', color: '#a1a1aa', textTransform: 'uppercase', letterSpacing: '1px', marginBottom: '8px' }}>Python Found</div>
                            <div style={{ fontFamily: '"JetBrains Mono", monospace', fontSize: '1.3rem', color: getTypeColor(activeCase.expected), fontWeight: 700 }}>{activeCase.expected}</div>
                          </div>
                        </div>

                        <div style={{ display: 'flex', alignItems: 'flex-start', gap: '16px', background: prediction === activeCase.expected ? 'rgba(16, 185, 129, 0.1)' : 'rgba(239, 68, 68, 0.1)', padding: '16px', borderRadius: '8px', border: `1px solid ${prediction === activeCase.expected ? 'rgba(16, 185, 129, 0.3)' : 'rgba(239, 68, 68, 0.3)'}` }}>
                          {prediction === activeCase.expected ? <CheckCircle2 size={24} color="#10b981" /> : <XCircle size={24} color="#ef4444" />}
                          <div>
                            <div style={{ fontWeight: 700, color: prediction === activeCase.expected ? '#10b981' : '#ef4444', marginBottom: '4px' }}>
                              {prediction === activeCase.expected ? 'MATCH' : 'MISMATCH'}
                            </div>
                            <div style={{ color: '#e2e8f0', fontSize: '0.95rem', lineHeight: 1.5 }}>
                              {activeCase.explanation}
                            </div>
                          </div>
                        </div>

                        <button 
                          onClick={nextCase}
                          style={{ width: '100%', marginTop: '24px', background: '#f8fafc', color: '#000', border: 'none', padding: '14px', borderRadius: '8px', fontSize: '1rem', fontWeight: 700, cursor: 'pointer', display: 'flex', alignItems: 'center', justifyContent: 'center', gap: '8px' }}
                        >
                          {currentCaseIndex === cases.length - 1 ? 'Complete Investigation' : 'Next Case'} <ChevronRight size={18} />
                        </button>
                      </motion.div>
                    )}
                  </AnimatePresence>
                </div>
              </div>
            </>
          ) : (
            /* Special Comparison Laboratory after case 3 */
            <motion.div ref={comparisonRef} initial={{ opacity: 0 }} animate={{ opacity: 1 }} style={{ background: 'linear-gradient(to bottom right, #18181b, #09090b)', border: '1px solid #3f3f46', borderRadius: '16px', padding: '40px', boxShadow: '0 20px 40px rgba(0,0,0,0.6)' }}>
              <div style={{ textAlign: 'center', marginBottom: '24px' }}>
                <h2 style={{ fontSize: '1.8rem', color: '#f8fafc', margin: '0 0 12px 0' }}>Three Values That Look Similar</h2>
                <p style={{ color: '#a1a1aa', fontSize: '1.1rem', margin: 0 }}>Notice how a tiny visual difference changes everything in Python.</p>
              </div>

              <div style={{ display: 'grid', gridTemplateColumns: '1fr 1fr 1fr', gap: '24px', marginBottom: '48px' }}>
                <div style={{ background: 'rgba(45, 212, 191, 0.05)', border: '1px solid rgba(45, 212, 191, 0.3)', borderRadius: '12px', padding: '24px', textAlign: 'center' }}>
                  <div style={{ fontFamily: '"JetBrains Mono", monospace', fontSize: '2.5rem', color: '#f8fafc', marginBottom: '8px' }}>17</div>
                  <div style={{ color: '#2dd4bf', fontFamily: '"JetBrains Mono", monospace', fontWeight: 700, fontSize: '1.1rem', marginBottom: '24px' }}>int</div>
                  <div style={{ color: '#a1a1aa', fontSize: '0.8rem', textTransform: 'uppercase', letterSpacing: '1px' }}>What you see</div>
                  <div style={{ margin: '8px 0', color: '#3f3f46' }}>↓</div>
                  <div style={{ color: '#2dd4bf', fontWeight: 600 }}>Whole Number</div>
                </div>

                <div style={{ background: 'rgba(96, 165, 250, 0.05)', border: '1px solid rgba(96, 165, 250, 0.3)', borderRadius: '12px', padding: '24px', textAlign: 'center' }}>
                  <div style={{ fontFamily: '"JetBrains Mono", monospace', fontSize: '2.5rem', color: '#f8fafc', marginBottom: '8px' }}>17.0</div>
                  <div style={{ color: '#60a5fa', fontFamily: '"JetBrains Mono", monospace', fontWeight: 700, fontSize: '1.1rem', marginBottom: '24px' }}>float</div>
                  <div style={{ color: '#a1a1aa', fontSize: '0.8rem', textTransform: 'uppercase', letterSpacing: '1px' }}>What you see</div>
                  <div style={{ margin: '8px 0', color: '#3f3f46' }}>↓</div>
                  <div style={{ color: '#60a5fa', fontWeight: 600 }}>Decimal Number</div>
                </div>

                <div style={{ background: 'rgba(250, 204, 21, 0.05)', border: '1px solid rgba(250, 204, 21, 0.3)', borderRadius: '12px', padding: '24px', textAlign: 'center' }}>
                  <div style={{ fontFamily: '"JetBrains Mono", monospace', fontSize: '2.5rem', color: '#f8fafc', marginBottom: '8px' }}>"17"</div>
                  <div style={{ color: '#facc15', fontFamily: '"JetBrains Mono", monospace', fontWeight: 700, fontSize: '1.1rem', marginBottom: '24px' }}>str</div>
                  <div style={{ color: '#a1a1aa', fontSize: '0.8rem', textTransform: 'uppercase', letterSpacing: '1px' }}>What you see</div>
                  <div style={{ margin: '8px 0', color: '#3f3f46' }}>↓</div>
                  <div style={{ color: '#facc15', fontWeight: 600 }}>Text</div>
                </div>
              </div>

              <div style={{ textAlign: 'center' }}>
                <button 
                  onClick={nextCase}
                  style={{ background: '#f43f5e', color: '#fff', border: 'none', padding: '14px 32px', borderRadius: '8px', fontSize: '1.1rem', fontWeight: 700, cursor: 'pointer', display: 'inline-flex', alignItems: 'center', gap: '8px' }}
                >
                  Continue Investigation <ChevronRight size={18} />
                </button>
              </div>
            </motion.div>
          )}

          {/* Investigation Log */}
          {log.length > 0 && !showComparison && (
            <div style={{ marginTop: '24px', background: '#18181b', borderRadius: '12px', border: '1px solid #27272a', padding: '20px' }}>
              <h3 style={{ margin: '0 0 16px 0', fontSize: '0.9rem', color: '#a1a1aa', textTransform: 'uppercase', letterSpacing: '1px', display: 'flex', alignItems: 'center', gap: '8px' }}>
                <CheckSquare size={16} /> Investigation Log
              </h3>
              <div style={{ display: 'flex', flexWrap: 'wrap', gap: '12px' }}>
                {log.map((entry, i) => (
                  <div key={i} style={{ display: 'flex', alignItems: 'center', gap: '12px', background: '#000', padding: '8px 16px', borderRadius: '8px', border: '1px solid #333' }}>
                    <div style={{ color: '#64748b', fontSize: '0.8rem' }}>CASE {String(entry.id).padStart(2, '0')}</div>
                    <div style={{ fontFamily: '"JetBrains Mono", monospace', color: '#e2e8f0' }}>{entry.valStr}</div>
                    <div style={{ color: '#3f3f46' }}>→</div>
                    <div style={{ fontFamily: '"JetBrains Mono", monospace', color: getTypeColor(entry.actual), fontWeight: 600 }}>{entry.actual}</div>
                  </div>
                ))}
              </div>
            </div>
          )}

        </div>
      )}

      {/* Finished State */}
      {caseState === 'finished' && (
        <motion.div ref={finishedRef} initial={{ opacity: 0, y: 20 }} animate={{ opacity: 1, y: 0 }} style={{ width: '100%', maxWidth: '900px', display: 'flex', flexDirection: 'column', gap: '40px' }}>
          
          <div style={{ textAlign: 'center' }}>
            <div style={{ display: 'inline-flex', alignItems: 'center', justifyContent: 'center', width: 64, height: 64, borderRadius: '50%', background: 'rgba(16, 185, 129, 0.1)', color: '#10b981', marginBottom: '16px' }}>
              <CheckCircle2 size={32} />
            </div>
            <h2 style={{ fontSize: '2.5rem', color: '#f8fafc', margin: '0 0 12px 0' }}>Case Closed</h2>
            <p style={{ fontSize: '1.1rem', color: '#a1a1aa', margin: 0 }}>You successfully investigated all 6 Python values.</p>
          </div>

          <div style={{ background: '#18181b', borderRadius: '16px', border: '1px solid #27272a', padding: '32px' }}>
            <h3 style={{ margin: '0 0 32px 0', fontSize: '1.1rem', color: '#a1a1aa', textTransform: 'uppercase', letterSpacing: '1px', textAlign: 'center' }}>Final Mental Model</h3>
            
            <div style={{ display: 'flex', flexDirection: 'column', alignItems: 'center', gap: '16px' }}>
              <div style={{ width: '200px', background: '#09090b', border: '1px solid #333', borderRadius: '8px', padding: '16px', textAlign: 'center' }}>
                <div style={{ color: '#64748b', fontSize: '0.8rem', textTransform: 'uppercase', marginBottom: '8px' }}>VALUE</div>
                <div style={{ color: '#f8fafc', fontSize: '1.5rem', fontFamily: '"JetBrains Mono", monospace' }}>17</div>
              </div>
              
              <div style={{ color: '#3f3f46' }}>↓</div>
              
              <div style={{ width: '200px', background: 'rgba(59, 130, 246, 0.1)', border: '1px solid rgba(59, 130, 246, 0.3)', borderRadius: '8px', padding: '16px', textAlign: 'center' }}>
                <div style={{ color: '#60a5fa', fontSize: '0.8rem', textTransform: 'uppercase', marginBottom: '8px' }}>INSPECT</div>
                <div style={{ color: '#60a5fa', fontSize: '1.1rem', fontFamily: '"JetBrains Mono", monospace' }}>type(value)</div>
              </div>
              
              <div style={{ color: '#3f3f46' }}>↓</div>
              
              <div style={{ width: '200px', background: 'rgba(45, 212, 191, 0.1)', border: '1px solid rgba(45, 212, 191, 0.3)', borderRadius: '8px', padding: '16px', textAlign: 'center' }}>
                <div style={{ color: '#2dd4bf', fontSize: '0.8rem', textTransform: 'uppercase', marginBottom: '8px' }}>PYTHON RESULT</div>
                <div style={{ color: '#2dd4bf', fontSize: '1.5rem', fontFamily: '"JetBrains Mono", monospace', fontWeight: 700 }}>int</div>
              </div>
              
              <div style={{ color: '#3f3f46' }}>↓</div>
              
              <div style={{ width: '200px', background: '#09090b', border: '1px dashed #333', borderRadius: '8px', padding: '16px', textAlign: 'center' }}>
                <div style={{ color: '#a1a1aa', fontSize: '0.8rem', textTransform: 'uppercase', marginBottom: '8px' }}>BEHAVIOR</div>
                <div style={{ color: '#f8fafc', fontSize: '1rem' }}>Whole number</div>
              </div>
            </div>
          </div>

          {/* Final Reflection */}
          <div style={{ background: 'rgba(168, 85, 247, 0.05)', borderRadius: '16px', border: '1px solid rgba(168, 85, 247, 0.2)', padding: '32px' }}>
            <h3 style={{ margin: '0 0 16px 0', fontSize: '1.1rem', color: '#c084fc', display: 'flex', alignItems: 'center', gap: '8px' }}>
              Final Investigation Question
            </h3>
            <p style={{ color: '#e2e8f0', fontSize: '1.1rem', lineHeight: 1.6, marginBottom: '24px' }}>
              Why are <code style={{ color: '#2dd4bf', background: '#000', padding: '2px 6px', borderRadius: '4px' }}>17</code>, <code style={{ color: '#60a5fa', background: '#000', padding: '2px 6px', borderRadius: '4px' }}>17.0</code>, and <code style={{ color: '#facc15', background: '#000', padding: '2px 6px', borderRadius: '4px' }}>"17"</code> different in Python even though they appear related to the same number?
            </p>
            <textarea
              value={reflection}
              onChange={(e) => setReflection(e.target.value)}
              placeholder="Type your explanation here in your own words..."
              style={{
                width: '100%', height: '120px', background: '#000', border: '1px solid #3f3f46',
                borderRadius: '8px', padding: '16px', color: '#f8fafc', fontSize: '1rem',
                lineHeight: 1.5, resize: 'vertical', outline: 'none', fontFamily: 'system-ui, -apple-system, sans-serif'
              }}
            />
          </div>

        </motion.div>
      )}

    </div>
  );
};
