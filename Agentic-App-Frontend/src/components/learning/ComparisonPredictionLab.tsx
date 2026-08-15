import React, { useState } from 'react';
import { motion, AnimatePresence } from 'framer-motion';
import { 
  Play, BookOpen, HelpCircle, CheckSquare, MessageSquare, 
  ArrowRight, ArrowDown, CheckCircle2, XCircle, Terminal as TerminalIcon, AlertTriangle, Lock
} from 'lucide-react';

const COLORS = {
  blue: '#3b82f6', // value
  green: '#10b981', // true/match
  amber: '#f59e0b', // operator
  purple: '#a855f7', // prediction/question
  red: '#f43f5e', // false/mismatch
  bg: '#09090b',
  panel: '#18181b',
  text: '#f8fafc',
  subtext: '#94a3b8',
  border: '#27272a',
};

const SectionTitle = ({ children, badge }: { children: React.ReactNode, badge?: string }) => (
  <div style={{ margin: '80px 0 30px 0' }}>
    {badge && (
      <span style={{ display: 'inline-block', background: 'rgba(168,85,247,0.1)', color: '#c084fc', padding: '4px 12px', borderRadius: '4px', fontSize: '0.75rem', fontWeight: 800, letterSpacing: '1px', textTransform: 'uppercase', marginBottom: '12px', border: '1px solid rgba(168,85,247,0.3)' }}>
        {badge}
      </span>
    )}
    <h2 style={{ fontSize: '2rem', fontWeight: 800, margin: 0, color: COLORS.text, letterSpacing: '-0.5px' }}>
      {children}
    </h2>
  </div>
);

const PipelineStep = ({ num, title, desc, icon: Icon, active, pulse }: { num: string, title: string, desc: string, icon: any, active: boolean, pulse?: boolean }) => (
  <div style={{ display: 'flex', flexDirection: 'column', alignItems: 'center', gap: '12px', width: '100px', opacity: active ? 1 : 0.4, transition: 'opacity 0.3s' }}>
    <motion.div 
      animate={pulse && active ? { scale: [1, 1.05, 1], boxShadow: ['0 0 0px rgba(168,85,247,0)', '0 0 15px rgba(168,85,247,0.5)', '0 0 0px rgba(168,85,247,0)'] } : {}}
      transition={pulse && active ? { duration: 2, repeat: Infinity, ease: 'easeInOut' } : {}}
      style={{ width: '48px', height: '48px', borderRadius: '12px', background: active ? 'rgba(168,85,247,0.1)' : COLORS.bg, border: `2px solid ${active ? COLORS.purple : COLORS.border}`, display: 'flex', alignItems: 'center', justifyContent: 'center', color: active ? COLORS.purple : COLORS.subtext }}
    >
      <Icon size={24} />
    </motion.div>
    <div style={{ textAlign: 'center' }}>
      <div style={{ fontSize: '0.7rem', fontWeight: 900, color: COLORS.subtext, letterSpacing: '1px' }}>{num}</div>
      <div style={{ fontSize: '0.8rem', fontWeight: 800, color: active ? COLORS.purple : COLORS.text, margin: '4px 0' }}>{title}</div>
      <div style={{ fontSize: '0.7rem', color: COLORS.subtext, lineHeight: 1.2 }}>{desc}</div>
    </div>
  </div>
);

const ComparisonPredictionLab = () => {
  // Scoreboard / Progress
  const [scores, setScores] = useState<boolean[]>([]);
  
  // Challenge 1 States
  const [c1Pred, setC1Pred] = useState<boolean | null>(null);
  const [c1Run, setC1Run] = useState(false);
  const [c1Trace, setC1Trace] = useState(false);

  // Challenge 2 States
  const [c2Pred, setC2Pred] = useState<boolean | null>(null);
  const [c2Run, setC2Run] = useState(false);
  const [c2Trace, setC2Trace] = useState(false);

  // Challenge 3 States
  const [c3Pred, setC3Pred] = useState<boolean | null>(null);
  const [c3Run, setC3Run] = useState(false);
  const [c3Trace, setC3Trace] = useState(false);

  // Challenge 5 Interactive
  const [c5Age, setC5Age] = useState(22);
  const [c5Pred, setC5Pred] = useState<boolean | null>(null);

  // Playground
  const [playA, setPlayA] = useState(10);
  const [playOp, setPlayOp] = useState('>');
  const [playB, setPlayB] = useState(20);
  const [playPred, setPlayPred] = useState<boolean | null>(null);
  const [playRun, setPlayRun] = useState(false);

  // Quick Run All
  const [q1, setQ1] = useState<boolean | null>(null);
  const [q2, setQ2] = useState<boolean | null>(null);
  const [q3, setQ3] = useState<boolean | null>(null);
  const [q4, setQ4] = useState<boolean | null>(null);
  const [qRun, setQRun] = useState(false);

  // Final Challenge
  const [f1, setF1] = useState<boolean | null>(null);
  const [f2, setF2] = useState<boolean | null>(null);
  const [f3, setF3] = useState<boolean | null>(null);
  const [f4, setF4] = useState<boolean | null>(null);
  const [fRun, setFRun] = useState(false);

  return (
    <div style={{ maxWidth: '1000px', margin: '0 auto', fontFamily: '"Inter", sans-serif', color: COLORS.text }}>
      
      {/* 1. SECTION HERO */}
      <div style={{ textAlign: 'center', marginBottom: '24px', paddingTop: '10px', fontFamily: '"Inter", sans-serif' }}>
        <div className="text-[#94a3b8] text-sm font-extrabold tracking-widest mb-4 uppercase">
          SECTION 02
        </div>
        <h1 style={{ fontSize: '2.25rem', fontWeight: 900, letterSpacing: '-1.5px', marginTop: 0, marginBottom: '16px', color: '#f8fafc', lineHeight: 1.2, fontFamily: '"Inter", sans-serif' }}>
          Comparison Prediction Lab
        </h1>
        <p style={{ fontSize: '1.1rem', color: COLORS.purple, fontStyle: 'italic', maxWidth: '600px', margin: '0 auto', fontWeight: 600 }}>
          "Predict the answer before Python tells you."
        </p>
        
        <div style={{ marginTop: '30px', padding: '24px', background: COLORS.panel, borderRadius: '16px', border: `1px solid ${COLORS.border}`, maxWidth: '700px', margin: '30px auto 0 auto' }}>
          <p style={{ fontSize: '1.1rem', margin: '0 0 12px 0', lineHeight: 1.6, color: COLORS.subtext }}>
            A comparison is a question. Before running the code, look at the values and decide whether Python will answer <strong style={{ color: COLORS.green }}>True</strong> or <strong style={{ color: COLORS.red }}>False</strong>.
          </p>
          
          <div style={{ display: 'flex', flexDirection: 'column', alignItems: 'center', gap: '8px', fontFamily: '"JetBrains Mono", monospace', fontWeight: 800, fontSize: '1.1rem' }}>
            <div style={{ color: COLORS.blue }}>VALUE A</div>
            <ArrowDown size={16} color={COLORS.subtext} />
            <div style={{ color: COLORS.amber }}>QUESTION</div>
            <ArrowDown size={16} color={COLORS.subtext} />
            <div style={{ color: COLORS.blue }}>VALUE B</div>
            <ArrowDown size={16} color={COLORS.subtext} />
            <div style={{ color: COLORS.green }}>TRUE / FALSE</div>
          </div>
        </div>
      </div>

      {/* 2. PIPELINE PROGRESS (Sticky or Top) */}
      <div style={{ background: COLORS.panel, padding: '30px', borderRadius: '24px', border: `1px solid ${COLORS.border}`, marginBottom: '24px', position: 'sticky', top: '20px', zIndex: 10, boxShadow: '0 20px 40px rgba(0,0,0,0.6)', zoom: 0.8 }}>
        <div style={{ display: 'flex', justifyContent: 'space-between', alignItems: 'flex-start', flexWrap: 'wrap' }}>
          <PipelineStep num="01" title="READ" desc="Look at values." icon={BookOpen} active={true} />
          <div style={{ alignSelf: 'center', color: COLORS.border }}><ArrowRight size={20} /></div>
          <PipelineStep num="02" title="ASK" desc="Understand question." icon={HelpCircle} active={true} />
          <div style={{ alignSelf: 'center', color: COLORS.border }}><ArrowRight size={20} /></div>
          <PipelineStep num="03" title="PREDICT" desc="Choose True/False." icon={CheckSquare} active={true} pulse={!c1Pred} />
          <div style={{ alignSelf: 'center', color: COLORS.border }}><ArrowRight size={20} /></div>
          <PipelineStep num="04" title="RUN" desc="Python evaluates." icon={Play} active={c1Pred !== null} pulse={c1Pred !== null && !c1Run} />
          <div style={{ alignSelf: 'center', color: COLORS.border }}><ArrowRight size={20} /></div>
          <PipelineStep num="05" title="COMPARE" desc="Check prediction." icon={CheckCircle2} active={c1Run} />
          <div style={{ alignSelf: 'center', color: COLORS.border }}><ArrowRight size={20} /></div>
          <PipelineStep num="06" title="EXPLAIN" desc="Understand why." icon={MessageSquare} active={c1Trace} />
        </div>
      </div>

      <div style={{ display: 'flex', gap: '40px', alignItems: 'flex-start' }}>
        {/* LEFT COLUMN: Values & Score */}
        <div style={{ flex: '0 0 250px', position: 'sticky', top: '180px' }}>
          {/* 3. START WITH REAL VALUES */}
          <div style={{ background: COLORS.panel, borderRadius: '16px', border: `1px solid ${COLORS.border}`, padding: '24px', marginBottom: '24px' }}>
            <div style={{ fontSize: '0.8rem', fontWeight: 800, color: COLORS.subtext, letterSpacing: '1px', marginBottom: '16px' }}>CURRENT VALUES</div>
            <div style={{ fontSize: '0.9rem', color: COLORS.subtext, marginBottom: '24px' }}>These are the values Python will use when answering our questions.</div>
            
            <div style={{ display: 'flex', flexDirection: 'column', gap: '24px' }}>
              <div style={{ display: 'flex', flexDirection: 'column', alignItems: 'center' }}>
                <div style={{ fontFamily: '"JetBrains Mono", monospace', fontSize: '1.1rem', fontWeight: 800, color: COLORS.blue, marginBottom: '8px' }}>age</div>
                <ArrowDown size={16} color={COLORS.subtext} />
                <div style={{ padding: '12px 32px', border: `2px dashed ${COLORS.blue}`, borderRadius: '12px', color: COLORS.text, fontSize: '1.5rem', fontFamily: '"JetBrains Mono", monospace', fontWeight: 800, marginTop: '8px' }}>22</div>
              </div>
              <div style={{ display: 'flex', flexDirection: 'column', alignItems: 'center' }}>
                <div style={{ fontFamily: '"JetBrains Mono", monospace', fontSize: '1.1rem', fontWeight: 800, color: COLORS.blue, marginBottom: '8px' }}>score</div>
                <ArrowDown size={16} color={COLORS.subtext} />
                <div style={{ padding: '12px 32px', border: `2px dashed ${COLORS.blue}`, borderRadius: '12px', color: COLORS.text, fontSize: '1.5rem', fontFamily: '"JetBrains Mono", monospace', fontWeight: 800, marginTop: '8px' }}>82</div>
              </div>
            </div>
          </div>

          {/* 15. PREDICTION SCOREBOARD */}
          <div style={{ background: COLORS.panel, borderRadius: '16px', border: `1px solid ${COLORS.border}`, padding: '24px' }}>
            <div style={{ fontSize: '0.8rem', fontWeight: 800, color: COLORS.subtext, letterSpacing: '1px', marginBottom: '16px' }}>PREDICTION RECORD</div>
            <div style={{ display: 'flex', flexDirection: 'column', gap: '12px', fontSize: '0.9rem', fontWeight: 700 }}>
              <div style={{ display: 'flex', justifyContent: 'space-between', color: scores.length > 0 ? COLORS.text : COLORS.subtext }}>
                <span>Challenge 1</span> <span>{scores.length > 0 ? (scores[0] ? <span style={{ color: COLORS.green }}>✓</span> : <span style={{ color: COLORS.red }}>❌</span>) : '○'}</span>
              </div>
              <div style={{ display: 'flex', justifyContent: 'space-between', color: scores.length > 1 ? COLORS.text : COLORS.subtext }}>
                <span>Challenge 2</span> <span>{scores.length > 1 ? (scores[1] ? <span style={{ color: COLORS.green }}>✓</span> : <span style={{ color: COLORS.red }}>❌</span>) : '○'}</span>
              </div>
              <div style={{ display: 'flex', justifyContent: 'space-between', color: scores.length > 2 ? COLORS.text : COLORS.subtext }}>
                <span>Challenge 3</span> <span>{scores.length > 2 ? (scores[2] ? <span style={{ color: COLORS.green }}>✓</span> : <span style={{ color: COLORS.red }}>❌</span>) : '○'}</span>
              </div>
              <div style={{ display: 'flex', justifyContent: 'space-between', color: scores.length > 3 ? COLORS.text : COLORS.subtext }}>
                <span>Challenge 4</span> <span>{scores.length > 3 ? (scores[3] ? <span style={{ color: COLORS.green }}>✓</span> : <span style={{ color: COLORS.red }}>❌</span>) : '○'}</span>
              </div>
              <div style={{ display: 'flex', justifyContent: 'space-between', color: scores.length > 4 ? COLORS.text : COLORS.subtext }}>
                <span>Challenge 5</span> <span>{scores.length > 4 ? (scores[4] ? <span style={{ color: COLORS.green }}>✓</span> : <span style={{ color: COLORS.red }}>❌</span>) : '○'}</span>
              </div>
            </div>
            
            {scores.length > 0 && (
              <div style={{ marginTop: '20px', paddingTop: '20px', borderTop: `1px solid ${COLORS.border}`, display: 'flex', justifyContent: 'space-between', alignItems: 'center' }}>
                <span style={{ fontSize: '0.9rem', fontWeight: 700, color: COLORS.subtext }}>Accuracy</span>
                <span style={{ fontSize: '1.1rem', fontWeight: 800, color: COLORS.purple }}>{scores.filter(Boolean).length} / {scores.length}</span>
              </div>
            )}
          </div>
        </div>

        {/* RIGHT COLUMN: Interactive Challenges */}
        <div style={{ flex: 1, display: 'flex', flexDirection: 'column', gap: '80px' }}>

          {/* 4. FIRST PREDICTION: age > 18 */}
          <div>
            <SectionTitle badge="CHALLENGE 01">The Greater Than Comparison</SectionTitle>
            <div style={{ background: COLORS.panel, borderRadius: '16px', border: `1px solid ${COLORS.border}`, padding: '40px' }}>
              <div style={{ display: 'flex', gap: '20px', alignItems: 'center', justifyContent: 'center', fontFamily: '"JetBrains Mono", monospace', fontSize: '3rem', fontWeight: 900, marginBottom: '24px' }}>
                <div style={{ color: COLORS.blue }}>age</div>
                <div style={{ color: COLORS.amber }}>&gt;</div>
                <div style={{ color: COLORS.text }}>18</div>
              </div>
              
              <div style={{ textAlign: 'center', marginBottom: '24px', paddingTop: '10px', fontFamily: '"Inter", sans-serif' }}>
                `age` currently contains: <span style={{ color: COLORS.text, fontWeight: 800, fontFamily: '"JetBrains Mono", monospace' }}>22</span>
              </div>
              
              <div style={{ textAlign: 'center', marginBottom: '24px', paddingTop: '10px', fontFamily: '"Inter", sans-serif' }}>
                22 &gt; 18 ?
              </div>

              {!c1Pred && c1Pred !== false ? (
                <div style={{ display: 'flex', gap: '20px', justifyContent: 'center' }}>
                  <button 
                    onClick={() => setC1Pred(true)}
                    style={{ flex: 1, maxWidth: '200px', padding: '24px', background: 'rgba(16,185,129,0.1)', border: `2px solid ${COLORS.green}`, borderRadius: '16px', color: COLORS.green, fontSize: '1.5rem', fontWeight: 900, cursor: 'pointer', transition: 'transform 0.2s' }}
                  >
                    TRUE
                  </button>
                  <button 
                    onClick={() => setC1Pred(false)}
                    style={{ flex: 1, maxWidth: '200px', padding: '24px', background: 'rgba(244,63,94,0.1)', border: `2px solid ${COLORS.red}`, borderRadius: '16px', color: COLORS.red, fontSize: '1.5rem', fontWeight: 900, cursor: 'pointer', transition: 'transform 0.2s' }}
                  >
                    FALSE
                  </button>
                </div>
              ) : (
                <div style={{ display: 'flex', flexDirection: 'column', alignItems: 'center' }}>
                  <div style={{ fontSize: '0.8rem', fontWeight: 800, color: COLORS.subtext, letterSpacing: '1px', marginBottom: '8px' }}>YOUR PREDICTION</div>
                  <div style={{ padding: '16px 40px', background: c1Pred ? 'rgba(16,185,129,0.1)' : 'rgba(244,63,94,0.1)', border: `2px solid ${c1Pred ? COLORS.green : COLORS.red}`, borderRadius: '12px', color: c1Pred ? COLORS.green : COLORS.red, fontSize: '2rem', fontWeight: 900, marginBottom: '16px' }}>
                    {c1Pred ? 'TRUE' : 'FALSE'}
                  </div>
                  <div style={{ color: COLORS.subtext, fontSize: '0.9rem', marginBottom: '32px' }}><Lock size={14} style={{ display: 'inline', verticalAlign: 'text-bottom' }} /> Prediction locked.</div>
                  
                  {!c1Run ? (
                    <>
                      <div style={{ fontSize: '1.1rem', color: COLORS.text, marginBottom: '16px' }}>Now let's ask Python.</div>
                      <button 
                        onClick={() => {
                          setC1Run(true);
                          if (!scores.length) setScores([...scores, c1Pred === true]);
                        }}
                        style={{ background: COLORS.green, color: '#000', border: 'none', padding: '16px 32px', borderRadius: '8px', fontSize: '1.1rem', fontWeight: 800, cursor: 'pointer', display: 'flex', alignItems: 'center', gap: '8px' }}
                      >
                        <Play size={18} fill="#000" /> RUN COMPARISON
                      </button>
                    </>
                  ) : (
                    <div style={{ width: '100%', maxWidth: '500px' }}>
                      <div style={{ background: '#000', borderRadius: '12px', border: `1px solid ${COLORS.border}`, overflow: 'hidden', marginBottom: '24px' }}>
                        <div style={{ background: '#111', padding: '8px 16px', display: 'flex', alignItems: 'center', gap: '8px', color: COLORS.subtext, fontSize: '0.8rem', fontFamily: '"JetBrains Mono", monospace', borderBottom: `1px solid ${COLORS.border}` }}>
                          <TerminalIcon size={14} /> comparison_lab.py
                        </div>
                        <div style={{ padding: '24px', fontFamily: '"JetBrains Mono", monospace', fontSize: '1.1rem', color: '#e2e8f0' }}>
                          <div>age = <span style={{ color: COLORS.blue }}>22</span></div>
                          <div style={{ marginBottom: '16px' }}>score = <span style={{ color: COLORS.blue }}>82</span></div>
                          <div><span style={{ color: COLORS.purple }}>print</span>(age &gt; 18)</div>
                          
                          <motion.div initial={{ opacity: 0 }} animate={{ opacity: 1 }} style={{ marginTop: '20px', color: COLORS.subtext, borderTop: `1px dashed ${COLORS.border}`, paddingTop: '16px' }}>
                            <div>$ python comparison_lab.py</div>
                            <div style={{ color: COLORS.green, fontSize: '1.3rem', fontWeight: 800, marginTop: '8px' }}>True</div>
                          </motion.div>
                        </div>
                      </div>
                      
                      <div style={{ display: 'flex', justifyContent: 'space-between', alignItems: 'center', padding: '16px', background: c1Pred === true ? 'rgba(16,185,129,0.1)' : 'rgba(244,63,94,0.1)', border: `1px solid ${c1Pred === true ? COLORS.green : COLORS.red}`, borderRadius: '12px', marginBottom: '24px' }}>
                        <div style={{ display: 'flex', flexDirection: 'column', gap: '4px' }}>
                          <div style={{ fontSize: '0.8rem', color: COLORS.subtext, fontWeight: 800 }}>YOUR PREDICTION</div>
                          <div style={{ fontSize: '1.1rem', fontWeight: 800, color: c1Pred ? COLORS.green : COLORS.red }}>{c1Pred ? 'True' : 'False'}</div>
                        </div>
                        <div style={{ display: 'flex', flexDirection: 'column', gap: '4px', textAlign: 'right' }}>
                          <div style={{ fontSize: '0.8rem', color: COLORS.subtext, fontWeight: 800 }}>PYTHON</div>
                          <div style={{ fontSize: '1.1rem', fontWeight: 800, color: COLORS.green }}>True</div>
                        </div>
                      </div>
                      <div style={{ textAlign: 'center', marginBottom: '24px', paddingTop: '10px', fontFamily: '"Inter", sans-serif' }}>
                        {c1Pred === true ? '✓ MATCH' : 'Prediction differs.'}
                      </div>

                      {!c1Trace && (
                        <div style={{ textAlign: 'center' }}>
                          <div style={{ color: COLORS.text, marginBottom: '16px', fontSize: '1.1rem' }}>That's useful. Now trace the comparison to find out why.</div>
                          <button 
                            onClick={() => setC1Trace(true)}
                            style={{ background: COLORS.panel, color: COLORS.text, border: `1px solid ${COLORS.border}`, padding: '12px 32px', borderRadius: '8px', fontSize: '1.1rem', fontWeight: 700, cursor: 'pointer' }}
                          >
                            Trace Why
                          </button>
                        </div>
                      )}

                      {c1Trace && (
                        <motion.div initial={{ opacity: 0, height: 0 }} animate={{ opacity: 1, height: 'auto' }} style={{ background: COLORS.bg, borderRadius: '12px', border: `1px solid ${COLORS.border}`, padding: '24px', display: 'flex', flexDirection: 'column', alignItems: 'center', gap: '16px', fontFamily: '"JetBrains Mono", monospace', fontWeight: 800 }}>
                          <div style={{ color: COLORS.subtext, fontSize: '0.8rem', letterSpacing: '1px' }}>SOURCE</div>
                          <div style={{ fontSize: '1.5rem' }}>age &gt; 18</div>
                          <ArrowDown size={20} color={COLORS.subtext} />
                          <div style={{ color: COLORS.subtext, fontSize: '0.8rem', letterSpacing: '1px' }}>VALUE LOOKUP</div>
                          <div style={{ fontSize: '1.1rem', color: COLORS.blue }}>age → 22</div>
                          <ArrowDown size={20} color={COLORS.subtext} />
                          <div style={{ color: COLORS.subtext, fontSize: '0.8rem', letterSpacing: '1px' }}>COMPARISON</div>
                          <div style={{ fontSize: '1.5rem' }}>22 &gt; 18</div>
                          <ArrowDown size={20} color={COLORS.subtext} />
                          <div style={{ color: COLORS.text, fontSize: '1rem', fontFamily: '"Inter", sans-serif', fontWeight: 500, fontStyle: 'italic' }}>"22 is greater than 18"</div>
                          <ArrowDown size={20} color={COLORS.subtext} />
                          <div style={{ color: COLORS.subtext, fontSize: '0.8rem', letterSpacing: '1px' }}>RESULT</div>
                          <div style={{ fontSize: '1.5rem', color: COLORS.green }}>True</div>
                        </motion.div>
                      )}
                    </div>
                  )}
                </div>
              )}
            </div>
          </div>

          {/* 16. A PREDICTION IS NOT A GUESS */}
          {c1Trace && (
             <div style={{ background: 'linear-gradient(135deg, rgba(168,85,247,0.1), rgba(59,130,246,0.1))', borderRadius: '16px', border: `1px solid ${COLORS.purple}`, padding: '40px' }}>
               <h3 style={{ textAlign: 'center', margin: '0 0 40px 0', fontSize: '1.5rem', fontWeight: 800 }}>A PREDICTION IS NOT A GUESS</h3>
               <div style={{ display: 'flex', gap: '30px', flexWrap: 'wrap' }}>
                 <div style={{ flex: 1, minWidth: '200px', background: COLORS.bg, borderRadius: '12px', border: `1px solid ${COLORS.border}`, padding: '24px' }}>
                   <div style={{ color: COLORS.red, fontWeight: 800, fontSize: '1.1rem', letterSpacing: '1px', marginBottom: '16px', display: 'flex', alignItems: 'center', gap: '8px' }}><XCircle size={20} /> GUESS</div>
                   <div style={{ fontSize: '1.1rem', fontStyle: 'italic', color: COLORS.subtext }}>"I think it's True."</div>
                 </div>
                 <div style={{ flex: 1, minWidth: '200px', background: COLORS.panel, borderRadius: '12px', border: `2px solid ${COLORS.purple}`, padding: '24px', boxShadow: '0 10px 30px rgba(168,85,247,0.2)' }}>
                   <div style={{ color: COLORS.purple, fontWeight: 800, fontSize: '1.1rem', letterSpacing: '1px', marginBottom: '16px', display: 'flex', alignItems: 'center', gap: '8px' }}><CheckCircle2 size={20} /> REASONED PREDICTION</div>
                   <div style={{ fontSize: '1.1rem', color: COLORS.text, lineHeight: 1.6 }}>
                     "`age` contains 22.<br/>22 is greater than 18.<br/>Therefore the comparison should produce True."
                   </div>
                 </div>
               </div>
             </div>
          )}

          {/* 9. SECOND CHALLENGE — EQUALITY */}
          {c1Trace && (
            <motion.div initial={{ opacity: 0, y: 20 }} animate={{ opacity: 1, y: 0 }}>
              <SectionTitle badge="CHALLENGE 02">The Equality Comparison</SectionTitle>
              <div style={{ background: COLORS.panel, borderRadius: '16px', border: `1px solid ${COLORS.border}`, padding: '40px' }}>
                
                <div style={{ display: 'flex', gap: '40px', justifyContent: 'center', alignItems: 'flex-start', marginBottom: '24px' }}>
                  <div style={{ display: 'flex', flexDirection: 'column', alignItems: 'center' }}>
                    <div style={{ fontSize: '1.1rem', fontFamily: '"JetBrains Mono", monospace', fontWeight: 800, color: COLORS.blue }}>score</div>
                    <ArrowDown size={16} color={COLORS.subtext} style={{ margin: '8px 0' }} />
                    <div style={{ fontSize: '2rem', fontFamily: '"JetBrains Mono", monospace', fontWeight: 900 }}>82</div>
                  </div>
                  <div style={{ fontSize: '3rem', fontFamily: '"JetBrains Mono", monospace', fontWeight: 900, color: COLORS.amber, marginTop: '30px' }}>==</div>
                  <div style={{ fontSize: '3rem', fontFamily: '"JetBrains Mono", monospace', fontWeight: 900, marginTop: '30px' }}>82</div>
                </div>
                
                <div style={{ textAlign: 'center', marginBottom: '24px', paddingTop: '10px', fontFamily: '"Inter", sans-serif' }}>
                  82 == 82 ?
                </div>

                {!c2Pred && c2Pred !== false ? (
                  <div style={{ display: 'flex', gap: '20px', justifyContent: 'center' }}>
                    <button onClick={() => setC2Pred(true)} style={{ flex: 1, maxWidth: '200px', padding: '24px', background: 'rgba(16,185,129,0.1)', border: `2px solid ${COLORS.green}`, borderRadius: '16px', color: COLORS.green, fontSize: '1.5rem', fontWeight: 900, cursor: 'pointer' }}>TRUE</button>
                    <button onClick={() => setC2Pred(false)} style={{ flex: 1, maxWidth: '200px', padding: '24px', background: 'rgba(244,63,94,0.1)', border: `2px solid ${COLORS.red}`, borderRadius: '16px', color: COLORS.red, fontSize: '1.5rem', fontWeight: 900, cursor: 'pointer' }}>FALSE</button>
                  </div>
                ) : (
                  <div style={{ display: 'flex', flexDirection: 'column', alignItems: 'center' }}>
                    <div style={{ fontSize: '0.8rem', fontWeight: 800, color: COLORS.subtext, letterSpacing: '1px', marginBottom: '8px' }}>YOUR PREDICTION</div>
                    <div style={{ padding: '16px 40px', background: c2Pred ? 'rgba(16,185,129,0.1)' : 'rgba(244,63,94,0.1)', border: `2px solid ${c2Pred ? COLORS.green : COLORS.red}`, borderRadius: '12px', color: c2Pred ? COLORS.green : COLORS.red, fontSize: '2rem', fontWeight: 900, marginBottom: '24px' }}>
                      {c2Pred ? 'TRUE' : 'FALSE'}
                    </div>
                    
                    {!c2Run ? (
                      <button onClick={() => { setC2Run(true); if (scores.length === 1) setScores([...scores, c2Pred === true]); }} style={{ background: COLORS.green, color: '#000', border: 'none', padding: '16px 32px', borderRadius: '8px', fontSize: '1.1rem', fontWeight: 800, cursor: 'pointer', display: 'flex', alignItems: 'center', gap: '8px' }}>
                        <Play size={18} fill="#000" /> RUN COMPARISON
                      </button>
                    ) : (
                      <div style={{ width: '100%', maxWidth: '400px' }}>
                        <div style={{ display: 'flex', justifyContent: 'space-between', alignItems: 'center', padding: '16px', background: COLORS.bg, border: `1px solid ${COLORS.border}`, borderRadius: '12px', marginBottom: '24px' }}>
                          <div style={{ fontSize: '0.8rem', color: COLORS.subtext, fontWeight: 800 }}>PYTHON:</div>
                          <div style={{ fontSize: '1.5rem', fontWeight: 800, color: COLORS.green }}>True</div>
                        </div>
                        
                        {!c2Trace ? (
                          <button onClick={() => setC2Trace(true)} style={{ width: '100%', background: COLORS.panel, color: COLORS.text, border: `1px solid ${COLORS.border}`, padding: '12px', borderRadius: '8px', fontSize: '1.1rem', fontWeight: 700, cursor: 'pointer' }}>Trace Why</button>
                        ) : (
                          <motion.div initial={{ opacity: 0, height: 0 }} animate={{ opacity: 1, height: 'auto' }} style={{ background: COLORS.bg, borderRadius: '12px', border: `1px solid ${COLORS.border}`, padding: '24px', display: 'flex', flexDirection: 'column', alignItems: 'center', gap: '16px', fontFamily: '"JetBrains Mono", monospace', fontWeight: 800 }}>
                            <div style={{ fontSize: '1.5rem' }}>score == 82</div>
                            <ArrowDown size={20} color={COLORS.subtext} />
                            <div style={{ fontSize: '1.5rem' }}>82 == 82</div>
                            <ArrowDown size={20} color={COLORS.subtext} />
                            <div style={{ color: COLORS.text, fontSize: '1rem', fontFamily: '"Inter", sans-serif', fontWeight: 500, fontStyle: 'italic' }}>"Both values are exactly equal"</div>
                            <ArrowDown size={20} color={COLORS.subtext} />
                            <div style={{ fontSize: '1.5rem', color: COLORS.green }}>True</div>
                          </motion.div>
                        )}
                      </div>
                    )}
                  </div>
                )}
              </div>
            </motion.div>
          )}

          {/* 10. THIRD CHALLENGE — FALSE RESULT */}
          {c2Trace && (
            <motion.div initial={{ opacity: 0, y: 20 }} animate={{ opacity: 1, y: 0 }}>
              <SectionTitle badge="CHALLENGE 03">The False Result</SectionTitle>
              <div style={{ background: COLORS.panel, borderRadius: '16px', border: `1px solid ${COLORS.border}`, padding: '40px' }}>
                <div style={{ textAlign: 'center', marginBottom: '24px', paddingTop: '10px', fontFamily: '"Inter", sans-serif' }}>`age` currently contains 22.</div>
                
                <div style={{ textAlign: 'center', marginBottom: '24px', paddingTop: '10px', fontFamily: '"Inter", sans-serif' }}>
                  age &lt; 18
                </div>
                
                <div style={{ textAlign: 'center', marginBottom: '24px', paddingTop: '10px', fontFamily: '"Inter", sans-serif' }}>
                  22 &lt; 18 ?
                </div>

                {!c3Pred && c3Pred !== false ? (
                  <div style={{ display: 'flex', gap: '20px', justifyContent: 'center' }}>
                    <button onClick={() => setC3Pred(true)} style={{ flex: 1, maxWidth: '200px', padding: '24px', background: 'rgba(16,185,129,0.1)', border: `2px solid ${COLORS.green}`, borderRadius: '16px', color: COLORS.green, fontSize: '1.5rem', fontWeight: 900, cursor: 'pointer' }}>TRUE</button>
                    <button onClick={() => setC3Pred(false)} style={{ flex: 1, maxWidth: '200px', padding: '24px', background: 'rgba(244,63,94,0.1)', border: `2px solid ${COLORS.red}`, borderRadius: '16px', color: COLORS.red, fontSize: '1.5rem', fontWeight: 900, cursor: 'pointer' }}>FALSE</button>
                  </div>
                ) : (
                  <div style={{ display: 'flex', flexDirection: 'column', alignItems: 'center' }}>
                    <div style={{ fontSize: '0.8rem', fontWeight: 800, color: COLORS.subtext, letterSpacing: '1px', marginBottom: '8px' }}>YOUR PREDICTION</div>
                    <div style={{ padding: '16px 40px', background: c3Pred ? 'rgba(16,185,129,0.1)' : 'rgba(244,63,94,0.1)', border: `2px solid ${c3Pred ? COLORS.green : COLORS.red}`, borderRadius: '12px', color: c3Pred ? COLORS.green : COLORS.red, fontSize: '2rem', fontWeight: 900, marginBottom: '24px' }}>
                      {c3Pred ? 'TRUE' : 'FALSE'}
                    </div>
                    
                    {!c3Run ? (
                      <button onClick={() => { setC3Run(true); if (scores.length === 2) setScores([...scores, c3Pred === false]); }} style={{ background: COLORS.green, color: '#000', border: 'none', padding: '16px 32px', borderRadius: '8px', fontSize: '1.1rem', fontWeight: 800, cursor: 'pointer', display: 'flex', alignItems: 'center', gap: '8px' }}>
                        <Play size={18} fill="#000" /> RUN COMPARISON
                      </button>
                    ) : (
                      <div style={{ width: '100%', maxWidth: '400px' }}>
                        <div style={{ display: 'flex', justifyContent: 'space-between', alignItems: 'center', padding: '16px', background: COLORS.bg, border: `1px solid ${COLORS.border}`, borderRadius: '12px', marginBottom: '24px' }}>
                          <div style={{ fontSize: '0.8rem', color: COLORS.subtext, fontWeight: 800 }}>PYTHON:</div>
                          <div style={{ fontSize: '1.5rem', fontWeight: 800, color: COLORS.red }}>False</div>
                        </div>
                        
                        {!c3Trace ? (
                          <button onClick={() => setC3Trace(true)} style={{ width: '100%', background: COLORS.panel, color: COLORS.text, border: `1px solid ${COLORS.border}`, padding: '12px', borderRadius: '8px', fontSize: '1.1rem', fontWeight: 700, cursor: 'pointer' }}>Trace Why</button>
                        ) : (
                          <motion.div initial={{ opacity: 0, height: 0 }} animate={{ opacity: 1, height: 'auto' }} style={{ background: COLORS.bg, borderRadius: '12px', border: `1px solid ${COLORS.border}`, padding: '24px', display: 'flex', flexDirection: 'column', alignItems: 'center', gap: '16px', fontFamily: '"JetBrains Mono", monospace', fontWeight: 800 }}>
                            <div style={{ fontSize: '1.5rem' }}>age &lt; 18</div>
                            <ArrowDown size={20} color={COLORS.subtext} />
                            <div style={{ fontSize: '1.5rem' }}>22 &lt; 18</div>
                            <ArrowDown size={20} color={COLORS.subtext} />
                            <div style={{ color: COLORS.text, fontSize: '1rem', fontFamily: '"Inter", sans-serif', fontWeight: 500, fontStyle: 'italic' }}>"22 is NOT less than 18"</div>
                            <ArrowDown size={20} color={COLORS.subtext} />
                            <div style={{ fontSize: '1.5rem', color: COLORS.red }}>False</div>
                          </motion.div>
                        )}
                      </div>
                    )}
                  </div>
                )}
              </div>
            </motion.div>
          )}

          {/* 11. FOURTH CHALLENGE — >= */}
          {c3Trace && (
            <motion.div initial={{ opacity: 0, y: 20 }} animate={{ opacity: 1, y: 0 }}>
               <SectionTitle badge="CHALLENGE 04">Greater Than OR Equal To</SectionTitle>
               <div style={{ background: COLORS.panel, borderRadius: '16px', border: `1px solid ${COLORS.border}`, padding: '40px', display: 'flex', flexDirection: 'column', alignItems: 'center' }}>
                 <div style={{ textAlign: 'center', marginBottom: '24px', paddingTop: '10px', fontFamily: '"Inter", sans-serif' }}>
                   age &gt;= 18
                 </div>
                 <div style={{ textAlign: 'center', marginBottom: '24px', paddingTop: '10px', fontFamily: '"Inter", sans-serif' }}>
                   "Greater than OR equal to."
                 </div>
                 
                 <div style={{ display: 'flex', gap: '40px', justifyContent: 'center', marginBottom: '24px', flexWrap: 'wrap' }}>
                   <div style={{ padding: '24px', background: 'rgba(16,185,129,0.1)', border: `2px solid ${COLORS.green}`, borderRadius: '12px', textAlign: 'center', minWidth: '180px' }}>
                     <div style={{ fontSize: '1.5rem', fontFamily: '"JetBrains Mono", monospace', fontWeight: 800, marginBottom: '16px', color: COLORS.text }}>22 &gt; 18</div>
                     <CheckCircle2 size={32} color={COLORS.green} style={{ margin: '0 auto' }} />
                   </div>
                   <div style={{ display: 'flex', alignItems: 'center', fontSize: '1.1rem', fontWeight: 800, color: COLORS.subtext }}>OR</div>
                   <div style={{ padding: '24px', background: 'rgba(244,63,94,0.1)', border: `2px solid ${COLORS.red}`, borderRadius: '12px', textAlign: 'center', minWidth: '180px' }}>
                     <div style={{ fontSize: '1.5rem', fontFamily: '"JetBrains Mono", monospace', fontWeight: 800, marginBottom: '16px', color: COLORS.text }}>22 == 18</div>
                     <XCircle size={32} color={COLORS.red} style={{ margin: '0 auto' }} />
                   </div>
                 </div>

                 <div style={{ fontSize: '1.1rem', color: COLORS.text, marginBottom: '24px' }}>Therefore:</div>
                 <div style={{ padding: '16px 40px', background: COLORS.bg, border: `1px solid ${COLORS.border}`, borderRadius: '12px', fontSize: '2rem', fontFamily: '"JetBrains Mono", monospace', fontWeight: 900, display: 'flex', alignItems: 'center', gap: '20px' }}>
                   22 &gt;= 18 <ArrowRight size={24} color={COLORS.subtext} /> <span style={{ color: COLORS.green }}>True</span>
                 </div>
                 
                 {scores.length === 3 && (
                   <button onClick={() => setScores([...scores, true])} style={{ marginTop: '24px', background: COLORS.purple, color: '#fff', border: 'none', padding: '12px 32px', borderRadius: '8px', fontSize: '1.1rem', fontWeight: 700, cursor: 'pointer' }}>Got it</button>
                 )}
               </div>
            </motion.div>
          )}

          {/* 12. FIFTH CHALLENGE — != and Change Value */}
          {scores.length >= 4 && (
            <motion.div initial={{ opacity: 0, y: 20 }} animate={{ opacity: 1, y: 0 }}>
               <SectionTitle badge="CHALLENGE 05">The Not Equal Operator</SectionTitle>
               <div style={{ background: COLORS.panel, borderRadius: '16px', border: `1px solid ${COLORS.border}`, padding: '40px', display: 'flex', flexDirection: 'column', alignItems: 'center' }}>
                 <div style={{ display: 'flex', alignItems: 'center', gap: '16px', marginBottom: '24px' }}>
                   <div style={{ fontSize: '1.5rem', fontFamily: '"JetBrains Mono", monospace', fontWeight: 800 }}>age =</div>
                   <input type="number" value={c5Age} onChange={(e) => setC5Age(Number(e.target.value))} style={{ background: COLORS.bg, border: `2px solid ${COLORS.blue}`, color: COLORS.text, padding: '12px', borderRadius: '8px', fontSize: '1.5rem', fontFamily: '"JetBrains Mono", monospace', width: '100px', textAlign: 'center' }} />
                 </div>
                 
                 <div style={{ fontSize: '2.5rem', fontFamily: '"JetBrains Mono", monospace', fontWeight: 900, marginBottom: '20px' }}>
                   age != 18
                 </div>
                 <div style={{ fontSize: '1.5rem', fontFamily: '"JetBrains Mono", monospace', fontWeight: 800, color: COLORS.purple, marginBottom: '16px' }}>
                   {c5Age} != 18 ?
                 </div>
                 <div style={{ fontSize: '1.1rem', color: COLORS.subtext, fontStyle: 'italic', marginBottom: '24px' }}>
                   "Are these values different?"
                 </div>

                 {!c5Pred && c5Pred !== false ? (
                  <div style={{ display: 'flex', gap: '20px', justifyContent: 'center', width: '100%', maxWidth: '400px' }}>
                    <button onClick={() => { setC5Pred(true); if (scores.length===4) setScores([...scores, (c5Age !== 18) === true]); }} style={{ flex: 1, padding: '24px', background: 'rgba(16,185,129,0.1)', border: `2px solid ${COLORS.green}`, borderRadius: '16px', color: COLORS.green, fontSize: '1.5rem', fontWeight: 900, cursor: 'pointer' }}>TRUE</button>
                    <button onClick={() => { setC5Pred(false); if (scores.length===4) setScores([...scores, (c5Age !== 18) === false]); }} style={{ flex: 1, padding: '24px', background: 'rgba(244,63,94,0.1)', border: `2px solid ${COLORS.red}`, borderRadius: '16px', color: COLORS.red, fontSize: '1.5rem', fontWeight: 900, cursor: 'pointer' }}>FALSE</button>
                  </div>
                ) : (
                  <div style={{ display: 'flex', flexDirection: 'column', alignItems: 'center' }}>
                     <div style={{ fontSize: '3rem', fontFamily: '"JetBrains Mono", monospace', fontWeight: 900, color: c5Age !== 18 ? COLORS.green : COLORS.red }}>
                       {c5Age !== 18 ? 'True' : 'False'}
                     </div>
                     <div style={{ marginTop: '24px', color: COLORS.subtext }}>Try changing `age` to 18 to see the result change dynamically!</div>
                     <button onClick={() => setC5Pred(null)} style={{ marginTop: '16px', background: 'transparent', color: COLORS.blue, border: 'none', cursor: 'pointer', textDecoration: 'underline' }}>Predict Again</button>
                  </div>
                )}
               </div>
            </motion.div>
          )}

          {/* 13. COMPARISON MACHINE (PLAYGROUND) */}
          {scores.length >= 5 && (
            <motion.div initial={{ opacity: 0, y: 20 }} animate={{ opacity: 1, y: 0 }}>
              <SectionTitle badge="PLAYGROUND">Build Your Own Comparison</SectionTitle>
              <div style={{ background: COLORS.panel, borderRadius: '16px', border: `1px solid ${COLORS.border}`, padding: '40px', display: 'flex', flexDirection: 'column', alignItems: 'center' }}>
                <div style={{ display: 'flex', gap: '20px', alignItems: 'center', justifyContent: 'center', marginBottom: '24px', flexWrap: 'wrap' }}>
                  <div style={{ display: 'flex', flexDirection: 'column', gap: '8px', alignItems: 'center' }}>
                    <label style={{ color: COLORS.subtext, fontSize: '0.8rem', fontWeight: 800 }}>VALUE A</label>
                    <input type="number" value={playA} onChange={(e) => {setPlayA(Number(e.target.value)); setPlayPred(null); setPlayRun(false);}} style={{ padding: '16px', background: COLORS.bg, border: `1px solid ${COLORS.border}`, borderRadius: '8px', color: COLORS.text, fontSize: '1.5rem', fontFamily: '"JetBrains Mono", monospace', width: '120px', textAlign: 'center' }} />
                  </div>
                  
                  <div style={{ display: 'flex', flexDirection: 'column', gap: '8px', alignItems: 'center' }}>
                    <label style={{ color: COLORS.subtext, fontSize: '0.8rem', fontWeight: 800 }}>OPERATOR</label>
                    <select value={playOp} onChange={(e) => {setPlayOp(e.target.value); setPlayPred(null); setPlayRun(false);}} style={{ padding: '16px', background: COLORS.bg, border: `1px solid ${COLORS.border}`, borderRadius: '8px', color: COLORS.amber, fontSize: '1.5rem', fontFamily: '"JetBrains Mono", monospace', outline: 'none' }}>
                      <option value=">">&gt;</option>
                      <option value="<">&lt;</option>
                      <option value=">=">&gt;=</option>
                      <option value="<=">&lt;=</option>
                      <option value="==">==</option>
                      <option value="!=">!=</option>
                    </select>
                  </div>

                  <div style={{ display: 'flex', flexDirection: 'column', gap: '8px', alignItems: 'center' }}>
                    <label style={{ color: COLORS.subtext, fontSize: '0.8rem', fontWeight: 800 }}>VALUE B</label>
                    <input type="number" value={playB} onChange={(e) => {setPlayB(Number(e.target.value)); setPlayPred(null); setPlayRun(false);}} style={{ padding: '16px', background: COLORS.bg, border: `1px solid ${COLORS.border}`, borderRadius: '8px', color: COLORS.text, fontSize: '1.5rem', fontFamily: '"JetBrains Mono", monospace', width: '120px', textAlign: 'center' }} />
                  </div>
                </div>

                <div style={{ fontSize: '2rem', fontFamily: '"JetBrains Mono", monospace', fontWeight: 900, marginBottom: '32px' }}>
                  {playA} <span style={{ color: COLORS.amber }}>{playOp}</span> {playB}
                </div>

                {!playPred && playPred !== false ? (
                  <div style={{ display: 'flex', flexDirection: 'column', alignItems: 'center' }}>
                    <div style={{ fontSize: '0.9rem', color: COLORS.subtext, fontWeight: 800, letterSpacing: '1px', marginBottom: '16px' }}>PREDICT</div>
                    <div style={{ display: 'flex', gap: '16px' }}>
                      <button onClick={() => setPlayPred(true)} style={{ padding: '16px 40px', background: 'rgba(16,185,129,0.1)', border: `2px solid ${COLORS.green}`, borderRadius: '12px', color: COLORS.green, fontSize: '1.1rem', fontWeight: 800, cursor: 'pointer' }}>○ True</button>
                      <button onClick={() => setPlayPred(false)} style={{ padding: '16px 40px', background: 'rgba(244,63,94,0.1)', border: `2px solid ${COLORS.red}`, borderRadius: '12px', color: COLORS.red, fontSize: '1.1rem', fontWeight: 800, cursor: 'pointer' }}>○ False</button>
                    </div>
                  </div>
                ) : !playRun ? (
                  <button onClick={() => setPlayRun(true)} style={{ background: COLORS.green, color: '#000', border: 'none', padding: '16px 32px', borderRadius: '8px', fontSize: '1.1rem', fontWeight: 800, cursor: 'pointer' }}>CHECK WITH PYTHON</button>
                ) : (
                  <div style={{ display: 'flex', flexDirection: 'column', alignItems: 'center', gap: '16px', fontFamily: '"JetBrains Mono", monospace', fontWeight: 900 }}>
                    <div style={{ fontSize: '2rem' }}>{playA} {playOp} {playB}</div>
                    <ArrowDown size={24} color={COLORS.subtext} />
                    {(() => {
                      let res = false;
                      if (playOp === '>') res = playA > playB;
                      if (playOp === '<') res = playA < playB;
                      if (playOp === '>=') res = playA >= playB;
                      if (playOp === '<=') res = playA <= playB;
                      if (playOp === '==') res = playA === playB;
                      if (playOp === '!=') res = playA !== playB;
                      return <div style={{ fontSize: '3rem', color: res ? COLORS.green : COLORS.red }}>{res ? 'True' : 'False'}</div>;
                    })()}
                  </div>
                )}
              </div>
            </motion.div>
          )}

          {/* 17. QUICK PREDICTION ROUND */}
          {scores.length >= 5 && (
            <motion.div initial={{ opacity: 0, y: 20 }} animate={{ opacity: 1, y: 0 }}>
              <SectionTitle badge="RAPID FIRE">Quick Prediction Round</SectionTitle>
              <div style={{ background: COLORS.panel, borderRadius: '16px', border: `1px solid ${COLORS.border}`, padding: '40px' }}>
                <div style={{ display: 'flex', gap: '40px', justifyContent: 'center', marginBottom: '24px', fontFamily: '"JetBrains Mono", monospace', fontSize: '1.5rem', fontWeight: 800 }}>
                  <div style={{ padding: '12px 24px', background: COLORS.bg, borderRadius: '8px', border: `1px solid ${COLORS.border}` }}>x = 10</div>
                  <div style={{ padding: '12px 24px', background: COLORS.bg, borderRadius: '8px', border: `1px solid ${COLORS.border}` }}>y = 20</div>
                </div>

                <div style={{ display: 'flex', flexDirection: 'column', gap: '20px', marginBottom: '24px' }}>
                  {[
                    { label: 'x < y', val: q1, set: setQ1 },
                    { label: 'x == 10', val: q2, set: setQ2 },
                    { label: 'y != 10', val: q3, set: setQ3 },
                    { label: 'x >= y', val: q4, set: setQ4 },
                  ].map((q, i) => (
                    <div key={i} style={{ display: 'flex', justifyContent: 'space-between', alignItems: 'center', padding: '16px 24px', background: COLORS.bg, border: `1px solid ${COLORS.border}`, borderRadius: '12px', flexWrap: 'wrap', gap: '16px' }}>
                      <div style={{ fontFamily: '"JetBrains Mono", monospace', fontSize: '1.5rem', fontWeight: 800 }}>{q.label}</div>
                      {!qRun ? (
                        <div style={{ display: 'flex', gap: '12px' }}>
                          <button onClick={() => q.set(true)} style={{ padding: '8px 24px', background: q.val === true ? 'rgba(16,185,129,0.2)' : COLORS.panel, border: `1px solid ${q.val === true ? COLORS.green : COLORS.border}`, color: q.val === true ? COLORS.green : COLORS.text, borderRadius: '6px', fontWeight: 700, cursor: 'pointer' }}>TRUE</button>
                          <button onClick={() => q.set(false)} style={{ padding: '8px 24px', background: q.val === false ? 'rgba(244,63,94,0.2)' : COLORS.panel, border: `1px solid ${q.val === false ? COLORS.red : COLORS.border}`, color: q.val === false ? COLORS.red : COLORS.text, borderRadius: '6px', fontWeight: 700, cursor: 'pointer' }}>FALSE</button>
                        </div>
                      ) : (
                        <div style={{ display: 'flex', gap: '20px', alignItems: 'center' }}>
                          <div style={{ fontSize: '0.8rem', color: COLORS.subtext }}>PRED: {q.val ? 'True' : 'False'}</div>
                          <div style={{ fontFamily: '"JetBrains Mono", monospace', fontSize: '1.5rem', fontWeight: 800, color: (i===3 ? false : true) ? COLORS.green : COLORS.red }}>{(i===3 ? false : true) ? 'True' : 'False'}</div>
                        </div>
                      )}
                    </div>
                  ))}
                </div>

                {!qRun && (
                  <div style={{ display: 'flex', justifyContent: 'center' }}>
                    <button 
                      onClick={() => setQRun(true)}
                      disabled={q1 === null || q2 === null || q3 === null || q4 === null}
                      style={{ background: COLORS.green, color: '#000', border: 'none', padding: '16px 40px', borderRadius: '8px', fontSize: '1.1rem', fontWeight: 800, cursor: (q1 === null || q2 === null || q3 === null || q4 === null) ? 'not-allowed' : 'pointer', opacity: (q1 === null || q2 === null || q3 === null || q4 === null) ? 0.5 : 1 }}
                    >
                      RUN ALL
                    </button>
                  </div>
                )}
                
                {qRun && (
                  <div style={{ background: '#000', borderRadius: '12px', border: `1px solid ${COLORS.border}`, padding: '24px', fontFamily: '"JetBrains Mono", monospace', fontSize: '1.1rem', marginTop: '20px' }}>
                    <div style={{ color: COLORS.subtext, marginBottom: '16px' }}>$ python rapid_fire.py</div>
                    <div style={{ color: COLORS.green }}>True</div>
                    <div style={{ color: COLORS.green }}>True</div>
                    <div style={{ color: COLORS.green }}>True</div>
                    <div style={{ color: COLORS.red }}>False</div>
                  </div>
                )}
              </div>
            </motion.div>
          )}

          {/* 14. VISUAL BOOLEAN OUTPUT & 19. MENTAL MODEL */}
          {qRun && (
            <motion.div initial={{ opacity: 0, y: 20 }} animate={{ opacity: 1, y: 0 }}>
              <SectionTitle badge="THE MENTAL MODEL">Expression → Question → Answer</SectionTitle>
              <div style={{ background: COLORS.panel, borderRadius: '16px', border: `1px solid ${COLORS.border}`, padding: '40px', display: 'flex', flexDirection: 'column', alignItems: 'center', gap: '20px' }}>
                <div style={{ fontSize: '0.8rem', color: COLORS.subtext, fontWeight: 800, letterSpacing: '1px' }}>EXPRESSION</div>
                <div style={{ fontSize: '1.5rem', fontFamily: '"JetBrains Mono", monospace', fontWeight: 800, color: COLORS.text }}>x &lt; y</div>
                <ArrowDown size={24} color={COLORS.subtext} />
                <div style={{ fontSize: '0.8rem', color: COLORS.subtext, fontWeight: 800, letterSpacing: '1px' }}>QUESTION</div>
                <div style={{ fontSize: '1.1rem', fontStyle: 'italic', color: COLORS.text }}>"Is x less than y?"</div>
                <ArrowDown size={24} color={COLORS.subtext} />
                <div style={{ fontSize: '0.8rem', color: COLORS.subtext, fontWeight: 800, letterSpacing: '1px' }}>VALUES</div>
                <div style={{ display: 'flex', gap: '16px', fontFamily: '"JetBrains Mono", monospace', fontWeight: 800 }}>
                  <span style={{ color: COLORS.blue }}>x = 10</span> <span style={{ color: COLORS.blue }}>y = 20</span>
                </div>
                <ArrowDown size={24} color={COLORS.subtext} />
                <div style={{ fontSize: '0.8rem', color: COLORS.subtext, fontWeight: 800, letterSpacing: '1px' }}>REAL QUESTION</div>
                <div style={{ fontSize: '1.5rem', fontFamily: '"JetBrains Mono", monospace', fontWeight: 800, color: COLORS.purple }}>10 &lt; 20 ?</div>
                <ArrowDown size={24} color={COLORS.subtext} />
                <div style={{ fontSize: '0.8rem', color: COLORS.subtext, fontWeight: 800, letterSpacing: '1px' }}>BOOLEAN ANSWER</div>
                <div style={{ fontSize: '2rem', fontFamily: '"JetBrains Mono", monospace', fontWeight: 900, color: COLORS.green }}>True</div>
                <ArrowDown size={24} color={COLORS.subtext} />
                <div style={{ fontSize: '0.8rem', color: COLORS.subtext, fontWeight: 800, letterSpacing: '1px' }}>TYPE</div>
                <div style={{ padding: '8px 24px', background: 'rgba(168,85,247,0.1)', border: `1px solid ${COLORS.purple}`, borderRadius: '8px', color: COLORS.purple, fontFamily: '"JetBrains Mono", monospace', fontWeight: 800 }}>bool</div>
              </div>
            </motion.div>
          )}

          {/* 20. COMMON BEGINNER MISTAKE */}
          {qRun && (
            <motion.div initial={{ opacity: 0, y: 20 }} animate={{ opacity: 1, y: 0 }}>
              <div style={{ background: 'rgba(245,158,11,0.05)', borderRadius: '16px', border: `1px solid rgba(245,158,11,0.3)`, padding: '30px' }}>
                <div style={{ display: 'flex', alignItems: 'center', gap: '12px', color: COLORS.amber, fontSize: '1.1rem', fontWeight: 900, letterSpacing: '1px', marginBottom: '20px' }}>
                  <AlertTriangle size={24} /> DON'T CONFUSE: = and ==
                </div>
                <div style={{ display: 'flex', gap: '40px', flexWrap: 'wrap' }}>
                  <div style={{ flex: 1 }}>
                    <div style={{ fontFamily: '"JetBrains Mono", monospace', fontSize: '1.5rem', fontWeight: 800, marginBottom: '12px' }}>age <span style={{ color: COLORS.amber }}>=</span> 22</div>
                    <div style={{ display: 'flex', alignItems: 'center', gap: '12px', color: COLORS.text, fontWeight: 700 }}><ArrowRight size={20} color={COLORS.subtext} /> STORE</div>
                  </div>
                  <div style={{ flex: 1 }}>
                    <div style={{ fontFamily: '"JetBrains Mono", monospace', fontSize: '1.5rem', fontWeight: 800, marginBottom: '12px' }}>age <span style={{ color: COLORS.amber }}>==</span> 22</div>
                    <div style={{ display: 'flex', alignItems: 'center', gap: '12px', color: COLORS.text, fontWeight: 700 }}><ArrowRight size={20} color={COLORS.subtext} /> ASK</div>
                  </div>
                </div>
              </div>
            </motion.div>
          )}

          {/* 22. FINAL CHALLENGE */}
          {qRun && (
            <motion.div initial={{ opacity: 0, y: 20 }} animate={{ opacity: 1, y: 0 }}>
              <SectionTitle badge="THE FINAL TEST">Final Challenge</SectionTitle>
              <div style={{ background: COLORS.panel, borderRadius: '16px', border: `1px solid ${COLORS.border}`, padding: '40px' }}>
                <div style={{ display: 'flex', gap: '40px', justifyContent: 'center', marginBottom: '24px', fontFamily: '"JetBrains Mono", monospace', fontSize: '1.5rem', fontWeight: 800 }}>
                  <div style={{ padding: '12px 24px', background: COLORS.bg, borderRadius: '8px', border: `1px solid ${COLORS.border}` }}>age = 17</div>
                  <div style={{ padding: '12px 24px', background: COLORS.bg, borderRadius: '8px', border: `1px solid ${COLORS.border}` }}>score = 85</div>
                </div>

                <div style={{ display: 'flex', flexDirection: 'column', gap: '20px', marginBottom: '24px' }}>
                  {[
                    { label: 'age >= 18', val: f1, set: setF1 },
                    { label: 'score >= 80', val: f2, set: setF2 },
                    { label: 'age == 17', val: f3, set: setF3 },
                    { label: 'score != 85', val: f4, set: setF4 },
                  ].map((f, i) => (
                    <div key={i} style={{ display: 'flex', justifyContent: 'space-between', alignItems: 'center', padding: '16px 24px', background: COLORS.bg, border: `1px solid ${COLORS.border}`, borderRadius: '12px', flexWrap: 'wrap', gap: '16px' }}>
                      <div style={{ fontFamily: '"JetBrains Mono", monospace', fontSize: '1.5rem', fontWeight: 800 }}>{f.label}</div>
                      {!fRun ? (
                        <div style={{ display: 'flex', gap: '12px' }}>
                          <button onClick={() => f.set(true)} style={{ padding: '8px 24px', background: f.val === true ? 'rgba(16,185,129,0.2)' : COLORS.panel, border: `1px solid ${f.val === true ? COLORS.green : COLORS.border}`, color: f.val === true ? COLORS.green : COLORS.text, borderRadius: '6px', fontWeight: 700, cursor: 'pointer' }}>TRUE</button>
                          <button onClick={() => f.set(false)} style={{ padding: '8px 24px', background: f.val === false ? 'rgba(244,63,94,0.2)' : COLORS.panel, border: `1px solid ${f.val === false ? COLORS.red : COLORS.border}`, color: f.val === false ? COLORS.red : COLORS.text, borderRadius: '6px', fontWeight: 700, cursor: 'pointer' }}>FALSE</button>
                        </div>
                      ) : (
                        <div style={{ display: 'flex', gap: '20px', alignItems: 'center' }}>
                          <div style={{ fontSize: '0.8rem', color: COLORS.subtext }}>PRED: {f.val ? 'True' : 'False'}</div>
                          <div style={{ fontFamily: '"JetBrains Mono", monospace', fontSize: '1.5rem', fontWeight: 800, color: (i===0 || i===3 ? false : true) ? COLORS.green : COLORS.red }}>{(i===0 || i===3 ? false : true) ? 'True' : 'False'}</div>
                        </div>
                      )}
                    </div>
                  ))}
                </div>

                {!fRun && (
                  <div style={{ display: 'flex', justifyContent: 'center' }}>
                    <button 
                      onClick={() => setFRun(true)}
                      disabled={f1 === null || f2 === null || f3 === null || f4 === null}
                      style={{ background: COLORS.green, color: '#000', border: 'none', padding: '16px 40px', borderRadius: '8px', fontSize: '1.1rem', fontWeight: 800, cursor: (f1 === null || f2 === null || f3 === null || f4 === null) ? 'not-allowed' : 'pointer', opacity: (f1 === null || f2 === null || f3 === null || f4 === null) ? 0.5 : 1 }}
                    >
                      RUN FINAL CHECK
                    </button>
                  </div>
                )}
              </div>
            </motion.div>
          )}

          {/* 23. FINAL EXPLANATION */}
          {fRun && (
            <motion.div initial={{ opacity: 0, y: 20 }} animate={{ opacity: 1, y: 0 }} style={{ marginBottom: '80px' }}>
              <div style={{ background: COLORS.bg, borderRadius: '16px', border: `1px solid ${COLORS.border}`, padding: '40px' }}>
                <h3 style={{ fontSize: '1.5rem', fontWeight: 800, marginBottom: '24px' }}>WHAT YOU LEARNED</h3>
                <ol style={{ fontSize: '1.1rem', color: COLORS.text, lineHeight: 1.8, display: 'flex', flexDirection: 'column', gap: '12px', paddingLeft: '24px' }}>
                  <li>A comparison asks Python a question.</li>
                  <li>Python evaluates the two values.</li>
                  <li>The result is `True` or `False`.</li>
                  <li>That result is a Boolean value.</li>
                  <li>You can store the Boolean in a variable.</li>
                  <li>Changing the input can change the result.</li>
                </ol>
                
                <div style={{ marginTop: '40px', paddingTop: '10px', borderTop: `1px solid ${COLORS.border}` }}>
                  <p style={{ fontSize: '1.1rem', marginBottom: '16px' }}>If Python sees `age &gt; 18`, what question is it actually asking?</p>
                  {/* [AI_INPUT_BOX_TRIGGER] Remove this line and the line below if you do not want an input box here */}
                  <div style={{ color: COLORS.subtext, fontStyle: 'italic' }}>Explain it in your own words.</div>
                </div>
              </div>
            </motion.div>
          )}

        </div>
      </div>
    </div>
  );
};

export default ComparisonPredictionLab;
