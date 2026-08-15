import React, { useState, useEffect, useRef } from 'react';
import { motion, AnimatePresence } from 'framer-motion';
import { Terminal as TerminalIcon, Play, ArrowRight, ArrowDown, HelpCircle, CheckCircle, XCircle, Box, Settings, Cpu, Activity, Code, Eye, RefreshCw, ChevronRight, AlertTriangle } from 'lucide-react';

const Card = ({ children, style = {} }: any) => (
  <div style={{ background: '#18181b', borderRadius: '12px', border: '1px solid #27272a', padding: '24px', ...style }}>
    {children}
  </div>
);

// We define all sections as sub-components inside the file to keep it organized.

const Section1_Hero = () => (
  <div style={{ width: '100%', marginBottom: '40px', textAlign: 'center', display: 'flex', flexDirection: 'column', alignItems: 'center' }}>
    {/* 3. SECTION HERO */}
    <div style={{ textAlign: 'center', marginBottom: '50px', fontFamily: '"Inter", sans-serif' }}>
      <div className="text-[#94a3b8] text-sm font-extrabold tracking-widest mb-4 uppercase">
          SECTION 03
        </div>
      <h1 style={{ fontSize: '2.25rem', fontWeight: 900, letterSpacing: '-1.5px', marginTop: 0, marginBottom: '16px', color: '#f8fafc' }}>
        What Is an Expression?
      </h1>
      <p style={{ fontSize: '1.1rem', color: '#a855f7', fontWeight: 600 }}>
        Code Python Can Evaluate
      </p>
    </div>
    <div style={{ background: 'linear-gradient(145deg, #18181b 0%, #09090b 100%)', borderRadius: '16px', border: '1px solid rgba(168, 85, 247, 0.3)', padding: '32px', boxShadow: '0 20px 40px rgba(0,0,0,0.4)', maxWidth: '700px', margin: '0 auto', textAlign: 'left' }}>
      <h4 style={{ color: '#d8b4fe', fontSize: '0.9rem', letterSpacing: '1.5px', marginTop: 0, marginBottom: '20px', display: 'flex', alignItems: 'center', gap: '8px' }}><Box size={16}/> EXPRESSION</h4>
      <p style={{ fontSize: '1.15rem', color: '#e2e8f0', lineHeight: 1.7, margin: '0 0 12px 0' }}>
        An expression is a piece of Python code that Python can evaluate to produce a value.
      </p>
      <p style={{ fontSize: '1.15rem', color: '#a1a1aa', margin: '0 0 16px 0' }}>
        Think of it as a question you give Python:
      </p>
      <div style={{ background: 'rgba(168, 85, 247, 0.1)', borderLeft: '4px solid #a855f7', padding: '16px 24px', fontSize: '1.3rem', color: '#f8fafc', fontStyle: 'italic', fontWeight: 600 }}>
        "What value does this produce?"
      </div>
    </div>
  </div>
);

const Section2_RealLife = () => (
  <div style={{ width: '100%', marginBottom: '40px' }}>
    <h3 style={{ fontSize: '1.5rem', color: '#f8fafc', marginBottom: '24px', textAlign: 'center' }}>Think About It Outside Python</h3>
    <div style={{ display: 'flex', flexDirection: 'column', alignItems: 'center', gap: '24px' }}>
      <div style={{ display: 'flex', alignItems: 'center', gap: '32px', background: '#18181b', padding: '32px 48px', borderRadius: '16px', border: '1px solid #27272a' }}>
        <div style={{ textAlign: 'center' }}>
          <div style={{ fontSize: '0.8rem', color: '#a1a1aa', letterSpacing: '1px', marginBottom: '12px' }}>PRICE</div>
          <div style={{ fontSize: '2rem', color: '#34d399', fontWeight: 700 }}>₹80</div>
        </div>
        <div style={{ fontSize: '2rem', color: '#52525b' }}>×</div>
        <div style={{ textAlign: 'center' }}>
          <div style={{ fontSize: '0.8rem', color: '#a1a1aa', letterSpacing: '1px', marginBottom: '12px' }}>QUANTITY</div>
          <div style={{ fontSize: '2rem', color: '#34d399', fontWeight: 700 }}>3</div>
        </div>
      </div>
      
      <ArrowDown size={32} color="#52525b" />
      
      <div style={{ textAlign: 'center', background: 'rgba(52, 211, 153, 0.1)', padding: '24px 64px', borderRadius: '16px', border: '1px solid rgba(52, 211, 153, 0.3)' }}>
        <div style={{ fontSize: '0.9rem', color: '#6ee7b7', letterSpacing: '1px', marginBottom: '12px' }}>TOTAL</div>
        <div style={{ fontSize: '2.5rem', color: '#10b981', fontWeight: 800 }}>₹240</div>
      </div>
    </div>
    
    <p style={{ textAlign: 'center', color: '#a1a1aa', fontSize: '1.1rem', maxWidth: '600px', margin: '40px auto 0 auto', lineHeight: 1.6 }}>
      You gave the calculation two values and one operation. The calculation produces a new value.<br/><br/>
      <div style={{ display: 'flex', flexDirection: 'column', alignItems: 'center', gap: '16px', marginTop: '24px' }}>
         <div style={{ fontSize: '0.9rem', color: '#52525b', letterSpacing: '2px' }}>REAL WORLD</div>
         <ArrowDown size={20} color="#52525b" />
         <div style={{ color: '#e2e8f0', fontWeight: 600, background: '#18181b', padding: '12px 24px', borderRadius: '8px', border: '1px solid #3f3f46' }}>Python does the same thing with expressions.</div>
      </div>
    </p>
  </div>
);

const Section3_FirstPython = () => {
  const [revealed, setRevealed] = useState(false);
  
  return (
    <div style={{ width: '100%', marginBottom: '40px', display: 'flex', flexDirection: 'column', alignItems: 'center' }}>
      <h3 style={{ fontSize: '1.5rem', color: '#f8fafc', marginBottom: '24px' }}>Your First Expression</h3>
      
      <div style={{ background: '#09090b', borderRadius: '12px', border: '1px solid #27272a', width: '100%', maxWidth: '600px', overflow: 'hidden', boxShadow: '0 10px 30px rgba(0,0,0,0.5)' }}>
        <div style={{ background: '#18181b', padding: '12px 16px', display: 'flex', alignItems: 'center', gap: '8px', borderBottom: '1px solid #27272a' }}>
          <div style={{ width: 12, height: 12, borderRadius: '50%', background: '#ef4444' }} />
          <div style={{ width: 12, height: 12, borderRadius: '50%', background: '#f59e0b' }} />
          <div style={{ width: 12, height: 12, borderRadius: '50%', background: '#10b981' }} />
          <span style={{ color: '#a1a1aa', fontSize: '0.8rem', marginLeft: '12px', fontFamily: 'monospace' }}>script.py</span>
        </div>
        <div style={{ padding: '40px', fontFamily: '"JetBrains Mono", monospace', fontSize: '1.3rem', lineHeight: 2.2 }}>
          <div style={{ color: '#e2e8f0' }}>age <span style={{ color: '#f43f5e' }}>=</span> <span style={{ color: '#f97316' }}>22</span></div>
          <div style={{ color: '#e2e8f0', position: 'relative' }}>
            next_age <span style={{ color: '#f43f5e' }}>=</span> <span style={{ display: 'inline-block', position: 'relative' }}>
              age <span style={{ color: '#a855f7' }}>+</span> 1
              <div style={{ position: 'absolute', bottom: '-4px', left: '-4px', right: '-4px', height: '100%', borderBottom: '2px solid #a855f7', borderLeft: '2px solid #a855f7', borderRight: '2px solid #a855f7', zIndex: 0 }}></div>
              <div style={{ position: 'absolute', bottom: '-34px', left: '50%', transform: 'translateX(-50%)', color: '#a855f7', fontSize: '0.75rem', fontWeight: 700, letterSpacing: '1.5px' }}>EXPRESSION</div>
            </span>
          </div>
        </div>
      </div>
      
      <div style={{ marginTop: '32px', textAlign: 'center', height: '120px' }}>
        <p style={{ color: '#e2e8f0', fontSize: '1.1rem', marginBottom: '24px' }}>What is Python supposed to do with this?</p>
        {!revealed ? (
          <button 
            onClick={() => setRevealed(true)}
            style={{ background: '#3b82f6', color: '#fff', border: 'none', padding: '16px 40px', borderRadius: '8px', fontSize: '1.1rem', fontWeight: 600, cursor: 'pointer', boxShadow: '0 4px 15px rgba(59, 130, 246, 0.3)', transition: 'transform 0.1s' }}
            onMouseDown={(e) => e.currentTarget.style.transform = 'scale(0.95)'}
            onMouseUp={(e) => e.currentTarget.style.transform = 'scale(1)'}
          >
            PREDICT THE VALUE
          </button>
        ) : (
          <motion.div initial={{ opacity: 0, scale: 0.9 }} animate={{ opacity: 1, scale: 1 }} style={{ background: 'rgba(16, 185, 129, 0.1)', border: '1px solid rgba(16, 185, 129, 0.3)', padding: '20px 48px', borderRadius: '12px', color: '#34d399', fontSize: '2rem', fontWeight: 700, fontFamily: '"JetBrains Mono", monospace' }}>
            23
          </motion.div>
        )}
      </div>
    </div>
  );
};

const Section4_Anatomy = () => {
  return (
    <div style={{ width: '100%', marginBottom: '40px', display: 'flex', flexDirection: 'column', alignItems: 'center' }}>
      <h3 style={{ fontSize: '1.5rem', color: '#f8fafc', marginBottom: '24px' }}>Let's Take It Apart</h3>
      
      <div style={{ display: 'flex', flexDirection: 'column', alignItems: 'center', gap: '32px', background: '#0a0a0a', border: '1px solid #27272a', borderRadius: '16px', padding: '64px 48px', width: '100%', maxWidth: '700px' }}>
        <div style={{ display: 'flex', gap: '64px', alignItems: 'flex-start', fontFamily: '"JetBrains Mono", monospace', fontSize: '2.5rem' }}>
          <div style={{ color: '#e2e8f0', display: 'flex', flexDirection: 'column', alignItems: 'center', gap: '20px' }}>
            <span>age</span>
            <div style={{ width: '2px', height: '40px', background: '#3f3f46' }}></div>
            <span style={{ fontSize: '0.9rem', color: '#94a3b8', letterSpacing: '1.5px', fontFamily: 'system-ui' }}>OPERAND</span>
          </div>
          <div style={{ color: '#a855f7', display: 'flex', flexDirection: 'column', alignItems: 'center', gap: '20px' }}>
            <span>+</span>
            <div style={{ width: '2px', height: '40px', background: '#3f3f46' }}></div>
            <span style={{ fontSize: '0.9rem', color: '#c084fc', letterSpacing: '1.5px', fontFamily: 'system-ui' }}>OPERATOR</span>
          </div>
          <div style={{ color: '#f97316', display: 'flex', flexDirection: 'column', alignItems: 'center', gap: '20px' }}>
            <span>1</span>
            <div style={{ width: '2px', height: '40px', background: '#3f3f46' }}></div>
            <span style={{ fontSize: '0.9rem', color: '#94a3b8', letterSpacing: '1.5px', fontFamily: 'system-ui' }}>OPERAND</span>
          </div>
        </div>
        
        <div style={{ display: 'flex', flexDirection: 'column', alignItems: 'center', marginTop: '20px' }}>
           <div style={{ width: '100%', maxWidth: '300px', height: '2px', background: '#3f3f46', position: 'relative' }}>
              <div style={{ position: 'absolute', left: 0, top: 0, width: '2px', height: '20px', background: '#3f3f46' }}></div>
              <div style={{ position: 'absolute', left: '50%', top: 0, width: '2px', height: '20px', background: '#3f3f46' }}></div>
              <div style={{ position: 'absolute', right: 0, top: 0, width: '2px', height: '20px', background: '#3f3f46' }}></div>
              <div style={{ position: 'absolute', left: '50%', bottom: 0, width: '2px', height: '20px', background: '#3f3f46' }}></div>
           </div>
           
           <ArrowDown size={24} color="#52525b" style={{ marginTop: '20px' }} />
           
           <div style={{ background: 'rgba(168, 85, 247, 0.1)', border: '1px solid rgba(168, 85, 247, 0.3)', padding: '16px 40px', borderRadius: '12px', color: '#d8b4fe', fontSize: '1.1rem', letterSpacing: '3px', fontWeight: 700, marginTop: '24px' }}>
            EXPRESSION
           </div>
        </div>
      </div>
    </div>
  );
};

const Section5_ExecutionEngine = () => {
  const [step, setStep] = useState(0);
  
  return (
    <div style={{ width: '100%', marginBottom: '40px', display: 'flex', flexDirection: 'column', alignItems: 'center' }}>
      <h3 style={{ fontSize: '1.5rem', color: '#f8fafc', marginBottom: '24px' }}>Python Evaluation Engine</h3>
      <p style={{ color: '#a1a1aa', marginBottom: '24px', fontSize: '1.1rem' }}>Watch exactly how Python processes this.</p>
      
      <div style={{ background: '#0a0a0a', border: '1px solid #27272a', borderRadius: '16px', padding: '60px 40px', width: '100%', maxWidth: '700px', position: 'relative', display: 'flex', flexDirection: 'column', alignItems: 'center', minHeight: '400px' }}>
        
        <div style={{ position: 'absolute', top: '24px', left: '24px', color: '#3f3f46', fontFamily: 'monospace', fontSize: '0.8rem' }}>
          age = 22
        </div>

        <div style={{ fontFamily: '"JetBrains Mono", monospace', fontSize: '2rem', display: 'flex', justifyContent: 'center', gap: '48px', marginBottom: '24px', marginTop: '60px', transition: 'all 0.3s ease' }}>
          <div style={{ display: 'flex', flexDirection: 'column', alignItems: 'center', position: 'relative' }}>
            <AnimatePresence>
              {step >= 1 && (
                <motion.div initial={{ opacity: 0, y: 10 }} animate={{ opacity: 1, y: 0 }} style={{ position: 'absolute', bottom: '100%', display: 'flex', flexDirection: 'column', alignItems: 'center', gap: '4px', marginBottom: '8px' }}>
                  <span style={{ fontSize: '0.7rem', color: '#94a3b8', letterSpacing: '2px', fontFamily: 'system-ui', background: '#18181b', padding: '4px 10px', borderRadius: '6px', border: '1px solid #3f3f46', whiteSpace: 'nowrap' }}>OPERAND</span>
                  <div style={{ width: '2px', height: '16px', background: '#3f3f46' }}></div>
                </motion.div>
              )}
            </AnimatePresence>
            <div style={{ display: 'flex', justifyContent: 'center', alignItems: 'center', padding: '8px 16px', borderRadius: '16px', border: step === 1 ? '2px solid #3b82f6' : '2px solid transparent', background: step === 1 ? 'rgba(59, 130, 246, 0.1)' : 'transparent', transition: 'all 0.3s ease' }}>
               <span style={{ color: '#e2e8f0', opacity: step >= 0 ? 1 : 0.3 }}>age</span>
            </div>
            <AnimatePresence>
              {step >= 2 && (
                <motion.div initial={{ opacity: 0, y: -10 }} animate={{ opacity: 1, y: 0 }} style={{ position: 'absolute', top: '100%', display: 'flex', flexDirection: 'column', alignItems: 'center' }}>
                  <ArrowDown size={20} color="#52525b" style={{ margin: '8px 0' }} />
                  <span style={{ color: '#f97316' }}>22</span>
                </motion.div>
              )}
            </AnimatePresence>
          </div>
          
          <div style={{ display: 'flex', flexDirection: 'column', alignItems: 'center', position: 'relative' }}>
            <AnimatePresence>
              {step >= 3 && (
                <motion.div initial={{ opacity: 0, y: 10 }} animate={{ opacity: 1, y: 0 }} style={{ position: 'absolute', bottom: '100%', display: 'flex', flexDirection: 'column', alignItems: 'center', gap: '4px', marginBottom: '8px' }}>
                  <span style={{ fontSize: '0.7rem', color: '#c084fc', letterSpacing: '2px', fontFamily: 'system-ui', background: '#18181b', padding: '4px 10px', borderRadius: '6px', border: '1px solid rgba(168, 85, 247, 0.4)', whiteSpace: 'nowrap' }}>OPERATOR</span>
                  <div style={{ width: '2px', height: '16px', background: 'rgba(168, 85, 247, 0.5)' }}></div>
                </motion.div>
              )}
            </AnimatePresence>
            <div style={{ display: 'flex', justifyContent: 'center', alignItems: 'center', padding: '8px 16px', borderRadius: '16px', border: step === 3 ? '2px solid #a855f7' : '2px solid transparent', background: step === 3 ? 'rgba(168, 85, 247, 0.1)' : 'transparent', transition: 'all 0.3s ease' }}>
               <span style={{ color: '#a855f7', opacity: step >= 3 ? 1 : 0.3 }}>+</span>
            </div>
          </div>
          
          <div style={{ display: 'flex', flexDirection: 'column', alignItems: 'center', position: 'relative' }}>
            <AnimatePresence>
              {step >= 4 && (
                <motion.div initial={{ opacity: 0, y: 10 }} animate={{ opacity: 1, y: 0 }} style={{ position: 'absolute', bottom: '100%', display: 'flex', flexDirection: 'column', alignItems: 'center', gap: '4px', marginBottom: '8px' }}>
                  <span style={{ fontSize: '0.7rem', color: '#94a3b8', letterSpacing: '2px', fontFamily: 'system-ui', background: '#18181b', padding: '4px 10px', borderRadius: '6px', border: '1px solid #3f3f46', whiteSpace: 'nowrap' }}>OPERAND</span>
                  <div style={{ width: '2px', height: '16px', background: '#3f3f46' }}></div>
                </motion.div>
              )}
            </AnimatePresence>
            <div style={{ display: 'flex', justifyContent: 'center', alignItems: 'center', padding: '8px 16px', borderRadius: '16px', border: step === 4 ? '2px solid #f97316' : '2px solid transparent', background: step === 4 ? 'rgba(249, 115, 22, 0.1)' : 'transparent', opacity: step >= 4 ? 1 : 0.3, transition: 'all 0.3s ease' }}>
               <span style={{ color: '#f97316' }}>1</span>
            </div>
          </div>
        </div>
        
        <AnimatePresence>
          {step >= 5 && (
            <motion.div initial={{ opacity: 0, scale: 0.9 }} animate={{ opacity: 1, scale: 1 }} style={{ display: 'flex', flexDirection: 'column', alignItems: 'center', marginTop: '60px' }}>
              <div style={{ width: '100%', maxWidth: '300px', height: '1px', background: '#3f3f46', marginBottom: '24px' }}></div>
              <div style={{ display: 'flex', gap: '24px', fontFamily: '"JetBrains Mono", monospace', fontSize: '2.5rem', color: '#e2e8f0', filter: step === 5 ? 'drop-shadow(0 0 15px rgba(168,85,247,0.3))' : 'none' }}>
                <span style={{ color: '#f97316' }}>22</span> <span style={{ color: '#a855f7' }}>+</span> <span style={{ color: '#f97316' }}>1</span>
              </div>
            </motion.div>
          )}
        </AnimatePresence>
        
        <AnimatePresence>
          {step >= 6 && (
            <motion.div initial={{ opacity: 0, y: 20 }} animate={{ opacity: 1, y: 0 }} style={{ display: 'flex', flexDirection: 'column', alignItems: 'center', marginTop: '40px' }}>
              <ArrowDown size={32} color="#10b981" style={{ marginBottom: '24px' }} />
              <div style={{ background: 'rgba(16, 185, 129, 0.1)', border: '1px solid rgba(16, 185, 129, 0.3)', padding: '16px 64px', borderRadius: '16px', color: '#34d399', fontSize: '3rem', fontFamily: '"JetBrains Mono", monospace', fontWeight: 800 }}>
                23
              </div>
            </motion.div>
          )}
        </AnimatePresence>
      </div>
      
      <div style={{ display: 'flex', gap: '16px', marginTop: '40px' }}>
        <button disabled={step === 0} onClick={() => setStep(0)} style={{ background: 'transparent', border: '1px solid #3f3f46', color: '#a1a1aa', padding: '12px 24px', borderRadius: '8px', cursor: step === 0 ? 'not-allowed' : 'pointer', display: 'flex', alignItems: 'center', gap: '8px' }}><RefreshCw size={16}/> Reset</button>
        <button disabled={step >= 6} onClick={() => setStep(s => s + 1)} style={{ background: '#a855f7', color: '#fff', border: 'none', padding: '12px 32px', borderRadius: '8px', fontWeight: 600, cursor: step >= 6 ? 'not-allowed' : 'pointer', display: 'flex', alignItems: 'center', gap: '8px' }}>Next Step <ChevronRight size={18}/></button>
      </div>
      
      <div style={{ marginTop: '32px', color: '#e2e8f0', fontSize: '1.1rem', height: '30px', fontWeight: 500 }}>
        {step === 0 && ""}
        {step === 1 && "1. Python looks up the variable 'age'"}
        {step === 2 && "2. Python resolves 'age' to its value: 22"}
        {step === 3 && "3. Python identifies the operator: addition"}
        {step === 4 && "4. Python identifies the second operand: 1"}
        {step === 5 && "5. Python evaluates the full expression: 22 + 1"}
        {step === 6 && "6. The expression produces the final result: 23"}
      </div>
    </div>
  );
};

const Section6_Pipeline = () => (
  <div style={{ width: '100%', marginBottom: '40px', display: 'flex', flexDirection: 'column', alignItems: 'center' }}>
    <div style={{ display: 'flex', flexDirection: 'column', alignItems: 'center', gap: '16px', width: '100%', maxWidth: '400px' }}>
      
      <div style={{ background: '#18181b', border: '1px solid rgba(168, 85, 247, 0.5)', padding: '24px 48px', borderRadius: '16px', textAlign: 'center', width: '100%' }}>
        <div style={{ fontFamily: '"JetBrains Mono", monospace', fontSize: '1.8rem', color: '#e2e8f0', marginBottom: '12px' }}>age <span style={{color:'#a855f7'}}>+</span> 1</div>
        <div style={{ fontSize: '0.9rem', color: '#d8b4fe', letterSpacing: '3px', fontWeight: 700 }}>EXPRESSION</div>
      </div>
      
      <div style={{ height: '40px', width: '2px', background: 'linear-gradient(to bottom, #a855f7, #3b82f6)' }}></div>
      <ArrowDown size={24} color="#3b82f6" />
      
      <div style={{ background: 'rgba(59, 130, 246, 0.1)', border: '1px solid rgba(59, 130, 246, 0.4)', padding: '24px 48px', borderRadius: '16px', textAlign: 'center', display: 'flex', flexDirection: 'column', alignItems: 'center', gap: '12px', width: '100%' }}>
        <Cpu size={32} color="#60a5fa" />
        <div style={{ fontSize: '1.1rem', color: '#bfdbfe', fontWeight: 600 }}>Python evaluates it</div>
      </div>
      
      <div style={{ height: '40px', width: '2px', background: 'linear-gradient(to bottom, #3b82f6, #10b981)' }}></div>
      <ArrowDown size={24} color="#10b981" />
      
      <div style={{ background: 'rgba(16, 185, 129, 0.1)', border: '1px solid rgba(16, 185, 129, 0.4)', padding: '24px 48px', borderRadius: '16px', textAlign: 'center', width: '100%' }}>
        <div style={{ fontFamily: '"JetBrains Mono", monospace', fontSize: '2.5rem', color: '#34d399', fontWeight: 800, marginBottom: '8px' }}>23</div>
        <div style={{ fontSize: '0.9rem', color: '#6ee7b7', letterSpacing: '3px', fontWeight: 700 }}>RESULT</div>
      </div>
      
    </div>
  </div>
);

const Section7_SecondExample = () => {
  const [step, setStep] = useState(0);

  return (
    <div style={{ width: '100%', marginBottom: '40px', display: 'flex', flexDirection: 'column', alignItems: 'center' }}>
      <h3 style={{ fontSize: '1.5rem', color: '#f8fafc', marginBottom: '24px' }}>Expressions Can Ask Questions Too</h3>
      
      <div style={{ display: 'flex', gap: '48px', alignItems: 'flex-start', flexWrap: 'wrap', justifyContent: 'center' }}>
         <div style={{ background: '#09090b', borderRadius: '12px', border: '1px solid #27272a', width: '300px', overflow: 'hidden' }}>
          <div style={{ background: '#18181b', padding: '12px 16px', borderBottom: '1px solid #27272a' }}>
            <span style={{ color: '#a1a1aa', fontSize: '0.8rem', fontFamily: 'monospace' }}>script.py</span>
          </div>
          <div style={{ padding: '32px', fontFamily: '"JetBrains Mono", monospace', fontSize: '1.5rem', textAlign: 'center' }}>
            <span style={{ color: '#f97316' }}>10</span> <span style={{ color: '#38bdf8' }}>&gt;</span> <span style={{ color: '#f97316' }}>5</span>
          </div>
         </div>

         <div style={{ display: 'flex', flexDirection: 'column', alignItems: 'center', minWidth: '350px' }}>
            <div style={{ display: 'flex', gap: '24px', alignItems: 'center', fontFamily: '"JetBrains Mono", monospace', fontSize: '1.5rem', marginBottom: '24px' }}>
                <div style={{ display: 'flex', flexDirection: 'column', alignItems: 'center' }}>
                   <span style={{ color: '#f97316' }}>10</span>
                   <span style={{ fontSize: '0.6rem', color: '#94a3b8', letterSpacing: '1px', marginTop: '8px', fontFamily: 'system-ui' }}>LEFT VALUE</span>
                </div>
                <div style={{ display: 'flex', flexDirection: 'column', alignItems: 'center' }}>
                   <span style={{ color: '#38bdf8' }}>&gt;</span>
                   <span style={{ fontSize: '0.6rem', color: '#7dd3fc', letterSpacing: '1px', marginTop: '8px', fontFamily: 'system-ui' }}>COMPARISON OPERATOR</span>
                </div>
                <div style={{ display: 'flex', flexDirection: 'column', alignItems: 'center' }}>
                   <span style={{ color: '#f97316' }}>5</span>
                   <span style={{ fontSize: '0.6rem', color: '#94a3b8', letterSpacing: '1px', marginTop: '8px', fontFamily: 'system-ui' }}>RIGHT VALUE</span>
                </div>
            </div>

            <button onClick={() => setStep(1)} disabled={step > 0} style={{ background: step > 0 ? '#27272a' : '#3b82f6', color: step > 0 ? '#52525b' : '#fff', border: 'none', padding: '10px 24px', borderRadius: '8px', cursor: step > 0 ? 'default' : 'pointer', fontWeight: 600 }}>Evaluate Comparison</button>

            {step > 0 && (
               <motion.div initial={{ opacity: 0, y: 10 }} animate={{ opacity: 1, y: 0 }} style={{ marginTop: '24px', display: 'flex', flexDirection: 'column', alignItems: 'center' }}>
                 <ArrowDown size={24} color="#52525b" style={{ marginBottom: '16px' }} />
                 <div style={{ background: '#0a0a0a', border: '1px solid #38bdf8', padding: '16px 48px', borderRadius: '12px', color: '#38bdf8', fontSize: '2rem', fontFamily: '"JetBrains Mono", monospace', fontWeight: 800 }}>
                   True
                 </div>
               </motion.div>
            )}
         </div>
      </div>
      
      <p style={{ marginTop: '40px', color: '#e2e8f0', fontSize: '1.1rem', maxWidth: '600px', textAlign: 'center', lineHeight: 1.6, borderLeft: '4px solid #38bdf8', paddingLeft: '24px' }}>
        An expression does not have to produce a number. It can produce <strong>True</strong> or <strong>False</strong> too.
      </p>
    </div>
  )
}

const Section8_Comparison = () => (
   <div style={{ width: '100%', marginBottom: '40px' }}>
     <div style={{ display: 'grid', gridTemplateColumns: '1fr 1fr', gap: '32px', maxWidth: '900px', margin: '0 auto' }}>
        <div style={{ background: '#18181b', borderRadius: '16px', border: '1px solid #27272a', padding: '40px', display: 'flex', flexDirection: 'column', alignItems: 'center', textAlign: 'center' }}>
           <div style={{ fontFamily: '"JetBrains Mono", monospace', fontSize: '1.8rem', color: '#e2e8f0', marginBottom: '24px' }}>
             age <span style={{ color: '#a855f7' }}>+</span> 1
           </div>
           <div style={{ background: 'rgba(16, 185, 129, 0.1)', border: '1px solid rgba(16, 185, 129, 0.3)', padding: '12px 32px', borderRadius: '8px', color: '#34d399', fontSize: '1.5rem', fontFamily: '"JetBrains Mono", monospace', fontWeight: 700, marginBottom: '24px' }}>
              23
           </div>
           <div style={{ color: '#a1a1aa', fontSize: '1rem', letterSpacing: '1px' }}>Produces a number</div>
        </div>

        <div style={{ background: '#18181b', borderRadius: '16px', border: '1px solid #27272a', padding: '40px', display: 'flex', flexDirection: 'column', alignItems: 'center', textAlign: 'center' }}>
           <div style={{ fontFamily: '"JetBrains Mono", monospace', fontSize: '1.8rem', color: '#e2e8f0', marginBottom: '24px' }}>
             <span style={{ color: '#f97316' }}>10</span> <span style={{ color: '#38bdf8' }}>&gt;</span> <span style={{ color: '#f97316' }}>5</span>
           </div>
           <div style={{ background: 'rgba(56, 189, 248, 0.1)', border: '1px solid rgba(56, 189, 248, 0.3)', padding: '12px 32px', borderRadius: '8px', color: '#38bdf8', fontSize: '1.5rem', fontFamily: '"JetBrains Mono", monospace', fontWeight: 700, marginBottom: '24px' }}>
              True
           </div>
           <div style={{ color: '#a1a1aa', fontSize: '1rem', letterSpacing: '1px' }}>Produces a Boolean value</div>
        </div>
     </div>

     <div style={{ textAlign: 'center', marginTop: '40px' }}>
       <div style={{ fontSize: '1.5rem', color: '#f8fafc', fontWeight: 600, marginBottom: '12px' }}>Both are expressions.</div>
       <div style={{ fontSize: '1.1rem', color: '#a1a1aa' }}>Because Python can evaluate both and produce a value.</div>
     </div>
   </div>
)

const Section9_Print = () => (
  <div style={{ width: '100%', marginBottom: '40px', display: 'flex', flexDirection: 'column', alignItems: 'center' }}>
     <h3 style={{ fontSize: '1.5rem', color: '#f8fafc', marginBottom: '24px' }}>Expression Inside a Larger Instruction</h3>

     <div style={{ background: '#09090b', borderRadius: '12px', border: '1px solid #27272a', width: '100%', maxWidth: '700px', overflow: 'hidden' }}>
        <div style={{ padding: '48px', fontFamily: '"JetBrains Mono", monospace', fontSize: '1.8rem', display: 'flex', justifyContent: 'center' }}>
           <span style={{ color: '#3b82f6' }}>print</span>
           <span style={{ color: '#e2e8f0' }}>(</span>
           <span style={{ position: 'relative', display: 'inline-block' }}>
              <span style={{ color: '#e2e8f0' }}>age </span>
              <span style={{ color: '#a855f7' }}>+</span>
              <span style={{ color: '#f97316' }}> 1</span>
              <div style={{ position: 'absolute', bottom: '-8px', left: '-4px', right: '-4px', height: '2px', background: '#a855f7' }}></div>
              <div style={{ position: 'absolute', bottom: '-28px', left: '50%', transform: 'translateX(-50%)', color: '#a855f7', fontSize: '0.8rem', fontWeight: 700, letterSpacing: '1px', fontFamily: 'system-ui' }}>EXPRESSION</div>
           </span>
           <span style={{ color: '#e2e8f0' }}>)</span>
        </div>
     </div>

     <div style={{ display: 'flex', gap: '64px', marginTop: '32px', alignItems: 'flex-start' }}>
        <div style={{ display: 'flex', flexDirection: 'column', alignItems: 'center', gap: '16px' }}>
           <div style={{ color: '#e2e8f0', fontFamily: '"JetBrains Mono", monospace', fontSize: '1.1rem' }}>age + 1</div>
           <ArrowDown size={20} color="#a855f7" />
           <div style={{ color: '#a1a1aa', fontSize: '0.9rem' }}>gets evaluated</div>
           <div style={{ background: 'rgba(16, 185, 129, 0.1)', color: '#34d399', padding: '8px 16px', borderRadius: '8px', fontFamily: '"JetBrains Mono", monospace', fontWeight: 700, fontSize: '1.1rem' }}>23</div>
        </div>

        <div style={{ width: '2px', height: '150px', background: '#27272a' }}></div>

        <div style={{ display: 'flex', flexDirection: 'column', alignItems: 'center', gap: '16px' }}>
           <div style={{ color: '#e2e8f0', fontFamily: '"JetBrains Mono", monospace', fontSize: '1.1rem' }}>print()</div>
           <ArrowDown size={20} color="#3b82f6" />
           <div style={{ color: '#a1a1aa', fontSize: '0.9rem' }}>displays resulting value</div>
           <div style={{ border: '1px solid #3f3f46', background: '#0a0a0a', color: '#e2e8f0', padding: '8px 16px', borderRadius: '8px', fontFamily: '"JetBrains Mono", monospace', fontSize: '1.1rem' }}>23</div>
        </div>
     </div>
  </div>
)

const Section10_Terminal = () => {
  const [stage, setStage] = useState(0);

  useEffect(() => {
     if (stage === 1) {
        setTimeout(() => setStage(2), 1000);
     } else if (stage === 3) {
        setTimeout(() => setStage(4), 1500);
     }
  }, [stage]);

  return (
    <div style={{ width: '100%', marginBottom: '40px', display: 'flex', flexDirection: 'column', alignItems: 'center' }}>
      <h3 style={{ fontSize: '1.5rem', color: '#f8fafc', marginBottom: '32px' }}>Real Terminal Execution</h3>
      
      <div style={{ background: '#09090b', borderRadius: '12px', border: '1px solid #27272a', width: '100%', maxWidth: '600px', overflow: 'hidden', boxShadow: '0 10px 30px rgba(0,0,0,0.5)' }}>
        <div style={{ background: '#18181b', padding: '12px 16px', display: 'flex', alignItems: 'center', borderBottom: '1px solid #27272a' }}>
          <TerminalIcon size={16} color="#a1a1aa" style={{ marginRight: '12px' }} />
          <span style={{ color: '#a1a1aa', fontSize: '0.8rem', fontFamily: 'monospace', letterSpacing: '1px' }}>PYTHON TERMINAL</span>
        </div>
        <div style={{ padding: '32px', fontFamily: '"JetBrains Mono", monospace', fontSize: '1.1rem', minHeight: '200px' }}>
           {stage >= 1 && (
             <div style={{ color: '#e2e8f0', marginBottom: '12px' }}>
               <span style={{ color: '#3b82f6' }}>&gt;&gt;&gt;</span> age = 22
             </div>
           )}
           {stage >= 3 && (
             <div style={{ color: '#e2e8f0', marginBottom: '12px' }}>
               <span style={{ color: '#3b82f6' }}>&gt;&gt;&gt;</span> print(age + 1)
             </div>
           )}
           {stage >= 4 && (
             <motion.div initial={{ opacity: 0 }} animate={{ opacity: 1 }} style={{ color: '#e2e8f0', marginTop: '8px' }}>
               23
             </motion.div>
           )}

           {(stage === 0 || stage === 2) && (
              <div style={{ color: '#3b82f6', opacity: 0.7, animation: 'pulse 1s infinite' }}>&gt;&gt;&gt; _</div>
           )}
        </div>
      </div>

      <div style={{ marginTop: '32px', display: 'flex', gap: '16px' }}>
         <button onClick={() => setStage(1)} disabled={stage !== 0} style={{ background: stage === 0 ? '#3b82f6' : '#27272a', color: stage === 0 ? '#fff' : '#52525b', border: 'none', padding: '12px 24px', borderRadius: '8px', cursor: stage === 0 ? 'pointer' : 'default', fontWeight: 600 }}>Run: age = 22</button>
         <button onClick={() => setStage(3)} disabled={stage !== 2} style={{ background: stage === 2 ? '#3b82f6' : '#27272a', color: stage === 2 ? '#fff' : '#52525b', border: 'none', padding: '12px 24px', borderRadius: '8px', cursor: stage === 2 ? 'pointer' : 'default', fontWeight: 600 }}>Run: print(age + 1)</button>
         <button onClick={() => setStage(0)} style={{ background: 'transparent', border: '1px solid #3f3f46', color: '#a1a1aa', padding: '12px 24px', borderRadius: '8px', cursor: 'pointer' }}>Reset</button>
      </div>
    </div>
  )
}

const Section11_WatchPythonThink = () => {
   const [trace, setTrace] = useState(0);

   return (
    <div style={{ width: '100%', marginBottom: '40px', display: 'flex', flexDirection: 'column', alignItems: 'center' }}>
      <button onClick={() => setTrace(t => t < 5 ? t + 1 : 0)} style={{ background: 'rgba(168, 85, 247, 0.1)', border: '1px solid rgba(168, 85, 247, 0.4)', color: '#d8b4fe', padding: '16px 32px', borderRadius: '12px', fontSize: '1.1rem', fontWeight: 700, cursor: 'pointer', display: 'flex', alignItems: 'center', gap: '12px', marginBottom: '48px', transition: 'all 0.2s' }}>
         <Play size={24} fill="currentColor" /> {trace === 0 ? 'TRACE THIS EXPRESSION' : trace === 5 ? 'RESET TRACE' : 'NEXT TRACE STEP'}
      </button>

      {trace > 0 && (
         <div style={{ display: 'flex', flexDirection: 'column', width: '100%', maxWidth: '500px', position: 'relative' }}>
            <div style={{ position: 'absolute', left: '24px', top: '0', bottom: '0', width: '2px', background: '#27272a', zIndex: 0 }}></div>

            <motion.div initial={{ opacity: 0, x: -20 }} animate={{ opacity: 1, x: 0 }} style={{ display: 'flex', gap: '24px', marginBottom: '24px', position: 'relative', zIndex: 1 }}>
               <div style={{ width: '50px', height: '50px', borderRadius: '50%', background: '#18181b', border: '2px solid #3f3f46', display: 'flex', alignItems: 'center', justifyContent: 'center', color: '#a1a1aa', fontWeight: 700 }}>1</div>
               <div style={{ paddingTop: '12px' }}>
                  <div style={{ color: '#a1a1aa', fontSize: '0.9rem', marginBottom: '8px' }}>Expression:</div>
                  <div style={{ fontFamily: '"JetBrains Mono", monospace', fontSize: '1.4rem', color: '#e2e8f0', background: '#18181b', padding: '8px 16px', borderRadius: '8px', border: '1px solid #27272a' }}>age + 1</div>
               </div>
            </motion.div>

            {trace >= 2 && (
            <motion.div initial={{ opacity: 0, x: -20 }} animate={{ opacity: 1, x: 0 }} style={{ display: 'flex', gap: '24px', marginBottom: '24px', position: 'relative', zIndex: 1 }}>
               <div style={{ width: '50px', height: '50px', borderRadius: '50%', background: '#18181b', border: '2px solid #3b82f6', display: 'flex', alignItems: 'center', justifyContent: 'center', color: '#60a5fa', fontWeight: 700 }}>2</div>
               <div style={{ paddingTop: '12px' }}>
                  <div style={{ color: '#a1a1aa', fontSize: '0.9rem', marginBottom: '8px' }}>Resolve variable:</div>
                  <div style={{ fontFamily: '"JetBrains Mono", monospace', fontSize: '1.4rem', color: '#e2e8f0' }}>age <ArrowRight size={16} style={{display:'inline', verticalAlign:'middle', color:'#52525b', margin:'0 8px'}}/> <span style={{ color: '#f97316' }}>22</span></div>
               </div>
            </motion.div>
            )}

            {trace >= 3 && (
            <motion.div initial={{ opacity: 0, x: -20 }} animate={{ opacity: 1, x: 0 }} style={{ display: 'flex', gap: '24px', marginBottom: '24px', position: 'relative', zIndex: 1 }}>
               <div style={{ width: '50px', height: '50px', borderRadius: '50%', background: '#18181b', border: '2px solid #a855f7', display: 'flex', alignItems: 'center', justifyContent: 'center', color: '#d8b4fe', fontWeight: 700 }}>3</div>
               <div style={{ paddingTop: '12px' }}>
                  <div style={{ color: '#a1a1aa', fontSize: '0.9rem', marginBottom: '8px' }}>Expression becomes:</div>
                  <div style={{ fontFamily: '"JetBrains Mono", monospace', fontSize: '1.4rem', color: '#e2e8f0', background: 'rgba(168, 85, 247, 0.1)', border: '1px solid rgba(168, 85, 247, 0.3)', padding: '8px 16px', borderRadius: '8px' }}>22 + 1</div>
               </div>
            </motion.div>
            )}

            {trace >= 4 && (
            <motion.div initial={{ opacity: 0, x: -20 }} animate={{ opacity: 1, x: 0 }} style={{ display: 'flex', gap: '24px', marginBottom: '24px', position: 'relative', zIndex: 1 }}>
               <div style={{ width: '50px', height: '50px', borderRadius: '50%', background: '#18181b', border: '2px solid #f59e0b', display: 'flex', alignItems: 'center', justifyContent: 'center', color: '#fcd34d', fontWeight: 700 }}>4</div>
               <div style={{ paddingTop: '12px' }}>
                  <div style={{ color: '#a1a1aa', fontSize: '0.9rem', marginBottom: '8px' }}>Evaluate:</div>
                  <div style={{ fontFamily: '"JetBrains Mono", monospace', fontSize: '1.4rem', color: '#e2e8f0' }}>22 + 1 <ArrowRight size={16} style={{display:'inline', verticalAlign:'middle', color:'#52525b', margin:'0 8px'}}/> <span style={{ color: '#34d399' }}>23</span></div>
               </div>
            </motion.div>
            )}

            {trace >= 5 && (
            <motion.div initial={{ opacity: 0, x: -20 }} animate={{ opacity: 1, x: 0 }} style={{ display: 'flex', gap: '24px', position: 'relative', zIndex: 1 }}>
               <div style={{ width: '50px', height: '50px', borderRadius: '50%', background: '#10b981', display: 'flex', alignItems: 'center', justifyContent: 'center', color: '#fff', fontWeight: 700, boxShadow: '0 0 20px rgba(16,185,129,0.4)' }}><CheckCircle size={24} /></div>
               <div style={{ paddingTop: '12px' }}>
                  <div style={{ color: '#a1a1aa', fontSize: '0.9rem', marginBottom: '8px' }}>Final value:</div>
                  <div style={{ fontFamily: '"JetBrains Mono", monospace', fontSize: '2rem', color: '#10b981', fontWeight: 800 }}>23</div>
               </div>
            </motion.div>
            )}
         </div>
      )}
    </div>
   )
}

const Section13_AdvancedAnatomy = () => (
   <div style={{ width: '100%', marginBottom: '40px' }}>
      <h3 style={{ fontSize: '1.5rem', color: '#f8fafc', marginBottom: '24px', textAlign: 'center' }}>Advanced Expression Anatomy</h3>
      
      <div style={{ background: '#18181b', border: '1px solid #27272a', borderRadius: '16px', padding: '48px', maxWidth: '800px', margin: '0 auto' }}>
         <div style={{ display: 'flex', justifyContent: 'center', gap: '48px', fontFamily: '"JetBrains Mono", monospace', fontSize: '1.5rem', marginBottom: '24px' }}>
            <div style={{ display: 'flex', flexDirection: 'column', alignItems: 'center' }}>
               <span style={{ color: '#e2e8f0' }}>price</span>
               <ArrowDown size={16} color="#52525b" style={{ margin: '8px 0' }} />
               <span style={{ fontSize: '0.8rem', color: '#94a3b8', fontFamily: 'system-ui', letterSpacing: '1px' }}>OPERAND</span>
            </div>
            <div style={{ display: 'flex', flexDirection: 'column', alignItems: 'center' }}>
               <span style={{ color: '#a855f7' }}>*</span>
               <ArrowDown size={16} color="#52525b" style={{ margin: '8px 0' }} />
               <span style={{ fontSize: '0.8rem', color: '#c084fc', fontFamily: 'system-ui', letterSpacing: '1px' }}>OPERATOR</span>
            </div>
            <div style={{ display: 'flex', flexDirection: 'column', alignItems: 'center' }}>
               <span style={{ color: '#e2e8f0' }}>quantity</span>
               <ArrowDown size={16} color="#52525b" style={{ margin: '8px 0' }} />
               <span style={{ fontSize: '0.8rem', color: '#94a3b8', fontFamily: 'system-ui', letterSpacing: '1px' }}>OPERAND</span>
            </div>
         </div>

         <div style={{ textAlign: 'center', padding: '32px 0', borderTop: '1px solid #27272a', borderBottom: '1px solid #27272a', margin: '32px 0' }}>
            <div style={{ fontFamily: '"JetBrains Mono", monospace', fontSize: '1.5rem', color: '#e2e8f0', marginBottom: '16px' }}>price <span style={{ color: '#a855f7' }}>*</span> quantity</div>
            <ArrowDown size={24} color="#a855f7" />
            <div style={{ fontSize: '1rem', color: '#c084fc', letterSpacing: '2px', fontWeight: 700, margin: '16px 0' }}>EXPRESSION</div>
            <ArrowDown size={24} color="#3b82f6" />
            <div style={{ fontSize: '1rem', color: '#60a5fa', margin: '16px 0' }}>Python evaluates it</div>
            <ArrowDown size={24} color="#10b981" />
            <div style={{ fontSize: '1rem', color: '#6ee7b7', letterSpacing: '2px', fontWeight: 700, margin: '16px 0' }}>RESULT</div>
         </div>

         <div style={{ background: '#0a0a0a', padding: '24px', borderRadius: '12px', display: 'flex', alignItems: 'center', justifyContent: 'center', gap: '48px' }}>
            <div style={{ fontFamily: '"JetBrains Mono", monospace', color: '#a1a1aa' }}>
               <div>price = <span style={{ color: '#f97316' }}>80</span></div>
               <div>quantity = <span style={{ color: '#f97316' }}>3</span></div>
            </div>
            <ArrowRight size={24} color="#52525b" />
            <div style={{ fontFamily: '"JetBrains Mono", monospace', fontSize: '1.1rem', textAlign: 'center' }}>
               <div style={{ color: '#e2e8f0' }}><span style={{ color: '#f97316' }}>80</span> <span style={{ color: '#a855f7' }}>*</span> <span style={{ color: '#f97316' }}>3</span></div>
               <ArrowDown size={16} color="#52525b" style={{ margin: '8px 0' }} />
               <div style={{ color: '#34d399', fontWeight: 700, fontSize: '1.5rem' }}>240</div>
            </div>
         </div>
      </div>
   </div>
)

const Section14_Predict = () => {
   const [pred, setPred] = useState('');
   const [status, setStatus] = useState<null | 'correct' | 'incorrect'>(null);

   const handleRun = () => {
      if (pred.trim() === '23') setStatus('correct');
      else setStatus('incorrect');
   }

   return (
    <div style={{ width: '100%', marginBottom: '40px', display: 'flex', flexDirection: 'column', alignItems: 'center' }}>
      <h3 style={{ fontSize: '1.5rem', color: '#f8fafc', marginBottom: '16px' }}>Don't Run It Yet.</h3>
      <p style={{ color: '#a1a1aa', fontSize: '1.1rem', marginBottom: '24px' }}>What do you predict result will be?</p>

      <div style={{ background: '#09090b', borderRadius: '12px', border: '1px solid #27272a', width: '100%', maxWidth: '500px', overflow: 'hidden', marginBottom: '24px' }}>
         <div style={{ padding: '32px', fontFamily: '"JetBrains Mono", monospace', fontSize: '1.3rem', lineHeight: 2.2 }}>
            <div style={{ color: '#e2e8f0' }}>age = 22</div>
            <div style={{ color: '#e2e8f0' }}>result = age + 1</div>
         </div>
      </div>

      <div style={{ display: 'flex', gap: '24px', alignItems: 'flex-end', marginBottom: '24px' }}>
         <div style={{ display: 'flex', flexDirection: 'column' }}>
            <label style={{ fontSize: '0.8rem', color: '#a1a1aa', letterSpacing: '1px', marginBottom: '8px' }}>EXPECTED RESULT</label>
            <input type="text" value={pred} onChange={e => {setPred(e.target.value); setStatus(null);}} style={{ background: '#18181b', border: '1px solid #3f3f46', borderRadius: '8px', padding: '12px 16px', color: '#fff', fontSize: '1.1rem', width: '150px', textAlign: 'center', outline: 'none', fontFamily: '"JetBrains Mono", monospace' }} placeholder="?" />
         </div>
         <button onClick={handleRun} disabled={!pred} style={{ background: '#10b981', color: '#000', border: 'none', padding: '14px 32px', borderRadius: '8px', fontWeight: 700, fontSize: '1.1rem', cursor: pred ? 'pointer' : 'not-allowed', opacity: pred ? 1 : 0.5, display: 'flex', alignItems: 'center', gap: '8px' }}><Play size={18} fill="#000" /> RUN</button>
      </div>

      {status === 'correct' && (
         <motion.div initial={{ opacity: 0, y: 10 }} animate={{ opacity: 1, y: 0 }} style={{ background: 'rgba(16, 185, 129, 0.1)', border: '1px solid rgba(16, 185, 129, 0.3)', padding: '24px 48px', borderRadius: '12px', display: 'flex', gap: '48px', alignItems: 'center' }}>
            <div style={{ textAlign: 'center' }}>
               <div style={{ fontSize: '0.7rem', color: '#6ee7b7', letterSpacing: '1px', marginBottom: '8px' }}>YOUR PREDICTION</div>
               <div style={{ fontSize: '1.5rem', color: '#34d399', fontFamily: '"JetBrains Mono", monospace', fontWeight: 700 }}>{pred}</div>
            </div>
            <CheckCircle size={32} color="#10b981" />
            <div style={{ textAlign: 'center' }}>
               <div style={{ fontSize: '0.7rem', color: '#6ee7b7', letterSpacing: '1px', marginBottom: '8px' }}>PYTHON RESULT</div>
               <div style={{ fontSize: '1.5rem', color: '#34d399', fontFamily: '"JetBrains Mono", monospace', fontWeight: 700 }}>23</div>
            </div>
         </motion.div>
      )}

      {status === 'incorrect' && (
         <motion.div initial={{ opacity: 0, y: 10 }} animate={{ opacity: 1, y: 0 }} style={{ background: 'rgba(244, 63, 94, 0.1)', border: '1px solid rgba(244, 63, 94, 0.3)', padding: '24px 48px', borderRadius: '12px', display: 'flex', flexDirection: 'column', alignItems: 'center' }}>
            <div style={{ display: 'flex', gap: '48px', alignItems: 'center', marginBottom: '24px' }}>
               <div style={{ textAlign: 'center' }}>
                  <div style={{ fontSize: '0.7rem', color: '#fda4af', letterSpacing: '1px', marginBottom: '8px' }}>YOUR PREDICTION</div>
                  <div style={{ fontSize: '1.5rem', color: '#f43f5e', fontFamily: '"JetBrains Mono", monospace', fontWeight: 700 }}>{pred}</div>
               </div>
               <XCircle size={32} color="#f43f5e" />
               <div style={{ textAlign: 'center' }}>
                  <div style={{ fontSize: '0.7rem', color: '#6ee7b7', letterSpacing: '1px', marginBottom: '8px' }}>PYTHON RESULT</div>
                  <div style={{ fontSize: '1.5rem', color: '#34d399', fontFamily: '"JetBrains Mono", monospace', fontWeight: 700 }}>23</div>
               </div>
            </div>
            <div style={{ color: '#e2e8f0', fontSize: '1.1rem', fontWeight: 500 }}>Good — now find out why your prediction differed.</div>
         </motion.div>
      )}
    </div>
   )
}

const Section15_Playground = () => {
   const [valA, setValA] = useState('10');
   const [op, setOp] = useState('+');
   const [valB, setValB] = useState('5');
   
   let res = '';
   try {
      if (op === '+') res = (Number(valA) + Number(valB)).toString();
      if (op === '-') res = (Number(valA) - Number(valB)).toString();
      if (op === '*') res = (Number(valA) * Number(valB)).toString();
      if (op === '/') res = (Number(valA) / Number(valB)).toString();
      if (op === '>') res = (Number(valA) > Number(valB)) ? 'True' : 'False';
      if (op === '<') res = (Number(valA) < Number(valB)) ? 'True' : 'False';
   } catch (e) {
      res = 'Error';
   }

   return (
    <div style={{ width: '100%', marginBottom: '40px', display: 'flex', flexDirection: 'column', alignItems: 'center' }}>
      <h3 style={{ fontSize: '1.5rem', color: '#f8fafc', marginBottom: '24px' }}>Try Your Own Expression</h3>
      
      <div style={{ display: 'flex', gap: '24px', alignItems: 'center', marginBottom: '24px' }}>
         <div style={{ display: 'flex', flexDirection: 'column' }}>
            <label style={{ fontSize: '0.8rem', color: '#a1a1aa', letterSpacing: '1px', marginBottom: '8px' }}>Value A</label>
            <input type="number" value={valA} onChange={e=>setValA(e.target.value)} style={{ background: '#18181b', border: '1px solid #3f3f46', borderRadius: '8px', padding: '12px', color: '#fff', fontSize: '1.1rem', width: '100px', textAlign: 'center', fontFamily: '"JetBrains Mono", monospace' }} />
         </div>
         <div style={{ display: 'flex', flexDirection: 'column' }}>
            <label style={{ fontSize: '0.8rem', color: '#a1a1aa', letterSpacing: '1px', marginBottom: '8px' }}>Operator</label>
            <select value={op} onChange={e=>setOp(e.target.value)} style={{ background: '#18181b', border: '1px solid #3f3f46', borderRadius: '8px', padding: '12px', color: '#a855f7', fontSize: '1.1rem', width: '80px', textAlign: 'center', fontFamily: '"JetBrains Mono", monospace' }}>
               <option value="+">+</option>
               <option value="-">-</option>
               <option value="*">*</option>
               <option value="/">/</option>
               <option value=">">&gt;</option>
               <option value="<">&lt;</option>
            </select>
         </div>
         <div style={{ display: 'flex', flexDirection: 'column' }}>
            <label style={{ fontSize: '0.8rem', color: '#a1a1aa', letterSpacing: '1px', marginBottom: '8px' }}>Value B</label>
            <input type="number" value={valB} onChange={e=>setValB(e.target.value)} style={{ background: '#18181b', border: '1px solid #3f3f46', borderRadius: '8px', padding: '12px', color: '#fff', fontSize: '1.1rem', width: '100px', textAlign: 'center', fontFamily: '"JetBrains Mono", monospace' }} />
         </div>
      </div>

      <div style={{ background: '#0a0a0a', border: '1px solid #27272a', borderRadius: '16px', padding: '40px', width: '100%', maxWidth: '600px', textAlign: 'center' }}>
         <div style={{ color: '#a1a1aa', fontSize: '0.9rem', letterSpacing: '1.5px', marginBottom: '24px' }}>PYTHON WILL EVALUATE:</div>
         <div style={{ fontFamily: '"JetBrains Mono", monospace', fontSize: '2rem', color: '#e2e8f0', marginBottom: '24px' }}>
            {valA} <span style={{ color: '#a855f7' }}>{op}</span> {valB}
         </div>
         <ArrowDown size={24} color="#3b82f6" style={{ marginBottom: '24px' }} />
         <div style={{ color: '#a1a1aa', fontSize: '0.9rem', letterSpacing: '1.5px', marginBottom: '16px' }}>RESULT</div>
         <div style={{ fontFamily: '"JetBrains Mono", monospace', fontSize: '2.5rem', color: (res==='True'||res==='False') ? '#38bdf8' : '#10b981', fontWeight: 800 }}>
            {res}
         </div>
      </div>
    </div>
   )
}

const Section16_MentalModel = () => (
   <div style={{ width: '100%', marginBottom: '40px' }}>
      <h3 style={{ fontSize: '1.5rem', color: '#f8fafc', marginBottom: '24px', textAlign: 'center' }}>Your Mental Model</h3>
      
      <div style={{ background: 'linear-gradient(180deg, #18181b 0%, #09090b 100%)', border: '1px solid rgba(168, 85, 247, 0.3)', borderRadius: '24px', padding: '64px', maxWidth: '800px', margin: '0 auto', boxShadow: '0 20px 50px rgba(0,0,0,0.5)' }}>
         <div style={{ display: 'flex', flexDirection: 'column', alignItems: 'center' }}>
            <div style={{ display: 'flex', gap: '32px', alignItems: 'center', fontSize: '1.1rem', fontWeight: 700, letterSpacing: '2px', color: '#e2e8f0' }}>
               <span>VALUE</span>
               <span style={{ color: '#a855f7' }}>+</span>
               <span style={{ color: '#a855f7' }}>OPERATOR</span>
               <span style={{ color: '#a855f7' }}>+</span>
               <span>VALUE</span>
            </div>
            
            <div style={{ width: '2px', height: '40px', background: '#3f3f46', margin: '24px 0' }}></div>
            
            <div style={{ background: 'rgba(168, 85, 247, 0.1)', border: '1px solid rgba(168, 85, 247, 0.4)', color: '#d8b4fe', padding: '16px 48px', borderRadius: '12px', fontSize: '1.1rem', fontWeight: 700, letterSpacing: '3px' }}>
               EXPRESSION
            </div>
            
            <div style={{ width: '2px', height: '40px', background: 'linear-gradient(to bottom, #a855f7, #3b82f6)', margin: '24px 0' }}></div>
            
            <div style={{ color: '#60a5fa', fontSize: '1.1rem', fontWeight: 600, letterSpacing: '1px' }}>
               PYTHON EVALUATES
            </div>

            <div style={{ width: '2px', height: '40px', background: 'linear-gradient(to bottom, #3b82f6, #10b981)', margin: '24px 0' }}></div>
            
            <div style={{ background: 'rgba(16, 185, 129, 0.1)', border: '1px solid rgba(16, 185, 129, 0.4)', color: '#34d399', padding: '16px 48px', borderRadius: '12px', fontSize: '1.1rem', fontWeight: 700, letterSpacing: '3px' }}>
               RESULT
            </div>
         </div>

         <div style={{ marginTop: '32px', borderTop: '1px solid #27272a', paddingTop: '40px', display: 'flex', justifyContent: 'center', gap: '80px' }}>
            <div style={{ textAlign: 'center', fontFamily: '"JetBrains Mono", monospace' }}>
               <div style={{ color: '#e2e8f0', fontSize: '1.1rem' }}>age + 1</div>
               <ArrowDown size={16} color="#52525b" style={{ margin: '12px 0' }} />
               <div style={{ color: '#10b981', fontSize: '1.5rem', fontWeight: 700 }}>23</div>
            </div>
            <div style={{ textAlign: 'center', fontFamily: '"JetBrains Mono", monospace' }}>
               <div style={{ color: '#e2e8f0', fontSize: '1.1rem' }}>10 &gt; 5</div>
               <ArrowDown size={16} color="#52525b" style={{ margin: '12px 0' }} />
               <div style={{ color: '#38bdf8', fontSize: '1.5rem', fontWeight: 700 }}>True</div>
            </div>
         </div>
      </div>
   </div>
)

const Section17_Confusion = () => (
   <div style={{ width: '100%', marginBottom: '40px' }}>
      <h3 style={{ fontSize: '1.5rem', color: '#f8fafc', marginBottom: '24px', textAlign: 'center', display: 'flex', alignItems: 'center', justifyContent: 'center', gap: '12px' }}><AlertTriangle color="#f59e0b" /> Don't Confuse These</h3>
      
      <div style={{ display: 'flex', flexDirection: 'column', gap: '24px', maxWidth: '800px', margin: '0 auto' }}>
         <div style={{ display: 'flex', alignItems: 'center', background: '#18181b', borderRadius: '12px', border: '1px solid #27272a', padding: '24px' }}>
            <div style={{ flex: 1, fontFamily: '"JetBrains Mono", monospace', fontSize: '1.3rem', color: '#e2e8f0' }}>age = 22</div>
            <ArrowRight size={24} color="#52525b" style={{ margin: '0 24px' }} />
            <div style={{ flex: 2, color: '#a1a1aa', fontSize: '1.1rem' }}><span style={{ color: '#e2e8f0', fontWeight: 600 }}>stores/binds</span> a value to a name</div>
         </div>
         
         <div style={{ display: 'flex', alignItems: 'center', background: '#18181b', borderRadius: '12px', border: '1px solid rgba(168, 85, 247, 0.3)', padding: '24px' }}>
            <div style={{ flex: 1, fontFamily: '"JetBrains Mono", monospace', fontSize: '1.3rem', color: '#e2e8f0' }}>age + 1</div>
            <ArrowRight size={24} color="#a855f7" style={{ margin: '0 24px' }} />
            <div style={{ flex: 2, color: '#d8b4fe', fontSize: '1.1rem' }}><span style={{ fontWeight: 600 }}>expression</span> Python can evaluate</div>
         </div>

         <div style={{ display: 'flex', alignItems: 'center', background: '#18181b', borderRadius: '12px', border: '1px solid rgba(59, 130, 246, 0.3)', padding: '24px' }}>
            <div style={{ flex: 1, fontFamily: '"JetBrains Mono", monospace', fontSize: '1.3rem', color: '#e2e8f0' }}><span style={{color:'#3b82f6'}}>print</span>(age + 1)</div>
            <ArrowRight size={24} color="#3b82f6" style={{ margin: '0 24px' }} />
            <div style={{ flex: 2, color: '#bfdbfe', fontSize: '1.1rem' }}><span style={{ fontWeight: 600 }}>instruction</span> containing an expression</div>
         </div>
      </div>
   </div>
)

const Section18_FinalCode = () => {
   const [trace, setTrace] = useState(0);

   return (
    <div style={{ width: '100%', marginBottom: '40px', display: 'flex', flexDirection: 'column', alignItems: 'center' }}>
      <h3 style={{ fontSize: '1.5rem', color: '#f8fafc', marginBottom: '24px' }}>Final Real Code Trace</h3>
      
      <div style={{ display: 'flex', gap: '48px', width: '100%', maxWidth: '1000px', flexWrap: 'wrap', justifyContent: 'center' }}>
         <div style={{ background: '#09090b', borderRadius: '12px', border: '1px solid #27272a', width: '400px', overflow: 'hidden', alignSelf: 'flex-start' }}>
            <div style={{ background: '#18181b', padding: '12px 16px', borderBottom: '1px solid #27272a' }}>
               <span style={{ color: '#a1a1aa', fontSize: '0.8rem', fontFamily: 'monospace' }}>checkout.py</span>
            </div>
            <div style={{ padding: '32px', fontFamily: '"JetBrains Mono", monospace', fontSize: '1.1rem', lineHeight: 2 }}>
               <div style={{ color: '#e2e8f0' }}>price = 80</div>
               <div style={{ color: '#e2e8f0' }}>quantity = 3</div>
               <br/>
               <div style={{ color: '#e2e8f0' }}>subtotal = price * quantity</div>
               <br/>
               <div style={{ color: '#e2e8f0' }}>print(subtotal)</div>
            </div>
            <div style={{ padding: '16px', borderTop: '1px solid #27272a', background: '#18181b', textAlign: 'center' }}>
               <button onClick={() => setTrace(t => t < 6 ? t + 1 : 0)} style={{ background: '#3b82f6', color: '#fff', border: 'none', padding: '10px 24px', borderRadius: '8px', cursor: 'pointer', fontWeight: 600 }}>{trace === 0 ? 'Start Live Trace' : trace === 6 ? 'Reset' : 'Next Step'}</button>
            </div>
         </div>

         <div style={{ flex: 1, minWidth: '350px', background: '#0a0a0a', border: '1px solid #27272a', borderRadius: '12px', padding: '32px', fontFamily: '"JetBrains Mono", monospace', display: 'flex', flexDirection: 'column', gap: '20px' }}>
            {trace >= 1 && (
               <motion.div initial={{opacity:0, x:-10}} animate={{opacity:1, x:0}} style={{ display: 'flex', alignItems: 'center', gap: '16px', color: '#e2e8f0' }}>
                  <div style={{ width: '100px' }}>price</div> <ArrowRight size={16} color="#52525b" /> <div style={{ color: '#34d399' }}>80</div>
               </motion.div>
            )}
            {trace >= 2 && (
               <motion.div initial={{opacity:0, x:-10}} animate={{opacity:1, x:0}} style={{ display: 'flex', alignItems: 'center', gap: '16px', color: '#e2e8f0' }}>
                  <div style={{ width: '100px' }}>quantity</div> <ArrowRight size={16} color="#52525b" /> <div style={{ color: '#34d399' }}>3</div>
               </motion.div>
            )}
            {trace >= 3 && (
               <motion.div initial={{opacity:0, x:-10}} animate={{opacity:1, x:0}} style={{ display: 'flex', alignItems: 'center', gap: '16px', color: '#e2e8f0', marginTop: '16px' }}>
                  <div style={{ width: '150px' }}>price * quantity</div> <ArrowRight size={16} color="#52525b" /> <div><span style={{ color: '#34d399' }}>80</span> * <span style={{ color: '#34d399' }}>3</span></div>
               </motion.div>
            )}
            {trace >= 4 && (
               <motion.div initial={{opacity:0, x:-10}} animate={{opacity:1, x:0}} style={{ display: 'flex', alignItems: 'center', gap: '16px', color: '#e2e8f0', paddingLeft: '166px' }}>
                  <ArrowRight size={16} color="#52525b" /> <div style={{ color: '#a855f7', fontWeight: 700 }}>240</div>
               </motion.div>
            )}
            {trace >= 5 && (
               <motion.div initial={{opacity:0, x:-10}} animate={{opacity:1, x:0}} style={{ display: 'flex', alignItems: 'center', gap: '16px', color: '#e2e8f0', marginTop: '16px' }}>
                  <div style={{ width: '100px' }}>subtotal</div> <ArrowRight size={16} color="#52525b" /> <div style={{ color: '#a855f7', fontWeight: 700 }}>240</div>
               </motion.div>
            )}
            {trace >= 6 && (
               <motion.div initial={{opacity:0, x:-10}} animate={{opacity:1, x:0}} style={{ display: 'flex', alignItems: 'center', gap: '16px', color: '#e2e8f0', marginTop: '16px' }}>
                  <div style={{ width: '150px' }}>print(subtotal)</div> <ArrowRight size={16} color="#52525b" /> <div style={{ border: '1px solid #3f3f46', background: '#000', padding: '4px 12px', borderRadius: '4px' }}>240</div>
               </motion.div>
            )}
         </div>
      </div>
    </div>
   )
}

const Section19_Check = () => {
   const questions = [
      { q: "1. What is an expression?", a: "Code that Python can evaluate to produce a value." },
      { q: "2. What are the operands in: age + 1", a: "'age' and '1'" },
      { q: "3. What is the operator?", a: "The '+' symbol (addition)." },
      { q: "4. What does Python do with an expression?", a: "It evaluates it." },
      { q: "5. What does 10 > 5 produce?", a: "The Boolean value True." },
      { q: "6. In print(age + 1), what part is the expression?", a: "Only the 'age + 1' part inside the parentheses." }
   ];

   const [openStates, setOpenStates] = useState(questions.map(() => false));

   return (
    <div style={{ width: '100%', marginBottom: '40px', display: 'flex', flexDirection: 'column', alignItems: 'center' }}>
      <h3 style={{ fontSize: '1.5rem', color: '#f8fafc', marginBottom: '24px' }}>Can You Explain It?</h3>
      <div style={{ width: '100%', maxWidth: '700px', display: 'flex', flexDirection: 'column', gap: '16px' }}>
         {questions.map((item, idx) => (
            <div key={idx} style={{ background: '#18181b', border: '1px solid #27272a', borderRadius: '12px', overflow: 'hidden' }}>
               <div 
                  onClick={() => {
                     const n = [...openStates];
                     n[idx] = !n[idx];
                     setOpenStates(n);
                  }}
                  style={{ padding: '20px 24px', cursor: 'pointer', display: 'flex', justifyContent: 'space-between', alignItems: 'center', color: '#e2e8f0', fontWeight: 500, fontSize: '1.1rem' }}
               >
                  {item.q}
                  <ChevronRight size={20} color="#a1a1aa" style={{ transform: openStates[idx] ? 'rotate(90deg)' : 'rotate(0deg)', transition: 'transform 0.2s' }} />
               </div>
               <AnimatePresence>
                  {openStates[idx] && (
                     <motion.div initial={{ height: 0, opacity: 0 }} animate={{ height: 'auto', opacity: 1 }} exit={{ height: 0, opacity: 0 }} style={{ overflow: 'hidden' }}>
                        <div style={{ padding: '0 24px 20px 24px', color: '#10b981', fontSize: '1.1rem', lineHeight: 1.6 }}>
                           {item.a}
                        </div>
                     </motion.div>
                  )}
               </AnimatePresence>
            </div>
         ))}
      </div>
    </div>
   )
}

const Section20_Memory = () => (
   <div style={{ width: '100%', marginBottom: '24px', display: 'flex', flexDirection: 'column', alignItems: 'center' }}>
      <div style={{ background: 'linear-gradient(135deg, #2e1065 0%, #09090b 100%)', border: '1px solid rgba(168, 85, 247, 0.5)', borderRadius: '16px', padding: '40px', maxWidth: '600px', width: '100%', boxShadow: '0 20px 40px rgba(0,0,0,0.5)' }}>
         <div style={{ color: '#d8b4fe', fontSize: '0.9rem', letterSpacing: '2px', fontWeight: 700, marginBottom: '24px', display: 'flex', alignItems: 'center', gap: '8px' }}>
            <Box size={16} /> REMEMBER
         </div>
         <p style={{ color: '#f8fafc', fontSize: '1.1rem', lineHeight: 1.6, marginBottom: '32px' }}>
            An expression is code Python can evaluate to produce a value.
         </p>
         <div style={{ background: '#000', padding: '24px', borderRadius: '12px', fontFamily: '"JetBrains Mono", monospace', textAlign: 'center' }}>
            <div style={{ color: '#e2e8f0', fontSize: '1.3rem' }}>age + 1</div>
            <ArrowDown size={16} color="#52525b" style={{ margin: '12px 0' }} />
            <div style={{ color: '#60a5fa', fontSize: '1rem' }}>Python evaluates it</div>
            <ArrowDown size={16} color="#52525b" style={{ margin: '12px 0' }} />
            <div style={{ color: '#34d399', fontSize: '1.5rem', fontWeight: 700 }}>23</div>
         </div>
         <div style={{ marginTop: '40px', textAlign: 'center', color: '#a1a1aa', fontSize: '1rem', letterSpacing: '2px', fontWeight: 600, display: 'flex', flexDirection: 'column', gap: '8px' }}>
            <div>EXPRESSION</div>
            <div>↓</div>
            <div>EVALUATION</div>
            <div>↓</div>
            <div>RESULT</div>
         </div>
      </div>
   </div>
)

export const WhatIsAnExpressionFull: React.FC = () => {
  return (
    <div style={{
      width: '100%',
      color: '#f8fafc',
      fontFamily: 'system-ui, -apple-system, sans-serif',
      padding: '40px 0',
      display: 'flex',
      flexDirection: 'column',
      alignItems: 'center'
    }}>
      <Section1_Hero />
      <Section2_RealLife />
      <Section3_FirstPython />
      <Section4_Anatomy />
      <Section5_ExecutionEngine />
      <Section6_Pipeline />
      <Section7_SecondExample />
      <Section8_Comparison />
      <Section9_Print />
      <Section10_Terminal />
      <Section11_WatchPythonThink />
      <Section13_AdvancedAnatomy />
      <Section14_Predict />
      <Section15_Playground />
      <Section16_MentalModel />
      <Section17_Confusion />
      <Section18_FinalCode />
      <Section19_Check />
      <Section20_Memory />
    </div>
  );
};

export const ExpressionAnatomyRow: React.FC = () => {
    // Kept for backward compatibility if used elsewhere, though not required anymore for this task.
    return <div></div>;
}
export const ExpressionEvaluationRow: React.FC = () => {
    return <div></div>;
}
