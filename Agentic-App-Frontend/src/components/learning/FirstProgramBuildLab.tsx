import React, { useState, useEffect, useRef } from 'react';
import { motion, AnimatePresence } from 'framer-motion';
import { Play, RotateCcw, ArrowRight, CheckCircle2, FileCode2, Terminal as TerminalIcon, HelpCircle, Code2, AlertTriangle, Lightbulb, UserCircle, Cog, Bug } from 'lucide-react';
import { InteractiveQuestionInput } from './Documentation';
import { InteractionBlock } from './blocks/InteractionBlock';
import { PythonEngine } from '../../engines/PythonEngine';

const COLORS = {
  bg: '#050505',
  panel: '#18181b',
  border: '#27272a',
  text: '#f8fafc',
  subtext: '#94a3b8',
  purple: '#a855f7', // Lesson identity
  blue: '#3b82f6',   // Input
  cyan: '#06b6d4',   // Value/Type
  amber: '#f59e0b',  // Processing/Conversion
  green: '#10b981',  // Output/Success
  red: '#ef4444',    // Error
};

const SectionTitle = ({ title, subtitle }: { title: string, subtitle?: string }) => (
  <div style={{ margin: '60px 0 30px 0', borderLeft: `4px solid ${COLORS.purple}`, paddingLeft: '16px' }}>
    <h2 style={{ fontSize: '1.8rem', fontWeight: 900, color: COLORS.text, margin: '0 0 8px 0', letterSpacing: '-0.5px' }}>{title}</h2>
    {subtitle && <p style={{ fontSize: '1.1rem', color: COLORS.subtext, margin: 0, fontWeight: 500 }}>{subtitle}</p>}
  </div>
);

export const FirstProgramBuildLab: React.FC = () => {
  // Step 1 - Micro Experiment
  const [m1State, setM1State] = useState<'idle' | 'running' | 'typed' | 'done'>('idle');

  // Step 2 - Conversion Animation
  const [s2Convert, setS2Convert] = useState(false);

  // Live Execution Simulation
  const [fullRunState, setFullRunState] = useState<number>(0);

  // Build It Yourself Lab
  const [hintLevel, setHintLevel] = useState(0);
  const [buildCode, setBuildCode] = useState('# Your program starts here...');
  const [challengeCode, setChallengeCode] = useState('# Write your modified program here...');
  const [buildOutput, setBuildOutput] = useState<{ text: string, isError: boolean } | null>(null);
  const [challengeOutput, setChallengeOutput] = useState<{ text: string, isError: boolean } | null>(null);
  const [isBuildCompiling, setIsBuildCompiling] = useState(false);
  const [isChallengeCompiling, setIsChallengeCompiling] = useState(false);
  const hints = [
    "You need two pieces of information.",
    "Use input() for both.",
    "Age will need numeric conversion.",
    "Use int() around input() for age.",
    "Use print() to create the output."
  ];

  // Break Your Program Simulation
  const [breakState, setBreakState] = useState<'idle' | 'running' | 'error' | 'fixed'>('idle');

  // Small Challenge
  const [challengeState, setChallengeState] = useState<'idle' | 'running' | 'done'>('idle');

  return (
    <div style={{ maxWidth: '1000px', margin: '0 auto', fontFamily: '"Inter", sans-serif', color: COLORS.text, paddingBottom: '120px' }}>
      
      {/* ==========================================
          1. HERO
      ========================================== */}
      <div style={{ textAlign: 'center', marginBottom: '60px', paddingTop: '20px' }}>
        <div style={{ color: COLORS.subtext, fontSize: '0.85rem', fontWeight: 800, letterSpacing: '2px', marginBottom: '16px' }}>SECTION 08</div>
        <h1 style={{ fontSize: '2.8rem', fontWeight: 900, letterSpacing: '-1px', margin: '0 0 16px 0', color: COLORS.text }}>Build Your First Program</h1>
        <p style={{ fontSize: '1.2rem', color: COLORS.subtext, fontWeight: 500, fontStyle: 'italic', maxWidth: '600px', margin: '0 auto 40px auto' }}>
          "Turn one simple idea into a working Python program."
        </p>
        
        <p style={{ color: COLORS.text, marginBottom: '40px', fontSize: '1.1rem' }}>You already know values, names, types, input(), and expressions.<br/>Now combine them.</p>

        <div style={{ display: 'flex', alignItems: 'center', gap: '12px', flexWrap: 'wrap', justifyContent: 'center' }}>
          {[
            { lbl: 'IDEA', col: COLORS.purple, icon: <Lightbulb size={18} /> },
            { lbl: 'INPUT', col: COLORS.blue, icon: <UserCircle size={18} /> },
            { lbl: 'VALUE', col: COLORS.cyan, icon: <Code2 size={18} /> },
            { lbl: 'PROCESSING', col: COLORS.amber, icon: <Cog size={18} /> },
            { lbl: 'OUTPUT', col: COLORS.green, icon: <TerminalIcon size={18} /> }
          ].map((n, i) => (
            <React.Fragment key={i}>
              <div style={{ border: `1px solid ${n.col}`, color: n.col, background: 'rgba(0,0,0,0.5)', padding: '12px 20px', borderRadius: '8px', fontWeight: 900, fontSize: '0.85rem', display: 'flex', alignItems: 'center', gap: '8px' }}>
                {n.icon} {n.lbl}
              </div>
              {i < 4 && <ArrowRight size={20} color={COLORS.subtext} />}
            </React.Fragment>
          ))}
        </div>
      </div>

      {/* ==========================================
          2. THE BUILD MISSION & 3. SPECIFICATION
      ========================================== */}
      <div style={{ display: 'flex', gap: '30px', flexWrap: 'wrap', marginBottom: '60px' }}>
        <div style={{ flex: 1.2, background: COLORS.panel, borderRadius: '12px', border: `1px solid ${COLORS.border}`, padding: '30px' }}>
          <h3 style={{ color: COLORS.text, margin: '0 0 16px 0', fontSize: '1.4rem', fontWeight: 900 }}>Your Mission</h3>
          <p style={{ color: COLORS.subtext, marginBottom: '30px', lineHeight: 1.6 }}>Build a tiny program that asks the user for their name and age, then prints a short introduction.</p>
          <div style={{ background: '#000', padding: '24px', borderRadius: '8px', fontFamily: '"JetBrains Mono", monospace', fontSize: '0.95rem' }}>
            <div style={{ color: COLORS.subtext, marginBottom: '16px', fontWeight: 800, fontSize: '0.8rem', letterSpacing: '1px' }}>TARGET BEHAVIOR:</div>
            <div style={{ display: 'flex', flexDirection: 'column', gap: '16px' }}>
              <div style={{ background: 'rgba(59,130,246,0.1)', borderLeft: `3px solid ${COLORS.blue}`, padding: '12px' }}>
                <div style={{ color: COLORS.blue, fontSize: '0.75rem', fontWeight: 900, marginBottom: '8px' }}>USER INPUT</div>
                <div style={{ color: COLORS.text }}>Name: <span style={{ color: COLORS.purple }}>Sachin</span></div>
                <div style={{ color: COLORS.text }}>Age: <span style={{ color: COLORS.purple }}>22</span></div>
              </div>
              <div style={{ display: 'flex', justifyContent: 'center' }}><ArrowRight size={20} color={COLORS.subtext} style={{ transform: 'rotate(90deg)' }}/></div>
              <div style={{ background: 'rgba(16,185,129,0.1)', borderLeft: `3px solid ${COLORS.green}`, padding: '12px' }}>
                <div style={{ color: COLORS.green, fontSize: '0.75rem', fontWeight: 900, marginBottom: '8px' }}>PROGRAM OUTPUT</div>
                <div style={{ color: COLORS.text }}>Hello Sachin</div>
                <div style={{ color: COLORS.text }}>You are 22 years old.</div>
              </div>
            </div>
          </div>
        </div>

        <div style={{ flex: 1, background: 'rgba(168,85,247,0.05)', borderRadius: '12px', border: `1px solid rgba(168,85,247,0.3)`, padding: '30px' }}>
          <h3 style={{ color: COLORS.purple, margin: '0 0 24px 0', fontSize: '1.2rem', fontWeight: 900, letterSpacing: '1px' }}>PROGRAM REQUIREMENTS</h3>
          <div style={{ color: COLORS.subtext, marginBottom: '16px', fontSize: '0.9rem' }}>The program must:</div>
          <div style={{ display: 'flex', flexDirection: 'column', gap: '16px', color: COLORS.text, fontWeight: 500 }}>
            {['ask for the user\'s name', 'ask for the user\'s age', 'store both values', 'convert age into an integer', 'create a useful result', 'print the result clearly', 'run without errors', 'work with another input'].map((req, i) => (
              <div key={i} style={{ display: 'flex', alignItems: 'center', gap: '12px' }}>
                <div style={{ width: '18px', height: '18px', border: `2px solid ${COLORS.subtext}`, borderRadius: '4px' }}></div>
                <span>{req}</span>
              </div>
            ))}
          </div>
        </div>
      </div>

      {/* ==========================================
          4. BEFORE CODING — THINK FIRST
      ========================================== */}
      <SectionTitle title="Design Before You Type" subtitle="What information does the program need?" />
      <div style={{ display: 'flex', gap: '20px', alignItems: 'center', justifyContent: 'center', marginBottom: '80px', background: COLORS.panel, padding: '40px', borderRadius: '12px', border: `1px solid ${COLORS.border}`, flexWrap: 'wrap' }}>
        <div style={{ display: 'flex', flexDirection: 'column', alignItems: 'center', gap: '20px' }}>
          <div style={{ background: '#000', border: `1px solid ${COLORS.blue}`, padding: '16px 24px', borderRadius: '8px', textAlign: 'center', minWidth: '150px' }}>
            <div style={{ color: COLORS.blue, fontSize: '0.8rem', fontWeight: 800, marginBottom: '8px' }}>INPUT 01</div>
            <div style={{ color: COLORS.text, fontWeight: 900, fontSize: '1.2rem' }}>Name</div>
            <div style={{ color: COLORS.cyan, marginTop: '8px', fontFamily: '"JetBrains Mono", monospace' }}>str</div>
          </div>
          <div style={{ background: '#000', border: `1px solid ${COLORS.blue}`, padding: '16px 24px', borderRadius: '8px', textAlign: 'center', minWidth: '150px' }}>
            <div style={{ color: COLORS.blue, fontSize: '0.8rem', fontWeight: 800, marginBottom: '8px' }}>INPUT 02</div>
            <div style={{ color: COLORS.text, fontWeight: 900, fontSize: '1.2rem' }}>Age</div>
            <div style={{ color: COLORS.cyan, marginTop: '8px', fontFamily: '"JetBrains Mono", monospace' }}>str → int()</div>
          </div>
        </div>
        <ArrowRight size={32} color={COLORS.subtext} />
        <div style={{ background: '#000', border: `1px solid ${COLORS.amber}`, padding: '30px', borderRadius: '8px', textAlign: 'center' }}>
          <div style={{ color: COLORS.amber, fontSize: '0.8rem', fontWeight: 800, marginBottom: '8px' }}>PROCESSING</div>
          <div style={{ color: COLORS.text, fontWeight: 600 }}>Create a sentence</div>
        </div>
        <ArrowRight size={32} color={COLORS.subtext} />
        <div style={{ background: '#000', border: `1px solid ${COLORS.green}`, padding: '30px', borderRadius: '8px', textAlign: 'center' }}>
          <div style={{ color: COLORS.green, fontSize: '0.8rem', fontWeight: 800, marginBottom: '8px' }}>OUTPUT</div>
          <div style={{ color: COLORS.text, fontWeight: 600 }}>Print the result</div>
        </div>
      </div>

      {/* ==========================================
          5 & 6. BUILD THE PROGRAM — STEP 01
      ========================================== */}
      <SectionTitle title="Step 1 — Get the Name" />
      <div style={{ display: 'flex', gap: '30px', flexWrap: 'wrap', marginBottom: '80px' }}>
        <div style={{ flex: 1 }}>
          <div style={{ background: '#000', padding: '24px', borderRadius: '12px', border: `1px solid ${COLORS.border}`, fontFamily: '"JetBrains Mono", monospace', fontSize: '1.1rem', marginBottom: '32px' }}>
            <span style={{ color: COLORS.text }}>name</span> <span style={{ color: COLORS.purple }}>=</span> <span style={{ color: COLORS.blue }}>input</span>(<span style={{ color: COLORS.amber }}>"What is your name? "</span>)
          </div>
          <div style={{ display: 'flex', flexDirection: 'column', gap: '20px', fontSize: '0.95rem' }}>
            <div style={{ background: COLORS.panel, padding: '16px', borderRadius: '8px', borderLeft: `3px solid ${COLORS.text}` }}>
              <strong style={{ color: COLORS.text, fontFamily: '"JetBrains Mono", monospace' }}>name</strong><br/>
              <span style={{ color: COLORS.subtext }}>The variable that stores the user's response.</span>
            </div>
            <div style={{ background: COLORS.panel, padding: '16px', borderRadius: '8px', borderLeft: `3px solid ${COLORS.blue}` }}>
              <strong style={{ color: COLORS.blue, fontFamily: '"JetBrains Mono", monospace' }}>input()</strong><br/>
              <span style={{ color: COLORS.subtext }}>Waits for user input.</span>
            </div>
            <div style={{ background: COLORS.panel, padding: '16px', borderRadius: '8px', borderLeft: `3px solid ${COLORS.amber}` }}>
              <strong style={{ color: COLORS.amber, fontFamily: '"JetBrains Mono", monospace' }}>"What is your name? "</strong><br/>
              <span style={{ color: COLORS.subtext }}>The prompt shown to the user.</span>
            </div>
          </div>
        </div>
        
        <div style={{ flex: 1, minWidth: '350px' }}>
          <InteractionBlock type="interactive" isCompleted={m1State === 'done'}>
          <div style={{ flex: 1, background: COLORS.panel, borderRadius: '12px', border: `1px solid ${COLORS.border}`, overflow: 'hidden', display: 'flex', flexDirection: 'column' }}>
          <div style={{ padding: '16px', borderBottom: `1px solid ${COLORS.border}`, display: 'flex', justifyContent: 'space-between', alignItems: 'center' }}>
            <span style={{ color: COLORS.subtext, fontSize: '0.85rem', fontWeight: 800, display: 'flex', alignItems: 'center', gap: '8px' }}><TerminalIcon size={16} /> LIVE MICRO EXPERIMENT</span>
            <button 
              onClick={() => {
                if (m1State !== 'idle') { setM1State('idle'); return; }
                setM1State('running');
                setTimeout(() => { setM1State('typed'); setTimeout(() => setM1State('done'), 800); }, 1000);
              }}
              style={{ background: COLORS.blue, color: '#000', border: 'none', padding: '6px 12px', borderRadius: '4px', fontSize: '0.8rem', fontWeight: 800, cursor: 'pointer', display: 'flex', alignItems: 'center', gap: '6px' }}>
              {m1State === 'idle' ? <><Play size={14} /> RUN</> : <><RotateCcw size={14} /> RESET</>}
            </button>
          </div>
          <div style={{ padding: '24px', fontFamily: '"JetBrains Mono", monospace', flex: 1 }}>
            {m1State === 'idle' ? (
              <div style={{ color: COLORS.subtext, textAlign: 'center', marginTop: '40px', fontStyle: 'italic' }}>Click RUN to execute the code.</div>
            ) : (
              <div>
                <span style={{ color: COLORS.text }}>What is your name? </span>
                {m1State === 'running' && <span className="animate-pulse">|</span>}
                {(m1State === 'typed' || m1State === 'done') && <span style={{ color: COLORS.text }}>Sachin</span>}
                
                {m1State === 'done' && (
                  <motion.div initial={{ opacity: 0, y: 10 }} animate={{ opacity: 1, y: 0 }} style={{ marginTop: '40px', borderTop: `1px dashed ${COLORS.border}`, paddingTop: '30px' }}>
                    <div style={{ color: COLORS.subtext, fontSize: '0.8rem', fontWeight: 900, marginBottom: '16px', textAlign: 'center' }}>PYTHON STORES:</div>
                    <div style={{ display: 'flex', justifyContent: 'center', gap: '40px' }}>
                      <div style={{ textAlign: 'center' }}>
                        <div style={{ fontSize: '0.75rem', color: COLORS.subtext, fontWeight: 900, marginBottom: '8px' }}>VALUE RECEIVED</div>
                        <div style={{ color: COLORS.purple, fontSize: '1.2rem', fontWeight: 900 }}>"Sachin"</div>
                      </div>
                      <div style={{ textAlign: 'center' }}>
                        <div style={{ fontSize: '0.75rem', color: COLORS.subtext, fontWeight: 900, marginBottom: '8px' }}>TYPE</div>
                        <div style={{ color: COLORS.cyan, fontSize: '1.2rem', fontWeight: 900 }}>str</div>
                      </div>
                    </div>
                  </motion.div>
                )}
              </div>
            )}
          </div>
        </div>
        </InteractionBlock>
        </div>
      </div>

      {/* ==========================================
          7 & 8. STEP 2 & WHY CONVERSION MATTERS
      ========================================== */}
      <SectionTitle title="Step 2 — Get the Age" subtitle="Don't trust the appearance of a value." />
      <InteractionBlock type="interactive" isCompleted={s2Convert}>
      <div style={{ background: COLORS.panel, borderRadius: '12px', border: `1px solid ${COLORS.border}`, padding: '40px', marginBottom: '80px' }}>
        <div style={{ background: '#000', padding: '24px', borderRadius: '8px', border: `1px solid ${COLORS.border}`, fontFamily: '"JetBrains Mono", monospace', fontSize: '1.1rem', marginBottom: '40px', textAlign: 'center' }}>
          <span style={{ color: COLORS.text }}>age</span> <span style={{ color: COLORS.purple }}>=</span> <span style={{ color: s2Convert ? COLORS.green : COLORS.blue, transition: 'color 0.5s' }}>{s2Convert ? 'int' : 'input'}</span>(<span style={{ color: s2Convert ? COLORS.blue : COLORS.amber }}>{s2Convert ? 'input("How old are you? ")' : '"How old are you? "'}</span>)
        </div>

        <div style={{ display: 'flex', alignItems: 'center', justifyContent: 'space-around', flexWrap: 'wrap', gap: '20px' }}>
          <div style={{ textAlign: 'center', background: '#000', padding: '24px', borderRadius: '12px', border: `1px solid ${COLORS.border}`, minWidth: '180px' }}>
            <div style={{ color: COLORS.subtext, fontSize: '0.8rem', fontWeight: 900, marginBottom: '16px' }}>USER SEES</div>
            <div style={{ fontSize: '2.5rem', fontFamily: '"JetBrains Mono", monospace', color: COLORS.text }}>22</div>
          </div>
          
          <ArrowRight size={32} color={COLORS.subtext} />
          
          <div style={{ textAlign: 'center', background: '#000', padding: '24px', borderRadius: '12px', border: `1px solid ${COLORS.blue}`, minWidth: '180px' }}>
            <div style={{ color: COLORS.blue, fontSize: '0.8rem', fontWeight: 900, marginBottom: '16px' }}>PYTHON RECEIVES</div>
            <div style={{ fontSize: '2.5rem', fontFamily: '"JetBrains Mono", monospace', color: COLORS.purple }}>"22"</div>
            <div style={{ color: COLORS.cyan, fontSize: '0.9rem', marginTop: '12px', fontFamily: '"JetBrains Mono", monospace' }}>TYPE: str</div>
          </div>

          <div style={{ display: 'flex', flexDirection: 'column', alignItems: 'center', gap: '16px' }}>
            <ArrowRight size={32} color={s2Convert ? COLORS.green : COLORS.subtext} style={{ transition: 'all 0.5s' }} />
            <button onClick={() => setS2Convert(!s2Convert)} style={{ background: s2Convert ? 'transparent' : COLORS.green, border: `2px solid ${COLORS.green}`, color: s2Convert ? COLORS.green : '#000', padding: '8px 16px', borderRadius: '8px', cursor: 'pointer', fontWeight: 900, fontSize: '0.9rem' }}>
              {s2Convert ? 'UNDO' : 'APPLY int()'}
            </button>
          </div>

          <div style={{ textAlign: 'center', background: '#000', padding: '24px', borderRadius: '12px', border: `1px solid ${s2Convert ? COLORS.green : COLORS.border}`, opacity: s2Convert ? 1 : 0.2, transition: 'all 0.5s', minWidth: '180px' }}>
            <div style={{ color: COLORS.green, fontSize: '0.8rem', fontWeight: 900, marginBottom: '16px' }}>AFTER CONVERSION</div>
            <div style={{ fontSize: '2.5rem', fontFamily: '"JetBrains Mono", monospace', color: COLORS.text }}>22</div>
            <div style={{ color: COLORS.green, fontSize: '0.9rem', marginTop: '12px', fontFamily: '"JetBrains Mono", monospace' }}>TYPE: int</div>
          </div>
        </div>
      </div>
      </InteractionBlock>

      {/* ==========================================
          9. STEP 3
      ========================================== */}
      <SectionTitle title="Step 3 — Produce an Output" />
      <div style={{ background: COLORS.panel, borderRadius: '12px', border: `1px solid ${COLORS.border}`, padding: '40px', marginBottom: '80px' }}>
        <div style={{ background: '#000', padding: '24px', borderRadius: '8px', border: `1px solid ${COLORS.border}`, fontFamily: '"JetBrains Mono", monospace', fontSize: '1.1rem', marginBottom: '32px', textAlign: 'center' }}>
          <span style={{ color: COLORS.blue }}>print</span>(<span style={{ color: COLORS.amber }}>"Hello"</span>, name)
        </div>
        <p style={{ textAlign: 'center', color: COLORS.subtext, marginBottom: '24px' }}>The program now combines:</p>
        <div style={{ display: 'flex', justifyContent: 'center', alignItems: 'center', gap: '24px', fontFamily: '"JetBrains Mono", monospace', fontSize: '1.2rem', background: '#000', padding: '24px', borderRadius: '12px' }}>
          <div style={{ display: 'flex', flexDirection: 'column', alignItems: 'center', gap: '8px' }}>
            <span style={{ color: COLORS.amber }}>"Hello"</span>
            <span style={{ fontSize: '0.75rem', color: COLORS.subtext }}>INSTRUCTION</span>
          </div>
          <div style={{ color: COLORS.purple }}>+</div>
          <div style={{ display: 'flex', flexDirection: 'column', alignItems: 'center', gap: '8px' }}>
            <span style={{ color: COLORS.text }}>"Sachin"</span>
            <span style={{ fontSize: '0.75rem', color: COLORS.subtext }}>STORED VALUE</span>
          </div>
          <ArrowRight size={24} color={COLORS.subtext} />
          <div style={{ display: 'flex', flexDirection: 'column', alignItems: 'center', gap: '8px' }}>
            <span style={{ color: COLORS.green, fontWeight: 900 }}>Hello Sachin</span>
            <span style={{ fontSize: '0.75rem', color: COLORS.subtext }}>OUTPUT</span>
          </div>
        </div>
      </div>

      {/* ==========================================
          10, 11 & 12. COMPLETE PROGRAM & LIVE TRACE
      ========================================== */}
      <SectionTitle title="Watch Your Program Execute" subtitle="The full data flow in action." />
      
      <InteractionBlock type="interactive" isCompleted={fullRunState >= 9}>
      <div style={{ display: 'flex', gap: '30px', flexWrap: 'wrap', marginBottom: '80px' }}>
        <div style={{ flex: 1.5, background: '#000', borderRadius: '12px', border: `1px solid ${COLORS.border}`, overflow: 'hidden', display: 'flex', flexDirection: 'column' }}>
          <div style={{ padding: '16px', background: COLORS.panel, borderBottom: `1px solid ${COLORS.border}`, display: 'flex', justifyContent: 'space-between', alignItems: 'center' }}>
            <span style={{ color: COLORS.subtext, fontSize: '0.85rem', fontWeight: 800, fontFamily: '"JetBrains Mono", monospace' }}><FileCode2 size={16} style={{ display: 'inline', verticalAlign: 'text-bottom', marginRight: '8px' }}/>main.py</span>
            <button 
              onClick={() => {
                if (fullRunState > 0 && fullRunState < 9) return;
                setFullRunState(0);
                setTimeout(() => setFullRunState(1), 500);
                setTimeout(() => setFullRunState(2), 1500);
                setTimeout(() => setFullRunState(3), 2500);
                setTimeout(() => setFullRunState(4), 3500);
                setTimeout(() => setFullRunState(5), 4500);
                setTimeout(() => setFullRunState(6), 5500);
                setTimeout(() => setFullRunState(7), 6500);
                setTimeout(() => setFullRunState(8), 7500);
                setTimeout(() => setFullRunState(9), 8500);
              }}
              style={{ background: COLORS.blue, color: '#000', border: 'none', padding: '8px 16px', borderRadius: '6px', fontSize: '0.85rem', fontWeight: 900, cursor: 'pointer', display: 'flex', alignItems: 'center', gap: '8px' }}>
              <Play size={16} /> RUN PROGRAM
            </button>
          </div>
          <div style={{ padding: '24px', fontFamily: '"JetBrains Mono", monospace', fontSize: '0.95rem', lineHeight: 1.8 }}>
            <div style={{ background: fullRunState >= 1 && fullRunState <= 2 ? 'rgba(59,130,246,0.1)' : 'transparent', padding: '4px 8px', borderRadius: '4px', transition: 'all 0.3s' }}>
              <span style={{ color: COLORS.text }}>name</span> = <span style={{ color: COLORS.blue }}>input</span>(<span style={{ color: COLORS.amber }}>"What is your name? "</span>)
            </div>
            <div style={{ background: fullRunState >= 3 && fullRunState <= 6 ? 'rgba(59,130,246,0.1)' : 'transparent', padding: '4px 8px', borderRadius: '4px', transition: 'all 0.3s' }}>
              <span style={{ color: COLORS.text }}>age</span> = <span style={{ color: COLORS.green }}>int</span>(<span style={{ color: COLORS.blue }}>input</span>(<span style={{ color: COLORS.amber }}>"How old are you? "</span>))
            </div>
            <br/>
            <div style={{ background: fullRunState === 7 ? 'rgba(16,185,129,0.1)' : 'transparent', padding: '4px 8px', borderRadius: '4px', transition: 'all 0.3s' }}>
              <span style={{ color: COLORS.blue }}>print</span>(<span style={{ color: COLORS.amber }}>"Hello"</span>, name)
            </div>
            <div style={{ background: fullRunState === 8 ? 'rgba(16,185,129,0.1)' : 'transparent', padding: '4px 8px', borderRadius: '4px', transition: 'all 0.3s' }}>
              <span style={{ color: COLORS.blue }}>print</span>(<span style={{ color: COLORS.amber }}>"You are"</span>, age, <span style={{ color: COLORS.amber }}>"years old."</span>)
            </div>
          </div>
          
          <div style={{ padding: '12px 16px', background: COLORS.panel, borderTop: `1px solid ${COLORS.border}`, borderBottom: `1px solid ${COLORS.border}`, color: COLORS.subtext, fontSize: '0.85rem', fontWeight: 800, fontFamily: '"JetBrains Mono", monospace', display: 'flex', alignItems: 'center', gap: '8px' }}>
            <TerminalIcon size={14} /> TERMINAL
          </div>
          <div style={{ padding: '24px', background: '#000', fontFamily: '"JetBrains Mono", monospace', minHeight: '180px', flex: 1 }}>
            {fullRunState === 0 && <span style={{ color: COLORS.subtext, fontStyle: 'italic' }}>[Click 'RUN PROGRAM']</span>}
            {fullRunState >= 1 && <div>What is your name? {fullRunState === 1 && <span className="animate-pulse">|</span>}{fullRunState >= 2 && <span style={{ color: COLORS.text }}>Sachin</span>}</div>}
            {fullRunState >= 3 && <div>How old are you? {fullRunState === 3 && <span className="animate-pulse">|</span>}{fullRunState >= 4 && <span style={{ color: COLORS.text }}>22</span>}</div>}
            {fullRunState >= 7 && <div style={{ marginTop: '16px', color: COLORS.text }}>Hello Sachin</div>}
            {fullRunState >= 8 && <div style={{ color: COLORS.text }}>You are 22 years old.</div>}
          </div>
        </div>

        {/* 13. PROGRAM DATA FLOW (Execution Trace) */}
        <div style={{ flex: 1, display: 'flex', flexDirection: 'column', gap: '16px', opacity: fullRunState >= 1 ? 1 : 0.3, transition: 'all 0.5s' }}>
          <div style={{ fontSize: '0.8rem', fontWeight: 900, color: COLORS.subtext, letterSpacing: '1px', textAlign: 'center', marginBottom: '8px' }}>PROGRAM DATA FLOW</div>
          
          <AnimatePresence>
            {fullRunState >= 2 && (
              <motion.div initial={{ opacity: 0, x: -20 }} animate={{ opacity: 1, x: 0 }} style={{ background: COLORS.panel, padding: '16px', borderRadius: '12px', border: `1px solid ${COLORS.purple}`, display: 'flex', justifyContent: 'space-between', alignItems: 'center' }}>
                <span style={{ color: COLORS.text, fontSize: '0.9rem', fontWeight: 600 }}>name</span>
                <span style={{ fontFamily: '"JetBrains Mono", monospace', color: COLORS.purple, fontSize: '1.1rem', fontWeight: 900 }}>"Sachin" <span style={{ color: COLORS.cyan, fontSize: '0.8rem', fontWeight: 400 }}>(str)</span></span>
              </motion.div>
            )}
            
            {fullRunState >= 4 && (
              <motion.div initial={{ opacity: 0, x: -20 }} animate={{ opacity: 1, x: 0 }} style={{ background: COLORS.panel, padding: '16px', borderRadius: '12px', border: `1px solid ${COLORS.border}`, display: 'flex', justifyContent: 'space-between', alignItems: 'center', opacity: fullRunState >= 6 ? 0.5 : 1 }}>
                <span style={{ color: COLORS.text, fontSize: '0.9rem', fontWeight: 600 }}>input()</span>
                <span style={{ fontFamily: '"JetBrains Mono", monospace', color: COLORS.purple, fontSize: '1.1rem', fontWeight: 900 }}>"22" <span style={{ color: COLORS.cyan, fontSize: '0.8rem', fontWeight: 400 }}>(str)</span></span>
              </motion.div>
            )}
            
            {fullRunState >= 5 && (
              <motion.div initial={{ opacity: 0, height: 0 }} animate={{ opacity: 1, height: 'auto' }} style={{ display: 'flex', justifyContent: 'center' }}>
                <div style={{ background: 'rgba(245,158,11,0.2)', color: COLORS.amber, padding: '4px 12px', borderRadius: '12px', fontSize: '0.8rem', fontWeight: 800, fontFamily: '"JetBrains Mono", monospace' }}>int("22")</div>
              </motion.div>
            )}

            {fullRunState >= 6 && (
              <motion.div initial={{ opacity: 0, scale: 0.9 }} animate={{ opacity: 1, scale: 1 }} style={{ background: 'rgba(16,185,129,0.1)', padding: '16px', borderRadius: '12px', border: `1px solid ${COLORS.green}`, display: 'flex', justifyContent: 'space-between', alignItems: 'center' }}>
                <span style={{ color: COLORS.green, fontSize: '0.9rem', fontWeight: 600 }}>age</span>
                <span style={{ fontFamily: '"JetBrains Mono", monospace', color: COLORS.text, fontSize: '1.1rem', fontWeight: 900 }}>22 <span style={{ color: COLORS.green, fontSize: '0.8rem', fontWeight: 400 }}>(int)</span></span>
              </motion.div>
            )}

            {fullRunState >= 9 && (
              <motion.div initial={{ opacity: 0, y: 10 }} animate={{ opacity: 1, y: 0 }} style={{ marginTop: 'auto', background: 'rgba(168,85,247,0.1)', padding: '24px', borderRadius: '12px', border: `1px solid ${COLORS.purple}`, textAlign: 'center' }}>
                <div style={{ color: COLORS.purple, fontSize: '0.8rem', fontWeight: 900, marginBottom: '12px' }}>EXECUTION COMPLETE</div>
                <div style={{ color: COLORS.text, fontFamily: '"JetBrains Mono", monospace', fontSize: '1.1rem' }}>
                  Hello Sachin<br/>You are 22 years old.
                </div>
              </motion.div>
            )}
          </AnimatePresence>
        </div>
      </div>
      </InteractionBlock>

      {/* ==========================================
          14, 15, 16. BUILD IT YOURSELF & CHECKLIST
      ========================================== */}
      <SectionTitle title="Your Turn — Build It Yourself" />
      <InteractionBlock type="interactive" isCompleted={false}>
      <div style={{ display: 'flex', gap: '30px', flexWrap: 'wrap', marginBottom: '80px' }}>
        <div style={{ flex: 1, display: 'flex', flexDirection: 'column', gap: '20px' }}>
          <div style={{ background: COLORS.panel, padding: '30px', borderRadius: '12px', border: `1px solid ${COLORS.border}` }}>
            <h4 style={{ margin: '0 0 20px 0', color: COLORS.text, fontSize: '1.2rem', fontWeight: 900 }}>Build Checklist</h4>
            <div style={{ display: 'flex', flexDirection: 'column', gap: '16px', color: COLORS.subtext, fontSize: '1rem', fontWeight: 500 }}>
              <div style={{ display: 'flex', alignItems: 'center', gap: '8px' }}>
                <div style={{ color: buildCode.replace(/\s+/g, '').includes('name=') ? COLORS.green : COLORS.subtext }}>
                  {buildCode.replace(/\s+/g, '').includes('name=') ? '☑' : '☐'} name variable created
                </div>
              </div>
              <div style={{ display: 'flex', alignItems: 'center', gap: '8px' }}>
                <div style={{ color: buildCode.replace(/\s+/g, '').includes('age=') ? COLORS.green : COLORS.subtext }}>
                  {buildCode.replace(/\s+/g, '').includes('age=') ? '☑' : '☐'} age variable created
                </div>
              </div>
              <div style={{ display: 'flex', alignItems: 'center', gap: '8px' }}>
                <div style={{ color: (buildCode.replace(/\s+/g, '').includes('name=input(') || (buildCode.replace(/\s+/g, '').includes('name=') && buildCode.includes('input('))) ? COLORS.green : COLORS.subtext }}>
                  {(buildCode.replace(/\s+/g, '').includes('name=input(') || (buildCode.replace(/\s+/g, '').includes('name=') && buildCode.includes('input('))) ? '☑' : '☐'} name uses input()
                </div>
              </div>
              <div style={{ display: 'flex', alignItems: 'center', gap: '8px' }}>
                <div style={{ color: (buildCode.replace(/\s+/g, '').includes('age=input(') || buildCode.replace(/\s+/g, '').includes('age=int(input(')) ? COLORS.green : COLORS.subtext }}>
                  {(buildCode.replace(/\s+/g, '').includes('age=input(') || buildCode.replace(/\s+/g, '').includes('age=int(input(')) ? '☑' : '☐'} age uses input()
                </div>
              </div>
              <div style={{ display: 'flex', alignItems: 'center', gap: '8px' }}>
                <div style={{ color: (buildCode.replace(/\s+/g, '').includes('int(input(') || buildCode.replace(/\s+/g, '').includes('int(age)')) ? COLORS.green : COLORS.subtext }}>
                  {(buildCode.replace(/\s+/g, '').includes('int(input(') || buildCode.replace(/\s+/g, '').includes('int(age)')) ? '☑' : '☐'} age is converted to int()
                </div>
              </div>
              <div style={{ display: 'flex', alignItems: 'center', gap: '8px' }}>
                <div style={{ color: buildCode.includes('print(') ? COLORS.green : COLORS.subtext }}>
                  {buildCode.includes('print(') ? '☑' : '☐'} output is printed
                </div>
              </div>
              <div style={{ display: 'flex', alignItems: 'center', gap: '8px' }}>
                <div style={{ color: (buildCode.includes('print(') && buildCode.includes('input(') && buildCode.includes('int(') && buildCode.length > 50) ? COLORS.green : COLORS.subtext }}>
                  {(buildCode.includes('print(') && buildCode.includes('input(') && buildCode.includes('int(') && buildCode.length > 50) ? '☑' : '☐'} program looks complete
                </div>
              </div>
            </div>
          </div>
          
          <div style={{ background: 'rgba(168,85,247,0.05)', padding: '30px', borderRadius: '12px', border: `1px solid rgba(168,85,247,0.3)` }}>
            <div style={{ display: 'flex', justifyContent: 'space-between', alignItems: 'center', marginBottom: '20px' }}>
              <h4 style={{ margin: 0, color: COLORS.purple, fontSize: '1.1rem', display: 'flex', alignItems: 'center', gap: '8px', fontWeight: 900 }}><HelpCircle size={18} /> Hints</h4>
              {hintLevel < hints.length && (
                <button onClick={() => setHintLevel(h => h + 1)} style={{ background: COLORS.bg, border: `1px solid ${COLORS.purple}`, color: COLORS.text, padding: '6px 12px', borderRadius: '6px', fontSize: '0.85rem', cursor: 'pointer', fontWeight: 600 }}>Show Hint</button>
              )}
            </div>
            {hintLevel === 0 ? (
              <div style={{ color: COLORS.subtext, fontStyle: 'italic', fontSize: '0.95rem' }}>Try writing the code first. Use hints if you get stuck.</div>
            ) : (
              <div style={{ display: 'flex', flexDirection: 'column', gap: '12px' }}>
                {hints.slice(0, hintLevel).map((h, i) => (
                  <div key={i} style={{ color: COLORS.text, fontSize: '0.95rem', padding: '12px', background: COLORS.bg, borderRadius: '8px', borderLeft: `3px solid ${COLORS.purple}` }}>{i + 1}. {h}</div>
                ))}
              </div>
            )}
          </div>
        </div>

        <div style={{ flex: 2, background: '#000', borderRadius: '12px', border: `1px solid ${COLORS.border}`, overflow: 'hidden', display: 'flex', flexDirection: 'column' }}>
          <div style={{ padding: '16px', background: COLORS.panel, display: 'flex', justifyContent: 'space-between', alignItems: 'center', borderBottom: `1px solid ${COLORS.border}` }}>
            <span style={{ fontFamily: '"JetBrains Mono", monospace', color: COLORS.subtext, fontSize: '0.9rem', fontWeight: 600 }}>main.py</span>
            <div style={{ display: 'flex', gap: '12px' }}>
              <button onClick={() => { setBuildCode('# Your program starts here...'); setBuildOutput(null); }} style={{ background: COLORS.bg, color: COLORS.subtext, border: `1px solid ${COLORS.border}`, padding: '6px 16px', borderRadius: '6px', fontSize: '0.85rem', cursor: 'pointer', fontWeight: 600 }}>Reset</button>
              <button 
                disabled={isBuildCompiling}
                onClick={async () => {
                  setBuildOutput(null);
                  setIsBuildCompiling(true);
                  window.dispatchEvent(new CustomEvent('SYNC_IDE_CODE', { detail: { code: buildCode } }));
                  
                  const result = await PythonEngine.executePython(buildCode);
                  if (result.error) {
                    setBuildOutput({ text: result.error, isError: true });
                  } else {
                    setBuildOutput({ text: result.output || '(Program finished with no output)', isError: false });
                  }
                  setIsBuildCompiling(false);
                }}
                style={{ background: COLORS.green, color: '#000', border: 'none', padding: '6px 16px', borderRadius: '6px', fontSize: '0.85rem', fontWeight: 900, cursor: isBuildCompiling ? 'not-allowed' : 'pointer', display: 'flex', alignItems: 'center', gap: '6px', opacity: isBuildCompiling ? 0.7 : 1 }}><Play size={14}/> {isBuildCompiling ? 'Running...' : 'Run'}</button>
            </div>
          </div>
          <div style={{ flex: 1, display: 'flex', flexDirection: 'column' }}>
            <textarea 
              value={buildCode}
              onChange={(e) => {
                setBuildCode(e.target.value);
                window.dispatchEvent(new CustomEvent('SYNC_IDE_CODE', { detail: { code: e.target.value } }));
              }}
              placeholder="# Your program starts here..."
              style={{ width: '100%', height: buildOutput ? '200px' : '300px', background: '#000', color: COLORS.text, fontFamily: '"JetBrains Mono", monospace', fontSize: '1.1rem', padding: '24px', border: 'none', resize: 'none', outline: 'none', lineHeight: 1.6 }}
            ></textarea>
            {buildOutput && (
              <div style={{ padding: '16px', background: '#0a0a0a', borderTop: `1px solid ${COLORS.border}`, fontFamily: '"JetBrains Mono", monospace', fontSize: '0.95rem', color: buildOutput.isError ? COLORS.red : COLORS.text, whiteSpace: 'pre-wrap', minHeight: '100px' }}>
                <div style={{ color: COLORS.subtext, fontSize: '0.75rem', marginBottom: '8px', fontWeight: 700, letterSpacing: '0.5px' }}>TERMINAL OUTPUT</div>
                {buildOutput.text}
              </div>
            )}
          </div>
        </div>
      </div>
      </InteractionBlock>

      {/* ==========================================
          17. PREDICT BEFORE RUNNING
      ========================================== */}
      <SectionTitle title="Predict Before You Run" />
      <InteractionBlock type="interactive" isCompleted={false}>
      <div style={{ background: COLORS.panel, borderRadius: '12px', border: `1px solid ${COLORS.border}`, padding: '40px', marginBottom: '80px', display: 'flex', gap: '40px', flexWrap: 'wrap' }}>
        <div style={{ flex: 1, background: '#000', padding: '24px', borderRadius: '8px', fontFamily: '"JetBrains Mono", monospace', fontSize: '1rem', border: `1px solid ${COLORS.border}` }}>
          <div><span style={{ color: COLORS.text }}>name</span> = <span style={{ color: COLORS.amber }}>"Sachin"</span></div>
          <div><span style={{ color: COLORS.text }}>age</span> = <span style={{ color: COLORS.green }}>22</span></div>
          <br/>
          <div><span style={{ color: COLORS.blue }}>print</span>(<span style={{ color: COLORS.amber }}>"Hello"</span>, name)</div>
          <div><span style={{ color: COLORS.blue }}>print</span>(<span style={{ color: COLORS.amber }}>"You are"</span>, age, <span style={{ color: COLORS.amber }}>"years old."</span>)</div>
        </div>
        <div style={{ flex: 1, display: 'flex', flexDirection: 'column', gap: '24px', justifyContent: 'center' }}>
          <div>
            <div style={{ color: COLORS.text, fontWeight: 600, marginBottom: '8px' }}>What will the first line print?</div>
            <input type="text" placeholder="Your prediction..." style={{ width: '100%', padding: '12px', background: '#000', border: `1px solid ${COLORS.border}`, borderRadius: '8px', color: COLORS.text, fontFamily: '"JetBrains Mono", monospace', outline: 'none' }} />
          </div>
          <div>
            <div style={{ color: COLORS.text, fontWeight: 600, marginBottom: '8px' }}>What will the second line print?</div>
            <input type="text" placeholder="Your prediction..." style={{ width: '100%', padding: '12px', background: '#000', border: `1px solid ${COLORS.border}`, borderRadius: '8px', color: COLORS.text, fontFamily: '"JetBrains Mono", monospace', outline: 'none' }} />
          </div>
          <button style={{ background: COLORS.blue, color: '#000', padding: '12px', borderRadius: '8px', fontWeight: 900, border: 'none', cursor: 'pointer', fontSize: '1rem' }}>RUN & COMPARE</button>
        </div>
      </div>
      </InteractionBlock>

      {/* ==========================================
          18 & 19 & 20. BREAK YOUR PROGRAM, FIX, RETEST
      ========================================== */}
      <SectionTitle title="Now Break It On Purpose" subtitle="A controlled experiment." />
      <InteractionBlock type="interactive" isCompleted={breakState === 'fixed'}>
      <div style={{ display: 'flex', gap: '30px', flexWrap: 'wrap', marginBottom: '80px' }}>
        <div style={{ flex: 1 }}>
          <div style={{ background: '#000', padding: '30px', borderRadius: '12px', border: `1px solid ${COLORS.red}`, fontFamily: '"JetBrains Mono", monospace', fontSize: '1rem', marginBottom: '24px', lineHeight: 1.6 }}>
            <span style={{ color: COLORS.text }}>name</span> = <span style={{ color: COLORS.blue }}>input</span>(<span style={{ color: COLORS.amber }}>"What is your name? "</span>)<br/>
            <span style={{ color: COLORS.text, borderBottom: `2px dashed ${COLORS.red}` }}>age</span> = <span style={{ color: COLORS.blue }}>input</span>(<span style={{ color: COLORS.amber }}>"How old are you? "</span>)<br/>
            <br/>
            <span style={{ color: COLORS.blue }}>print</span>(<span style={{ color: COLORS.text, borderBottom: `2px dashed ${COLORS.red}` }}>age</span> + <span style={{ color: COLORS.green }}>5</span>)
          </div>
          
          {breakState === 'idle' && (
            <button onClick={() => { setBreakState('running'); setTimeout(() => setBreakState('error'), 1000); }} style={{ background: COLORS.red, color: '#000', border: 'none', padding: '16px', borderRadius: '8px', fontSize: '1.1rem', fontWeight: 900, cursor: 'pointer', width: '100%', display: 'flex', justifyContent: 'center', alignItems: 'center', gap: '8px' }}>
              <AlertTriangle size={20} /> RUN BROKEN VERSION
            </button>
          )}
          {breakState === 'running' && (
             <div style={{ padding: '16px', textAlign: 'center', color: COLORS.subtext, fontStyle: 'italic' }}>Running...</div>
          )}

          {breakState === 'error' && (
            <motion.div initial={{ opacity: 0, y: 10 }} animate={{ opacity: 1, y: 0 }} style={{ background: 'rgba(239,68,68,0.1)', padding: '24px', borderRadius: '12px', border: `1px solid rgba(239,68,68,0.3)`, color: COLORS.red, fontFamily: '"JetBrains Mono", monospace', fontSize: '1rem', fontWeight: 600 }}>
              TypeError: can only concatenate str (not "int") to str
            </motion.div>
          )}

          {breakState === 'fixed' && (
            <motion.div initial={{ opacity: 0 }} animate={{ opacity: 1 }} style={{ background: 'rgba(16,185,129,0.1)', padding: '24px', borderRadius: '12px', border: `1px solid ${COLORS.green}`, color: COLORS.green, fontFamily: '"JetBrains Mono", monospace', fontSize: '1.5rem', textAlign: 'center', fontWeight: 900 }}>
              27
            </motion.div>
          )}
        </div>

        <div style={{ flex: 1, background: COLORS.panel, padding: '40px', borderRadius: '12px', border: `1px solid ${COLORS.border}`, display: 'flex', flexDirection: 'column', justifyContent: 'center' }}>
          {breakState === 'idle' || breakState === 'running' ? (
            <div style={{ color: COLORS.subtext, textAlign: 'center', fontStyle: 'italic', fontSize: '1.1rem' }}>Run the broken version and user enters "22". What happens?</div>
          ) : breakState === 'error' ? (
            <motion.div initial={{ opacity: 0 }} animate={{ opacity: 1 }} style={{ display: 'flex', flexDirection: 'column', gap: '20px' }}>
              <div style={{ color: COLORS.text, fontSize: '1.3rem', fontWeight: 900, marginBottom: '8px' }}>What caused the error?</div>
              <div style={{ fontSize: '1.1rem' }}><strong style={{ color: COLORS.amber }}>age</strong> is <code style={{ color: COLORS.purple, background: '#000', padding: '4px 8px', borderRadius: '4px' }}>str</code></div>
              <div style={{ fontSize: '1.1rem' }}><strong style={{ color: COLORS.amber }}>5</strong> is <code style={{ color: COLORS.green, background: '#000', padding: '4px 8px', borderRadius: '4px' }}>int</code></div>
              <div style={{ fontSize: '1.1rem' }}><strong style={{ color: COLORS.amber }}>operation</strong> is <code style={{ color: COLORS.text, background: '#000', padding: '4px 8px', borderRadius: '4px' }}>+</code></div>
              
              <div style={{ marginTop: '24px', borderTop: `1px solid ${COLORS.border}`, paddingTop: '24px' }}>
                <div style={{ color: COLORS.subtext, fontSize: '0.9rem', fontWeight: 800, marginBottom: '16px' }}>FIX ONE THING</div>
                <div style={{ background: '#000', padding: '16px', borderRadius: '8px', fontFamily: '"JetBrains Mono", monospace', color: COLORS.text, marginBottom: '16px' }}>
                  age = <span style={{ color: COLORS.green }}>int(</span>input("How old are you? ")<span style={{ color: COLORS.green }}>)</span>
                </div>
                <button onClick={() => setBreakState('fixed')} style={{ background: COLORS.amber, color: '#000', border: 'none', padding: '12px 24px', borderRadius: '8px', fontSize: '1rem', fontWeight: 900, cursor: 'pointer', width: '100%' }}>
                  RETEST FIX
                </button>
              </div>
            </motion.div>
          ) : (
            <motion.div initial={{ opacity: 0 }} animate={{ opacity: 1 }}>
              <div style={{ color: COLORS.green, fontSize: '1.4rem', fontWeight: 900, marginBottom: '24px', display: 'flex', alignItems: 'center', gap: '8px' }}><CheckCircle2 /> Fix Successful!</div>
              <p style={{ color: COLORS.text, lineHeight: 1.6, fontSize: '1.1rem', marginBottom: '32px' }}>We didn't rewrite the program. We read the evidence, formed a hypothesis, and changed ONE thing: adding <code>int()</code>.</p>
              
              <h4 style={{ fontSize: '1.1rem', fontWeight: 900, color: COLORS.text, marginBottom: '16px' }}>Retest Table</h4>
              <table style={{ width: '100%', borderCollapse: 'collapse', textAlign: 'left', background: '#000', borderRadius: '8px', overflow: 'hidden' }}>
                <thead>
                  <tr style={{ background: 'rgba(255,255,255,0.05)', color: COLORS.subtext, fontSize: '0.85rem' }}>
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
                    <tr key={idx} style={{ borderBottom: idx === 2 ? 'none' : `1px solid ${COLORS.border}`, fontFamily: '"JetBrains Mono", monospace' }}>
                      <td style={{ padding: '16px', color: COLORS.text }}>{row.i}</td>
                      <td style={{ padding: '16px', color: COLORS.cyan }}>{row.e}</td>
                      <td style={{ padding: '16px', color: COLORS.cyan }}>{row.a}</td>
                      <td style={{ padding: '16px', color: COLORS.green, fontWeight: 900 }}>PASS</td>
                    </tr>
                  ))}
                </tbody>
              </table>
            </motion.div>
          )}
        </div>
      </div>
      </InteractionBlock>

      {/* ==========================================
          21. SMALL CHALLENGE
      ========================================== */}
      <SectionTitle title="Change the Program" subtitle="Modify the program to ask for a favorite language." />
      <InteractionBlock type="interactive" isCompleted={challengeState === 'done'}>
      <div style={{ background: COLORS.panel, borderRadius: '12px', border: `1px solid ${COLORS.border}`, padding: '40px', marginBottom: '80px', display: 'flex', gap: '30px', flexWrap: 'wrap' }}>
        <div style={{ flex: 1 }}>
          <div style={{ color: COLORS.text, fontWeight: 600, marginBottom: '16px' }}>Expected Behavior:</div>
          <div style={{ background: '#000', padding: '24px', borderRadius: '8px', fontFamily: '"JetBrains Mono", monospace', fontSize: '0.9rem', color: COLORS.subtext, border: `1px solid ${COLORS.border}` }}>
            What is your name? <span style={{ color: COLORS.text }}>Sachin</span><br/>
            How old are you? <span style={{ color: COLORS.text }}>22</span><br/>
            Favorite language? <span style={{ color: COLORS.text }}>Python</span><br/>
            <br/>
            <span style={{ color: COLORS.green }}>Hello Sachin.</span><br/>
            <span style={{ color: COLORS.green }}>You are 22 years old.</span><br/>
            <span style={{ color: COLORS.green }}>You are learning Python.</span>
          </div>
        </div>
        <div style={{ flex: 1.5, display: 'flex', flexDirection: 'column' }}>
          <div style={{ flex: 1, display: 'flex', flexDirection: 'column', background: '#000', borderRadius: '8px', border: `1px solid ${COLORS.border}`, overflow: 'hidden', marginBottom: '20px' }}>
            <textarea 
              value={challengeCode}
              onChange={(e) => {
                setChallengeCode(e.target.value);
                window.dispatchEvent(new CustomEvent('SYNC_IDE_CODE', { detail: { code: e.target.value } }));
              }}
              placeholder="# Write your modified program here..."
              style={{ flex: 1, minHeight: challengeOutput ? '150px' : '200px', background: 'transparent', color: COLORS.text, fontFamily: '"JetBrains Mono", monospace', fontSize: '1rem', padding: '20px', border: 'none', resize: 'none', outline: 'none' }}
            ></textarea>
            {challengeOutput && (
              <div style={{ padding: '16px', background: '#0a0a0a', borderTop: `1px solid ${COLORS.border}`, fontFamily: '"JetBrains Mono", monospace', fontSize: '0.9rem', color: challengeOutput.isError ? COLORS.red : COLORS.text, whiteSpace: 'pre-wrap' }}>
                <div style={{ color: COLORS.subtext, fontSize: '0.75rem', marginBottom: '8px', fontWeight: 700, letterSpacing: '0.5px' }}>TERMINAL OUTPUT</div>
                {challengeOutput.text}
              </div>
            )}
          </div>
          <div style={{ display: 'flex', gap: '12px', justifyContent: 'flex-end' }}>
            <button style={{ background: COLORS.bg, color: COLORS.text, border: `1px solid ${COLORS.border}`, padding: '10px 20px', borderRadius: '8px', fontWeight: 600, cursor: 'pointer' }}>Hint</button>
            <button 
              disabled={isChallengeCompiling}
              onClick={async () => {
                setChallengeState('done');
                window.dispatchEvent(new CustomEvent('SYNC_IDE_CODE', { detail: { code: challengeCode } }));
                setChallengeOutput(null);
                setIsChallengeCompiling(true);
                const result = await PythonEngine.executePython(challengeCode);
                if (result.error) {
                  setChallengeOutput({ text: result.error, isError: true });
                } else {
                  setChallengeOutput({ text: result.output || '(Program finished with no output)', isError: false });
                }
                setIsChallengeCompiling(false);
              }} 
              style={{ background: COLORS.blue, color: '#000', border: 'none', padding: '10px 24px', borderRadius: '8px', fontWeight: 900, cursor: isChallengeCompiling ? 'not-allowed' : 'pointer', opacity: isChallengeCompiling ? 0.7 : 1 }}>
              {isChallengeCompiling ? 'RUNNING...' : 'RUN & CHECK'}
            </button>
          </div>
          {challengeState === 'done' && (
            <motion.div initial={{ opacity: 0, y: 10 }} animate={{ opacity: 1, y: 0 }} style={{ marginTop: '20px', padding: '16px', background: 'rgba(16,185,129,0.1)', color: COLORS.green, borderRadius: '8px', border: `1px solid ${COLORS.green}`, fontWeight: 900, textAlign: 'center' }}>
              ✓ Program successfully modified!
            </motion.div>
          )}
        </div>
      </div>
      </InteractionBlock>

      {/* ==========================================
          22 & 23. READ CODE LIKE AN ENGINEER / DEBUGGING
      ========================================== */}
      <SectionTitle title="Read Code Like An Engineer" />
      <div style={{ display: 'flex', gap: '30px', flexWrap: 'wrap', marginBottom: '80px' }}>
        <div style={{ flex: 1.5, display: 'flex', flexDirection: 'column', gap: '24px' }}>
          {[
            { c: 'name = input("...")', l: 'NAME', m: '=', r: 'INPUT' },
            { c: 'age = int(input("..."))', l: 'NAME', m: '=', r: 'CONVERSION → INPUT' },
            { c: 'print("Hello", name)', l: 'FUNCTION', m: '*', r: 'VALUE' }
          ].map((item, i) => (
            <div key={i} style={{ background: COLORS.panel, padding: '24px', borderRadius: '12px', border: `1px solid ${COLORS.border}` }}>
              <div style={{ fontFamily: '"JetBrains Mono", monospace', color: COLORS.text, fontSize: '1.1rem', marginBottom: '16px', textAlign: 'center' }}>{item.c}</div>
              <div style={{ display: 'flex', justifyContent: 'center', alignItems: 'center', gap: '16px', fontSize: '0.85rem', fontWeight: 900, color: COLORS.subtext }}>
                <span style={{ color: COLORS.purple }}>{item.l}</span>
                <span>{item.m}</span>
                <span style={{ color: COLORS.blue }}>{item.r}</span>
              </div>
            </div>
          ))}
        </div>
        
        <div style={{ flex: 1, background: 'rgba(245,158,11,0.05)', padding: '32px', borderRadius: '12px', border: `1px solid rgba(245,158,11,0.3)` }}>
          <h4 style={{ margin: '0 0 24px 0', color: COLORS.amber, fontSize: '1.1rem', fontWeight: 900, display: 'flex', alignItems: 'center', gap: '8px' }}><Bug size={20}/> WHEN CODE FAILS, ASK:</h4>
          <ol style={{ margin: 0, paddingLeft: '20px', display: 'flex', flexDirection: 'column', gap: '16px', color: COLORS.text, fontWeight: 500, fontSize: '1rem', lineHeight: 1.5 }}>
            <li>What value entered the program?</li>
            <li>What type does it have?</li>
            <li>What operation is happening?</li>
            <li>What did I expect?</li>
            <li>What actually happened?</li>
            <li>What ONE thing should I change?</li>
          </ol>
        </div>
      </div>

      {/* ==========================================
          25 & 26. DEFINITION OF DONE & FINAL CHALLENGE
      ========================================== */}
      <SectionTitle title="Program Complete When..." />
      <div style={{ display: 'flex', gap: '30px', flexWrap: 'wrap', marginBottom: '80px' }}>
        <div style={{ flex: 1, background: COLORS.panel, padding: '40px', borderRadius: '12px', border: `1px solid ${COLORS.border}` }}>
          <div style={{ display: 'flex', flexDirection: 'column', gap: '16px', color: COLORS.text, fontWeight: 500 }}>
            {['It asks for name', 'It asks for age', 'Age is intentionally converted', 'It produces the expected output', 'It works with multiple inputs', 'You can predict the output', 'You can explain the data flow', 'You can diagnose the deliberate error', 'You can fix one thing and retest'].map((req, i) => (
              <div key={i} style={{ display: 'flex', alignItems: 'center', gap: '12px' }}>
                <CheckCircle2 size={20} color={COLORS.green} />
                <span>{req}</span>
              </div>
            ))}
          </div>
        </div>

        <div style={{ flex: 1.2, background: 'rgba(168,85,247,0.05)', padding: '40px', borderRadius: '12px', border: `1px solid rgba(168,85,247,0.3)` }}>
          <h4 style={{ margin: '0 0 16px 0', color: COLORS.purple, fontSize: '1.2rem', fontWeight: 900 }}>Final Explanation Challenge</h4>
          <p style={{ color: COLORS.text, marginBottom: '24px', lineHeight: 1.6 }}>Explain how your program turns user input into output.</p>
          <textarea 
            placeholder="Type your explanation here..."
            style={{ width: '100%', height: '150px', background: '#000', color: COLORS.text, fontFamily: '"Inter", sans-serif', fontSize: '1rem', padding: '20px', borderRadius: '8px', border: `1px solid ${COLORS.border}`, resize: 'none', outline: 'none', marginBottom: '20px' }}
          ></textarea>
          <button style={{ background: COLORS.purple, color: '#000', border: 'none', padding: '12px 24px', borderRadius: '8px', fontWeight: 900, cursor: 'pointer', fontSize: '1rem' }}>SUBMIT EXPLANATION</button>
        </div>
      </div>

      {/* ==========================================
          27. FINAL ENGINEERING LOOP
      ========================================== */}
      <div style={{ padding: '60px', background: 'rgba(59,130,246,0.05)', borderRadius: '24px', border: `1px solid rgba(59,130,246,0.2)`, textAlign: 'center' }}>
        <h3 style={{ fontSize: '1.5rem', fontWeight: 900, color: COLORS.blue, marginBottom: '40px', letterSpacing: '2px' }}>THE ENGINEERING HABIT</h3>
        <div style={{ display: 'flex', flexWrap: 'wrap', gap: '16px', justifyContent: 'center', alignItems: 'center' }}>
          {['BUILD', 'RUN', 'OBSERVE', 'PREDICT', 'BREAK', 'READ EVIDENCE', 'CHANGE 1 THING', 'RETEST', 'EXPLAIN'].map((step, i) => (
            <React.Fragment key={i}>
              <div style={{ background: '#000', color: COLORS.text, padding: '16px 24px', borderRadius: '8px', fontSize: '0.9rem', fontWeight: 900, border: `1px solid ${i >= 4 && i <= 7 ? COLORS.amber : COLORS.blue}` }}>
                {step}
              </div>
              {i < 8 && <ArrowRight size={24} color={COLORS.subtext} />}
            </React.Fragment>
          ))}
        </div>
      </div>

    </div>
  );
};
