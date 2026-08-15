import React, { useState, useEffect } from 'react';
import { motion, AnimatePresence } from 'framer-motion';
import { ArrowRight, CheckCircle2, User, Bot, Play, FileCode2, Terminal as TerminalIcon, HelpCircle, Code2, ShieldAlert, Zap, BookOpen } from 'lucide-react';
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
  <div style={{ margin: '60px 0 30px 0', borderLeft: `4px solid ${COLORS.blue}`, paddingLeft: '16px' }}>
    <h2 style={{ fontSize: '1.8rem', fontWeight: 900, color: COLORS.text, margin: '0 0 8px 0', letterSpacing: '-0.5px' }}>{title}</h2>
    {subtitle && <p style={{ fontSize: '1.1rem', color: COLORS.subtext, margin: 0, fontWeight: 500 }}>{subtitle}</p>}
  </div>
);

export const TechnicalAnswerFramework: React.FC = () => {
  const { activeTaskId, recordEvidence } = useLearningStore();
  // Q1 State
  const [q1State, setQ1State] = useState<'question' | 'think' | 'build' | 'model'>('question');
  const [q1ThinkSelected, setQ1ThinkSelected] = useState<string[]>([]);
  const [q1AnsRule, setQ1AnsRule] = useState('');
  
  // Predict Before Running State
  const [pbrState, setPbrState] = useState<'idle' | 'run'>('idle');
  
  // Rapid Fire State
  const [rfIndex, setRfIndex] = useState(0);
  const [rfAns, setRfAns] = useState('');
  const [rfFeedback, setRfFeedback] = useState<'none' | 'correct' | 'rethink'>('none');
  
  const rapidFireQs = [
    { q: 'What type does input() return?', a: 'str' },
    { q: 'What does = do?', a: 'assign' },
    { q: 'What does == produce?', a: 'boolean' },
    { q: 'What is /?', a: 'true division' },
    { q: 'What is //?', a: 'floor division' }
  ];

  const checkRfAns = () => {
    const cur = rapidFireQs[rfIndex];
    if (rfAns.toLowerCase().includes(cur.a.split(' ')[0])) {
      setRfFeedback('correct');
      setTimeout(() => {
        if (rfIndex < 4) { 
          setRfIndex(i => i + 1); 
          setRfAns(''); 
          setRfFeedback('none'); 
        } else if (rfIndex === 4) {
          setRfIndex(5); // Mark as done
        }
      }, 1500);
    } else {
      setRfFeedback('rethink');
    }
  };

  useEffect(() => {
    if (q1State === 'model' && activeTaskId) recordEvidence(activeTaskId, 'req_taf_q1_model', true);
  }, [q1State, activeTaskId, recordEvidence]);

  useEffect(() => {
    if (pbrState === 'run' && activeTaskId) recordEvidence(activeTaskId, 'req_taf_pbr', true);
  }, [pbrState, activeTaskId, recordEvidence]);

  useEffect(() => {
    if (rfIndex >= 5 && activeTaskId) recordEvidence(activeTaskId, 'req_taf_rf_done', true);
  }, [rfIndex, activeTaskId, recordEvidence]);

  return (
    <div style={{ maxWidth: '1000px', margin: '0 auto', fontFamily: '"Inter", sans-serif', color: COLORS.text, paddingBottom: '120px' }}>
      
      {/* 1. HERO */}
      <div style={{ textAlign: 'center', marginBottom: '60px', paddingTop: '20px' }}>
        <div style={{ color: COLORS.subtext, fontSize: '0.85rem', fontWeight: 800, letterSpacing: '2px', marginBottom: '16px' }}>SECTION 11</div>
        <h1 style={{ fontSize: '2.5rem', fontWeight: 900, letterSpacing: '-1px', margin: '0 0 16px 0', color: COLORS.text }}>Your First Technical Question</h1>
        <p style={{ fontSize: '1.2rem', color: COLORS.subtext, fontWeight: 500, fontStyle: 'italic', maxWidth: '600px', margin: '0 auto 40px auto' }}>
          "Think first. Explain clearly. Then support your answer with an example."
        </p>

        <p style={{ fontSize: '1.1rem', marginBottom: '32px' }}>A technical interview is not only about knowing the answer. The interviewer wants to see how you think.</p>

        <div style={{ display: 'flex', alignItems: 'center', gap: '12px', flexWrap: 'wrap', justifyContent: 'center' }}>
          {['QUESTION', 'THINK', 'ANSWER', 'EXAMPLE', 'WHY', 'FOLLOW-UP'].map((step, i) => (
            <React.Fragment key={i}>
              <div style={{ background: COLORS.panel, color: i === 0 ? COLORS.blue : i === 5 ? COLORS.purple : COLORS.text, padding: '12px 20px', borderRadius: '8px', fontWeight: 900, border: `1px solid ${COLORS.border}` }}>
                {step}
              </div>
              {i < 5 && <ArrowRight size={20} color={COLORS.subtext} />}
            </React.Fragment>
          ))}
        </div>
      </div>

      {/* 2. INTERVIEW MINDSET */}
      <div style={{ background: 'rgba(59,130,246,0.05)', borderRadius: '12px', border: `1px solid rgba(59,130,246,0.3)`, padding: '40px', marginBottom: '60px', textAlign: 'center' }}>
        <div style={{ color: COLORS.blue, fontSize: '0.85rem', fontWeight: 900, letterSpacing: '1px', marginBottom: '16px' }}>ENGINEER'S INTERVIEW RULE</div>
        <div style={{ display: 'flex', gap: '30px', flexWrap: 'wrap', justifyContent: 'center' }}>
          <div style={{ flex: 1, minWidth: '250px' }}>
            <div style={{ color: COLORS.red, fontWeight: 900, marginBottom: '12px' }}>DO NOT RUSH TO SAY:</div>
            <div style={{ fontStyle: 'italic', color: COLORS.subtext }}>"I don't know."</div>
            <div style={{ color: COLORS.red, fontWeight: 900, marginTop: '20px', marginBottom: '12px' }}>DO NOT IMMEDIATELY MEMORIZE:</div>
            <div style={{ fontStyle: 'italic', color: COLORS.subtext }}>"The answer is..."</div>
          </div>
          <div style={{ width: '1px', background: COLORS.border }}></div>
          <div style={{ flex: 1, minWidth: '250px', textAlign: 'left' }}>
            <div style={{ color: COLORS.green, fontWeight: 900, marginBottom: '12px' }}>INSTEAD:</div>
            <div style={{ display: 'flex', flexDirection: 'column', gap: '8px', color: COLORS.text, fontWeight: 600 }}>
              <div>1. Identify the concept.</div>
              <div>2. State the rule.</div>
              <div>3. Give a small example.</div>
              <div>4. Explain why.</div>
              <div>5. Handle the follow-up.</div>
            </div>
          </div>
        </div>
      </div>

      {/* 3. THE PERFECT INTERVIEW ANSWER */}
      <SectionTitle title="The Perfect Interview Answer" subtitle="Engineers don't memorize definitions. They communicate using this structure." />
      <div style={{ display: 'flex', gap: '16px', flexWrap: 'wrap', marginBottom: '60px', justifyContent: 'center' }}>
        <div style={{ background: '#000', padding: '24px', borderRadius: '12px', border: `1px solid ${COLORS.purple}`, width: '220px' }}>
          <div style={{ color: COLORS.purple, fontSize: '0.8rem', fontWeight: 900, marginBottom: '16px' }}>RULE</div>
          <div style={{ color: COLORS.text, fontWeight: 600 }}>"What is true?"</div>
        </div>
        <div style={{ background: '#000', padding: '24px', borderRadius: '12px', border: `1px solid ${COLORS.blue}`, width: '220px' }}>
          <div style={{ color: COLORS.blue, fontSize: '0.8rem', fontWeight: 900, marginBottom: '16px' }}>EXAMPLE</div>
          <div style={{ color: COLORS.text, fontWeight: 600 }}>"Show it with a tiny piece of code."</div>
        </div>
        <div style={{ background: '#000', padding: '24px', borderRadius: '12px', border: `1px solid ${COLORS.amber}`, width: '220px' }}>
          <div style={{ color: COLORS.amber, fontSize: '0.8rem', fontWeight: 900, marginBottom: '16px' }}>REASON</div>
          <div style={{ color: COLORS.text, fontWeight: 600 }}>"Explain why it works that way."</div>
        </div>
        <div style={{ background: '#000', padding: '24px', borderRadius: '12px', border: `1px solid ${COLORS.cyan}`, width: '220px' }}>
          <div style={{ color: COLORS.cyan, fontSize: '0.8rem', fontWeight: 900, marginBottom: '16px' }}>CONSEQUENCE</div>
          <div style={{ color: COLORS.text, fontWeight: 600 }}>"What happens because of this rule?"</div>
        </div>
      </div>

      {/* 4 to 7. FIRST QUESTION INTERACTIVE LAB */}
      <SectionTitle title="Question 01" subtitle="Do not rush. Think first." />
      <InteractionBlock type="interactive" isCompleted={q1State === 'model'}>
      <div style={{ background: COLORS.panel, borderRadius: '12px', border: `1px solid ${COLORS.border}`, padding: '40px', marginBottom: '60px' }}>
        <div style={{ display: 'flex', gap: '16px', marginBottom: '32px' }}>
          <div style={{ background: COLORS.bg, width: '40px', height: '40px', borderRadius: '50%', display: 'flex', alignItems: 'center', justifyContent: 'center', border: `1px solid ${COLORS.blue}`, color: COLORS.blue }}>
            <User size={20} />
          </div>
          <div style={{ flex: 1, background: 'rgba(59,130,246,0.1)', padding: '20px', borderRadius: '0 12px 12px 12px', border: `1px solid rgba(59,130,246,0.3)` }}>
            <div style={{ color: COLORS.blue, fontSize: '0.8rem', fontWeight: 900, marginBottom: '8px' }}>INTERVIEWER</div>
            <div style={{ fontSize: '1.2rem', color: COLORS.text, fontWeight: 600 }}>"What is the difference between an int and a float in Python?"</div>
          </div>
        </div>

        <AnimatePresence mode="wait">
          {q1State === 'question' && (
            <motion.div key="q" initial={{ opacity: 0 }} animate={{ opacity: 1 }} exit={{ opacity: 0 }} style={{ textAlign: 'center' }}>
              <button onClick={() => setQ1State('think')} style={{ background: COLORS.text, color: '#000', border: 'none', padding: '12px 24px', borderRadius: '8px', fontWeight: 900, fontSize: '1.1rem', cursor: 'pointer' }}>
                THINK
              </button>
            </motion.div>
          )}

          {q1State === 'think' && (
            <motion.div key="t" initial={{ opacity: 0, y: 10 }} animate={{ opacity: 1, y: 0 }} exit={{ opacity: 0 }} style={{ background: '#000', padding: '24px', borderRadius: '8px', border: `1px solid ${COLORS.border}` }}>
              <h3 style={{ color: COLORS.text, fontSize: '1.2rem', margin: '0 0 16px 0' }}>Think Before You Speak</h3>
              <p style={{ color: COLORS.subtext, marginBottom: '24px' }}>What do you already know? Select the core distinction:</p>
              
              <div style={{ display: 'flex', gap: '16px', flexWrap: 'wrap', marginBottom: '24px' }}>
                {['int → whole-number values', 'float → decimal values', 'int → string', 'float → integers'].map(c => (
                  <div 
                    key={c}
                    onClick={() => setQ1ThinkSelected(s => s.includes(c) ? s.filter(x => x !== c) : [...s, c])}
                    style={{ padding: '12px 16px', borderRadius: '8px', border: `1px solid ${q1ThinkSelected.includes(c) ? COLORS.purple : COLORS.border}`, background: q1ThinkSelected.includes(c) ? 'rgba(168,85,247,0.2)' : COLORS.panel, color: q1ThinkSelected.includes(c) ? COLORS.text : COLORS.subtext, cursor: 'pointer', fontWeight: 600 }}
                  >
                    {c}
                  </div>
                ))}
              </div>

              {(q1ThinkSelected.includes('int → whole-number values') && q1ThinkSelected.includes('float → decimal values')) && (
                <button onClick={() => setQ1State('build')} style={{ background: COLORS.purple, color: '#000', border: 'none', padding: '12px 24px', borderRadius: '8px', fontWeight: 900, fontSize: '1.1rem', cursor: 'pointer' }}>
                  BUILD THE ANSWER
                </button>
              )}
            </motion.div>
          )}

          {q1State === 'build' && (
            <motion.div key="b" initial={{ opacity: 0, y: 10 }} animate={{ opacity: 1, y: 0 }} exit={{ opacity: 0 }} style={{ display: 'flex', flexDirection: 'column', gap: '24px' }}>
              <div style={{ background: '#000', padding: '24px', borderRadius: '8px', border: `1px solid ${COLORS.purple}` }}>
                <div style={{ color: COLORS.purple, fontSize: '0.8rem', fontWeight: 900, marginBottom: '8px' }}>STEP 01: RULE</div>
                <textarea 
                  value={q1AnsRule}
                  onChange={e => setQ1AnsRule(e.target.value)}
                  placeholder="State the rule..."
                  style={{ width: '100%', height: '60px', background: COLORS.bg, border: `1px solid ${COLORS.border}`, color: COLORS.text, padding: '12px', borderRadius: '4px', resize: 'none', outline: 'none' }}
                />
              </div>

              <div style={{ background: '#000', padding: '24px', borderRadius: '8px', border: `1px solid ${COLORS.blue}` }}>
                <div style={{ color: COLORS.blue, fontSize: '0.8rem', fontWeight: 900, marginBottom: '8px' }}>STEP 02: EXAMPLE</div>
                <div style={{ fontFamily: '"JetBrains Mono", monospace', color: COLORS.text }}>age = 22<br/>price = 22.5</div>
                <div style={{ color: COLORS.subtext, marginTop: '8px', fontSize: '0.9rem' }}>type(age) → <span style={{ color: COLORS.purple }}>int</span> | type(price) → <span style={{ color: COLORS.blue }}>float</span></div>
              </div>

              <button onClick={() => setQ1State('model')} disabled={q1AnsRule.length < 5} style={{ background: COLORS.green, color: '#000', border: 'none', padding: '12px 24px', borderRadius: '8px', fontWeight: 900, fontSize: '1.1rem', cursor: q1AnsRule.length < 5 ? 'default' : 'pointer', opacity: q1AnsRule.length < 5 ? 0.5 : 1, alignSelf: 'flex-start' }}>
                REVEAL MODEL ANSWER
              </button>
            </motion.div>
          )}

          {q1State === 'model' && (
            <motion.div key="m" initial={{ opacity: 0, y: 10 }} animate={{ opacity: 1, y: 0 }} exit={{ opacity: 0 }}>
              <div style={{ color: COLORS.green, fontSize: '0.85rem', fontWeight: 900, letterSpacing: '1px', marginBottom: '16px' }}>THE PERFECT INTERVIEW ANSWER</div>
              
              <div style={{ display: 'flex', flexDirection: 'column', gap: '16px' }}>
                <div style={{ background: 'rgba(168,85,247,0.1)', padding: '16px', borderRadius: '8px', borderLeft: `4px solid ${COLORS.purple}` }}>
                  <div style={{ color: COLORS.purple, fontSize: '0.7rem', fontWeight: 900, marginBottom: '4px' }}>RULE</div>
                  <div style={{ color: COLORS.text }}>"An int represents whole-number values, while a float represents floating-point numbers that can represent decimal values."</div>
                </div>
                <div style={{ background: 'rgba(59,130,246,0.1)', padding: '16px', borderRadius: '8px', borderLeft: `4px solid ${COLORS.blue}` }}>
                  <div style={{ color: COLORS.blue, fontSize: '0.7rem', fontWeight: 900, marginBottom: '4px' }}>EXAMPLE</div>
                  <div style={{ fontFamily: '"JetBrains Mono", monospace', color: COLORS.text }}>age = 22<br/>price = 22.5</div>
                  <div style={{ color: COLORS.subtext, fontSize: '0.9rem', marginTop: '8px' }}>"age is an int and price is a float."</div>
                </div>
                <div style={{ background: 'rgba(245,158,11,0.1)', padding: '16px', borderRadius: '8px', borderLeft: `4px solid ${COLORS.amber}` }}>
                  <div style={{ color: COLORS.amber, fontSize: '0.7rem', fontWeight: 900, marginBottom: '4px' }}>REASON</div>
                  <div style={{ color: COLORS.text }}>"The important difference is the kind of numeric value being represented."</div>
                </div>
              </div>
            </motion.div>
          )}
        </AnimatePresence>
      </div>
      </InteractionBlock>

      {/* 9 to 13. FOLLOW-UP & PREDICT BEFORE RUNNING */}
      {q1State === 'model' && (
        <InteractionBlock type="interactive" isCompleted={pbrState === 'run'}>
        <motion.div initial={{ opacity: 0 }} animate={{ opacity: 1 }}>
          <SectionTitle title="Interviewer Follow-Up" subtitle="Be ready to defend your answer." />
          
          <div style={{ display: 'flex', gap: '30px', flexWrap: 'wrap', marginBottom: '60px' }}>
            <div style={{ flex: 1, display: 'flex', flexDirection: 'column', gap: '24px' }}>
              <div style={{ display: 'flex', gap: '16px' }}>
                <div style={{ background: COLORS.bg, width: '40px', height: '40px', borderRadius: '50%', display: 'flex', alignItems: 'center', justifyContent: 'center', border: `1px solid ${COLORS.blue}`, color: COLORS.blue, flexShrink: 0 }}>
                  <User size={20} />
                </div>
                <div style={{ flex: 1, background: 'rgba(59,130,246,0.1)', padding: '16px', borderRadius: '0 12px 12px 12px', border: `1px solid rgba(59,130,246,0.3)` }}>
                  <div style={{ fontSize: '1rem', color: COLORS.text, fontWeight: 600 }}>"What happens when you use `/`?"</div>
                </div>
              </div>

              <div style={{ background: COLORS.panel, padding: '24px', borderRadius: '12px', border: `1px solid ${COLORS.border}` }}>
                <h4 style={{ margin: '0 0 16px 0', color: COLORS.text }}>Predict Before Running</h4>
                <div style={{ background: '#000', padding: '16px', borderRadius: '8px', border: `1px solid ${COLORS.border}`, fontFamily: '"JetBrains Mono", monospace', marginBottom: '16px' }}>
                  <span style={{ color: COLORS.text }}>a</span> = <span style={{ color: COLORS.green }}>10</span><br/>
                  <span style={{ color: COLORS.text }}>b</span> = <span style={{ color: COLORS.green }}>2</span><br/><br/>
                  <span style={{ color: COLORS.text }}>result</span> = a / b<br/><br/>
                  <span style={{ color: COLORS.blue }}>print</span>(result)<br/>
                  <span style={{ color: COLORS.blue }}>print</span>(<span style={{ color: COLORS.green }}>type</span>(result))
                </div>
                <button onClick={() => setPbrState('run')} style={{ background: COLORS.text, color: '#000', border: 'none', padding: '8px 16px', borderRadius: '8px', fontWeight: 900, cursor: 'pointer' }}>RUN</button>
                
                {pbrState === 'run' && (
                  <motion.div initial={{ opacity: 0 }} animate={{ opacity: 1 }} style={{ marginTop: '16px', padding: '16px', background: '#000', borderRadius: '8px', border: `1px solid ${COLORS.border}`, fontFamily: '"JetBrains Mono", monospace' }}>
                    <div style={{ color: COLORS.text }}>5.0</div>
                    <div style={{ color: COLORS.cyan }}>&lt;class 'float'&gt;</div>
                  </motion.div>
                )}
              </div>

              {pbrState === 'run' && (
                <motion.div initial={{ opacity: 0 }} animate={{ opacity: 1 }} style={{ display: 'flex', gap: '16px' }}>
                  <div style={{ background: COLORS.bg, width: '40px', height: '40px', borderRadius: '50%', display: 'flex', alignItems: 'center', justifyContent: 'center', border: `1px solid ${COLORS.blue}`, color: COLORS.blue, flexShrink: 0 }}>
                    <User size={20} />
                  </div>
                  <div style={{ flex: 1, background: 'rgba(59,130,246,0.1)', padding: '16px', borderRadius: '0 12px 12px 12px', border: `1px solid rgba(59,130,246,0.3)` }}>
                    <div style={{ fontSize: '1rem', color: COLORS.text, fontWeight: 600 }}>"Why is the result 5.0 instead of 5? What if I want whole-number division?"</div>
                  </div>
                </motion.div>
              )}
            </div>

            {pbrState === 'run' && (
              <motion.div initial={{ opacity: 0 }} animate={{ opacity: 1 }} style={{ flex: 1, background: COLORS.panel, borderRadius: '12px', border: `1px solid ${COLORS.border}`, padding: '30px' }}>
                <h4 style={{ margin: '0 0 24px 0', color: COLORS.text, fontSize: '1.2rem' }}>Interview Cheat Sheet</h4>
                
                <div style={{ display: 'flex', flexDirection: 'column', gap: '16px' }}>
                  <div style={{ background: '#000', padding: '16px', borderRadius: '8px', border: `1px solid ${COLORS.blue}`, display: 'flex', justifyContent: 'space-between', alignItems: 'center' }}>
                    <div>
                      <div style={{ color: COLORS.blue, fontWeight: 900, marginBottom: '4px' }}>TRUE DIVISION (/)</div>
                      <div style={{ fontFamily: '"JetBrains Mono", monospace', color: COLORS.text }}>10 / 2</div>
                    </div>
                    <div style={{ textAlign: 'right' }}>
                      <div style={{ fontFamily: '"JetBrains Mono", monospace', color: COLORS.text, fontSize: '1.2rem' }}>5.0</div>
                      <div style={{ color: COLORS.cyan, fontSize: '0.8rem', fontWeight: 900 }}>float</div>
                    </div>
                  </div>
                  
                  <div style={{ background: '#000', padding: '16px', borderRadius: '8px', border: `1px solid ${COLORS.purple}`, display: 'flex', justifyContent: 'space-between', alignItems: 'center' }}>
                    <div>
                      <div style={{ color: COLORS.purple, fontWeight: 900, marginBottom: '4px' }}>FLOOR DIVISION (//)</div>
                      <div style={{ fontFamily: '"JetBrains Mono", monospace', color: COLORS.text }}>10 // 2</div>
                    </div>
                    <div style={{ textAlign: 'right' }}>
                      <div style={{ fontFamily: '"JetBrains Mono", monospace', color: COLORS.text, fontSize: '1.2rem' }}>5</div>
                      <div style={{ color: COLORS.purple, fontSize: '0.8rem', fontWeight: 900 }}>int</div>
                    </div>
                  </div>

                  <div style={{ background: '#000', padding: '16px', borderRadius: '8px', border: `1px solid ${COLORS.amber}`, display: 'flex', justifyContent: 'space-between', alignItems: 'center' }}>
                    <div>
                      <div style={{ color: COLORS.amber, fontWeight: 900, marginBottom: '4px' }}>MODULO (%)</div>
                      <div style={{ fontFamily: '"JetBrains Mono", monospace', color: COLORS.text }}>10 % 3</div>
                    </div>
                    <div style={{ textAlign: 'right' }}>
                      <div style={{ fontFamily: '"JetBrains Mono", monospace', color: COLORS.text, fontSize: '1.2rem' }}>1</div>
                      <div style={{ color: COLORS.amber, fontSize: '0.8rem', fontWeight: 900 }}>int</div>
                    </div>
                  </div>
                </div>
              </motion.div>
            )}
          </div>
        </motion.div>
        </InteractionBlock>
      )}

      {/* 15. COMMON BAD ANSWERS */}
      <SectionTitle title="Avoid These Interview Answers" subtitle="How you communicate is just as important as what you know." />
      <div style={{ display: 'flex', gap: '30px', flexWrap: 'wrap', marginBottom: '60px' }}>
        <div style={{ flex: 1, display: 'flex', flexDirection: 'column', gap: '16px' }}>
          <div style={{ background: 'rgba(239,68,68,0.05)', padding: '20px', borderRadius: '8px', border: `1px solid rgba(239,68,68,0.3)` }}>
            <div style={{ color: COLORS.red, fontWeight: 900, marginBottom: '4px' }}>BAD</div>
            <div style={{ fontStyle: 'italic', color: COLORS.text, marginBottom: '8px' }}>"int is integer and float is float."</div>
            <div style={{ color: COLORS.subtext, fontSize: '0.85rem' }}>Problem: Too shallow.</div>
          </div>
          <div style={{ background: 'rgba(239,68,68,0.05)', padding: '20px', borderRadius: '8px', border: `1px solid rgba(239,68,68,0.3)` }}>
            <div style={{ color: COLORS.red, fontWeight: 900, marginBottom: '4px' }}>BAD</div>
            <div style={{ fontStyle: 'italic', color: COLORS.text, marginBottom: '8px' }}>"I don't know."</div>
            <div style={{ color: COLORS.subtext, fontSize: '0.85rem' }}>Problem: No attempt at reasoning.</div>
          </div>
        </div>
        
        <div style={{ flex: 1, background: 'rgba(16,185,129,0.05)', padding: '30px', borderRadius: '12px', border: `1px solid ${COLORS.green}`, display: 'flex', flexDirection: 'column', justifyContent: 'center' }}>
          <div style={{ color: COLORS.green, fontWeight: 900, marginBottom: '12px', fontSize: '1.2rem' }}>BETTER</div>
          <div style={{ fontStyle: 'italic', color: COLORS.text, fontSize: '1.1rem', lineHeight: 1.6 }}>
            "An int represents whole-number values, while a float represents floating-point values. For example..."
          </div>
          <div style={{ marginTop: '24px', color: COLORS.subtext }}>
            This teaches communication quality. Stop. Do not over-explain unless the interviewer asks.
          </div>
        </div>
      </div>

      {/* 23. RAPID FIRE */}
      <SectionTitle title="Rapid Fire" subtitle="Quick recall checks." />
      <InteractionBlock type="interactive" isCompleted={rfIndex >= 5}>
      <div style={{ background: COLORS.panel, borderRadius: '12px', border: `1px solid ${COLORS.border}`, padding: '40px', marginBottom: '60px', textAlign: 'center' }}>
        <h3 style={{ fontSize: '1.4rem', color: COLORS.text, margin: '0 0 16px 0' }}>Question 0{Math.min(rfIndex + 1, 5)} of 5</h3>
        <div style={{ fontSize: '1.2rem', color: COLORS.blue, fontWeight: 600, marginBottom: '32px' }}>
          {rapidFireQs[Math.min(rfIndex, 4)].q}
        </div>
        
        <div style={{ display: 'flex', gap: '16px', justifyContent: 'center', maxWidth: '400px', margin: '0 auto' }}>
          <input 
            type="text" 
            value={rfAns} 
            onChange={e => setRfAns(e.target.value)}
            onKeyDown={e => e.key === 'Enter' && checkRfAns()}
            style={{ flex: 1, background: '#000', border: `1px solid ${COLORS.border}`, color: COLORS.text, padding: '12px', borderRadius: '8px', fontSize: '1rem', outline: 'none' }}
            placeholder="Type short answer..."
          />
          <button onClick={checkRfAns} style={{ background: COLORS.purple, color: '#000', border: 'none', padding: '0 24px', borderRadius: '8px', fontWeight: 900, cursor: 'pointer' }}>
            SUBMIT
          </button>
        </div>

        {rfFeedback === 'correct' && (
          <motion.div initial={{ opacity: 0, y: 10 }} animate={{ opacity: 1, y: 0 }} style={{ marginTop: '24px', color: COLORS.green, fontWeight: 900, fontSize: '1.2rem' }}>
            CORRECT ✓
          </motion.div>
        )}
        {rfFeedback === 'rethink' && (
          <motion.div initial={{ opacity: 0, y: 10 }} animate={{ opacity: 1, y: 0 }} style={{ marginTop: '24px', color: COLORS.red, fontWeight: 900, fontSize: '1.2rem' }}>
            RETHINK ✗
          </motion.div>
        )}
      </div>
      </InteractionBlock>

      {/* 25, 26, 27, 29. FINAL SCENARIO & TAKEAWAY */}
      <SectionTitle title="The Interviewer's Final Question" subtitle="A final synthesis scenario." />
      <div style={{ display: 'flex', gap: '30px', flexWrap: 'wrap', marginBottom: '60px' }}>
        <div style={{ flex: 1, background: '#000', borderRadius: '12px', border: `1px solid ${COLORS.blue}`, padding: '30px' }}>
          <div style={{ display: 'flex', alignItems: 'center', gap: '12px', marginBottom: '24px' }}>
            <div style={{ background: COLORS.bg, width: '40px', height: '40px', borderRadius: '50%', display: 'flex', alignItems: 'center', justifyContent: 'center', border: `1px solid ${COLORS.blue}`, color: COLORS.blue }}>
              <User size={20} />
            </div>
            <div style={{ color: COLORS.blue, fontWeight: 900 }}>INTERVIEWER</div>
          </div>
          <div style={{ fontSize: '1.2rem', color: COLORS.text, fontWeight: 600, lineHeight: 1.6 }}>
            "You receive a number from input(). You want to calculate with it. What should you think about before performing the calculation?"
          </div>
        </div>

        <div style={{ flex: 1, background: 'rgba(16,185,129,0.05)', borderRadius: '12px', border: `1px solid ${COLORS.green}`, padding: '30px' }}>
          <div style={{ color: COLORS.green, fontSize: '0.85rem', fontWeight: 900, letterSpacing: '1px', marginBottom: '24px' }}>THE ENGINEER ANSWER</div>
          
          <div style={{ display: 'flex', flexDirection: 'column', gap: '12px', color: COLORS.text, fontWeight: 600 }}>
            <div style={{ display: 'flex', alignItems: 'center', gap: '12px' }}><CheckCircle2 size={16} color={COLORS.green} /> input() returns a string.</div>
            <div style={{ display: 'flex', alignItems: 'center', gap: '12px' }}><CheckCircle2 size={16} color={COLORS.green} /> Inspect the type if unsure.</div>
            <div style={{ display: 'flex', alignItems: 'center', gap: '12px' }}><CheckCircle2 size={16} color={COLORS.green} /> Convert intentionally (e.g. int() or float()).</div>
            <div style={{ display: 'flex', alignItems: 'center', gap: '12px' }}><CheckCircle2 size={16} color={COLORS.green} /> Perform operation.</div>
            <div style={{ display: 'flex', alignItems: 'center', gap: '12px' }}><CheckCircle2 size={16} color={COLORS.green} /> Verify result.</div>
          </div>
        </div>
      </div>

      <div style={{ background: COLORS.panel, borderRadius: '16px', border: `1px solid ${COLORS.border}`, padding: '60px', textAlign: 'center' }}>
        <h2 style={{ fontSize: '2rem', color: COLORS.text, margin: '0 0 24px 0', letterSpacing: '-0.5px' }}>
          A GOOD ENGINEER DOESN'T JUST KNOW THE ANSWER.
        </h2>
        <h3 style={{ fontSize: '1.5rem', color: COLORS.purple, margin: '0 0 40px 0' }}>
          THEY CAN EXPLAIN: WHAT, WHY, HOW, AND WHAT HAPPENS NEXT.
        </h3>
        
        <div style={{ display: 'flex', justifyContent: 'center', gap: '40px', flexWrap: 'wrap' }}>
          <div style={{ textAlign: 'left' }}>
            <div style={{ color: COLORS.subtext, fontSize: '0.85rem', fontWeight: 900, letterSpacing: '1px', marginBottom: '16px' }}>TECHNICAL KNOWLEDGE</div>
            {['Values & Types', 'Arithmetic', 'Comparisons', 'Conversion', 'input()', 'Debugging'].map(i => (
              <div key={i} style={{ color: COLORS.text, marginBottom: '8px', display: 'flex', alignItems: 'center', gap: '8px' }}><CheckCircle2 size={14} color={COLORS.green} /> {i}</div>
            ))}
          </div>
          <div style={{ textAlign: 'left' }}>
            <div style={{ color: COLORS.subtext, fontSize: '0.85rem', fontWeight: 900, letterSpacing: '1px', marginBottom: '16px' }}>COMMUNICATION</div>
            {['Clear rule', 'Small example', 'Reasoning', 'Consequence', 'Follow-up handling'].map(i => (
              <div key={i} style={{ color: COLORS.text, marginBottom: '8px', display: 'flex', alignItems: 'center', gap: '8px' }}><CheckCircle2 size={14} color={COLORS.purple} /> {i}</div>
            ))}
          </div>
        </div>
      </div>

    </div>
  );
};
