import React, { useState, useEffect } from 'react';
import { motion, AnimatePresence } from 'framer-motion';
import { Play, RotateCcw, AlertTriangle, ArrowRight, Search, CheckCircle2, ChevronRight, Zap, Target, BookOpen } from 'lucide-react';
import { InteractiveQuestionInput } from '../Documentation';
import { useLearningStore } from '../../../store/useLearningStore';
import { InteractionBlock } from '../blocks/InteractionBlock';

const COLORS = {
  bg: '#09090b',
  panel: '#18181b',
  border: '#27272a',
  text: '#f8fafc',
  subtext: '#94a3b8',
  blue: '#3b82f6',
  amber: '#f59e0b',
  cyan: '#06b6d4',
  green: '#10b981',
  red: '#ef4444',
  purple: '#a855f7'
};

const SectionTitle = ({ title, subtitle }: { title: string, subtitle?: string }) => (
  <div style={{ margin: '60px 0 30px 0', borderLeft: `4px solid ${COLORS.purple}`, paddingLeft: '16px' }}>
    <h2 style={{ fontSize: '1.8rem', fontWeight: 800, color: COLORS.text, margin: '0 0 8px 0', letterSpacing: '-0.5px' }}>{title}</h2>
    {subtitle && <p style={{ fontSize: '1.1rem', color: COLORS.subtext, margin: 0, fontWeight: 500 }}>{subtitle}</p>}
  </div>
);

const MemoryNode = ({ label, value, type, color, glow = false }: { label: string, value: string, type?: string, color: string, glow?: boolean }) => (
  <div style={{ display: 'flex', flexDirection: 'column', alignItems: 'center', gap: '8px' }}>
    <div style={{ fontSize: '0.75rem', fontWeight: 800, color: COLORS.subtext, letterSpacing: '1px', textTransform: 'uppercase' }}>{label}</div>
    <div style={{
      background: `rgba(${color === COLORS.purple ? '168,85,247' : color === COLORS.green ? '16,185,129' : '59,130,246'}, 0.05)`,
      border: `1px solid ${color}`,
      padding: '12px 24px',
      borderRadius: '8px',
      boxShadow: glow ? `0 0 15px ${color}40` : 'none',
      display: 'flex', flexDirection: 'column', alignItems: 'center', gap: '4px'
    }}>
      <div style={{ fontFamily: '"JetBrains Mono", monospace', fontSize: '1.5rem', fontWeight: 900, color: color }}>{value}</div>
      {type && <div style={{ fontSize: '0.8rem', fontWeight: 800, color: '#000', background: color, padding: '2px 8px', borderRadius: '4px', fontFamily: '"JetBrains Mono", monospace' }}>{type}</div>}
    </div>
  </div>
);

export const InputBoundaryLab: React.FC = () => {
  // Investigation State
  const [invStage, setInvStage] = useState(0); // 0: initial, 1-5: investigation steps
  const [revealAnswer, setRevealAnswer] = useState<string | null>(null);
  const [warningMsg, setWarningMsg] = useState<string | null>(null);

  // Run Program 1
  const [prog1State, setProg1State] = useState<'idle' | 'running' | 'waiting' | 'typed' | 'error'>('idle');

  // Interactive Inspect First Lab
  const [inspectLabAns, setInspectLabAns] = useState<string | null>(null);

  // Prediction Before Fix
  const [predBeforeAns, setPredBeforeAns] = useState<string | null>(null);
  const [predBeforeRun, setPredBeforeRun] = useState(false);

  // Prediction After Fix
  const [predAfterAns, setPredAfterAns] = useState<string | null>(null);
  const [predAfterRun, setPredAfterRun] = useState(false);

  // Mini Challenge Explain Surprise
  const [surpriseAns, setSurpriseAns] = useState<string | null>(null);
  const [surpriseRun, setSurpriseRun] = useState(false);

  // Final Master Investigation
  const [finalMasterRun, setFinalMasterRun] = useState(false);

  const activeTaskId = useLearningStore(state => state.activeTaskId);
  const recordEvidence = useLearningStore(state => state.recordEvidence);

  useEffect(() => {
    // If they have completed all major interactive roadblocks, record it!
    if (invStage >= 5 && inspectLabAns && finalMasterRun && activeTaskId) {
      recordEvidence(activeTaskId, 'req_input_boundary_complete', true);
    }
  }, [invStage, inspectLabAns, finalMasterRun, activeTaskId, recordEvidence]);

  const runProg1 = () => {
    if (prog1State !== 'idle') return;
    if (activeTaskId) recordEvidence(activeTaskId, 'req_run_prog1', true);
    setProg1State('running');
    setTimeout(() => {
      setProg1State('waiting');
      setTimeout(() => {
        setProg1State('typed');
        setTimeout(() => setProg1State('error'), 800);
      }, 1000);
    }, 500);
  };

  return (
    <div style={{ maxWidth: '1000px', margin: '0 auto', fontFamily: '"Inter", sans-serif', color: COLORS.text, paddingBottom: '120px' }}>
      
      {/* 1. HERO */}
      <div style={{ textAlign: 'center', marginBottom: '24px', paddingTop: '20px' }}>
        <div style={{ color: COLORS.subtext, fontSize: '0.85rem', fontWeight: 800, letterSpacing: '2px', marginBottom: '16px' }}>SECTION 06</div>
        <h1 style={{ fontSize: '2.5rem', fontWeight: 900, letterSpacing: '-1px', margin: '0 0 16px 0', color: COLORS.text }}>Explain the Input Boundary</h1>
        <p style={{ fontSize: '1.2rem', color: COLORS.subtext, fontWeight: 500, fontStyle: 'italic', maxWidth: '600px', margin: '0 auto 40px auto' }}>
          "Don't just fix the error. Explain what crossed the boundary."
        </p>

        <div style={{ background: COLORS.panel, borderRadius: '24px', border: `1px solid ${COLORS.border}`, padding: '40px', display: 'flex', flexDirection: 'column', alignItems: 'center' }}>
          <div style={{ border: `1px solid ${COLORS.border}`, borderRadius: '12px', padding: '20px', width: '200px' }}>
            <div style={{ color: COLORS.subtext, fontSize: '0.8rem', fontWeight: 800, letterSpacing: '1px', marginBottom: '12px' }}>USER</div>
            <div style={{ fontFamily: '"JetBrains Mono", monospace', fontSize: '1.5rem', color: COLORS.text }}>types 22</div>
          </div>

          <div style={{ width: '2px', height: '30px', background: COLORS.border }}></div>
          <div style={{ background: COLORS.blue, color: '#000', padding: '4px 16px', borderRadius: '16px', fontSize: '0.8rem', fontWeight: 800, fontFamily: '"JetBrains Mono", monospace' }}>input()</div>
          <div style={{ width: '2px', height: '30px', background: COLORS.border }}></div>

          <div style={{ border: `1px solid ${COLORS.purple}`, borderRadius: '12px', padding: '20px', width: '200px', background: 'rgba(168,85,247,0.05)' }}>
            <div style={{ color: COLORS.subtext, fontSize: '0.8rem', fontWeight: 800, letterSpacing: '1px', marginBottom: '12px' }}>PYTHON RECEIVES</div>
            <div style={{ fontFamily: '"JetBrains Mono", monospace', fontSize: '1.8rem', color: COLORS.purple, fontWeight: 900 }}>"22"</div>
            <div style={{ fontSize: '0.8rem', color: COLORS.purple, fontWeight: 800, marginTop: '4px' }}>TYPE: str</div>
          </div>

          <div style={{ width: '2px', height: '30px', background: COLORS.border }}></div>
          <div style={{ color: COLORS.subtext, fontSize: '0.85rem', fontWeight: 800, fontFamily: '"JetBrains Mono", monospace' }}>age + 5</div>
          <div style={{ width: '2px', height: '30px', background: COLORS.border }}></div>

          <div style={{ border: `1px solid ${COLORS.red}`, borderRadius: '12px', padding: '20px', width: '200px', background: 'rgba(239,68,68,0.05)' }}>
            <div style={{ fontFamily: '"JetBrains Mono", monospace', color: COLORS.red, fontSize: '1.1rem', fontWeight: 900, marginBottom: '8px' }}>str + int</div>
            <div style={{ color: COLORS.red, fontSize: '0.9rem', fontWeight: 800, display: 'flex', alignItems: 'center', justifyContent: 'center', gap: '6px' }}><AlertTriangle size={16} /> ERROR</div>
          </div>
        </div>

        <p style={{ marginTop: '24px', fontSize: '1.1rem', color: COLORS.text, fontWeight: 500 }}>
          The <strong style={{ color: COLORS.purple }}>INPUT BOUNDARY</strong> is the point where information from the user enters your program.
        </p>
      </div>

      {/* 2. THE ENGINEERING QUESTION */}
      <SectionTitle title="Start With Evidence" subtitle="When a program behaves unexpectedly, don't immediately change the code." />
      
      <div style={{ display: 'flex', flexWrap: 'wrap', gap: '16px', justifyContent: 'center', marginBottom: '60px' }}>
        {['USER INPUT', 'RECEIVED VALUE', 'TYPE', 'OPERATION', 'RESULT'].map((node, i) => (
          <React.Fragment key={i}>
            <div style={{ padding: '12px 24px', background: COLORS.panel, border: `1px solid ${COLORS.border}`, borderRadius: '8px', fontSize: '0.9rem', fontWeight: 800, color: COLORS.text, letterSpacing: '1px' }}>
              {node}
            </div>
            {i < 4 && <div style={{ display: 'flex', alignItems: 'center', color: COLORS.subtext }}><ArrowRight size={20} /></div>}
          </React.Fragment>
        ))}
      </div>

      {/* 3 & 4 & 5-9. THE BROKEN PROGRAM & INVESTIGATION */}
      <InteractionBlock type="interactive" isCompleted={prog1State !== 'idle'}>
        <SectionTitle title="Investigate This Program" />
        
        <div style={{ display: 'flex', gap: '24px', flexWrap: 'wrap', marginBottom: '40px' }}>
          {/* Editor */}
          <div style={{ flex: '1 1 300px', background: '#000', borderRadius: '12px', border: `1px solid ${COLORS.border}`, overflow: 'hidden' }}>
            <div style={{ background: COLORS.panel, padding: '12px 16px', display: 'flex', justifyContent: 'space-between', alignItems: 'center', borderBottom: `1px solid ${COLORS.border}` }}>
              <div style={{ fontSize: '0.85rem', color: COLORS.subtext, fontFamily: '"JetBrains Mono", monospace' }}>main.py</div>
              <div style={{ display: 'flex', gap: '8px' }}>
                <button onClick={() => setProg1State('idle')} style={{ background: 'transparent', border: 'none', color: COLORS.subtext, cursor: 'pointer' }}><RotateCcw size={16} /></button>
                <button onClick={runProg1} disabled={prog1State !== 'idle'} style={{ background: COLORS.green, color: '#000', border: 'none', padding: '6px 12px', borderRadius: '4px', fontSize: '0.8rem', fontWeight: 800, display: 'flex', alignItems: 'center', gap: '6px', cursor: prog1State === 'idle' ? 'pointer' : 'default', opacity: prog1State === 'idle' ? 1 : 0.5 }}><Play size={14} /> Run Program</button>
              </div>
            </div>
            <div style={{ padding: '24px', fontFamily: '"JetBrains Mono", monospace', fontSize: '1rem', lineHeight: 1.6 }}>
              <div><span style={{ color: COLORS.text }}>age</span> <span style={{ color: COLORS.purple }}>=</span> <span style={{ color: COLORS.blue }}>input</span>(<span style={{ color: COLORS.amber }}>"Age: "</span>)</div>
              <div><span style={{ color: COLORS.blue }}>print</span>(age <span style={{ color: COLORS.purple }}>+</span> <span style={{ color: COLORS.green }}>5</span>)</div>
            </div>
          </div>

          {/* Terminal */}
          <div style={{ flex: '1 1 300px', background: '#000', borderRadius: '12px', border: `1px solid ${COLORS.border}`, overflow: 'hidden', display: 'flex', flexDirection: 'column' }}>
            <div style={{ background: COLORS.panel, padding: '12px 16px', borderBottom: `1px solid ${COLORS.border}`, fontSize: '0.85rem', color: COLORS.subtext, fontFamily: '"JetBrains Mono", monospace', display: 'flex', justifyContent: 'space-between' }}>
              TERMINAL
              {prog1State === 'error' && <span style={{ color: COLORS.red, fontWeight: 800 }}>⚠ ERROR</span>}
            </div>
            <div style={{ padding: '24px', fontFamily: '"JetBrains Mono", monospace', fontSize: '0.95rem', color: COLORS.subtext, flex: 1 }}>
              {prog1State === 'idle' && "Click Run Program..."}
              {prog1State !== 'idle' && (
                <div style={{ color: COLORS.text }}>
                  Age: {prog1State === 'waiting' && <span className="animate-pulse">|</span>}
                  {prog1State === 'typed' || prog1State === 'error' ? <span style={{ color: COLORS.text }}>22</span> : null}
                </div>
              )}
              {prog1State === 'error' && (
                <motion.div initial={{ opacity: 0 }} animate={{ opacity: 1 }} style={{ color: COLORS.red, marginTop: '16px' }}>
                  TypeError: can only concatenate str (not "int") to str
                </motion.div>
              )}
            </div>
          </div>
        </div>
      </InteractionBlock>

      {prog1State === 'error' && invStage === 0 && (
        <motion.div initial={{ opacity: 0, y: 20 }} animate={{ opacity: 1, y: 0 }} className="interactive-question-unanswered" style={{ background: 'rgba(239,68,68,0.1)', border: `1px solid ${COLORS.red}`, padding: '30px', borderRadius: '12px', textAlign: 'center', marginBottom: '40px' }}>
          <div style={{ color: COLORS.red, fontSize: '1.2rem', fontWeight: 800, display: 'flex', alignItems: 'center', justifyContent: 'center', gap: '8px', marginBottom: '16px' }}>
            <AlertTriangle /> UNEXPECTED RESULT
          </div>
          <p style={{ color: COLORS.text, marginBottom: '24px' }}>Something went wrong. Do not immediately reveal the explanation.</p>
          <button onClick={() => setInvStage(1)} style={{ background: COLORS.text, color: '#000', padding: '12px 32px', borderRadius: '8px', fontSize: '1.1rem', fontWeight: 900, border: 'none', cursor: 'pointer', display: 'inline-flex', alignItems: 'center', gap: '8px' }}>
            <Search size={20} /> INVESTIGATE
          </button>
        </motion.div>
      )}

      {/* INVESTIGATION MODE PIPELINE */}
      {invStage > 0 && (
        <div style={{ marginBottom: '60px' }}>
          <div style={{ display: 'flex', gap: '8px', marginBottom: '40px', overflowX: 'auto', paddingBottom: '16px' }}>
            {['USER INPUT', 'RECEIVED VALUE', 'TYPE', 'OPERATION', 'RESULT'].map((lbl, idx) => (
              <div key={idx} style={{ display: 'flex', alignItems: 'center', gap: '8px' }}>
                <div style={{ 
                  background: invStage >= idx + 1 ? COLORS.purple : COLORS.panel, 
                  color: invStage >= idx + 1 ? '#000' : COLORS.subtext, 
                  padding: '8px 16px', borderRadius: '8px', fontSize: '0.8rem', fontWeight: 800, whiteSpace: 'nowrap',
                  border: `1px solid ${invStage >= idx + 1 ? COLORS.purple : COLORS.border}`
                }}>
                  {String(idx + 1).padStart(2, '0')} {lbl}
                </div>
                {idx < 4 && <ArrowRight size={16} color={COLORS.subtext} />}
              </div>
            ))}
          </div>

          <AnimatePresence mode="wait">
            {invStage === 1 && (
              <motion.div key="step1" initial={{ opacity: 0, x: 20 }} animate={{ opacity: 1, x: 0 }} exit={{ opacity: 0, x: -20 }}>
                <SectionTitle title="Step 1 — What Did the User Enter?" />
                <div style={{ background: COLORS.panel, borderRadius: '16px', border: `1px solid ${COLORS.border}`, padding: '40px', display: 'flex', justifyContent: 'space-around', alignItems: 'center', flexWrap: 'wrap', gap: '40px' }}>
                  <div style={{ textAlign: 'center' }}>
                    <div style={{ color: COLORS.subtext, fontSize: '0.85rem', fontWeight: 800, letterSpacing: '1px', marginBottom: '16px' }}>USER INTENTION</div>
                    <div style={{ fontSize: '1.5rem', fontWeight: 800, color: COLORS.green }}>Number</div>
                  </div>
                  <div style={{ width: '1px', height: '100px', background: COLORS.border }}></div>
                  <div style={{ textAlign: 'center' }}>
                    <div style={{ color: COLORS.subtext, fontSize: '0.85rem', fontWeight: 800, letterSpacing: '1px', marginBottom: '16px' }}>ACTUAL INPUT (Characters)</div>
                    <div style={{ fontFamily: '"JetBrains Mono", monospace', fontSize: '2.5rem', fontWeight: 900, color: COLORS.text }}>2 2</div>
                  </div>
                </div>
                <div className="interactive-question-unanswered" style={{ display: 'flex', justifyContent: 'flex-end', marginTop: '24px', padding: '10px' }}>
                  <button onClick={() => setInvStage(2)} style={{ background: COLORS.purple, color: '#000', padding: '12px 24px', borderRadius: '8px', border: 'none', fontWeight: 800, cursor: 'pointer', display: 'flex', alignItems: 'center', gap: '8px' }}>Next Step <ChevronRight size={20} /></button>
                </div>
              </motion.div>
            )}

            {invStage === 2 && (
              <motion.div key="step2" initial={{ opacity: 0, x: 20 }} animate={{ opacity: 1, x: 0 }} exit={{ opacity: 0, x: -20 }}>
                <SectionTitle title="Step 2 — What Did Python Receive?" />
                <div style={{ background: COLORS.panel, borderRadius: '16px', border: `1px solid ${COLORS.border}`, padding: '40px', display: 'flex', flexDirection: 'column', alignItems: 'center' }}>
                  <MemoryNode label="USER" value="22" color={COLORS.text} />
                  <ArrowRight size={24} color={COLORS.subtext} style={{ transform: 'rotate(90deg)', margin: '16px 0' }} />
                  <div style={{ fontFamily: '"JetBrains Mono", monospace', color: COLORS.blue, fontWeight: 800 }}>input()</div>
                  <ArrowRight size={24} color={COLORS.subtext} style={{ transform: 'rotate(90deg)', margin: '16px 0' }} />
                  <MemoryNode label="PYTHON RECEIVES" value='"22"' color={COLORS.purple} glow={true} />
                  <p style={{ marginTop: '24px', color: COLORS.text, fontWeight: 500, textAlign: 'center' }}>The user typed 22, but <code style={{ color: COLORS.blue }}>input()</code> returned the text <code style={{ color: COLORS.purple }}>"22"</code>.</p>
                </div>
                <div className="interactive-question-unanswered" style={{ display: 'flex', justifyContent: 'flex-end', marginTop: '24px', padding: '10px' }}>
                  <button onClick={() => setInvStage(3)} style={{ background: COLORS.purple, color: '#000', padding: '12px 24px', borderRadius: '8px', border: 'none', fontWeight: 800, cursor: 'pointer', display: 'flex', alignItems: 'center', gap: '8px' }}>Next Step <ChevronRight size={20} /></button>
                </div>
              </motion.div>
            )}

            {invStage === 3 && (
              <motion.div key="step3" initial={{ opacity: 0, x: 20 }} animate={{ opacity: 1, x: 0 }} exit={{ opacity: 0, x: -20 }}>
                <SectionTitle title="Step 3 — What Type Is It?" />
                <div style={{ background: COLORS.panel, borderRadius: '16px', border: `1px solid ${COLORS.border}`, padding: '40px', display: 'flex', flexDirection: 'column', alignItems: 'center' }}>
                  <div style={{ fontFamily: '"JetBrains Mono", monospace', color: COLORS.subtext, marginBottom: '24px' }}><span style={{ color: COLORS.blue }}>print</span>(<span style={{ color: COLORS.blue }}>type</span>(age)) <ArrowRight size={16} style={{ display: 'inline', verticalAlign: 'middle' }} /> <span style={{ color: COLORS.text }}>&lt;class 'str'&gt;</span></div>
                  <div style={{ display: 'flex', gap: '40px', alignItems: 'center' }}>
                    <div style={{ textAlign: 'center' }}>
                      <div style={{ color: COLORS.subtext, fontSize: '0.8rem', fontWeight: 800, marginBottom: '8px' }}>INPUT VALUE</div>
                      <div style={{ fontFamily: '"JetBrains Mono", monospace', fontSize: '2rem', color: COLORS.purple, fontWeight: 900 }}>"22"</div>
                    </div>
                    <Search size={40} color={COLORS.purple} />
                    <div style={{ textAlign: 'center' }}>
                      <div style={{ color: COLORS.subtext, fontSize: '0.8rem', fontWeight: 800, marginBottom: '8px' }}>TYPE</div>
                      <div style={{ fontFamily: '"JetBrains Mono", monospace', fontSize: '2rem', color: '#000', background: COLORS.purple, padding: '4px 16px', borderRadius: '8px', fontWeight: 900 }}>str</div>
                    </div>
                  </div>
                </div>
                <div className="interactive-question-unanswered" style={{ display: 'flex', justifyContent: 'flex-end', marginTop: '24px', padding: '10px' }}>
                  <button onClick={() => setInvStage(4)} style={{ background: COLORS.purple, color: '#000', padding: '12px 24px', borderRadius: '8px', border: 'none', fontWeight: 800, cursor: 'pointer', display: 'flex', alignItems: 'center', gap: '8px' }}>Next Step <ChevronRight size={20} /></button>
                </div>
              </motion.div>
            )}

            {invStage === 4 && (
              <motion.div key="step4" initial={{ opacity: 0, x: 20 }} animate={{ opacity: 1, x: 0 }} exit={{ opacity: 0, x: -20 }}>
                <SectionTitle title="Step 4 — What Operation Happened?" />
                <div style={{ background: COLORS.panel, borderRadius: '16px', border: `1px solid ${COLORS.border}`, padding: '40px' }}>
                  <div style={{ fontFamily: '"JetBrains Mono", monospace', fontSize: '1.2rem', textAlign: 'center', marginBottom: '40px' }}>
                    print(<span style={{ background: 'rgba(255,255,255,0.1)', padding: '4px 8px', borderRadius: '4px', border: `1px solid ${COLORS.subtext}` }}>age + 5</span>)
                  </div>
                  
                  <div style={{ display: 'flex', justifyContent: 'center', gap: '40px', alignItems: 'flex-start' }}>
                    <div style={{ display: 'flex', flexDirection: 'column', alignItems: 'center', gap: '12px' }}>
                      <div style={{ fontFamily: '"JetBrains Mono", monospace', color: COLORS.subtext }}>age</div>
                      <ArrowRight size={20} color={COLORS.subtext} style={{ transform: 'rotate(90deg)' }} />
                      <div style={{ fontFamily: '"JetBrains Mono", monospace', fontSize: '1.5rem', color: COLORS.purple, fontWeight: 900 }}>"22"</div>
                      <ArrowRight size={20} color={COLORS.subtext} style={{ transform: 'rotate(90deg)' }} />
                      <div style={{ fontFamily: '"JetBrains Mono", monospace', color: '#000', background: COLORS.purple, padding: '2px 8px', borderRadius: '4px', fontWeight: 900 }}>str</div>
                    </div>

                    <div style={{ fontFamily: '"JetBrains Mono", monospace', fontSize: '2rem', marginTop: '30px' }}>+</div>

                    <div style={{ display: 'flex', flexDirection: 'column', alignItems: 'center', gap: '12px' }}>
                      <div style={{ fontFamily: '"JetBrains Mono", monospace', color: COLORS.subtext }}>5</div>
                      <ArrowRight size={20} color={COLORS.subtext} style={{ transform: 'rotate(90deg)' }} />
                      <div style={{ fontFamily: '"JetBrains Mono", monospace', fontSize: '1.5rem', color: COLORS.green, fontWeight: 900 }}>5</div>
                      <ArrowRight size={20} color={COLORS.subtext} style={{ transform: 'rotate(90deg)' }} />
                      <div style={{ fontFamily: '"JetBrains Mono", monospace', color: '#000', background: COLORS.green, padding: '2px 8px', borderRadius: '4px', fontWeight: 900 }}>int</div>
                    </div>
                  </div>

                  <div className={!revealAnswer ? "interactive-question-unanswered" : ""} style={{ marginTop: '40px', textAlign: 'center', padding: '20px', borderRadius: '12px' }}>
                    <div style={{ fontSize: '1.1rem', fontWeight: 800, marginBottom: '16px' }}>Can Python directly perform <code style={{ color: COLORS.purple }}>str</code> + <code style={{ color: COLORS.green }}>int</code>?</div>
                    <div style={{ display: 'flex', flexDirection: 'column', gap: '16px', alignItems: 'center' }}>
                      <div style={{ display: 'flex', gap: '16px', justifyContent: 'center' }}>
                        <button onClick={() => { setRevealAnswer('wrong'); setWarningMsg(null); }} style={{ background: revealAnswer === 'wrong' ? 'rgba(239,68,68,0.1)' : COLORS.bg, border: `1px solid ${revealAnswer === 'wrong' ? COLORS.red : COLORS.border}`, color: COLORS.text, padding: '8px 24px', borderRadius: '8px', cursor: 'pointer', fontWeight: 800 }}>YES</button>
                        <button onClick={() => { setRevealAnswer('right'); setWarningMsg(null); }} style={{ background: revealAnswer === 'right' ? 'rgba(16,185,129,0.1)' : COLORS.bg, border: `1px solid ${revealAnswer === 'right' ? COLORS.green : COLORS.border}`, color: COLORS.text, padding: '8px 24px', borderRadius: '8px', cursor: 'pointer', fontWeight: 800 }}>NO</button>
                      </div>
                      {revealAnswer === 'wrong' && (
                        <motion.div initial={{ opacity: 0, y: 10 }} animate={{ opacity: 1, y: 0 }} style={{ padding: '12px 24px', background: 'rgba(239,68,68,0.1)', color: COLORS.red, border: `1px solid ${COLORS.red}`, borderRadius: '8px', fontWeight: 800 }}>
                          ❌ WRONG. Python cannot add text and numbers together directly.
                        </motion.div>
                      )}
                      {revealAnswer === 'right' && (
                        <motion.div initial={{ opacity: 0, y: 10 }} animate={{ opacity: 1, y: 0 }} style={{ padding: '12px 24px', background: 'rgba(16,185,129,0.1)', color: COLORS.green, border: `1px solid ${COLORS.green}`, borderRadius: '8px', fontWeight: 800 }}>
                          ✅ CORRECT. Python cannot add text and numbers together directly.
                        </motion.div>
                      )}
                    </div>
                  </div>
                </div>
                <div className="interactive-question-unanswered" style={{ display: 'flex', flexDirection: 'column', alignItems: 'flex-end', marginTop: '24px', padding: '10px' }}>
                  {warningMsg && <motion.div initial={{ opacity: 0 }} animate={{ opacity: 1 }} style={{ color: COLORS.amber, fontSize: '0.85rem', fontWeight: 700, marginBottom: '8px' }}>⚠ {warningMsg}</motion.div>}
                  <button onClick={() => {
                    if (!revealAnswer) {
                      setWarningMsg('Complete this first.');
                    } else {
                      setInvStage(5);
                    }
                  }} style={{ background: COLORS.purple, color: '#000', padding: '12px 24px', borderRadius: '8px', border: 'none', fontWeight: 800, cursor: 'pointer', display: 'flex', alignItems: 'center', gap: '8px', opacity: revealAnswer ? 1 : 0.5 }}>Next Step <ChevronRight size={20} /></button>
                </div>
              </motion.div>
            )}

            {invStage === 5 && (
              <motion.div key="step5" initial={{ opacity: 0, x: 20 }} animate={{ opacity: 1, x: 0 }} exit={{ opacity: 0, x: -20 }}>
                <SectionTitle title="Step 5 — What Actually Happened?" />
                <div style={{ background: 'rgba(239,68,68,0.05)', borderRadius: '16px', border: `1px solid rgba(239,68,68,0.3)`, padding: '40px', display: 'flex', flexDirection: 'column', alignItems: 'center' }}>
                  <div style={{ display: 'flex', gap: '16px', alignItems: 'center', fontFamily: '"JetBrains Mono", monospace', fontSize: '1.5rem', fontWeight: 900, marginBottom: '24px' }}>
                    <div style={{ display: 'flex', flexDirection: 'column', alignItems: 'center' }}>
                      <span style={{ color: COLORS.purple }}>"22"</span>
                      <span style={{ fontSize: '0.8rem', color: COLORS.purple }}>str</span>
                    </div>
                    <span>+</span>
                    <div style={{ display: 'flex', flexDirection: 'column', alignItems: 'center' }}>
                      <span style={{ color: COLORS.green }}>5</span>
                      <span style={{ fontSize: '0.8rem', color: COLORS.green }}>int</span>
                    </div>
                  </div>
                  
                  <ArrowRight size={24} color={COLORS.red} style={{ transform: 'rotate(90deg)', marginBottom: '16px' }} />
                  
                  <div style={{ background: COLORS.red, color: '#000', padding: '8px 24px', borderRadius: '8px', fontWeight: 900, letterSpacing: '1px', marginBottom: '16px' }}>INCOMPATIBLE OPERATION</div>
                  
                  <ArrowRight size={24} color={COLORS.red} style={{ transform: 'rotate(90deg)', marginBottom: '16px' }} />
                  
                  <div style={{ fontFamily: '"JetBrains Mono", monospace', fontSize: '1.2rem', color: COLORS.red, fontWeight: 900 }}>TypeError</div>
                </div>
              </motion.div>
            )}
          </AnimatePresence>
        </div>
      )}

      {/* 11. "BUT I TYPED A NUMBER!" MOMENT */}
      <SectionTitle title='"But I Typed a Number!"' />
      <div style={{ display: 'flex', gap: '24px', flexWrap: 'wrap', marginBottom: '60px' }}>
        <div style={{ flex: 1, background: COLORS.panel, borderRadius: '12px', border: `1px solid ${COLORS.border}`, padding: '30px', textAlign: 'center' }}>
          <div style={{ color: COLORS.subtext, fontSize: '0.8rem', fontWeight: 800, letterSpacing: '1px', marginBottom: '16px' }}>USER SAYS:</div>
          <div style={{ fontSize: '1.2rem', fontStyle: 'italic', marginBottom: '24px' }}>"I typed 22!"</div>
          <div style={{ padding: '16px', background: COLORS.bg, borderRadius: '8px', border: `1px solid ${COLORS.border}` }}>
            <div style={{ fontFamily: '"JetBrains Mono", monospace', fontSize: '2rem', color: COLORS.text, fontWeight: 900 }}>22</div>
            <div style={{ color: COLORS.subtext, fontSize: '0.8rem', fontWeight: 800, marginTop: '8px' }}>NUMBER</div>
          </div>
        </div>
        <div style={{ flex: 1, background: COLORS.panel, borderRadius: '12px', border: `1px solid ${COLORS.border}`, padding: '30px', textAlign: 'center' }}>
          <div style={{ color: COLORS.subtext, fontSize: '0.8rem', fontWeight: 800, letterSpacing: '1px', marginBottom: '16px' }}>PYTHON SAYS:</div>
          <div style={{ fontSize: '1.2rem', fontStyle: 'italic', marginBottom: '24px' }}>"I received '22'."</div>
          <div style={{ padding: '16px', background: 'rgba(168,85,247,0.05)', borderRadius: '8px', border: `1px solid ${COLORS.purple}` }}>
            <div style={{ fontFamily: '"JetBrains Mono", monospace', fontSize: '2rem', color: COLORS.purple, fontWeight: 900 }}>"22"</div>
            <div style={{ color: COLORS.purple, fontSize: '0.8rem', fontWeight: 800, marginTop: '8px' }}>STRING</div>
          </div>
        </div>
      </div>

      <p style={{ fontSize: '1.1rem', color: COLORS.text, lineHeight: 1.6, marginBottom: '60px', textAlign: 'center' }}>
        The keyboard does not send Python an integer object just because the characters look like a number.<br/>
        <strong style={{ color: COLORS.purple }}>The `input()` function ALWAYS receives text.</strong>
      </p>

      {/* 12 & 13. FIX VS EXPLANATION & THE FIX */}
      <SectionTitle title="A Fix Is Not the Same as an Explanation" />
      <div style={{ display: 'flex', gap: '24px', flexWrap: 'wrap', marginBottom: '60px' }}>
        <div style={{ flex: 1, background: 'rgba(239,68,68,0.05)', borderRadius: '12px', padding: '30px', border: `1px solid rgba(239,68,68,0.3)` }}>
          <div style={{ color: COLORS.red, fontSize: '0.8rem', fontWeight: 800, letterSpacing: '1px', marginBottom: '16px' }}>BAD DEBUGGING</div>
          <div style={{ display: 'flex', flexDirection: 'column', gap: '8px', color: COLORS.subtext, fontWeight: 600 }}>
            <div>Error</div>
            <div>↓</div>
            <div>Add int()</div>
            <div>↓</div>
            <div style={{ color: COLORS.green }}>Works</div>
          </div>
        </div>
        <div style={{ flex: 2, background: 'rgba(16,185,129,0.05)', borderRadius: '12px', padding: '30px', border: `1px solid rgba(16,185,129,0.3)` }}>
          <div style={{ color: COLORS.green, fontSize: '0.8rem', fontWeight: 800, letterSpacing: '1px', marginBottom: '16px' }}>GOOD DEBUGGING</div>
          <div style={{ display: 'flex', gap: '12px', alignItems: 'center', color: COLORS.subtext, fontWeight: 600, flexWrap: 'wrap' }}>
            <div style={{ background: COLORS.bg, padding: '4px 12px', borderRadius: '4px' }}>Error</div>
            <ArrowRight size={16} />
            <div style={{ background: COLORS.bg, padding: '4px 12px', borderRadius: '4px' }}>Inspect value</div>
            <ArrowRight size={16} />
            <div style={{ background: COLORS.bg, padding: '4px 12px', borderRadius: '4px' }}>Inspect type</div>
            <ArrowRight size={16} />
            <div style={{ background: COLORS.bg, padding: '4px 12px', borderRadius: '4px' }}>Understand cause</div>
            <ArrowRight size={16} />
            <div style={{ background: COLORS.green, color: '#000', padding: '4px 12px', borderRadius: '4px' }}>Choose fix</div>
          </div>
          <p style={{ marginTop: '24px', color: COLORS.text, fontWeight: 500 }}>A professional programmer should know <strong>WHY</strong> the fix works.</p>
        </div>
      </div>

      <div style={{ display: 'flex', gap: '24px', marginBottom: '60px' }}>
        <div style={{ flex: 1, background: COLORS.panel, borderRadius: '12px', border: `1px solid ${COLORS.border}`, padding: '30px', textAlign: 'center' }}>
          <div style={{ color: COLORS.subtext, fontSize: '0.8rem', fontWeight: 800, letterSpacing: '1px', marginBottom: '16px' }}>BROKEN</div>
          <div style={{ fontFamily: '"JetBrains Mono", monospace', fontSize: '1.2rem', color: COLORS.text, marginBottom: '16px' }}>
            <span style={{ color: COLORS.purple }}>"22"</span> + 5
          </div>
          <ArrowRight size={24} color={COLORS.subtext} style={{ transform: 'rotate(90deg)', marginBottom: '16px' }} />
          <div style={{ fontFamily: '"JetBrains Mono", monospace', color: COLORS.red, fontWeight: 900 }}>TypeError</div>
        </div>
        <div style={{ flex: 1, background: COLORS.panel, borderRadius: '12px', border: `1px solid ${COLORS.border}`, padding: '30px', textAlign: 'center' }}>
          <div style={{ color: COLORS.subtext, fontSize: '0.8rem', fontWeight: 800, letterSpacing: '1px', marginBottom: '16px' }}>FIXED</div>
          <div style={{ fontFamily: '"JetBrains Mono", monospace', fontSize: '1.2rem', color: COLORS.text, marginBottom: '16px' }}>
            <span style={{ color: COLORS.green }}>22</span> + 5
          </div>
          <ArrowRight size={24} color={COLORS.subtext} style={{ transform: 'rotate(90deg)', marginBottom: '16px' }} />
          <div style={{ fontFamily: '"JetBrains Mono", monospace', color: COLORS.text, fontWeight: 900, fontSize: '1.5rem' }}>27</div>
        </div>
      </div>

      {/* 16. INTERACTIVE "INSPECT FIRST" LAB */}
      <InteractionBlock type="checkpoint" isCompleted={inspectLabAns !== null && inspectLabAns.startsWith('B')}>
        <SectionTitle title="Interactive: Inspect First Lab" />
        <div style={{ background: COLORS.panel, borderRadius: '16px', border: `1px solid ${COLORS.border}`, padding: '40px', marginBottom: '60px' }}>
          <div style={{ fontFamily: '"JetBrains Mono", monospace', fontSize: '1.1rem', background: '#000', padding: '20px', borderRadius: '8px', border: `1px solid ${COLORS.border}`, marginBottom: '24px' }}>
            <div><span style={{ color: COLORS.text }}>price</span> <span style={{ color: COLORS.purple }}>=</span> <span style={{ color: COLORS.blue }}>input</span>(<span style={{ color: COLORS.amber }}>"Price: "</span>)</div>
            <div><span style={{ color: COLORS.text }}>quantity</span> <span style={{ color: COLORS.purple }}>=</span> <span style={{ color: COLORS.green }}>2</span></div>
            <br/>
            <div><span style={{ color: COLORS.text }}>total</span> <span style={{ color: COLORS.purple }}>=</span> price <span style={{ color: COLORS.purple }}>*</span> quantity</div>
            <br/>
            <div><span style={{ color: COLORS.blue }}>print</span>(total)</div>
          </div>
          
          <div style={{ fontStyle: 'italic', color: COLORS.subtext, marginBottom: '24px' }}>User enters: 50</div>

          <div style={{ fontSize: '1.1rem', fontWeight: 800, marginBottom: '16px' }}>What should you inspect FIRST?</div>
          
          <div style={{ display: 'grid', gridTemplateColumns: '1fr 1fr', gap: '16px' }}>
            {['A. Change the operator', 'B. Inspect the value', 'C. Rewrite the program', 'D. Add random conversion'].map((opt, i) => (
              <button key={i} onClick={() => {
                setInspectLabAns(opt);
                if (opt.startsWith('B') && activeTaskId) recordEvidence(activeTaskId, 'req_inspect_ans', true);
              }} style={{ padding: '16px', background: inspectLabAns === opt ? (opt.startsWith('B') ? 'rgba(16,185,129,0.1)' : 'rgba(239,68,68,0.1)') : COLORS.bg, border: `1px solid ${inspectLabAns === opt ? (opt.startsWith('B') ? COLORS.green : COLORS.red) : COLORS.border}`, color: COLORS.text, borderRadius: '8px', cursor: 'pointer', textAlign: 'left', fontWeight: 600 }}>
                {opt}
              </button>
            ))}
          </div>

          {inspectLabAns && inspectLabAns.startsWith('B') && (
            <motion.div initial={{ opacity: 0 }} animate={{ opacity: 1 }} style={{ marginTop: '32px', background: 'rgba(16,185,129,0.05)', padding: '24px', borderRadius: '8px', border: `1px solid ${COLORS.green}` }}>
              <div style={{ display: 'flex', alignItems: 'center', gap: '8px', color: COLORS.green, fontWeight: 800, marginBottom: '16px' }}><CheckCircle2 /> Correct!</div>
              <div style={{ display: 'flex', justifyContent: 'space-around', fontFamily: '"JetBrains Mono", monospace' }}>
                <div style={{ textAlign: 'center' }}>
                  <div style={{ color: COLORS.subtext, marginBottom: '8px' }}>price</div>
                  <div style={{ fontSize: '1.5rem', color: COLORS.purple }}>"50"</div>
                  <div style={{ color: '#000', background: COLORS.purple, padding: '2px 8px', borderRadius: '4px', fontSize: '0.8rem', marginTop: '4px' }}>str</div>
                </div>
                <div style={{ textAlign: 'center' }}>
                  <div style={{ color: COLORS.subtext, marginBottom: '8px' }}>quantity</div>
                  <div style={{ fontSize: '1.5rem', color: COLORS.green }}>2</div>
                  <div style={{ color: '#000', background: COLORS.green, padding: '2px 8px', borderRadius: '4px', fontSize: '0.8rem', marginTop: '4px' }}>int</div>
                </div>
              </div>
              <div style={{ textAlign: 'center', marginTop: '24px', fontSize: '1.2rem', fontFamily: '"JetBrains Mono", monospace', fontWeight: 900 }}>
                operation: <span style={{ color: COLORS.purple }}>str</span> * <span style={{ color: COLORS.green }}>int</span>
              </div>
            </motion.div>
          )}
        </div>
      </InteractionBlock>

      {/* 17. SECOND INVESTIGATION */}
      <SectionTitle title="The Surprise Output" />
      <div style={{ background: COLORS.panel, borderRadius: '16px', border: `1px solid ${COLORS.border}`, padding: '40px', marginBottom: '60px' }}>
        <p style={{ color: COLORS.text, marginBottom: '24px' }}>If we run that same program, Python actually outputs:</p>
        <div style={{ fontFamily: '"JetBrains Mono", monospace', fontSize: '2rem', color: COLORS.text, background: '#000', padding: '20px', borderRadius: '8px', border: `1px solid ${COLORS.border}`, textAlign: 'center', marginBottom: '24px' }}>
          5050
        </div>
        <p style={{ fontWeight: 800, marginBottom: '16px' }}>Why did Python repeat the text instead of causing a TypeError?</p>
        <div style={{ display: 'flex', gap: '24px', flexWrap: 'wrap' }}>
          <div style={{ flex: 1, background: COLORS.bg, padding: '20px', borderRadius: '12px', border: `1px solid ${COLORS.border}`, textAlign: 'center' }}>
            <div style={{ fontFamily: '"JetBrains Mono", monospace', fontSize: '1.2rem', color: COLORS.text, marginBottom: '16px' }}><span style={{ color: COLORS.purple }}>"50"</span> + <span style={{ color: COLORS.green }}>2</span></div>
            <ArrowRight size={24} color={COLORS.red} style={{ transform: 'rotate(90deg)', marginBottom: '16px' }} />
            <div style={{ fontFamily: '"JetBrains Mono", monospace', color: COLORS.red, fontWeight: 900 }}>TypeError</div>
          </div>
          <div style={{ flex: 1, background: COLORS.bg, padding: '20px', borderRadius: '12px', border: `1px solid ${COLORS.border}`, textAlign: 'center' }}>
            <div style={{ fontFamily: '"JetBrains Mono", monospace', fontSize: '1.2rem', color: COLORS.text, marginBottom: '16px' }}><span style={{ color: COLORS.purple }}>"50"</span> * <span style={{ color: COLORS.green }}>2</span></div>
            <ArrowRight size={24} color={COLORS.cyan} style={{ transform: 'rotate(90deg)', marginBottom: '16px' }} />
            <div style={{ fontFamily: '"JetBrains Mono", monospace', color: COLORS.cyan, fontWeight: 900 }}>"5050"</div>
            <div style={{ fontSize: '0.8rem', color: COLORS.subtext, marginTop: '8px' }}>(String Repetition)</div>
          </div>
        </div>
        <p style={{ marginTop: '24px', color: COLORS.text, fontWeight: 500, textAlign: 'center' }}>
          The same string value behaves differently depending on the operator.<br/>
          <strong>TYPE changes BEHAVIOR.</strong>
        </p>
      </div>


      <SectionTitle title="The Input Boundary Checklist" />
      <div style={{ background: '#000', borderRadius: '16px', border: `1px solid ${COLORS.border}`, padding: '40px', marginBottom: '60px' }}>
        <div style={{ display: 'flex', flexDirection: 'column', gap: '16px' }}>
          {[
            'What did the user type?',
            'What value did Python receive?',
            'What type is the value?',
            'What operation is being performed?',
            'What type does the operation expect?',
            'What result actually occurred?',
            'Does the result match my prediction?'
          ].map((item, idx) => (
            <div key={idx} style={{ display: 'flex', alignItems: 'center', gap: '12px', fontSize: '1.1rem', color: COLORS.text }}>
              <div style={{ width: '24px', height: '24px', border: `2px solid ${COLORS.subtext}`, borderRadius: '6px' }}></div>
              {item}
            </div>
          ))}
        </div>
      </div>

      {/* 29. FINAL MASTER INVESTIGATION */}
      <InteractionBlock type="interactive" isCompleted={finalMasterRun}>
        <SectionTitle title="Final Master Investigation" />
        <div style={{ background: COLORS.panel, borderRadius: '16px', border: `1px solid ${COLORS.border}`, padding: '40px' }}>
          <div style={{ fontFamily: '"JetBrains Mono", monospace', fontSize: '1.1rem', background: '#000', padding: '20px', borderRadius: '8px', border: `1px solid ${COLORS.border}`, marginBottom: '24px' }}>
            <div>price = <span style={{ color: COLORS.blue }}>input</span>(<span style={{ color: COLORS.amber }}>"Price: "</span>)</div>
            <div>quantity = <span style={{ color: COLORS.blue }}>input</span>(<span style={{ color: COLORS.amber }}>"Quantity: "</span>)</div>
            <br/>
            <div>total = price * quantity</div>
            <br/>
            <div><span style={{ color: COLORS.blue }}>print</span>(total)</div>
          </div>

          <div style={{ display: 'flex', gap: '24px', marginBottom: '32px' }}>
            <div style={{ flex: 1, padding: '16px', background: COLORS.bg, borderRadius: '8px', border: `1px solid ${COLORS.border}` }}>
              <div style={{ color: COLORS.subtext, fontSize: '0.8rem', fontWeight: 800, marginBottom: '8px' }}>USER ENTERS:</div>
              <div style={{ fontFamily: '"JetBrains Mono", monospace' }}>Price: 50</div>
              <div style={{ fontFamily: '"JetBrains Mono", monospace' }}>Quantity: 2</div>
            </div>
          </div>

          {!finalMasterRun ? (
            <button onClick={() => {
              setFinalMasterRun(true);
              if (activeTaskId) recordEvidence(activeTaskId, 'req_master_run', true);
            }} style={{ background: COLORS.text, color: '#000', padding: '12px 32px', borderRadius: '8px', fontSize: '1.1rem', fontWeight: 900, border: 'none', cursor: 'pointer', display: 'flex', alignItems: 'center', gap: '8px', margin: '0 auto' }}>
              <Play size={20} /> RUN PROGRAM
            </button>
          ) : (
            <motion.div initial={{ opacity: 0 }} animate={{ opacity: 1 }} style={{ textAlign: 'center' }}>
              <div style={{ fontSize: '1.2rem', fontWeight: 800, color: COLORS.red, marginBottom: '16px' }}>TypeError: can't multiply sequence by non-int of type 'str'</div>
              
              <div style={{ background: '#000', padding: '30px', borderRadius: '12px', border: `1px solid ${COLORS.border}`, marginTop: '24px' }}>
                <div style={{ color: COLORS.subtext, fontSize: '0.9rem', fontWeight: 800, letterSpacing: '1px', marginBottom: '16px' }}>ENGINEER'S DIAGNOSIS</div>
                <div style={{ display: 'flex', justifyContent: 'center', gap: '24px', alignItems: 'center', fontFamily: '"JetBrains Mono", monospace', fontSize: '1.5rem', marginBottom: '24px' }}>
                  <div style={{ display: 'flex', flexDirection: 'column', alignItems: 'center' }}>
                    <span style={{ color: COLORS.purple }}>"50"</span>
                    <span style={{ fontSize: '0.8rem', color: COLORS.purple }}>str</span>
                  </div>
                  <span>*</span>
                  <div style={{ display: 'flex', flexDirection: 'column', alignItems: 'center' }}>
                    <span style={{ color: COLORS.purple }}>"2"</span>
                    <span style={{ fontSize: '0.8rem', color: COLORS.purple }}>str</span>
                  </div>
                </div>
                <p style={{ color: COLORS.text, fontSize: '1.1rem' }}>
                  Python cannot multiply two strings together.<br/>
                  The program is behaving perfectly consistently with the <strong>types it received</strong>.
                </p>
              </div>
            </motion.div>
          )}
        </div>
      </InteractionBlock>

    </div>
  );
};
