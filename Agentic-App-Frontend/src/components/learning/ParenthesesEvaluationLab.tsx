import React, { useState } from 'react';
import { motion, AnimatePresence } from 'framer-motion';
import { Play, ArrowDown, Terminal as TerminalIcon, CheckCircle2 } from 'lucide-react';

const COLORS = {
  blue: '#3b82f6', // highlight eval
  green: '#10b981', // success result
  amber: '#f59e0b', // operator/priority
  purple: '#a855f7', // accent
  red: '#f43f5e', // warning
  bg: '#09090b',
  panel: '#18181b',
  text: '#f8fafc',
  subtext: '#94a3b8',
  border: '#27272a',
};

const SectionTitle = ({ children, badge }: { children: React.ReactNode, badge?: string }) => (
  <div style={{ margin: '60px 0 30px 0' }}>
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

const ParenthesesEvaluationLab = () => {
  const [step, setStep] = useState(0);

  // States for visual evaluations
  const [evalAState, setEvalAState] = useState(0); // 0: init, 1: 3*4, 2: 12, 3: 2+12, 4: 14
  const [evalBState, setEvalBState] = useState(0); // 0: init, 1: 2+3, 2: 5, 3: 5*4, 4: 20

  const runEvalA = async () => {
    if (evalAState > 0) return;
    setEvalAState(1);
    await new Promise(r => setTimeout(r, 1000));
    setEvalAState(2);
    await new Promise(r => setTimeout(r, 1000));
    setEvalAState(3);
    await new Promise(r => setTimeout(r, 1000));
    setEvalAState(4);

    if (evalBState === 4 && step < 1) {
      setTimeout(() => setStep(1), 800);
    }
  };

  const runEvalB = async () => {
    if (evalBState > 0) return;
    setEvalBState(1);
    await new Promise(r => setTimeout(r, 1000));
    setEvalBState(2);
    await new Promise(r => setTimeout(r, 1000));
    setEvalBState(3);
    await new Promise(r => setTimeout(r, 1000));
    setEvalBState(4);

    if (evalAState === 4 && step < 1) {
      setTimeout(() => setStep(1), 800);
    }
  };

  return (
    <div style={{ maxWidth: '900px', margin: '0 auto', fontFamily: '"Inter", sans-serif', color: COLORS.text }}>

      {/* 1. HERO */}
      <div style={{ textAlign: 'center', marginBottom: '24px', paddingTop: '10px', fontFamily: '"Inter", sans-serif' }}>
        <div className="text-[#94a3b8] text-sm font-extrabold tracking-widest mb-4 uppercase">
          SECTION 02<br />EXPRESSION GROUPING
        </div>
        <h1 style={{ fontSize: '2.25rem', fontWeight: 900, letterSpacing: '-1.5px', marginTop: 0, marginBottom: '16px', color: '#f8fafc', lineHeight: 1.2, fontFamily: '"Inter", sans-serif' }}>
          Parentheses Change Evaluation
        </h1>
        <p style={{ fontSize: '1.1rem', color: COLORS.purple, fontStyle: 'italic', maxWidth: '600px', margin: '0 auto' }}>
          "Same numbers. Different grouping. Different calculation order."
        </p>
        <div style={{ marginTop: '30px', padding: '24px', background: COLORS.panel, borderRadius: '16px', border: `1px solid ${COLORS.border}`, maxWidth: '700px', margin: '30px auto 0 auto' }}>
          <p style={{ fontSize: '1.1rem', margin: 0, lineHeight: 1.6 }}>
            Python does not always calculate an expression from left to right. Some operations are evaluated before others. <strong>Parentheses can tell Python what to evaluate first.</strong>
          </p>
        </div>
      </div>

      {/* 2. REAL-WORLD ANALOGY */}
      <SectionTitle>1. Real-World Grouping</SectionTitle>
      <div style={{ background: COLORS.panel, padding: '40px', borderRadius: '16px', border: `1px solid ${COLORS.border}`, marginBottom: '24px' }}>
        <p style={{ textAlign: 'center', marginBottom: '24px', paddingTop: '10px', fontFamily: '"Inter", sans-serif' }}>
          "If we group <span style={{ color: COLORS.text }}>2 + 3</span> together, we are telling ourselves to finish that part first."
        </p>

        <div style={{ display: 'flex', gap: '40px', justifyContent: 'center', flexWrap: 'wrap' }}>
          <div style={{ display: 'flex', flexDirection: 'column', alignItems: 'center', gap: '16px' }}>
            <div style={{ fontSize: '0.8rem', fontWeight: 800, color: COLORS.subtext, letterSpacing: '1px' }}>WITHOUT GROUPING</div>
            <div style={{ padding: '24px', background: COLORS.bg, borderRadius: '12px', border: `1px solid ${COLORS.border}`, fontSize: '2rem', fontFamily: '"JetBrains Mono", monospace', fontWeight: 800, letterSpacing: '4px' }}>
              2 + 3 × 4
            </div>
          </div>
          <div style={{ display: 'flex', flexDirection: 'column', alignItems: 'center', gap: '16px' }}>
            <div style={{ fontSize: '0.8rem', fontWeight: 800, color: COLORS.purple, letterSpacing: '1px' }}>WITH GROUPING</div>
            <div style={{ padding: '24px', background: 'rgba(168,85,247,0.05)', borderRadius: '12px', border: `2px solid ${COLORS.purple}`, fontSize: '2rem', fontFamily: '"JetBrains Mono", monospace', fontWeight: 800, letterSpacing: '4px' }}>
              <span style={{ color: COLORS.purple }}>(</span>2 + 3<span style={{ color: COLORS.purple }}>)</span> × 4
            </div>
          </div>
        </div>
      </div>

      {/* 3, 4, 5. SHOW THE TWO EXPRESSIONS & EVALUATE */}
      <SectionTitle badge="INTERACTIVE DEMO">2. What does Python calculate FIRST?</SectionTitle>
      <p style={{ color: COLORS.subtext, fontSize: '1.1rem', marginBottom: '24px' }}>
        Click Evaluate to watch exactly how Python breaks down each expression.
      </p>

      <div style={{ display: 'flex', gap: '30px', flexWrap: 'wrap', marginBottom: '24px' }}>
        {/* EXPRESSION A */}
        <div style={{ flex: 1, minWidth: '300px', background: COLORS.panel, borderRadius: '16px', border: `1px solid ${COLORS.border}`, overflow: 'hidden' }}>
          <div style={{ padding: '16px 20px', background: COLORS.bg, borderBottom: `1px solid ${COLORS.border}`, display: 'flex', justifyContent: 'space-between', alignItems: 'center' }}>
            <span style={{ fontSize: '0.85rem', fontWeight: 800, color: COLORS.subtext, letterSpacing: '1px' }}>WITHOUT PARENTHESES</span>
            <button
              onClick={runEvalA}
              disabled={evalAState > 0}
              style={{ background: evalAState > 0 ? COLORS.bg : COLORS.blue, color: evalAState > 0 ? COLORS.subtext : '#fff', border: `1px solid ${evalAState > 0 ? COLORS.border : COLORS.blue}`, padding: '6px 12px', borderRadius: '6px', fontSize: '0.85rem', fontWeight: 700, cursor: evalAState > 0 ? 'default' : 'pointer' }}
            >
              {evalAState > 0 ? 'Evaluated' : 'Evaluate'}
            </button>
          </div>

          <div style={{ padding: '40px 20px', display: 'flex', flexDirection: 'column', alignItems: 'center', gap: '24px', minHeight: '300px' }}>
            {/* Base Expression */}
            <div style={{ fontSize: '2rem', fontFamily: '"JetBrains Mono", monospace', fontWeight: 800 }}>
              <span>2 + </span>
              <span style={{
                color: evalAState === 1 ? COLORS.blue : 'inherit',
                background: evalAState === 1 ? 'rgba(59,130,246,0.1)' : 'transparent',
                outline: evalAState === 1 ? `2px solid ${COLORS.blue}` : 'none',
                borderRadius: '4px', padding: '0 4px', transition: 'all 0.3s'
              }}>
                {evalAState >= 2 ? <span style={{ color: COLORS.green }}>12</span> : '3 * 4'}
              </span>
            </div>

            <AnimatePresence>
              {evalAState >= 1 && evalAState < 3 && (
                <motion.div initial={{ opacity: 0, y: -10 }} animate={{ opacity: 1, y: 0 }} exit={{ opacity: 0 }} style={{ color: COLORS.blue, fontSize: '0.9rem', fontWeight: 700 }}>
                  Python evaluates multiplication first.
                </motion.div>
              )}
            </AnimatePresence>

            <AnimatePresence>
              {evalAState >= 3 && (
                <motion.div initial={{ opacity: 0, y: 20 }} animate={{ opacity: 1, y: 0 }} style={{ display: 'flex', flexDirection: 'column', alignItems: 'center', gap: '16px' }}>
                  <ArrowDown size={24} color={COLORS.subtext} />
                  <div style={{ fontSize: '2rem', fontFamily: '"JetBrains Mono", monospace', fontWeight: 800 }}>
                    <span style={{
                      color: evalAState === 3 ? COLORS.blue : 'inherit',
                      background: evalAState === 3 ? 'rgba(59,130,246,0.1)' : 'transparent',
                      outline: evalAState === 3 ? `2px solid ${COLORS.blue}` : 'none',
                      borderRadius: '4px', padding: '0 4px', transition: 'all 0.3s'
                    }}>
                      {evalAState >= 4 ? <span style={{ color: COLORS.green }}>14</span> : '2 + 12'}
                    </span>
                  </div>
                </motion.div>
              )}
            </AnimatePresence>

            <div style={{ marginTop: 'auto', width: '100%', display: 'flex', flexDirection: 'column', gap: '8px', opacity: evalAState > 0 ? 1 : 0, transition: 'opacity 0.5s' }}>
              <div style={{ fontSize: '0.8rem', color: COLORS.subtext, display: 'flex', justifyContent: 'space-between' }}>
                <span style={{ fontWeight: 800 }}>STEP 1</span>
                <span>3 * 4 → 12</span>
              </div>
              <div style={{ fontSize: '0.8rem', color: COLORS.subtext, display: 'flex', justifyContent: 'space-between', opacity: evalAState >= 3 ? 1 : 0.3 }}>
                <span style={{ fontWeight: 800 }}>STEP 2</span>
                <span>2 + 12 → 14</span>
              </div>
            </div>
          </div>
        </div>

        {/* EXPRESSION B */}
        <div style={{ flex: 1, minWidth: '300px', background: COLORS.panel, borderRadius: '16px', border: `1px solid ${COLORS.border}`, overflow: 'hidden' }}>
          <div style={{ padding: '16px 20px', background: COLORS.bg, borderBottom: `1px solid ${COLORS.border}`, display: 'flex', justifyContent: 'space-between', alignItems: 'center' }}>
            <span style={{ fontSize: '0.85rem', fontWeight: 800, color: COLORS.purple, letterSpacing: '1px' }}>WITH PARENTHESES</span>
            <button
              onClick={runEvalB}
              disabled={evalBState > 0}
              style={{ background: evalBState > 0 ? COLORS.bg : COLORS.purple, color: evalBState > 0 ? COLORS.subtext : '#fff', border: `1px solid ${evalBState > 0 ? COLORS.border : COLORS.purple}`, padding: '6px 12px', borderRadius: '6px', fontSize: '0.85rem', fontWeight: 700, cursor: evalBState > 0 ? 'default' : 'pointer' }}
            >
              {evalBState > 0 ? 'Evaluated' : 'Evaluate'}
            </button>
          </div>

          <div style={{ padding: '40px 20px', display: 'flex', flexDirection: 'column', alignItems: 'center', gap: '24px', minHeight: '300px' }}>
            {/* Base Expression */}
            <div style={{ fontSize: '2rem', fontFamily: '"JetBrains Mono", monospace', fontWeight: 800 }}>
              <span style={{
                color: evalBState === 1 ? COLORS.purple : 'inherit',
                background: evalBState === 1 ? 'rgba(168,85,247,0.1)' : 'transparent',
                outline: evalBState === 1 ? `2px solid ${COLORS.purple}` : 'none',
                borderRadius: '4px', padding: '0 4px', transition: 'all 0.3s'
              }}>
                {evalBState >= 2 ? <span style={{ color: COLORS.green }}>5</span> : '(2 + 3)'}
              </span>
              <span> * 4</span>
            </div>

            <AnimatePresence>
              {evalBState >= 1 && evalBState < 3 && (
                <motion.div initial={{ opacity: 0, y: -10 }} animate={{ opacity: 1, y: 0 }} exit={{ opacity: 0 }} style={{ color: COLORS.purple, fontSize: '0.9rem', fontWeight: 700 }}>
                  Parentheses tell Python to evaluate this part first.
                </motion.div>
              )}
            </AnimatePresence>

            <AnimatePresence>
              {evalBState >= 3 && (
                <motion.div initial={{ opacity: 0, y: 20 }} animate={{ opacity: 1, y: 0 }} style={{ display: 'flex', flexDirection: 'column', alignItems: 'center', gap: '16px' }}>
                  <ArrowDown size={24} color={COLORS.subtext} />
                  <div style={{ fontSize: '2rem', fontFamily: '"JetBrains Mono", monospace', fontWeight: 800 }}>
                    <span style={{
                      color: evalBState === 3 ? COLORS.purple : 'inherit',
                      background: evalBState === 3 ? 'rgba(168,85,247,0.1)' : 'transparent',
                      outline: evalBState === 3 ? `2px solid ${COLORS.purple}` : 'none',
                      borderRadius: '4px', padding: '0 4px', transition: 'all 0.3s'
                    }}>
                      {evalBState >= 4 ? <span style={{ color: COLORS.green }}>20</span> : '5 * 4'}
                    </span>
                  </div>
                </motion.div>
              )}
            </AnimatePresence>

            <div style={{ marginTop: 'auto', width: '100%', display: 'flex', flexDirection: 'column', gap: '8px', opacity: evalBState > 0 ? 1 : 0, transition: 'opacity 0.5s' }}>
              <div style={{ fontSize: '0.8rem', color: COLORS.subtext, display: 'flex', justifyContent: 'space-between' }}>
                <span style={{ fontWeight: 800 }}>STEP 1</span>
                <span>2 + 3 → 5</span>
              </div>
              <div style={{ fontSize: '0.8rem', color: COLORS.subtext, display: 'flex', justifyContent: 'space-between', opacity: evalBState >= 3 ? 1 : 0.3 }}>
                <span style={{ fontWeight: 800 }}>STEP 2</span>
                <span>5 * 4 → 20</span>
              </div>
            </div>
          </div>
        </div>
      </div>

      {/* 6. WATCH PYTHON THINK (TIMELINE) & MORE */}
      <AnimatePresence>
        {step >= 1 && (
          <motion.div initial={{ opacity: 0, y: 20 }} animate={{ opacity: 1, y: 0 }} style={{ marginBottom: '24px' }}>
            <SectionTitle>3. Watch the Evaluation Happen</SectionTitle>

            <div style={{ display: 'flex', gap: '40px', flexWrap: 'wrap', marginBottom: '24px' }}>
              {/* COLUMN A */}
              <div style={{ flex: 1, minWidth: '300px', display: 'flex', flexDirection: 'column', alignItems: 'center', gap: '20px' }}>
                <div style={{ fontSize: '0.85rem', fontWeight: 800, color: COLORS.subtext, letterSpacing: '1px', marginBottom: '20px' }}>COLUMN A</div>
                <div style={{ fontSize: '1.5rem', fontFamily: '"JetBrains Mono", monospace', fontWeight: 800 }}>2 + 3 * 4</div>
                <ArrowDown size={24} color={COLORS.blue} />
                <div style={{ color: COLORS.blue, fontSize: '0.9rem', fontWeight: 700, fontStyle: 'italic' }}>Python chooses:</div>
                <div style={{ padding: '8px 16px', border: `1px solid ${COLORS.blue}`, borderRadius: '8px', background: 'rgba(59,130,246,0.1)', color: COLORS.blue, fontFamily: '"JetBrains Mono", monospace', fontWeight: 800 }}>3 * 4</div>
                <ArrowDown size={24} color={COLORS.subtext} />
                <div style={{ fontSize: '1.5rem', fontFamily: '"JetBrains Mono", monospace', fontWeight: 800 }}>2 + 12</div>
                <ArrowDown size={24} color={COLORS.subtext} />
                <div style={{ fontSize: '2rem', fontFamily: '"JetBrains Mono", monospace', fontWeight: 900, color: COLORS.green }}>14</div>
              </div>

              {/* COLUMN B */}
              <div style={{ flex: 1, minWidth: '300px', display: 'flex', flexDirection: 'column', alignItems: 'center', gap: '20px' }}>
                <div style={{ fontSize: '0.85rem', fontWeight: 800, color: COLORS.purple, letterSpacing: '1px', marginBottom: '20px' }}>COLUMN B</div>
                <div style={{ fontSize: '1.5rem', fontFamily: '"JetBrains Mono", monospace', fontWeight: 800 }}>(2 + 3) * 4</div>
                <ArrowDown size={24} color={COLORS.purple} />
                <div style={{ color: COLORS.purple, fontSize: '0.9rem', fontWeight: 700, fontStyle: 'italic' }}>Python chooses:</div>
                <div style={{ padding: '8px 16px', border: `1px solid ${COLORS.purple}`, borderRadius: '8px', background: 'rgba(168,85,247,0.1)', color: COLORS.purple, fontFamily: '"JetBrains Mono", monospace', fontWeight: 800 }}>2 + 3</div>
                <ArrowDown size={24} color={COLORS.subtext} />
                <div style={{ fontSize: '1.5rem', fontFamily: '"JetBrains Mono", monospace', fontWeight: 800 }}>5 * 4</div>
                <ArrowDown size={24} color={COLORS.subtext} />
                <div style={{ fontSize: '2rem', fontFamily: '"JetBrains Mono", monospace', fontWeight: 900, color: COLORS.green }}>20</div>
              </div>
            </div>

            <SectionTitle badge="VISUAL MENTAL MODEL">4. Make Parentheses Physically Visible</SectionTitle>
            <div style={{ background: COLORS.panel, borderRadius: '16px', border: `1px solid ${COLORS.border}`, padding: '60px 40px', marginBottom: '24px', display: 'flex', flexDirection: 'column', alignItems: 'center', gap: '20px' }}>
              <p style={{ color: COLORS.subtext, fontSize: '1.1rem', marginBottom: '24px', textAlign: 'center' }}>
                Parentheses create a <strong>priority group</strong>.
              </p>

              <div style={{ display: 'flex', alignItems: 'center', gap: '20px', fontSize: '2rem', fontFamily: '"JetBrains Mono", monospace', fontWeight: 800 }}>
                <div style={{ border: `2px solid ${COLORS.purple}`, padding: '16px 24px', borderRadius: '12px', background: 'rgba(168,85,247,0.05)', position: 'relative' }}>
                  <div style={{ position: 'absolute', top: '-12px', left: '50%', transform: 'translateX(-50%)', background: COLORS.panel, padding: '0 8px', fontSize: '0.7rem', color: COLORS.purple, letterSpacing: '1px' }}>GROUP FIRST</div>
                  2 + 3
                </div>
                <div style={{ color: COLORS.subtext }}>* 4</div>
              </div>
              <ArrowDown size={24} color={COLORS.subtext} />
              <div style={{ display: 'flex', alignItems: 'center', gap: '20px', fontSize: '2rem', fontFamily: '"JetBrains Mono", monospace', fontWeight: 800 }}>
                <div style={{ color: COLORS.purple }}>5</div>
                <div style={{ color: COLORS.subtext }}>* 4</div>
              </div>
              <ArrowDown size={24} color={COLORS.subtext} />
              <div style={{ fontSize: '2.5rem', fontFamily: '"JetBrains Mono", monospace', fontWeight: 900, color: COLORS.green }}>
                20
              </div>
            </div>

            <SectionTitle>5. The Terminal Evidence</SectionTitle>
            <div style={{ display: 'flex', gap: '40px', flexWrap: 'wrap', marginBottom: '24px' }}>
              <div style={{ flex: 1, minWidth: '300px', background: '#000', borderRadius: '12px', border: `1px solid ${COLORS.border}`, overflow: 'hidden' }}>
                <div style={{ background: '#111', padding: '12px 20px', display: 'flex', justifyContent: 'space-between', alignItems: 'center', borderBottom: `1px solid ${COLORS.border}` }}>
                  <div style={{ display: 'flex', alignItems: 'center', gap: '8px', color: COLORS.subtext, fontSize: '0.85rem', fontFamily: '"JetBrains Mono", monospace' }}>
                    <TerminalIcon size={16} /> evaluation.py
                  </div>
                  {step === 1 && (
                    <button
                      onClick={() => setStep(2)}
                      style={{ background: COLORS.green, color: '#000', border: 'none', padding: '6px 16px', borderRadius: '6px', fontSize: '0.9rem', fontWeight: 700, cursor: 'pointer', display: 'flex', alignItems: 'center', gap: '6px' }}
                    >
                      <Play size={14} fill="#000" /> Run Code
                    </button>
                  )}
                </div>

                <div style={{ padding: '24px', fontFamily: '"JetBrains Mono", monospace', fontSize: '1.1rem', color: '#e2e8f0', minHeight: '180px' }}>
                  <div style={{ display: 'flex', flexDirection: 'column', gap: '8px' }}>
                    <div><span style={{ color: COLORS.blue }}>a</span> = <span style={{ color: COLORS.text }}>2</span> <span style={{ color: COLORS.amber }}>+</span> <span style={{ color: COLORS.text }}>3</span> <span style={{ color: COLORS.amber }}>*</span> <span style={{ color: COLORS.text }}>4</span></div>
                    <div><span style={{ color: COLORS.blue }}>b</span> = <span style={{ color: COLORS.purple }}>(</span><span style={{ color: COLORS.text }}>2</span> <span style={{ color: COLORS.amber }}>+</span> <span style={{ color: COLORS.text }}>3</span><span style={{ color: COLORS.purple }}>)</span> <span style={{ color: COLORS.amber }}>*</span> <span style={{ color: COLORS.text }}>4</span></div>
                    <br />
                    <div><span style={{ color: COLORS.blue }}>print</span>(a)</div>
                    <div><span style={{ color: COLORS.blue }}>print</span>(b)</div>
                  </div>

                  {step >= 2 && (
                    <motion.div initial={{ opacity: 0 }} animate={{ opacity: 1 }} style={{ marginTop: '20px', display: 'flex', flexDirection: 'column', gap: '8px', color: COLORS.subtext }}>
                      <div>{'>'} Running...</div>
                      <div style={{ color: COLORS.green }}>14</div>
                      <div style={{ color: COLORS.green }}>20</div>
                      <div>{'>'} Done.</div>
                    </motion.div>
                  )}
                </div>
              </div>

              {step >= 2 && (
                <motion.div initial={{ opacity: 0, x: 20 }} animate={{ opacity: 1, x: 0 }} style={{ flex: 1, minWidth: '300px', display: 'flex', flexDirection: 'column', justifyContent: 'center', gap: '30px' }}>
                  <div>
                    <div style={{ fontSize: '0.8rem', fontWeight: 800, color: COLORS.subtext, letterSpacing: '1px', marginBottom: '8px' }}>WHAT WE JUST SAW</div>
                    <div style={{ padding: '16px', background: COLORS.panel, borderRadius: '12px', border: `1px solid ${COLORS.border}`, display: 'flex', flexDirection: 'column', gap: '8px', fontFamily: '"JetBrains Mono", monospace' }}>
                      <div style={{ display: 'flex', justifyContent: 'space-between', alignItems: 'center' }}>
                        <span>2 + 3 * 4</span>
                        <span style={{ color: COLORS.blue }}>3 * 4 first</span>
                        <span style={{ color: COLORS.green }}>14</span>
                      </div>
                      <div style={{ borderTop: `1px dashed ${COLORS.border}`, margin: '4px 0' }} />
                      <div style={{ color: COLORS.subtext }}>Python: <span style={{ color: COLORS.blue }}>a</span> = <span style={{ color: COLORS.green }}>14</span></div>
                    </div>
                  </div>

                  <div>
                    <div style={{ padding: '16px', background: 'rgba(168,85,247,0.05)', borderRadius: '12px', border: `1px solid rgba(168,85,247,0.2)`, display: 'flex', flexDirection: 'column', gap: '8px', fontFamily: '"JetBrains Mono", monospace' }}>
                      <div style={{ display: 'flex', justifyContent: 'space-between', alignItems: 'center' }}>
                        <span>(2 + 3) * 4</span>
                        <span style={{ color: COLORS.purple }}>2 + 3 first</span>
                        <span style={{ color: COLORS.green }}>20</span>
                      </div>
                      <div style={{ borderTop: `1px dashed ${COLORS.border}`, margin: '4px 0' }} />
                      <div style={{ color: COLORS.subtext }}>Python: <span style={{ color: COLORS.blue }}>b</span> = <span style={{ color: COLORS.green }}>20</span></div>
                    </div>
                  </div>
                </motion.div>
              )}
            </div>

            {step >= 2 && (
              <motion.div initial={{ opacity: 0, y: 20 }} animate={{ opacity: 1, y: 0 }}>
                <SectionTitle badge="THE RULE">6. Why Did Python Do That?</SectionTitle>
                <div style={{ background: COLORS.panel, borderRadius: '16px', border: `1px solid ${COLORS.border}`, padding: '40px', marginBottom: '24px' }}>
                  <p style={{ fontSize: '1.1rem', textAlign: 'center', marginBottom: '24px', color: COLORS.text }}>
                    Python follows rules for deciding which part of an expression to evaluate first.
                  </p>

                  {/* Priority Ladder */}
                  <div style={{ display: 'flex', flexDirection: 'column', alignItems: 'center', gap: '16px' }}>
                    <div style={{ padding: '20px 40px', width: '100%', maxWidth: '400px', background: 'rgba(168,85,247,0.1)', border: `2px solid ${COLORS.purple}`, borderRadius: '12px', display: 'flex', alignItems: 'center', gap: '20px' }}>
                      <div style={{ fontSize: '1.5rem', fontWeight: 900, color: COLORS.purple }}>1</div>
                      <div>
                        <div style={{ fontSize: '1.1rem', fontWeight: 800, fontFamily: '"JetBrains Mono", monospace' }}>( )</div>
                        <div style={{ color: COLORS.text }}>Parentheses (evaluate inside first)</div>
                      </div>
                    </div>

                    <ArrowDown size={24} color={COLORS.subtext} />

                    <div style={{ padding: '20px 40px', width: '100%', maxWidth: '400px', background: 'rgba(245,158,11,0.05)', border: `1px solid rgba(245,158,11,0.3)`, borderRadius: '12px', display: 'flex', alignItems: 'center', gap: '20px' }}>
                      <div style={{ fontSize: '1.5rem', fontWeight: 900, color: COLORS.amber }}>2</div>
                      <div>
                        <div style={{ fontSize: '1.1rem', fontWeight: 800, fontFamily: '"JetBrains Mono", monospace' }}>* / // %</div>
                        <div style={{ color: COLORS.text }}>Multiplication family</div>
                      </div>
                    </div>

                    <ArrowDown size={24} color={COLORS.subtext} />

                    <div style={{ padding: '20px 40px', width: '100%', maxWidth: '400px', background: COLORS.bg, border: `1px solid ${COLORS.border}`, borderRadius: '12px', display: 'flex', alignItems: 'center', gap: '20px' }}>
                      <div style={{ fontSize: '1.5rem', fontWeight: 900, color: COLORS.subtext }}>3</div>
                      <div>
                        <div style={{ fontSize: '1.1rem', fontWeight: 800, fontFamily: '"JetBrains Mono", monospace' }}>+ -</div>
                        <div style={{ color: COLORS.subtext }}>Addition / Subtraction</div>
                      </div>
                    </div>
                  </div>
                </div>

                {/* Important Clarification */}
                <div style={{ background: 'rgba(244,63,94,0.05)', border: `1px solid rgba(244,63,94,0.3)`, borderRadius: '12px', padding: '30px', display: 'flex', flexDirection: 'column', alignItems: 'center', textAlign: 'center', gap: '20px', marginBottom: '24px' }}>
                  <h4 style={{ color: COLORS.red, margin: 0, fontSize: '1.1rem', fontWeight: 800 }}>BEGINNER WARNING</h4>
                  <p style={{ color: COLORS.text, fontSize: '1.1rem', margin: 0 }}>
                    Parentheses <strong>do not change the numbers.</strong> They change <strong>which calculation happens first.</strong>
                  </p>
                  <div style={{ display: 'flex', gap: '40px', fontFamily: '"JetBrains Mono", monospace', fontSize: '1.1rem', fontWeight: 800, marginTop: '10px' }}>
                    <div style={{ display: 'flex', flexDirection: 'column', alignItems: 'center', gap: '8px' }}>
                      <div style={{ color: COLORS.subtext }}>2 + 3 * 4</div>
                      <div style={{ color: COLORS.blue, fontSize: '0.9rem' }}>3 * 4 FIRST</div>
                    </div>
                    <div style={{ color: COLORS.subtext, fontSize: '2rem' }}>VS</div>
                    <div style={{ display: 'flex', flexDirection: 'column', alignItems: 'center', gap: '8px' }}>
                      <div style={{ color: COLORS.subtext }}>(2 + 3) * 4</div>
                      <div style={{ color: COLORS.purple, fontSize: '0.9rem' }}>2 + 3 FIRST</div>
                    </div>
                  </div>
                </div>

                <div style={{ display: 'flex', justifyContent: 'center', marginTop: '40px' }}>
                  <button
                    onClick={() => setStep(3)}
                    style={{ background: COLORS.purple, color: '#fff', border: 'none', padding: '14px 40px', borderRadius: '8px', fontSize: '1.1rem', fontWeight: 700, cursor: 'pointer', display: 'flex', alignItems: 'center', gap: '8px' }}
                  >
                    Continue to Experiment <ArrowDown size={18} />
                  </button>
                </div>
              </motion.div>
            )}

          </motion.div>
        )}
      </AnimatePresence>

      {/* 13-22. EXPERIMENT, PREDICTIONS, FINAL MODEL */}
      <AnimatePresence>
        {step >= 3 && (
          <motion.div initial={{ opacity: 0, y: 20 }} animate={{ opacity: 1, y: 0 }} style={{ marginBottom: '100px' }}>
            <SectionTitle badge="YOUR TURN">7. Try Changing the Grouping</SectionTitle>
            <div style={{ background: COLORS.panel, borderRadius: '16px', border: `1px solid ${COLORS.border}`, padding: '40px', marginBottom: '24px' }}>
              <p style={{ color: COLORS.subtext, fontSize: '1.1rem', marginBottom: '24px' }}>
                Toggle the parentheses to see how they change the evaluation order and the final result.
              </p>

              <div style={{ display: 'flex', flexDirection: 'column', alignItems: 'center', gap: '30px' }}>
                <div style={{ display: 'flex', gap: '20px' }}>
                  <button
                    onClick={() => setEvalBState(0)} // Resets our internal mock state for simplicity
                    style={{ background: COLORS.bg, color: COLORS.text, border: `1px solid ${COLORS.border}`, padding: '10px 20px', borderRadius: '8px', cursor: 'pointer', fontWeight: 600 }}
                  >
                    2 + 3 * 4
                  </button>
                  <button
                    onClick={() => setEvalBState(0)}
                    style={{ background: 'rgba(168,85,247,0.1)', color: COLORS.purple, border: `1px solid ${COLORS.purple}`, padding: '10px 20px', borderRadius: '8px', cursor: 'pointer', fontWeight: 600 }}
                  >
                    (2 + 3) * 4
                  </button>
                </div>

                <div style={{ padding: '24px', background: COLORS.bg, borderRadius: '12px', border: `1px solid ${COLORS.border}`, display: 'flex', flexDirection: 'column', alignItems: 'center', gap: '16px', minWidth: '300px' }}>
                  <div style={{ fontSize: '0.85rem', color: COLORS.subtext, letterSpacing: '1px' }}>EVALUATION</div>
                  <div style={{ fontSize: '1.5rem', fontFamily: '"JetBrains Mono", monospace', fontWeight: 800 }}>
                    <span style={{ color: COLORS.purple }}>(</span>2 + 3<span style={{ color: COLORS.purple }}>)</span> * 4
                  </div>
                  <ArrowDown size={20} color={COLORS.subtext} />
                  <div style={{ fontSize: '1.5rem', fontFamily: '"JetBrains Mono", monospace', fontWeight: 800 }}>5 * 4</div>
                  <ArrowDown size={20} color={COLORS.subtext} />
                  <div style={{ fontSize: '2rem', fontFamily: '"JetBrains Mono", monospace', fontWeight: 900, color: COLORS.green }}>20</div>
                </div>
              </div>
            </div>

            <SectionTitle badge="CHALLENGE 1">8. Predict Before You Run</SectionTitle>
            <div style={{ background: COLORS.panel, borderRadius: '16px', border: `1px solid ${COLORS.border}`, padding: '40px', marginBottom: '24px' }}>
              <div style={{ fontSize: '1.8rem', fontFamily: '"JetBrains Mono", monospace', fontWeight: 800, textAlign: 'center', marginBottom: '30px' }}>
                10 + 2 * 5
              </div>
              <h3 style={{ textAlign: 'center', marginBottom: '24px', paddingTop: '10px', fontFamily: '"Inter", sans-serif' }}>What will Python calculate first?</h3>

              {step === 3 ? (
                <div style={{ display: 'flex', flexDirection: 'column', gap: '12px', maxWidth: '400px', margin: '0 auto' }}>
                  <button onClick={() => setStep(4)} style={{ padding: '16px', background: COLORS.bg, border: `1px solid ${COLORS.border}`, borderRadius: '8px', color: COLORS.text, fontSize: '1.1rem', cursor: 'pointer', textAlign: 'left', transition: 'all 0.2s' }}>A. 10 + 2</button>
                  <button onClick={() => setStep(4)} style={{ padding: '16px', background: COLORS.bg, border: `1px solid ${COLORS.border}`, borderRadius: '8px', color: COLORS.text, fontSize: '1.1rem', cursor: 'pointer', textAlign: 'left', transition: 'all 0.2s' }}>B. 2 * 5</button>
                  <button onClick={() => setStep(4)} style={{ padding: '16px', background: COLORS.bg, border: `1px solid ${COLORS.border}`, borderRadius: '8px', color: COLORS.text, fontSize: '1.1rem', cursor: 'pointer', textAlign: 'left', transition: 'all 0.2s' }}>C. 10 * 5</button>
                </div>
              ) : (
                <div style={{ display: 'flex', flexDirection: 'column', alignItems: 'center', gap: '16px' }}>
                  <div style={{ padding: '12px 24px', background: 'rgba(16,185,129,0.1)', color: COLORS.green, borderRadius: '8px', border: `1px solid rgba(16,185,129,0.3)`, fontWeight: 800 }}>
                    Answer: B. 2 * 5
                  </div>
                  <div style={{ display: 'flex', flexDirection: 'column', alignItems: 'center', gap: '12px', marginTop: '20px' }}>
                    <div style={{ fontFamily: '"JetBrains Mono", monospace', fontSize: '1.1rem', fontWeight: 800 }}>10 + <span style={{ color: COLORS.blue }}>2 * 5</span></div>
                    <ArrowDown size={16} color={COLORS.subtext} />
                    <div style={{ fontFamily: '"JetBrains Mono", monospace', fontSize: '1.1rem', fontWeight: 800 }}>10 + <span style={{ color: COLORS.green }}>10</span></div>
                    <ArrowDown size={16} color={COLORS.subtext} />
                    <div style={{ fontFamily: '"JetBrains Mono", monospace', fontSize: '1.5rem', fontWeight: 900, color: COLORS.green }}>20</div>
                  </div>
                </div>
              )}
            </div>

            {step >= 4 && (
              <motion.div initial={{ opacity: 0, y: 20 }} animate={{ opacity: 1, y: 0 }}>
                <SectionTitle badge="CHALLENGE 2">9. Second Prediction</SectionTitle>
                <div style={{ background: COLORS.panel, borderRadius: '16px', border: `1px solid ${COLORS.border}`, padding: '40px', marginBottom: '24px' }}>
                  <div style={{ fontSize: '1.8rem', fontFamily: '"JetBrains Mono", monospace', fontWeight: 800, textAlign: 'center', marginBottom: '30px' }}>
                    (10 + 2) * 5
                  </div>
                  <h3 style={{ textAlign: 'center', marginBottom: '24px', paddingTop: '10px', fontFamily: '"Inter", sans-serif' }}>What will Python calculate first?</h3>

                  {step === 4 ? (
                    <div style={{ display: 'flex', flexDirection: 'column', gap: '12px', maxWidth: '400px', margin: '0 auto' }}>
                      <button onClick={() => setStep(5)} style={{ padding: '16px', background: COLORS.bg, border: `1px solid ${COLORS.border}`, borderRadius: '8px', color: COLORS.text, fontSize: '1.1rem', cursor: 'pointer', textAlign: 'left' }}>A. 10 + 2</button>
                      <button onClick={() => setStep(5)} style={{ padding: '16px', background: COLORS.bg, border: `1px solid ${COLORS.border}`, borderRadius: '8px', color: COLORS.text, fontSize: '1.1rem', cursor: 'pointer', textAlign: 'left' }}>B. 2 * 5</button>
                      <button onClick={() => setStep(5)} style={{ padding: '16px', background: COLORS.bg, border: `1px solid ${COLORS.border}`, borderRadius: '8px', color: COLORS.text, fontSize: '1.1rem', cursor: 'pointer', textAlign: 'left' }}>C. Everything at once</button>
                    </div>
                  ) : (
                    <div style={{ display: 'flex', flexDirection: 'column', alignItems: 'center', gap: '16px' }}>
                      <div style={{ padding: '12px 24px', background: 'rgba(168,85,247,0.1)', color: COLORS.purple, borderRadius: '8px', border: `1px solid rgba(168,85,247,0.3)`, fontWeight: 800 }}>
                        Answer: A. 10 + 2
                      </div>
                      <div style={{ display: 'flex', flexDirection: 'column', alignItems: 'center', gap: '12px', marginTop: '20px' }}>
                        <div style={{ fontFamily: '"JetBrains Mono", monospace', fontSize: '1.1rem', fontWeight: 800 }}><span style={{ color: COLORS.purple }}>(10 + 2)</span> * 5</div>
                        <ArrowDown size={16} color={COLORS.subtext} />
                        <div style={{ fontFamily: '"JetBrains Mono", monospace', fontSize: '1.1rem', fontWeight: 800 }}><span style={{ color: COLORS.green }}>12</span> * 5</div>
                        <ArrowDown size={16} color={COLORS.subtext} />
                        <div style={{ fontFamily: '"JetBrains Mono", monospace', fontSize: '1.5rem', fontWeight: 900, color: COLORS.green }}>60</div>
                      </div>
                    </div>
                  )}
                </div>
              </motion.div>
            )}

            {step >= 5 && (
              <motion.div initial={{ opacity: 0, y: 20 }} animate={{ opacity: 1, y: 0 }}>
                <SectionTitle>10. Comparison Table</SectionTitle>
                <div style={{ background: COLORS.panel, borderRadius: '16px', border: `1px solid ${COLORS.border}`, padding: '40px', marginBottom: '24px', overflowX: 'auto' }}>
                  <table style={{ width: '100%', borderCollapse: 'collapse', minWidth: '500px', textAlign: 'left' }}>
                    <thead>
                      <tr style={{ borderBottom: `2px solid ${COLORS.border}` }}>
                        <th style={{ padding: '16px', color: COLORS.subtext, fontWeight: 800, fontSize: '0.9rem', letterSpacing: '1px' }}>EXPRESSION</th>
                        <th style={{ padding: '16px', color: COLORS.purple, fontWeight: 800, fontSize: '0.9rem', letterSpacing: '1px' }}>FIRST CALCULATION</th>
                        <th style={{ padding: '16px', color: COLORS.green, fontWeight: 800, fontSize: '0.9rem', letterSpacing: '1px' }}>RESULT</th>
                      </tr>
                    </thead>
                    <tbody style={{ fontFamily: '"JetBrains Mono", monospace', fontSize: '1.1rem' }}>
                      <tr style={{ borderBottom: `1px solid ${COLORS.border}` }}>
                        <td style={{ padding: '20px 16px' }}>2 + 3 * 4</td>
                        <td style={{ padding: '20px 16px', color: COLORS.blue, fontWeight: 800 }}>3 * 4</td>
                        <td style={{ padding: '20px 16px', color: COLORS.green, fontWeight: 800 }}>14</td>
                      </tr>
                      <tr>
                        <td style={{ padding: '20px 16px' }}>(2 + 3) * 4</td>
                        <td style={{ padding: '20px 16px', color: COLORS.purple, fontWeight: 800 }}>2 + 3</td>
                        <td style={{ padding: '20px 16px', color: COLORS.green, fontWeight: 800 }}>20</td>
                      </tr>
                    </tbody>
                  </table>
                </div>

                <SectionTitle badge="THE BIG PICTURE">11. Final Mental Model</SectionTitle>
                <div style={{ background: 'linear-gradient(180deg, #18181b 0%, #09090b 100%)', borderRadius: '24px', border: `1px solid rgba(168,85,247,0.3)`, padding: '60px', display: 'flex', flexDirection: 'column', alignItems: 'center', boxShadow: '0 20px 60px rgba(0,0,0,0.5)' }}>

                  <div style={{ display: 'flex', gap: '60px', flexWrap: 'wrap', justifyContent: 'center' }}>

                    <div style={{ display: 'flex', flexDirection: 'column', alignItems: 'center', gap: '16px' }}>
                      <div style={{ fontSize: '0.9rem', fontWeight: 800, color: COLORS.subtext, letterSpacing: '2px', marginBottom: '16px' }}>EXPRESSION</div>
                      <div style={{ fontSize: '1.5rem', fontFamily: '"JetBrains Mono", monospace', fontWeight: 800 }}>2 + 3 * 4</div>
                      <div style={{ height: '40px', width: '2px', background: COLORS.border }} />
                      <div style={{ fontSize: '0.8rem', color: COLORS.subtext, fontStyle: 'italic' }}>Which part first?</div>
                      <div style={{ height: '40px', width: '2px', background: COLORS.border }} />
                      <div style={{ fontSize: '1.5rem', fontFamily: '"JetBrains Mono", monospace', fontWeight: 800, color: COLORS.blue }}>3 * 4</div>
                      <div style={{ height: '40px', width: '2px', background: COLORS.border }} />
                      <div style={{ fontSize: '1.5rem', fontFamily: '"JetBrains Mono", monospace', fontWeight: 800 }}>2 + 12</div>
                      <div style={{ height: '40px', width: '2px', background: COLORS.border }} />
                      <div style={{ fontSize: '2rem', fontFamily: '"JetBrains Mono", monospace', fontWeight: 900, color: COLORS.green }}>14</div>
                    </div>

                    <div style={{ display: 'flex', flexDirection: 'column', alignItems: 'center', gap: '16px' }}>
                      <div style={{ fontSize: '0.9rem', fontWeight: 800, color: COLORS.subtext, letterSpacing: '2px', marginBottom: '16px', opacity: 0 }}>EXPRESSION</div>
                      <div style={{ fontSize: '1.5rem', fontFamily: '"JetBrains Mono", monospace', fontWeight: 800 }}>(2 + 3) * 4</div>
                      <div style={{ height: '40px', width: '2px', background: COLORS.border }} />
                      <div style={{ fontSize: '0.8rem', color: COLORS.purple, fontStyle: 'italic', fontWeight: 700 }}>Parentheses first</div>
                      <div style={{ height: '40px', width: '2px', background: COLORS.border }} />
                      <div style={{ fontSize: '1.5rem', fontFamily: '"JetBrains Mono", monospace', fontWeight: 800, color: COLORS.purple }}>2 + 3</div>
                      <div style={{ height: '40px', width: '2px', background: COLORS.border }} />
                      <div style={{ fontSize: '1.5rem', fontFamily: '"JetBrains Mono", monospace', fontWeight: 800 }}>5 * 4</div>
                      <div style={{ height: '40px', width: '2px', background: COLORS.border }} />
                      <div style={{ fontSize: '2rem', fontFamily: '"JetBrains Mono", monospace', fontWeight: 900, color: COLORS.green }}>20</div>
                    </div>

                  </div>

                  <div style={{ marginTop: '50px', fontSize: '1.3rem', fontWeight: 800, color: COLORS.text, textAlign: 'center', padding: '20px', background: 'rgba(168,85,247,0.1)', borderRadius: '12px', border: `1px solid rgba(168,85,247,0.3)` }}>
                    "Parentheses let you control the grouping of an expression."
                  </div>

                  <div style={{ marginTop: '60px', width: '100%', maxWidth: '600px' }}>
                    <div style={{ fontSize: '1.1rem', marginBottom: '16px', textAlign: 'center' }}>
                      If you see a complicated expression, what should you look for before trying to calculate it?
                    </div>
                    <textarea
                      placeholder="Explain it in your own words..."
                      style={{ width: '100%', minHeight: '120px', padding: '16px', background: COLORS.bg, border: `1px solid ${COLORS.border}`, borderRadius: '12px', color: COLORS.text, fontSize: '1rem', outline: 'none', resize: 'vertical' }}
                    />
                    <div style={{ display: 'flex', justifyContent: 'center', marginTop: '16px' }}>
                      <button style={{ background: COLORS.green, color: '#000', border: 'none', padding: '12px 32px', borderRadius: '8px', fontSize: '1.1rem', fontWeight: 700, cursor: 'pointer' }}>Complete Task</button>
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

export default ParenthesesEvaluationLab;
