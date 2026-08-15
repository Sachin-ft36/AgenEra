import React, { useState } from 'react';
import { motion, AnimatePresence } from 'framer-motion';
import { Play, ArrowDown, ArrowRight, Terminal as TerminalIcon, XCircle, CheckCircle2, Search, BookOpen, AlertCircle, HelpCircle, Activity, CheckSquare } from 'lucide-react';

const COLORS = {
  blue: '#3b82f6', // execution/trace
  green: '#10b981', // correct/match
  amber: '#f59e0b', // prediction
  purple: '#a855f7', // primary
  red: '#f43f5e', // error/guess
  bg: '#09090b', // near black
  panel: '#18181b', // graphite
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

const PipelineStep = ({ num, title, desc, icon: Icon, active }: { num: string, title: string, desc: string, icon: any, active?: boolean }) => (
  <div style={{ display: 'flex', flexDirection: 'column', alignItems: 'center', gap: '12px', width: '120px', opacity: active ? 1 : 0.4, transition: 'opacity 0.3s' }}>
    <div style={{ width: '48px', height: '48px', borderRadius: '12px', background: active ? 'rgba(168,85,247,0.1)' : COLORS.bg, border: `2px solid ${active ? COLORS.purple : COLORS.border}`, display: 'flex', alignItems: 'center', justifyContent: 'center', color: active ? COLORS.purple : COLORS.subtext }}>
      <Icon size={24} />
    </div>
    <div style={{ textAlign: 'center' }}>
      <div style={{ fontSize: '0.7rem', fontWeight: 900, color: COLORS.subtext, letterSpacing: '1px' }}>{num}</div>
      <div style={{ fontSize: '0.85rem', fontWeight: 800, color: active ? COLORS.purple : COLORS.text, margin: '4px 0' }}>{title}</div>
      <div style={{ fontSize: '0.75rem', color: COLORS.subtext, lineHeight: 1.2 }}>{desc}</div>
    </div>
  </div>
);

const PredictExpressionLab = () => {
  const [step, setStep] = useState(0);

  return (
    <div style={{ maxWidth: '900px', margin: '0 auto', fontFamily: '"Inter", sans-serif', color: COLORS.text }}>

      {/* 1. HERO */}
      <div style={{ textAlign: 'center', marginBottom: '24px', paddingTop: '10px', fontFamily: '"Inter", sans-serif' }}>
        <div className="text-[#94a3b8] text-sm font-extrabold tracking-widest mb-4 uppercase">
          SECTION 03
        </div>
        <h1 style={{ fontSize: '2.25rem', fontWeight: 900, letterSpacing: '-1.5px', marginTop: 0, marginBottom: '16px', color: '#f8fafc', lineHeight: 1.2, fontFamily: '"Inter", sans-serif' }}>
          Predict the Expression
        </h1>
        <p style={{ fontSize: '1.1rem', color: COLORS.purple, fontStyle: 'italic', maxWidth: '600px', margin: '0 auto', fontWeight: 600 }}>
          "Learn to predict what Python will do before Python does it."
        </p>
        <div style={{ marginTop: '30px', padding: '24px', background: COLORS.panel, borderRadius: '16px', border: `1px solid ${COLORS.border}`, maxWidth: '700px', margin: '30px auto 0 auto' }}>
          <p style={{ fontSize: '1.1rem', margin: 0, lineHeight: 1.6, color: COLORS.subtext }}>
            Good programmers do not always run code immediately. First, they build a <span style={{ color: COLORS.amber, fontWeight: 700 }}>prediction</span> in their head. Then they run the program and <span style={{ color: COLORS.green, fontWeight: 700 }}>compare</span> the result with their prediction.
          </p>
        </div>
      </div>

      {/* 2. MAIN LEARNING LOOP */}
      <div style={{ background: COLORS.panel, padding: '60px 40px', borderRadius: '24px', border: `1px solid ${COLORS.border}`, marginBottom: '24px' }}>
        <h3 style={{ textAlign: 'center', color: COLORS.text, margin: '0 0 40px 0', fontSize: '1.1rem', letterSpacing: '1px' }}>THE ENGINEERING REASONING LOOP</h3>
        <div style={{ display: 'flex', justifyContent: 'space-between', alignItems: 'flex-start', flexWrap: 'wrap', gap: '20px' }}>
          <PipelineStep num="01" title="READ" desc="Look at the complete expression." icon={BookOpen} active={step >= 0} />
          <div style={{ alignSelf: 'center', color: COLORS.border }}><ArrowRight size={20} /></div>
          <PipelineStep num="02" title="FIND PARTS" desc="Identify numbers, operators and parentheses." icon={Search} active={step >= 0} />
          <div style={{ alignSelf: 'center', color: COLORS.border }}><ArrowRight size={20} /></div>
          <PipelineStep num="03" title="PREDICT" desc="Decide what happens first." icon={HelpCircle} active={step >= 0} />
          <div style={{ alignSelf: 'center', color: COLORS.border }}><ArrowRight size={20} /></div>
          <PipelineStep num="04" title="RUN" desc="Let Python execute it." icon={Play} active={step >= 0} />
          <div style={{ alignSelf: 'center', color: COLORS.border }}><ArrowRight size={20} /></div>
          <PipelineStep num="05" title="TRACE" desc="Follow actual evaluation order." icon={Activity} active={step >= 0} />
          <div style={{ alignSelf: 'center', color: COLORS.border }}><ArrowRight size={20} /></div>
          <PipelineStep num="06" title="COMPARE" desc="Prediction vs reality." icon={CheckSquare} active={step >= 0} />
        </div>
      </div>

      {/* 3. WHAT DOES PREDICT MEAN */}
      <SectionTitle>Prediction does NOT mean guessing.</SectionTitle>
      <div style={{ display: 'flex', gap: '30px', flexWrap: 'wrap', marginBottom: '80px' }}>
        <div style={{ flex: 1, minWidth: '300px', background: 'rgba(244,63,94,0.05)', borderRadius: '16px', border: `1px solid rgba(244,63,94,0.2)`, padding: '40px', display: 'flex', flexDirection: 'column', alignItems: 'center', gap: '20px', textAlign: 'center' }}>
          <div style={{ display: 'flex', alignItems: 'center', gap: '12px', color: COLORS.red, fontSize: '1.1rem', fontWeight: 800, letterSpacing: '1px' }}>
            <XCircle size={28} /> GUESS
          </div>
          <p style={{ fontSize: '1.1rem', fontStyle: 'italic', margin: 0, color: COLORS.text }}>"I think the answer is 20."</p>
        </div>

        <div style={{ flex: 1, minWidth: '300px', background: 'rgba(16,185,129,0.05)', borderRadius: '16px', border: `1px solid rgba(16,185,129,0.3)`, padding: '40px', display: 'flex', flexDirection: 'column', alignItems: 'center', gap: '20px', textAlign: 'center' }}>
          <div style={{ display: 'flex', alignItems: 'center', gap: '12px', color: COLORS.green, fontSize: '1.1rem', fontWeight: 800, letterSpacing: '1px' }}>
            <CheckCircle2 size={28} /> PREDICTION
          </div>
          <p style={{ fontSize: '1.1rem', fontStyle: 'italic', margin: 0, color: COLORS.text }}>"I think `2 + 3` happens first because it is inside parentheses."</p>
        </div>

        <div style={{ width: '100%', textAlign: 'center', padding: '24px', background: COLORS.panel, borderRadius: '12px', border: `1px solid ${COLORS.border}`, fontSize: '1.3rem', fontWeight: 800, display: 'flex', justifyContent: 'center', gap: '16px', flexWrap: 'wrap' }}>
          <span style={{ color: COLORS.text }}>Prediction</span>
          <span style={{ color: COLORS.subtext }}>=</span>
          <span style={{ color: COLORS.amber }}>Reason</span>
          <span style={{ color: COLORS.subtext }}>+</span>
          <span style={{ color: COLORS.green }}>Expected Result</span>
        </div>
      </div>

      {/* 4. REAL PYTHON TERMINAL (PAUSED) */}
      <SectionTitle badge="THE CHALLENGE">Here is the code we need to read.</SectionTitle>
      <div style={{ background: '#000', borderRadius: '12px', border: `1px solid ${COLORS.border}`, overflow: 'hidden', marginBottom: '20px' }}>
        <div style={{ background: '#111', padding: '12px 20px', display: 'flex', justifyContent: 'space-between', alignItems: 'center', borderBottom: `1px solid ${COLORS.border}` }}>
          <div style={{ display: 'flex', alignItems: 'center', gap: '8px', color: COLORS.subtext, fontSize: '0.85rem', fontFamily: '"JetBrains Mono", monospace' }}>
            <TerminalIcon size={16} /> predict_expression.py
          </div>
        </div>
        <div style={{ padding: '30px', fontFamily: '"JetBrains Mono", monospace', fontSize: '1.3rem', color: '#e2e8f0', display: 'flex', flexDirection: 'column', gap: '16px' }}>
          <div><span style={{ color: COLORS.blue }}>a</span> = <span style={{ color: COLORS.text }}>2</span> <span style={{ color: COLORS.amber }}>+</span> <span style={{ color: COLORS.text }}>3</span> <span style={{ color: COLORS.amber }}>*</span> <span style={{ color: COLORS.text }}>4</span></div>
          <div><span style={{ color: COLORS.blue }}>b</span> = <span style={{ color: COLORS.purple }}>(</span><span style={{ color: COLORS.text }}>2</span> <span style={{ color: COLORS.amber }}>+</span> <span style={{ color: COLORS.text }}>3</span><span style={{ color: COLORS.purple }}>)</span> <span style={{ color: COLORS.amber }}>*</span> <span style={{ color: COLORS.text }}>4</span></div>
          <div><span style={{ color: COLORS.blue }}>c</span> = <span style={{ color: COLORS.text }}>20</span> <span style={{ color: COLORS.amber }}>-</span> <span style={{ color: COLORS.text }}>6</span> <span style={{ color: COLORS.amber }}>/</span> <span style={{ color: COLORS.text }}>2</span></div>
          <div><span style={{ color: COLORS.blue }}>d</span> = <span style={{ color: COLORS.purple }}>(</span><span style={{ color: COLORS.text }}>20</span> <span style={{ color: COLORS.amber }}>-</span> <span style={{ color: COLORS.text }}>6</span><span style={{ color: COLORS.purple }}>)</span> <span style={{ color: COLORS.amber }}>/</span> <span style={{ color: COLORS.text }}>2</span></div>
        </div>
      </div>

      <div style={{ display: 'flex', flexDirection: 'column', alignItems: 'center', gap: '16px', marginBottom: '80px' }}>
        <div style={{ color: COLORS.subtext, fontSize: '1.1rem', fontWeight: 600 }}>Stop here. Do not run the code yet.</div>
        <div style={{ padding: '12px 32px', background: 'rgba(245,158,11,0.1)', color: COLORS.amber, border: `2px solid ${COLORS.amber}`, borderRadius: '999px', fontSize: '1rem', fontWeight: 800, display: 'flex', alignItems: 'center', gap: '12px', letterSpacing: '2px' }}>
          <AlertCircle size={20} /> PAUSE BEFORE RUNNING
        </div>
      </div>

      {/* 5. EXPRESSION 01 */}
      <AnimatePresence>
        {step >= 0 && (
          <motion.div initial={{ opacity: 0, y: 20 }} animate={{ opacity: 1, y: 0 }} style={{ marginBottom: '24px' }}>
            <SectionTitle badge="GUIDED">5. Expression 01</SectionTitle>
            <div style={{ background: COLORS.panel, borderRadius: '16px', border: `1px solid ${COLORS.border}`, padding: '40px', display: 'flex', flexDirection: 'column', alignItems: 'center' }}>
              <div style={{ fontSize: '2.5rem', fontFamily: '"JetBrains Mono", monospace', fontWeight: 800, marginBottom: '24px' }}>
                <span style={{ color: COLORS.blue }}>a</span> = 2 + 3 * 4
              </div>

              <div style={{ display: 'flex', gap: '20px', flexWrap: 'wrap', justifyContent: 'center', marginBottom: '24px' }}>
                <div style={{ display: 'flex', flexDirection: 'column', alignItems: 'center', gap: '8px' }}>
                  <div style={{ fontSize: '0.8rem', color: COLORS.subtext, fontWeight: 700, letterSpacing: '1px' }}>VALUE</div>
                  <div style={{ fontSize: '1.5rem', fontFamily: '"JetBrains Mono", monospace', fontWeight: 800 }}>2</div>
                </div>
                <div style={{ display: 'flex', flexDirection: 'column', alignItems: 'center', gap: '8px' }}>
                  <div style={{ fontSize: '0.8rem', color: COLORS.amber, fontWeight: 700, letterSpacing: '1px' }}>OPERATOR</div>
                  <div style={{ fontSize: '1.5rem', fontFamily: '"JetBrains Mono", monospace', fontWeight: 800, color: COLORS.amber }}>+</div>
                </div>
                <div style={{ display: 'flex', flexDirection: 'column', alignItems: 'center', gap: '8px' }}>
                  <div style={{ fontSize: '0.8rem', color: COLORS.subtext, fontWeight: 700, letterSpacing: '1px' }}>VALUE</div>
                  <div style={{ fontSize: '1.5rem', fontFamily: '"JetBrains Mono", monospace', fontWeight: 800 }}>3</div>
                </div>
                <div style={{ display: 'flex', flexDirection: 'column', alignItems: 'center', gap: '8px' }}>
                  <div style={{ fontSize: '0.8rem', color: COLORS.amber, fontWeight: 700, letterSpacing: '1px' }}>OPERATOR</div>
                  <div style={{ fontSize: '1.5rem', fontFamily: '"JetBrains Mono", monospace', fontWeight: 800, color: COLORS.amber }}>*</div>
                </div>
                <div style={{ display: 'flex', flexDirection: 'column', alignItems: 'center', gap: '8px' }}>
                  <div style={{ fontSize: '0.8rem', color: COLORS.subtext, fontWeight: 700, letterSpacing: '1px' }}>VALUE</div>
                  <div style={{ fontSize: '1.5rem', fontFamily: '"JetBrains Mono", monospace', fontWeight: 800 }}>4</div>
                </div>
              </div>

              <div style={{ fontSize: '1.1rem', color: COLORS.text, marginBottom: '24px' }}>What will Python evaluate first?</div>

              <div style={{ padding: '16px 24px', background: 'rgba(59,130,246,0.1)', border: `1px solid rgba(59,130,246,0.3)`, borderRadius: '12px', color: COLORS.blue, fontWeight: 700, marginBottom: '30px' }}>
                Multiplication happens before addition.
              </div>

              <div style={{ display: 'flex', flexDirection: 'column', alignItems: 'center', gap: '16px', fontFamily: '"JetBrains Mono", monospace', fontSize: '1.5rem', fontWeight: 800 }}>
                <div>2 + <span style={{ color: COLORS.blue }}>3 * 4</span></div>
                <ArrowDown size={20} color={COLORS.subtext} />
                <div>2 + <span style={{ color: COLORS.green }}>12</span></div>
                <ArrowDown size={20} color={COLORS.subtext} />
                <div style={{ color: COLORS.green }}>14</div>
              </div>

              <div style={{ marginTop: '40px', padding: '16px 32px', background: 'rgba(16,185,129,0.1)', border: `1px solid rgba(16,185,129,0.3)`, borderRadius: '12px', display: 'flex', alignItems: 'center', gap: '16px' }}>
                <div style={{ fontSize: '0.9rem', color: COLORS.green, fontWeight: 800, letterSpacing: '1px' }}>PREDICTION:</div>
                <div style={{ fontSize: '1.5rem', fontFamily: '"JetBrains Mono", monospace', fontWeight: 800, color: COLORS.green }}>a = 14</div>
              </div>

              {step === 0 && (
                <button onClick={() => setStep(1)} style={{ marginTop: '40px', background: COLORS.purple, color: '#fff', border: 'none', padding: '12px 32px', borderRadius: '8px', fontSize: '1.1rem', fontWeight: 700, cursor: 'pointer' }}>Next Expression</button>
              )}
            </div>
          </motion.div>
        )}
      </AnimatePresence>

      {/* 6. EXPRESSION 02 */}
      <AnimatePresence>
        {step >= 1 && (
          <motion.div initial={{ opacity: 0, y: 20 }} animate={{ opacity: 1, y: 0 }} style={{ marginBottom: '24px' }}>
            <SectionTitle badge="GUIDED">6. Expression 02</SectionTitle>
            <div style={{ background: COLORS.panel, borderRadius: '16px', border: `1px solid ${COLORS.border}`, padding: '40px', display: 'flex', flexDirection: 'column', alignItems: 'center' }}>
              <div style={{ fontSize: '2.5rem', fontFamily: '"JetBrains Mono", monospace', fontWeight: 800, marginBottom: '30px' }}>
                <span style={{ color: COLORS.blue }}>b</span> = <span style={{ color: COLORS.purple, border: `2px dashed ${COLORS.purple}`, padding: '4px 8px', borderRadius: '8px' }}>(2 + 3)</span> * 4
              </div>

              <div style={{ fontSize: '0.8rem', color: COLORS.purple, fontWeight: 800, letterSpacing: '1px', marginBottom: '8px' }}>PARENTHESES</div>
              <div style={{ fontSize: '1.1rem', color: COLORS.text, marginBottom: '30px' }}>"Python evaluates the grouped part first."</div>

              <div style={{ display: 'flex', flexDirection: 'column', alignItems: 'center', gap: '16px', fontFamily: '"JetBrains Mono", monospace', fontSize: '1.5rem', fontWeight: 800 }}>
                <div><span style={{ color: COLORS.purple }}>(2 + 3)</span> * 4</div>
                <ArrowDown size={20} color={COLORS.subtext} />
                <div><span style={{ color: COLORS.green }}>5</span> * 4</div>
                <ArrowDown size={20} color={COLORS.subtext} />
                <div style={{ color: COLORS.green }}>20</div>
              </div>

              <div style={{ marginTop: '40px', padding: '16px 32px', background: 'rgba(16,185,129,0.1)', border: `1px solid rgba(16,185,129,0.3)`, borderRadius: '12px', display: 'flex', alignItems: 'center', gap: '16px' }}>
                <div style={{ fontSize: '0.9rem', color: COLORS.green, fontWeight: 800, letterSpacing: '1px' }}>PREDICTION:</div>
                <div style={{ fontSize: '1.5rem', fontFamily: '"JetBrains Mono", monospace', fontWeight: 800, color: COLORS.green }}>b = 20</div>
              </div>

              {step === 1 && (
                <button onClick={() => setStep(2)} style={{ marginTop: '40px', background: COLORS.purple, color: '#fff', border: 'none', padding: '12px 32px', borderRadius: '8px', fontSize: '1.1rem', fontWeight: 700, cursor: 'pointer' }}>Next Expression</button>
              )}
            </div>
          </motion.div>
        )}
      </AnimatePresence>

      {/* 7. EXPRESSION 03 - INTERACTIVE */}
      <AnimatePresence>
        {step >= 2 && (
          <motion.div initial={{ opacity: 0, y: 20 }} animate={{ opacity: 1, y: 0 }} style={{ marginBottom: '24px' }}>
            <SectionTitle badge="YOUR TURN">7. Expression 03</SectionTitle>
            <div style={{ background: COLORS.panel, borderRadius: '16px', border: `1px solid ${COLORS.border}`, padding: '40px', display: 'flex', flexDirection: 'column', alignItems: 'center' }}>
              <div style={{ fontSize: '2.5rem', fontFamily: '"JetBrains Mono", monospace', fontWeight: 800, marginBottom: '24px' }}>
                <span style={{ color: COLORS.blue }}>c</span> = 20 - 6 / 2
              </div>

              <div style={{ fontSize: '1.1rem', color: COLORS.text, marginBottom: '24px' }}>What happens first?</div>

              {step === 2 ? (
                <div style={{ display: 'flex', flexDirection: 'column', gap: '12px', width: '100%', maxWidth: '300px' }}>
                  <button onClick={() => { }} style={{ padding: '16px', background: COLORS.bg, border: `1px solid ${COLORS.border}`, borderRadius: '8px', color: COLORS.text, fontSize: '1.1rem', cursor: 'pointer' }}>20 - 6</button>
                  <button onClick={() => setStep(3)} style={{ padding: '16px', background: COLORS.bg, border: `1px solid ${COLORS.border}`, borderRadius: '8px', color: COLORS.text, fontSize: '1.1rem', cursor: 'pointer' }}>6 / 2</button>
                  <button onClick={() => { }} style={{ padding: '16px', background: COLORS.bg, border: `1px solid ${COLORS.border}`, borderRadius: '8px', color: COLORS.text, fontSize: '1.1rem', cursor: 'pointer' }}>20 / 2</button>
                </div>
              ) : (
                <div style={{ display: 'flex', flexDirection: 'column', alignItems: 'center', width: '100%' }}>
                  <div style={{ padding: '12px 24px', background: 'rgba(16,185,129,0.1)', color: COLORS.green, border: `1px solid rgba(16,185,129,0.3)`, borderRadius: '8px', fontSize: '1.1rem', fontWeight: 800, marginBottom: '30px' }}>
                    Correct: 6 / 2
                  </div>

                  <div style={{ display: 'flex', flexDirection: 'column', alignItems: 'center', gap: '16px', fontFamily: '"JetBrains Mono", monospace', fontSize: '1.5rem', fontWeight: 800 }}>
                    <div>20 - <span style={{ color: COLORS.blue }}>6 / 2</span></div>
                    <ArrowDown size={20} color={COLORS.subtext} />
                    <div>20 - <span style={{ color: COLORS.green }}>3</span></div>
                    <ArrowDown size={20} color={COLORS.subtext} />
                    <div style={{ color: COLORS.green }}>17</div>
                  </div>

                  <div style={{ marginTop: '40px', padding: '16px 32px', background: 'rgba(16,185,129,0.1)', border: `1px solid rgba(16,185,129,0.3)`, borderRadius: '12px', display: 'flex', alignItems: 'center', gap: '16px' }}>
                    <div style={{ fontSize: '0.9rem', color: COLORS.green, fontWeight: 800, letterSpacing: '1px' }}>PREDICTION:</div>
                    <div style={{ fontSize: '1.5rem', fontFamily: '"JetBrains Mono", monospace', fontWeight: 800, color: COLORS.green }}>c = 17</div>
                  </div>

                  {step === 3 && (
                    <button onClick={() => setStep(4)} style={{ marginTop: '40px', background: COLORS.purple, color: '#fff', border: 'none', padding: '12px 32px', borderRadius: '8px', fontSize: '1.1rem', fontWeight: 700, cursor: 'pointer' }}>Next Expression</button>
                  )}
                </div>
              )}
            </div>
          </motion.div>
        )}
      </AnimatePresence>

      {/* 8. EXPRESSION 04 - PARENTHESES + DIVISION */}
      <AnimatePresence>
        {step >= 4 && (
          <motion.div initial={{ opacity: 0, y: 20 }} animate={{ opacity: 1, y: 0 }} style={{ marginBottom: '24px' }}>
            <SectionTitle badge="YOUR TURN">8. Expression 04</SectionTitle>
            <div style={{ background: COLORS.panel, borderRadius: '16px', border: `1px solid ${COLORS.border}`, padding: '40px', display: 'flex', flexDirection: 'column', alignItems: 'center' }}>
              <div style={{ fontSize: '2.5rem', fontFamily: '"JetBrains Mono", monospace', fontWeight: 800, marginBottom: '24px' }}>
                <span style={{ color: COLORS.blue }}>d</span> = (20 - 6) / 2
              </div>

              <div style={{ display: 'flex', flexDirection: 'column', alignItems: 'center', gap: '16px', fontFamily: '"JetBrains Mono", monospace', fontSize: '1.5rem', fontWeight: 800 }}>
                <div><span style={{ color: COLORS.purple }}>(20 - 6)</span> / 2</div>
                <ArrowDown size={20} color={COLORS.subtext} />
                <div><span style={{ color: COLORS.green }}>14</span> / 2</div>
                <ArrowDown size={20} color={COLORS.subtext} />
                <div style={{ color: COLORS.green }}>7</div>
              </div>

              <div style={{ marginTop: '40px', padding: '16px 32px', background: 'rgba(16,185,129,0.1)', border: `1px solid rgba(16,185,129,0.3)`, borderRadius: '12px', display: 'flex', alignItems: 'center', gap: '16px' }}>
                <div style={{ fontSize: '0.9rem', color: COLORS.green, fontWeight: 800, letterSpacing: '1px' }}>PREDICTION:</div>
                <div style={{ fontSize: '1.5rem', fontFamily: '"JetBrains Mono", monospace', fontWeight: 800, color: COLORS.green }}>d = 7</div>
              </div>

              {step === 4 && (
                <button onClick={() => setStep(5)} style={{ marginTop: '40px', background: COLORS.purple, color: '#fff', border: 'none', padding: '12px 32px', borderRadius: '8px', fontSize: '1.1rem', fontWeight: 700, cursor: 'pointer' }}>Try Building One</button>
              )}
            </div>
          </motion.div>
        )}
      </AnimatePresence>

      {/* 9. INTERACTIVE BUILD YOUR PREDICTION */}
      <AnimatePresence>
        {step >= 5 && (
          <motion.div initial={{ opacity: 0, y: 20 }} animate={{ opacity: 1, y: 0 }} style={{ marginBottom: '80px' }}>
            <SectionTitle badge="SIMULATOR">9. Build the Evaluation</SectionTitle>
            <div style={{ background: COLORS.panel, borderRadius: '16px', border: `1px solid ${COLORS.border}`, padding: '40px', display: 'flex', flexDirection: 'column', alignItems: 'center' }}>
              <div style={{ fontSize: '2rem', fontFamily: '"JetBrains Mono", monospace', fontWeight: 800, marginBottom: '30px', color: COLORS.text }}>
                20 - 6 / 2
              </div>
              <div style={{ fontSize: '1.1rem', color: COLORS.subtext, marginBottom: '24px' }}>Which two pieces should Python combine first?</div>

              {step === 5 ? (
                <div style={{ display: 'flex', gap: '16px', flexWrap: 'wrap', justifyContent: 'center' }}>
                  <div style={{ padding: '20px', background: COLORS.bg, border: `1px solid ${COLORS.border}`, borderRadius: '12px', fontSize: '1.5rem', fontFamily: '"JetBrains Mono", monospace', fontWeight: 800 }}>20</div>
                  <div style={{ padding: '20px', background: COLORS.bg, border: `1px solid ${COLORS.border}`, borderRadius: '12px', fontSize: '1.5rem', fontFamily: '"JetBrains Mono", monospace', fontWeight: 800, color: COLORS.amber }}>-</div>
                  <button onClick={() => setStep(6)} style={{ padding: '20px', background: 'rgba(59,130,246,0.1)', border: `2px dashed ${COLORS.blue}`, borderRadius: '12px', fontSize: '1.5rem', fontFamily: '"JetBrains Mono", monospace', fontWeight: 800, cursor: 'pointer', transition: 'all 0.2s', color: COLORS.text }}>6 / 2</button>
                </div>
              ) : (
                <div style={{ display: 'flex', flexDirection: 'column', alignItems: 'center', width: '100%' }}>
                  <div style={{ display: 'flex', gap: '20px', alignItems: 'center', marginBottom: '30px' }}>
                    <div style={{ padding: '20px', background: 'rgba(59,130,246,0.1)', border: `2px solid ${COLORS.blue}`, borderRadius: '12px', fontSize: '1.5rem', fontFamily: '"JetBrains Mono", monospace', fontWeight: 800, color: COLORS.text }}>6 / 2</div>
                    <ArrowRight size={24} color={COLORS.subtext} />
                    <div style={{ padding: '20px', background: 'rgba(16,185,129,0.1)', border: `2px solid ${COLORS.green}`, borderRadius: '12px', fontSize: '1.5rem', fontFamily: '"JetBrains Mono", monospace', fontWeight: 800, color: COLORS.green }}>3</div>
                  </div>

                  <div style={{ width: '100%', height: '1px', background: COLORS.border, margin: '20px 0' }} />

                  <div style={{ fontSize: '1.1rem', color: COLORS.subtext, marginBottom: '20px' }}>The interface automatically changes:</div>
                  <div style={{ display: 'flex', flexDirection: 'column', alignItems: 'center', gap: '16px', fontFamily: '"JetBrains Mono", monospace', fontSize: '1.5rem', fontWeight: 800 }}>
                    <div>20 - <span style={{ color: COLORS.green }}>3</span></div>
                    <ArrowDown size={20} color={COLORS.subtext} />
                    <div style={{ color: COLORS.green }}>17</div>
                  </div>

                  {step === 6 && (
                    <button onClick={() => setStep(7)} style={{ marginTop: '40px', background: COLORS.purple, color: '#fff', border: 'none', padding: '12px 32px', borderRadius: '8px', fontSize: '1.1rem', fontWeight: 700, cursor: 'pointer' }}>Run Python</button>
                  )}
                </div>
              )}
            </div>
          </motion.div>
        )}
      </AnimatePresence>

      {/* 10. REAL VS CODE EXECUTION & 11. PREDICTION VS REALITY */}
      <AnimatePresence>
        {step >= 7 && (
          <motion.div initial={{ opacity: 0, y: 20 }} animate={{ opacity: 1, y: 0 }} style={{ marginBottom: '80px' }}>
            <SectionTitle badge="THE MOMENT OF TRUTH">10. Now Run Python</SectionTitle>
            <div style={{ display: 'flex', gap: '30px', flexWrap: 'wrap', marginBottom: '24px' }}>
              <div style={{ flex: 1, minWidth: '300px', background: '#000', borderRadius: '12px', border: `1px solid ${COLORS.border}`, overflow: 'hidden' }}>
                <div style={{ background: '#111', padding: '12px 20px', display: 'flex', justifyContent: 'space-between', alignItems: 'center', borderBottom: `1px solid ${COLORS.border}` }}>
                  <div style={{ display: 'flex', alignItems: 'center', gap: '8px', color: COLORS.subtext, fontSize: '0.85rem', fontFamily: '"JetBrains Mono", monospace' }}>
                    <TerminalIcon size={16} /> predict_expression.py
                  </div>
                  {step === 7 && (
                    <button
                      onClick={() => setStep(8)}
                      style={{ background: COLORS.green, color: '#000', border: 'none', padding: '6px 16px', borderRadius: '6px', fontSize: '0.9rem', fontWeight: 700, cursor: 'pointer', display: 'flex', alignItems: 'center', gap: '6px' }}
                    >
                      <Play size={14} fill="#000" /> Run Python
                    </button>
                  )}
                </div>
                <div style={{ padding: '24px', fontFamily: '"JetBrains Mono", monospace', fontSize: '1.1rem', color: '#e2e8f0', display: 'flex', flexDirection: 'column', gap: '12px', minHeight: '200px' }}>
                  {step >= 8 && (
                    <motion.div initial={{ opacity: 0 }} animate={{ opacity: 1 }} transition={{ duration: 0.5 }} style={{ color: COLORS.subtext, fontSize: '1rem', display: 'flex', flexDirection: 'column', gap: '8px' }}>
                      <div>$ python predict_expression.py</div>
                      <div style={{ color: COLORS.green }}>14</div>
                      <div style={{ color: COLORS.green }}>20</div>
                      <div style={{ color: COLORS.green }}>17</div>
                      <div style={{ color: COLORS.green }}>7</div>
                    </motion.div>
                  )}
                </div>
              </div>

              {step >= 8 && (
                <motion.div initial={{ opacity: 0, x: 20 }} animate={{ opacity: 1, x: 0 }} style={{ flex: 1, minWidth: '300px' }}>
                  <div style={{ background: COLORS.panel, borderRadius: '12px', border: `1px solid ${COLORS.border}`, overflow: 'hidden' }}>
                    <div style={{ padding: '16px 20px', background: COLORS.bg, borderBottom: `1px solid ${COLORS.border}`, fontWeight: 800, color: COLORS.text, letterSpacing: '1px' }}>
                      PREDICTION VS PYTHON
                    </div>
                    <table style={{ width: '100%', borderCollapse: 'collapse', textAlign: 'left' }}>
                      <thead>
                        <tr style={{ borderBottom: `1px solid ${COLORS.border}` }}>
                          <th style={{ padding: '12px 20px', color: COLORS.subtext, fontSize: '0.85rem' }}>Expression</th>
                          <th style={{ padding: '12px 20px', color: COLORS.subtext, fontSize: '0.85rem' }}>Your Prediction</th>
                          <th style={{ padding: '12px 20px', color: COLORS.subtext, fontSize: '0.85rem' }}>Python</th>
                          <th style={{ padding: '12px 20px', color: COLORS.subtext, fontSize: '0.85rem' }}>Status</th>
                        </tr>
                      </thead>
                      <tbody style={{ fontFamily: '"JetBrains Mono", monospace', fontSize: '1.1rem' }}>
                        <tr style={{ borderBottom: `1px solid ${COLORS.border}` }}>
                          <td style={{ padding: '16px 20px', color: COLORS.blue }}>a</td>
                          <td style={{ padding: '16px 20px' }}>14</td>
                          <td style={{ padding: '16px 20px' }}>14</td>
                          <td style={{ padding: '16px 20px', color: COLORS.green, fontSize: '0.9rem' }}>✓ Match</td>
                        </tr>
                        <tr style={{ borderBottom: `1px solid ${COLORS.border}` }}>
                          <td style={{ padding: '16px 20px', color: COLORS.blue }}>b</td>
                          <td style={{ padding: '16px 20px' }}>20</td>
                          <td style={{ padding: '16px 20px' }}>20</td>
                          <td style={{ padding: '16px 20px', color: COLORS.green, fontSize: '0.9rem' }}>✓ Match</td>
                        </tr>
                        <tr style={{ borderBottom: `1px solid ${COLORS.border}` }}>
                          <td style={{ padding: '16px 20px', color: COLORS.blue }}>c</td>
                          <td style={{ padding: '16px 20px' }}>17</td>
                          <td style={{ padding: '16px 20px' }}>17</td>
                          <td style={{ padding: '16px 20px', color: COLORS.green, fontSize: '0.9rem' }}>✓ Match</td>
                        </tr>
                        <tr>
                          <td style={{ padding: '16px 20px', color: COLORS.blue }}>d</td>
                          <td style={{ padding: '16px 20px' }}>7</td>
                          <td style={{ padding: '16px 20px' }}>7</td>
                          <td style={{ padding: '16px 20px', color: COLORS.green, fontSize: '0.9rem' }}>✓ Match</td>
                        </tr>
                      </tbody>
                    </table>
                  </div>
                  <div style={{ padding: '16px', background: 'rgba(244,63,94,0.05)', border: `1px solid rgba(244,63,94,0.2)`, borderRadius: '8px', marginTop: '20px', fontSize: '0.95rem', color: COLORS.subtext }}>
                    <strong>Note:</strong> If a prediction differs from Python, don't panic. Simply <strong>trace</strong> the evaluation order to find out where your mental model mismatched Python's rules.
                  </div>
                </motion.div>
              )}
            </div>

            {step === 8 && (
              <div style={{ display: 'flex', justifyContent: 'center' }}>
                <button onClick={() => setStep(9)} style={{ background: COLORS.purple, color: '#fff', border: 'none', padding: '12px 32px', borderRadius: '8px', fontSize: '1.1rem', fontWeight: 700, cursor: 'pointer' }}>Next: How to Trace</button>
              </div>
            )}
          </motion.div>
        )}
      </AnimatePresence>

      {/* 12, 13, 14. TRACE, DON'T MEMORIZE, BEGINNER MODEL */}
      <AnimatePresence>
        {step >= 9 && (
          <motion.div initial={{ opacity: 0, y: 20 }} animate={{ opacity: 1, y: 0 }} style={{ marginBottom: '80px' }}>
            <SectionTitle badge="ENGINEERING HABITS">11. Trace Mode & Mental Model</SectionTitle>

            <div style={{ background: COLORS.panel, borderRadius: '16px', border: `1px solid ${COLORS.border}`, padding: '40px', marginBottom: '24px' }}>
              <h3 style={{ textAlign: 'center', marginBottom: '24px', paddingTop: '10px', fontFamily: '"Inter", sans-serif' }}>Do not memorize answers like `20 - 6 / 2 = 17`.</h3>
              <p style={{ textAlign: 'center', marginBottom: '24px', paddingTop: '10px', fontFamily: '"Inter", sans-serif' }}>
                Instead, understand <strong>WHY</strong> by tracing the execution.
              </p>

              <div style={{ display: 'flex', flexDirection: 'column', alignItems: 'center', gap: '20px', fontFamily: '"JetBrains Mono", monospace', fontWeight: 800 }}>
                <div style={{ padding: '12px 24px', background: COLORS.bg, borderRadius: '8px', border: `1px solid ${COLORS.border}` }}>
                  Original: <span style={{ color: COLORS.text }}>20 - 6 / 2</span>
                </div>
                <ArrowDown size={20} color={COLORS.subtext} />
                <div style={{ padding: '12px 24px', background: 'rgba(59,130,246,0.1)', borderRadius: '8px', border: `1px solid rgba(59,130,246,0.3)` }}>
                  Python identifies: <span style={{ color: COLORS.blue }}>6 / 2</span>
                </div>
                <ArrowDown size={20} color={COLORS.subtext} />
                <div style={{ padding: '12px 24px', background: 'rgba(16,185,129,0.1)', borderRadius: '8px', border: `1px solid rgba(16,185,129,0.3)` }}>
                  Evaluate: <span style={{ color: COLORS.green }}>3</span>
                </div>
                <ArrowDown size={20} color={COLORS.subtext} />
                <div style={{ padding: '12px 24px', background: COLORS.bg, borderRadius: '8px', border: `1px solid ${COLORS.border}` }}>
                  Expression becomes: <span style={{ color: COLORS.text }}>20 - 3</span>
                </div>
                <ArrowDown size={20} color={COLORS.subtext} />
                <div style={{ padding: '12px 24px', background: 'rgba(16,185,129,0.1)', borderRadius: '8px', border: `1px solid rgba(16,185,129,0.3)` }}>
                  Final result: <span style={{ color: COLORS.green }}>17</span>
                </div>
              </div>
            </div>

            <div style={{ background: 'linear-gradient(180deg, #18181b 0%, #09090b 100%)', borderRadius: '24px', border: `1px solid rgba(168,85,247,0.3)`, padding: '60px 40px', display: 'flex', flexDirection: 'column', alignItems: 'center', boxShadow: '0 20px 60px rgba(0,0,0,0.5)' }}>
              <div style={{ fontSize: '1rem', fontWeight: 800, color: COLORS.purple, letterSpacing: '2px', marginBottom: '30px' }}>WHEN YOU SEE AN EXPRESSION:</div>

              <div style={{ display: 'flex', flexDirection: 'column', alignItems: 'center', gap: '16px', fontFamily: '"JetBrains Mono", monospace', fontSize: '1.1rem', fontWeight: 800, color: COLORS.text }}>
                <div>EXPRESSION</div>
                <ArrowDown size={20} color={COLORS.subtext} />
                <div style={{ padding: '12px 32px', background: COLORS.bg, border: `2px solid ${COLORS.purple}`, borderRadius: '12px', color: COLORS.purple }}>PARENTHESES?</div>
                <ArrowDown size={20} color={COLORS.subtext} />
                <div style={{ padding: '12px 32px', background: COLORS.bg, border: `1px solid ${COLORS.amber}`, borderRadius: '12px', color: COLORS.amber }}>* / // %</div>
                <ArrowDown size={20} color={COLORS.subtext} />
                <div style={{ padding: '12px 32px', background: COLORS.bg, border: `1px solid ${COLORS.subtext}`, borderRadius: '12px', color: COLORS.subtext }}>+ -</div>
                <ArrowDown size={20} color={COLORS.subtext} />
                <div style={{ padding: '12px 32px', background: COLORS.bg, border: `1px solid ${COLORS.border}`, borderRadius: '12px', color: COLORS.text }}>SIMPLER EXPRESSION</div>
                <ArrowDown size={20} color={COLORS.subtext} />
                <div style={{ fontSize: '1.5rem', color: COLORS.green }}>FINAL VALUE</div>
              </div>
            </div>

            {step === 9 && (
              <div style={{ display: 'flex', justifyContent: 'center', marginTop: '40px' }}>
                <button onClick={() => setStep(10)} style={{ background: COLORS.purple, color: '#fff', border: 'none', padding: '12px 32px', borderRadius: '8px', fontSize: '1.1rem', fontWeight: 700, cursor: 'pointer' }}>Try Mini Challenges</button>
              </div>
            )}
          </motion.div>
        )}
      </AnimatePresence>

      {/* 15. MINI PREDICTION CHALLENGES */}
      <AnimatePresence>
        {step >= 10 && (
          <motion.div initial={{ opacity: 0, y: 20 }} animate={{ opacity: 1, y: 0 }} style={{ marginBottom: '80px' }}>
            <SectionTitle badge="FINAL BOSS">12. Mini Prediction Challenges</SectionTitle>

            <div style={{ display: 'flex', gap: '20px', flexWrap: 'wrap' }}>
              {/* Challenge 1 */}
              <div style={{ flex: 1, minWidth: '250px', background: COLORS.panel, borderRadius: '16px', border: `1px solid ${COLORS.border}`, padding: '30px', display: 'flex', flexDirection: 'column', alignItems: 'center' }}>
                <div style={{ fontSize: '0.8rem', fontWeight: 800, color: COLORS.subtext, letterSpacing: '1px', marginBottom: '16px' }}>CHALLENGE 1</div>
                <div style={{ fontSize: '1.8rem', fontFamily: '"JetBrains Mono", monospace', fontWeight: 800, marginBottom: '20px' }}>10 + 4 * 2</div>

                {step === 10 ? (
                  <button onClick={() => setStep(11)} style={{ width: '100%', padding: '16px', background: COLORS.bg, border: `1px solid ${COLORS.border}`, borderRadius: '8px', color: COLORS.text, fontSize: '1rem', cursor: 'pointer', transition: 'all 0.2s' }}>Reveal Answer</button>
                ) : (
                  <div style={{ display: 'flex', flexDirection: 'column', alignItems: 'center', gap: '12px', fontFamily: '"JetBrains Mono", monospace', fontWeight: 800 }}>
                    <div style={{ padding: '8px 16px', background: 'rgba(16,185,129,0.1)', color: COLORS.green, borderRadius: '8px', fontSize: '0.9rem' }}>4 * 2 FIRST</div>
                    <div>10 + <span style={{ color: COLORS.blue }}>4 * 2</span></div>
                    <ArrowDown size={16} color={COLORS.subtext} />
                    <div>10 + <span style={{ color: COLORS.green }}>8</span></div>
                    <ArrowDown size={16} color={COLORS.subtext} />
                    <div style={{ color: COLORS.green, fontSize: '1.5rem' }}>18</div>
                  </div>
                )}
              </div>

              {/* Challenge 2 */}
              <div style={{ flex: 1, minWidth: '250px', background: COLORS.panel, borderRadius: '16px', border: `1px solid ${COLORS.border}`, padding: '30px', display: 'flex', flexDirection: 'column', alignItems: 'center', opacity: step >= 11 ? 1 : 0.4 }}>
                <div style={{ fontSize: '0.8rem', fontWeight: 800, color: COLORS.subtext, letterSpacing: '1px', marginBottom: '16px' }}>CHALLENGE 2</div>
                <div style={{ fontSize: '1.8rem', fontFamily: '"JetBrains Mono", monospace', fontWeight: 800, marginBottom: '20px' }}>(10 + 4) * 2</div>

                {step === 11 ? (
                  <button onClick={() => setStep(12)} style={{ width: '100%', padding: '16px', background: COLORS.bg, border: `1px solid ${COLORS.border}`, borderRadius: '8px', color: COLORS.text, fontSize: '1rem', cursor: 'pointer', transition: 'all 0.2s' }}>Reveal Answer</button>
                ) : step < 11 ? (
                  <div style={{ padding: '16px', color: COLORS.subtext }}>Locked</div>
                ) : (
                  <div style={{ display: 'flex', flexDirection: 'column', alignItems: 'center', gap: '12px', fontFamily: '"JetBrains Mono", monospace', fontWeight: 800 }}>
                    <div style={{ padding: '8px 16px', background: 'rgba(168,85,247,0.1)', color: COLORS.purple, borderRadius: '8px', fontSize: '0.9rem' }}>PARENTHESES FIRST</div>
                    <div><span style={{ color: COLORS.purple }}>(10 + 4)</span> * 2</div>
                    <ArrowDown size={16} color={COLORS.subtext} />
                    <div><span style={{ color: COLORS.green }}>14</span> * 2</div>
                    <ArrowDown size={16} color={COLORS.subtext} />
                    <div style={{ color: COLORS.green, fontSize: '1.5rem' }}>28</div>
                  </div>
                )}
              </div>

              {/* Challenge 3 */}
              <div style={{ flex: 1, minWidth: '250px', background: COLORS.panel, borderRadius: '16px', border: `1px solid ${COLORS.border}`, padding: '30px', display: 'flex', flexDirection: 'column', alignItems: 'center', opacity: step >= 12 ? 1 : 0.4 }}>
                <div style={{ fontSize: '0.8rem', fontWeight: 800, color: COLORS.subtext, letterSpacing: '1px', marginBottom: '16px' }}>CHALLENGE 3</div>
                <div style={{ fontSize: '1.5rem', fontFamily: '"JetBrains Mono", monospace', fontWeight: 800, marginBottom: '20px' }}>30 - 8 / 2 + 3</div>

                {step === 12 ? (
                  <button onClick={() => setStep(13)} style={{ width: '100%', padding: '16px', background: COLORS.bg, border: `1px solid ${COLORS.border}`, borderRadius: '8px', color: COLORS.text, fontSize: '1rem', cursor: 'pointer', transition: 'all 0.2s' }}>Reveal Answer</button>
                ) : step < 12 ? (
                  <div style={{ padding: '16px', color: COLORS.subtext }}>Locked</div>
                ) : (
                  <div style={{ display: 'flex', flexDirection: 'column', alignItems: 'center', gap: '12px', fontFamily: '"JetBrains Mono", monospace', fontWeight: 800 }}>
                    <div style={{ padding: '8px 16px', background: 'rgba(16,185,129,0.1)', color: COLORS.green, borderRadius: '8px', fontSize: '0.9rem' }}>8 / 2 FIRST</div>
                    <div>30 - <span style={{ color: COLORS.blue }}>8 / 2</span> + 3</div>
                    <ArrowDown size={16} color={COLORS.subtext} />
                    <div>30 - <span style={{ color: COLORS.green }}>4</span> + 3</div>
                    <ArrowDown size={16} color={COLORS.subtext} />
                    <div><span style={{ color: COLORS.blue }}>30 - 4</span> + 3</div>
                    <ArrowDown size={16} color={COLORS.subtext} />
                    <div><span style={{ color: COLORS.green }}>26</span> + 3</div>
                    <ArrowDown size={16} color={COLORS.subtext} />
                    <div style={{ color: COLORS.green, fontSize: '1.5rem' }}>29</div>
                  </div>
                )}
              </div>
            </div>

            {/* 16. FINAL REFLECTION & 21. YOU CAN NOW DO THIS */}
            {step >= 13 && (
              <motion.div initial={{ opacity: 0, y: 20 }} animate={{ opacity: 1, y: 0 }} style={{ marginTop: '80px' }}>
                <SectionTitle badge="MASTERY ACHIEVED">13. You Can Now Predict Python Expressions</SectionTitle>
                <div style={{ background: COLORS.panel, borderRadius: '16px', border: `1px solid ${COLORS.border}`, padding: '40px' }}>

                  <div style={{ display: 'flex', gap: '20px', justifyContent: 'center', flexWrap: 'wrap', marginBottom: '24px', fontFamily: '"JetBrains Mono", monospace', fontSize: '1.1rem', fontWeight: 800 }}>
                    <div style={{ padding: '16px 24px', background: COLORS.bg, border: `1px solid ${COLORS.border}`, borderRadius: '12px' }}>
                      2 + 3 * 4 → <span style={{ color: COLORS.green }}>14</span>
                    </div>
                    <div style={{ padding: '16px 24px', background: COLORS.bg, border: `1px solid ${COLORS.border}`, borderRadius: '12px' }}>
                      (2 + 3) * 4 → <span style={{ color: COLORS.green }}>20</span>
                    </div>
                    <div style={{ padding: '16px 24px', background: COLORS.bg, border: `1px solid ${COLORS.border}`, borderRadius: '12px' }}>
                      20 - 6 / 2 → <span style={{ color: COLORS.green }}>17</span>
                    </div>
                    <div style={{ padding: '16px 24px', background: COLORS.bg, border: `1px solid ${COLORS.border}`, borderRadius: '12px' }}>
                      (20 - 6) / 2 → <span style={{ color: COLORS.green }}>7</span>
                    </div>
                  </div>

                  <div style={{ display: 'flex', justifyContent: 'center', alignItems: 'center', flexWrap: 'wrap', gap: '12px', fontSize: '0.9rem', fontWeight: 800, color: COLORS.subtext, letterSpacing: '1px', marginBottom: '24px' }}>
                    <span style={{ color: COLORS.text }}>READ</span> <ArrowRight size={16} />
                    <span style={{ color: COLORS.text }}>IDENTIFY</span> <ArrowRight size={16} />
                    <span style={{ color: COLORS.amber }}>PREDICT</span> <ArrowRight size={16} />
                    <span style={{ color: COLORS.blue }}>RUN</span> <ArrowRight size={16} />
                    <span style={{ color: COLORS.blue }}>TRACE</span> <ArrowRight size={16} />
                    <span style={{ color: COLORS.green }}>EXPLAIN</span>
                  </div>

                  <p style={{ textAlign: 'center', marginBottom: '24px', paddingTop: '10px', fontFamily: '"Inter", sans-serif' }}>
                    "Before running code, you should be able to make a reasoned prediction about what Python will do."
                  </p>

                  <div style={{ width: '100%', maxWidth: '600px', margin: '0 auto', background: '#000', padding: '30px', borderRadius: '16px', border: `1px solid ${COLORS.purple}` }}>
                    <div style={{ fontSize: '1.1rem', marginBottom: '16px', textAlign: 'center', fontWeight: 600 }}>
                      What would you check first when predicting a Python expression?
                    </div>
                    <textarea
                      placeholder="Explain it in your own words..."
                      style={{ width: '100%', minHeight: '120px', padding: '16px', background: COLORS.bg, border: `1px solid ${COLORS.border}`, borderRadius: '12px', color: COLORS.text, fontSize: '1rem', outline: 'none', resize: 'vertical' }}
                    />
                    <div style={{ display: 'flex', justifyContent: 'center', marginTop: '16px' }}>
                      <button style={{ background: COLORS.green, color: '#000', border: 'none', padding: '12px 32px', borderRadius: '8px', fontSize: '1.1rem', fontWeight: 700, cursor: 'pointer' }}>Complete Module</button>
                    </div>
                  </div>

                </div>
              </motion.div>
            )}
          </motion.div>
        )}
      </AnimatePresence>

    </div>
  );
};

export default PredictExpressionLab;
