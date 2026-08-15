import React, { useState, useEffect } from 'react';
import { motion, AnimatePresence } from 'framer-motion';
import { 
  CheckCircle2, AlertTriangle, ArrowRight, ArrowDown, XCircle, 
  Terminal, Activity, Lock, Target, Play, ShieldAlert, Cpu
} from 'lucide-react';

const COLORS = {
  blue: '#3b82f6', // values
  cyan: '#06b6d4', // types
  green: '#10b981', // verified
  amber: '#f59e0b', // thinking / prediction
  red: '#f43f5e', // gap / error
  purple: '#a855f7', // operations
  bg: '#09090b',
  panel: '#18181b',
  text: '#f8fafc',
  subtext: '#94a3b8',
  border: '#27272a',
};

const SectionTitle = ({ children, badge }: { children: React.ReactNode, badge?: string }) => (
  <div style={{ margin: '80px 0 30px 0' }}>
    {badge && (
      <span style={{ display: 'inline-block', background: 'rgba(245,158,11,0.1)', color: COLORS.amber, padding: '4px 12px', borderRadius: '4px', fontSize: '0.75rem', fontWeight: 900, letterSpacing: '1px', textTransform: 'uppercase', marginBottom: '12px', border: `1px solid rgba(245,158,11,0.3)` }}>
        {badge}
      </span>
    )}
    <h2 style={{ fontSize: '2rem', fontWeight: 900, margin: 0, color: COLORS.text, letterSpacing: '-0.5px' }}>
      {children}
    </h2>
  </div>
);

type Challenge = {
  id: number;
  levelName: string;
  code: string;
  filename: string;
  fields: { id: string; label: string; exact: string; isType?: boolean }[];
  explanationPrompt?: string;
};

const CHALLENGES: Challenge[] = [
  {
    id: 1,
    levelName: 'FOUNDATION',
    filename: 'values.py',
    code: `a = 10\nb = 5\n\nprint(a + b)`,
    fields: [
      { id: 'f1', label: 'print(a + b)', exact: '15' }
    ]
  },
  {
    id: 2,
    levelName: 'TYPE REASONING',
    filename: 'types.py',
    code: `x = 10\ny = 2.5\n\nprint(x + y)\nprint(type(x + y))`,
    fields: [
      { id: 'f1', label: 'print(x + y)', exact: '12.5' },
      { id: 'f2', label: 'print(type(x + y))', exact: 'float', isType: true }
    ]
  },
  {
    id: 3,
    levelName: 'OPERATOR REASONING',
    filename: 'ops.py',
    code: `print(17 / 5)\nprint(17 // 5)\nprint(17 % 5)`,
    fields: [
      { id: 'f1', label: 'print(17 / 5)', exact: '3.4' },
      { id: 'f2', label: 'print(17 // 5)', exact: '3' },
      { id: 'f3', label: 'print(17 % 5)', exact: '2' }
    ]
  },
  {
    id: 4,
    levelName: 'BOOLEAN REASONING',
    filename: 'bool.py',
    code: `age = 22\n\nprint(age >= 18)\nprint(type(age >= 18))`,
    fields: [
      { id: 'f1', label: 'print(age >= 18)', exact: 'True' },
      { id: 'f2', label: 'print(type(...))', exact: 'bool', isType: true }
    ]
  },
  {
    id: 5,
    levelName: 'PROGRAM TRACE',
    filename: 'checkout.py',
    code: `price = 80\nquantity = 3\ndiscount = 10\n\nsubtotal = price * quantity\ndiscount_amount = subtotal * discount / 100\nfinal_total = subtotal - discount_amount\n\nprint(subtotal)\nprint(discount_amount)\nprint(final_total)\nprint(type(final_total))`,
    fields: [
      { id: 'f1', label: 'print(subtotal)', exact: '240' },
      { id: 'f2', label: 'print(discount_amount)', exact: '24.0' },
      { id: 'f3', label: 'print(final_total)', exact: '216.0' },
      { id: 'f4', label: 'print(type(final_total))', exact: 'float', isType: true }
    ],
    explanationPrompt: 'Why is `final_total` a float when the math resulted in a whole number?'
  }
];

export const Day2MasteryLab = () => {
  const [activeStage, setActiveStage] = useState<'IDLE' | 'PREDICTING' | 'LOCKED' | 'RUNNING' | 'COMPARED' | 'EXPLAINING' | 'COMPLETE'>('IDLE');
  const [currentChallIdx, setCurrentChallIdx] = useState(0);
  
  // Input state for current challenge
  const [predictions, setPredictions] = useState<Record<string, string>>({});
  const [confidence, setConfidence] = useState<string | null>(null);
  const [explanation, setExplanation] = useState('');

  // Overall Score Tracking
  const [scores, setScores] = useState<boolean[]>([]); // true if 100% correct on a challenge

  const challenge = CHALLENGES[currentChallIdx];
  const isLastChallenge = currentChallIdx === CHALLENGES.length - 1;

  useEffect(() => {
    if (activeStage === 'RUNNING') {
      const t = setTimeout(() => setActiveStage('COMPARED'), 1500);
      return () => clearTimeout(t);
    }
  }, [activeStage]);

  const handlePredictChange = (id: string, val: string) => {
    setPredictions(prev => ({ ...prev, [id]: val }));
  };

  const lockPrediction = () => {
    if (!confidence) return;
    const allFilled = challenge.fields.every(f => (predictions[f.id] || '').trim().length > 0);
    if (!allFilled) return;
    setActiveStage('LOCKED');
  };

  const runVerification = () => {
    setActiveStage('RUNNING');
  };

  const getAccuracy = () => {
    const correct = challenge.fields.filter(f => (predictions[f.id] || '').trim().toLowerCase() === f.exact.toLowerCase()).length;
    return { correct, total: challenge.fields.length, allCorrect: correct === challenge.fields.length };
  };

  const advanceChallenge = () => {
    const acc = getAccuracy();
    setScores(prev => {
      const ns = [...prev];
      ns[currentChallIdx] = acc.allCorrect;
      return ns;
    });

    if (isLastChallenge) {
      setActiveStage('COMPLETE');
    } else {
      setCurrentChallIdx(prev => prev + 1);
      setActiveStage('PREDICTING');
      setPredictions({});
      setConfidence(null);
      setExplanation('');
    }
  };


  const renderProgress = () => {
    return (
      <div style={{ display: 'flex', gap: '8px', marginBottom: '24px' }}>
        {CHALLENGES.map((ch, i) => {
          let statusColor = COLORS.border;
          if (i < currentChallIdx) statusColor = scores[i] ? COLORS.green : COLORS.red;
          else if (i === currentChallIdx) statusColor = COLORS.amber;

          return (
            <div key={ch.id} style={{ flex: 1, display: 'flex', flexDirection: 'column', gap: '8px' }}>
              <div style={{ height: '6px', background: statusColor, borderRadius: '3px' }} />
              <div style={{ fontSize: '0.7rem', color: i === currentChallIdx ? COLORS.text : COLORS.subtext, fontWeight: 900 }}>
                {ch.id}. {ch.levelName}
              </div>
            </div>
          )
        })}
      </div>
    );
  };


  return (
    <div style={{ maxWidth: '1100px', margin: '0 auto', fontFamily: '"Inter", sans-serif', color: COLORS.text, paddingBottom: '120px', zoom: 0.9 }}>
      
      {/* 1. SECTION HERO */}
      <div style={{ textAlign: 'center', marginBottom: '40px', paddingTop: '20px' }}>
        <div style={{ color: COLORS.subtext, fontSize: '0.85rem', fontWeight: 900, letterSpacing: '2px', marginBottom: '16px', textTransform: 'uppercase' }}>
          SECTION 10
        </div>
        <h1 style={{ fontSize: '3.5rem', fontWeight: 900, letterSpacing: '-1.5px', marginTop: 0, marginBottom: '24px', color: '#f8fafc', lineHeight: 1.1 }}>
          Mastery <span style={{ color: COLORS.amber }}>Prediction</span>
        </h1>
        <p style={{ fontSize: '1.25rem', color: COLORS.subtext, fontStyle: 'italic', maxWidth: '650px', margin: '0 auto', fontWeight: 500, marginBottom: '24px' }}>
          "Can you predict what Python will do before Python tells you?"
        </p>

        {/* Hero Pipeline */}
        <div style={{ display: 'flex', justifyContent: 'center', gap: '12px', flexWrap: 'wrap', opacity: 0.9, marginTop: '32px' }}>
          {["READ", "PREDICT", "RUN", "COMPARE", "EXPLAIN"].map((st, i, arr) => (
            <React.Fragment key={st}>
              <div style={{ background: COLORS.panel, padding: '12px 24px', borderRadius: '12px', border: `1px solid ${COLORS.border}`, fontSize: '0.9rem', fontWeight: 900, letterSpacing: '1px', color: st === 'PREDICT' ? COLORS.amber : COLORS.subtext, boxShadow: st === 'PREDICT' ? `0 0 20px rgba(245,158,11,0.2)` : 'none' }}>
                {st}
              </div>
              {i < arr.length - 1 && <ArrowRight size={20} color={COLORS.subtext} style={{ alignSelf: 'center' }} />}
            </React.Fragment>
          ))}
        </div>
      </div>

      {activeStage === 'IDLE' && (
        <div style={{ textAlign: 'center', marginTop: '80px' }}>
          <button onClick={() => setActiveStage('PREDICTING')} style={{ background: COLORS.amber, color: '#000', padding: '20px 40px', border: 'none', borderRadius: '12px', fontSize: '1.2rem', fontWeight: 900, cursor: 'pointer', display: 'inline-flex', alignItems: 'center', gap: '12px' }}>
            <Target /> START MASTERY LAB
          </button>
        </div>
      )}

      {activeStage === 'COMPLETE' && (
        <div style={{ textAlign: 'center', marginTop: '80px', background: 'linear-gradient(135deg, rgba(16,185,129,0.05) 0%, rgba(6,182,212,0.05) 100%)', borderRadius: '24px', border: `1px solid ${COLORS.green}`, padding: '60px' }}>
          <CheckCircle2 size={64} color={COLORS.green} style={{ marginBottom: '24px' }} />
          <h2 style={{ fontSize: '3rem', fontWeight: 900, color: COLORS.text, marginBottom: '16px' }}>DAY 2 MENTAL MODEL VERIFIED</h2>
          <div style={{ fontSize: '1.2rem', color: COLORS.subtext, marginBottom: '40px' }}>
            Prediction Accuracy: {scores.filter(Boolean).length} / 5
          </div>
          <p style={{ fontSize: '1.1rem', color: COLORS.text, maxWidth: '600px', margin: '0 auto', lineHeight: 1.6 }}>
            "Before today, you might have run code immediately to see what happens. Now, you read the code, track the types, and predict the output first. This is the foundation of debugging."
          </p>
        </div>
      )}

      {activeStage !== 'IDLE' && activeStage !== 'COMPLETE' && (
        <>
          {renderProgress()}

          <div style={{ display: 'flex', gap: '24px', alignItems: 'flex-start' }}>
            
            {/* LEFT COL: CODE EDITOR */}
            <div style={{ flex: 1, background: '#1e1e1e', borderRadius: '16px', overflow: 'hidden', border: `1px solid ${COLORS.border}` }}>
              <div style={{ background: '#2d2d2d', padding: '12px 16px', display: 'flex', alignItems: 'center', gap: '8px', borderBottom: `1px solid #404040` }}>
                <div style={{ display: 'flex', gap: '6px' }}>
                  <div style={{ width: '12px', height: '12px', borderRadius: '50%', background: '#ff5f56' }}/>
                  <div style={{ width: '12px', height: '12px', borderRadius: '50%', background: '#ffbd2e' }}/>
                  <div style={{ width: '12px', height: '12px', borderRadius: '50%', background: '#27c93f' }}/>
                </div>
                <div style={{ color: '#999', fontSize: '0.8rem', fontFamily: '"JetBrains Mono", monospace', marginLeft: '16px' }}>{challenge.filename}</div>
              </div>
              <div style={{ padding: '24px', fontFamily: '"JetBrains Mono", monospace', fontSize: '1.1rem', lineHeight: 1.6, color: '#d4d4d4' }}>
                {challenge.code.split('\n').map((line, idx) => (
                  <div key={idx} style={{ display: 'flex' }}>
                    <div style={{ width: '30px', color: '#858585', userSelect: 'none', textAlign: 'right', paddingRight: '16px' }}>{idx + 1}</div>
                    <div style={{ whiteSpace: 'pre-wrap' }}>
                      {line.split(' ').map((word, wIdx) => {
                        let color = '#d4d4d4';
                        if (['print', 'type'].includes(word.replace(/\(/g, ''))) color = '#dcdcaa'; // functions
                        else if (['=', '+', '-', '*', '/', '//', '%', '>='].includes(word)) color = '#569cd6'; // ops
                        else if (!isNaN(Number(word))) color = '#b5cea8'; // numbers
                        else if (word === 'True' || word === 'False') color = '#569cd6'; // booleans
                        else if (word.includes('"') || word.includes("'")) color = '#ce9178'; // strings
                        else color = '#9cdcfe'; // vars
                        return <span key={wIdx} style={{ color }}>{word} </span>
                      })}
                    </div>
                  </div>
                ))}
              </div>

              {/* WARNING OVERLAY IF NOT LOCKED */}
              {(activeStage === 'PREDICTING' || activeStage === 'LOCKED') && (
                <div style={{ background: 'rgba(245,158,11,0.1)', borderTop: `1px solid rgba(245,158,11,0.3)`, padding: '16px', display: 'flex', alignItems: 'center', gap: '12px', color: COLORS.amber, fontWeight: 900 }}>
                  <AlertTriangle /> 
                  {activeStage === 'PREDICTING' ? '⚠ DON\'T RUN THE CODE YET. Predict the output first.' : '🔒 PREDICTION LOCKED. Ready to run.'}
                </div>
              )}
            </div>

            {/* RIGHT COL: PREDICTION & VERIFICATION */}
            <div style={{ flex: 1, display: 'flex', flexDirection: 'column', gap: '24px' }}>
              
              {/* PREDICTION BOARD */}
              <div style={{ background: COLORS.panel, borderRadius: '16px', border: `1px solid ${activeStage === 'PREDICTING' ? COLORS.amber : COLORS.border}`, padding: '32px' }}>
                <div style={{ color: activeStage === 'PREDICTING' ? COLORS.amber : COLORS.subtext, fontWeight: 900, letterSpacing: '1px', marginBottom: '24px', display: 'flex', justifyContent: 'space-between' }}>
                  <span>YOUR PREDICTION</span>
                  {activeStage === 'LOCKED' && <Lock size={18} />}
                </div>

                <div style={{ display: 'flex', flexDirection: 'column', gap: '16px', marginBottom: '32px' }}>
                  {challenge.fields.map(f => (
                    <div key={f.id} style={{ display: 'flex', alignItems: 'center', gap: '16px' }}>
                      <div style={{ width: '180px', fontFamily: '"JetBrains Mono", monospace', fontSize: '0.9rem', color: COLORS.subtext }}>{f.label}</div>
                      <div style={{ flex: 1, position: 'relative' }}>
                        {f.isType && (
                          <span style={{ position: 'absolute', left: '12px', top: '50%', transform: 'translateY(-50%)', fontFamily: '"JetBrains Mono", monospace', color: COLORS.subtext, pointerEvents: 'none' }}>&lt;class '</span>
                        )}
                        <input 
                          type="text" 
                          value={predictions[f.id] || ''} 
                          onChange={(e) => handlePredictChange(f.id, e.target.value)}
                          disabled={activeStage !== 'PREDICTING'}
                          placeholder={f.isType ? "type" : "value"}
                          style={{ width: '100%', background: COLORS.bg, border: `1px solid ${COLORS.border}`, color: f.isType ? COLORS.cyan : COLORS.blue, padding: `12px 12px 12px ${f.isType ? '85px' : '12px'}`, borderRadius: '8px', fontFamily: '"JetBrains Mono", monospace', fontSize: '1rem', fontWeight: 900 }}
                        />
                        {f.isType && (
                          <span style={{ position: 'absolute', right: '12px', top: '50%', transform: 'translateY(-50%)', fontFamily: '"JetBrains Mono", monospace', color: COLORS.subtext, pointerEvents: 'none' }}>'&gt;</span>
                        )}
                      </div>
                    </div>
                  ))}
                </div>

                {activeStage === 'PREDICTING' && (
                  <div style={{ background: COLORS.bg, padding: '20px', borderRadius: '12px', border: `1px solid ${COLORS.border}` }}>
                    <div style={{ fontSize: '0.9rem', fontWeight: 900, color: COLORS.text, marginBottom: '12px' }}>Confidence Before Running:</div>
                    <div style={{ display: 'flex', gap: '8px', flexWrap: 'wrap', marginBottom: '24px' }}>
                      {['Guessing', 'I think so', 'Confident', 'I can explain why'].map(opt => (
                        <button key={opt} onClick={() => setConfidence(opt)} style={{ background: confidence === opt ? 'rgba(245,158,11,0.2)' : 'transparent', color: confidence === opt ? COLORS.amber : COLORS.subtext, border: `1px solid ${confidence === opt ? COLORS.amber : COLORS.border}`, padding: '8px 16px', borderRadius: '20px', cursor: 'pointer', fontWeight: 800 }}>
                          {opt}
                        </button>
                      ))}
                    </div>
                    <button 
                      onClick={lockPrediction}
                      disabled={!confidence || !challenge.fields.every(f => (predictions[f.id] || '').trim().length > 0)}
                      style={{ width: '100%', background: COLORS.amber, color: '#000', padding: '16px', border: 'none', borderRadius: '8px', fontWeight: 900, cursor: 'pointer', opacity: (!confidence || !challenge.fields.every(f => (predictions[f.id] || '').trim().length > 0)) ? 0.5 : 1 }}
                    >
                      LOCK MY PREDICTION
                    </button>
                  </div>
                )}

                {activeStage === 'LOCKED' && (
                  <button onClick={runVerification} style={{ width: '100%', background: COLORS.green, color: '#000', padding: '20px', border: 'none', borderRadius: '8px', fontWeight: 900, fontSize: '1.2rem', cursor: 'pointer', display: 'flex', alignItems: 'center', justifyContent: 'center', gap: '12px' }}>
                    <Play fill="#000" /> RUN TO VERIFY
                  </button>
                )}
              </div>

              {/* TERMINAL & COMPARISON */}
              {['RUNNING', 'COMPARED', 'EXPLAINING'].includes(activeStage) && (
                <motion.div initial={{ opacity: 0, height: 0 }} animate={{ opacity: 1, height: 'auto' }} style={{ background: '#000', borderRadius: '16px', border: `1px solid ${COLORS.border}`, overflow: 'hidden' }}>
                  <div style={{ background: '#111', padding: '8px 16px', display: 'flex', alignItems: 'center', gap: '8px', borderBottom: `1px solid ${COLORS.border}`, color: COLORS.subtext, fontSize: '0.8rem', fontWeight: 900, letterSpacing: '1px' }}>
                    <Terminal size={14} /> PYTHON EXECUTION
                  </div>
                  
                  <div style={{ padding: '24px', fontFamily: '"JetBrains Mono", monospace' }}>
                    <div style={{ color: COLORS.subtext, marginBottom: '16px' }}>$ python {challenge.filename}</div>
                    
                    {activeStage === 'RUNNING' ? (
                      <div style={{ display: 'flex', gap: '8px', alignItems: 'center', color: COLORS.amber }}>
                        <Activity className="animate-pulse" size={16} /> Running...
                      </div>
                    ) : (
                      <div>
                        {/* Comparison Table */}
                        <div style={{ display: 'grid', gridTemplateColumns: '2fr 2fr 2fr 1fr', gap: '12px', borderBottom: `1px solid ${COLORS.border}`, paddingBottom: '12px', marginBottom: '16px', fontSize: '0.8rem', color: COLORS.subtext, fontWeight: 900 }}>
                          <div>OUTPUT</div>
                          <div>PREDICTION</div>
                          <div>PYTHON ACTUAL</div>
                          <div>STATUS</div>
                        </div>

                        {challenge.fields.map(f => {
                          const pred = predictions[f.id] || '';
                          const actual = f.exact;
                          const isCorrect = pred.toLowerCase() === actual.toLowerCase();
                          
                          return (
                            <div key={f.id} style={{ display: 'grid', gridTemplateColumns: '2fr 2fr 2fr 1fr', gap: '12px', padding: '8px 0', borderBottom: `1px solid #1a1a1a`, alignItems: 'center' }}>
                              <div style={{ color: COLORS.subtext, fontSize: '0.9rem' }}>{f.label}</div>
                              <div style={{ color: COLORS.amber }}>{f.isType ? `<class '${pred}'>` : pred}</div>
                              <div style={{ color: COLORS.green }}>{f.isType ? `<class '${actual}'>` : actual}</div>
                              <div>
                                {isCorrect ? <CheckCircle2 color={COLORS.green} size={18} /> : <XCircle color={COLORS.red} size={18} />}
                              </div>
                            </div>
                          )
                        })}

                        <div style={{ marginTop: '32px', background: COLORS.bg, padding: '24px', borderRadius: '12px', border: `1px solid ${COLORS.border}` }}>
                          {getAccuracy().allCorrect ? (
                            <>
                              <div style={{ color: COLORS.green, fontWeight: 900, fontSize: '1.2rem', marginBottom: '8px' }}>{getAccuracy().correct} / {getAccuracy().total} Correct</div>
                              <div style={{ color: COLORS.subtext }}>Mental Model: <strong style={{ color: COLORS.green }}>STRONG</strong></div>
                            </>
                          ) : (
                            <>
                              <div style={{ color: COLORS.red, fontWeight: 900, fontSize: '1.2rem', marginBottom: '8px' }}>{getAccuracy().correct} / {getAccuracy().total} Correct</div>
                              <div style={{ color: COLORS.subtext }}>Mental Model: <strong style={{ color: COLORS.red }}>NEEDS REVIEW</strong></div>
                              <div style={{ color: COLORS.text, marginTop: '16px', fontSize: '0.9rem' }}>
                                Your prediction was different from Python. Inspect the exact line where your mental model diverged from reality.
                              </div>
                            </>
                          )}

                          {activeStage === 'COMPARED' && (
                            <button onClick={() => setActiveStage('EXPLAINING')} style={{ marginTop: '24px', background: COLORS.panel, color: COLORS.text, padding: '12px 24px', border: `1px solid ${COLORS.border}`, borderRadius: '8px', fontWeight: 900, cursor: 'pointer' }}>
                              CONTINUE TO EXPLANATION <ArrowRight size={16} style={{ display: 'inline', verticalAlign: 'middle' }} />
                            </button>
                          )}

                          {activeStage === 'EXPLAINING' && (
                            <div style={{ marginTop: '24px', borderTop: `1px dashed ${COLORS.border}`, paddingTop: '24px' }}>
                              <div style={{ color: COLORS.purple, fontWeight: 900, marginBottom: '16px', fontSize: '0.9rem' }}>
                                EXPLAIN THE RESULT
                              </div>
                              <div style={{ color: COLORS.text, marginBottom: '12px', fontStyle: 'italic' }}>
                                "{challenge.explanationPrompt || 'Explain the calculation in your own words.'}"
                              </div>
                              <textarea 
                                value={explanation}
                                onChange={e => setExplanation(e.target.value)}
                                placeholder="Because..."
                                style={{ width: '100%', height: '80px', background: '#000', border: `1px solid ${COLORS.border}`, color: COLORS.text, padding: '12px', borderRadius: '8px', fontFamily: '"Inter", sans-serif', resize: 'none', marginBottom: '16px' }}
                              />
                              <button 
                                onClick={advanceChallenge}
                                disabled={explanation.length < 10}
                                style={{ background: COLORS.purple, color: '#fff', padding: '12px 24px', border: 'none', borderRadius: '8px', fontWeight: 900, cursor: explanation.length < 10 ? 'not-allowed' : 'pointer', opacity: explanation.length < 10 ? 0.5 : 1 }}
                              >
                                CONFIRM EXPLANATION
                              </button>
                            </div>
                          )}

                        </div>
                      </div>
                    )}

                  </div>
                </motion.div>
              )}

            </div>
          </div>
        </>
      )}
    </div>
  );
};
