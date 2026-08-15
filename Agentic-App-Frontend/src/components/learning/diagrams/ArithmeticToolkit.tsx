import React, { useState, useEffect } from 'react';
import { motion, AnimatePresence } from 'framer-motion';
import { Play, Eye, Calculator, ChevronRight } from 'lucide-react';

type Operator = '+' | '-' | '*' | '**' | '/' | '//' | '%';
type Phase = 'PREDICT' | 'RUNNING' | 'DONE';

export const ArithmeticToolkit: React.FC = () => {
  return (
    <div style={{
      width: '100%', fontFamily: 'Inter, system-ui, sans-serif',
      display: 'flex', flexDirection: 'column', gap: '64px', margin: '40px 0',
      color: '#e2e8f0'
    }}>
      <ToolkitHeader />
      <InteractiveLaboratory />
    </div>
  );
};

// ==========================================
// HEADER
// ==========================================
const ToolkitHeader = () => (
  <div style={{ textAlign: 'center', marginBottom: '10px', fontFamily: '"Inter", sans-serif' }}>
    <div className="text-[#94a3b8] text-sm font-extrabold tracking-widest mb-4 uppercase">
          SECTION 02
        </div>
    <h1 style={{ fontSize: '2.25rem', fontWeight: 900, letterSpacing: '-1.5px', marginTop: 0, marginBottom: '16px', color: '#f8fafc' }}>
      Python Arithmetic Laboratory
    </h1>
    <p style={{ fontSize: '1.1rem', color: '#94a3b8', margin: 0, fontWeight: 500 }}>
      See exactly how Python thinks when calculating expressions.
    </p>
  </div>
);

// ==========================================
// MAIN LABORATORY
// ==========================================
const InteractiveLaboratory = () => {
  const [mode, setMode] = useState<Operator>('+');
  const [phase, setPhase] = useState<Phase>('PREDICT');
  const [prediction, setPrediction] = useState<string | null>(null);
  const [termOutput, setTermOutput] = useState<string[]>([]);

  // Default values per operator for best visual experience
  const params: Record<Operator, { a: number, b: number }> = {
    '+': { a: 5, b: 3 },
    '-': { a: 8, b: 3 },
    '*': { a: 4, b: 3 },
    '**': { a: 2, b: 3 },
    '/': { a: 7, b: 2 },
    '//': { a: 7, b: 2 },
    '%': { a: 7, b: 2 }
  };

  const { a, b } = params[mode];
  
  // Computations
  let exactResult = 0;
  if (mode === '+') exactResult = a + b;
  if (mode === '-') exactResult = a - b;
  if (mode === '*') exactResult = a * b;
  if (mode === '**') exactResult = Math.pow(a, b);
  if (mode === '/') exactResult = a / b;
  if (mode === '//') exactResult = Math.floor(a / b);
  if (mode === '%') exactResult = a % b;

  const handleModeChange = (m: Operator) => {
    setMode(m);
    setPhase('PREDICT');
    setPrediction(null);
    setTermOutput([]);
  };

  const generateOptions = () => {
    const resStr = exactResult.toString();
    const wrong1 = (exactResult + 1).toString();
    const wrong2 = (exactResult - 1).toString();
    const wrong3 = mode === '**' ? (a * b).toString() : (mode === '/' ? Math.floor(a/b).toString() : (exactResult + 2).toString());
    const arr = Array.from(new Set([resStr, wrong1, wrong2, wrong3]));
    while (arr.length < 4) arr.push((Math.random() * 10).toFixed(0));
    return arr.sort(() => Math.random() - 0.5).slice(0, 4);
  };

  const [options, setOptions] = useState(generateOptions());
  const [errorOpt, setErrorOpt] = useState<string | null>(null);
  
  useEffect(() => {
    setOptions(generateOptions());
    setErrorOpt(null);
  }, [mode]);

  const runSimulation = () => {
    if (!prediction) return;
    setPhase('RUNNING');
    setTermOutput([`>>> ${a} ${mode} ${b}`, 'Python evaluating...']);
    
    let step = 0;
    const interval = setInterval(() => {
      step++;
      
      if (mode === '+') {
        if (step === 1) setTermOutput(prev => [...prev, `Combining ${a} and ${b}...`]);
        if (step === 2) { setTermOutput(prev => [...prev, `Output: ${exactResult}`]); setPhase('DONE'); clearInterval(interval); }
      } else if (mode === '-') {
        if (step === 1) setTermOutput(prev => [...prev, `Removing ${b} from ${a}...`]);
        if (step === 2) { setTermOutput(prev => [...prev, `Output: ${exactResult}`]); setPhase('DONE'); clearInterval(interval); }
      } else if (mode === '*') {
        if (step === 1) setTermOutput(prev => [...prev, `Creating ${b} copies of ${a}...`]);
        if (step === 2) { setTermOutput(prev => [...prev, `Output: ${exactResult}`]); setPhase('DONE'); clearInterval(interval); }
      } else if (mode === '**') {
        if (step === 1) setTermOutput(prev => [...prev, `Multiplying ${a} by itself ${b} times...`]);
        if (step === 2) { setTermOutput(prev => [...prev, `Output: ${exactResult}`]); setPhase('DONE'); clearInterval(interval); }
      } else if (mode === '/' || mode === '//' || mode === '%') {
        if (step === 1) setTermOutput(prev => [...prev, `Dividing ${a} by ${b}...`]);
        if (step === 2) { setTermOutput(prev => [...prev, `Output: ${exactResult}`]); setPhase('DONE'); clearInterval(interval); }
      }
    }, 1000);
  };

  const opColors: Record<Operator, string> = {
    '+': '#3b82f6', '-': '#f43f5e', '*': '#8b5cf6', '**': '#06b6d4',
    '/': '#10b981', '//': '#f59e0b', '%': '#ec4899'
  };
  const activeColor = opColors[mode];

  return (
    <div style={{ display: 'flex', flexDirection: 'column', gap: '24px' }}>
      
      {/* Horizontal Tabs */}
      <div style={{ display: 'flex', flexWrap: 'wrap', justifyContent: 'center', gap: '12px' }}>
        {(Object.keys(opColors) as Operator[]).map(op => (
          <button 
            key={op} 
            onClick={() => handleModeChange(op)} 
            style={{
              background: mode === op ? `${opColors[op]}15` : '#111827',
              border: `1px solid ${mode === op ? opColors[op] : '#334155'}`,
              color: mode === op ? opColors[op] : '#94a3b8',
              padding: '12px 24px', borderRadius: '12px', fontSize: '1.1rem', fontWeight: 800,
              fontFamily: 'monospace', cursor: 'pointer', transition: 'all 0.2s',
              boxShadow: mode === op ? `0 4px 20px ${opColors[op]}20` : 'none'
            }}
          >
            {op}
          </button>
        ))}
      </div>

      <div style={{
        background: '#0a0f1c', border: '1px solid #1e293b', borderRadius: '24px', overflow: 'hidden',
        boxShadow: '0 25px 50px -12px rgba(0,0,0,0.5)'
      }}>
        {/* Header */}
        <div style={{ background: '#111827', padding: '16px 24px', borderBottom: '1px solid #1e293b', display: 'flex', justifyContent: 'space-between', alignItems: 'center' }}>
          <div style={{ display: 'flex', alignItems: 'center', gap: '12px', color: '#f8fafc', fontWeight: 700, fontSize: '1.1rem' }}>
            <Calculator size={20} color={activeColor} /> {getOpTitle(mode)}
          </div>
          <div style={{ fontSize: '1.4rem', fontFamily: 'monospace', fontWeight: 800, color: activeColor }}>
            {a} {mode} {b}
          </div>
        </div>

        <div style={{ display: 'flex', minHeight: '480px', flexWrap: 'wrap' }}>
          
          {/* Visual Canvas */}
          <div style={{ flex: '1 1 500px', padding: '40px', display: 'flex', flexDirection: 'column', gap: '40px', background: '#0b0f19', position: 'relative', overflow: 'hidden' }}>
            <VisualEngine mode={mode} a={a} b={b} phase={phase} color={activeColor} exactResult={exactResult} />
          </div>

          {/* Sidebar Area (Predict & Terminal) */}
          <div style={{ flex: '1 1 300px', background: '#111827', borderLeft: '1px solid #1e293b', display: 'flex', flexDirection: 'column' }}>
            
            <div style={{ padding: '32px 24px', borderBottom: '1px solid #1e293b', flex: 1 }}>
              <div style={{ fontSize: '0.85rem', fontWeight: 800, color: activeColor, marginBottom: '16px', display: 'flex', alignItems: 'center', gap: '8px', letterSpacing: '1px' }}>
                <Eye size={16} /> PREDICT BEFORE YOU RUN
              </div>
              <p style={{ color: '#e2e8f0', fontSize: '1.05rem', marginBottom: '24px' }}>
                What will Python return for <code style={{ color: activeColor, fontSize: '1.1rem' }}>{a} {mode} {b}</code>?
              </p>
              
              <div style={{ display: 'grid', gridTemplateColumns: '1fr 1fr', gap: '12px' }}>
                {options.map((opt, i) => {
                  const isCorrectOpt = opt === exactResult.toString();
                  const isSelected = prediction === opt;
                  const isDone = phase === 'DONE';

                  let border = '1px solid #334155';
                  let bg = '#1e293b';
                  let color = '#fff';

                  if (isDone) {
                    if (isCorrectOpt) {
                      border = '2px solid #10b981';
                      bg = 'rgba(16, 185, 129, 0.2)';
                      color = '#10b981';
                    } else if (isSelected) {
                      border = '2px solid #ef4444';
                      bg = 'rgba(239, 68, 68, 0.2)';
                      color = '#ef4444';
                    }
                  } else {
                    if (isSelected) {
                      border = `2px solid ${activeColor}`;
                      bg = `${activeColor}20`;
                    }
                  }

                  let opacity = 1;
                  if (phase !== 'PREDICT' && !isSelected && !(isDone && isCorrectOpt)) opacity = 0.4;

                  return (
                    <motion.button 
                      key={i} disabled={phase !== 'PREDICT'} 
                      onClick={() => setPrediction(opt)}
                      style={{
                        padding: '16px', borderRadius: '12px', 
                        border, background: bg, color, fontSize: '1.1rem', fontFamily: 'monospace', fontWeight: 700, cursor: phase === 'PREDICT' ? 'pointer' : 'default',
                        opacity, transition: 'all 0.2s'
                      }}
                    >
                      {opt}
                    </motion.button>
                  );
                })}
              </div>

              {prediction && phase === 'PREDICT' && (
                <motion.button
                  initial={{ opacity: 0, y: 10 }} animate={{ opacity: 1, y: 0 }} onClick={runSimulation}
                  style={{
                    width: '100%', marginTop: '32px', padding: '16px', borderRadius: '12px',
                    background: activeColor, color: '#fff', fontSize: '1.1rem', fontWeight: 800, border: 'none',
                    cursor: 'pointer', display: 'flex', justifyContent: 'center', alignItems: 'center', gap: '10px',
                    boxShadow: `0 10px 25px ${activeColor}50`
                  }}
                >
                  <Play size={20} fill="#fff" /> RUN PYTHON
                </motion.button>
              )}
            </div>

            {/* Terminal */}
            <div style={{ height: '220px', background: '#000', padding: '20px', fontFamily: '"JetBrains Mono", monospace', fontSize: '0.9rem', color: '#38bdf8', overflowY: 'auto' }}>
              <div style={{ color: '#64748b', marginBottom: '12px', fontSize: '0.8rem', textTransform: 'uppercase', letterSpacing: '1px' }}># Python Interactive Terminal</div>
              {termOutput.map((line, i) => (
                <div key={i} style={{ marginBottom: '6px' }}>
                  {line.startsWith('>>>') ? <span style={{ color: '#fff', fontWeight: 700 }}>{line}</span> : line}
                </div>
              ))}
              {phase === 'RUNNING' && <motion.span animate={{ opacity: [1, 0] }} transition={{ repeat: Infinity, duration: 0.8 }} style={{ display: 'inline-block', width: '8px', height: '16px', background: '#38bdf8', verticalAlign: 'middle' }} />}
            </div>

          </div>
        </div>
      </div>
    </div>
  );
};

// ==========================================
// VISUAL ENGINE
// ==========================================
const VisualEngine = ({ mode, a, b, phase, color, exactResult }: any) => {
  const isPredict = phase === 'PREDICT';
  
  // Addition Visualization
  if (mode === '+') {
    return (
      <div style={{ display: 'flex', flexDirection: 'column', alignItems: 'center', gap: '40px', justifyContent: 'center', height: '100%' }}>
        <div style={{ display: 'flex', alignItems: 'center', gap: '32px' }}>
          <div style={{ display: 'flex', flexWrap: 'wrap', gap: '8px', width: '120px', padding: '16px', background: 'rgba(59, 130, 246, 0.1)', border: '2px dashed #3b82f6', borderRadius: '16px' }}>
            {Array.from({length: a}).map((_,i) => <motion.div layout key={`a-${i}`} style={{ width: '20px', height: '20px', borderRadius: '50%', background: '#3b82f6' }} />)}
          </div>
          <div style={{ fontSize: '2rem', color: '#94a3b8' }}>+</div>
          <div style={{ display: 'flex', flexWrap: 'wrap', gap: '8px', width: '80px', padding: '16px', background: 'rgba(59, 130, 246, 0.1)', border: '2px dashed #3b82f6', borderRadius: '16px' }}>
            {Array.from({length: b}).map((_,i) => <motion.div layout key={`b-${i}`} style={{ width: '20px', height: '20px', borderRadius: '50%', background: '#60a5fa' }} />)}
          </div>
        </div>

        {phase === 'DONE' && (
           <motion.div initial={{ opacity: 0, scale: 0.8 }} animate={{ opacity: 1, scale: 1 }} style={{ display: 'flex', flexDirection: 'column', alignItems: 'center', gap: '16px', padding: '24px', background: '#1e293b', borderRadius: '16px', border: `1px solid ${color}` }}>
             <div style={{ display: 'flex', flexWrap: 'wrap', gap: '8px', width: '160px', justifyContent: 'center' }}>
               {Array.from({length: a}).map((_,i) => <motion.div key={`ra-${i}`} initial={{ scale: 0 }} animate={{ scale: 1 }} style={{ width: '20px', height: '20px', borderRadius: '50%', background: '#3b82f6' }} />)}
               {Array.from({length: b}).map((_,i) => <motion.div key={`rb-${i}`} initial={{ scale: 0 }} animate={{ scale: 1 }} style={{ width: '20px', height: '20px', borderRadius: '50%', background: '#60a5fa' }} />)}
             </div>
             <div style={{ fontSize: '2rem', fontFamily: 'monospace', color: '#fff', fontWeight: 800 }}>= {exactResult}</div>
           </motion.div>
        )}
      </div>
    );
  }

  // Subtraction Visualization
  if (mode === '-') {
    return (
      <div style={{ display: 'flex', flexDirection: 'column', alignItems: 'center', gap: '40px', justifyContent: 'center', height: '100%' }}>
        <div style={{ display: 'flex', flexWrap: 'wrap', gap: '12px', padding: '24px', background: 'rgba(244, 63, 94, 0.1)', border: '2px dashed #f43f5e', borderRadius: '16px', maxWidth: '300px', justifyContent: 'center' }}>
          {Array.from({length: a}).map((_,i) => (
             <motion.div 
               key={`s-${i}`} 
               animate={{ opacity: (phase === 'DONE' && i >= a - b) ? 0.2 : 1, scale: (phase === 'DONE' && i >= a - b) ? 0.5 : 1 }}
               style={{ width: '24px', height: '24px', borderRadius: '50%', background: (phase === 'DONE' && i >= a - b) ? '#52525b' : '#f43f5e', position: 'relative' }}
             >
                {(phase === 'DONE' && i >= a - b) && <motion.div initial={{ opacity: 0 }} animate={{ opacity: 1 }} style={{ position: 'absolute', top: '50%', left: '50%', transform: 'translate(-50%, -50%)', color: '#f43f5e', fontWeight: 'bold' }}>X</motion.div>}
             </motion.div>
          ))}
        </div>
        {phase === 'DONE' && (
          <motion.div initial={{ opacity: 0, y: 10 }} animate={{ opacity: 1, y: 0 }} style={{ fontSize: '2rem', fontFamily: 'monospace', color: '#fff', fontWeight: 800, padding: '16px 32px', background: '#1e293b', borderRadius: '12px', border: `1px solid ${color}` }}>
            {exactResult} Remaining
          </motion.div>
        )}
      </div>
    );
  }

  // Multiplication Visualization
  if (mode === '*') {
    return (
      <div style={{ display: 'flex', flexDirection: 'column', alignItems: 'center', gap: '40px', justifyContent: 'center', height: '100%' }}>
        <div style={{ display: 'flex', flexDirection: 'column', gap: '16px' }}>
          {Array.from({ length: phase === 'DONE' ? b : 1 }).map((_, rIdx) => (
            <motion.div 
              key={`row-${rIdx}`} initial={{ opacity: 0, x: -20 }} animate={{ opacity: 1, x: 0 }} transition={{ delay: rIdx * 0.2 }}
              style={{ display: 'flex', gap: '12px', padding: '16px', background: 'rgba(139, 92, 246, 0.1)', border: '1px solid rgba(139, 92, 246, 0.3)', borderRadius: '12px' }}
            >
               {Array.from({ length: a }).map((_, cIdx) => (
                 <div key={`col-${cIdx}`} style={{ width: '24px', height: '24px', borderRadius: '6px', background: '#8b5cf6' }} />
               ))}
            </motion.div>
          ))}
        </div>
        {phase === 'DONE' && (
          <motion.div initial={{ opacity: 0 }} animate={{ opacity: 1 }} transition={{ delay: b * 0.2 }} style={{ fontSize: '1.5rem', color: '#cbd5e1', fontWeight: 700 }}>
             {b} groups of {a} = <span style={{ color, fontSize: '2.5rem', fontFamily: 'monospace' }}>{exactResult}</span>
          </motion.div>
        )}
      </div>
    );
  }

  // Exponentiation Visualization (Tree branching)
  if (mode === '**') {
    return (
      <div style={{ display: 'flex', flexDirection: 'column', alignItems: 'center', gap: '20px', justifyContent: 'center', height: '100%' }}>
        {phase === 'DONE' ? (
           <div style={{ display: 'flex', flexDirection: 'column', alignItems: 'center', gap: '24px' }}>
             {Array.from({ length: b }).map((_, stepIdx) => (
               <motion.div key={`exp-${stepIdx}`} initial={{ opacity: 0, scale: 0.8 }} animate={{ opacity: 1, scale: 1 }} transition={{ delay: stepIdx * 0.4 }} style={{ display: 'flex', flexDirection: 'column', alignItems: 'center', gap: '8px' }}>
                 <div style={{ color: '#94a3b8', fontSize: '0.9rem', textTransform: 'uppercase', letterSpacing: '1px' }}>Power {stepIdx + 1}</div>
                 <div style={{ display: 'flex', gap: '8px', flexWrap: 'wrap', maxWidth: '400px', justifyContent: 'center' }}>
                    {Array.from({ length: Math.pow(a, stepIdx + 1) }).map((_, i) => (
                      <div key={i} style={{ width: '16px', height: '16px', borderRadius: '4px', background: '#06b6d4', boxShadow: '0 0 10px rgba(6, 182, 212, 0.5)' }} />
                    ))}
                 </div>
               </motion.div>
             ))}
             <motion.div initial={{ opacity: 0 }} animate={{ opacity: 1 }} transition={{ delay: b * 0.4 }} style={{ marginTop: '24px', fontSize: '3rem', fontFamily: 'monospace', color: '#fff', fontWeight: 800 }}>
               {exactResult}
             </motion.div>
           </div>
        ) : (
          <div style={{ display: 'flex', alignItems: 'center', gap: '16px', fontSize: '2rem', color: '#06b6d4' }}>
            Base <b style={{ color: '#fff' }}>{a}</b> multiplying itself <b style={{ color: '#fff' }}>{b}</b> times.
          </div>
        )}
      </div>
    );
  }

  // Division variants
  if (mode === '/' || mode === '//' || mode === '%') {
    return (
      <div style={{ display: 'flex', flexDirection: 'column', alignItems: 'center', gap: '40px', justifyContent: 'center', height: '100%' }}>
         <div style={{ display: 'flex', flexWrap: 'wrap', gap: '12px', justifyContent: 'center', maxWidth: '300px' }}>
            {Array.from({ length: a }).map((_, i) => (
              <motion.div key={`div-${i}`} layout style={{ width: '24px', height: '24px', borderRadius: '50%', background: '#334155' }} />
            ))}
         </div>
         {phase === 'DONE' && (
           <motion.div initial={{ opacity: 0, y: 20 }} animate={{ opacity: 1, y: 0 }} style={{ padding: '24px', background: '#1e293b', border: `2px solid ${color}`, borderRadius: '16px', textAlign: 'center' }}>
             <div style={{ color: '#cbd5e1', fontSize: '1.1rem', marginBottom: '16px' }}>{getOpTitle(mode)} Result</div>
             <div style={{ fontSize: '3.5rem', fontFamily: 'monospace', color: color, fontWeight: 800 }}>
               {exactResult}
             </div>
             <div style={{ color: '#94a3b8', fontSize: '0.9rem', marginTop: '16px' }}>
               For deeper physical grouping logic, explore the Division Lab in Section 3.
             </div>
           </motion.div>
         )}
      </div>
    );
  }

  return null;
};

const getOpTitle = (op: Operator) => {
  if (op === '+') return 'ADDITION';
  if (op === '-') return 'SUBTRACTION';
  if (op === '*') return 'MULTIPLICATION';
  if (op === '**') return 'EXPONENTIATION';
  if (op === '/') return 'EXACT DIVISION';
  if (op === '//') return 'FLOOR DIVISION';
  if (op === '%') return 'MODULO REMAINDER';
  return '';
};
