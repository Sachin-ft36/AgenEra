import React, { useState, useEffect } from 'react';
import { motion, AnimatePresence } from 'framer-motion';
import { ArrowRight, CheckCircle2, RotateCcw, AlertTriangle, Play, FileCode2, Terminal as TerminalIcon, ShieldAlert, Bug, Search, Microscope, FlaskConical, GraduationCap } from 'lucide-react';
import { useLearningStore } from '../../../store/useLearningStore';
import { InteractionBlock } from '../blocks/InteractionBlock';

const COLORS = {
  bg: '#09090b',
  panel: '#18181b',
  border: '#27272a',
  text: '#f8fafc',
  subtext: '#94a3b8',
  purple: '#a855f7',
  blue: '#3b82f6',
  cyan: '#06b6d4',
  amber: '#f59e0b',
  green: '#10b981',
  red: '#ef4444',
};

const SectionTitle = ({ title, subtitle }: { title: string, subtitle?: string }) => (
  <div style={{ margin: '60px 0 30px 0', borderLeft: `4px solid ${COLORS.purple}`, paddingLeft: '16px' }}>
    <h2 style={{ fontSize: '1.8rem', fontWeight: 900, color: COLORS.text, margin: '0 0 8px 0', letterSpacing: '-0.5px' }}>{title}</h2>
    {subtitle && <p style={{ fontSize: '1.1rem', color: COLORS.subtext, margin: 0, fontWeight: 500 }}>{subtitle}</p>}
  </div>
);

type ActionItem = {
  id: string;
  label: string;
  icon: React.ReactNode;
  step: number;
};

const AVAILABLE_ACTIONS: ActionItem[] = [
  { id: 'change', label: 'Change One Thing', icon: <Play size={16} />, step: 5 },
  { id: 'inspect', label: 'Inspect Values & Types', icon: <Search size={16} />, step: 3 },
  { id: 'retest', label: 'Retest the Code', icon: <RotateCcw size={16} />, step: 6 },
  { id: 'reproduce', label: 'Reproduce the Bug', icon: <Bug size={16} />, step: 1 },
  { id: 'hypothesis', label: 'Form a Hypothesis', icon: <FlaskConical size={16} />, step: 4 },
  { id: 'error', label: 'Read the Error', icon: <TerminalIcon size={16} />, step: 2 },
  { id: 'understand', label: 'Understand the Result', icon: <GraduationCap size={16} />, step: 7 },
];

export const EngineeringLoopSortLab: React.FC = () => {
  const { activeTaskId, recordEvidence } = useLearningStore();
  const [activeNode, setActiveNode] = useState(0);
  const [loopItems, setLoopItems] = useState<ActionItem[]>([]);
  const [feedback, setFeedback] = useState<{show: boolean, type: 'error'|'success', msg: string, reasons?: string[]}>({ show: false, type: 'success', msg: '' });

  const handleActionClick = (action: ActionItem) => {
    if (loopItems.find(i => i.id === action.id)) return;
    
    const expectedStep = loopItems.length + 1;
    
    if (action.step !== expectedStep) {
      // Provide why/why-not feedback
      let reasons: string[] = [];
      if (action.id === 'change' && loopItems.length < 5) {
        reasons = ['What value entered?', 'What type was it?', 'What operation happened?'];
      } else if (action.id === 'retest' && !loopItems.find(i => i.id === 'change')) {
        reasons = ['You haven\'t changed anything to test yet.'];
      } else {
        reasons = ['You are missing a crucial evidence collection step before this.'];
      }

      setFeedback({
        show: true,
        type: 'error',
        msg: 'NOT YET: You are trying to act before collecting enough evidence.',
        reasons
      });
      return;
    }

    setFeedback({ show: false, type: 'success', msg: '' });
    setLoopItems([...loopItems, action]);
  };

  const isComplete = loopItems.length === 7;

  useEffect(() => {
    if (isComplete && activeTaskId) {
      recordEvidence(activeTaskId, 'req_el_loop', true);
    }
  }, [isComplete, activeTaskId, recordEvidence]);

  return (
    <div style={{ maxWidth: '1000px', margin: '0 auto', fontFamily: '"Inter", sans-serif', color: COLORS.text, paddingBottom: '120px' }}>
      
      {/* 1. HERO & 2. CORE IDEA */}
      <div style={{ textAlign: 'center', marginBottom: '60px', paddingTop: '20px' }}>
        <div style={{ color: COLORS.subtext, fontSize: '0.85rem', fontWeight: 800, letterSpacing: '2px', marginBottom: '16px' }}>SECTION 10</div>
        <h1 style={{ fontSize: '2.5rem', fontWeight: 900, letterSpacing: '-1px', margin: '0 0 16px 0', color: COLORS.text }}>Explain Your Engineering Loop</h1>
        <p style={{ fontSize: '1.2rem', color: COLORS.subtext, fontWeight: 500, fontStyle: 'italic', maxWidth: '600px', margin: '0 auto 40px auto' }}>
          "Don't just know the steps. Know why each step exists."
        </p>

        <div style={{ background: COLORS.panel, borderRadius: '16px', border: `1px solid ${COLORS.border}`, padding: '40px', marginBottom: '40px' }}>
          <h3 style={{ color: COLORS.purple, fontSize: '1.4rem', fontWeight: 900, marginBottom: '24px' }}>THE ENGINEERING LOOP</h3>
          <p style={{ fontSize: '1.1rem', marginBottom: '32px' }}>A failure is not the end of the process. It is the beginning of an investigation.</p>
          
          <div style={{ display: 'flex', flexDirection: 'column', alignItems: 'center', gap: '16px', fontWeight: 900 }}>
            <div style={{ color: COLORS.red }}>Unexpected Result</div>
            <ArrowRight size={20} color={COLORS.subtext} style={{ transform: 'rotate(90deg)' }} />
            <div style={{ color: COLORS.blue }}>Evidence</div>
            <ArrowRight size={20} color={COLORS.subtext} style={{ transform: 'rotate(90deg)' }} />
            <div style={{ color: COLORS.purple }}>Reasoning</div>
            <ArrowRight size={20} color={COLORS.subtext} style={{ transform: 'rotate(90deg)' }} />
            <div style={{ color: COLORS.amber }}>Small Change</div>
            <ArrowRight size={20} color={COLORS.subtext} style={{ transform: 'rotate(90deg)' }} />
            <div style={{ color: COLORS.green }}>Retest</div>
            <ArrowRight size={20} color={COLORS.subtext} style={{ transform: 'rotate(90deg)' }} />
            <div style={{ color: COLORS.green }}>New Result</div>
            <RotateCcw size={24} color={COLORS.purple} style={{ marginTop: '16px' }} />
            <div style={{ color: COLORS.subtext, fontSize: '0.9rem', fontStyle: 'italic' }}>Every new result becomes new evidence.</div>
          </div>
        </div>
      </div>

      {/* 3. WHY THE LOOP EXISTS */}
      <div style={{ display: 'flex', gap: '30px', flexWrap: 'wrap', marginBottom: '60px' }}>
        <div style={{ flex: 1 }}>
          <h3 style={{ fontSize: '1.4rem', color: COLORS.text, marginBottom: '16px' }}>Why Do Engineers Use a Loop?</h3>
          <p style={{ color: COLORS.subtext, marginBottom: '24px', lineHeight: 1.6 }}>Software behavior is often more complicated than it first appears. You may have an assumption about what the code is doing, but the program may be doing something different. The loop replaces assumptions with evidence.</p>
          <div style={{ display: 'inline-block', background: 'rgba(239,68,68,0.1)', color: COLORS.red, padding: '12px 24px', borderRadius: '8px', fontWeight: 900, border: `1px solid ${COLORS.red}` }}>
            ASSUMPTION ≠ REAL BEHAVIOR
          </div>
        </div>
        
        <div style={{ flex: 1, display: 'flex', flexDirection: 'column', gap: '16px' }}>
          <div style={{ background: 'rgba(239,68,68,0.05)', padding: '20px', borderRadius: '8px', border: `1px solid rgba(239,68,68,0.3)` }}>
            <div style={{ color: COLORS.red, fontSize: '0.8rem', fontWeight: 900, marginBottom: '8px' }}>GUESSING</div>
            <div style={{ color: COLORS.subtext, fontSize: '0.9rem' }}>"I think this is the problem." <ArrowRight size={14} style={{ display: 'inline', verticalAlign: 'middle' }} /> Random Change <ArrowRight size={14} style={{ display: 'inline', verticalAlign: 'middle' }} /> Unknown Result</div>
          </div>
          <div style={{ background: 'rgba(16,185,129,0.05)', padding: '20px', borderRadius: '8px', border: `1px solid ${COLORS.green}` }}>
            <div style={{ color: COLORS.green, fontSize: '0.8rem', fontWeight: 900, marginBottom: '8px' }}>ENGINEERING</div>
            <div style={{ color: COLORS.text, fontSize: '0.9rem', lineHeight: 1.8 }}>
              1. "I observed this."<br/>
              2. "I think this explains it."<br/>
              3. "I will change ONE thing."<br/>
              4. "I will test that explanation."
            </div>
          </div>
        </div>
      </div>

      {/* 4 to 9. STEP BY STEP EXPLANATIONS */}
      <SectionTitle title="The Complete Loop" subtitle="Click each node to see why it exists." />
      
      <div style={{ display: 'flex', gap: '30px', flexWrap: 'wrap', marginBottom: '60px' }}>
        <div style={{ flex: '0 0 250px', display: 'flex', flexDirection: 'column', gap: '12px' }}>
          {['01 OBSERVE', '02 REASON', '03 CHANGE', '04 TEST', '05 LEARN'].map((step, i) => (
            <button 
              key={i} 
              onClick={() => setActiveNode(i)}
              style={{ padding: '16px', borderRadius: '8px', border: `1px solid ${activeNode === i ? COLORS.purple : COLORS.border}`, background: activeNode === i ? 'rgba(168,85,247,0.1)' : COLORS.panel, color: activeNode === i ? COLORS.purple : COLORS.text, fontWeight: 900, cursor: 'pointer', textAlign: 'left' }}
            >
              {step}
            </button>
          ))}
        </div>

        <div style={{ flex: 1, background: COLORS.panel, borderRadius: '12px', border: `1px solid ${COLORS.border}`, padding: '40px', minHeight: '300px' }}>
          <AnimatePresence mode="wait">
            {activeNode === 0 && (
              <motion.div key="n0" initial={{ opacity: 0 }} animate={{ opacity: 1 }} exit={{ opacity: 0 }}>
                <h3 style={{ fontSize: '1.4rem', color: COLORS.text, marginBottom: '16px' }}>01 — Observe</h3>
                <p style={{ color: COLORS.subtext, marginBottom: '24px' }}>Start with what actually happened. Do not immediately jump to conclusions.</p>
                <div style={{ display: 'flex', gap: '16px' }}>
                  <div style={{ flex: 1, background: '#000', padding: '16px', borderRadius: '8px', border: `1px solid ${COLORS.border}` }}>
                    <div style={{ color: COLORS.subtext, fontSize: '0.8rem', fontWeight: 900 }}>EXPECTED</div>
                    <div style={{ color: COLORS.text, marginTop: '8px' }}>What did I expect?</div>
                  </div>
                  <div style={{ flex: 1, background: '#000', padding: '16px', borderRadius: '8px', border: `1px solid ${COLORS.border}` }}>
                    <div style={{ color: COLORS.subtext, fontSize: '0.8rem', fontWeight: 900 }}>ACTUAL</div>
                    <div style={{ color: COLORS.red, marginTop: '8px' }}>What happened?</div>
                  </div>
                  <div style={{ flex: 1, background: '#000', padding: '16px', borderRadius: '8px', border: `1px solid ${COLORS.border}` }}>
                    <div style={{ color: COLORS.subtext, fontSize: '0.8rem', fontWeight: 900 }}>DIFFERENCE</div>
                    <div style={{ color: COLORS.amber, marginTop: '8px' }}>How are they different?</div>
                  </div>
                </div>
              </motion.div>
            )}
            {activeNode === 1 && (
              <motion.div key="n1" initial={{ opacity: 0 }} animate={{ opacity: 1 }} exit={{ opacity: 0 }}>
                <h3 style={{ fontSize: '1.4rem', color: COLORS.text, marginBottom: '16px' }}>02 — Reason</h3>
                <p style={{ color: COLORS.subtext, marginBottom: '24px' }}>Use evidence to form a hypothesis. It's a hypothesis, not a fact, because it still needs to be tested.</p>
                <div style={{ background: '#000', padding: '24px', borderRadius: '8px', border: `1px solid ${COLORS.border}` }}>
                  <div style={{ color: COLORS.blue, fontWeight: 900 }}>OBSERVATION</div>
                  <div style={{ color: COLORS.text, marginBottom: '12px' }}>age is a string.</div>
                  <div style={{ color: COLORS.blue, fontWeight: 900 }}>OPERATION</div>
                  <div style={{ color: COLORS.text, marginBottom: '12px' }}>age + 5</div>
                  <div style={{ color: COLORS.purple, fontWeight: 900 }}>HYPOTHESIS</div>
                  <div style={{ color: COLORS.text, fontStyle: 'italic' }}>"The calculation is failing because the input value is still a string."</div>
                </div>
              </motion.div>
            )}
            {activeNode === 2 && (
              <motion.div key="n2" initial={{ opacity: 0 }} animate={{ opacity: 1 }} exit={{ opacity: 0 }}>
                <h3 style={{ fontSize: '1.4rem', color: COLORS.text, marginBottom: '16px' }}>03 — Change</h3>
                <p style={{ color: COLORS.subtext, marginBottom: '24px' }}>Make the smallest change that tests your hypothesis.</p>
                <div style={{ display: 'flex', gap: '24px' }}>
                  <div style={{ flex: 1, background: 'rgba(239,68,68,0.05)', padding: '16px', borderRadius: '8px', border: `1px solid rgba(239,68,68,0.3)` }}>
                    <div style={{ color: COLORS.red, fontWeight: 900, marginBottom: '8px' }}>5 CHANGES</div>
                    <div style={{ color: COLORS.text }}>→ unclear cause</div>
                  </div>
                  <div style={{ flex: 1, background: 'rgba(16,185,129,0.05)', padding: '16px', borderRadius: '8px', border: `1px solid ${COLORS.green}` }}>
                    <div style={{ color: COLORS.green, fontWeight: 900, marginBottom: '8px' }}>ONE CHANGE</div>
                    <div style={{ color: COLORS.text }}>→ clear experiment</div>
                  </div>
                </div>
              </motion.div>
            )}
            {activeNode === 3 && (
              <motion.div key="n3" initial={{ opacity: 0 }} animate={{ opacity: 1 }} exit={{ opacity: 0 }}>
                <h3 style={{ fontSize: '1.4rem', color: COLORS.text, marginBottom: '16px' }}>04 — Test</h3>
                <p style={{ color: COLORS.subtext, marginBottom: '24px' }}>Run the same situation again and compare the result. Multiple test cases give stronger evidence.</p>
                <div style={{ background: '#000', padding: '16px', borderRadius: '8px', border: `1px solid ${COLORS.border}`, display: 'flex', justifyContent: 'space-around', alignItems: 'center' }}>
                  <div style={{ textAlign: 'center' }}>
                    <div style={{ color: COLORS.subtext, fontSize: '0.8rem', fontWeight: 900 }}>INPUT</div>
                    <div style={{ color: COLORS.text }}>22</div>
                  </div>
                  <div style={{ textAlign: 'center' }}>
                    <div style={{ color: COLORS.subtext, fontSize: '0.8rem', fontWeight: 900 }}>EXPECTED</div>
                    <div style={{ color: COLORS.text }}>27</div>
                  </div>
                  <div style={{ textAlign: 'center' }}>
                    <div style={{ color: COLORS.subtext, fontSize: '0.8rem', fontWeight: 900 }}>ACTUAL</div>
                    <div style={{ color: COLORS.text }}>27</div>
                  </div>
                  <div style={{ color: COLORS.green, fontWeight: 900 }}>✓ PASS</div>
                </div>
              </motion.div>
            )}
            {activeNode === 4 && (
              <motion.div key="n4" initial={{ opacity: 0 }} animate={{ opacity: 1 }} exit={{ opacity: 0 }}>
                <h3 style={{ fontSize: '1.4rem', color: COLORS.text, marginBottom: '16px' }}>05 — Learn</h3>
                <p style={{ color: COLORS.subtext, marginBottom: '24px' }}>Use the result to update your understanding. This is the final payoff.</p>
                <div style={{ background: 'rgba(16,185,129,0.1)', padding: '24px', borderRadius: '8px', border: `1px solid ${COLORS.green}` }}>
                  <div style={{ color: COLORS.green, fontWeight: 900, marginBottom: '12px' }}>NEW UNDERSTANDING</div>
                  <div style={{ color: COLORS.text, fontSize: '1.1rem', lineHeight: 1.5 }}>
                    "input() returns text, so numeric input must be deliberately converted before numeric operations."
                  </div>
                </div>
              </motion.div>
            )}
          </AnimatePresence>
        </div>
      </div>

      {/* 10 to 14. REAL DEBUGGING EXAMPLE */}
      <SectionTitle title="Let's Run the Loop" subtitle="Debugging is not only about crashes." />
      <div style={{ display: 'flex', gap: '30px', flexWrap: 'wrap', marginBottom: '60px' }}>
        <div style={{ flex: 1, background: '#000', borderRadius: '12px', border: `1px solid ${COLORS.border}`, padding: '30px' }}>
          <div style={{ fontFamily: '"JetBrains Mono", monospace', marginBottom: '24px' }}>
            <span style={{ color: COLORS.text }}>price</span> = <span style={{ color: COLORS.blue }}>input</span>(<span style={{ color: COLORS.amber }}>"Price: "</span>)<br/>
            <span style={{ color: COLORS.text }}>quantity</span> = <span style={{ color: COLORS.green }}>2</span><br/><br/>
            <span style={{ color: COLORS.text }}>total</span> = price * quantity<br/><br/>
            <span style={{ color: COLORS.blue }}>print</span>(total)
          </div>
          <div style={{ color: COLORS.subtext, marginBottom: '8px' }}>Input: <span style={{ color: COLORS.text }}>50</span></div>
          <div style={{ color: COLORS.subtext }}>Expected: <span style={{ color: COLORS.green }}>100</span></div>
          <div style={{ color: COLORS.subtext, marginTop: '8px' }}>Actual: <span style={{ color: COLORS.red, fontWeight: 900 }}>5050</span></div>
          <p style={{ color: COLORS.amber, marginTop: '24px', fontWeight: 600 }}>Something is wrong, but Python did not crash.</p>
        </div>

        <div style={{ flex: 1.5, background: COLORS.panel, borderRadius: '12px', border: `1px solid ${COLORS.border}`, padding: '30px', display: 'flex', flexDirection: 'column', gap: '20px' }}>
          <div style={{ display: 'flex', alignItems: 'center', gap: '16px' }}>
            <div style={{ background: '#000', color: COLORS.purple, padding: '8px 12px', borderRadius: '8px', fontWeight: 900, border: `1px solid ${COLORS.purple}` }}>REASON</div>
            <div style={{ color: COLORS.text, fontFamily: '"JetBrains Mono", monospace' }}>"50" * 2 → string repetition</div>
          </div>
          <div style={{ display: 'flex', alignItems: 'center', gap: '16px' }}>
            <div style={{ background: '#000', color: COLORS.amber, padding: '8px 12px', borderRadius: '8px', fontWeight: 900, border: `1px solid ${COLORS.amber}` }}>CHANGE</div>
            <div style={{ color: COLORS.text, fontFamily: '"JetBrains Mono", monospace' }}>price = <span style={{ color: COLORS.green }}>float(</span>input(...)<span style={{ color: COLORS.green }}>)</span></div>
          </div>
          <div style={{ display: 'flex', alignItems: 'center', gap: '16px' }}>
            <div style={{ background: '#000', color: COLORS.green, padding: '8px 12px', borderRadius: '8px', fontWeight: 900, border: `1px solid ${COLORS.green}` }}>TEST</div>
            <div style={{ color: COLORS.text, fontFamily: '"JetBrains Mono", monospace' }}>50.0 * 2 → 100.0 <span style={{ color: COLORS.green }}>✓</span></div>
          </div>
          <div style={{ background: 'rgba(168,85,247,0.1)', padding: '16px', borderRadius: '8px', border: `1px solid ${COLORS.purple}`, marginTop: '12px' }}>
            <div style={{ color: COLORS.purple, fontWeight: 900, marginBottom: '8px' }}>LEARN</div>
            <div style={{ color: COLORS.text }}>The loop gave us a result. The result gave us evidence. The evidence strengthened our understanding.</div>
          </div>
        </div>
      </div>

      {/* 15, 16, 17. BUILD YOUR ENGINEERING LOOP */}
      <SectionTitle title="Build Your Engineering Loop" subtitle="Click the steps below in the exact order an engineer investigates a crash." />
      
      <InteractionBlock type="interactive" isCompleted={isComplete}>
      <div style={{ display: 'flex', gap: '30px', flexWrap: 'wrap', marginBottom: '60px' }}>
        <div style={{ flex: 1, background: COLORS.panel, borderRadius: '12px', border: `1px solid ${COLORS.border}`, padding: '24px' }}>
          <h3 style={{ fontSize: '1rem', color: COLORS.subtext, fontWeight: 900, letterSpacing: '1px', marginBottom: '24px' }}>AVAILABLE ACTIONS</h3>
          <div style={{ display: 'flex', flexDirection: 'column', gap: '12px' }}>
            {AVAILABLE_ACTIONS.map(action => {
              const isUsed = loopItems.find(i => i.id === action.id);
              return (
                <button 
                  key={action.id}
                  onClick={() => handleActionClick(action)}
                  disabled={!!isUsed || isComplete}
                  style={{ 
                    background: isUsed ? COLORS.bg : '#000', 
                    border: `1px solid ${isUsed ? COLORS.border : COLORS.purple}`, 
                    color: isUsed ? COLORS.subtext : COLORS.text, 
                    padding: '16px', borderRadius: '8px', textAlign: 'left', cursor: isUsed || isComplete ? 'default' : 'pointer',
                    display: 'flex', alignItems: 'center', gap: '12px', fontWeight: 800,
                    opacity: isUsed ? 0.5 : 1
                  }}>
                  {action.icon}
                  {action.label}
                </button>
              );
            })}
          </div>
        </div>

        <div style={{ flex: 1.5, background: '#000', borderRadius: '12px', border: `1px solid ${isComplete ? COLORS.green : COLORS.border}`, padding: '24px', display: 'flex', flexDirection: 'column' }}>
          <h3 style={{ fontSize: '1rem', color: isComplete ? COLORS.green : COLORS.subtext, fontWeight: 900, letterSpacing: '1px', marginBottom: '24px' }}>YOUR ENGINEERING LOOP</h3>
          
          <div style={{ flex: 1, display: 'flex', flexDirection: 'column', gap: '12px' }}>
            <AnimatePresence>
              {loopItems.length === 0 && (
                <motion.div initial={{ opacity: 0 }} animate={{ opacity: 1 }} style={{ color: COLORS.subtext, textAlign: 'center', marginTop: '60px', fontStyle: 'italic' }}>
                  Click an action to start your loop.
                </motion.div>
              )}
              
              {loopItems.map((item, idx) => (
                <motion.div 
                  key={item.id} 
                  initial={{ opacity: 0, y: 10 }} animate={{ opacity: 1, y: 0 }} 
                  style={{ background: COLORS.panel, padding: '16px', borderRadius: '8px', border: `1px solid ${COLORS.border}`, display: 'flex', alignItems: 'center', gap: '16px' }}
                >
                  <div style={{ background: COLORS.bg, color: COLORS.purple, width: '30px', height: '30px', borderRadius: '50%', display: 'flex', alignItems: 'center', justifyContent: 'center', fontWeight: 900 }}>{idx + 1}</div>
                  <div style={{ flex: 1 }}>
                    <div style={{ color: COLORS.text, fontWeight: 900 }}>{item.label}</div>
                    <div style={{ color: COLORS.subtext, fontSize: '0.85rem', marginTop: '4px' }}>
                      {item.id === 'reproduce' && 'First make sure the behavior is real and repeatable.'}
                      {item.id === 'error' && 'Now collect the program\'s own evidence.'}
                      {item.id === 'inspect' && 'Find out what data actually reached the failing operation.'}
                      {item.id === 'hypothesis' && 'Use that evidence to propose a possible cause.'}
                      {item.id === 'change' && 'Make the smallest change that tests the hypothesis.'}
                      {item.id === 'retest' && 'Run the same situation again.'}
                      {item.id === 'understand' && 'Compare the result and update your mental model.'}
                    </div>
                  </div>
                </motion.div>
              ))}
            </AnimatePresence>
            
            {feedback.show && (
              <motion.div initial={{ opacity: 0, y: 10 }} animate={{ opacity: 1, y: 0 }} style={{ background: 'rgba(239,68,68,0.1)', padding: '20px', borderRadius: '8px', border: `1px solid ${COLORS.red}`, marginTop: 'auto' }}>
                <div style={{ color: COLORS.red, fontWeight: 900, marginBottom: '12px' }}>{feedback.msg}</div>
                {feedback.reasons && feedback.reasons.length > 0 && (
                  <div style={{ color: COLORS.text, fontSize: '0.9rem' }}>
                    <div style={{ marginBottom: '8px', color: COLORS.subtext }}>What you still don't know:</div>
                    <ul style={{ margin: 0, paddingLeft: '20px' }}>
                      {feedback.reasons.map((r, i) => <li key={i}>{r}</li>)}
                    </ul>
                  </div>
                )}
                <button onClick={() => setFeedback({ show: false, type: 'success', msg: '' })} style={{ marginTop: '16px', background: COLORS.bg, border: `1px solid ${COLORS.border}`, color: COLORS.text, padding: '8px 16px', borderRadius: '4px', cursor: 'pointer' }}>Try Again</button>
              </motion.div>
            )}

            {isComplete && (
              <motion.div initial={{ opacity: 0 }} animate={{ opacity: 1 }} style={{ marginTop: 'auto', background: 'rgba(16,185,129,0.1)', padding: '20px', borderRadius: '8px', border: `1px solid ${COLORS.green}`, textAlign: 'center' }}>
                <CheckCircle2 size={32} color={COLORS.green} style={{ margin: '0 auto 12px auto' }} />
                <div style={{ color: COLORS.green, fontWeight: 900, fontSize: '1.2rem' }}>ENGINEERING LOOP COMPLETE</div>
              </motion.div>
            )}
          </div>
          
          <button onClick={() => { setLoopItems([]); setFeedback({ show: false, type: 'success', msg: '' }); }} style={{ background: 'transparent', border: 'none', color: COLORS.subtext, cursor: 'pointer', marginTop: '24px', display: 'flex', alignItems: 'center', gap: '8px', alignSelf: 'flex-start' }}>
            <RotateCcw size={14} /> Reset
          </button>
        </div>
      </div>
      </InteractionBlock>

      {/* 20 & 21 & 25 & 26. FINAL SCENARIO, AI, TRANSITION */}
      <SectionTitle title="One Final Investigation" subtitle="A structured engineering incident report." />
      <div style={{ display: 'flex', gap: '30px', flexWrap: 'wrap' }}>
        <div style={{ flex: 1, display: 'flex', flexDirection: 'column', gap: '30px' }}>
          <div style={{ background: COLORS.panel, borderRadius: '12px', border: `1px solid ${COLORS.border}`, padding: '30px' }}>
            <h3 style={{ fontSize: '1.2rem', color: COLORS.text, marginBottom: '20px' }}>The Final Rule</h3>
            <div style={{ color: COLORS.red, marginBottom: '16px', fontWeight: 600 }}>"Don't change code because you are frustrated."</div>
            <div style={{ color: COLORS.green, fontWeight: 600 }}>"Change code because you have evidence."</div>
          </div>
          
          <div style={{ background: 'rgba(59,130,246,0.05)', borderRadius: '12px', border: `1px solid rgba(59,130,246,0.3)`, padding: '30px' }}>
            <h3 style={{ fontSize: '1.2rem', color: COLORS.blue, marginBottom: '20px' }}>When Using AI</h3>
            <p style={{ color: COLORS.subtext, marginBottom: '16px' }}>Don't ask: <strong>"Fix this code."</strong><br/>Instead, provide the evidence and ask: <strong>"What should I inspect or test next?"</strong></p>
            <div style={{ color: COLORS.blue, fontWeight: 900, fontSize: '0.9rem' }}>AI should accelerate your investigation, not replace it.</div>
          </div>
        </div>

        <div style={{ flex: 1.5, background: '#000', borderRadius: '12px', border: `1px solid ${COLORS.border}`, padding: '40px', textAlign: 'center' }}>
          <div style={{ color: COLORS.subtext, fontSize: '0.85rem', fontWeight: 900, letterSpacing: '1px', marginBottom: '24px' }}>YOU ARE READY</div>
          <h3 style={{ fontSize: '1.8rem', color: COLORS.text, margin: '0 0 24px 0' }}>You now have a debugging loop.</h3>
          <p style={{ color: COLORS.subtext, marginBottom: '40px' }}>You can use the exact same loop as the systems you build become larger.</p>
          
          <div style={{ display: 'flex', flexDirection: 'column', alignItems: 'center', gap: '12px', fontFamily: '"JetBrains Mono", monospace', color: COLORS.text, fontWeight: 900 }}>
            <div>PYTHON SCRIPT</div>
            <ArrowRight size={16} color={COLORS.subtext} style={{ transform: 'rotate(90deg)' }} />
            <div>APIs & DATABASES</div>
            <ArrowRight size={16} color={COLORS.subtext} style={{ transform: 'rotate(90deg)' }} />
            <div>BACKEND SYSTEMS</div>
            <ArrowRight size={16} color={COLORS.subtext} style={{ transform: 'rotate(90deg)' }} />
            <div style={{ color: COLORS.purple }}>AI AGENTS & PRODUCTION</div>
          </div>
          
          <div style={{ marginTop: '40px', padding: '16px', background: 'rgba(168,85,247,0.1)', borderRadius: '8px', border: `1px solid ${COLORS.purple}`, color: COLORS.purple, fontWeight: 900, fontSize: '1.1rem' }}>
            OBSERVE → REASON → CHANGE → TEST → LEARN
          </div>
        </div>
      </div>

    </div>
  );
};
