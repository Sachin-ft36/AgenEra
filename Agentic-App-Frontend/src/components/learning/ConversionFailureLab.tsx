import React, { useState, useEffect } from 'react';
import { motion, AnimatePresence } from 'framer-motion';
import { 
  Play, ArrowRight, ArrowDown, CheckCircle2, XCircle, 
  Terminal as TerminalIcon, Search, AlertCircle, RefreshCw
} from 'lucide-react';

const COLORS = {
  blue: '#3b82f6', // source/input
  cyan: '#06b6d4', // current value/float
  green: '#10b981', // success/int
  amber: '#f59e0b', // diagnosis
  purple: '#a855f7', // conversion
  red: '#f43f5e', // failure
  bg: '#09090b',
  panel: '#18181b',
  text: '#f8fafc',
  subtext: '#94a3b8',
  border: '#27272a',
};

const SectionTitle = ({ children, badge }: { children: React.ReactNode, badge?: string }) => (
  <div style={{ margin: '80px 0 30px 0' }}>
    {badge && (
      <span style={{ display: 'inline-block', background: 'rgba(245,158,11,0.1)', color: COLORS.amber, padding: '4px 12px', borderRadius: '4px', fontSize: '0.75rem', fontWeight: 800, letterSpacing: '1px', textTransform: 'uppercase', marginBottom: '12px', border: `1px solid rgba(245,158,11,0.3)` }}>
        {badge}
      </span>
    )}
    <h2 style={{ fontSize: '2rem', fontWeight: 800, margin: 0, color: COLORS.text, letterSpacing: '-0.5px' }}>
      {children}
    </h2>
  </div>
);

const Terminal = ({ title, children, glowColor }: { title: string, children: React.ReactNode, glowColor?: string }) => (
  <div style={{ background: '#000', borderRadius: '12px', border: `1px solid ${glowColor ? glowColor : COLORS.border}`, overflow: 'hidden', width: '100%', boxShadow: glowColor ? `0 0 20px ${glowColor}20` : 'none', transition: 'all 0.3s' }}>
    <div style={{ background: '#111', padding: '8px 16px', display: 'flex', alignItems: 'center', gap: '8px', borderBottom: `1px solid ${glowColor ? glowColor : COLORS.border}`, color: COLORS.subtext, fontSize: '0.8rem', fontFamily: '"JetBrains Mono", monospace' }}>
      <TerminalIcon size={14} /> {title}
    </div>
    <div style={{ padding: '24px', fontFamily: '"JetBrains Mono", monospace', fontSize: '1.1rem', color: '#e2e8f0', lineHeight: 1.6 }}>
      {children}
    </div>
  </div>
);

const MemoryBlock = ({ name, value, typeLabel, color = COLORS.text, glow = false }: { name?: string, value: string, typeLabel?: string, color?: string, glow?: boolean }) => (
  <div style={{ border: `1px solid ${glow ? color : COLORS.border}`, borderRadius: '12px', overflow: 'hidden', background: glow ? `rgba(${color === COLORS.green ? '16,185,129' : color === COLORS.purple ? '168,85,247' : color === COLORS.blue ? '59,130,246' : color === COLORS.red ? '244,63,94' : '6,182,212'}, 0.05)` : COLORS.bg, minWidth: '140px', boxShadow: glow ? `0 0 20px ${color}20` : 'none', transition: 'all 0.3s' }}>
    {name && (
      <div style={{ padding: '8px', background: 'rgba(255,255,255,0.02)', borderBottom: `1px solid ${glow ? color : COLORS.border}`, color: COLORS.subtext, fontSize: '0.9rem', fontFamily: '"JetBrains Mono", monospace', fontWeight: 800, textAlign: 'center' }}>
        {name}
      </div>
    )}
    <div style={{ padding: '20px', textAlign: 'center', color: color, fontSize: '1.5rem', fontFamily: '"JetBrains Mono", monospace', fontWeight: 900 }}>
      {value}
    </div>
    {typeLabel && (
      <div style={{ padding: '4px', background: color, color: '#000', fontSize: '0.8rem', fontFamily: '"JetBrains Mono", monospace', fontWeight: 900, textAlign: 'center' }}>
        {typeLabel}
      </div>
    )}
  </div>
);

const TypeWriter = ({ text, onComplete }: { text: string, onComplete?: () => void }) => {
  const [displayed, setDisplayed] = useState('');
  useEffect(() => {
    let i = 0;
    const interval = setInterval(() => {
      setDisplayed(text.slice(0, i + 1));
      i++;
      if (i >= text.length) {
        clearInterval(interval);
        if (onComplete) onComplete();
      }
    }, 100);
    return () => clearInterval(interval);
  }, [text]);
  return <span>{displayed}</span>;
};

const ConversionFailureLab = () => {
  // Debugger state
  const [step, setStep] = useState(0);

  // Prediction Challenge 1
  const [p1Ans, setP1Ans] = useState<string | null>(null);
  const [p1Ran, setP1Ran] = useState(false);

  // Prediction Challenge 2
  const [p2Ans, setP2Ans] = useState<string | null>(null);
  const [p2Ran, setP2Ran] = useState(false);
  
  // Prediction Challenge 3
  const [p3Ans, setP3Ans] = useState<string | null>(null);
  const [p3Ran, setP3Ran] = useState(false);

  // Mini Diagnosis 1
  const [d1Ans, setD1Ans] = useState<string | null>(null);

  // Mini Diagnosis 2
  const [d2Ans, setD2Ans] = useState<string | null>(null);

  // Break the program sandbox
  const [sbInput, setSbInput] = useState('');
  const [sbState, setSbState] = useState<'idle'|'running'|'done'>('idle');

  // Final Lab
  const [flInputs, setFlInputs] = useState(Array(6).fill(''));
  
  return (
    <div style={{ maxWidth: '1000px', margin: '0 auto', fontFamily: '"Inter", sans-serif', color: COLORS.text, paddingBottom: '120px' }}>
      
      {/* 1. SECTION HERO */}
      <div style={{ textAlign: 'center', marginBottom: '24px', paddingTop: '10px', fontFamily: '"Inter", sans-serif' }}>
        <div className="text-[#94a3b8] text-sm font-extrabold tracking-widest mb-4 uppercase">
          SECTION 03
        </div>
        <h1 style={{ fontSize: '2.25rem', fontWeight: 900, letterSpacing: '-1.5px', marginTop: 0, marginBottom: '16px', color: '#f8fafc', lineHeight: 1.2, fontFamily: '"Inter", sans-serif' }}>
          Break-It: <span style={{ color: COLORS.red }}>Conversion Failure</span>
        </h1>
        <p style={{ fontSize: '1.1rem', color: COLORS.subtext, fontStyle: 'italic', maxWidth: '700px', margin: '0 auto', fontWeight: 600, marginBottom: '24px' }}>
          "When conversion fails, don't panic. Trace what Python received and what you asked it to create."
        </p>
        <p style={{ fontSize: '1.1rem', marginBottom: '24px' }}>
          Python can convert text into a number only when the text represents a valid number.
        </p>

        <div style={{ display: 'flex', gap: '40px', justifyContent: 'center' }}>
          <div style={{ background: COLORS.panel, borderRadius: '16px', border: `1px solid ${COLORS.green}`, padding: '40px', flex: 1, display: 'flex', flexDirection: 'column', alignItems: 'center' }}>
             <div style={{ color: COLORS.green, fontWeight: 900, letterSpacing: '2px', marginBottom: '24px' }}>VALID</div>
             <div style={{ fontFamily: '"JetBrains Mono", monospace', fontSize: '2rem', fontWeight: 900, color: COLORS.blue }}>"22"</div>
             <ArrowDown size={24} color={COLORS.subtext} style={{ margin: '16px 0' }} />
             <div style={{ fontFamily: '"JetBrains Mono", monospace', fontSize: '1.5rem', fontWeight: 800, color: COLORS.purple }}>int()</div>
             <ArrowDown size={24} color={COLORS.subtext} style={{ margin: '16px 0' }} />
             <div style={{ fontFamily: '"JetBrains Mono", monospace', fontSize: '2.5rem', fontWeight: 900, color: COLORS.green }}>22</div>
          </div>
          <div style={{ background: COLORS.panel, borderRadius: '16px', border: `1px solid ${COLORS.red}`, padding: '40px', flex: 1, display: 'flex', flexDirection: 'column', alignItems: 'center' }}>
             <div style={{ color: COLORS.red, fontWeight: 900, letterSpacing: '2px', marginBottom: '24px' }}>INVALID</div>
             <div style={{ fontFamily: '"JetBrains Mono", monospace', fontSize: '2rem', fontWeight: 900, color: COLORS.blue }}>"twenty two"</div>
             <ArrowDown size={24} color={COLORS.subtext} style={{ margin: '16px 0' }} />
             <div style={{ fontFamily: '"JetBrains Mono", monospace', fontSize: '1.5rem', fontWeight: 800, color: COLORS.purple }}>int()</div>
             <ArrowDown size={24} color={COLORS.subtext} style={{ margin: '16px 0' }} />
             <div style={{ fontFamily: '"JetBrains Mono", monospace', fontSize: '2rem', fontWeight: 900, color: COLORS.red }}>ValueError</div>
          </div>
        </div>
      </div>

      {/* 2 - 9 & 15. THE DEBUGGER EXPERIENCE (Merged for interactivity) */}
      <SectionTitle badge="INTERACTIVE">Trace the Exact Failure Point</SectionTitle>
      
      <div style={{ background: COLORS.panel, borderRadius: '24px', border: `1px solid ${COLORS.border}`, padding: '40px', marginBottom: '80px' }}>
        
        <div style={{ display: 'flex', justifyContent: 'space-between', alignItems: 'center', marginBottom: '32px', borderBottom: `1px solid ${COLORS.border}`, paddingBottom: '24px' }}>
           <div style={{ display: 'flex', gap: '16px' }}>
              <button onClick={() => setStep(Math.max(1, step - 1))} disabled={step <= 1} style={{ padding: '8px 16px', background: COLORS.bg, border: `1px solid ${COLORS.border}`, color: COLORS.text, borderRadius: '8px', cursor: step <= 1 ? 'not-allowed' : 'pointer', fontWeight: 800 }}>Previous Step</button>
              <button onClick={() => setStep(Math.min(7, step + 1))} disabled={step >= 7} style={{ padding: '8px 24px', background: COLORS.text, border: 'none', color: '#000', borderRadius: '8px', cursor: step >= 7 ? 'not-allowed' : 'pointer', fontWeight: 800 }}>Next Step</button>
           </div>
           <button onClick={() => setStep(1)} style={{ padding: '8px 16px', background: 'transparent', border: 'none', color: COLORS.subtext, cursor: 'pointer', display: 'flex', alignItems: 'center', gap: '8px' }}><RefreshCw size={16} /> Reset</button>
        </div>

        <div style={{ display: 'flex', gap: '40px', flexWrap: 'wrap' }}>
          
          <div style={{ flex: 1, display: 'flex', flexDirection: 'column', gap: '24px' }}>
            <Terminal title="age_program.py" glowColor={step === 4 ? COLORS.amber : step >= 7 ? COLORS.red : undefined}>
              <div style={{ opacity: step >= 4 ? 1 : 0.5 }}><span style={{ color: COLORS.text }}>age</span> = <span style={{ background: step === 4 || step === 5 || step === 6 ? 'rgba(168,85,247,0.2)' : 'transparent', borderRadius: '4px' }}><span style={{ color: COLORS.purple }}>int</span>(</span><span style={{ background: step === 3 ? 'rgba(59,130,246,0.2)' : 'transparent', borderRadius: '4px' }}><span style={{ color: COLORS.blue }}>input</span>(<span style={{ color: COLORS.green }}>"Age: "</span>)</span><span style={{ background: step === 4 || step === 5 || step === 6 ? 'rgba(168,85,247,0.2)' : 'transparent', borderRadius: '4px' }}>)</span></div>
              <div style={{ opacity: 0.5, marginTop: '16px' }}><span style={{ color: COLORS.blue }}>print</span>(age)</div>
              
              <div style={{ marginTop: '32px', borderTop: `1px dashed ${COLORS.border}`, paddingTop: '16px' }}>
                $ python age_program.py<br/>
                Age: {step >= 2 && <span style={{ color: COLORS.text }}>{step === 2 ? <TypeWriter text="twenty two" /> : 'twenty two'}</span>}
                {step >= 7 && (
                  <motion.div initial={{ opacity: 0 }} animate={{ opacity: 1 }} style={{ color: COLORS.red, marginTop: '16px' }}>
                    Traceback (most recent call last):<br/>
                    &nbsp;&nbsp;File "age_program.py", line 1, in &lt;module&gt;<br/>
                    &nbsp;&nbsp;&nbsp;&nbsp;age = int(input("Age: "))<br/>
                    <span style={{ fontWeight: 900 }}>ValueError: invalid literal for int() with base 10: 'twenty two'</span>
                  </motion.div>
                )}
              </div>
            </Terminal>

            {/* 17. WHAT PYTHON KNOWS PANEL */}
            <div style={{ background: '#000', borderRadius: '12px', border: `1px solid ${COLORS.border}`, padding: '24px' }}>
              <div style={{ color: COLORS.subtext, fontSize: '0.8rem', fontWeight: 900, letterSpacing: '1px', marginBottom: '16px' }}>DEBUGGER: WHAT PYTHON KNOWS</div>
              
              {step < 3 && <div style={{ color: COLORS.subtext, fontStyle: 'italic' }}>Waiting for input...</div>}
              
              {step >= 3 && step < 7 && (
                <div style={{ display: 'flex', flexDirection: 'column', gap: '12px' }}>
                  <div style={{ display: 'flex', justifyContent: 'space-between', borderBottom: `1px solid ${COLORS.border}`, paddingBottom: '4px' }}>
                    <span style={{ color: COLORS.subtext, fontWeight: 800 }}>VALUE:</span>
                    <span style={{ fontFamily: '"JetBrains Mono", monospace', color: COLORS.blue, fontWeight: 900 }}>"twenty two"</span>
                  </div>
                  <div style={{ display: 'flex', justifyContent: 'space-between', borderBottom: `1px solid ${COLORS.border}`, paddingBottom: '4px' }}>
                    <span style={{ color: COLORS.subtext, fontWeight: 800 }}>TYPE:</span>
                    <span style={{ fontFamily: '"JetBrains Mono", monospace', color: COLORS.blue, fontWeight: 900 }}>str</span>
                  </div>
                  <div style={{ display: 'flex', justifyContent: 'space-between', borderBottom: `1px solid ${COLORS.border}`, paddingBottom: '4px' }}>
                    <span style={{ color: COLORS.subtext, fontWeight: 800 }}>REQUESTED:</span>
                    <span style={{ fontFamily: '"JetBrains Mono", monospace', color: COLORS.purple, fontWeight: 900 }}>int</span>
                  </div>
                  <div style={{ display: 'flex', justifyContent: 'space-between', marginTop: '8px' }}>
                    <span style={{ color: COLORS.subtext, fontWeight: 800 }}>STATE:</span>
                    <span style={{ color: COLORS.amber, fontWeight: 900 }}>{step === 3 || step === 4 ? 'CONVERSION PENDING' : 'ATTEMPTING CONVERSION'}</span>
                  </div>
                </div>
              )}

              {step >= 7 && (
                <div style={{ display: 'flex', flexDirection: 'column', gap: '12px' }}>
                  <div style={{ display: 'flex', justifyContent: 'space-between', marginTop: '8px' }}>
                    <span style={{ color: COLORS.subtext, fontWeight: 800 }}>STATE:</span>
                    <span style={{ color: COLORS.red, fontWeight: 900 }}>CONVERSION FAILED</span>
                  </div>
                  <div style={{ display: 'flex', justifyContent: 'space-between' }}>
                    <span style={{ color: COLORS.subtext, fontWeight: 800 }}>ERROR:</span>
                    <span style={{ fontFamily: '"JetBrains Mono", monospace', color: COLORS.red, fontWeight: 900 }}>ValueError</span>
                  </div>
                </div>
              )}
            </div>
          </div>

          <div style={{ flex: 1.2, background: COLORS.bg, borderRadius: '12px', border: `1px solid ${COLORS.border}`, padding: '30px', display: 'flex', flexDirection: 'column', alignItems: 'center' }}>
            
            {step === 0 && <div style={{ margin: 'auto', color: COLORS.subtext, fontStyle: 'italic' }}>Click "Next Step" to trace the execution</div>}

            {step === 1 && (
               <motion.div initial={{ opacity: 0, y: 20 }} animate={{ opacity: 1, y: 0 }} style={{ textAlign: 'center', margin: 'auto' }}>
                 <div style={{ color: COLORS.subtext, fontWeight: 900, letterSpacing: '1px', marginBottom: '16px' }}>STEP 01</div>
                 <div style={{ fontSize: '1.1rem', marginBottom: '24px' }}>Waiting for user input.</div>
               </motion.div>
            )}

            {step === 2 && (
               <motion.div initial={{ opacity: 0, y: 20 }} animate={{ opacity: 1, y: 0 }} style={{ textAlign: 'center', margin: 'auto' }}>
                 <div style={{ color: COLORS.subtext, fontWeight: 900, letterSpacing: '1px', marginBottom: '16px' }}>STEP 02</div>
                 <div style={{ fontSize: '1.1rem', marginBottom: '24px' }}>User types a response.</div>
                 <div style={{ padding: '16px 32px', background: COLORS.panel, border: `1px solid ${COLORS.border}`, borderRadius: '8px', fontFamily: '"JetBrains Mono", monospace', fontSize: '2rem', fontWeight: 900 }}>
                   twenty two
                 </div>
               </motion.div>
            )}

            {step === 3 && (
               <motion.div initial={{ opacity: 0, y: 20 }} animate={{ opacity: 1, y: 0 }} style={{ textAlign: 'center', margin: 'auto' }}>
                 <div style={{ color: COLORS.subtext, fontWeight: 900, letterSpacing: '1px', marginBottom: '16px' }}>STEP 03</div>
                 <div style={{ fontSize: '1.1rem', marginBottom: '24px' }}><code style={{ color: COLORS.blue }}>input()</code> receives text.</div>
                 <MemoryBlock name="PYTHON RECEIVED" value='"twenty two"' typeLabel="str" color={COLORS.blue} glow={true} />
                 <p style={{ marginTop: '24px', color: COLORS.subtext, fontStyle: 'italic', maxWidth: '300px' }}>
                   "Python does not automatically turn these characters into a number."
                 </p>
               </motion.div>
            )}

            {step === 4 && (
               <motion.div initial={{ opacity: 0, y: 20 }} animate={{ opacity: 1, y: 0 }} style={{ textAlign: 'center', margin: 'auto' }}>
                 <div style={{ color: COLORS.subtext, fontWeight: 900, letterSpacing: '1px', marginBottom: '16px' }}>STEP 04</div>
                 <div style={{ fontSize: '1.1rem', marginBottom: '24px' }}>Program requests conversion.</div>
                 <div style={{ fontFamily: '"JetBrains Mono", monospace', fontSize: '2.5rem', fontWeight: 900, color: COLORS.purple }}>
                   int(<span style={{ color: COLORS.blue }}>"twenty two"</span>)
                 </div>
                 <p style={{ marginTop: '24px', color: COLORS.subtext, fontStyle: 'italic' }}>
                   "What is Python being asked to do?"<br/>
                   Convert the text into an integer.
                 </p>
               </motion.div>
            )}

            {step === 5 && (
               <motion.div initial={{ opacity: 0, y: 20 }} animate={{ opacity: 1, y: 0 }} style={{ width: '100%', display: 'flex', flexDirection: 'column', alignItems: 'center' }}>
                 <div style={{ color: COLORS.subtext, fontWeight: 900, letterSpacing: '1px', marginBottom: '16px' }}>STEP 05</div>
                 <div style={{ fontSize: '1.1rem', marginBottom: '24px' }}>Python inspects the string.</div>
                 
                 <div style={{ background: COLORS.panel, borderRadius: '16px', border: `1px solid ${COLORS.border}`, padding: '24px', width: '100%' }}>
                   <div style={{ color: COLORS.amber, fontWeight: 900, textAlign: 'center', marginBottom: '16px' }}>"Can this text be interpreted as a whole number?"</div>
                   <div style={{ display: 'flex', justifyContent: 'space-between', alignItems: 'center', padding: '16px', background: COLORS.bg, borderRadius: '8px' }}>
                     <div style={{ display: 'flex', flexDirection: 'column', gap: '8px' }}>
                       <div style={{ color: COLORS.subtext, fontSize: '0.8rem', fontWeight: 800 }}>Characters:</div>
                       <div style={{ fontFamily: '"JetBrains Mono", monospace', fontSize: '1.5rem', letterSpacing: '4px' }}>t w e n t y</div>
                     </div>
                     <div style={{ color: COLORS.subtext, fontWeight: 900 }}>?</div>
                   </div>
                 </div>
               </motion.div>
            )}

            {step === 6 && (
               <motion.div initial={{ opacity: 0, y: 20 }} animate={{ opacity: 1, y: 0 }} style={{ width: '100%', display: 'flex', flexDirection: 'column', alignItems: 'center' }}>
                 <div style={{ color: COLORS.subtext, fontWeight: 900, letterSpacing: '1px', marginBottom: '16px' }}>STEP 06</div>
                 <div style={{ fontSize: '1.1rem', marginBottom: '24px' }}>Conversion cannot produce an integer.</div>
                 
                 <div style={{ background: 'rgba(244,63,94,0.1)', borderRadius: '16px', border: `1px solid ${COLORS.red}`, padding: '24px', width: '100%', textAlign: 'center' }}>
                   <div style={{ color: COLORS.red, fontWeight: 900, fontSize: '1.5rem', marginBottom: '16px' }}>NO</div>
                   <p style={{ color: COLORS.text }}>The text <code>"twenty two"</code> is not a valid integer literal representation for <code>int()</code>.</p>
                 </div>
               </motion.div>
            )}

            {step === 7 && (
               <motion.div initial={{ opacity: 0, scale: 0.9 }} animate={{ opacity: 1, scale: 1 }} style={{ width: '100%', display: 'flex', flexDirection: 'column', alignItems: 'center', margin: 'auto' }}>
                 <div style={{ color: COLORS.subtext, fontWeight: 900, letterSpacing: '1px', marginBottom: '16px' }}>STEP 07</div>
                 
                 <div style={{ background: COLORS.bg, borderRadius: '16px', border: `2px solid ${COLORS.red}`, padding: '40px', width: '100%', textAlign: 'center', boxShadow: `0 0 40px rgba(244,63,94,0.2)` }}>
                   <div style={{ color: COLORS.red, fontWeight: 900, fontSize: '2.5rem', fontFamily: '"JetBrains Mono", monospace', marginBottom: '16px' }}>ValueError</div>
                   <p style={{ color: COLORS.text, fontSize: '1.1rem' }}>Python is telling us that the value could not be converted into the requested type.</p>
                 </div>

                 {/* 10. BEFORE / AFTER TYPE STATE */}
                 <div style={{ display: 'flex', gap: '16px', width: '100%', marginTop: '32px' }}>
                   <div style={{ flex: 1, background: COLORS.panel, padding: '16px', borderRadius: '8px', border: `1px solid ${COLORS.border}` }}>
                     <div style={{ color: COLORS.subtext, fontSize: '0.8rem', fontWeight: 900, marginBottom: '8px' }}>BEFORE CONVERSION</div>
                     <div style={{ fontFamily: '"JetBrains Mono", monospace', color: COLORS.blue, fontWeight: 900 }}>"twenty two" (str)</div>
                   </div>
                   <div style={{ flex: 1, background: 'rgba(244,63,94,0.1)', padding: '16px', borderRadius: '8px', border: `1px solid ${COLORS.red}` }}>
                     <div style={{ color: COLORS.red, fontSize: '0.8rem', fontWeight: 900, marginBottom: '8px' }}>AFTER FAILURE</div>
                     <div style={{ fontFamily: '"JetBrains Mono", monospace', color: COLORS.text, fontWeight: 900 }}>NO VALUE PRODUCED</div>
                     <div style={{ color: COLORS.subtext, fontSize: '0.8rem', marginTop: '4px' }}>NO int CREATED</div>
                   </div>
                 </div>
               </motion.div>
            )}
          </div>

        </div>
      </div>

      {/* 11 & 12. COMPARE VALID AND INVALID & SAME FUNCTION DIFFERENT INPUT */}
      <div style={{ display: 'flex', gap: '40px', marginBottom: '80px', flexWrap: 'wrap' }}>
        
        <div style={{ flex: 1 }}>
          <SectionTitle badge="CONCEPT">Same Function, Different Input</SectionTitle>
          <div style={{ fontSize: '1.1rem', color: COLORS.text, marginBottom: '32px' }}>
            The function did not randomly fail. The input changed. Bugs can come from unexpected input.
          </div>

          <div style={{ background: COLORS.panel, borderRadius: '16px', border: `1px solid ${COLORS.border}`, padding: '40px' }}>
             <div style={{ textAlign: 'center', marginBottom: '24px', paddingTop: '10px', fontFamily: '"Inter", sans-serif' }}>
               <div style={{ color: COLORS.subtext, fontWeight: 900, letterSpacing: '1px', marginBottom: '8px' }}>SAME FUNCTION</div>
               <div style={{ fontFamily: '"JetBrains Mono", monospace', fontSize: '2rem', fontWeight: 900, color: COLORS.purple }}>int()</div>
             </div>

             <div style={{ display: 'flex', flexDirection: 'column', gap: '24px' }}>
               <div style={{ display: 'flex', alignItems: 'center', justifyContent: 'space-between', padding: '16px', background: COLORS.bg, borderRadius: '8px', border: `1px solid ${COLORS.border}` }}>
                 <div style={{ fontFamily: '"JetBrains Mono", monospace', fontSize: '1.5rem', fontWeight: 900, color: COLORS.blue }}>"22"</div>
                 <ArrowRight color={COLORS.subtext} />
                 <div style={{ display: 'flex', alignItems: 'center', gap: '8px', color: COLORS.green, fontWeight: 900 }}>
                   <CheckCircle2 /> SUCCESS
                 </div>
               </div>

               <div style={{ display: 'flex', alignItems: 'center', justifyContent: 'space-between', padding: '16px', background: COLORS.bg, borderRadius: '8px', border: `1px solid ${COLORS.red}` }}>
                 <div style={{ fontFamily: '"JetBrains Mono", monospace', fontSize: '1.5rem', fontWeight: 900, color: COLORS.blue }}>"twenty two"</div>
                 <ArrowRight color={COLORS.subtext} />
                 <div style={{ display: 'flex', alignItems: 'center', gap: '8px', color: COLORS.red, fontWeight: 900 }}>
                   <XCircle /> FAILURE
                 </div>
               </div>
             </div>
          </div>
        </div>

        {/* 14 & 27 & 28. FAILURE DIAGNOSIS */}
        <div style={{ flex: 1 }}>
          <SectionTitle badge="DIAGNOSE">Diagnose the Error</SectionTitle>
          <div style={{ fontSize: '1.1rem', color: COLORS.text, marginBottom: '32px' }}>
            When an error occurs, read the message and answer three questions.
          </div>

          <div style={{ background: 'rgba(245,158,11,0.05)', borderRadius: '16px', border: `1px solid ${COLORS.amber}`, padding: '40px' }}>
             
             <div style={{ display: 'flex', flexDirection: 'column', gap: '24px', marginBottom: '24px' }}>
               <div>
                 <div style={{ color: COLORS.amber, fontWeight: 900, fontSize: '0.9rem', marginBottom: '8px' }}>1. WHAT DID THE PROGRAM RECEIVE?</div>
                 <div style={{ fontFamily: '"JetBrains Mono", monospace', fontSize: '1.1rem', fontWeight: 900 }}>"twenty two"</div>
               </div>
               <div>
                 <div style={{ color: COLORS.amber, fontWeight: 900, fontSize: '0.9rem', marginBottom: '8px' }}>2. WHAT TYPE WAS IT?</div>
                 <div style={{ fontFamily: '"JetBrains Mono", monospace', fontSize: '1.1rem', fontWeight: 900 }}>str</div>
               </div>
               <div>
                 <div style={{ color: COLORS.amber, fontWeight: 900, fontSize: '0.9rem', marginBottom: '8px' }}>3. WHAT TYPE DID THE PROGRAM REQUEST?</div>
                 <div style={{ fontFamily: '"JetBrains Mono", monospace', fontSize: '1.1rem', fontWeight: 900 }}>int</div>
               </div>
             </div>

             <div style={{ background: COLORS.bg, padding: '24px', borderRadius: '12px', border: `1px solid ${COLORS.border}` }}>
               <div style={{ color: COLORS.red, fontWeight: 900, fontSize: '1.1rem', marginBottom: '16px' }}>WHY DID IT FAIL?</div>
               <div style={{ color: COLORS.text, fontSize: '1.1rem' }}>Because the text could not be interpreted as an integer.</div>
             </div>

             <div style={{ marginTop: '24px', padding: '16px', background: COLORS.panel, borderRadius: '8px', display: 'flex', gap: '16px', alignItems: 'flex-start' }}>
               <TerminalIcon color={COLORS.subtext} />
               <div>
                 <div style={{ color: COLORS.subtext, fontWeight: 900, fontSize: '0.8rem', marginBottom: '4px' }}>PYTHON SAYS:</div>
                 <div style={{ fontStyle: 'italic', color: COLORS.text }}>"I cannot turn this text into the integer you requested."</div>
               </div>
             </div>

          </div>
        </div>
      </div>

      {/* 20. ERROR -> REASON -> FIX */}
      <div style={{ background: COLORS.panel, borderRadius: '24px', border: `1px solid ${COLORS.border}`, padding: '60px', marginBottom: '80px', display: 'flex', flexDirection: 'column', alignItems: 'center' }}>
        <h3 style={{ fontSize: '1.5rem', fontWeight: 900, marginBottom: '24px' }}>The Debugging Mental Model</h3>
        
        <div style={{ display: 'flex', alignItems: 'center', gap: '32px', flexWrap: 'wrap', justifyContent: 'center' }}>
          
          <div style={{ display: 'flex', flexDirection: 'column', alignItems: 'center', gap: '16px' }}>
            <div style={{ color: COLORS.subtext, fontWeight: 900, letterSpacing: '1px' }}>ERROR</div>
            <div style={{ padding: '16px 32px', background: 'rgba(244,63,94,0.1)', color: COLORS.red, border: `2px solid ${COLORS.red}`, borderRadius: '12px', fontFamily: '"JetBrains Mono", monospace', fontSize: '1.5rem', fontWeight: 900 }}>ValueError</div>
          </div>

          <ArrowRight size={32} color={COLORS.subtext} />

          <div style={{ display: 'flex', flexDirection: 'column', alignItems: 'center', gap: '16px' }}>
            <div style={{ color: COLORS.subtext, fontWeight: 900, letterSpacing: '1px' }}>REASON</div>
            <div style={{ padding: '16px 32px', background: COLORS.bg, color: COLORS.text, border: `1px solid ${COLORS.border}`, borderRadius: '12px', fontSize: '1.1rem', maxWidth: '250px', textAlign: 'center' }}>The source text cannot be interpreted as the requested type.</div>
          </div>

          <ArrowRight size={32} color={COLORS.subtext} />

          <div style={{ display: 'flex', flexDirection: 'column', alignItems: 'center', gap: '16px' }}>
            <div style={{ color: COLORS.subtext, fontWeight: 900, letterSpacing: '1px' }}>FIX</div>
            <div style={{ padding: '16px 32px', background: 'rgba(16,185,129,0.1)', color: COLORS.green, border: `2px solid ${COLORS.green}`, borderRadius: '12px', fontSize: '1.1rem', fontWeight: 800, textAlign: 'center' }}>
              Change the input<br/>
              <span style={{ color: COLORS.subtext, fontSize: '0.9rem' }}>OR</span><br/>
              choose the correct conversion
            </div>
          </div>

        </div>
      </div>

      {/* 13 & 18 & 19. FIX THE INPUT / SECOND FAILURE CASE */}
      <SectionTitle badge="FIXING IT">Applying the Fix</SectionTitle>
      <div style={{ display: 'flex', gap: '40px', marginBottom: '80px', flexWrap: 'wrap' }}>
        
        <div style={{ flex: 1, background: COLORS.panel, borderRadius: '16px', border: `1px solid ${COLORS.green}`, padding: '40px' }}>
          <div style={{ color: COLORS.green, fontWeight: 900, fontSize: '1.1rem', marginBottom: '16px', display: 'flex', alignItems: 'center', gap: '8px' }}><CheckCircle2 /> Fix 1: Change the Input</div>
          <p style={{ color: COLORS.text, marginBottom: '32px' }}>Instead of <code>twenty two</code>, provide valid integer text.</p>
          
          <Terminal title="Terminal">
            <div>Age: <span style={{ color: COLORS.text }}>22</span></div>
          </Terminal>

          <div style={{ display: 'flex', alignItems: 'center', gap: '12px', marginTop: '32px', flexWrap: 'wrap' }}>
             <div style={{ fontFamily: '"JetBrains Mono", monospace', fontWeight: 900 }}>input()</div>
             <ArrowRight size={16} color={COLORS.subtext} />
             <div style={{ fontFamily: '"JetBrains Mono", monospace', color: COLORS.blue, fontWeight: 900 }}>"22"</div>
             <ArrowRight size={16} color={COLORS.subtext} />
             <div style={{ fontFamily: '"JetBrains Mono", monospace', color: COLORS.purple, fontWeight: 900 }}>int()</div>
             <ArrowRight size={16} color={COLORS.subtext} />
             <div style={{ fontFamily: '"JetBrains Mono", monospace', color: COLORS.green, fontWeight: 900 }}>22</div>
          </div>
        </div>

        <div style={{ flex: 1, background: COLORS.panel, borderRadius: '16px', border: `1px solid ${COLORS.cyan}`, padding: '40px' }}>
          <div style={{ color: COLORS.cyan, fontWeight: 900, fontSize: '1.1rem', marginBottom: '16px', display: 'flex', alignItems: 'center', gap: '8px' }}><CheckCircle2 /> Fix 2: Change the Type Choice</div>
          <p style={{ color: COLORS.text, marginBottom: '32px' }}>If the user enters a decimal, <code>int()</code> will fail. Choose the conversion that matches.</p>
          
          <Terminal title="Terminal">
            <div>Age: <span style={{ color: COLORS.text }}>22.5</span></div>
          </Terminal>

          <div style={{ display: 'flex', alignItems: 'center', gap: '12px', marginTop: '32px', flexWrap: 'wrap' }}>
             <div style={{ fontFamily: '"JetBrains Mono", monospace', fontWeight: 900 }}>input()</div>
             <ArrowRight size={16} color={COLORS.subtext} />
             <div style={{ fontFamily: '"JetBrains Mono", monospace', color: COLORS.blue, fontWeight: 900 }}>"22.5"</div>
             <ArrowRight size={16} color={COLORS.subtext} />
             <div style={{ fontFamily: '"JetBrains Mono", monospace', color: COLORS.cyan, fontWeight: 900 }}>float()</div>
             <ArrowRight size={16} color={COLORS.subtext} />
             <div style={{ fontFamily: '"JetBrains Mono", monospace', color: COLORS.cyan, fontWeight: 900 }}>22.5</div>
          </div>
        </div>

      </div>

      {/* 21. INTERACTIVE "BREAK THE PROGRAM" */}
      <SectionTitle badge="SANDBOX">Interactive Break the Program</SectionTitle>
      <div style={{ background: COLORS.panel, borderRadius: '24px', border: `1px solid ${COLORS.border}`, padding: '40px', marginBottom: '80px', display: 'flex', flexDirection: 'column', alignItems: 'center' }}>
        <p style={{ fontSize: '1.1rem', color: COLORS.text, marginBottom: '32px', textAlign: 'center' }}>
          Try entering: <code>22</code>, <code>twenty two</code>, <code>22.5</code>, <code>0</code>, or <code>-5</code>.
        </p>

        <div style={{ background: '#000', borderRadius: '12px', border: `1px solid ${COLORS.border}`, padding: '30px', width: '100%', maxWidth: '500px' }}>
          <div style={{ fontFamily: '"JetBrains Mono", monospace', color: COLORS.text, marginBottom: '24px', fontSize: '1.1rem' }}>
            age = int(input(<span style={{ color: COLORS.green }}>"Age: "</span>))
          </div>

          <div style={{ display: 'flex', gap: '16px' }}>
            <input 
              value={sbInput}
              onChange={(e) => {setSbInput(e.target.value); setSbState('idle');}}
              placeholder="Enter age..."
              style={{ flex: 1, background: COLORS.bg, border: `1px solid ${COLORS.border}`, color: COLORS.text, padding: '16px', borderRadius: '8px', fontSize: '1.1rem', fontFamily: '"JetBrains Mono", monospace' }}
            />
            <button 
              onClick={() => {
                if(!sbInput) return;
                setSbState('running');
                setTimeout(() => setSbState('done'), 600);
              }}
              disabled={!sbInput || sbState === 'running'}
              style={{ padding: '16px 24px', background: COLORS.text, color: '#000', border: 'none', borderRadius: '8px', fontWeight: 900, cursor: (!sbInput || sbState === 'running') ? 'not-allowed' : 'pointer' }}
            >
              RUN
            </button>
          </div>

          {sbState === 'done' && (
            <motion.div initial={{ opacity: 0, y: 10 }} animate={{ opacity: 1, y: 0 }} style={{ marginTop: '32px', paddingTop: '24px', borderTop: `1px solid ${COLORS.border}` }}>
              {(() => {
                let isError = false;
                if (sbInput.includes('.') || isNaN(Number(sbInput))) {
                  isError = true;
                }
                
                if (isError) {
                  return (
                    <div style={{ display: 'flex', flexDirection: 'column', gap: '16px' }}>
                      <div style={{ display: 'flex', alignItems: 'center', gap: '8px', color: COLORS.red, fontWeight: 900, fontSize: '1.1rem' }}>
                        <XCircle /> ValueError
                      </div>
                      <div style={{ color: COLORS.subtext }}>
                        The text <code style={{ color: COLORS.text }}>"{sbInput}"</code> cannot be interpreted as an integer.
                      </div>
                    </div>
                  );
                } else {
                  return (
                    <div style={{ display: 'flex', flexDirection: 'column', gap: '16px' }}>
                      <div style={{ display: 'flex', alignItems: 'center', gap: '8px', color: COLORS.green, fontWeight: 900, fontSize: '1.1rem' }}>
                        <CheckCircle2 /> Conversion succeeded
                      </div>
                      <div style={{ display: 'flex', alignItems: 'center', gap: '16px' }}>
                         <MemoryBlock name="age" value={parseInt(sbInput, 10).toString()} typeLabel="int" color={COLORS.green} glow={true} />
                      </div>
                    </div>
                  );
                }
              })()}
            </motion.div>
          )}
        </div>
      </div>

      {/* 22. ERROR PREDICTION CHALLENGE */}
      <SectionTitle badge="QUIZ">Error Prediction Challenge</SectionTitle>
      <div style={{ display: 'flex', gap: '24px', marginBottom: '80px', flexWrap: 'wrap' }}>
        
        {/* Challenge 1 */}
        <div style={{ flex: 1, background: COLORS.panel, borderRadius: '16px', border: `1px solid ${COLORS.border}`, padding: '30px' }}>
          <div style={{ fontFamily: '"JetBrains Mono", monospace', fontSize: '1.5rem', fontWeight: 900, marginBottom: '24px' }}>int(<span style={{ color: COLORS.blue }}>"25"</span>)</div>
          
          {!p1Ran ? (
            <div style={{ display: 'flex', gap: '12px' }}>
              <button onClick={() => setP1Ans('success')} style={{ flex: 1, padding: '12px', background: p1Ans === 'success' ? 'rgba(255,255,255,0.1)' : COLORS.bg, border: `2px solid ${p1Ans === 'success' ? COLORS.text : COLORS.border}`, color: COLORS.text, borderRadius: '8px', fontWeight: 900, cursor: 'pointer' }}>SUCCESS</button>
              <button onClick={() => setP1Ans('failure')} style={{ flex: 1, padding: '12px', background: p1Ans === 'failure' ? 'rgba(255,255,255,0.1)' : COLORS.bg, border: `2px solid ${p1Ans === 'failure' ? COLORS.text : COLORS.border}`, color: COLORS.text, borderRadius: '8px', fontWeight: 900, cursor: 'pointer' }}>FAILURE</button>
            </div>
          ) : null}
          {!p1Ran && p1Ans && (
            <button onClick={() => setP1Ran(true)} style={{ width: '100%', marginTop: '16px', padding: '12px', background: COLORS.text, color: '#000', border: 'none', borderRadius: '8px', fontWeight: 900, cursor: 'pointer' }}>CHECK</button>
          )}
          {p1Ran && (
            <div style={{ color: COLORS.green, fontWeight: 900, display: 'flex', alignItems: 'center', gap: '8px', fontSize: '1.1rem' }}>
              <CheckCircle2 /> SUCCESS: 25
            </div>
          )}
        </div>

        {/* Challenge 2 */}
        <div style={{ flex: 1, background: COLORS.panel, borderRadius: '16px', border: `1px solid ${COLORS.border}`, padding: '30px' }}>
          <div style={{ fontFamily: '"JetBrains Mono", monospace', fontSize: '1.5rem', fontWeight: 900, marginBottom: '24px' }}>int(<span style={{ color: COLORS.blue }}>"25.5"</span>)</div>
          
          {!p2Ran ? (
            <div style={{ display: 'flex', gap: '12px' }}>
              <button onClick={() => setP2Ans('success')} style={{ flex: 1, padding: '12px', background: p2Ans === 'success' ? 'rgba(255,255,255,0.1)' : COLORS.bg, border: `2px solid ${p2Ans === 'success' ? COLORS.text : COLORS.border}`, color: COLORS.text, borderRadius: '8px', fontWeight: 900, cursor: 'pointer' }}>SUCCESS</button>
              <button onClick={() => setP2Ans('failure')} style={{ flex: 1, padding: '12px', background: p2Ans === 'failure' ? 'rgba(255,255,255,0.1)' : COLORS.bg, border: `2px solid ${p2Ans === 'failure' ? COLORS.text : COLORS.border}`, color: COLORS.text, borderRadius: '8px', fontWeight: 900, cursor: 'pointer' }}>FAILURE</button>
            </div>
          ) : null}
          {!p2Ran && p2Ans && (
            <button onClick={() => setP2Ran(true)} style={{ width: '100%', marginTop: '16px', padding: '12px', background: COLORS.text, color: '#000', border: 'none', borderRadius: '8px', fontWeight: 900, cursor: 'pointer' }}>CHECK</button>
          )}
          {p2Ran && (
            <div>
              <div style={{ color: COLORS.red, fontWeight: 900, display: 'flex', alignItems: 'center', gap: '8px', fontSize: '1.1rem', marginBottom: '8px' }}>
                <CheckCircle2 /> FAILURE: ValueError
              </div>
              <div style={{ color: COLORS.subtext, fontSize: '0.9rem' }}>Decimal numbers are not whole integers.</div>
            </div>
          )}
        </div>

        {/* Challenge 3 */}
        <div style={{ flex: 1, background: COLORS.panel, borderRadius: '16px', border: `1px solid ${COLORS.border}`, padding: '30px' }}>
          <div style={{ fontFamily: '"JetBrains Mono", monospace', fontSize: '1.5rem', fontWeight: 900, marginBottom: '24px' }}>int(<span style={{ color: COLORS.blue }}>"twenty five"</span>)</div>
          
          {!p3Ran ? (
            <div style={{ display: 'flex', gap: '12px' }}>
              <button onClick={() => setP3Ans('success')} style={{ flex: 1, padding: '12px', background: p3Ans === 'success' ? 'rgba(255,255,255,0.1)' : COLORS.bg, border: `2px solid ${p3Ans === 'success' ? COLORS.text : COLORS.border}`, color: COLORS.text, borderRadius: '8px', fontWeight: 900, cursor: 'pointer' }}>SUCCESS</button>
              <button onClick={() => setP3Ans('failure')} style={{ flex: 1, padding: '12px', background: p3Ans === 'failure' ? 'rgba(255,255,255,0.1)' : COLORS.bg, border: `2px solid ${p3Ans === 'failure' ? COLORS.text : COLORS.border}`, color: COLORS.text, borderRadius: '8px', fontWeight: 900, cursor: 'pointer' }}>FAILURE</button>
            </div>
          ) : null}
          {!p3Ran && p3Ans && (
            <button onClick={() => setP3Ran(true)} style={{ width: '100%', marginTop: '16px', padding: '12px', background: COLORS.text, color: '#000', border: 'none', borderRadius: '8px', fontWeight: 900, cursor: 'pointer' }}>CHECK</button>
          )}
          {p3Ran && (
            <div>
              <div style={{ color: COLORS.red, fontWeight: 900, display: 'flex', alignItems: 'center', gap: '8px', fontSize: '1.1rem', marginBottom: '8px' }}>
                <CheckCircle2 /> FAILURE: ValueError
              </div>
              <div style={{ color: COLORS.subtext, fontSize: '0.9rem' }}>Letters cannot be converted into an integer.</div>
            </div>
          )}
        </div>

      </div>

      {/* 23 & 24. DEBUGGING HABIT & ENGINEERING LOOP */}
      <div style={{ background: COLORS.panel, borderRadius: '24px', border: `1px solid ${COLORS.border}`, padding: '60px', marginBottom: '80px', display: 'flex', gap: '60px', alignItems: 'center' }}>
        <div style={{ flex: 1 }}>
          <h3 style={{ fontSize: '1.8rem', fontWeight: 900, marginBottom: '24px' }}>An error is not the end of the program.</h3>
          <p style={{ fontSize: '1.1rem', color: COLORS.subtext }}>
            It is information about what happened. This connects directly to the Engineering Loop.
          </p>
        </div>
        <div style={{ flex: 1.5, display: 'flex', flexDirection: 'column', gap: '8px', fontFamily: '"JetBrains Mono", monospace', fontWeight: 900, fontSize: '1.1rem' }}>
          <div style={{ color: COLORS.subtext }}>UNDERSTAND</div>
          <div style={{ color: COLORS.subtext }}>PREDICT</div>
          <div style={{ color: COLORS.subtext }}>RUN</div>
          <div style={{ display: 'flex', alignItems: 'center', gap: '16px' }}>
             <div style={{ padding: '8px 16px', background: 'rgba(244,63,94,0.1)', color: COLORS.red, borderRadius: '4px' }}>BREAK</div>
             <ArrowRight color={COLORS.subtext} />
             <div style={{ padding: '8px 16px', background: 'rgba(245,158,11,0.1)', color: COLORS.amber, borderRadius: '4px' }}>DEBUG</div>
             <ArrowRight color={COLORS.subtext} />
             <div style={{ padding: '8px 16px', background: 'rgba(16,185,129,0.1)', color: COLORS.green, borderRadius: '4px' }}>TEST</div>
          </div>
          <div style={{ color: COLORS.subtext }}>EXPLAIN</div>
        </div>
      </div>

      {/* 25. REAL FIXED PROGRAM */}
      <SectionTitle badge="END TO END">Real Fixed Program</SectionTitle>
      <div style={{ background: COLORS.panel, borderRadius: '16px', border: `1px solid ${COLORS.border}`, padding: '40px', marginBottom: '80px' }}>
        <p style={{ fontSize: '1.1rem', color: COLORS.text, marginBottom: '32px' }}>
          This demonstrates why conversion exists in the first place. We need integers to do math.
        </p>

        <div style={{ display: 'flex', gap: '40px', flexWrap: 'wrap' }}>
          <div style={{ flex: 1 }}>
            <Terminal title="program.py">
              <div>age = <span style={{ color: COLORS.amber }}>int</span>(<span style={{ color: COLORS.blue }}>input</span>(<span style={{ color: COLORS.green }}>"Age: "</span>))</div>
              <div style={{ marginTop: '16px' }}><span style={{ color: COLORS.blue }}>print</span>(<span style={{ color: COLORS.green }}>"Next year:"</span>, age + <span style={{ color: COLORS.green }}>1</span>)</div>
              
              <div style={{ marginTop: '32px', borderTop: `1px dashed ${COLORS.border}`, paddingTop: '16px' }}>
                $ python program.py<br/>
                Age: 22<br/>
                Next year: 23
              </div>
            </Terminal>
          </div>
          
          <div style={{ flex: 1, display: 'flex', flexDirection: 'column', gap: '12px' }}>
             <div style={{ display: 'flex', alignItems: 'center', gap: '16px' }}>
               <div style={{ width: '80px', color: COLORS.subtext, fontWeight: 900 }}>USER</div>
               <div style={{ fontFamily: '"JetBrains Mono", monospace', fontWeight: 900 }}>22</div>
             </div>
             <ArrowDown size={16} color={COLORS.subtext} style={{ marginLeft: '120px' }} />
             <div style={{ display: 'flex', alignItems: 'center', gap: '16px' }}>
               <div style={{ width: '80px', color: COLORS.subtext, fontWeight: 900 }}>input()</div>
               <div style={{ fontFamily: '"JetBrains Mono", monospace', color: COLORS.blue, fontWeight: 900 }}>"22"</div>
             </div>
             <ArrowDown size={16} color={COLORS.subtext} style={{ marginLeft: '120px' }} />
             <div style={{ display: 'flex', alignItems: 'center', gap: '16px' }}>
               <div style={{ width: '80px', color: COLORS.subtext, fontWeight: 900 }}>int()</div>
               <div style={{ fontFamily: '"JetBrains Mono", monospace', color: COLORS.green, fontWeight: 900 }}>22</div>
             </div>
             <ArrowDown size={16} color={COLORS.subtext} style={{ marginLeft: '120px' }} />
             <div style={{ display: 'flex', alignItems: 'center', gap: '16px' }}>
               <div style={{ width: '80px', color: COLORS.subtext, fontWeight: 900 }}>MATH</div>
               <div style={{ fontFamily: '"JetBrains Mono", monospace', fontWeight: 900 }}>22 + 1</div>
             </div>
             <ArrowDown size={16} color={COLORS.subtext} style={{ marginLeft: '120px' }} />
             <div style={{ display: 'flex', alignItems: 'center', gap: '16px' }}>
               <div style={{ width: '80px', color: COLORS.subtext, fontWeight: 900 }}>OUTPUT</div>
               <div style={{ fontFamily: '"JetBrains Mono", monospace', color: COLORS.text, fontWeight: 900 }}>23</div>
             </div>
          </div>
        </div>
      </div>

      {/* 29. DIAGNOSIS QUESTIONS */}
      <SectionTitle badge="DIAGNOSIS">Test Your Debugging Eye</SectionTitle>
      <div style={{ display: 'flex', gap: '40px', marginBottom: '80px', flexWrap: 'wrap' }}>
        
        {/* Q1 */}
        <div style={{ flex: 1, background: COLORS.panel, borderRadius: '16px', border: `1px solid ${COLORS.border}`, padding: '30px' }}>
           <div style={{ fontFamily: '"JetBrains Mono", monospace', fontSize: '1.1rem', marginBottom: '24px' }}>
             age = int(<span style={{ color: COLORS.green }}>"twenty two"</span>)
           </div>
           <div style={{ fontWeight: 900, marginBottom: '24px' }}>What is wrong?</div>
           
           <div style={{ display: 'flex', flexDirection: 'column', gap: '12px' }}>
             {['A. int() does not exist.', 'B. The value is already an integer.', 'C. The string does not represent a valid integer.', 'D. Python cannot store text.'].map(opt => (
               <button 
                 key={opt}
                 onClick={() => setD1Ans(opt)}
                 style={{ padding: '16px', textAlign: 'left', background: d1Ans === opt ? (opt.startsWith('C') ? 'rgba(16,185,129,0.1)' : 'rgba(244,63,94,0.1)') : COLORS.bg, border: `1px solid ${d1Ans === opt ? (opt.startsWith('C') ? COLORS.green : COLORS.red) : COLORS.border}`, borderRadius: '8px', color: COLORS.text, cursor: 'pointer', fontWeight: 600 }}
               >
                 {opt}
               </button>
             ))}
           </div>
           {d1Ans && d1Ans.startsWith('C') && (
             <div style={{ marginTop: '16px', color: COLORS.green, fontWeight: 900, display: 'flex', alignItems: 'center', gap: '8px' }}><CheckCircle2 /> Correct</div>
           )}
        </div>

        {/* Q2 */}
        <div style={{ flex: 1, background: COLORS.panel, borderRadius: '16px', border: `1px solid ${COLORS.border}`, padding: '30px' }}>
           <div style={{ fontFamily: '"JetBrains Mono", monospace', fontSize: '1.1rem', marginBottom: '24px' }}>
             price = int(<span style={{ color: COLORS.green }}>"22.5"</span>)
           </div>
           <div style={{ fontWeight: 900, marginBottom: '24px' }}>What conversion would better match this value?</div>
           
           <div style={{ display: 'flex', flexDirection: 'column', gap: '12px' }}>
             {['int', 'float', 'str'].map(opt => (
               <button 
                 key={opt}
                 onClick={() => setD2Ans(opt)}
                 style={{ padding: '16px', textAlign: 'left', background: d2Ans === opt ? (opt === 'float' ? 'rgba(16,185,129,0.1)' : 'rgba(244,63,94,0.1)') : COLORS.bg, border: `1px solid ${d2Ans === opt ? (opt === 'float' ? COLORS.green : COLORS.red) : COLORS.border}`, borderRadius: '8px', color: COLORS.text, cursor: 'pointer', fontWeight: 600 }}
               >
                 {opt}
               </button>
             ))}
           </div>
           {d2Ans === 'float' && (
             <motion.div initial={{ opacity: 0 }} animate={{ opacity: 1 }} style={{ marginTop: '24px' }}>
               <div style={{ color: COLORS.green, fontWeight: 900, display: 'flex', alignItems: 'center', gap: '8px', marginBottom: '16px' }}><CheckCircle2 /> Correct</div>
               <div style={{ display: 'flex', alignItems: 'center', gap: '16px', fontFamily: '"JetBrains Mono", monospace' }}>
                 <div style={{ color: COLORS.cyan, fontWeight: 900 }}>float("22.5")</div>
                 <ArrowRight size={16} color={COLORS.subtext} />
                 <div style={{ color: COLORS.text, fontWeight: 900 }}>22.5</div>
               </div>
             </motion.div>
           )}
        </div>

      </div>

      {/* 30. FINAL DEBUGGING LAB */}
      <SectionTitle badge="LAB">Final Debugging Lab</SectionTitle>
      <div style={{ background: COLORS.panel, borderRadius: '16px', border: `1px solid ${COLORS.border}`, padding: '40px', marginBottom: '80px' }}>
         <div style={{ fontFamily: '"JetBrains Mono", monospace', fontSize: '1.1rem', marginBottom: '32px', textAlign: 'center' }}>
            age = int(input(<span style={{ color: COLORS.green }}>"Age: "</span>))
         </div>
         
         <table style={{ width: '100%', borderCollapse: 'collapse', textAlign: 'left' }}>
           <thead>
             <tr style={{ borderBottom: `2px solid ${COLORS.border}`, color: COLORS.subtext, fontSize: '0.8rem', letterSpacing: '1px' }}>
               <th style={{ padding: '16px' }}>INPUT</th>
               <th style={{ padding: '16px' }}>PYTHON RECEIVES</th>
               <th style={{ padding: '16px' }}>TYPE</th>
               <th style={{ padding: '16px' }}>CONVERSION</th>
               <th style={{ padding: '16px' }}>ERROR / SUCCESS</th>
             </tr>
           </thead>
           <tbody>
             {['22', '22.5', 'hello', '-10', '0', 'twenty'].map((val, idx) => (
               <tr key={val} style={{ borderBottom: `1px solid ${COLORS.border}`, fontFamily: '"JetBrains Mono", monospace' }}>
                 <td style={{ padding: '16px', fontWeight: 900 }}>{val}</td>
                 <td style={{ padding: '16px', color: COLORS.blue }}>"{val}"</td>
                 <td style={{ padding: '16px' }}>str</td>
                 <td style={{ padding: '16px', color: COLORS.purple }}>int()</td>
                 <td style={{ padding: '16px' }}>
                   <select 
                     value={flInputs[idx]}
                     onChange={(e) => {
                       const newInputs = [...flInputs];
                       newInputs[idx] = e.target.value;
                       setFlInputs(newInputs);
                     }}
                     style={{ background: COLORS.bg, border: `1px solid ${COLORS.border}`, color: COLORS.text, padding: '8px', borderRadius: '4px', fontFamily: '"Inter", sans-serif' }}
                   >
                     <option value="">Select...</option>
                     <option value="success">Success</option>
                     <option value="error">ValueError</option>
                   </select>
                   {flInputs[idx] && (
                     <span style={{ marginLeft: '12px' }}>
                       { (val === '22' || val === '-10' || val === '0') ? (flInputs[idx] === 'success' ? <CheckCircle2 color={COLORS.green} size={16} style={{ verticalAlign: 'middle' }}/> : <XCircle color={COLORS.red} size={16} style={{ verticalAlign: 'middle' }}/>) : (flInputs[idx] === 'error' ? <CheckCircle2 color={COLORS.green} size={16} style={{ verticalAlign: 'middle' }}/> : <XCircle color={COLORS.red} size={16} style={{ verticalAlign: 'middle' }}/>) }
                     </span>
                   )}
                 </td>
               </tr>
             ))}
           </tbody>
         </table>
      </div>

      {/* 31. FINAL MENTAL MODEL */}
      <div style={{ background: COLORS.bg, borderRadius: '24px', border: `1px solid ${COLORS.border}`, padding: '60px', marginBottom: '80px', display: 'flex', flexDirection: 'column', alignItems: 'center' }}>
        <h3 style={{ fontSize: '1.5rem', fontWeight: 900, marginBottom: '24px', letterSpacing: '2px', color: COLORS.subtext }}>THE DEBUGGING TIMELINE</h3>
        
        <div style={{ display: 'flex', flexDirection: 'column', alignItems: 'center', gap: '16px' }}>
           <div style={{ padding: '8px 16px', background: COLORS.panel, borderRadius: '8px', border: `1px solid ${COLORS.border}`, color: COLORS.subtext, fontWeight: 900 }}>USER INPUT</div>
           <div style={{ fontFamily: '"JetBrains Mono", monospace', fontSize: '1.5rem', fontWeight: 900 }}>twenty two</div>
           
           <ArrowDown size={24} color={COLORS.subtext} />
           
           <div style={{ padding: '8px 16px', background: COLORS.panel, borderRadius: '8px', border: `1px solid ${COLORS.border}`, color: COLORS.subtext, fontWeight: 900 }}>input()</div>
           <div style={{ fontFamily: '"JetBrains Mono", monospace', fontSize: '1.5rem', fontWeight: 900, color: COLORS.blue }}>"twenty two"</div>
           
           <ArrowDown size={24} color={COLORS.subtext} />

           <div style={{ padding: '8px 16px', background: COLORS.panel, borderRadius: '8px', border: `1px solid ${COLORS.border}`, color: COLORS.subtext, fontWeight: 900 }}>str</div>

           <ArrowDown size={24} color={COLORS.subtext} />

           <div style={{ padding: '8px 16px', background: COLORS.panel, borderRadius: '8px', border: `1px solid ${COLORS.border}`, color: COLORS.subtext, fontWeight: 900 }}>int(...)</div>

           <ArrowDown size={24} color={COLORS.subtext} />

           <div style={{ padding: '16px', background: 'rgba(245,158,11,0.1)', border: `1px solid ${COLORS.amber}`, borderRadius: '8px', color: COLORS.amber, fontWeight: 900, textAlign: 'center' }}>CAN PYTHON INTERPRET IT AS AN INTEGER?</div>

           <ArrowDown size={24} color={COLORS.subtext} />

           <div style={{ fontFamily: '"JetBrains Mono", monospace', fontSize: '2rem', fontWeight: 900, color: COLORS.red }}>NO</div>

           <ArrowDown size={24} color={COLORS.subtext} />

           <div style={{ padding: '8px 16px', background: 'rgba(244,63,94,0.1)', borderRadius: '8px', border: `1px solid ${COLORS.red}`, color: COLORS.red, fontWeight: 900 }}>ValueError</div>
           
           <ArrowDown size={24} color={COLORS.subtext} />

           <div style={{ padding: '8px 16px', background: COLORS.panel, borderRadius: '8px', border: `1px solid ${COLORS.border}`, color: COLORS.text, fontWeight: 900 }}>DIAGNOSE</div>

           <ArrowDown size={24} color={COLORS.subtext} />

           <div style={{ padding: '8px 16px', background: 'rgba(16,185,129,0.1)', borderRadius: '8px', border: `1px solid ${COLORS.green}`, color: COLORS.green, fontWeight: 900 }}>FIX</div>
        </div>
      </div>

      {/* 32. FINAL RECAP */}
      <div style={{ display: 'flex', gap: '40px', marginBottom: '80px', flexWrap: 'wrap' }}>
        <div style={{ flex: 1.5, display: 'flex', flexDirection: 'column', gap: '16px' }}>
          <div style={{ color: COLORS.subtext, fontWeight: 900, letterSpacing: '2px', marginBottom: '16px' }}>RULES OF DEBUGGING</div>
          {[
            { rule: 'RULE 1', text: <><code style={{ color: COLORS.blue }}>input()</code> gives text.</> },
            { rule: 'RULE 2', text: 'Conversion can fail if the source text cannot represent the requested type.' },
            { rule: 'RULE 3', text: 'Read the actual value before blaming the function.' },
            { rule: 'RULE 4', text: 'Check the current type and requested type.' },
            { rule: 'RULE 5', text: 'Use the error to understand what happened.' }
          ].map((r, i) => (
            <div key={i} style={{ display: 'flex', gap: '16px', background: COLORS.panel, padding: '24px', borderRadius: '12px', border: `1px solid ${COLORS.border}`, alignItems: 'center' }}>
              <div style={{ color: COLORS.amber, fontWeight: 900, whiteSpace: 'nowrap' }}>{r.rule}</div>
              <div style={{ color: COLORS.text, fontSize: '1.1rem' }}>{r.text}</div>
            </div>
          ))}
        </div>
        
        <div style={{ flex: 1, background: COLORS.bg, borderRadius: '24px', border: `1px solid ${COLORS.border}`, padding: '40px' }}>
           <div style={{ color: COLORS.subtext, fontWeight: 900, letterSpacing: '2px', marginBottom: '32px' }}>DEBUGGING FORMULA</div>
           <div style={{ display: 'flex', flexDirection: 'column', gap: '16px', fontFamily: '"JetBrains Mono", monospace', fontWeight: 900, fontSize: '1.1rem', marginBottom: '32px' }}>
             <div style={{ color: COLORS.blue }}>VALUE</div>
             <ArrowDown size={16} color={COLORS.subtext} />
             <div style={{ color: COLORS.blue }}>TYPE</div>
             <ArrowDown size={16} color={COLORS.subtext} />
             <div style={{ color: COLORS.purple }}>OPERATION</div>
             <ArrowDown size={16} color={COLORS.subtext} />
             <div style={{ color: COLORS.text }}>RESULT</div>
           </div>
           
           <div style={{ borderTop: `1px dashed ${COLORS.border}`, paddingTop: '32px' }}>
             <div style={{ color: COLORS.subtext, marginBottom: '16px', fontStyle: 'italic' }}>If result fails:</div>
             <div style={{ display: 'flex', flexDirection: 'column', gap: '16px', fontFamily: '"JetBrains Mono", monospace', fontWeight: 900, fontSize: '1.1rem' }}>
               <div style={{ color: COLORS.red }}>ERROR</div>
               <ArrowDown size={16} color={COLORS.subtext} />
               <div style={{ color: COLORS.amber }}>REASON</div>
               <ArrowDown size={16} color={COLORS.subtext} />
               <div style={{ color: COLORS.green }}>FIX</div>
               <ArrowDown size={16} color={COLORS.subtext} />
               <div style={{ color: COLORS.green }}>TEST AGAIN</div>
             </div>
           </div>
        </div>
      </div>

    </div>
  );
};

export default ConversionFailureLab;
