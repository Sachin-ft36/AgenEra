import React, { useState, useEffect } from 'react';
import { motion, AnimatePresence } from 'framer-motion';
import { ArrowRight, CheckCircle2, AlertTriangle, Search, Bug, Terminal as TerminalIcon, FileCode2, Play, Microscope, RefreshCw, Bot, Code2, ShieldAlert } from 'lucide-react';
import { InteractiveQuestionInput } from '../Documentation';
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
  <div style={{ margin: '60px 0 30px 0', borderLeft: `4px solid ${COLORS.amber}`, paddingLeft: '16px' }}>
    <h2 style={{ fontSize: '1.8rem', fontWeight: 900, color: COLORS.text, margin: '0 0 8px 0', letterSpacing: '-0.5px' }}>{title}</h2>
    {subtitle && <p style={{ fontSize: '1.1rem', color: COLORS.subtext, margin: 0, fontWeight: 500 }}>{subtitle}</p>}
  </div>
);

export const DebuggingHabitFlow: React.FC = () => {
  const { activeTaskId, recordEvidence } = useLearningStore();
  // 10-step Debugging Loop Lab
  const [activeStep, setActiveStep] = useState(0);
  const [tracePart, setTracePart] = useState<'none'|'line'|'type'|'msg'>('none');
  const [hypText, setHypText] = useState('');
  
  // Master Debugging Lab
  const [masterStep, setMasterStep] = useState(0);
  
  // Completion Test
  const [testAnswers, setTestAnswers] = useState({ q1: '', q2: '', q3: '', q4: '', q5: '', q6: '' });
  const testComplete = Object.values(testAnswers).every(v => v.trim().length > 2);

  useEffect(() => {
    if (activeStep === 9 && activeTaskId) recordEvidence(activeTaskId, 'req_dbhf_loop', true);
  }, [activeStep, activeTaskId, recordEvidence]);

  useEffect(() => {
    if (masterStep >= 5 && activeTaskId) recordEvidence(activeTaskId, 'req_dbhf_master', true);
  }, [masterStep, activeTaskId, recordEvidence]);

  useEffect(() => {
    if (testComplete && activeTaskId) recordEvidence(activeTaskId, 'req_dbhf_test', true);
  }, [testComplete, activeTaskId, recordEvidence]);

  const loopSteps = [
    { id: 0, title: '01 Problem' },
    { id: 1, title: '02 Reproduce' },
    { id: 2, title: '03 Read the Error' },
    { id: 3, title: '04 Inspect Values' },
    { id: 4, title: '05 Inspect Types' },
    { id: 5, title: '06 Inspect Operation' },
    { id: 6, title: '07 Form Hypothesis' },
    { id: 7, title: '08 Change One Thing' },
    { id: 8, title: '09 Retest' },
    { id: 9, title: '10 Understand' }
  ];

  return (
    <div style={{ maxWidth: '1000px', margin: '0 auto', fontFamily: '"Inter", sans-serif', color: COLORS.text, paddingBottom: '120px' }}>
      
      {/* 1. HERO */}
      <div style={{ textAlign: 'center', marginBottom: '60px', paddingTop: '20px' }}>
        <div style={{ color: COLORS.subtext, fontSize: '0.85rem', fontWeight: 800, letterSpacing: '2px', marginBottom: '16px' }}>SECTION 09</div>
        <h1 style={{ fontSize: '2.5rem', fontWeight: 900, letterSpacing: '-1px', margin: '0 0 16px 0', color: COLORS.text }}>The Debugging Habit</h1>
        <p style={{ fontSize: '1.2rem', color: COLORS.subtext, fontWeight: 500, fontStyle: 'italic', maxWidth: '600px', margin: '0 auto 40px auto' }}>
          "Good engineers don't guess what went wrong. They collect evidence."
        </p>

        <div style={{ background: COLORS.panel, borderRadius: '16px', border: `1px solid ${COLORS.border}`, padding: '40px', marginBottom: '40px' }}>
          <p style={{ fontSize: '1.1rem', marginBottom: '32px' }}>When your program fails, your first job is not to fix it.<br/><strong style={{ color: COLORS.amber }}>Your first job is to understand what actually happened.</strong></p>
          
          <div style={{ display: 'flex', alignItems: 'center', gap: '12px', flexWrap: 'wrap', justifyContent: 'center' }}>
            <div style={{ background: 'rgba(239,68,68,0.1)', color: COLORS.red, padding: '12px 20px', borderRadius: '8px', fontWeight: 900, border: `1px solid ${COLORS.red}` }}>BUG</div>
            <ArrowRight size={20} color={COLORS.subtext} />
            <div style={{ background: 'rgba(245,158,11,0.2)', color: COLORS.amber, padding: '16px 24px', borderRadius: '8px', fontWeight: 900, border: `2px solid ${COLORS.amber}`, boxShadow: `0 0 20px rgba(245,158,11,0.2)` }}>EVIDENCE</div>
            <ArrowRight size={20} color={COLORS.subtext} />
            <div style={{ background: 'rgba(168,85,247,0.1)', color: COLORS.purple, padding: '12px 20px', borderRadius: '8px', fontWeight: 900, border: `1px solid ${COLORS.purple}` }}>HYPOTHESIS</div>
            <ArrowRight size={20} color={COLORS.subtext} />
            <div style={{ background: 'rgba(59,130,246,0.1)', color: COLORS.blue, padding: '12px 20px', borderRadius: '8px', fontWeight: 900, border: `1px solid ${COLORS.blue}` }}>SMALL CHANGE</div>
            <ArrowRight size={20} color={COLORS.subtext} />
            <div style={{ background: 'rgba(16,185,129,0.1)', color: COLORS.green, padding: '12px 20px', borderRadius: '8px', fontWeight: 900, border: `1px solid ${COLORS.green}` }}>RETEST</div>
            <ArrowRight size={20} color={COLORS.subtext} />
            <div style={{ background: 'rgba(16,185,129,0.3)', color: COLORS.green, padding: '12px 20px', borderRadius: '8px', fontWeight: 900, border: `1px solid ${COLORS.green}` }}>UNDERSTANDING</div>
          </div>
        </div>
      </div>

      {/* 2. ENGINEERING RULE */}
      <div style={{ display: 'flex', gap: '30px', flexWrap: 'wrap', marginBottom: '60px' }}>
        <div style={{ flex: 1, background: 'rgba(245,158,11,0.05)', padding: '30px', borderRadius: '12px', border: `1px solid ${COLORS.amber}`, textAlign: 'center' }}>
          <div style={{ color: COLORS.amber, fontSize: '0.85rem', fontWeight: 900, letterSpacing: '1px', marginBottom: '16px' }}>YOUR DAY 1 ENGINEERING RULE</div>
          <div style={{ fontSize: '2rem', fontWeight: 900, color: COLORS.text }}>DO NOT GUESS.</div>
        </div>
        
        <div style={{ flex: 1, display: 'flex', flexDirection: 'column', gap: '16px' }}>
          <div style={{ background: 'rgba(239,68,68,0.05)', padding: '20px', borderRadius: '8px', border: `1px solid rgba(239,68,68,0.3)` }}>
            <div style={{ color: COLORS.red, fontSize: '0.8rem', fontWeight: 900, marginBottom: '8px' }}>BAD DEBUGGING</div>
            <div style={{ fontSize: '0.9rem', color: COLORS.subtext, fontWeight: 600, display: 'flex', alignItems: 'center', gap: '6px', flexWrap: 'wrap' }}>
              ERROR <ArrowRight size={14} /> RANDOM CHANGE <ArrowRight size={14} /> RUN <ArrowRight size={14} /> <span style={{ color: COLORS.red }}>ANOTHER ERROR</span>
            </div>
          </div>
          <div style={{ background: 'rgba(16,185,129,0.05)', padding: '20px', borderRadius: '8px', border: `1px solid rgba(16,185,129,0.3)` }}>
            <div style={{ color: COLORS.green, fontSize: '0.8rem', fontWeight: 900, marginBottom: '8px' }}>GOOD DEBUGGING</div>
            <div style={{ fontSize: '0.9rem', color: COLORS.text, fontWeight: 600, display: 'flex', alignItems: 'center', gap: '6px', flexWrap: 'wrap' }}>
              FAILURE <ArrowRight size={14} /> <span style={{ color: COLORS.amber }}>EVIDENCE</span> <ArrowRight size={14} /> HYPOTHESIS <ArrowRight size={14} /> ONE CHANGE <ArrowRight size={14} /> <span style={{ color: COLORS.green }}>RETEST</span>
            </div>
          </div>
        </div>
      </div>

      {/* 4 to 15. INTERACTIVE DEBUGGING LAB */}
      <SectionTitle title="The Evidence-Based Debugging Loop" subtitle="Click through the steps instead of guessing." />
      
      <InteractionBlock type="interactive" isCompleted={activeStep === 9}>
      <div style={{ display: 'flex', gap: '30px', marginBottom: '60px' }}>
        {/* Left Nav */}
        <div style={{ flex: '0 0 250px', display: 'flex', flexDirection: 'column', gap: '8px' }}>
          {loopSteps.map(step => {
            const isActive = activeStep === step.id;
            const isCompleted = activeStep > step.id;
            return (
              <div 
                key={step.id} 
                onClick={() => { if (isCompleted || activeStep === step.id) setActiveStep(step.id); }}
                style={{ 
                  padding: '16px', borderRadius: '8px', cursor: isCompleted || isActive ? 'pointer' : 'default',
                  background: isActive ? 'rgba(245,158,11,0.1)' : isCompleted ? 'rgba(16,185,129,0.05)' : COLORS.bg,
                  border: `1px solid ${isActive ? COLORS.amber : isCompleted ? COLORS.green : COLORS.border}`,
                  color: isActive ? COLORS.amber : isCompleted ? COLORS.green : COLORS.subtext,
                  fontWeight: isActive || isCompleted ? 800 : 500,
                  transition: 'all 0.2s', display: 'flex', alignItems: 'center', gap: '12px'
                }}>
                {isCompleted ? <CheckCircle2 size={18} /> : isActive ? <Microscope size={18} /> : <div style={{ width: '18px', height: '18px', borderRadius: '50%', border: `2px solid ${COLORS.border}` }} />}
                {step.title}
              </div>
            );
          })}
        </div>

        {/* Right Content */}
        <div style={{ flex: 1, background: COLORS.panel, borderRadius: '12px', border: `1px solid ${COLORS.amber}`, padding: '40px', minHeight: '500px', display: 'flex', flexDirection: 'column' }}>
          <AnimatePresence mode="wait">
            
            {activeStep === 0 && (
              <motion.div key="step0" initial={{ opacity: 0, x: 20 }} animate={{ opacity: 1, x: 0 }} exit={{ opacity: 0, x: -20 }} style={{ flex: 1 }}>
                <h3 style={{ fontSize: '1.5rem', margin: '0 0 24px 0', color: COLORS.text }}>01 — Problem</h3>
                <div style={{ textAlign: 'center', padding: '40px 0' }}>
                  <ShieldAlert size={64} color={COLORS.red} style={{ margin: '0 auto 24px auto', opacity: 0.8 }} />
                  <p style={{ fontSize: '1.2rem', color: COLORS.text, marginBottom: '16px' }}>Your program crashes or behaves unexpectedly.</p>
                  <div style={{ background: 'rgba(239,68,68,0.1)', color: COLORS.red, padding: '12px', borderRadius: '8px', display: 'inline-block', fontWeight: 800, marginBottom: '24px' }}>❌ UNEXPECTED RESULT</div>
                  <p style={{ color: COLORS.subtext }}>What exactly is wrong? Do NOT immediately explain the cause.</p>
                </div>
              </motion.div>
            )}

            {activeStep === 1 && (
              <motion.div key="step1" initial={{ opacity: 0, x: 20 }} animate={{ opacity: 1, x: 0 }} exit={{ opacity: 0, x: -20 }} style={{ flex: 1 }}>
                <h3 style={{ fontSize: '1.5rem', margin: '0 0 16px 0', color: COLORS.text }}>02 — Reproduce</h3>
                <p style={{ color: COLORS.subtext, marginBottom: '24px' }}>Can you make the problem happen again? If you cannot reproduce a problem, you do not yet have reliable evidence.</p>
                
                <div style={{ background: '#000', padding: '20px', borderRadius: '8px', border: `1px solid ${COLORS.border}`, fontFamily: '"JetBrains Mono", monospace', marginBottom: '24px' }}>
                  <div style={{ color: COLORS.subtext, fontSize: '0.8rem', marginBottom: '12px' }}><FileCode2 size={14} style={{ display: 'inline' }} /> main.py</div>
                  <div><span style={{ color: COLORS.text }}>age</span> = <span style={{ color: COLORS.blue }}>input</span>(<span style={{ color: COLORS.amber }}>"Age: "</span>)</div>
                  <div><span style={{ color: COLORS.blue }}>print</span>(age + <span style={{ color: COLORS.green }}>5</span>)</div>
                </div>

                <div style={{ background: COLORS.bg, padding: '20px', borderRadius: '8px', border: `1px solid ${COLORS.border}`, fontFamily: '"JetBrains Mono", monospace' }}>
                  <div style={{ color: COLORS.subtext, fontSize: '0.8rem', marginBottom: '12px' }}><TerminalIcon size={14} style={{ display: 'inline' }} /> Terminal</div>
                  <div>Age: <span style={{ color: COLORS.text }}>22</span></div>
                  <div style={{ color: COLORS.red, marginTop: '12px', fontWeight: 900 }}>TypeError</div>
                </div>

                <div style={{ display: 'flex', justifyContent: 'center', marginTop: '24px' }}>
                  <div style={{ background: 'rgba(16,185,129,0.1)', color: COLORS.green, padding: '12px 24px', borderRadius: '8px', fontWeight: 900, display: 'flex', alignItems: 'center', gap: '8px' }}>
                    <CheckCircle2 size={20} /> REPRODUCED
                  </div>
                </div>
              </motion.div>
            )}

            {activeStep === 2 && (
              <motion.div key="step2" initial={{ opacity: 0, x: 20 }} animate={{ opacity: 1, x: 0 }} exit={{ opacity: 0, x: -20 }} style={{ flex: 1 }}>
                <h3 style={{ fontSize: '1.5rem', margin: '0 0 16px 0', color: COLORS.text }}>03 — Read the Error</h3>
                <p style={{ color: COLORS.subtext, marginBottom: '24px' }}>The error message is not something to ignore. <strong>ERROR MESSAGE = EVIDENCE.</strong><br/>Click the parts of the traceback.</p>
                
                <div style={{ background: '#000', padding: '24px', borderRadius: '8px', border: `1px solid ${COLORS.border}`, fontFamily: '"JetBrains Mono", monospace', fontSize: '1rem', lineHeight: 1.8 }}>
                  <span style={{ color: COLORS.subtext }}>Traceback (most recent call last):<br/>&nbsp;&nbsp;File "main.py", </span>
                  <span onClick={() => setTracePart('line')} style={{ cursor: 'pointer', color: tracePart === 'line' ? '#000' : COLORS.text, background: tracePart === 'line' ? COLORS.text : 'transparent', padding: '0 4px', borderRadius: '4px' }}>line 2</span>
                  <span style={{ color: COLORS.subtext }}>, in &lt;module&gt;<br/>&nbsp;&nbsp;&nbsp;&nbsp;print(age + 5)<br/></span>
                  <span onClick={() => setTracePart('type')} style={{ cursor: 'pointer', color: tracePart === 'type' ? '#000' : COLORS.red, background: tracePart === 'type' ? COLORS.red : 'transparent', padding: '0 4px', borderRadius: '4px', fontWeight: 900 }}>TypeError:</span>
                  <span onClick={() => setTracePart('msg')} style={{ cursor: 'pointer', color: tracePart === 'msg' ? '#000' : COLORS.amber, background: tracePart === 'msg' ? COLORS.amber : 'transparent', padding: '0 4px', borderRadius: '4px' }}> can only concatenate str (not "int") to str</span>
                </div>

                <div style={{ marginTop: '24px', background: COLORS.bg, padding: '20px', borderRadius: '8px', minHeight: '80px', border: `1px solid ${COLORS.border}` }}>
                  {tracePart === 'none' && <div style={{ color: COLORS.subtext, fontStyle: 'italic', textAlign: 'center' }}>Click the line, type, or message above.</div>}
                  {tracePart === 'line' && <div><strong style={{ color: COLORS.text }}>LINE 2:</strong> This tells us exactly where the execution failed.</div>}
                  {tracePart === 'type' && <div><strong style={{ color: COLORS.red }}>TypeError:</strong> The operation received incompatible types.</div>}
                  {tracePart === 'msg' && <div><strong style={{ color: COLORS.amber }}>MESSAGE:</strong> Python tried to combine a string with an integer using +.</div>}
                </div>
              </motion.div>
            )}

            {activeStep === 3 && (
              <motion.div key="step3" initial={{ opacity: 0, x: 20 }} animate={{ opacity: 1, x: 0 }} exit={{ opacity: 0, x: -20 }} style={{ flex: 1 }}>
                <h3 style={{ fontSize: '1.5rem', margin: '0 0 16px 0', color: COLORS.text }}>04 — Inspect the Values</h3>
                
                <div style={{ display: 'flex', gap: '24px', marginBottom: '24px' }}>
                  <div style={{ flex: 1, background: '#000', padding: '20px', borderRadius: '8px', border: `1px solid ${COLORS.border}` }}>
                    <div style={{ fontFamily: '"JetBrains Mono", monospace', color: COLORS.blue, marginBottom: '16px' }}>print(age)</div>
                    <div style={{ fontFamily: '"JetBrains Mono", monospace', color: COLORS.text, fontSize: '1.2rem', marginBottom: '8px' }}>22</div>
                    <div style={{ color: COLORS.subtext, fontSize: '0.9rem' }}>"Looks normal."</div>
                  </div>
                  
                  <div style={{ flex: 1, background: '#000', padding: '20px', borderRadius: '8px', border: `1px solid ${COLORS.cyan}` }}>
                    <div style={{ fontFamily: '"JetBrains Mono", monospace', color: COLORS.blue, marginBottom: '16px' }}>print(repr(age))</div>
                    <div style={{ fontFamily: '"JetBrains Mono", monospace', color: COLORS.cyan, fontSize: '1.2rem', marginBottom: '8px' }}>'22'</div>
                    <div style={{ color: COLORS.cyan, fontSize: '0.9rem' }}>This is a powerful visual. It shows the ACTUAL representation.</div>
                  </div>
                </div>

                <div style={{ textAlign: 'center', background: 'rgba(6,182,212,0.1)', padding: '20px', borderRadius: '8px', border: `1px solid ${COLORS.cyan}` }}>
                  <div style={{ fontSize: '0.85rem', fontWeight: 900, color: COLORS.cyan, letterSpacing: '1px', marginBottom: '8px' }}>ACTUAL VALUE</div>
                  <div style={{ fontFamily: '"JetBrains Mono", monospace', fontSize: '2rem', color: COLORS.text }}>"22"</div>
                </div>
              </motion.div>
            )}

            {activeStep === 4 && (
              <motion.div key="step4" initial={{ opacity: 0, x: 20 }} animate={{ opacity: 1, x: 0 }} exit={{ opacity: 0, x: -20 }} style={{ flex: 1 }}>
                <h3 style={{ fontSize: '1.5rem', margin: '0 0 16px 0', color: COLORS.text }}>05 — Inspect the Types</h3>
                
                <div style={{ background: '#000', padding: '20px', borderRadius: '8px', border: `1px solid ${COLORS.border}`, fontFamily: '"JetBrains Mono", monospace', marginBottom: '24px' }}>
                  <div style={{ color: COLORS.blue }}>print(type(age))</div>
                  <div style={{ color: COLORS.text, marginTop: '12px' }}>&lt;class 'str'&gt;</div>
                </div>

                <div style={{ display: 'flex', justifyContent: 'center', gap: '40px', alignItems: 'center' }}>
                  <div style={{ textAlign: 'center' }}>
                    <div style={{ color: COLORS.text, fontWeight: 900, fontSize: '1.2rem' }}>age</div>
                    <ArrowRight size={20} color={COLORS.subtext} style={{ transform: 'rotate(90deg)', margin: '8px 0' }} />
                    <div style={{ fontFamily: '"JetBrains Mono", monospace', color: COLORS.purple, fontSize: '1.2rem' }}>"22"</div>
                    <ArrowRight size={20} color={COLORS.subtext} style={{ transform: 'rotate(90deg)', margin: '8px 0' }} />
                    <div style={{ fontFamily: '"JetBrains Mono", monospace', color: COLORS.cyan, fontSize: '1.2rem', fontWeight: 900 }}>str</div>
                  </div>
                  
                  <div style={{ textAlign: 'center' }}>
                    <div style={{ color: COLORS.text, fontWeight: 900, fontSize: '1.2rem' }}>5</div>
                    <ArrowRight size={20} color={COLORS.subtext} style={{ transform: 'rotate(90deg)', margin: '8px 0' }} />
                    <div style={{ fontFamily: '"JetBrains Mono", monospace', color: COLORS.purple, fontSize: '1.2rem' }}>5</div>
                    <ArrowRight size={20} color={COLORS.subtext} style={{ transform: 'rotate(90deg)', margin: '8px 0' }} />
                    <div style={{ fontFamily: '"JetBrains Mono", monospace', color: COLORS.green, fontSize: '1.2rem', fontWeight: 900 }}>int</div>
                  </div>
                </div>
              </motion.div>
            )}

            {activeStep === 5 && (
              <motion.div key="step5" initial={{ opacity: 0, x: 20 }} animate={{ opacity: 1, x: 0 }} exit={{ opacity: 0, x: -20 }} style={{ flex: 1 }}>
                <h3 style={{ fontSize: '1.5rem', margin: '0 0 16px 0', color: COLORS.text }}>06 — Inspect the Operation</h3>
                
                <div style={{ display: 'flex', gap: '16px', alignItems: 'center', justifyContent: 'center', marginBottom: '40px' }}>
                  <div style={{ background: '#000', padding: '20px', borderRadius: '8px', border: `1px solid ${COLORS.border}`, textAlign: 'center', width: '120px' }}>
                    <div style={{ color: COLORS.subtext, fontSize: '0.7rem', fontWeight: 900, marginBottom: '8px' }}>LEFT VALUE</div>
                    <div style={{ fontFamily: '"JetBrains Mono", monospace', color: COLORS.purple, fontSize: '1.2rem' }}>"22"</div>
                    <div style={{ fontFamily: '"JetBrains Mono", monospace', color: COLORS.cyan, fontSize: '0.8rem', marginTop: '8px' }}>str</div>
                  </div>
                  
                  <div style={{ background: 'rgba(245,158,11,0.1)', padding: '20px', borderRadius: '50%', border: `1px solid ${COLORS.amber}`, width: '64px', height: '64px', display: 'flex', alignItems: 'center', justifyContent: 'center', fontSize: '1.5rem', fontWeight: 900, color: COLORS.amber }}>
                    +
                  </div>

                  <div style={{ background: '#000', padding: '20px', borderRadius: '8px', border: `1px solid ${COLORS.border}`, textAlign: 'center', width: '120px' }}>
                    <div style={{ color: COLORS.subtext, fontSize: '0.7rem', fontWeight: 900, marginBottom: '8px' }}>RIGHT VALUE</div>
                    <div style={{ fontFamily: '"JetBrains Mono", monospace', color: COLORS.purple, fontSize: '1.2rem' }}>5</div>
                    <div style={{ fontFamily: '"JetBrains Mono", monospace', color: COLORS.green, fontSize: '0.8rem', marginTop: '8px' }}>int</div>
                  </div>
                </div>

                <div style={{ background: 'rgba(239,68,68,0.1)', padding: '24px', borderRadius: '8px', border: `1px solid ${COLORS.red}`, textAlign: 'center' }}>
                  <div style={{ color: COLORS.red, fontSize: '0.85rem', fontWeight: 900, marginBottom: '8px' }}>OPERATION RESULT</div>
                  <div style={{ fontFamily: '"JetBrains Mono", monospace', fontSize: '1.2rem', color: COLORS.text }}>str + int</div>
                  <ArrowRight size={20} color={COLORS.subtext} style={{ transform: 'rotate(90deg)', margin: '12px 0' }} />
                  <div style={{ color: COLORS.red, fontWeight: 900, letterSpacing: '2px' }}>NOT COMPATIBLE</div>
                  <ArrowRight size={20} color={COLORS.subtext} style={{ transform: 'rotate(90deg)', margin: '12px 0' }} />
                  <div style={{ fontFamily: '"JetBrains Mono", monospace', fontSize: '1.5rem', color: COLORS.red, fontWeight: 900 }}>TypeError</div>
                </div>
              </motion.div>
            )}

            {activeStep === 6 && (
              <motion.div key="step6" initial={{ opacity: 0, x: 20 }} animate={{ opacity: 1, x: 0 }} exit={{ opacity: 0, x: -20 }} style={{ flex: 1 }}>
                <h3 style={{ fontSize: '1.5rem', margin: '0 0 16px 0', color: COLORS.text }}>07 — Form a Hypothesis</h3>
                <p style={{ color: COLORS.subtext, marginBottom: '24px' }}>A hypothesis is your current explanation for the behavior based on evidence.</p>
                
                <div style={{ background: '#000', padding: '24px', borderRadius: '12px', border: `1px solid ${COLORS.purple}`, marginBottom: '24px' }}>
                  <div style={{ display: 'flex', alignItems: 'center', gap: '16px', marginBottom: '16px' }}>
                    <div style={{ background: COLORS.panel, color: COLORS.cyan, padding: '4px 8px', borderRadius: '4px', fontSize: '0.8rem', fontWeight: 900 }}>OBSERVATION</div>
                    <div>age contains "22"</div>
                  </div>
                  <div style={{ display: 'flex', alignItems: 'center', gap: '16px', marginBottom: '16px' }}>
                    <div style={{ background: COLORS.panel, color: COLORS.cyan, padding: '4px 8px', borderRadius: '4px', fontSize: '0.8rem', fontWeight: 900 }}>EVIDENCE</div>
                    <div>type(age) is str</div>
                  </div>
                  <div style={{ display: 'flex', alignItems: 'center', gap: '16px', marginBottom: '24px' }}>
                    <div style={{ background: COLORS.panel, color: COLORS.cyan, padding: '4px 8px', borderRadius: '4px', fontSize: '0.8rem', fontWeight: 900 }}>OPERATION</div>
                    <div>age + 5</div>
                  </div>
                  <div style={{ borderTop: `1px dashed ${COLORS.border}`, paddingTop: '24px' }}>
                    <div style={{ color: COLORS.purple, fontSize: '0.85rem', fontWeight: 900, marginBottom: '12px' }}>MY HYPOTHESIS:</div>
                    <textarea 
                      value={hypText}
                      onChange={(e) => setHypText(e.target.value)}
                      placeholder="Explain what you think caused the error..."
                      style={{ width: '100%', height: '80px', background: COLORS.bg, color: COLORS.text, border: `1px solid ${COLORS.border}`, borderRadius: '8px', padding: '12px', fontSize: '1rem', resize: 'none', outline: 'none' }}
                    />
                    {hypText.length > 10 && (
                      <motion.div initial={{ opacity: 0 }} animate={{ opacity: 1 }} style={{ marginTop: '16px', color: COLORS.green, display: 'flex', alignItems: 'center', gap: '8px', fontWeight: 800 }}>
                        <CheckCircle2 size={18} /> Proper engineering reasoning chain complete.
                      </motion.div>
                    )}
                  </div>
                </div>
              </motion.div>
            )}

            {activeStep === 7 && (
              <motion.div key="step7" initial={{ opacity: 0, x: 20 }} animate={{ opacity: 1, x: 0 }} exit={{ opacity: 0, x: -20 }} style={{ flex: 1 }}>
                <h3 style={{ fontSize: '1.5rem', margin: '0 0 16px 0', color: COLORS.text }}>08 — Change One Thing</h3>
                <p style={{ color: COLORS.subtext, marginBottom: '24px' }}>Your change should test your hypothesis. Everything else remains unchanged. Do NOT rewrite the entire program.</p>
                
                <div style={{ display: 'flex', gap: '24px', marginBottom: '32px' }}>
                  <div style={{ flex: 1, background: 'rgba(239,68,68,0.05)', padding: '24px', borderRadius: '8px', border: `1px solid rgba(239,68,68,0.3)` }}>
                    <div style={{ color: COLORS.red, fontSize: '0.8rem', fontWeight: 900, marginBottom: '16px' }}>BEFORE</div>
                    <div style={{ fontFamily: '"JetBrains Mono", monospace' }}>
                      <span style={{ color: COLORS.text }}>age</span> = <span style={{ color: COLORS.blue }}>input</span>(<span style={{ color: COLORS.amber }}>"Age: "</span>)
                    </div>
                  </div>
                  <div style={{ flex: 1, background: 'rgba(16,185,129,0.05)', padding: '24px', borderRadius: '8px', border: `1px solid ${COLORS.green}` }}>
                    <div style={{ color: COLORS.green, fontSize: '0.8rem', fontWeight: 900, marginBottom: '16px' }}>AFTER (Test Hypothesis)</div>
                    <div style={{ fontFamily: '"JetBrains Mono", monospace' }}>
                      <span style={{ color: COLORS.text }}>age</span> = <span style={{ color: COLORS.green, background: 'rgba(16,185,129,0.2)', padding: '2px 4px', borderRadius: '4px' }}>int(</span><span style={{ color: COLORS.blue }}>input</span>(<span style={{ color: COLORS.amber }}>"Age: "</span>)<span style={{ color: COLORS.green, background: 'rgba(16,185,129,0.2)', padding: '2px 4px', borderRadius: '4px' }}>)</span>
                    </div>
                  </div>
                </div>

                <div style={{ display: 'flex', justifyContent: 'center' }}>
                  <div style={{ background: COLORS.green, color: '#000', padding: '12px 24px', borderRadius: '8px', fontWeight: 900, display: 'flex', alignItems: 'center', gap: '8px' }}>
                    <CheckCircle2 size={20} /> ONE CHANGE MADE
                  </div>
                </div>
              </motion.div>
            )}

            {activeStep === 8 && (
              <motion.div key="step8" initial={{ opacity: 0, x: 20 }} animate={{ opacity: 1, x: 0 }} exit={{ opacity: 0, x: -20 }} style={{ flex: 1 }}>
                <h3 style={{ fontSize: '1.5rem', margin: '0 0 24px 0', color: COLORS.text }}>09 — Retest</h3>
                
                <table style={{ width: '100%', borderCollapse: 'collapse', textAlign: 'left', background: '#000', borderRadius: '8px', overflow: 'hidden' }}>
                  <thead>
                    <tr style={{ background: COLORS.panel, color: COLORS.subtext, fontSize: '0.85rem' }}>
                      <th style={{ padding: '16px', borderBottom: `1px solid ${COLORS.border}` }}>Input</th>
                      <th style={{ padding: '16px', borderBottom: `1px solid ${COLORS.border}` }}>Expected</th>
                      <th style={{ padding: '16px', borderBottom: `1px solid ${COLORS.border}` }}>Actual</th>
                      <th style={{ padding: '16px', borderBottom: `1px solid ${COLORS.border}` }}>Status</th>
                    </tr>
                  </thead>
                  <tbody>
                    {[
                      { i: '22', e: '27', a: '27' },
                      { i: '18', e: '23', a: '23' },
                      { i: '40', e: '45', a: '45' }
                    ].map((row, idx) => (
                      <tr key={idx} style={{ borderBottom: `1px solid ${COLORS.border}`, fontFamily: '"JetBrains Mono", monospace' }}>
                        <td style={{ padding: '16px', color: COLORS.text }}>{row.i}</td>
                        <td style={{ padding: '16px', color: COLORS.purple }}>{row.e}</td>
                        <td style={{ padding: '16px', color: COLORS.purple }}>{row.a}</td>
                        <td style={{ padding: '16px', color: COLORS.green, fontWeight: 900 }}>PASS ✓</td>
                      </tr>
                    ))}
                  </tbody>
                </table>
              </motion.div>
            )}

            {activeStep === 9 && (
              <motion.div key="step9" initial={{ opacity: 0, x: 20 }} animate={{ opacity: 1, x: 0 }} exit={{ opacity: 0, x: -20 }} style={{ flex: 1 }}>
                <h3 style={{ fontSize: '1.5rem', margin: '0 0 16px 0', color: COLORS.text }}>10 — Understanding</h3>
                <p style={{ color: COLORS.subtext, marginBottom: '24px' }}>Did the result support your hypothesis?</p>

                <div style={{ display: 'flex', gap: '24px', marginBottom: '32px' }}>
                  <div style={{ flex: 1, background: 'rgba(239,68,68,0.05)', padding: '24px', borderRadius: '8px', border: `1px solid rgba(239,68,68,0.3)`, textAlign: 'center' }}>
                    <div style={{ color: COLORS.red, fontSize: '0.8rem', fontWeight: 900, marginBottom: '16px' }}>BEFORE</div>
                    <div style={{ fontFamily: '"JetBrains Mono", monospace' }}>
                      <div style={{ color: COLORS.purple, fontSize: '1.2rem' }}>"22" <span style={{ fontSize: '0.8rem', color: COLORS.cyan }}>str</span></div>
                      <div style={{ margin: '8px 0', color: COLORS.amber }}>+</div>
                      <div style={{ color: COLORS.purple, fontSize: '1.2rem' }}>5 <span style={{ fontSize: '0.8rem', color: COLORS.green }}>int</span></div>
                    </div>
                    <ArrowRight size={20} color={COLORS.subtext} style={{ transform: 'rotate(90deg)', margin: '16px 0' }} />
                    <div style={{ color: COLORS.red, fontWeight: 900, fontFamily: '"JetBrains Mono", monospace' }}>TypeError</div>
                  </div>

                  <div style={{ flex: 1, background: 'rgba(16,185,129,0.05)', padding: '24px', borderRadius: '8px', border: `1px solid ${COLORS.green}`, textAlign: 'center' }}>
                    <div style={{ color: COLORS.green, fontSize: '0.8rem', fontWeight: 900, marginBottom: '16px' }}>AFTER</div>
                    <div style={{ fontFamily: '"JetBrains Mono", monospace' }}>
                      <div style={{ color: COLORS.text, fontSize: '1.2rem' }}>22 <span style={{ fontSize: '0.8rem', color: COLORS.green }}>int</span></div>
                      <div style={{ margin: '8px 0', color: COLORS.amber }}>+</div>
                      <div style={{ color: COLORS.purple, fontSize: '1.2rem' }}>5 <span style={{ fontSize: '0.8rem', color: COLORS.green }}>int</span></div>
                    </div>
                    <ArrowRight size={20} color={COLORS.subtext} style={{ transform: 'rotate(90deg)', margin: '16px 0' }} />
                    <div style={{ color: COLORS.green, fontWeight: 900, fontFamily: '"JetBrains Mono", monospace', fontSize: '1.5rem' }}>27</div>
                  </div>
                </div>

                <div style={{ textAlign: 'center' }}>
                  <div style={{ display: 'inline-block', background: COLORS.green, color: '#000', padding: '12px 24px', borderRadius: '8px', fontWeight: 900, fontSize: '1.1rem' }}>
                    HYPOTHESIS SUPPORTED ✓
                  </div>
                  <p style={{ marginTop: '16px', color: COLORS.text, fontWeight: 600 }}>The fix worked because it changed the type at the input boundary.</p>
                </div>
              </motion.div>
            )}

          </AnimatePresence>
          
          <div style={{ marginTop: 'auto', paddingTop: '40px', display: 'flex', justifyContent: 'flex-end' }}>
            {activeStep < 9 && (
              <button 
                onClick={() => setActiveStep(s => s + 1)}
                style={{ background: COLORS.text, color: '#000', border: 'none', padding: '12px 24px', borderRadius: '8px', fontWeight: 900, cursor: 'pointer', display: 'flex', alignItems: 'center', gap: '8px' }}>
                NEXT: {loopSteps[activeStep + 1].title.substring(3).toUpperCase()} <ArrowRight size={18} />
              </button>
            )}
          </div>
        </div>
      </div>
      </InteractionBlock>

      {/* 16 & 17. WHY ONE CHANGE MATTERS & EXPERIMENT */}
      <SectionTitle title="Debugging Is An Experiment" subtitle="Why change only one thing?" />
      <div style={{ display: 'flex', gap: '30px', flexWrap: 'wrap', marginBottom: '60px' }}>
        <div style={{ flex: 1, background: 'rgba(239,68,68,0.05)', padding: '30px', borderRadius: '12px', border: `1px solid rgba(239,68,68,0.3)` }}>
          <div style={{ color: COLORS.red, fontSize: '0.85rem', fontWeight: 900, letterSpacing: '1px', marginBottom: '24px', textAlign: 'center' }}>BAD</div>
          <div style={{ display: 'flex', flexDirection: 'column', alignItems: 'center', gap: '12px', color: COLORS.text, fontWeight: 600 }}>
            <div>Change 5 lines</div>
            <div>+ change operator</div>
            <div>+ add conversion</div>
            <div>+ rewrite print</div>
            <ArrowRight size={20} color={COLORS.subtext} style={{ transform: 'rotate(90deg)' }} />
            <div>Result changes</div>
            <ArrowRight size={20} color={COLORS.subtext} style={{ transform: 'rotate(90deg)' }} />
            <div style={{ color: COLORS.red }}>You don't know what fixed it.</div>
          </div>
        </div>

        <div style={{ flex: 1, background: 'rgba(16,185,129,0.05)', padding: '30px', borderRadius: '12px', border: `1px solid ${COLORS.green}` }}>
          <div style={{ color: COLORS.green, fontSize: '0.85rem', fontWeight: 900, letterSpacing: '1px', marginBottom: '24px', textAlign: 'center' }}>GOOD</div>
          <div style={{ display: 'flex', flexDirection: 'column', alignItems: 'center', gap: '12px', color: COLORS.text, fontWeight: 600 }}>
            <div style={{ border: `1px solid ${COLORS.green}`, padding: '4px 12px', borderRadius: '4px' }}>Change one thing</div>
            <ArrowRight size={20} color={COLORS.subtext} style={{ transform: 'rotate(90deg)' }} />
            <div>Retest</div>
            <ArrowRight size={20} color={COLORS.subtext} style={{ transform: 'rotate(90deg)' }} />
            <div>Compare</div>
            <ArrowRight size={20} color={COLORS.subtext} style={{ transform: 'rotate(90deg)' }} />
            <div style={{ color: COLORS.green }}>Learn what caused the behavior.</div>
          </div>
        </div>
      </div>

      {/* 18 & 19 & 20. MINI DEBUGGING CASE (WRONG RESULT) & OBSERVE VS ASSUME */}
      <SectionTitle title="Bugs Are Not Always Errors" subtitle="Sometimes the program runs, but the result is wrong." />
      <div style={{ display: 'flex', gap: '30px', flexWrap: 'wrap', marginBottom: '60px' }}>
        <div style={{ flex: 1, background: COLORS.panel, borderRadius: '12px', border: `1px solid ${COLORS.border}`, padding: '30px' }}>
          <h3 style={{ fontSize: '1.2rem', margin: '0 0 20px 0', color: COLORS.text }}>Case Study: Don't Guess</h3>
          <div style={{ background: '#000', padding: '16px', borderRadius: '8px', border: `1px solid ${COLORS.border}`, fontFamily: '"JetBrains Mono", monospace', marginBottom: '20px' }}>
            <span style={{ color: COLORS.text }}>price</span> = <span style={{ color: COLORS.blue }}>input</span>(<span style={{ color: COLORS.amber }}>"Price: "</span>)<br/>
            <span style={{ color: COLORS.text }}>quantity</span> = <span style={{ color: COLORS.green }}>2</span><br/><br/>
            <span style={{ color: COLORS.text }}>total</span> = price * quantity<br/><br/>
            <span style={{ color: COLORS.blue }}>print</span>(total)
          </div>
          <div style={{ color: COLORS.subtext, marginBottom: '8px' }}>Input: <span style={{ color: COLORS.text }}>50</span></div>
          <div style={{ color: COLORS.subtext, marginBottom: '24px' }}>Output: <span style={{ color: COLORS.red, fontWeight: 900 }}>5050</span></div>
          
          <div style={{ background: 'rgba(245,158,11,0.05)', padding: '16px', borderRadius: '8px', border: `1px solid ${COLORS.amber}` }}>
            <div style={{ color: COLORS.amber, fontWeight: 900, marginBottom: '8px' }}>INVESTIGATION:</div>
            <div style={{ fontFamily: '"JetBrains Mono", monospace' }}>str * int → string repetition</div>
          </div>
        </div>

        <div style={{ flex: 1, display: 'flex', flexDirection: 'column', gap: '16px' }}>
          <div style={{ background: COLORS.panel, padding: '20px', borderRadius: '8px', border: `1px solid ${COLORS.border}`, display: 'flex', alignItems: 'center', justifyContent: 'space-between' }}>
            <div style={{ color: COLORS.red, fontWeight: 900 }}>ASSUME</div>
            <div style={{ color: COLORS.subtext }}>"age is a number because I typed 22."</div>
          </div>
          <div style={{ background: 'rgba(16,185,129,0.05)', padding: '20px', borderRadius: '8px', border: `1px solid ${COLORS.green}`, display: 'flex', alignItems: 'center', justifyContent: 'space-between' }}>
            <div style={{ color: COLORS.green, fontWeight: 900 }}>OBSERVE</div>
            <div style={{ color: COLORS.text, fontFamily: '"JetBrains Mono", monospace' }}>type(age) → str</div>
          </div>
          
          <div style={{ background: COLORS.panel, padding: '20px', borderRadius: '8px', border: `1px solid ${COLORS.border}`, display: 'flex', alignItems: 'center', justifyContent: 'space-between', marginTop: '8px' }}>
            <div style={{ color: COLORS.red, fontWeight: 900 }}>ASSUME</div>
            <div style={{ color: COLORS.subtext }}>"Python is broken."</div>
          </div>
          <div style={{ background: 'rgba(16,185,129,0.05)', padding: '20px', borderRadius: '8px', border: `1px solid ${COLORS.green}`, display: 'flex', alignItems: 'center', justifyContent: 'space-between' }}>
            <div style={{ color: COLORS.green, fontWeight: 900 }}>OBSERVE</div>
            <div style={{ color: COLORS.text }}>Traceback + values + types.</div>
          </div>
        </div>
      </div>

      {/* 22 & 23. AI MENTOR RULE */}
      <SectionTitle title="How to Use an AI Mentor" subtitle="AI should strengthen your reasoning, not replace it." />
      <div style={{ display: 'flex', gap: '30px', flexWrap: 'wrap', marginBottom: '60px' }}>
        <div style={{ flex: 1, background: 'rgba(239,68,68,0.05)', padding: '30px', borderRadius: '12px', border: `1px solid rgba(239,68,68,0.3)` }}>
          <div style={{ color: COLORS.red, fontSize: '0.85rem', fontWeight: 900, letterSpacing: '1px', marginBottom: '24px', display: 'flex', alignItems: 'center', gap: '8px' }}>
            <ShieldAlert size={18} /> BAD AI WORKFLOW
          </div>
          <div style={{ display: 'flex', flexDirection: 'column', alignItems: 'center', gap: '12px', color: COLORS.subtext }}>
            <div>ERROR</div>
            <ArrowRight size={16} style={{ transform: 'rotate(90deg)' }} />
            <div>COPY ERROR TO AI</div>
            <ArrowRight size={16} style={{ transform: 'rotate(90deg)' }} />
            <div>COPY SOLUTION</div>
            <ArrowRight size={16} style={{ transform: 'rotate(90deg)' }} />
            <div>PASTE</div>
            <ArrowRight size={16} style={{ transform: 'rotate(90deg)' }} />
            <div style={{ color: COLORS.red, fontWeight: 900 }}>No understanding.</div>
          </div>
        </div>
        
        <div style={{ flex: 1.5, background: 'rgba(59,130,246,0.05)', padding: '30px', borderRadius: '12px', border: `1px solid rgba(59,130,246,0.3)` }}>
          <div style={{ color: COLORS.blue, fontSize: '0.85rem', fontWeight: 900, letterSpacing: '1px', marginBottom: '24px', display: 'flex', alignItems: 'center', gap: '8px' }}>
            <Bot size={18} /> GOOD AI WORKFLOW
          </div>
          
          <div style={{ background: '#000', padding: '16px', borderRadius: '8px', border: `1px solid ${COLORS.border}`, marginBottom: '16px' }}>
            <div style={{ color: COLORS.purple, fontSize: '0.8rem', fontWeight: 900, marginBottom: '8px' }}>STUDENT:</div>
            <div style={{ color: COLORS.text, fontSize: '0.9rem', lineHeight: 1.5 }}>
              "Here is what I expected: 27.<br/>
              Here is what actually happened: TypeError.<br/>
              Here is the error: str + int.<br/>
              <strong>What should I inspect next?</strong>"
            </div>
          </div>

          <div style={{ background: COLORS.panel, padding: '16px', borderRadius: '8px', border: `1px solid ${COLORS.border}` }}>
            <div style={{ color: COLORS.blue, fontSize: '0.8rem', fontWeight: 900, marginBottom: '8px' }}>AI MENTOR:</div>
            <div style={{ color: COLORS.text, fontSize: '0.9rem' }}>
              "Inspect the value and type of <code>age</code>."
            </div>
          </div>
        </div>
      </div>

      {/* 27 & 28. FINAL MASTER DEBUGGING LAB */}
      <SectionTitle title="Final Master Debugging Lab" subtitle="Apply the habit to a realistic scenario." />
      <InteractionBlock type="interactive" isCompleted={masterStep >= 5}>
      <div style={{ background: COLORS.panel, borderRadius: '12px', border: `1px solid ${COLORS.border}`, padding: '40px', marginBottom: '60px' }}>
        <div style={{ display: 'flex', gap: '30px', flexWrap: 'wrap' }}>
          <div style={{ flex: 1 }}>
            <div style={{ background: '#000', padding: '24px', borderRadius: '8px', border: `1px solid ${COLORS.border}`, fontFamily: '"JetBrains Mono", monospace', marginBottom: '24px' }}>
              <span style={{ color: COLORS.text }}>distance</span> = <span style={{ color: COLORS.blue }}>input</span>(<span style={{ color: COLORS.amber }}>"Distance: "</span>)<br/>
              <span style={{ color: COLORS.text }}>time</span> = <span style={{ color: COLORS.blue }}>input</span>(<span style={{ color: COLORS.amber }}>"Time: "</span>)<br/><br/>
              <span style={{ color: COLORS.text }}>speed</span> = distance / time<br/><br/>
              <span style={{ color: COLORS.blue }}>print</span>(speed)
            </div>
            <div style={{ display: 'flex', gap: '16px' }}>
              <div style={{ flex: 1, background: COLORS.bg, padding: '16px', borderRadius: '8px', border: `1px solid ${COLORS.border}` }}>
                <div style={{ color: COLORS.subtext, fontSize: '0.8rem', fontWeight: 900 }}>INPUTS</div>
                <div style={{ marginTop: '8px', color: COLORS.text, fontFamily: '"JetBrains Mono", monospace' }}>Distance: 120<br/>Time: 3</div>
              </div>
              <div style={{ flex: 1, background: 'rgba(239,68,68,0.05)', padding: '16px', borderRadius: '8px', border: `1px solid ${COLORS.red}` }}>
                <div style={{ color: COLORS.red, fontSize: '0.8rem', fontWeight: 900 }}>RESULT</div>
                <div style={{ marginTop: '8px', color: COLORS.red, fontFamily: '"JetBrains Mono", monospace' }}>TypeError</div>
              </div>
            </div>
          </div>

          <div style={{ flex: 1, display: 'flex', flexDirection: 'column', gap: '12px' }}>
            <div style={{ color: COLORS.amber, fontWeight: 900, marginBottom: '8px' }}>YOUR INVESTIGATION</div>
            
            <button onClick={() => setMasterStep(1)} disabled={masterStep > 0} style={{ padding: '12px 16px', borderRadius: '8px', border: `1px solid ${COLORS.border}`, background: masterStep >= 1 ? 'rgba(16,185,129,0.1)' : COLORS.bg, color: masterStep >= 1 ? COLORS.green : COLORS.text, textAlign: 'left', cursor: 'pointer', display: 'flex', justifyContent: 'space-between', alignItems: 'center' }}>
              1. Inspect distance & time {masterStep >= 1 && <span style={{ fontFamily: '"JetBrains Mono", monospace', color: COLORS.purple }}>"120", "3"</span>}
            </button>
            <button onClick={() => setMasterStep(2)} disabled={masterStep < 1 || masterStep > 1} style={{ padding: '12px 16px', borderRadius: '8px', border: `1px solid ${COLORS.border}`, background: masterStep >= 2 ? 'rgba(16,185,129,0.1)' : COLORS.bg, color: masterStep >= 2 ? COLORS.green : COLORS.text, textAlign: 'left', cursor: 'pointer', display: 'flex', justifyContent: 'space-between', alignItems: 'center', opacity: masterStep >= 1 ? 1 : 0.5 }}>
              2. Inspect types {masterStep >= 2 && <span style={{ fontFamily: '"JetBrains Mono", monospace', color: COLORS.cyan }}>str, str</span>}
            </button>
            <button onClick={() => setMasterStep(3)} disabled={masterStep < 2 || masterStep > 2} style={{ padding: '12px 16px', borderRadius: '8px', border: `1px solid ${COLORS.border}`, background: masterStep >= 3 ? 'rgba(16,185,129,0.1)' : COLORS.bg, color: masterStep >= 3 ? COLORS.green : COLORS.text, textAlign: 'left', cursor: 'pointer', display: 'flex', justifyContent: 'space-between', alignItems: 'center', opacity: masterStep >= 2 ? 1 : 0.5 }}>
              3. Inspect operation {masterStep >= 3 && <span style={{ fontFamily: '"JetBrains Mono", monospace', color: COLORS.red }}>str / str</span>}
            </button>
            <button onClick={() => setMasterStep(4)} disabled={masterStep < 3 || masterStep > 3} style={{ padding: '12px 16px', borderRadius: '8px', border: `1px solid ${COLORS.border}`, background: masterStep >= 4 ? 'rgba(16,185,129,0.1)' : COLORS.bg, color: masterStep >= 4 ? COLORS.green : COLORS.text, textAlign: 'left', cursor: 'pointer', display: 'flex', justifyContent: 'space-between', alignItems: 'center', opacity: masterStep >= 3 ? 1 : 0.5 }}>
              4. Form hypothesis {masterStep >= 4 && <span style={{ color: COLORS.green }}>Missing conversion</span>}
            </button>
            <button onClick={() => setMasterStep(5)} disabled={masterStep < 4 || masterStep > 4} style={{ padding: '12px 16px', borderRadius: '8px', border: `1px solid ${COLORS.border}`, background: masterStep >= 5 ? 'rgba(16,185,129,0.1)' : COLORS.bg, color: masterStep >= 5 ? COLORS.green : COLORS.text, textAlign: 'left', cursor: 'pointer', display: 'flex', justifyContent: 'space-between', alignItems: 'center', opacity: masterStep >= 4 ? 1 : 0.5 }}>
              5. Change ONE thing {masterStep >= 5 && <span style={{ fontFamily: '"JetBrains Mono", monospace', color: COLORS.purple }}>float(input(...))</span>}
            </button>

            {masterStep >= 5 && (
              <motion.div initial={{ opacity: 0, y: 10 }} animate={{ opacity: 1, y: 0 }} style={{ marginTop: '16px', padding: '16px', background: COLORS.bg, borderRadius: '8px', border: `1px solid ${COLORS.green}`, textAlign: 'center' }}>
                <div style={{ color: COLORS.green, fontWeight: 900, marginBottom: '8px' }}>RETEST RESULT: 40.0</div>
                <div style={{ color: COLORS.text, fontSize: '0.9rem' }}>Numeric input must be converted before numeric division.</div>
              </motion.div>
            )}
          </div>
        </div>
      </div>
      </InteractionBlock>

      {/* 32. COMPLETION TEST */}
      <SectionTitle title="Can You Debug Without Guessing?" subtitle="Final mastery check." />
      <InteractionBlock type="checkpoint" isCompleted={testComplete}>
      <div style={{ background: COLORS.panel, borderRadius: '12px', border: `1px solid ${COLORS.border}`, padding: '40px', marginBottom: '60px' }}>
        <div style={{ background: '#000', padding: '24px', borderRadius: '8px', border: `1px solid ${COLORS.border}`, fontFamily: '"JetBrains Mono", monospace', marginBottom: '32px' }}>
          <span style={{ color: COLORS.text }}>age</span> = <span style={{ color: COLORS.blue }}>input</span>(<span style={{ color: COLORS.amber }}>"Age: "</span>)<br/>
          <span style={{ color: COLORS.text }}>result</span> = age + <span style={{ color: COLORS.green }}>10</span><br/><br/>
          <span style={{ color: COLORS.blue }}>print</span>(result)
        </div>
        <div style={{ color: COLORS.subtext, marginBottom: '32px', fontWeight: 600 }}>Input: 25</div>
        
        <div style={{ display: 'grid', gridTemplateColumns: '1fr 1fr', gap: '24px' }}>
          <div>
            <div style={{ color: COLORS.text, fontSize: '0.9rem', marginBottom: '8px' }}>1. What value entered the program?</div>
            <input type="text" value={testAnswers.q1} onChange={e => setTestAnswers({...testAnswers, q1: e.target.value})} style={{ width: '100%', background: COLORS.bg, border: `1px solid ${COLORS.border}`, color: COLORS.text, padding: '12px', borderRadius: '8px', outline: 'none' }} placeholder="e.g. '25'" />
          </div>
          <div>
            <div style={{ color: COLORS.text, fontSize: '0.9rem', marginBottom: '8px' }}>2. What type is age?</div>
            <input type="text" value={testAnswers.q2} onChange={e => setTestAnswers({...testAnswers, q2: e.target.value})} style={{ width: '100%', background: COLORS.bg, border: `1px solid ${COLORS.border}`, color: COLORS.text, padding: '12px', borderRadius: '8px', outline: 'none' }} placeholder="e.g. str" />
          </div>
          <div>
            <div style={{ color: COLORS.text, fontSize: '0.9rem', marginBottom: '8px' }}>3. What operation fails?</div>
            <input type="text" value={testAnswers.q3} onChange={e => setTestAnswers({...testAnswers, q3: e.target.value})} style={{ width: '100%', background: COLORS.bg, border: `1px solid ${COLORS.border}`, color: COLORS.text, padding: '12px', borderRadius: '8px', outline: 'none' }} placeholder="e.g. str + int" />
          </div>
          <div>
            <div style={{ color: COLORS.text, fontSize: '0.9rem', marginBottom: '8px' }}>4. What ONE change tests it?</div>
            <input type="text" value={testAnswers.q4} onChange={e => setTestAnswers({...testAnswers, q4: e.target.value})} style={{ width: '100%', background: COLORS.bg, border: `1px solid ${COLORS.border}`, color: COLORS.text, padding: '12px', borderRadius: '8px', outline: 'none' }} placeholder="e.g. use int(input(...))" />
          </div>
        </div>

        {testComplete && (
          <motion.div initial={{ opacity: 0, scale: 0.95 }} animate={{ opacity: 1, scale: 1 }} style={{ marginTop: '40px', background: 'rgba(16,185,129,0.1)', padding: '24px', borderRadius: '8px', border: `1px solid ${COLORS.green}`, textAlign: 'center' }}>
            <div style={{ color: COLORS.green, fontSize: '1.2rem', fontWeight: 900, display: 'flex', alignItems: 'center', justifyContent: 'center', gap: '8px' }}>
              <CheckCircle2 size={24} /> DEBUGGING HABIT COMPLETE
            </div>
            <p style={{ color: COLORS.text, marginTop: '12px' }}>Every bug is an opportunity to improve your model of the system.</p>
          </motion.div>
        )}
      </div>
      </InteractionBlock>

    </div>
  );
};
