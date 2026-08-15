import React, { useState } from 'react';
import { motion, AnimatePresence } from 'framer-motion';
import { 
  Terminal as TerminalIcon, Play, ArrowRight, ArrowDown, CheckCircle2, 
  Settings, Layers, Database, HelpCircle, XCircle, ChevronDown, ChevronRight, Activity, 
  RotateCcw, MousePointer2, FileCode2
} from 'lucide-react';

const COLORS = {
  blue: '#3b82f6', // Input / values / str
  cyan: '#06b6d4', // Numeric value / float / int
  green: '#10b981', // Success / Output
  amber: '#f59e0b', // Calculation / Operation
  purple: '#a855f7', // Concept / Python function
  red: '#f43f5e', // Bug / fail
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
    <h2 style={{ fontSize: '2rem', fontWeight: 900, margin: 0, color: COLORS.text, letterSpacing: '-0.5px' }}>
      {children}
    </h2>
  </div>
);

export const CheckoutDataTraceLab = () => {
  const [step, setStep] = useState(0);
  const maxSteps = 9; // 0 to 9 (10 states total)
  
  const [traceVar, setTraceVar] = useState<'price' | 'quantity'>('price');
  
  // Challenge State
  const [dragOrder, setDragOrder] = useState<number[]>([]);
  const [challengeResult, setChallengeResult] = useState<'waiting' | 'pass' | 'fail'>('waiting');

  const handleNext = () => setStep(prev => Math.min(prev + 1, maxSteps));
  const handlePrev = () => setStep(prev => Math.max(prev - 1, 0));
  const handleReset = () => setStep(0);

  const getVarState = (varName: string) => {
    if (varName === 'price') return step >= 4 ? { val: '299.0', type: 'float' } : null;
    if (varName === 'quantity') return step >= 5 ? { val: '2', type: 'int' } : null;
    if (varName === 'subtotal') return step >= 7 ? { val: '598.0', type: 'float' } : null;
    return null;
  };

  return (
    <div style={{ maxWidth: '1000px', margin: '0 auto', fontFamily: '"Inter", sans-serif', color: COLORS.text, paddingBottom: '120px', zoom: 0.9 }}>
      
      {/* 1. SECTION HERO */}
      <div style={{ textAlign: 'center', marginBottom: '40px', paddingTop: '20px' }}>
        <div style={{ color: COLORS.subtext, fontSize: '0.85rem', fontWeight: 900, letterSpacing: '2px', marginBottom: '16px', textTransform: 'uppercase' }}>
          SECTION 07
        </div>
        <h1 style={{ fontSize: '3rem', fontWeight: 900, letterSpacing: '-1.5px', marginTop: 0, marginBottom: '24px', color: '#f8fafc', lineHeight: 1.1 }}>
          Trace One <span style={{ color: COLORS.cyan }}>Calculation</span>
        </h1>
        <p style={{ fontSize: '1.25rem', color: COLORS.subtext, fontStyle: 'italic', maxWidth: '650px', margin: '0 auto', fontWeight: 500, marginBottom: '24px' }}>
          "Follow one value from the moment the user enters it to the final result."
        </p>
        <p style={{ fontSize: '1.1rem', color: COLORS.text, maxWidth: '700px', margin: '0 auto', lineHeight: 1.6, marginBottom: '40px' }}>
          Programs do not magically produce results. Data moves through a sequence of transformations.
        </p>

        {/* Hero Pipeline */}
        <div style={{ display: 'flex', justifyContent: 'center', gap: '8px', flexWrap: 'wrap', opacity: 0.8 }}>
          {["INPUT", "CONVERT", "STORE", "CALCULATE", "RESULT", "OUTPUT"].map((st, i, arr) => (
            <React.Fragment key={st}>
              <div style={{ background: COLORS.panel, padding: '8px 16px', borderRadius: '8px', border: `1px solid ${COLORS.border}`, fontSize: '0.8rem', fontWeight: 900, letterSpacing: '1px', color: COLORS.subtext }}>
                {st}
              </div>
              {i < arr.length - 1 && <ArrowRight size={16} color={COLORS.subtext} style={{ alignSelf: 'center' }} />}
            </React.Fragment>
          ))}
        </div>
      </div>

      <div style={{ background: 'rgba(6,182,212,0.05)', border: `1px solid rgba(6,182,212,0.3)`, padding: '24px', borderRadius: '16px', textAlign: 'center', marginBottom: '80px' }}>
        <div style={{ color: COLORS.cyan, fontWeight: 900, fontSize: '1.2rem', marginBottom: '8px' }}>TEACHING GOAL</div>
        <div style={{ fontSize: '1.1rem', color: COLORS.text, fontWeight: 800 }}>"Follow the number 299 through the entire checkout program."</div>
      </div>

      {/* CORE TRACE LAB */}
      <SectionTitle badge="DATA PIPELINE">Live Data Trace Lab</SectionTitle>
      
      <div style={{ display: 'flex', gap: '40px', flexWrap: 'wrap', marginBottom: '80px' }}>
        
        {/* Left Col: Step Engine */}
        <div style={{ flex: 1.5, minWidth: '400px', display: 'flex', flexDirection: 'column', gap: '24px' }}>
          
          {/* Main Visual Window */}
          <div style={{ background: '#000', borderRadius: '16px', border: `1px solid ${COLORS.border}`, height: '400px', display: 'flex', flexDirection: 'column', alignItems: 'center', justifyContent: 'center', padding: '40px', position: 'relative', overflow: 'hidden' }}>
            <AnimatePresence mode="wait">
              {step === 0 && (
                <motion.div key="s0" initial={{ opacity: 0 }} animate={{ opacity: 1 }} exit={{ opacity: 0 }} style={{ textAlign: 'center' }}>
                  <div style={{ color: COLORS.subtext, fontSize: '1.2rem', fontWeight: 900, marginBottom: '24px' }}>Waiting for user input...</div>
                  <TerminalIcon size={48} color={COLORS.border} />
                </motion.div>
              )}
              {step === 1 && (
                <motion.div key="s1" initial={{ opacity: 0, y: 20 }} animate={{ opacity: 1, y: 0 }} exit={{ opacity: 0, y: -20 }} style={{ textAlign: 'center', display: 'flex', flexDirection: 'column', alignItems: 'center' }}>
                  <div style={{ background: 'rgba(59,130,246,0.1)', color: COLORS.blue, border: `1px solid ${COLORS.blue}`, padding: '16px 32px', borderRadius: '12px', fontSize: '2rem', fontFamily: '"JetBrains Mono", monospace', fontWeight: 900 }}>
                    "299"
                  </div>
                  <div style={{ color: COLORS.subtext, fontWeight: 800, marginTop: '16px', letterSpacing: '1px' }}>TYPE: str</div>
                </motion.div>
              )}
              {step === 2 && (
                <motion.div key="s2" initial={{ opacity: 0, y: 20 }} animate={{ opacity: 1, y: 0 }} exit={{ opacity: 0, y: -20 }} style={{ textAlign: 'center', display: 'flex', flexDirection: 'column', alignItems: 'center' }}>
                  <div style={{ display: 'flex', alignItems: 'center', gap: '24px', fontFamily: '"JetBrains Mono", monospace', fontWeight: 900 }}>
                    <div style={{ color: COLORS.blue, fontSize: '1.5rem' }}>"299"</div>
                    <ArrowRight color={COLORS.subtext} />
                    <div style={{ background: 'rgba(168,85,247,0.1)', color: COLORS.purple, padding: '8px 16px', borderRadius: '8px', border: `1px solid ${COLORS.purple}`, fontSize: '1.5rem' }}>float()</div>
                    <ArrowRight color={COLORS.subtext} />
                    <div style={{ color: COLORS.cyan, fontSize: '2rem' }}>299.0</div>
                  </div>
                </motion.div>
              )}
              {step === 3 && (
                <motion.div key="s3" initial={{ opacity: 0, y: 20 }} animate={{ opacity: 1, y: 0 }} exit={{ opacity: 0, y: -20 }} style={{ textAlign: 'center', display: 'flex', flexDirection: 'column', alignItems: 'center' }}>
                  <div style={{ background: COLORS.panel, border: `2px solid ${COLORS.cyan}`, borderRadius: '12px', padding: '24px', width: '200px' }}>
                    <div style={{ color: COLORS.subtext, fontWeight: 900, marginBottom: '16px', fontSize: '0.9rem' }}>VARIABLE</div>
                    <div style={{ fontFamily: '"JetBrains Mono", monospace', fontSize: '1.5rem', fontWeight: 900, color: COLORS.text, marginBottom: '8px' }}>price</div>
                    <div style={{ borderTop: `1px dashed ${COLORS.border}`, margin: '12px 0' }} />
                    <div style={{ fontFamily: '"JetBrains Mono", monospace', fontSize: '2rem', fontWeight: 900, color: COLORS.cyan }}>299.0</div>
                    <div style={{ color: COLORS.subtext, fontSize: '0.8rem', marginTop: '8px' }}>float</div>
                  </div>
                </motion.div>
              )}
              {step === 4 && (
                <motion.div key="s4" initial={{ opacity: 0, scale: 0.9 }} animate={{ opacity: 1, scale: 1 }} exit={{ opacity: 0 }} style={{ textAlign: 'center', display: 'flex', flexDirection: 'column', alignItems: 'center' }}>
                  <div style={{ display: 'flex', gap: '40px', alignItems: 'flex-start' }}>
                    <div style={{ textAlign: 'center' }}>
                      <div style={{ color: COLORS.text, fontWeight: 900, fontFamily: '"JetBrains Mono", monospace' }}>price</div>
                      <div style={{ color: COLORS.cyan, fontSize: '1.5rem', fontWeight: 900, fontFamily: '"JetBrains Mono", monospace', marginTop: '8px' }}>299.0</div>
                    </div>
                    <div style={{ fontSize: '3rem', color: COLORS.subtext, marginTop: '10px' }}>×</div>
                    <div style={{ textAlign: 'center' }}>
                      <div style={{ color: COLORS.text, fontWeight: 900, fontFamily: '"JetBrains Mono", monospace' }}>quantity</div>
                      <div style={{ color: COLORS.cyan, fontSize: '1.5rem', fontWeight: 900, fontFamily: '"JetBrains Mono", monospace', marginTop: '8px' }}>2</div>
                    </div>
                  </div>
                  <div style={{ marginTop: '24px', color: COLORS.subtext, fontWeight: 800 }}>Evaluating Expression...</div>
                </motion.div>
              )}
              {step === 5 && (
                <motion.div key="s5" initial={{ opacity: 0, scale: 1.1 }} animate={{ opacity: 1, scale: 1 }} exit={{ opacity: 0 }} style={{ textAlign: 'center', display: 'flex', flexDirection: 'column', alignItems: 'center' }}>
                  <div style={{ background: 'rgba(245,158,11,0.1)', border: `2px solid ${COLORS.amber}`, borderRadius: '50%', width: '150px', height: '150px', display: 'flex', alignItems: 'center', justifyContent: 'center', flexDirection: 'column' }}>
                    <div style={{ fontSize: '0.9rem', color: COLORS.amber, fontWeight: 900, marginBottom: '8px' }}>RESULT</div>
                    <div style={{ fontFamily: '"JetBrains Mono", monospace', fontSize: '2.5rem', fontWeight: 900, color: COLORS.text }}>598.0</div>
                  </div>
                </motion.div>
              )}
              {step === 6 && (
                <motion.div key="s6" initial={{ opacity: 0, y: 20 }} animate={{ opacity: 1, y: 0 }} exit={{ opacity: 0, y: -20 }} style={{ textAlign: 'center', display: 'flex', flexDirection: 'column', alignItems: 'center' }}>
                  <div style={{ background: COLORS.panel, border: `2px solid ${COLORS.amber}`, borderRadius: '12px', padding: '24px', width: '200px' }}>
                    <div style={{ color: COLORS.subtext, fontWeight: 900, marginBottom: '16px', fontSize: '0.9rem' }}>VARIABLE</div>
                    <div style={{ fontFamily: '"JetBrains Mono", monospace', fontSize: '1.5rem', fontWeight: 900, color: COLORS.text, marginBottom: '8px' }}>subtotal</div>
                    <div style={{ borderTop: `1px dashed ${COLORS.border}`, margin: '12px 0' }} />
                    <div style={{ fontFamily: '"JetBrains Mono", monospace', fontSize: '2rem', fontWeight: 900, color: COLORS.amber }}>598.0</div>
                    <div style={{ color: COLORS.subtext, fontSize: '0.8rem', marginTop: '8px' }}>float</div>
                  </div>
                </motion.div>
              )}
              {step >= 7 && (
                <motion.div key="s7" initial={{ opacity: 0, y: 20 }} animate={{ opacity: 1, y: 0 }} exit={{ opacity: 0, y: -20 }} style={{ textAlign: 'center', display: 'flex', flexDirection: 'column', alignItems: 'center' }}>
                  <div style={{ display: 'flex', alignItems: 'center', gap: '24px', fontFamily: '"JetBrains Mono", monospace', fontWeight: 900 }}>
                    <div style={{ color: COLORS.amber, fontSize: '1.5rem' }}>598.0</div>
                    <ArrowRight color={COLORS.subtext} />
                    <div style={{ background: 'rgba(168,85,247,0.1)', color: COLORS.purple, padding: '8px 16px', borderRadius: '8px', border: `1px solid ${COLORS.purple}`, fontSize: '1.5rem' }}>print()</div>
                    <ArrowRight color={COLORS.subtext} />
                    <div style={{ color: COLORS.green, fontSize: '2rem' }}>OUTPUT</div>
                  </div>
                </motion.div>
              )}
            </AnimatePresence>
          </div>

          {/* Controls */}
          <div style={{ display: 'flex', justifyContent: 'space-between', alignItems: 'center', background: COLORS.panel, padding: '16px 24px', borderRadius: '16px', border: `1px solid ${COLORS.border}` }}>
            <button onClick={handlePrev} disabled={step === 0} style={{ display: 'flex', alignItems: 'center', gap: '8px', background: 'transparent', color: step === 0 ? COLORS.border : COLORS.text, border: 'none', cursor: step === 0 ? 'not-allowed' : 'pointer', fontWeight: 900 }}>
              <ArrowRight size={18} style={{ transform: 'rotate(180deg)' }} /> PREV
            </button>
            <div style={{ fontWeight: 900, color: COLORS.subtext }}>
              STEP {step} / {maxSteps}
            </div>
            <button onClick={handleNext} disabled={step === maxSteps} style={{ display: 'flex', alignItems: 'center', gap: '8px', background: 'transparent', color: step === maxSteps ? COLORS.border : COLORS.purple, border: 'none', cursor: step === maxSteps ? 'not-allowed' : 'pointer', fontWeight: 900 }}>
              NEXT <ArrowRight size={18} />
            </button>
          </div>

          {/* Explanation Panel */}
          <div style={{ background: 'rgba(168,85,247,0.05)', border: `1px solid rgba(168,85,247,0.2)`, padding: '24px', borderRadius: '12px', minHeight: '120px' }}>
            <div style={{ color: COLORS.purple, fontWeight: 900, marginBottom: '8px', fontSize: '0.9rem' }}>WHAT CHANGED?</div>
            <div style={{ color: COLORS.text, fontSize: '1.1rem', lineHeight: 1.6 }}>
              {step === 0 && "The program is waiting. Data has not entered the system yet."}
              {step === 1 && "User entered 299. Python's input() function receives this as a text string. The quotes denote it is text, not a number."}
              {step === 2 && "The float() function processes the string '299' and returns the numeric value 299.0. The underlying type transformed."}
              {step === 3 && "The value 299.0 is assigned to the variable label 'price'. It is now stored in memory."}
              {step === 4 && "Python fetches the value of 'price' (299.0) and 'quantity' (2) and prepares to multiply them."}
              {step === 5 && "The multiplication operation produces a completely new piece of data: the float 598.0."}
              {step === 6 && "The new result (598.0) is assigned to a new variable called 'subtotal'."}
              {step >= 7 && "The print() function takes the value stored in subtotal and sends a text representation to the terminal screen."}
            </div>
          </div>
        </div>

        {/* Right Col: Code & State */}
        <div style={{ flex: 1, minWidth: '300px', display: 'flex', flexDirection: 'column', gap: '24px' }}>
          
          <div style={{ background: '#000', borderRadius: '16px', border: `1px solid ${COLORS.border}`, overflow: 'hidden' }}>
            <div style={{ background: '#111', padding: '12px 16px', display: 'flex', alignItems: 'center', gap: '8px', color: COLORS.subtext, fontSize: '0.8rem', fontFamily: '"JetBrains Mono", monospace', borderBottom: `1px solid ${COLORS.border}` }}>
              <FileCode2 size={14} /> checkout.py
            </div>
            <div style={{ padding: '24px', fontFamily: '"JetBrains Mono", monospace', fontSize: '0.9rem', color: '#e2e8f0', lineHeight: 1.8 }}>
              <div style={{ background: step >= 1 && step <= 3 ? 'rgba(59,130,246,0.15)' : 'transparent', padding: '2px 8px', borderRadius: '4px', borderLeft: step >= 1 && step <= 3 ? `2px solid ${COLORS.blue}` : '2px solid transparent' }}>
                price = float(input("Price: "))
              </div>
              <div style={{ background: step === 4 ? 'rgba(59,130,246,0.15)' : 'transparent', padding: '2px 8px', borderRadius: '4px', borderLeft: step === 4 ? `2px solid ${COLORS.blue}` : '2px solid transparent' }}>
                quantity = int(input("Quantity: "))
              </div>
              <br/>
              <div style={{ background: step >= 5 && step <= 6 ? 'rgba(245,158,11,0.15)' : 'transparent', padding: '2px 8px', borderRadius: '4px', borderLeft: step >= 5 && step <= 6 ? `2px solid ${COLORS.amber}` : '2px solid transparent' }}>
                subtotal = price * quantity
              </div>
              <br/>
              <div style={{ background: step >= 7 ? 'rgba(16,185,129,0.15)' : 'transparent', padding: '2px 8px', borderRadius: '4px', borderLeft: step >= 7 ? `2px solid ${COLORS.green}` : '2px solid transparent' }}>
                print(subtotal)
              </div>
            </div>
          </div>

          <div style={{ background: COLORS.panel, borderRadius: '16px', border: `1px solid ${COLORS.border}`, padding: '24px', flex: 1 }}>
            <div style={{ fontSize: '0.8rem', fontWeight: 900, color: COLORS.subtext, letterSpacing: '2px', marginBottom: '24px', display: 'flex', alignItems: 'center', gap: '8px' }}>
              <Database size={16} /> RUNTIME STATE
            </div>
            
            <div style={{ display: 'flex', flexDirection: 'column', gap: '16px' }}>
              {[
                { name: 'price', varState: getVarState('price') },
                { name: 'quantity', varState: getVarState('quantity') },
                { name: 'subtotal', varState: getVarState('subtotal') },
              ].map((v, i) => (
                <div key={i} style={{ display: 'flex', justifyContent: 'space-between', alignItems: 'center', paddingBottom: '12px', borderBottom: `1px dashed ${COLORS.border}` }}>
                  <span style={{ fontFamily: '"JetBrains Mono", monospace', fontWeight: 800, color: COLORS.text }}>{v.name}</span>
                  <div style={{ textAlign: 'right' }}>
                    <div style={{ fontFamily: '"JetBrains Mono", monospace', fontWeight: 900, color: v.varState ? COLORS.cyan : COLORS.subtext }}>{v.varState ? v.varState.val : '—'}</div>
                    {v.varState && <div style={{ fontSize: '0.75rem', color: COLORS.subtext }}>{v.varState.type}</div>}
                  </div>
                </div>
              ))}
            </div>
          </div>

        </div>
      </div>

      {/* 12. COMPLETE DATA JOURNEY */}
      <SectionTitle badge="SUMMARY">Complete Data Journey</SectionTitle>
      <div style={{ background: '#000', borderRadius: '24px', border: `1px solid ${COLORS.border}`, padding: '40px', marginBottom: '80px', display: 'flex', flexDirection: 'column', alignItems: 'center' }}>
        <div style={{ display: 'flex', flexDirection: 'column', alignItems: 'center', gap: '12px' }}>
          
          <div style={{ background: COLORS.panel, padding: '16px 24px', borderRadius: '12px', border: `1px solid ${COLORS.border}`, textAlign: 'center' }}>
            <div style={{ fontFamily: '"JetBrains Mono", monospace', fontSize: '1.5rem', fontWeight: 900 }}>299</div>
            <div style={{ fontSize: '0.8rem', color: COLORS.subtext, fontWeight: 800 }}>USER INPUT</div>
          </div>
          
          <ArrowDown color={COLORS.subtext} />
          
          <div style={{ background: 'rgba(59,130,246,0.1)', padding: '16px 24px', borderRadius: '12px', border: `1px solid ${COLORS.blue}`, textAlign: 'center' }}>
            <div style={{ fontFamily: '"JetBrains Mono", monospace', fontSize: '1.5rem', fontWeight: 900, color: COLORS.blue }}>"299"</div>
            <div style={{ fontSize: '0.8rem', color: COLORS.subtext, fontWeight: 800 }}>str</div>
          </div>

          <ArrowDown color={COLORS.subtext} />

          <div style={{ background: 'rgba(6,182,212,0.1)', padding: '16px 24px', borderRadius: '12px', border: `1px solid ${COLORS.cyan}`, textAlign: 'center' }}>
            <div style={{ fontFamily: '"JetBrains Mono", monospace', fontSize: '1.5rem', fontWeight: 900, color: COLORS.cyan }}>299.0</div>
            <div style={{ fontSize: '0.8rem', color: COLORS.subtext, fontWeight: 800 }}>float (Stored in `price`)</div>
          </div>

          <ArrowDown color={COLORS.subtext} />

          <div style={{ background: 'rgba(245,158,11,0.1)', padding: '16px 24px', borderRadius: '12px', border: `1px solid ${COLORS.amber}`, textAlign: 'center' }}>
            <div style={{ fontFamily: '"JetBrains Mono", monospace', fontSize: '1.5rem', fontWeight: 900, color: COLORS.amber }}>598.0</div>
            <div style={{ fontSize: '0.8rem', color: COLORS.subtext, fontWeight: 800 }}>299.0 × 2 (Stored in `subtotal`)</div>
          </div>

          <ArrowDown color={COLORS.subtext} />

          <div style={{ background: 'rgba(16,185,129,0.1)', padding: '16px 24px', borderRadius: '12px', border: `1px solid ${COLORS.green}`, textAlign: 'center' }}>
            <div style={{ fontFamily: '"JetBrains Mono", monospace', fontSize: '1.5rem', fontWeight: 900, color: COLORS.green }}>598.0</div>
            <div style={{ fontSize: '0.8rem', color: COLORS.subtext, fontWeight: 800 }}>TERMINAL OUTPUT</div>
          </div>

        </div>
      </div>

      {/* 23. COMPARE GOOD VS BROKEN TRACE */}
      <SectionTitle badge="DEBUGGING">Compare Traces</SectionTitle>
      <p style={{ fontSize: '1.1rem', color: COLORS.text, marginBottom: '32px', textAlign: 'center', maxWidth: '700px', margin: '0 auto 40px auto' }}>
        What happens if we forget to convert the input? Look at how the data trace changes when `float()` is missing.
      </p>

      <div style={{ display: 'flex', gap: '40px', flexWrap: 'wrap', marginBottom: '80px' }}>
        
        {/* Working Trace */}
        <div style={{ flex: 1, background: 'rgba(16,185,129,0.05)', borderRadius: '16px', border: `1px solid rgba(16,185,129,0.2)`, padding: '30px', textAlign: 'center' }}>
          <div style={{ color: COLORS.green, fontWeight: 900, letterSpacing: '1px', marginBottom: '24px' }}>WORKING PROGRAM</div>
          <div style={{ display: 'flex', flexDirection: 'column', gap: '12px', alignItems: 'center' }}>
            <div style={{ fontFamily: '"JetBrains Mono", monospace', fontWeight: 900, color: COLORS.blue }}>"299"</div>
            <ArrowDown size={16} color={COLORS.border} />
            <div style={{ background: 'rgba(16,185,129,0.2)', padding: '4px 12px', borderRadius: '4px', fontWeight: 900, border: `1px solid ${COLORS.green}` }}>float()</div>
            <ArrowDown size={16} color={COLORS.border} />
            <div style={{ fontFamily: '"JetBrains Mono", monospace', fontWeight: 900, color: COLORS.cyan }}>299.0</div>
            <ArrowDown size={16} color={COLORS.border} />
            <div style={{ fontFamily: '"JetBrains Mono", monospace', fontWeight: 900, color: COLORS.amber }}>299.0 × 2</div>
            <ArrowDown size={16} color={COLORS.border} />
            <div style={{ fontFamily: '"JetBrains Mono", monospace', fontWeight: 900, fontSize: '1.2rem', color: COLORS.green }}>598.0</div>
          </div>
        </div>

        {/* Broken Trace */}
        <div style={{ flex: 1, background: 'rgba(244,63,94,0.05)', borderRadius: '16px', border: `1px solid rgba(244,63,94,0.2)`, padding: '30px', textAlign: 'center' }}>
          <div style={{ color: COLORS.red, fontWeight: 900, letterSpacing: '1px', marginBottom: '24px' }}>BROKEN PROGRAM</div>
          <div style={{ display: 'flex', flexDirection: 'column', gap: '12px', alignItems: 'center' }}>
            <div style={{ fontFamily: '"JetBrains Mono", monospace', fontWeight: 900, color: COLORS.blue }}>"299"</div>
            <ArrowDown size={16} color={COLORS.border} />
            <div style={{ background: 'rgba(244,63,94,0.2)', padding: '4px 12px', borderRadius: '4px', fontWeight: 900, color: COLORS.red, border: `1px solid ${COLORS.red}` }}>NO CONVERSION</div>
            <ArrowDown size={16} color={COLORS.border} />
            <div style={{ fontFamily: '"JetBrains Mono", monospace', fontWeight: 900, color: COLORS.blue }}>"299"</div>
            <ArrowDown size={16} color={COLORS.border} />
            <div style={{ fontFamily: '"JetBrains Mono", monospace', fontWeight: 900, color: COLORS.amber }}>"299" × 2</div>
            <ArrowDown size={16} color={COLORS.border} />
            <div style={{ fontFamily: '"JetBrains Mono", monospace', fontWeight: 900, fontSize: '1.2rem', color: COLORS.red }}>"299299"</div>
          </div>
        </div>

      </div>

      {/* 26. FINAL MENTAL MODEL */}
      <div style={{ background: COLORS.panel, borderRadius: '24px', border: `1px solid ${COLORS.border}`, padding: '60px 40px', textAlign: 'center' }}>
        <h2 style={{ fontSize: '2.5rem', fontWeight: 900, color: COLORS.text, marginBottom: '24px' }}>DON'T JUST READ CODE.</h2>
        <h2 style={{ fontSize: '2rem', fontWeight: 900, color: COLORS.purple, marginBottom: '40px' }}>TRACE THE DATA.</h2>
        <div style={{ display: 'flex', justifyContent: 'center', gap: '16px', flexWrap: 'wrap', marginBottom: '40px' }}>
          {["INPUT", "CONVERT", "STORE", "CALCULATE", "RESULT", "OUTPUT"].map((step, i, arr) => (
            <React.Fragment key={step}>
              <div style={{ background: COLORS.bg, padding: '12px 24px', borderRadius: '8px', border: `1px solid ${COLORS.border}`, fontSize: '1rem', fontWeight: 900, color: COLORS.cyan }}>
                {step}
              </div>
              {i < arr.length - 1 && <ArrowRight size={24} color={COLORS.subtext} style={{ alignSelf: 'center' }} />}
            </React.Fragment>
          ))}
        </div>
        <div style={{ color: COLORS.subtext, fontSize: '1.2rem', fontWeight: 800, marginTop: '32px' }}>
          "Follow the data, and the program becomes easier to understand."
        </div>
      </div>

    </div>
  );
};
