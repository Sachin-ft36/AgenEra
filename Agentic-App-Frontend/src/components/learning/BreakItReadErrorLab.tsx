import React, { useState, useEffect } from 'react';
import { motion, AnimatePresence } from 'framer-motion';
import { Play, RotateCcw, ArrowRight, Bug, FileCode2, Terminal as TerminalIcon, Microscope, CheckCircle2, Search } from 'lucide-react';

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
  <div style={{ margin: '60px 0 30px 0', borderLeft: `4px solid ${COLORS.amber}`, paddingLeft: '16px' }}>
    <h2 style={{ fontSize: '1.8rem', fontWeight: 900, color: COLORS.text, margin: '0 0 8px 0', letterSpacing: '-0.5px' }}>{title}</h2>
    {subtitle && <p style={{ fontSize: '1.1rem', color: COLORS.subtext, margin: 0, fontWeight: 500 }}>{subtitle}</p>}
  </div>
);

export const BreakItReadErrorLab: React.FC = () => {
  // Debugging Loop
  const [activeLoopNode, setActiveLoopNode] = useState(0);

  // Experiment Tabs
  const [activeExpTab, setActiveExpTab] = useState<'type' | 'value'>('type');

  // Error states
  const [err1State, setErr1State] = useState<'idle' | 'running' | 'waiting' | 'typed' | 'error'>('idle');
  const [err1EvStep, setErr1EvStep] = useState(0); // 0: none, 1: type, 2: line, 3: value/type, 4: operation

  const [err2State, setErr2State] = useState<'idle' | 'running' | 'waiting' | 'typed' | 'error'>('idle');
  const [err2EvStep, setErr2EvStep] = useState(0);

  // Traceback visual part for Error 1
  const [err1TracePart, setErr1TracePart] = useState<'none' | 'file' | 'line' | 'expr' | 'type' | 'msg'>('none');

  // Interactive Error Inspector Lab (Bottom section)
  const [inspFlags, setInspFlags] = useState({ value: false, type: false, op: false, err: false });
  const allInsp = inspFlags.value && inspFlags.type && inspFlags.op && inspFlags.err;
  const [diagnosisStep, setDiagnosisStep] = useState(0);

  // Final Challenge
  const [finalState, setFinalState] = useState<'idle' | 'running' | 'error' | 'fixed'>('idle');

  const runErr1 = () => {
    if (err1State !== 'idle') return;
    setErr1State('running');
    setTimeout(() => {
      setErr1State('waiting');
      setTimeout(() => {
        setErr1State('typed');
        setTimeout(() => setErr1State('error'), 600);
      }, 1000);
    }, 500);
  };

  const runErr2 = () => {
    if (err2State !== 'idle') return;
    setErr2State('running');
    setTimeout(() => {
      setErr2State('waiting');
      setTimeout(() => {
        setErr2State('typed');
        setTimeout(() => setErr2State('error'), 600);
      }, 1000);
    }, 500);
  };

  const runFinal = () => {
    if (finalState !== 'idle') return;
    setFinalState('running');
    setTimeout(() => setFinalState('error'), 1500);
  };

  const resetCurrentExp = () => {
    if (activeExpTab === 'type') {
      setErr1State('idle');
      setErr1EvStep(0);
      setErr1TracePart('none');
    } else {
      setErr2State('idle');
      setErr2EvStep(0);
    }
  };

  return (
    <div style={{ maxWidth: '1000px', margin: '0 auto', fontFamily: '"Inter", sans-serif', color: COLORS.text, paddingBottom: '120px' }}>
      
      {/* 1. HERO */}
      <div style={{ textAlign: 'center', marginBottom: '40px', paddingTop: '20px' }}>
        <div style={{ color: COLORS.subtext, fontSize: '0.85rem', fontWeight: 800, letterSpacing: '2px', marginBottom: '16px' }}>SECTION 07</div>
        <h1 style={{ fontSize: '2.5rem', fontWeight: 900, letterSpacing: '-1px', margin: '0 0 16px 0', color: COLORS.text }}>Break It: Read the Error</h1>
        <p style={{ fontSize: '1.2rem', color: COLORS.subtext, fontWeight: 500, fontStyle: 'italic', maxWidth: '600px', margin: '0 auto 40px auto' }}>
          "Don't be afraid of errors. Make them happen on purpose."
        </p>

        <div style={{ background: 'rgba(245, 158, 11, 0.05)', borderRadius: '24px', border: `1px solid ${COLORS.amber}`, padding: '40px', display: 'flex', flexDirection: 'column', alignItems: 'center' }}>
          <p style={{ fontSize: '1.1rem', fontWeight: 600, color: COLORS.text, marginBottom: '30px' }}>
            An error is not just a failure.<br/>
            <strong style={{ color: COLORS.amber }}>It is evidence about what Python could not do.</strong>
          </p>

          <div style={{ display: 'flex', alignItems: 'center', gap: '16px', flexWrap: 'wrap', justifyContent: 'center' }}>
            {['CODE', 'RUN', 'ERROR', 'READ EVIDENCE', 'EXPLAIN WHAT HAPPENED'].map((node, i) => (
              <React.Fragment key={i}>
                <div style={{ 
                  background: i === 2 ? COLORS.red : i === 3 ? COLORS.amber : COLORS.panel, 
                  color: i === 2 || i === 3 ? '#000' : COLORS.text, 
                  padding: '12px 24px', borderRadius: '8px', fontWeight: 900, fontSize: '0.9rem', border: `1px solid ${i === 2 ? COLORS.red : i === 3 ? COLORS.amber : COLORS.border}`
                }}>
                  {node}
                </div>
                {i < 4 && <ArrowRight size={20} color={COLORS.subtext} />}
              </React.Fragment>
            ))}
          </div>
        </div>
      </div>

      {/* 2. DEBUGGING LOOP */}
      <SectionTitle title="Your First Debugging Loop" />
      <div style={{ background: COLORS.panel, borderRadius: '16px', border: `1px solid ${COLORS.border}`, padding: '30px', marginBottom: '60px', overflowX: 'auto' }}>
        <div style={{ display: 'flex', alignItems: 'center', minWidth: '800px', justifyContent: 'space-between' }}>
          {[
            { lbl: 'RUN', col: COLORS.blue },
            { lbl: 'ERROR', col: COLORS.red },
            { lbl: 'EVIDENCE', col: COLORS.amber },
            { lbl: 'TYPE', col: COLORS.cyan },
            { lbl: 'CHANGE', col: COLORS.purple },
            { lbl: 'RETEST', col: COLORS.green }
          ].map((n, i) => (
            <React.Fragment key={i}>
              <div 
                onMouseEnter={() => setActiveLoopNode(i)}
                style={{ 
                  background: activeLoopNode >= i ? n.col : COLORS.bg, 
                  color: activeLoopNode >= i ? '#000' : COLORS.subtext, 
                  border: `1px solid ${activeLoopNode >= i ? n.col : COLORS.border}`,
                  padding: '12px 20px', borderRadius: '8px', fontWeight: 900, fontSize: '0.85rem', cursor: 'pointer', transition: 'all 0.2s'
                }}>
                {n.lbl}
              </div>
              {i < 5 && <ArrowRight size={20} color={COLORS.subtext} />}
            </React.Fragment>
          ))}
        </div>
      </div>

      {/* 3 & 4. DELIBERATELY MAKE PYTHON COMPLAIN */}
      <SectionTitle title="Deliberately Make Python Complain" subtitle="Today we are going to create errors on purpose." />
      
      <div style={{ display: 'flex', gap: '12px', marginBottom: '24px' }}>
        <button onClick={() => { setActiveExpTab('type'); }} style={{ background: activeExpTab === 'type' ? 'rgba(239,68,68,0.1)' : COLORS.bg, color: activeExpTab === 'type' ? COLORS.red : COLORS.subtext, border: `1px solid ${activeExpTab === 'type' ? COLORS.red : COLORS.border}`, padding: '12px 24px', borderRadius: '8px', fontWeight: 800, cursor: 'pointer' }}>
          Error 1: TypeError
        </button>
        <button onClick={() => { setActiveExpTab('value'); }} style={{ background: activeExpTab === 'value' ? 'rgba(245,158,11,0.1)' : COLORS.bg, color: activeExpTab === 'value' ? COLORS.amber : COLORS.subtext, border: `1px solid ${activeExpTab === 'value' ? COLORS.amber : COLORS.border}`, padding: '12px 24px', borderRadius: '8px', fontWeight: 800, cursor: 'pointer' }}>
          Error 2: ValueError
        </button>
      </div>

      <div style={{ display: 'flex', gap: '24px', flexWrap: 'wrap', marginBottom: '40px' }}>
        {/* Editor */}
        <div style={{ flex: '1 1 350px', background: '#000', borderRadius: '12px', border: `1px solid ${COLORS.border}`, overflow: 'hidden' }}>
          <div style={{ background: COLORS.panel, padding: '12px 16px', display: 'flex', justifyContent: 'space-between', alignItems: 'center', borderBottom: `1px solid ${COLORS.border}` }}>
            <div style={{ fontSize: '0.85rem', color: COLORS.subtext, fontFamily: '"JetBrains Mono", monospace', display: 'flex', alignItems: 'center', gap: '8px' }}><FileCode2 size={16} /> main.py</div>
            <div style={{ display: 'flex', gap: '8px' }}>
              <button onClick={resetCurrentExp} style={{ background: 'transparent', border: 'none', color: COLORS.subtext, cursor: 'pointer' }}><RotateCcw size={16} /></button>
              <button 
                onClick={activeExpTab === 'type' ? runErr1 : runErr2} 
                disabled={(activeExpTab === 'type' ? err1State : err2State) !== 'idle'} 
                style={{ background: COLORS.blue, color: '#000', border: 'none', padding: '6px 12px', borderRadius: '4px', fontSize: '0.8rem', fontWeight: 800, display: 'flex', alignItems: 'center', gap: '6px', cursor: 'pointer', opacity: (activeExpTab === 'type' ? err1State : err2State) === 'idle' ? 1 : 0.5 }}>
                <Play size={14} /> Run Code
              </button>
            </div>
          </div>
          <div style={{ padding: '24px', fontFamily: '"JetBrains Mono", monospace', fontSize: '1rem', lineHeight: 1.6 }}>
            {activeExpTab === 'type' ? (
              <>
                <div><span style={{ color: COLORS.text }}>age</span> <span style={{ color: COLORS.purple }}>=</span> <span style={{ color: COLORS.blue }}>input</span>(<span style={{ color: COLORS.amber }}>"Age: "</span>)</div>
                <div><span style={{ color: COLORS.blue }}>print</span>(age <span style={{ color: COLORS.purple }}>+</span> <span style={{ color: COLORS.green }}>5</span>)</div>
              </>
            ) : (
              <>
                <div><span style={{ color: COLORS.text }}>age</span> <span style={{ color: COLORS.purple }}>=</span> <span style={{ color: COLORS.blue }}>int</span>(<span style={{ color: COLORS.blue }}>input</span>(<span style={{ color: COLORS.amber }}>"Age: "</span>))</div>
                <div><span style={{ color: COLORS.blue }}>print</span>(age <span style={{ color: COLORS.purple }}>+</span> <span style={{ color: COLORS.green }}>5</span>)</div>
              </>
            )}
          </div>

          <div style={{ background: COLORS.panel, padding: '12px 16px', borderTop: `1px solid ${COLORS.border}`, fontSize: '0.85rem', color: COLORS.subtext, fontFamily: '"JetBrains Mono", monospace', display: 'flex', alignItems: 'center', gap: '8px' }}>
            <TerminalIcon size={14} /> TERMINAL
          </div>
          <div style={{ padding: '24px', fontFamily: '"JetBrains Mono", monospace', fontSize: '0.95rem', color: COLORS.text, background: '#000', minHeight: '150px' }}>
            {(activeExpTab === 'type' ? err1State : err2State) === 'idle' && <span style={{ color: COLORS.subtext }}>[Click 'Run Code' to execute]</span>}
            
            {(activeExpTab === 'type' ? err1State : err2State) !== 'idle' && (
              <div>
                Age: {(activeExpTab === 'type' ? err1State : err2State) === 'waiting' && <span className="animate-pulse">|</span>}
                {(activeExpTab === 'type' ? err1State : err2State) === 'typed' || (activeExpTab === 'type' ? err1State : err2State) === 'error' ? 
                  <span>{activeExpTab === 'type' ? '22' : 'twenty two'}</span> : null}
              </div>
            )}
            
            {activeExpTab === 'type' && err1State === 'error' && (
              <motion.div initial={{ opacity: 0 }} animate={{ opacity: 1 }} style={{ color: COLORS.red, marginTop: '16px', whiteSpace: 'pre-wrap' }}>
{`Traceback (most recent call last):
  File "main.py", line 2, in <module>
    print(age + 5)
TypeError: can only concatenate str (not "int") to str`}
              </motion.div>
            )}

            {activeExpTab === 'value' && err2State === 'error' && (
              <motion.div initial={{ opacity: 0 }} animate={{ opacity: 1 }} style={{ color: COLORS.red, marginTop: '16px', whiteSpace: 'pre-wrap' }}>
{`Traceback (most recent call last):
  File "main.py", line 1, in <module>
    age = int(input("Age: "))
ValueError: invalid literal for int() with base 10: 'twenty two'`}
              </motion.div>
            )}
          </div>
        </div>

        {/* Evidence Panel with Progressive Reveal */}
        <div style={{ flex: '1 1 350px', background: COLORS.panel, borderRadius: '12px', border: `1px solid ${COLORS.border}`, display: 'flex', flexDirection: 'column' }}>
          <div style={{ padding: '16px 20px', borderBottom: `1px solid ${COLORS.border}`, display: 'flex', alignItems: 'center', gap: '8px', color: COLORS.amber, fontWeight: 800 }}>
            <Microscope size={18} /> DEBUGGING EVIDENCE
          </div>
          <div style={{ padding: '24px', flex: 1, display: 'flex', flexDirection: 'column', gap: '16px' }}>
            {(activeExpTab === 'type' ? err1State : err2State) !== 'error' ? (
              <div style={{ color: COLORS.subtext, display: 'flex', flexDirection: 'column', alignItems: 'center', justifyContent: 'center', height: '100%', gap: '16px', textAlign: 'center' }}>
                <Bug size={48} style={{ opacity: 0.2 }} />
                <div>
                  <div style={{ marginBottom: '8px' }}>Run the code to generate the error.</div>
                  <div style={{ fontStyle: 'italic' }}>Do not guess, read the evidence.</div>
                </div>
              </div>
            ) : (
              <AnimatePresence>
                <motion.div initial={{ opacity: 0 }} animate={{ opacity: 1 }} style={{ display: 'flex', flexDirection: 'column', gap: '16px' }}>
                  
                  {/* Step 1: Error Type */}
                  {(activeExpTab === 'type' ? err1EvStep : err2EvStep) >= 1 && (
                    <motion.div initial={{ opacity: 0, x: -20 }} animate={{ opacity: 1, x: 0 }} style={{ background: 'rgba(239,68,68,0.1)', border: `1px solid ${COLORS.red}`, padding: '16px', borderRadius: '8px' }}>
                      <div style={{ color: COLORS.red, fontSize: '0.8rem', fontWeight: 800, marginBottom: '8px' }}>1. ERROR TYPE</div>
                      <div style={{ fontFamily: '"JetBrains Mono", monospace', fontSize: '1.2rem', color: COLORS.red, fontWeight: 900 }}>{activeExpTab === 'type' ? 'TypeError' : 'ValueError'}</div>
                      <div style={{ fontSize: '0.9rem', color: COLORS.text, marginTop: '8px' }}>
                        {activeExpTab === 'type' ? 'Python received values of incompatible types for this operation.' : 'The text cannot be interpreted as an integer.'}
                      </div>
                    </motion.div>
                  )}

                  {/* Step 2: Failing Line */}
                  {(activeExpTab === 'type' ? err1EvStep : err2EvStep) >= 2 && (
                    <motion.div initial={{ opacity: 0, x: -20 }} animate={{ opacity: 1, x: 0 }} style={{ background: COLORS.bg, border: `1px solid ${COLORS.border}`, padding: '16px', borderRadius: '8px' }}>
                      <div style={{ color: COLORS.subtext, fontSize: '0.8rem', fontWeight: 800, marginBottom: '8px' }}>2. FAILING LINE</div>
                      <div style={{ fontFamily: '"JetBrains Mono", monospace', color: COLORS.text }}>
                        {activeExpTab === 'type' ? 'print(age + 5)' : 'age = int(input("Age: "))'}
                      </div>
                    </motion.div>
                  )}

                  {/* Step 3: Value */}
                  {(activeExpTab === 'type' ? err1EvStep : err2EvStep) >= 3 && (
                    <motion.div initial={{ opacity: 0, x: -20 }} animate={{ opacity: 1, x: 0 }} style={{ background: COLORS.bg, border: `1px solid ${COLORS.border}`, padding: '16px', borderRadius: '8px' }}>
                      <div style={{ color: COLORS.subtext, fontSize: '0.8rem', fontWeight: 800, marginBottom: '8px' }}>3. VALUE</div>
                      <div style={{ fontFamily: '"JetBrains Mono", monospace', color: COLORS.purple }}>
                        {activeExpTab === 'type' ? 'age = "22"' : 'input = "twenty two"'}
                      </div>
                    </motion.div>
                  )}

                  {/* Step 4: Types & Operation */}
                  {(activeExpTab === 'type' ? err1EvStep : err2EvStep) >= 4 && (
                    <motion.div initial={{ opacity: 0, x: -20 }} animate={{ opacity: 1, x: 0 }} style={{ display: 'flex', gap: '12px' }}>
                      <div style={{ flex: 1, background: COLORS.bg, border: `1px solid ${COLORS.border}`, padding: '16px', borderRadius: '8px' }}>
                        <div style={{ color: COLORS.subtext, fontSize: '0.8rem', fontWeight: 800, marginBottom: '8px' }}>4. TYPES</div>
                        <div style={{ fontFamily: '"JetBrains Mono", monospace', color: COLORS.text, fontSize: '0.9rem' }}>
                          {activeExpTab === 'type' ? <>age → <span style={{ color: COLORS.purple }}>str</span><br/>5 &nbsp;&nbsp;→ <span style={{ color: COLORS.green }}>int</span></> : <>val → <span style={{ color: COLORS.purple }}>str</span><br/>req → <span style={{ color: COLORS.cyan }}>int</span></>}
                        </div>
                      </div>
                      <div style={{ flex: 1, background: COLORS.bg, border: `1px solid ${COLORS.border}`, padding: '16px', borderRadius: '8px' }}>
                        <div style={{ color: COLORS.subtext, fontSize: '0.8rem', fontWeight: 800, marginBottom: '8px' }}>OPERATION</div>
                        <div style={{ fontFamily: '"JetBrains Mono", monospace', color: COLORS.amber, fontSize: '0.9rem' }}>
                          {activeExpTab === 'type' ? 'str + int' : 'int(str)'}
                        </div>
                      </div>
                    </motion.div>
                  )}

                  {/* Progressive Button */}
                  {(activeExpTab === 'type' ? err1EvStep : err2EvStep) < 4 ? (
                    <button 
                      onClick={() => activeExpTab === 'type' ? setErr1EvStep(s => s + 1) : setErr2EvStep(s => s + 1)}
                      style={{ background: COLORS.amber, color: '#000', border: 'none', padding: '12px', borderRadius: '8px', fontWeight: 900, cursor: 'pointer', marginTop: 'auto', display: 'flex', alignItems: 'center', justifyContent: 'center', gap: '8px' }}>
                      <Search size={16} /> READ {['ERROR TYPE', 'FAILING LINE', 'VALUE', 'TYPES & OPERATION'][(activeExpTab === 'type' ? err1EvStep : err2EvStep)]}
                    </button>
                  ) : (
                    <div style={{ marginTop: 'auto', padding: '12px', background: 'rgba(16,185,129,0.1)', border: `1px solid ${COLORS.green}`, color: COLORS.green, borderRadius: '8px', fontWeight: 900, display: 'flex', alignItems: 'center', justifyContent: 'center', gap: '8px' }}>
                      <CheckCircle2 size={16} /> INVESTIGATION COMPLETE
                    </div>
                  )}

                </motion.div>
              </AnimatePresence>
            )}
          </div>
        </div>
      </div>

      {/* 8. TRACEBACK ANATOMY VISUAL (Only for TypeError) */}
      {activeExpTab === 'type' && err1State === 'error' && err1EvStep >= 4 && (
        <motion.div initial={{ opacity: 0 }} animate={{ opacity: 1 }} style={{ marginBottom: '60px' }}>
          <SectionTitle title="How to Read a Python Error" subtitle="Break the traceback into pieces." />
          
          <div style={{ display: 'flex', gap: '24px', flexWrap: 'wrap' }}>
            <div style={{ flex: 1, background: '#000', padding: '30px', borderRadius: '12px', border: `1px solid ${COLORS.border}`, fontFamily: '"JetBrains Mono", monospace', fontSize: '1rem', lineHeight: 1.8 }}>
              <span 
                onMouseEnter={() => setErr1TracePart('file')} onMouseLeave={() => setErr1TracePart('none')}
                style={{ background: err1TracePart === 'file' ? 'rgba(59,130,246,0.2)' : 'transparent', borderBottom: err1TracePart === 'file' ? `2px solid ${COLORS.blue}` : '2px solid transparent', color: COLORS.subtext, cursor: 'pointer', transition: 'all 0.2s' }}>
                Traceback (most recent call last):<br/>
                &nbsp;&nbsp;File "main.py",
              </span>
              <span 
                onMouseEnter={() => setErr1TracePart('line')} onMouseLeave={() => setErr1TracePart('none')}
                style={{ background: err1TracePart === 'line' ? 'rgba(245,158,11,0.2)' : 'transparent', borderBottom: err1TracePart === 'line' ? `2px solid ${COLORS.amber}` : '2px solid transparent', color: COLORS.amber, cursor: 'pointer', transition: 'all 0.2s' }}>
                {" "}line 2
              </span>
              <span style={{ color: COLORS.subtext }}>, in &lt;module&gt;<br/></span>
              <span 
                onMouseEnter={() => setErr1TracePart('expr')} onMouseLeave={() => setErr1TracePart('none')}
                style={{ background: err1TracePart === 'expr' ? 'rgba(168,85,247,0.2)' : 'transparent', borderBottom: err1TracePart === 'expr' ? `2px solid ${COLORS.purple}` : '2px solid transparent', color: COLORS.text, cursor: 'pointer', transition: 'all 0.2s' }}>
                &nbsp;&nbsp;&nbsp;&nbsp;print(age + 5)<br/>
              </span>
              <span 
                onMouseEnter={() => setErr1TracePart('type')} onMouseLeave={() => setErr1TracePart('none')}
                style={{ background: err1TracePart === 'type' ? 'rgba(239,68,68,0.2)' : 'transparent', borderBottom: err1TracePart === 'type' ? `2px solid ${COLORS.red}` : '2px solid transparent', color: COLORS.red, fontWeight: 900, cursor: 'pointer', transition: 'all 0.2s' }}>
                TypeError:
              </span>
              <span 
                onMouseEnter={() => setErr1TracePart('msg')} onMouseLeave={() => setErr1TracePart('none')}
                style={{ background: err1TracePart === 'msg' ? 'rgba(16,185,129,0.2)' : 'transparent', borderBottom: err1TracePart === 'msg' ? `2px solid ${COLORS.green}` : '2px solid transparent', color: COLORS.text, cursor: 'pointer', transition: 'all 0.2s' }}>
                {" "}can only concatenate str (not "int") to str
              </span>
            </div>

            <div style={{ flex: 1, background: COLORS.panel, padding: '30px', borderRadius: '12px', border: `1px solid ${COLORS.border}`, display: 'flex', alignItems: 'center' }}>
              {err1TracePart === 'none' ? (
                <div style={{ color: COLORS.subtext, fontStyle: 'italic', textAlign: 'center', width: '100%' }}>Hover over the traceback on the left to inspect parts.</div>
              ) : (
                <div>
                  <div style={{ color: err1TracePart === 'file' ? COLORS.blue : err1TracePart === 'line' ? COLORS.amber : err1TracePart === 'expr' ? COLORS.purple : err1TracePart === 'type' ? COLORS.red : COLORS.green, fontSize: '0.8rem', fontWeight: 900, letterSpacing: '1px', textTransform: 'uppercase', marginBottom: '8px' }}>
                    {err1TracePart === 'file' ? 'FILE' : err1TracePart === 'line' ? 'LINE' : err1TracePart === 'expr' ? 'EXPRESSION' : err1TracePart === 'type' ? 'ERROR TYPE' : 'ERROR MESSAGE'}
                  </div>
                  <div style={{ fontSize: '1.2rem', color: COLORS.text, fontWeight: 500, lineHeight: 1.6 }}>
                    {err1TracePart === 'file' && "Which file was running?"}
                    {err1TracePart === 'line' && "Where did Python report the problem?"}
                    {err1TracePart === 'expr' && "What code was Python evaluating when it failed?"}
                    {err1TracePart === 'type' && "What category of failure occurred?"}
                    {err1TracePart === 'msg' && "Python tried to use + between a string and an integer."}
                  </div>
                </div>
              )}
            </div>
          </div>
        </motion.div>
      )}

      {/* 9. DO NOT FIX IT YET */}
      <SectionTitle title="STOP — DON'T CHANGE THE CODE YET" />
      <div style={{ background: COLORS.panel, padding: '40px', borderRadius: '16px', border: `1px solid ${COLORS.border}`, marginBottom: '60px' }}>
        <p style={{ fontSize: '1.2rem', color: COLORS.text, marginBottom: '32px', textAlign: 'center' }}>You found an error. That does <strong>NOT</strong> mean you should immediately edit the code.</p>
        
        <div style={{ display: 'flex', gap: '40px', flexWrap: 'wrap' }}>
          <div style={{ flex: 1, background: 'rgba(239,68,68,0.05)', border: `1px solid rgba(239,68,68,0.3)`, padding: '30px', borderRadius: '12px', opacity: 0.7 }}>
            <div style={{ color: COLORS.red, fontSize: '0.85rem', fontWeight: 900, letterSpacing: '1px', marginBottom: '24px', textAlign: 'center' }}>BAD LOOP</div>
            <div style={{ display: 'flex', flexDirection: 'column', alignItems: 'center', gap: '8px', color: COLORS.text, fontWeight: 600 }}>
              <div>ERROR</div>
              <ArrowRight size={16} style={{ transform: 'rotate(90deg)' }} color={COLORS.subtext} />
              <div>GUESS</div>
              <ArrowRight size={16} style={{ transform: 'rotate(90deg)' }} color={COLORS.subtext} />
              <div>CHANGE RANDOMLY</div>
              <ArrowRight size={16} style={{ transform: 'rotate(90deg)' }} color={COLORS.subtext} />
              <div>RUN</div>
              <ArrowRight size={16} style={{ transform: 'rotate(90deg)' }} color={COLORS.subtext} />
              <div style={{ color: COLORS.red }}>ANOTHER ERROR</div>
            </div>
          </div>

          <div style={{ flex: 1.5, background: 'rgba(16,185,129,0.05)', border: `1px solid ${COLORS.green}`, padding: '30px', borderRadius: '12px', boxShadow: `0 0 20px rgba(16,185,129,0.1)` }}>
            <div style={{ color: COLORS.green, fontSize: '0.85rem', fontWeight: 900, letterSpacing: '1px', marginBottom: '24px', textAlign: 'center' }}>ENGINEERING LOOP</div>
            <div style={{ display: 'flex', flexDirection: 'column', alignItems: 'center', gap: '8px', color: COLORS.text, fontWeight: 800 }}>
              <div style={{ background: COLORS.bg, padding: '4px 16px', borderRadius: '4px' }}>ERROR</div>
              <ArrowRight size={16} style={{ transform: 'rotate(90deg)' }} color={COLORS.green} />
              <div style={{ background: COLORS.bg, padding: '4px 16px', borderRadius: '4px' }}>READ</div>
              <ArrowRight size={16} style={{ transform: 'rotate(90deg)' }} color={COLORS.green} />
              <div style={{ background: COLORS.bg, padding: '4px 16px', borderRadius: '4px' }}>INSPECT</div>
              <ArrowRight size={16} style={{ transform: 'rotate(90deg)' }} color={COLORS.green} />
              <div style={{ background: COLORS.bg, padding: '4px 16px', borderRadius: '4px' }}>HYPOTHESIS</div>
              <ArrowRight size={16} style={{ transform: 'rotate(90deg)' }} color={COLORS.green} />
              <div style={{ background: COLORS.bg, padding: '4px 16px', borderRadius: '4px', border: `1px solid ${COLORS.purple}` }}>ONE CHANGE</div>
              <ArrowRight size={16} style={{ transform: 'rotate(90deg)' }} color={COLORS.green} />
              <div style={{ background: COLORS.green, color: '#000', padding: '4px 16px', borderRadius: '4px' }}>RETEST</div>
            </div>
          </div>
        </div>
      </div>

      {/* 13. COMPARE THE TWO ERRORS */}
      <SectionTitle title="Two Errors. Two Different Causes." />
      <div style={{ display: 'flex', gap: '24px', flexWrap: 'wrap', marginBottom: '60px' }}>
        <div style={{ flex: 1, background: COLORS.panel, padding: '30px', borderRadius: '12px', border: `1px solid ${COLORS.border}` }}>
          <div style={{ fontFamily: '"JetBrains Mono", monospace', fontSize: '1.2rem', color: COLORS.red, fontWeight: 900, marginBottom: '24px' }}>TypeError</div>
          <div style={{ display: 'flex', flexDirection: 'column', gap: '12px', fontSize: '0.95rem' }}>
            <div><span style={{ color: COLORS.subtext }}>Input:</span> <code style={{ color: COLORS.purple }}>"22"</code></div>
            <div><span style={{ color: COLORS.subtext }}>Operation:</span> <code style={{ color: COLORS.text }}>"22" + 5</code></div>
            <div><span style={{ color: COLORS.subtext }}>Problem:</span> Incompatible types for operation.</div>
          </div>
        </div>
        <div style={{ flex: 1, background: COLORS.panel, padding: '30px', borderRadius: '12px', border: `1px solid ${COLORS.border}` }}>
          <div style={{ fontFamily: '"JetBrains Mono", monospace', fontSize: '1.2rem', color: COLORS.amber, fontWeight: 900, marginBottom: '24px' }}>ValueError</div>
          <div style={{ display: 'flex', flexDirection: 'column', gap: '12px', fontSize: '0.95rem' }}>
            <div><span style={{ color: COLORS.subtext }}>Input:</span> <code style={{ color: COLORS.purple }}>"twenty two"</code></div>
            <div><span style={{ color: COLORS.subtext }}>Operation:</span> <code style={{ color: COLORS.text }}>int("twenty two")</code></div>
            <div><span style={{ color: COLORS.subtext }}>Problem:</span> Value cannot be interpreted as requested integer.</div>
          </div>
        </div>
      </div>

      {/* 16 & 17. INTERACTIVE ERROR INSPECTOR & DIAGNOSIS BUILDER */}
      <SectionTitle title="Build the Diagnosis" subtitle="Inspect the evidence to unlock the diagnosis." />
      <div style={{ background: '#000', padding: '40px', borderRadius: '16px', border: `1px solid ${COLORS.border}`, marginBottom: '60px' }}>
        
        <div style={{ display: 'flex', gap: '12px', marginBottom: '32px', flexWrap: 'wrap' }}>
          <button onClick={() => setInspFlags(p => ({...p, value: true}))} style={{ flex: 1, padding: '16px', background: inspFlags.value ? COLORS.panel : COLORS.bg, border: `1px solid ${inspFlags.value ? COLORS.purple : COLORS.border}`, color: COLORS.text, borderRadius: '8px', cursor: 'pointer', fontWeight: 600 }}>1. Inspect Value</button>
          <button onClick={() => setInspFlags(p => ({...p, type: true}))} style={{ flex: 1, padding: '16px', background: inspFlags.type ? COLORS.panel : COLORS.bg, border: `1px solid ${inspFlags.type ? COLORS.cyan : COLORS.border}`, color: COLORS.text, borderRadius: '8px', cursor: 'pointer', fontWeight: 600 }}>2. Inspect Type</button>
          <button onClick={() => setInspFlags(p => ({...p, op: true}))} style={{ flex: 1, padding: '16px', background: inspFlags.op ? COLORS.panel : COLORS.bg, border: `1px solid ${inspFlags.op ? COLORS.amber : COLORS.border}`, color: COLORS.text, borderRadius: '8px', cursor: 'pointer', fontWeight: 600 }}>3. Inspect Operation</button>
          <button onClick={() => setInspFlags(p => ({...p, err: true}))} style={{ flex: 1, padding: '16px', background: inspFlags.err ? COLORS.panel : COLORS.bg, border: `1px solid ${inspFlags.err ? COLORS.red : COLORS.border}`, color: COLORS.text, borderRadius: '8px', cursor: 'pointer', fontWeight: 600 }}>4. Inspect Error</button>
        </div>

        <div style={{ display: 'flex', gap: '24px', minHeight: '100px', marginBottom: '40px' }}>
          {inspFlags.value && <motion.div initial={{ opacity: 0, scale: 0.9 }} animate={{ opacity: 1, scale: 1 }} style={{ flex: 1, background: 'rgba(168,85,247,0.1)', border: `1px solid ${COLORS.purple}`, padding: '20px', borderRadius: '8px', fontFamily: '"JetBrains Mono", monospace', textAlign: 'center', color: COLORS.purple }}>age = "22"</motion.div>}
          {inspFlags.type && <motion.div initial={{ opacity: 0, scale: 0.9 }} animate={{ opacity: 1, scale: 1 }} style={{ flex: 1, background: 'rgba(6,182,212,0.1)', border: `1px solid ${COLORS.cyan}`, padding: '20px', borderRadius: '8px', fontFamily: '"JetBrains Mono", monospace', textAlign: 'center', color: COLORS.cyan }}>type(age) → str</motion.div>}
          {inspFlags.op && <motion.div initial={{ opacity: 0, scale: 0.9 }} animate={{ opacity: 1, scale: 1 }} style={{ flex: 1, background: 'rgba(245,158,11,0.1)', border: `1px solid ${COLORS.amber}`, padding: '20px', borderRadius: '8px', fontFamily: '"JetBrains Mono", monospace', textAlign: 'center', color: COLORS.amber }}>"22" + 5</motion.div>}
          {inspFlags.err && <motion.div initial={{ opacity: 0, scale: 0.9 }} animate={{ opacity: 1, scale: 1 }} style={{ flex: 1, background: 'rgba(239,68,68,0.1)', border: `1px solid ${COLORS.red}`, padding: '20px', borderRadius: '8px', fontFamily: '"JetBrains Mono", monospace', textAlign: 'center', color: COLORS.red, fontWeight: 900 }}>TypeError</motion.div>}
        </div>

        <div style={{ textAlign: 'center' }}>
          <button 
            disabled={!allInsp}
            onClick={() => setDiagnosisStep(1)}
            style={{ background: allInsp ? COLORS.green : COLORS.bg, color: allInsp ? '#000' : COLORS.subtext, border: `1px solid ${allInsp ? COLORS.green : COLORS.border}`, padding: '16px 40px', borderRadius: '8px', fontWeight: 900, fontSize: '1.1rem', cursor: allInsp ? 'pointer' : 'default', transition: 'all 0.3s' }}>
            DIAGNOSE CAUSE
          </button>
        </div>

        {diagnosisStep === 1 && (
          <motion.div initial={{ opacity: 0, height: 0 }} animate={{ opacity: 1, height: 'auto' }} style={{ marginTop: '40px', padding: '30px', background: COLORS.panel, borderRadius: '12px', border: `1px solid ${COLORS.green}` }}>
            <div style={{ display: 'flex', flexDirection: 'column', gap: '16px', alignItems: 'center', fontWeight: 600, fontSize: '1.1rem' }}>
              <div>age contains <code style={{ color: COLORS.purple, background: '#000', padding: '4px 8px', borderRadius: '4px' }}>"22"</code></div>
              <ArrowRight size={20} style={{ transform: 'rotate(90deg)' }} color={COLORS.subtext} />
              <div>age is <code style={{ color: COLORS.cyan, background: '#000', padding: '4px 8px', borderRadius: '4px' }}>str</code> and 5 is <code style={{ color: COLORS.green, background: '#000', padding: '4px 8px', borderRadius: '4px' }}>int</code></div>
              <ArrowRight size={20} style={{ transform: 'rotate(90deg)' }} color={COLORS.subtext} />
              <div><code style={{ color: COLORS.amber, background: '#000', padding: '4px 8px', borderRadius: '4px' }}>+</code> is being used</div>
              <ArrowRight size={20} style={{ transform: 'rotate(90deg)' }} color={COLORS.subtext} />
              <div>Python cannot perform <code style={{ color: COLORS.text, background: '#000', padding: '4px 8px', borderRadius: '4px' }}>str + int</code></div>
              <ArrowRight size={20} style={{ transform: 'rotate(90deg)' }} color={COLORS.subtext} />
              <div style={{ color: COLORS.red, fontWeight: 900, fontSize: '1.5rem', fontFamily: '"JetBrains Mono", monospace' }}>TypeError</div>
              
              <div style={{ marginTop: '24px', display: 'flex', alignItems: 'center', gap: '8px', color: COLORS.green, fontWeight: 900 }}>
                <CheckCircle2 size={24} /> DIAGNOSIS COMPLETE
              </div>
            </div>
          </motion.div>
        )}
      </div>

      {/* 25. FINAL DEBUGGING CHALLENGE */}
      <SectionTitle title="Final Challenge" subtitle="Run, read evidence, diagnose, and fix." />
      <div style={{ background: COLORS.panel, padding: '40px', borderRadius: '16px', border: `1px solid ${COLORS.border}` }}>
        <div style={{ display: 'flex', gap: '24px', flexWrap: 'wrap', marginBottom: '32px' }}>
          <div style={{ flex: 1, background: '#000', padding: '20px', borderRadius: '8px', border: `1px solid ${COLORS.border}`, fontFamily: '"JetBrains Mono", monospace' }}>
            <div><span style={{ color: COLORS.text }}>distance</span> = <span style={{ color: COLORS.blue }}>input</span>(<span style={{ color: COLORS.amber }}>"Distance: "</span>)</div>
            <div><span style={{ color: COLORS.text }}>time</span> = <span style={{ color: COLORS.blue }}>input</span>(<span style={{ color: COLORS.amber }}>"Time: "</span>)</div>
            <br/>
            <div><span style={{ color: COLORS.text }}>speed</span> = distance / time</div>
            <br/>
            <div><span style={{ color: COLORS.blue }}>print</span>(speed)</div>
          </div>
          <div style={{ flex: 1, background: COLORS.bg, padding: '20px', borderRadius: '8px', border: `1px solid ${COLORS.border}`, fontFamily: '"JetBrains Mono", monospace' }}>
            <div style={{ color: COLORS.subtext, marginBottom: '16px' }}>User enters:</div>
            <div>Distance: 120</div>
            <div>Time: 3</div>
          </div>
        </div>

        <div style={{ display: 'flex', justifyContent: 'center', marginBottom: '40px' }}>
          <button onClick={runFinal} disabled={finalState !== 'idle'} style={{ background: COLORS.text, color: '#000', padding: '12px 32px', borderRadius: '8px', fontSize: '1.1rem', fontWeight: 900, border: 'none', cursor: 'pointer', display: 'flex', alignItems: 'center', gap: '8px' }}>
            <Play size={20} /> RUN
          </button>
        </div>

        {finalState === 'error' && (
          <motion.div initial={{ opacity: 0, y: 20 }} animate={{ opacity: 1, y: 0 }} style={{ textAlign: 'center' }}>
            <div style={{ color: COLORS.red, fontFamily: '"JetBrains Mono", monospace', fontWeight: 900, fontSize: '1.2rem', marginBottom: '24px' }}>
              TypeError: unsupported operand type(s) for /: 'str' and 'str'
            </div>
            
            <p style={{ color: COLORS.subtext, marginBottom: '24px' }}>What evidence proves why it failed?</p>
            
            <div style={{ display: 'flex', justifyContent: 'center', gap: '24px', alignItems: 'center', fontFamily: '"JetBrains Mono", monospace', fontSize: '1.5rem', marginBottom: '32px', background: '#000', padding: '24px', borderRadius: '12px', border: `1px solid ${COLORS.border}` }}>
              <div style={{ display: 'flex', flexDirection: 'column', alignItems: 'center' }}>
                <span style={{ color: COLORS.purple }}>"120"</span>
                <span style={{ fontSize: '0.8rem', color: COLORS.purple }}>str</span>
              </div>
              <span>/</span>
              <div style={{ display: 'flex', flexDirection: 'column', alignItems: 'center' }}>
                <span style={{ color: COLORS.purple }}>"3"</span>
                <span style={{ fontSize: '0.8rem', color: COLORS.purple }}>str</span>
              </div>
            </div>

            <button onClick={() => setFinalState('fixed')} style={{ background: COLORS.green, color: '#000', padding: '12px 32px', borderRadius: '8px', fontSize: '1.1rem', fontWeight: 900, border: 'none', cursor: 'pointer' }}>
              SHOW FIX
            </button>
          </motion.div>
        )}

        {finalState === 'fixed' && (
          <motion.div initial={{ opacity: 0 }} animate={{ opacity: 1 }} style={{ marginTop: '40px', borderTop: `1px solid ${COLORS.border}`, paddingTop: '40px' }}>
            <div style={{ display: 'flex', gap: '24px' }}>
              <div style={{ flex: 1, background: 'rgba(239,68,68,0.05)', padding: '24px', borderRadius: '12px', border: `1px solid rgba(239,68,68,0.2)`, textAlign: 'center' }}>
                <div style={{ color: COLORS.red, fontSize: '0.8rem', fontWeight: 900, marginBottom: '16px' }}>BEFORE</div>
                <div style={{ fontFamily: '"JetBrains Mono", monospace', color: COLORS.purple, fontSize: '1.2rem' }}>str / str</div>
                <ArrowRight size={24} color={COLORS.red} style={{ transform: 'rotate(90deg)', margin: '16px 0' }} />
                <div style={{ fontFamily: '"JetBrains Mono", monospace', color: COLORS.red, fontWeight: 900 }}>TypeError</div>
              </div>
              <div style={{ flex: 1, background: 'rgba(16,185,129,0.05)', padding: '24px', borderRadius: '12px', border: `1px solid rgba(16,185,129,0.2)`, textAlign: 'center' }}>
                <div style={{ color: COLORS.green, fontSize: '0.8rem', fontWeight: 900, marginBottom: '16px' }}>AFTER FIX (using float)</div>
                <div style={{ fontFamily: '"JetBrains Mono", monospace', color: COLORS.green, fontSize: '1.2rem' }}>float / float</div>
                <ArrowRight size={24} color={COLORS.green} style={{ transform: 'rotate(90deg)', margin: '16px 0' }} />
                <div style={{ fontFamily: '"JetBrains Mono", monospace', color: COLORS.text, fontWeight: 900, fontSize: '1.5rem' }}>40.0</div>
              </div>
            </div>
          </motion.div>
        )}
      </div>

    </div>
  );
};
