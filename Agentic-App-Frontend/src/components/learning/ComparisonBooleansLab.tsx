import React, { useState, useEffect } from 'react';
import { motion, AnimatePresence } from 'framer-motion';
import { Play, ArrowDown, ArrowRight, Terminal as TerminalIcon, CheckCircle2, XCircle, RefreshCw, Eye, Target, AlertTriangle, Activity } from 'lucide-react';

const COLORS = {
  blue: '#3b82f6', // value/variable
  green: '#10b981', // true/success
  amber: '#f59e0b', // operator/action
  purple: '#a855f7', // question/comparison
  red: '#f43f5e', // false/incorrect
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

const ComparisonBooleansLab = () => {
  const [step, setStep] = useState(0);

  // Playground State
  const [playA, setPlayA] = useState(22);
  const [playOp, setPlayOp] = useState('>=');
  const [playB, setPlayB] = useState(18);
  const [playHistory, setPlayHistory] = useState<{a:number, op:string, b:number, res:boolean}[]>([]);

  // Mini Challenge State
  const [challengeStep, setChallengeStep] = useState(0);
  
  // Interactive Change One Value State
  const [interactiveAge, setInteractiveAge] = useState(22);

  // Terminal States
  const [runAssign, setRunAssign] = useState(false);
  const [runCompare, setRunCompare] = useState(false);
  
  const [predictionSelected, setPredictionSelected] = useState<string | null>(null);
  const [runPrediction, setRunPrediction] = useState(false);

  return (
    <div style={{ maxWidth: '1000px', margin: '0 auto', fontFamily: '"Inter", sans-serif', color: COLORS.text }}>
      
      {/* 1. HERO */}
      <div style={{ textAlign: 'center', marginBottom: '24px', paddingTop: '10px', fontFamily: '"Inter", sans-serif' }}>
        <div className="text-[#94a3b8] text-sm font-extrabold tracking-widest mb-4 uppercase">
          SECTION 05
        </div>
        <h1 style={{ fontSize: '2.25rem', fontWeight: 900, letterSpacing: '-1.5px', marginTop: 0, marginBottom: '16px', color: '#f8fafc', lineHeight: 1.2, fontFamily: '"Inter", sans-serif' }}>
          Comparisons Produce Boolean Values
        </h1>
        <p style={{ fontSize: '1.1rem', color: COLORS.subtext, fontStyle: 'italic', maxWidth: '600px', margin: '0 auto', fontWeight: 500 }}>
          "Some Python expressions don't calculate a number. They answer a question."
        </p>
        
        <div style={{ marginTop: '30px', padding: '24px', background: COLORS.panel, borderRadius: '16px', border: `1px solid ${COLORS.border}`, maxWidth: '700px', margin: '30px auto 0 auto' }}>
          <p style={{ fontSize: '1.1rem', margin: '0 0 12px 0', lineHeight: 1.6, color: COLORS.subtext }}>
            When Python compares two values, the result is usually a Boolean: <strong style={{ color: COLORS.green }}>True</strong> or <strong style={{ color: COLORS.red }}>False</strong>.
          </p>
          
          <div style={{ background: COLORS.bg, padding: '24px', borderRadius: '12px', border: `1px solid ${COLORS.border}` }}>
            <div style={{ color: COLORS.purple, fontWeight: 800, letterSpacing: '1px', fontSize: '0.9rem', marginBottom: '8px' }}>QUESTION:</div>
            <div style={{ fontSize: '1.5rem', fontWeight: 800, marginBottom: '24px' }}>"Is 22 greater than 18?"</div>
            
            <div style={{ display: 'flex', alignItems: 'center', justifyContent: 'space-between', fontFamily: '"JetBrains Mono", monospace' }}>
              <div>
                <div style={{ color: COLORS.subtext, fontSize: '0.8rem', marginBottom: '4px' }}>PYTHON:</div>
                <div style={{ fontSize: '1.5rem', color: COLORS.blue, fontWeight: 800 }}>22 &gt; 18</div>
              </div>
              <ArrowRight size={24} color={COLORS.subtext} />
              <div style={{ textAlign: 'right' }}>
                <div style={{ color: COLORS.subtext, fontSize: '0.8rem', marginBottom: '4px' }}>ANSWER:</div>
                <div style={{ fontSize: '1.5rem', color: COLORS.green, fontWeight: 800 }}>True</div>
              </div>
            </div>
          </div>
        </div>
      </div>

      {/* 2. THE BIGGEST BEGINNER CONFUSION — `=` VS `==` */}
      <SectionTitle badge="CRITICAL DISTINCTION">The Biggest Beginner Confusion</SectionTitle>
      
      <div style={{ display: 'flex', gap: '20px', flexWrap: 'wrap', marginBottom: '80px' }}>
        
        {/* LEFT: = */}
        <div style={{ flex: 1, minWidth: '300px', background: COLORS.panel, borderRadius: '16px', border: `1px solid ${COLORS.border}`, padding: '40px', display: 'flex', flexDirection: 'column', alignItems: 'center' }}>
          <div style={{ fontSize: '4rem', fontFamily: '"JetBrains Mono", monospace', fontWeight: 900, color: COLORS.amber, marginBottom: '8px' }}>=</div>
          <div style={{ fontSize: '1.1rem', fontWeight: 800, letterSpacing: '2px', color: COLORS.text, marginBottom: '32px' }}>ASSIGNMENT</div>
          
          <div style={{ padding: '12px 24px', background: COLORS.bg, borderRadius: '8px', border: `1px solid ${COLORS.border}`, fontFamily: '"JetBrains Mono", monospace', fontSize: '1.1rem', fontWeight: 800, marginBottom: '32px' }}>
            age = 22
          </div>
          
          <div style={{ display: 'flex', flexDirection: 'column', alignItems: 'center', gap: '8px' }}>
            <div style={{ color: COLORS.blue, fontFamily: '"JetBrains Mono", monospace', fontSize: '1.1rem', fontWeight: 800 }}>age</div>
            <ArrowDown size={24} color={COLORS.subtext} />
            <div style={{ padding: '12px 32px', border: `2px dashed ${COLORS.blue}`, borderRadius: '12px', color: COLORS.text, fontSize: '1.5rem', fontFamily: '"JetBrains Mono", monospace', fontWeight: 800, background: 'rgba(59,130,246,0.1)' }}>
              22
            </div>
          </div>
          
          <div style={{ marginTop: '32px', textAlign: 'center', color: COLORS.subtext, fontSize: '1.1rem' }}>
            "Put the value <strong style={{ color: COLORS.text }}>22</strong> into the name <strong style={{ color: COLORS.text }}>age</strong>."
          </div>
        </div>

        {/* RIGHT: == */}
        <div style={{ flex: 1, minWidth: '300px', background: COLORS.panel, borderRadius: '16px', border: `1px solid ${COLORS.border}`, padding: '40px', display: 'flex', flexDirection: 'column', alignItems: 'center' }}>
          <div style={{ fontSize: '4rem', fontFamily: '"JetBrains Mono", monospace', fontWeight: 900, color: COLORS.purple, marginBottom: '8px' }}>==</div>
          <div style={{ fontSize: '1.1rem', fontWeight: 800, letterSpacing: '2px', color: COLORS.text, marginBottom: '32px' }}>COMPARISON</div>
          
          <div style={{ padding: '12px 24px', background: COLORS.bg, borderRadius: '8px', border: `1px solid ${COLORS.border}`, fontFamily: '"JetBrains Mono", monospace', fontSize: '1.1rem', fontWeight: 800, marginBottom: '32px' }}>
            age == 22
          </div>
          
          <div style={{ display: 'flex', flexDirection: 'column', alignItems: 'center', gap: '8px' }}>
            <div style={{ display: 'flex', alignItems: 'center', gap: '12px' }}>
              <div style={{ color: COLORS.blue, fontFamily: '"JetBrains Mono", monospace', fontSize: '1.1rem', fontWeight: 800 }}>age</div>
              <ArrowRight size={16} color={COLORS.subtext} />
              <div style={{ color: COLORS.text, fontSize: '1.1rem', fontFamily: '"JetBrains Mono", monospace', fontWeight: 800 }}>22</div>
            </div>
            
            <div style={{ color: COLORS.purple, fontWeight: 800, fontSize: '0.9rem', marginTop: '8px', marginBottom: '8px' }}>QUESTION:</div>
            <div style={{ textAlign: 'center', marginBottom: '24px', paddingTop: '10px', fontFamily: '"Inter", sans-serif' }}>"Is the value inside `age` equal to 22?"</div>
            
            <ArrowDown size={24} color={COLORS.subtext} />
            <div style={{ color: COLORS.green, fontSize: '1.5rem', fontFamily: '"JetBrains Mono", monospace', fontWeight: 800 }}>
              True
            </div>
          </div>
          
        </div>
      </div>

      {/* 3. ASSIGNMENT IS NOT A QUESTION (Animation) */}
      <div style={{ background: COLORS.bg, borderRadius: '16px', border: `1px solid ${COLORS.border}`, padding: '40px', display: 'flex', flexDirection: 'column', alignItems: 'center', marginBottom: '80px' }}>
        <h3 style={{ margin: '0 0 40px 0', color: COLORS.text, fontSize: '1.5rem' }}>Interactive Animation</h3>
        
        <div style={{ display: 'flex', gap: '40px', flexWrap: 'wrap', width: '100%' }}>
          
          <div style={{ flex: 1, display: 'flex', flexDirection: 'column', alignItems: 'center' }}>
            <div style={{ padding: '8px 16px', background: 'rgba(245,158,11,0.1)', color: COLORS.amber, borderRadius: '8px', fontWeight: 800, letterSpacing: '1px', fontSize: '0.9rem', marginBottom: '24px' }}>STORE A VALUE</div>
            <div style={{ fontFamily: '"JetBrains Mono", monospace', fontSize: '1.5rem', fontWeight: 800, marginBottom: '24px' }}>age = 22</div>
            
            <div style={{ height: '200px', display: 'flex', flexDirection: 'column', alignItems: 'center', justifyContent: 'center' }}>
              <motion.div 
                animate={{ y: [0, 80, 80], opacity: [1, 1, 0] }} 
                transition={{ duration: 2, repeat: Infinity, ease: "easeInOut" }}
                style={{ fontSize: '1.5rem', fontFamily: '"JetBrains Mono", monospace', fontWeight: 800, color: COLORS.text, zIndex: 2 }}
              >
                22
              </motion.div>
              <div style={{ marginTop: '20px', width: '120px', height: '60px', border: `2px solid ${COLORS.blue}`, borderTop: 'none', borderBottomLeftRadius: '12px', borderBottomRightRadius: '12px', display: 'flex', alignItems: 'flex-end', justifyContent: 'center', paddingBottom: '8px', position: 'relative' }}>
                <div style={{ position: 'absolute', top: '100%', marginTop: '8px', color: COLORS.blue, fontFamily: '"JetBrains Mono", monospace', fontWeight: 800 }}>age</div>
                <motion.div
                  animate={{ opacity: [0, 0, 1, 1] }}
                  transition={{ duration: 2, repeat: Infinity, ease: "easeInOut" }}
                  style={{ fontSize: '1.5rem', fontFamily: '"JetBrains Mono", monospace', fontWeight: 800, color: COLORS.blue }}
                >
                  22
                </motion.div>
              </div>
            </div>
          </div>
          
          <div style={{ width: '1px', background: COLORS.border }} />

          <div style={{ flex: 1, display: 'flex', flexDirection: 'column', alignItems: 'center' }}>
            <div style={{ padding: '8px 16px', background: 'rgba(168,85,247,0.1)', color: COLORS.purple, borderRadius: '8px', fontWeight: 800, letterSpacing: '1px', fontSize: '0.9rem', marginBottom: '24px' }}>ASK A QUESTION</div>
            <div style={{ fontFamily: '"JetBrains Mono", monospace', fontSize: '1.5rem', fontWeight: 800, marginBottom: '24px' }}>age == 22</div>
            
            <div style={{ height: '200px', display: 'flex', flexDirection: 'column', alignItems: 'center', justifyContent: 'center' }}>
              <div style={{ display: 'flex', alignItems: 'center', gap: '20px' }}>
                <div style={{ display: 'flex', flexDirection: 'column', alignItems: 'center' }}>
                   <div style={{ color: COLORS.blue, fontFamily: '"JetBrains Mono", monospace', fontWeight: 800 }}>age</div>
                   <div style={{ fontSize: '1.5rem', fontFamily: '"JetBrains Mono", monospace', fontWeight: 800, color: COLORS.blue }}>22</div>
                </div>
                
                <motion.div
                  animate={{ scale: [1, 1.1, 1] }}
                  transition={{ duration: 2, repeat: Infinity, ease: "easeInOut" }}
                  style={{ color: COLORS.purple, fontStyle: 'italic', fontWeight: 600, display: 'flex', flexDirection: 'column', alignItems: 'center' }}
                >
                  "Is this equal to 22?"
                  <ArrowDown size={20} style={{ marginTop: '8px' }} />
                </motion.div>
              </div>
              
              <motion.div
                animate={{ opacity: [0, 1, 1, 0] }}
                transition={{ duration: 2, repeat: Infinity, ease: "easeInOut" }}
                style={{ marginTop: '20px', padding: '12px 32px', background: 'rgba(16,185,129,0.1)', border: `2px solid ${COLORS.green}`, borderRadius: '12px', color: COLORS.green, fontSize: '1.5rem', fontFamily: '"JetBrains Mono", monospace', fontWeight: 800 }}
              >
                True
              </motion.div>
            </div>
          </div>

        </div>
      </div>

      {/* 4 & 5. PYTHON TERMINALS */}
      <SectionTitle badge="PROOF">Run It In Python</SectionTitle>
      <div style={{ display: 'flex', gap: '30px', flexWrap: 'wrap', marginBottom: '80px' }}>
        
        {/* Assignment Terminal */}
        <div style={{ flex: 1, minWidth: '300px', background: '#000', borderRadius: '12px', border: `1px solid ${COLORS.border}`, overflow: 'hidden', display: 'flex', flexDirection: 'column' }}>
          <div style={{ background: '#111', padding: '12px 20px', display: 'flex', justifyContent: 'space-between', alignItems: 'center', borderBottom: `1px solid ${COLORS.border}` }}>
            <div style={{ display: 'flex', alignItems: 'center', gap: '8px', color: COLORS.subtext, fontSize: '0.85rem', fontFamily: '"JetBrains Mono", monospace' }}>
              <TerminalIcon size={16} /> assign.py
            </div>
            <button 
              onClick={() => setRunAssign(true)}
              style={{ background: COLORS.bg, color: COLORS.text, border: `1px solid ${COLORS.border}`, padding: '6px 16px', borderRadius: '6px', fontSize: '0.9rem', fontWeight: 700, cursor: 'pointer', display: 'flex', alignItems: 'center', gap: '6px' }}
            >
              <Play size={14} /> Run
            </button>
          </div>
          <div style={{ padding: '24px', fontFamily: '"JetBrains Mono", monospace', fontSize: '1.1rem', color: '#e2e8f0', display: 'flex', flexDirection: 'column', gap: '8px', minHeight: '180px' }}>
            <div>age = <span style={{ color: COLORS.blue }}>22</span></div>
            <div><span style={{ color: COLORS.purple }}>print</span>(age)</div>
            
            {runAssign && (
              <motion.div initial={{ opacity: 0 }} animate={{ opacity: 1 }} style={{ marginTop: '20px', color: COLORS.subtext, fontSize: '1rem', display: 'flex', flexDirection: 'column', gap: '8px', borderTop: `1px dashed ${COLORS.border}`, paddingTop: '16px' }}>
                <div>$ python assign.py</div>
                <div style={{ color: COLORS.text }}>22</div>
                <div style={{ color: COLORS.subtext, fontStyle: 'italic', marginTop: '8px', fontSize: '0.9rem', fontFamily: '"Inter", sans-serif' }}>
                  The first line stores `22` in the name `age`.
                </div>
              </motion.div>
            )}
          </div>
        </div>

        {/* Comparison Terminal */}
        <div style={{ flex: 1, minWidth: '300px', background: '#000', borderRadius: '12px', border: `1px solid ${COLORS.border}`, overflow: 'hidden', display: 'flex', flexDirection: 'column', opacity: runAssign ? 1 : 0.4, pointerEvents: runAssign ? 'auto' : 'none', transition: 'opacity 0.3s' }}>
          <div style={{ background: '#111', padding: '12px 20px', display: 'flex', justifyContent: 'space-between', alignItems: 'center', borderBottom: `1px solid ${COLORS.border}` }}>
            <div style={{ display: 'flex', alignItems: 'center', gap: '8px', color: COLORS.subtext, fontSize: '0.85rem', fontFamily: '"JetBrains Mono", monospace' }}>
              <TerminalIcon size={16} /> compare.py
            </div>
            <button 
              onClick={() => setRunCompare(true)}
              style={{ background: COLORS.bg, color: COLORS.text, border: `1px solid ${COLORS.border}`, padding: '6px 16px', borderRadius: '6px', fontSize: '0.9rem', fontWeight: 700, cursor: 'pointer', display: 'flex', alignItems: 'center', gap: '6px' }}
            >
              <Play size={14} /> Run
            </button>
          </div>
          <div style={{ padding: '24px', fontFamily: '"JetBrains Mono", monospace', fontSize: '1.1rem', color: '#e2e8f0', display: 'flex', flexDirection: 'column', gap: '8px', minHeight: '180px' }}>
            <div>age = <span style={{ color: COLORS.blue }}>22</span></div>
            <div><span style={{ color: COLORS.purple }}>print</span>(age == <span style={{ color: COLORS.blue }}>22</span>)</div>
            <div><span style={{ color: COLORS.purple }}>print</span>(age == <span style={{ color: COLORS.blue }}>18</span>)</div>
            
            {runCompare && (
              <motion.div initial={{ opacity: 0 }} animate={{ opacity: 1 }} style={{ marginTop: '20px', color: COLORS.subtext, fontSize: '1rem', display: 'flex', flexDirection: 'column', gap: '8px', borderTop: `1px dashed ${COLORS.border}`, paddingTop: '16px' }}>
                <div>$ python compare.py</div>
                <div style={{ color: COLORS.green }}>True</div>
                <div style={{ color: COLORS.red }}>False</div>
                <div style={{ color: COLORS.subtext, fontStyle: 'italic', marginTop: '8px', fontSize: '0.9rem', fontFamily: '"Inter", sans-serif' }}>
                  The same variable can participate in different questions!
                </div>
              </motion.div>
            )}
          </div>
        </div>

      </div>

      {/* 6. VISUAL PYTHON ASKS A QUESTION */}
      <SectionTitle badge="EVALUATION">Visual: Python Asks A Question</SectionTitle>
      <div style={{ background: COLORS.panel, borderRadius: '16px', border: `1px solid ${COLORS.border}`, padding: '40px', display: 'flex', flexDirection: 'column', alignItems: 'center', marginBottom: '80px' }}>
        <div style={{ fontSize: '2rem', fontFamily: '"JetBrains Mono", monospace', fontWeight: 800, marginBottom: '24px' }}>age == 18</div>
        
        <div style={{ display: 'flex', gap: '20px', alignItems: 'center', marginBottom: '24px', width: '100%', maxWidth: '600px', justifyContent: 'space-between' }}>
          <div style={{ flex: 1, padding: '16px', background: COLORS.bg, borderRadius: '12px', border: `1px solid ${COLORS.border}`, textAlign: 'center' }}>
            <div style={{ color: COLORS.subtext, fontSize: '0.8rem', fontWeight: 800, letterSpacing: '1px', marginBottom: '8px' }}>LEFT VALUE</div>
            <div style={{ color: COLORS.blue, fontSize: '1.5rem', fontFamily: '"JetBrains Mono", monospace', fontWeight: 800 }}>age</div>
          </div>
          <div style={{ padding: '16px', background: 'rgba(168,85,247,0.1)', borderRadius: '12px', border: `1px solid ${COLORS.purple}`, textAlign: 'center' }}>
            <div style={{ color: COLORS.purple, fontSize: '0.8rem', fontWeight: 800, letterSpacing: '1px', marginBottom: '8px' }}>OPERATOR</div>
            <div style={{ color: COLORS.purple, fontSize: '1.5rem', fontFamily: '"JetBrains Mono", monospace', fontWeight: 800 }}>==</div>
          </div>
          <div style={{ flex: 1, padding: '16px', background: COLORS.bg, borderRadius: '12px', border: `1px solid ${COLORS.border}`, textAlign: 'center' }}>
            <div style={{ color: COLORS.subtext, fontSize: '0.8rem', fontWeight: 800, letterSpacing: '1px', marginBottom: '8px' }}>RIGHT VALUE</div>
            <div style={{ color: COLORS.blue, fontSize: '1.5rem', fontFamily: '"JetBrains Mono", monospace', fontWeight: 800 }}>18</div>
          </div>
        </div>

        <div style={{ display: 'flex', flexDirection: 'column', alignItems: 'center', gap: '16px' }}>
          <div style={{ display: 'flex', alignItems: 'center', gap: '12px' }}>
            <div style={{ color: COLORS.blue, fontFamily: '"JetBrains Mono", monospace', fontSize: '1.1rem', fontWeight: 800 }}>age</div>
            <ArrowRight size={16} color={COLORS.subtext} />
            <div style={{ color: COLORS.text, fontSize: '1.1rem', fontFamily: '"JetBrains Mono", monospace', fontWeight: 800 }}>22</div>
          </div>
          
          <div style={{ fontSize: '1.5rem', fontFamily: '"JetBrains Mono", monospace', fontWeight: 800, color: COLORS.text, margin: '16px 0' }}>
            22 == 18 ?
          </div>
          
          <ArrowDown size={24} color={COLORS.subtext} />
          
          <div style={{ padding: '16px 40px', background: 'rgba(244,63,94,0.1)', border: `2px solid ${COLORS.red}`, borderRadius: '12px', color: COLORS.red, fontSize: '2rem', fontFamily: '"JetBrains Mono", monospace', fontWeight: 800, marginTop: '16px' }}>
            False
          </div>
        </div>
      </div>

      {/* 7 & 8. BOOLEAN AS ACTUAL DATA & DAY 1 MENTAL MODEL */}
      <SectionTitle badge="THE MENTAL MODEL">Boolean Values as Actual Data</SectionTitle>
      <div style={{ display: 'flex', gap: '30px', flexWrap: 'wrap', marginBottom: '80px' }}>
        <div style={{ flex: 1, minWidth: '300px', background: COLORS.panel, borderRadius: '16px', border: `1px solid ${COLORS.border}`, padding: '40px' }}>
          <h3 style={{ margin: '0 0 12px 0', color: COLORS.text, fontSize: '1.1rem' }}>A Comparison Produces a Value</h3>
          <div style={{ fontSize: '1.5rem', fontFamily: '"JetBrains Mono", monospace', fontWeight: 800, marginBottom: '32px' }}>
            result = <span style={{ color: COLORS.purple }}>age &gt; 18</span>
          </div>
          
          <div style={{ display: 'flex', alignItems: 'flex-start', gap: '40px' }}>
            <div style={{ display: 'flex', flexDirection: 'column', alignItems: 'center', gap: '8px' }}>
              <div style={{ color: COLORS.blue, fontFamily: '"JetBrains Mono", monospace', fontWeight: 800 }}>age</div>
              <ArrowDown size={16} color={COLORS.subtext} />
              <div style={{ color: COLORS.text, fontFamily: '"JetBrains Mono", monospace', fontWeight: 800 }}>22</div>
              <div style={{ color: COLORS.purple, fontFamily: '"JetBrains Mono", monospace', fontWeight: 800, margin: '8px 0' }}>&gt;</div>
              <div style={{ color: COLORS.text, fontFamily: '"JetBrains Mono", monospace', fontWeight: 800 }}>18</div>
              <ArrowDown size={16} color={COLORS.subtext} />
              <div style={{ color: COLORS.green, fontFamily: '"JetBrains Mono", monospace', fontWeight: 800 }}>True</div>
            </div>
            
            <ArrowRight size={24} color={COLORS.subtext} style={{ marginTop: '60px' }} />
            
            <div style={{ display: 'flex', flexDirection: 'column', alignItems: 'center', gap: '8px', marginTop: '60px' }}>
              <div style={{ color: COLORS.blue, fontFamily: '"JetBrains Mono", monospace', fontWeight: 800 }}>result</div>
              <ArrowDown size={16} color={COLORS.subtext} />
              <div style={{ padding: '8px 16px', border: `2px dashed ${COLORS.green}`, borderRadius: '8px', color: COLORS.green, fontFamily: '"JetBrains Mono", monospace', fontWeight: 800, background: 'rgba(16,185,129,0.1)' }}>True</div>
            </div>
          </div>
          
          <p style={{ marginTop: '32px', color: COLORS.subtext, fontStyle: 'italic', lineHeight: 1.6 }}>
            "A comparison produces a value. That value can be stored in a variable, just like a number."
          </p>
        </div>

        <div style={{ flex: 1, minWidth: '300px', background: COLORS.panel, borderRadius: '16px', border: `1px solid ${COLORS.border}`, padding: '40px' }}>
          <h3 style={{ margin: '0 0 12px 0', color: COLORS.text, fontSize: '1.1rem' }}>Connecting to Day 1</h3>
          
          <div style={{ display: 'flex', gap: '40px' }}>
            <div style={{ flex: 1 }}>
              <div style={{ color: COLORS.subtext, fontSize: '0.8rem', fontWeight: 800, letterSpacing: '1px', marginBottom: '16px' }}>DAY 1</div>
              <div style={{ display: 'flex', flexDirection: 'column', alignItems: 'center', gap: '12px', fontWeight: 800, color: COLORS.text }}>
                <div>name</div>
                <ArrowDown size={16} color={COLORS.subtext} />
                <div>value</div>
                <ArrowDown size={16} color={COLORS.subtext} />
                <div>type</div>
              </div>
            </div>
            
            <div style={{ flex: 1 }}>
              <div style={{ color: COLORS.subtext, fontSize: '0.8rem', fontWeight: 800, letterSpacing: '1px', marginBottom: '16px' }}>TODAY</div>
              <div style={{ display: 'flex', flexDirection: 'column', alignItems: 'center', gap: '12px', fontWeight: 800, color: COLORS.text }}>
                <div>expression</div>
                <ArrowDown size={16} color={COLORS.subtext} />
                <div>result</div>
                <ArrowDown size={16} color={COLORS.subtext} />
                <div>value</div>
              </div>
            </div>
          </div>
          
          <div style={{ marginTop: '40px', padding: '24px', background: COLORS.bg, borderRadius: '12px', border: `1px solid ${COLORS.border}`, display: 'flex', flexDirection: 'column', alignItems: 'center', gap: '8px' }}>
             <div style={{ fontFamily: '"JetBrains Mono", monospace', fontSize: '1.1rem', fontWeight: 800 }}>type(<span style={{ color: COLORS.green }}>True</span>)</div>
             <ArrowDown size={16} color={COLORS.subtext} />
             <div style={{ color: COLORS.purple, fontFamily: '"JetBrains Mono", monospace', fontWeight: 800, fontSize: '1.1rem' }}>bool</div>
          </div>
        </div>
      </div>

      {/* 9. COMPARISON OPERATOR LAB */}
      <SectionTitle badge="REFERENCE">Comparison Operator Lab</SectionTitle>
      <div style={{ background: COLORS.panel, borderRadius: '16px', border: `1px solid ${COLORS.border}`, padding: '40px', marginBottom: '80px', display: 'grid', gridTemplateColumns: 'repeat(auto-fit, minmax(280px, 1fr))', gap: '24px' }}>
        {[
          { op: '>', q: 'Is 22 greater than 18?', res: true },
          { op: '<', q: 'Is 22 less than 18?', res: false },
          { op: '>=', q: 'Is 22 greater than or equal to 22?', res: true, expr: '22 >= 22' },
          { op: '<=', q: 'Is 22 less than or equal to 18?', res: false },
          { op: '==', q: 'Are they equal?', res: false },
          { op: '!=', q: 'Are they different?', res: true }
        ].map((item, i) => (
          <div key={i} style={{ background: COLORS.bg, padding: '24px', borderRadius: '12px', border: `1px solid ${COLORS.border}`, display: 'flex', flexDirection: 'column' }}>
            <div style={{ fontSize: '1.5rem', fontFamily: '"JetBrains Mono", monospace', fontWeight: 800, marginBottom: '16px', color: COLORS.amber }}>
              {item.expr || `22 ${item.op} 18`}
            </div>
            <div style={{ color: COLORS.subtext, fontStyle: 'italic', marginBottom: '16px', flex: 1 }}>
              "{item.q}"
            </div>
            <div style={{ display: 'flex', alignItems: 'center', gap: '8px', color: item.res ? COLORS.green : COLORS.red, fontWeight: 800, fontFamily: '"JetBrains Mono", monospace', fontSize: '1.1rem' }}>
              <ArrowRight size={16} /> {item.res ? 'True' : 'False'}
            </div>
          </div>
        ))}
      </div>

      {/* 10, 11, 22. INTERACTIVE COMPARISON MACHINE & PLAYGROUND */}
      <SectionTitle badge="LABORATORY">Interactive Comparison Machine</SectionTitle>
      <div style={{ background: COLORS.panel, borderRadius: '16px', border: `1px solid ${COLORS.border}`, padding: '40px', marginBottom: '80px' }}>
        
        <div style={{ display: 'flex', gap: '20px', alignItems: 'center', justifyContent: 'center', marginBottom: '24px', flexWrap: 'wrap' }}>
          <div style={{ display: 'flex', flexDirection: 'column', gap: '8px' }}>
            <label style={{ color: COLORS.subtext, fontSize: '0.8rem', fontWeight: 800, letterSpacing: '1px' }}>VALUE A</label>
            <input type="number" value={playA} onChange={(e) => setPlayA(Number(e.target.value))} style={{ padding: '12px', background: COLORS.bg, border: `1px solid ${COLORS.border}`, borderRadius: '8px', color: COLORS.text, fontSize: '1.5rem', fontFamily: '"JetBrains Mono", monospace', width: '100px', textAlign: 'center' }} />
          </div>
          
          <div style={{ display: 'flex', flexDirection: 'column', gap: '8px' }}>
            <label style={{ color: COLORS.subtext, fontSize: '0.8rem', fontWeight: 800, letterSpacing: '1px' }}>OPERATOR</label>
            <select value={playOp} onChange={(e) => setPlayOp(e.target.value)} style={{ padding: '12px', background: COLORS.bg, border: `1px solid ${COLORS.border}`, borderRadius: '8px', color: COLORS.amber, fontSize: '1.5rem', fontFamily: '"JetBrains Mono", monospace', outline: 'none' }}>
              <option value=">">&gt;</option>
              <option value="<">&lt;</option>
              <option value=">=">&gt;=</option>
              <option value="<=">&lt;=</option>
              <option value="==">==</option>
              <option value="!=">!=</option>
            </select>
          </div>

          <div style={{ display: 'flex', flexDirection: 'column', gap: '8px' }}>
            <label style={{ color: COLORS.subtext, fontSize: '0.8rem', fontWeight: 800, letterSpacing: '1px' }}>VALUE B</label>
            <input type="number" value={playB} onChange={(e) => setPlayB(Number(e.target.value))} style={{ padding: '12px', background: COLORS.bg, border: `1px solid ${COLORS.border}`, borderRadius: '8px', color: COLORS.text, fontSize: '1.5rem', fontFamily: '"JetBrains Mono", monospace', width: '100px', textAlign: 'center' }} />
          </div>
          
          <button 
            onClick={() => {
              let res = false;
              if (playOp === '>') res = playA > playB;
              if (playOp === '<') res = playA < playB;
              if (playOp === '>=') res = playA >= playB;
              if (playOp === '<=') res = playA <= playB;
              if (playOp === '==') res = playA === playB;
              if (playOp === '!=') res = playA !== playB;
              setPlayHistory([{a: playA, op: playOp, b: playB, res}, ...playHistory.slice(0, 4)]);
            }}
            style={{ padding: '16px 32px', background: COLORS.purple, color: '#fff', border: 'none', borderRadius: '8px', fontSize: '1.1rem', fontWeight: 700, cursor: 'pointer', marginTop: '22px' }}
          >
            COMPARE
          </button>
        </div>

        {playHistory.length > 0 && (
          <div style={{ display: 'flex', gap: '40px' }}>
            <div style={{ flex: 2, display: 'flex', flexDirection: 'column', alignItems: 'center', gap: '16px' }}>
              <div style={{ fontSize: '2.5rem', fontFamily: '"JetBrains Mono", monospace', fontWeight: 800, color: COLORS.text }}>
                {playHistory[0].a} <span style={{ color: COLORS.amber }}>{playHistory[0].op}</span> {playHistory[0].b}
              </div>
              <ArrowDown size={24} color={COLORS.subtext} />
              <div style={{ fontSize: '1.1rem', color: COLORS.subtext, fontStyle: 'italic' }}>
                {playHistory[0].op === '>' && `Compare if ${playHistory[0].a} is greater than ${playHistory[0].b}`}
                {playHistory[0].op === '<' && `Compare if ${playHistory[0].a} is less than ${playHistory[0].b}`}
                {playHistory[0].op === '>=' && `Compare if ${playHistory[0].a} is greater than or equal to ${playHistory[0].b}`}
                {playHistory[0].op === '<=' && `Compare if ${playHistory[0].a} is less than or equal to ${playHistory[0].b}`}
                {playHistory[0].op === '==' && `Compare if ${playHistory[0].a} is exactly equal to ${playHistory[0].b}`}
                {playHistory[0].op === '!=' && `Compare if ${playHistory[0].a} is not equal to ${playHistory[0].b}`}
              </div>
              <ArrowDown size={24} color={COLORS.subtext} />
              <div style={{ fontSize: '1.1rem', color: COLORS.text, fontWeight: 600 }}>
                {playHistory[0].a} is {playHistory[0].res ? '' : 'NOT '}
                {playHistory[0].op === '>' && `greater than`}
                {playHistory[0].op === '<' && `less than`}
                {playHistory[0].op === '>=' && `greater than or equal to`}
                {playHistory[0].op === '<=' && `less than or equal to`}
                {playHistory[0].op === '==' && `equal to`}
                {playHistory[0].op === '!=' && `different from`} {playHistory[0].b}
              </div>
              <ArrowDown size={24} color={COLORS.subtext} />
              <AnimatePresence mode="wait">
                <motion.div 
                  key={`${playHistory[0].a}${playHistory[0].op}${playHistory[0].b}`}
                  initial={{ scale: 0.8, opacity: 0 }} animate={{ scale: 1, opacity: 1 }}
                  style={{ padding: '16px 40px', background: playHistory[0].res ? 'rgba(16,185,129,0.1)' : 'rgba(244,63,94,0.1)', border: `2px solid ${playHistory[0].res ? COLORS.green : COLORS.red}`, borderRadius: '12px', color: playHistory[0].res ? COLORS.green : COLORS.red, fontSize: '2.5rem', fontFamily: '"JetBrains Mono", monospace', fontWeight: 800 }}
                >
                  {playHistory[0].res ? 'True' : 'False'}
                </motion.div>
              </AnimatePresence>
            </div>
            
            <div style={{ flex: 1, background: COLORS.bg, borderRadius: '12px', border: `1px solid ${COLORS.border}`, padding: '20px' }}>
              <div style={{ color: COLORS.subtext, fontSize: '0.8rem', fontWeight: 800, letterSpacing: '1px', marginBottom: '16px' }}>HISTORY</div>
              <div style={{ display: 'flex', flexDirection: 'column', gap: '12px' }}>
                {playHistory.map((h, i) => (
                  <div key={i} style={{ display: 'flex', justifyContent: 'space-between', alignItems: 'center', fontFamily: '"JetBrains Mono", monospace', opacity: i === 0 ? 1 : 0.5 }}>
                    <div>{h.a} {h.op} {h.b}</div>
                    <ArrowRight size={14} color={COLORS.subtext} />
                    <div style={{ color: h.res ? COLORS.green : COLORS.red, fontWeight: 800 }}>{h.res ? 'True' : 'False'}</div>
                  </div>
                ))}
              </div>
            </div>
          </div>
        )}
      </div>

      {/* 13 & 14. REAL WORLD EXAMPLES */}
      <SectionTitle badge="APPLICATIONS">Real-World Examples</SectionTitle>
      <div style={{ display: 'flex', gap: '30px', flexWrap: 'wrap', marginBottom: '80px' }}>
        
        {/* Driving Eligibility */}
        <div style={{ flex: 1, minWidth: '300px', background: COLORS.panel, borderRadius: '16px', border: `1px solid ${COLORS.border}`, padding: '40px' }}>
          <div style={{ display: 'flex', alignItems: 'center', gap: '8px', color: COLORS.purple, fontSize: '0.8rem', fontWeight: 800, letterSpacing: '1px', marginBottom: '24px' }}>
            <Activity size={16} /> DRIVING ELIGIBILITY CHECK
          </div>
          
          <div style={{ padding: '16px', background: COLORS.bg, borderRadius: '12px', border: `1px solid ${COLORS.border}`, marginBottom: '24px' }}>
             <div style={{ color: COLORS.subtext, fontSize: '0.9rem', marginBottom: '8px' }}>Input:</div>
             <div style={{ fontFamily: '"JetBrains Mono", monospace', fontSize: '1.1rem', fontWeight: 800 }}>age = <span style={{ color: COLORS.blue }}>22</span></div>
          </div>
          
          <div style={{ padding: '16px', background: 'rgba(59,130,246,0.1)', borderRadius: '12px', border: `1px solid ${COLORS.blue}`, marginBottom: '24px' }}>
             <div style={{ color: COLORS.blue, fontSize: '0.9rem', marginBottom: '8px' }}>Rule:</div>
             <div style={{ fontFamily: '"JetBrains Mono", monospace', fontSize: '1.1rem', fontWeight: 800 }}>age &gt;= <span style={{ color: COLORS.blue }}>18</span></div>
          </div>
          
          <div style={{ display: 'flex', flexDirection: 'column', alignItems: 'center', gap: '8px' }}>
            <div style={{ color: COLORS.text, fontStyle: 'italic', marginBottom: '8px' }}>"Is this person old enough?"</div>
            <div style={{ fontFamily: '"JetBrains Mono", monospace', fontSize: '1.1rem', fontWeight: 800 }}>22 &gt;= 18</div>
            <ArrowDown size={16} color={COLORS.subtext} />
            <div style={{ color: COLORS.green, fontFamily: '"JetBrains Mono", monospace', fontSize: '1.5rem', fontWeight: 800 }}>True</div>
            <ArrowDown size={16} color={COLORS.subtext} />
            <div style={{ fontFamily: '"JetBrains Mono", monospace', fontSize: '1.1rem', fontWeight: 800, marginTop: '8px' }}>eligible = <span style={{ color: COLORS.green }}>True</span></div>
          </div>
        </div>

        {/* Password Check */}
        <div style={{ flex: 1, minWidth: '300px', background: COLORS.panel, borderRadius: '16px', border: `1px solid ${COLORS.border}`, padding: '40px' }}>
          <div style={{ display: 'flex', alignItems: 'center', gap: '8px', color: COLORS.purple, fontSize: '0.8rem', fontWeight: 800, letterSpacing: '1px', marginBottom: '24px' }}>
            <Eye size={16} /> PASSWORD CHECK
          </div>
          
          <div style={{ padding: '16px', background: COLORS.bg, borderRadius: '12px', border: `1px solid ${COLORS.border}`, marginBottom: '12px' }}>
             <div style={{ color: COLORS.subtext, fontSize: '0.9rem', marginBottom: '8px' }}>Stored Password:</div>
             <div style={{ fontFamily: '"JetBrains Mono", monospace', fontSize: '1.1rem', fontWeight: 800, color: COLORS.blue }}>python123</div>
          </div>

          <div style={{ padding: '16px', background: COLORS.bg, borderRadius: '12px', border: `1px solid ${COLORS.border}`, marginBottom: '24px' }}>
             <div style={{ color: COLORS.subtext, fontSize: '0.9rem', marginBottom: '8px' }}>Entered Password:</div>
             <div style={{ fontFamily: '"JetBrains Mono", monospace', fontSize: '1.1rem', fontWeight: 800, color: COLORS.blue }}>python123</div>
          </div>
          
          <div style={{ display: 'flex', flexDirection: 'column', alignItems: 'center', gap: '8px' }}>
            <div style={{ color: COLORS.text, fontStyle: 'italic', marginBottom: '8px' }}>"Do they match?"</div>
            <div style={{ fontFamily: '"JetBrains Mono", monospace', fontSize: '1.1rem', fontWeight: 800 }}>
              <span style={{ color: COLORS.blue }}>python123</span> == <span style={{ color: COLORS.blue }}>python123</span>
            </div>
            <ArrowDown size={16} color={COLORS.subtext} />
            <div style={{ color: COLORS.green, fontFamily: '"JetBrains Mono", monospace', fontSize: '1.5rem', fontWeight: 800 }}>True</div>
          </div>
        </div>

      </div>

      {/* 15. INTERACTIVE "CHANGE ONE VALUE" */}
      <SectionTitle badge="INTERACTIVE">Change the Input</SectionTitle>
      <div style={{ background: COLORS.panel, borderRadius: '16px', border: `1px solid ${COLORS.border}`, padding: '40px', display: 'flex', flexDirection: 'column', alignItems: 'center', marginBottom: '80px' }}>
        
        <div style={{ fontSize: '1.1rem', color: COLORS.subtext, marginBottom: '24px', textAlign: 'center' }}>
          Change the value of `age` to see the evaluation change.
        </div>
        
        <div style={{ display: 'flex', gap: '20px', alignItems: 'center', marginBottom: '24px' }}>
          <div style={{ fontSize: '1.5rem', fontFamily: '"JetBrains Mono", monospace', fontWeight: 800 }}>age =</div>
          <input 
            type="number" 
            value={interactiveAge} 
            onChange={(e) => setInteractiveAge(Number(e.target.value))}
            style={{ padding: '12px', background: COLORS.bg, border: `2px solid ${COLORS.blue}`, borderRadius: '8px', color: COLORS.text, fontSize: '1.5rem', fontFamily: '"JetBrains Mono", monospace', width: '100px', textAlign: 'center' }} 
          />
        </div>
        
        <div style={{ padding: '24px', background: COLORS.bg, borderRadius: '12px', border: `1px solid ${COLORS.border}`, display: 'flex', flexDirection: 'column', alignItems: 'center', gap: '16px', width: '100%', maxWidth: '400px' }}>
          <div style={{ fontFamily: '"JetBrains Mono", monospace', fontSize: '1.5rem', fontWeight: 800, color: COLORS.purple }}>age &gt;= 18</div>
          <ArrowDown size={24} color={COLORS.subtext} />
          <div style={{ fontFamily: '"JetBrains Mono", monospace', fontSize: '1.5rem', fontWeight: 800 }}>{interactiveAge} &gt;= 18</div>
          <ArrowDown size={24} color={COLORS.subtext} />
          <AnimatePresence mode="wait">
            <motion.div 
              key={interactiveAge >= 18 ? 'true' : 'false'}
              initial={{ scale: 0.8, opacity: 0 }} animate={{ scale: 1, opacity: 1 }}
              style={{ color: interactiveAge >= 18 ? COLORS.green : COLORS.red, fontSize: '2.5rem', fontFamily: '"JetBrains Mono", monospace', fontWeight: 900 }}
            >
              {interactiveAge >= 18 ? 'True' : 'False'}
            </motion.div>
          </AnimatePresence>
        </div>
        
        <div style={{ marginTop: '24px', color: COLORS.subtext, fontStyle: 'italic', fontSize: '1.1rem' }}>
          "You changed the input, so the answer to the comparison changed."
        </div>
      </div>

      {/* 16 & 17. PREDICT BEFORE RUN & COMPARISON TRACE */}
      <SectionTitle badge="CHALLENGE">Predict Before Run</SectionTitle>
      <div style={{ display: 'flex', gap: '30px', flexWrap: 'wrap', marginBottom: '80px' }}>
        
        <div style={{ flex: 1, minWidth: '300px', background: COLORS.panel, borderRadius: '16px', border: `1px solid ${COLORS.border}`, padding: '40px' }}>
          <div style={{ padding: '24px', background: '#000', borderRadius: '12px', border: `1px solid ${COLORS.border}`, fontFamily: '"JetBrains Mono", monospace', fontSize: '1.1rem', color: '#e2e8f0', marginBottom: '24px' }}>
            <div>age = <span style={{ color: COLORS.blue }}>20</span></div>
            <br/>
            <div><span style={{ color: COLORS.purple }}>print</span>(age &gt; 18)</div>
            <div><span style={{ color: COLORS.purple }}>print</span>(age == 20)</div>
            <div><span style={{ color: COLORS.purple }}>print</span>(age &lt; 18)</div>
          </div>
          
          {!runPrediction ? (
            <div style={{ display: 'flex', flexDirection: 'column', gap: '16px' }}>
              <div style={{ color: COLORS.text, fontSize: '1.1rem', fontWeight: 600 }}>Predict the 3 outputs:</div>
              <div style={{ display: 'flex', flexDirection: 'column', gap: '8px' }}>
                {['True, True, False', 'True, False, False', 'False, True, False'].map((opt) => (
                  <button 
                    key={opt}
                    onClick={() => setPredictionSelected(opt)}
                    style={{ padding: '12px 24px', background: predictionSelected === opt ? 'rgba(168,85,247,0.2)' : COLORS.bg, border: `1px solid ${predictionSelected === opt ? COLORS.purple : COLORS.border}`, borderRadius: '8px', color: COLORS.text, fontSize: '1.1rem', fontFamily: '"JetBrains Mono", monospace', cursor: 'pointer', textAlign: 'left' }}
                  >
                    {opt}
                  </button>
                ))}
              </div>
              <button 
                onClick={() => setRunPrediction(true)}
                disabled={!predictionSelected}
                style={{ padding: '12px 24px', background: COLORS.green, color: '#000', border: 'none', borderRadius: '8px', fontSize: '1.1rem', fontWeight: 700, cursor: predictionSelected ? 'pointer' : 'not-allowed', marginTop: '16px', opacity: predictionSelected ? 1 : 0.5 }}
              >
                Run Code
              </button>
            </div>
          ) : (
            <div style={{ display: 'flex', gap: '20px' }}>
              <div style={{ flex: 1 }}>
                <div style={{ color: COLORS.subtext, fontSize: '0.8rem', fontWeight: 800, letterSpacing: '1px', marginBottom: '8px' }}>YOUR PREDICTION</div>
                <div style={{ padding: '16px', background: COLORS.bg, borderRadius: '8px', border: `1px solid ${COLORS.border}`, color: COLORS.text, fontFamily: '"JetBrains Mono", monospace' }}>
                  {predictionSelected?.split(', ').map((p,i) => <div key={i}>{p}</div>)}
                </div>
              </div>
              <div style={{ flex: 1 }}>
                <div style={{ color: COLORS.subtext, fontSize: '0.8rem', fontWeight: 800, letterSpacing: '1px', marginBottom: '8px' }}>PYTHON (TERMINAL)</div>
                <div style={{ padding: '16px', background: '#000', borderRadius: '8px', border: `1px solid ${COLORS.border}`, fontFamily: '"JetBrains Mono", monospace' }}>
                  <div style={{ color: COLORS.green }}>True</div>
                  <div style={{ color: COLORS.green }}>True</div>
                  <div style={{ color: COLORS.red }}>False</div>
                </div>
              </div>
            </div>
          )}
        </div>

        <div style={{ flex: 1, minWidth: '300px', background: COLORS.panel, borderRadius: '16px', border: `1px solid ${COLORS.border}`, padding: '40px', display: 'flex', flexDirection: 'column', alignItems: 'center' }}>
          <div style={{ display: 'flex', alignItems: 'center', gap: '8px', color: COLORS.purple, fontSize: '0.8rem', fontWeight: 800, letterSpacing: '1px', marginBottom: '24px' }}>
            <Target size={16} /> COMPARISON TRACE
          </div>
          
          <div style={{ display: 'flex', flexDirection: 'column', alignItems: 'center', gap: '12px' }}>
            <div style={{ color: COLORS.subtext, fontSize: '0.8rem', fontWeight: 800, letterSpacing: '1px' }}>SOURCE CODE</div>
            <div style={{ fontFamily: '"JetBrains Mono", monospace', fontSize: '1.1rem', fontWeight: 800 }}>age &gt; 18</div>
            
            <ArrowDown size={24} color={COLORS.subtext} />
            
            <div style={{ color: COLORS.subtext, fontSize: '0.8rem', fontWeight: 800, letterSpacing: '1px' }}>LOOK UP VALUE</div>
            <div style={{ fontFamily: '"JetBrains Mono", monospace', fontSize: '1.1rem', fontWeight: 800, color: COLORS.blue }}>age → 22</div>

            <ArrowDown size={24} color={COLORS.subtext} />
            
            <div style={{ color: COLORS.subtext, fontSize: '0.8rem', fontWeight: 800, letterSpacing: '1px' }}>COMPARISON</div>
            <div style={{ fontFamily: '"JetBrains Mono", monospace', fontSize: '1.1rem', fontWeight: 800 }}>22 &gt; 18</div>

            <ArrowDown size={24} color={COLORS.subtext} />
            
            <div style={{ color: COLORS.subtext, fontSize: '0.8rem', fontWeight: 800, letterSpacing: '1px' }}>QUESTION ANSWER</div>
            <div style={{ padding: '8px 24px', background: 'rgba(16,185,129,0.1)', border: `2px solid ${COLORS.green}`, borderRadius: '12px', color: COLORS.green, fontSize: '1.5rem', fontFamily: '"JetBrains Mono", monospace', fontWeight: 800 }}>
              True
            </div>
          </div>
        </div>
      </div>

      {/* 19. TYPE INSPECTION & 20. COMMON MISTAKE */}
      <SectionTitle badge="DEEP DIVE">Types and Common Mistakes</SectionTitle>
      <div style={{ display: 'flex', gap: '30px', flexWrap: 'wrap', marginBottom: '80px' }}>
        
        <div style={{ flex: 1, minWidth: '300px', background: COLORS.panel, borderRadius: '16px', border: `1px solid ${COLORS.border}`, padding: '40px' }}>
          <h3 style={{ margin: '0 0 12px 0', color: COLORS.text, fontSize: '1.1rem' }}>Type Inspection</h3>
          <div style={{ padding: '24px', background: '#000', borderRadius: '12px', border: `1px solid ${COLORS.border}`, fontFamily: '"JetBrains Mono", monospace', fontSize: '1.1rem', color: '#e2e8f0', marginBottom: '24px' }}>
            <div>age = <span style={{ color: COLORS.blue }}>22</span></div>
            <div>result = age &gt; <span style={{ color: COLORS.blue }}>18</span></div>
            <br/>
            <div><span style={{ color: COLORS.purple }}>print</span>(result)</div>
            <div><span style={{ color: COLORS.purple }}>print</span>(<span style={{ color: COLORS.purple }}>type</span>(result))</div>
          </div>
          <div style={{ padding: '16px', background: 'rgba(59,130,246,0.1)', border: `1px solid ${COLORS.blue}`, borderRadius: '8px', fontFamily: '"JetBrains Mono", monospace', fontSize: '1.1rem' }}>
            <div style={{ color: COLORS.green }}>True</div>
            <div style={{ color: COLORS.text }}>&lt;class 'bool'&gt;</div>
          </div>
          <p style={{ marginTop: '24px', color: COLORS.subtext, fontStyle: 'italic', lineHeight: 1.6 }}>
            "The comparison produced a Boolean value, and Python identifies that value as type `bool`."
          </p>
        </div>

        <div style={{ flex: 1, minWidth: '300px', background: 'rgba(244,63,94,0.05)', borderRadius: '16px', border: `1px solid rgba(244,63,94,0.2)`, padding: '40px' }}>
          <div style={{ display: 'flex', alignItems: 'center', gap: '8px', color: COLORS.red, fontSize: '0.9rem', fontWeight: 800, letterSpacing: '1px', marginBottom: '24px' }}>
            <AlertTriangle size={18} /> COMMON MISTAKE
          </div>
          
          <div style={{ marginBottom: '32px' }}>
            <div style={{ color: COLORS.red, fontWeight: 800, marginBottom: '8px' }}>BAD:</div>
            <div style={{ padding: '16px', background: '#000', borderRadius: '8px', border: `1px solid ${COLORS.red}`, fontFamily: '"JetBrains Mono", monospace', fontSize: '1.1rem', color: '#e2e8f0' }}>
              <div>age = <span style={{ color: COLORS.blue }}>18</span></div>
              <div style={{ color: COLORS.red, textDecoration: 'underline wavy' }}><span style={{ color: COLORS.purple }}>print</span>(age = <span style={{ color: COLORS.blue }}>18</span>)</div>
            </div>
            <div style={{ color: COLORS.subtext, fontSize: '0.9rem', marginTop: '8px' }}>`=` is used for assignment. It is not the comparison operator.</div>
          </div>

          <div>
            <div style={{ color: COLORS.green, fontWeight: 800, marginBottom: '8px' }}>CORRECT:</div>
            <div style={{ padding: '16px', background: '#000', borderRadius: '8px', border: `1px solid ${COLORS.green}`, fontFamily: '"JetBrains Mono", monospace', fontSize: '1.1rem', color: '#e2e8f0' }}>
              <div><span style={{ color: COLORS.purple }}>print</span>(age == <span style={{ color: COLORS.blue }}>18</span>)</div>
            </div>
            <div style={{ padding: '12px', background: 'rgba(16,185,129,0.1)', color: COLORS.green, fontFamily: '"JetBrains Mono", monospace', marginTop: '8px', borderRadius: '8px' }}>True</div>
          </div>
        </div>

      </div>

      {/* 23. MINI CHALLENGE */}
      <SectionTitle badge="QUIZ">Mini Challenge</SectionTitle>
      <div style={{ background: COLORS.panel, borderRadius: '16px', border: `1px solid ${COLORS.border}`, padding: '40px', display: 'flex', flexDirection: 'column', alignItems: 'center', marginBottom: '80px' }}>
        <div style={{ fontSize: '2rem', fontFamily: '"JetBrains Mono", monospace', fontWeight: 800, marginBottom: '24px' }}>x = 15</div>
        <div style={{ fontSize: '1.1rem', color: COLORS.text, marginBottom: '24px' }}>What does each expression produce?</div>
        
        {challengeStep === 0 ? (
          <button 
            onClick={() => setChallengeStep(1)}
            style={{ padding: '16px 32px', background: COLORS.purple, color: '#fff', border: 'none', borderRadius: '8px', fontSize: '1.1rem', fontWeight: 700, cursor: 'pointer' }}
          >
            Reveal Answers
          </button>
        ) : (
          <div style={{ display: 'grid', gridTemplateColumns: '1fr 1fr', gap: '20px', width: '100%', maxWidth: '600px' }}>
            <div style={{ padding: '16px', background: COLORS.bg, borderRadius: '8px', border: `1px solid ${COLORS.border}`, display: 'flex', justifyContent: 'space-between', alignItems: 'center' }}>
              <div style={{ fontFamily: '"JetBrains Mono", monospace', fontSize: '1.1rem', fontWeight: 800 }}>x &gt; 10</div>
              <div style={{ color: COLORS.green, fontFamily: '"JetBrains Mono", monospace', fontWeight: 800 }}>True</div>
            </div>
            <div style={{ padding: '16px', background: COLORS.bg, borderRadius: '8px', border: `1px solid ${COLORS.border}`, display: 'flex', justifyContent: 'space-between', alignItems: 'center' }}>
              <div style={{ fontFamily: '"JetBrains Mono", monospace', fontSize: '1.1rem', fontWeight: 800 }}>x == 15</div>
              <div style={{ color: COLORS.green, fontFamily: '"JetBrains Mono", monospace', fontWeight: 800 }}>True</div>
            </div>
            <div style={{ padding: '16px', background: COLORS.bg, borderRadius: '8px', border: `1px solid ${COLORS.border}`, display: 'flex', justifyContent: 'space-between', alignItems: 'center' }}>
              <div style={{ fontFamily: '"JetBrains Mono", monospace', fontSize: '1.1rem', fontWeight: 800 }}>x &lt; 5</div>
              <div style={{ color: COLORS.red, fontFamily: '"JetBrains Mono", monospace', fontWeight: 800 }}>False</div>
            </div>
            <div style={{ padding: '16px', background: COLORS.bg, borderRadius: '8px', border: `1px solid ${COLORS.border}`, display: 'flex', justifyContent: 'space-between', alignItems: 'center' }}>
              <div style={{ fontFamily: '"JetBrains Mono", monospace', fontSize: '1.1rem', fontWeight: 800 }}>x != 15</div>
              <div style={{ color: COLORS.red, fontFamily: '"JetBrains Mono", monospace', fontWeight: 800 }}>False</div>
            </div>
          </div>
        )}
      </div>

      {/* 24. FINAL MENTAL MODEL & 26. REFLECTION */}
      <SectionTitle badge="SUMMARY">Final Mental Model</SectionTitle>
      <div style={{ background: 'linear-gradient(180deg, #18181b 0%, #09090b 100%)', borderRadius: '24px', border: `1px solid rgba(168,85,247,0.3)`, padding: '60px 40px', display: 'flex', flexDirection: 'column', alignItems: 'center', boxShadow: '0 20px 60px rgba(0,0,0,0.5)', marginBottom: '80px' }}>
        
        <div style={{ fontSize: '1.5rem', fontWeight: 800, color: COLORS.purple, marginBottom: '24px', letterSpacing: '2px' }}>PYTHON COMPARISON</div>
        
        <div style={{ display: 'flex', flexDirection: 'column', alignItems: 'center', gap: '16px', fontFamily: '"JetBrains Mono", monospace', fontSize: '1.1rem', fontWeight: 800, color: COLORS.text }}>
          <div style={{ padding: '12px 24px', background: COLORS.bg, border: `2px solid ${COLORS.border}`, borderRadius: '8px' }}>age &gt; 18</div>
          <ArrowDown size={20} color={COLORS.subtext} />
          
          <div style={{ color: COLORS.subtext, fontSize: '0.8rem', letterSpacing: '1px' }}>LOOK UP VALUE</div>
          <div style={{ padding: '12px 24px', background: 'rgba(59,130,246,0.1)', border: `2px solid ${COLORS.blue}`, borderRadius: '8px', color: COLORS.blue }}>age → 22</div>
          <ArrowDown size={20} color={COLORS.subtext} />
          
          <div style={{ padding: '12px 24px', background: COLORS.bg, border: `2px solid ${COLORS.border}`, borderRadius: '8px' }}>22 &gt; 18</div>
          <ArrowDown size={20} color={COLORS.subtext} />
          
          <div style={{ color: COLORS.purple, fontSize: '0.8rem', letterSpacing: '1px' }}>ASK QUESTION</div>
          <div style={{ padding: '12px 24px', background: 'rgba(16,185,129,0.1)', border: `2px solid ${COLORS.green}`, borderRadius: '8px', color: COLORS.green, fontSize: '1.5rem' }}>True</div>
          <ArrowDown size={20} color={COLORS.subtext} />
          
          <div style={{ padding: '12px 24px', background: COLORS.bg, border: `1px dashed ${COLORS.subtext}`, borderRadius: '8px', color: COLORS.subtext }}>bool value</div>
        </div>

        <div style={{ display: 'flex', gap: '16px', flexWrap: 'wrap', justifyContent: 'center', marginTop: '60px', width: '100%' }}>
          <div style={{ flex: 1, minWidth: '200px', background: COLORS.bg, padding: '24px', borderRadius: '12px', border: `1px solid ${COLORS.border}` }}>
            <h4 style={{ color: COLORS.purple, fontSize: '0.9rem', fontWeight: 800, letterSpacing: '1px', marginBottom: '16px' }}>RULE 1</h4>
            <div style={{ fontSize: '1.1rem', color: COLORS.text }}>`<span style={{ color: COLORS.amber }}>=</span>` assigns a value.</div>
          </div>
          <div style={{ flex: 1, minWidth: '200px', background: COLORS.bg, padding: '24px', borderRadius: '12px', border: `1px solid ${COLORS.border}` }}>
            <h4 style={{ color: COLORS.purple, fontSize: '0.9rem', fontWeight: 800, letterSpacing: '1px', marginBottom: '16px' }}>RULE 2</h4>
            <div style={{ fontSize: '1.1rem', color: COLORS.text }}>Comparison operators ask questions.</div>
          </div>
          <div style={{ flex: 1, minWidth: '200px', background: COLORS.bg, padding: '24px', borderRadius: '12px', border: `1px solid ${COLORS.border}` }}>
            <h4 style={{ color: COLORS.purple, fontSize: '0.9rem', fontWeight: 800, letterSpacing: '1px', marginBottom: '16px' }}>RULE 3</h4>
            <div style={{ fontSize: '1.1rem', color: COLORS.text }}>Comparisons produce Boolean values: <strong style={{ color: COLORS.green }}>True</strong> / <strong style={{ color: COLORS.red }}>False</strong></div>
          </div>
        </div>

        <div style={{ width: '100%', maxWidth: '600px', marginTop: '60px', background: '#000', padding: '30px', borderRadius: '16px', border: `1px solid ${COLORS.purple}` }}>
          <div style={{ fontSize: '1.1rem', marginBottom: '16px', textAlign: 'center', fontWeight: 600 }}>
            If `=` stores a value, what is `==` asking Python to do?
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

    </div>
  );
};

export default ComparisonBooleansLab;
