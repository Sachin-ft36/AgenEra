import React, { useState, useEffect } from 'react';
import { motion, AnimatePresence } from 'framer-motion';
import { Play, ArrowRight, ArrowDown, Terminal as TerminalIcon, Search, CheckCircle2 } from 'lucide-react';

const COLORS = {
  blue: '#3b82f6', // names, variables
  green: '#10b981', // success, values
  amber: '#f59e0b', // operators
  purple: '#a855f7', // accent, important labels
  red: '#f43f5e', // error/warning
  bg: '#09090b',
  panel: '#18181b',
  text: '#f8fafc',
  subtext: '#94a3b8',
  border: '#27272a',
};

// ========================================================
// REUSABLE COMPONENTS
// ========================================================
const SectionTitle = ({ children, badge }: { children: React.ReactNode, badge?: string }) => (
  <div style={{ margin: '60px 0 30px 0' }}>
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

const Pipeline = ({ currentStep }: { currentStep: number }) => {
  const steps = ['INTRO', 'CODE', 'BREAKDOWN', 'ANIMATE', 'EXPERIMENT', 'DEBUG', 'PREDICT'];
  return (
    <div style={{ display: 'flex', justifyContent: 'space-between', alignItems: 'center', marginBottom: '24px', padding: '20px', background: COLORS.panel, borderRadius: '16px', border: `1px solid ${COLORS.border}` }}>
      {steps.map((step, idx) => (
        <React.Fragment key={step}>
          <div style={{ display: 'flex', flexDirection: 'column', alignItems: 'center', gap: '8px', opacity: currentStep >= idx ? 1 : 0.4 }}>
            <div style={{ 
              width: '32px', height: '32px', borderRadius: '50%', display: 'flex', alignItems: 'center', justifyContent: 'center', 
              background: currentStep > idx ? COLORS.green : (currentStep === idx ? COLORS.purple : COLORS.bg),
              border: `2px solid ${currentStep > idx ? COLORS.green : (currentStep === idx ? COLORS.purple : COLORS.border)}`,
              color: currentStep > idx ? '#000' : '#fff', fontWeight: 700, fontSize: '0.9rem'
            }}>
              {currentStep > idx ? <CheckCircle2 size={16} /> : idx + 1}
            </div>
            <span style={{ fontSize: '0.65rem', fontWeight: 700, letterSpacing: '1px', color: currentStep >= idx ? COLORS.text : COLORS.subtext }}>{step}</span>
          </div>
          {idx < steps.length - 1 && (
            <div style={{ flex: 1, height: '2px', background: currentStep > idx ? COLORS.green : COLORS.border, margin: '0 8px', marginTop: '-20px' }} />
          )}
        </React.Fragment>
      ))}
    </div>
  );
};

// ========================================================
// MAIN COMPONENT
// ========================================================
const ExpressionAnatomyLab = () => {
  const [step, setStep] = useState(0); 

  // Terminal state
  const [termOutput, setTermOutput] = useState<string[]>([]);
  const [isTerminalRunning, setIsTerminalRunning] = useState(false);

  const handleRunTerminal = async () => {
    if (isTerminalRunning || step > 1) return;
    setIsTerminalRunning(true);
    setTermOutput(['price = 50', 'quantity = 3', 'total = price * quantity']);
    
    await new Promise(r => setTimeout(r, 800));
    setTermOutput(prev => [...prev, '', 'print(total)']);
    
    await new Promise(r => setTimeout(r, 600));
    setTermOutput(prev => [...prev, '150']);
    
    setIsTerminalRunning(false);
    setTimeout(() => setStep(2), 800);
  };

  return (
    <div style={{ maxWidth: '900px', margin: '0 auto', fontFamily: '"Inter", sans-serif', color: COLORS.text }}>
      
      {/* 1. HERO */}
      <div style={{ textAlign: 'center', marginBottom: '24px', paddingTop: '10px', fontFamily: '"Inter", sans-serif' }}>
        <div className="text-[#94a3b8] text-sm font-extrabold tracking-widest mb-4 uppercase">
          SECTION 02
        </div>
        <h1 style={{ fontSize: '2.25rem', fontWeight: 900, letterSpacing: '-1.5px', marginTop: 0, marginBottom: '16px', color: '#f8fafc', lineHeight: 1.2, fontFamily: '"Inter", sans-serif' }}>
          Expression Anatomy
        </h1>
        <p style={{ fontSize: '1.1rem', color: COLORS.subtext, fontStyle: 'italic', maxWidth: '600px', margin: '0 auto', fontWeight: 500 }}>
          "Let’s take one line of Python apart and see what the computer actually sees."
        </p>
        <div style={{ marginTop: '30px', padding: '24px', background: 'rgba(59,130,246,0.05)', borderRadius: '16px', border: `1px solid rgba(59,130,246,0.2)` }}>
          <p style={{ fontSize: '1.1rem', margin: 0 }}>
            An <strong>expression</strong> is a piece of code that Python can evaluate to produce a value.
          </p>
          <p style={{ fontSize: '1rem', color: COLORS.subtext, marginTop: '12px', margin: '12px 0 0 0' }}>
            Think of an expression like a small calculation written for the computer.
          </p>
          
          <div style={{ display: 'flex', gap: '40px', justifyContent: 'center', marginTop: '24px', fontFamily: '"JetBrains Mono", monospace' }}>
            <div style={{ display: 'flex', flexDirection: 'column', alignItems: 'center', gap: '8px' }}>
              <div style={{ fontSize: '0.8rem', color: COLORS.subtext, letterSpacing: '1px' }}>MATH</div>
              <div style={{ fontSize: '1.1rem' }}>3 × 4 <span style={{ color: COLORS.subtext }}>→</span> <span style={{ color: COLORS.green }}>12</span></div>
            </div>
            <div style={{ display: 'flex', flexDirection: 'column', alignItems: 'center', gap: '8px' }}>
              <div style={{ fontSize: '0.8rem', color: COLORS.blue, letterSpacing: '1px' }}>PYTHON</div>
              <div style={{ fontSize: '1.1rem' }}>price * qty <span style={{ color: COLORS.subtext }}>→</span> <span style={{ color: COLORS.green }}>total</span></div>
            </div>
          </div>
        </div>
      </div>

      <Pipeline currentStep={step} />

      {/* 2. THE REAL EXAMPLE */}
      <SectionTitle>1. A Real-World Scenario</SectionTitle>
      <div style={{ background: COLORS.panel, padding: '40px', borderRadius: '16px', border: `1px solid ${COLORS.border}`, marginBottom: '24px' }}>
        
        <div style={{ display: 'flex', flexDirection: 'column', alignItems: 'center', gap: '20px' }}>
          <div style={{ fontSize: '1.1rem', textAlign: 'center' }}>A shop sells notebooks.</div>
          
          <div style={{ display: 'flex', gap: '40px', fontFamily: '"JetBrains Mono", monospace' }}>
            <div style={{ padding: '16px 24px', background: COLORS.bg, borderRadius: '8px', border: `1px solid ${COLORS.border}` }}>
              <span style={{ color: COLORS.subtext }}>PRICE</span> = ₹50
            </div>
            <div style={{ padding: '16px 24px', background: COLORS.bg, borderRadius: '8px', border: `1px solid ${COLORS.border}` }}>
              <span style={{ color: COLORS.subtext }}>QUANTITY</span> = 3
            </div>
          </div>
          
          <div style={{ fontSize: '1.1rem', fontStyle: 'italic', color: COLORS.purple, marginTop: '10px' }}>
            "How much should the customer pay?"
          </div>
          
          <div style={{ display: 'flex', alignItems: 'center', gap: '20px', fontSize: '2rem', fontWeight: 800, marginTop: '10px' }}>
            <div style={{ padding: '16px 30px', background: 'rgba(16,185,129,0.1)', color: COLORS.green, borderRadius: '12px', border: `1px solid rgba(16,185,129,0.3)` }}>
              50 × 3 = 150
            </div>
          </div>
        </div>

        <div style={{ display: 'flex', justifyContent: 'center', margin: '40px 0' }}>
          <ArrowDown size={32} color={COLORS.subtext} />
        </div>

        <div style={{ display: 'flex', flexDirection: 'column', alignItems: 'center', gap: '20px' }}>
          <div style={{ fontSize: '1.1rem', fontWeight: 700, color: COLORS.blue, letterSpacing: '2px' }}>PYTHON EQUIVALENT</div>
          
          <div style={{ padding: '24px 40px', background: COLORS.bg, borderRadius: '12px', border: `1px solid ${COLORS.border}`, fontFamily: '"JetBrains Mono", monospace', fontSize: '1.3rem', display: 'flex', flexDirection: 'column', gap: '12px' }}>
            <div><span style={{ color: COLORS.blue }}>price</span> = <span style={{ color: COLORS.green }}>50</span></div>
            <div><span style={{ color: COLORS.blue }}>quantity</span> = <span style={{ color: COLORS.green }}>3</span></div>
            <div style={{ marginTop: '12px', paddingTop: '12px', borderTop: `1px dashed ${COLORS.border}` }}>
              <span style={{ color: COLORS.blue }}>total</span> = <span style={{ color: COLORS.blue }}>price</span> <span style={{ color: COLORS.amber }}>*</span> <span style={{ color: COLORS.blue }}>quantity</span>
            </div>
          </div>
        </div>
        
        {step === 0 && (
          <div style={{ display: 'flex', justifyContent: 'center', marginTop: '40px' }}>
            <button 
              onClick={() => setStep(1)}
              style={{ background: COLORS.purple, color: '#fff', border: 'none', padding: '14px 40px', borderRadius: '8px', fontSize: '1.1rem', fontWeight: 700, cursor: 'pointer', display: 'flex', alignItems: 'center', gap: '8px' }}
            >
              Let's write the code <ArrowDown size={18} />
            </button>
          </div>
        )}
      </div>

      {/* 3. PYTHON EDITOR / TERMINAL */}
      <AnimatePresence>
        {step >= 1 && (
          <motion.div initial={{ opacity: 0, y: 20 }} animate={{ opacity: 1, y: 0 }} style={{ marginBottom: '24px' }}>
            <SectionTitle>2. Run the Code</SectionTitle>
            <div style={{ background: '#000', borderRadius: '12px', border: `1px solid ${COLORS.border}`, overflow: 'hidden', boxShadow: '0 10px 30px rgba(0,0,0,0.5)' }}>
              {/* Terminal Header */}
              <div style={{ background: '#111', padding: '12px 20px', display: 'flex', justifyContent: 'space-between', alignItems: 'center', borderBottom: `1px solid ${COLORS.border}` }}>
                <div style={{ display: 'flex', alignItems: 'center', gap: '8px', color: COLORS.subtext, fontSize: '0.85rem', fontFamily: '"JetBrains Mono", monospace' }}>
                  <TerminalIcon size={16} /> notebook_shop.py
                </div>
                {step === 1 && (
                  <button 
                    onClick={handleRunTerminal}
                    disabled={isTerminalRunning}
                    style={{ background: COLORS.green, color: '#000', border: 'none', padding: '6px 16px', borderRadius: '6px', fontSize: '0.9rem', fontWeight: 700, cursor: isTerminalRunning ? 'default' : 'pointer', display: 'flex', alignItems: 'center', gap: '6px', opacity: isTerminalRunning ? 0.7 : 1 }}
                  >
                    <Play size={14} fill="#000" /> {isTerminalRunning ? 'Running...' : 'Run'}
                  </button>
                )}
              </div>
              
              {/* Terminal Body */}
              <div style={{ padding: '24px', fontFamily: '"JetBrains Mono", monospace', fontSize: '1.1rem', color: '#e2e8f0', minHeight: '180px' }}>
                {!isTerminalRunning && termOutput.length === 0 && (
                  <div style={{ display: 'flex', flexDirection: 'column', gap: '8px' }}>
                    <div><span style={{ color: COLORS.blue }}>price</span> = <span style={{ color: COLORS.green }}>50</span></div>
                    <div><span style={{ color: COLORS.blue }}>quantity</span> = <span style={{ color: COLORS.green }}>3</span></div>
                    <div><span style={{ color: COLORS.blue }}>total</span> = <span style={{ color: COLORS.blue }}>price</span> <span style={{ color: COLORS.amber }}>*</span> <span style={{ color: COLORS.blue }}>quantity</span></div>
                  </div>
                )}
                
                {termOutput.length > 0 && (
                  <div style={{ display: 'flex', flexDirection: 'column', gap: '8px' }}>
                    <div style={{ color: COLORS.subtext }}>--- execution output ---</div>
                    {termOutput.map((line, i) => (
                      <div key={i} style={{ color: line === '150' ? COLORS.green : (line.includes('=') || line.includes('print') ? '#e2e8f0' : COLORS.text) }}>
                        {line}
                      </div>
                    ))}
                  </div>
                )}
              </div>
            </div>
          </motion.div>
        )}
      </AnimatePresence>

      {/* 4-7. BREAKDOWN, EXPRESSION FIRST, ANIMATION */}
      <AnimatePresence>
        {step >= 2 && (
          <motion.div initial={{ opacity: 0, y: 20 }} animate={{ opacity: 1, y: 0 }} style={{ marginBottom: '24px' }}>
            <SectionTitle>3. Break the Line Into Pieces</SectionTitle>
            <p style={{ color: COLORS.subtext, fontSize: '1.1rem', marginBottom: '24px' }}>
              Instead of trying to understand the entire line at once, we can inspect each piece.
            </p>
            
            {/* Interactive Breakdown */}
            <div style={{ background: COLORS.panel, borderRadius: '16px', border: `1px solid ${COLORS.border}`, padding: '40px', marginBottom: '24px' }}>
              <div style={{ display: 'flex', justifyContent: 'center', gap: '16px', flexWrap: 'wrap', fontFamily: '"JetBrains Mono", monospace', fontSize: '1.5rem', fontWeight: 800 }}>
                {/* total */}
                <div 
                  className="anatomy-piece"
                  style={{ padding: '16px 24px', background: 'rgba(59,130,246,0.1)', color: COLORS.blue, border: `2px solid rgba(59,130,246,0.3)`, borderRadius: '12px', display: 'flex', flexDirection: 'column', alignItems: 'center', cursor: 'pointer', transition: 'all 0.2s', position: 'relative' }}
                >
                  <span>total</span>
                  <div className="anatomy-tooltip" style={{ position: 'absolute', top: '100%', left: '50%', transform: 'translateX(-50%)', marginTop: '16px', width: '200px', background: COLORS.bg, border: `1px solid ${COLORS.blue}`, padding: '12px', borderRadius: '8px', fontSize: '0.8rem', fontWeight: 600, color: COLORS.text, textAlign: 'center', opacity: 0, pointerEvents: 'none', transition: 'opacity 0.2s', zIndex: 10 }}>
                    NAME THAT WILL RECEIVE THE RESULT
                  </div>
                </div>
                
                {/* = */}
                <div 
                  className="anatomy-piece"
                  style={{ padding: '16px 24px', background: 'rgba(255,255,255,0.05)', color: COLORS.text, border: `2px solid rgba(255,255,255,0.1)`, borderRadius: '12px', display: 'flex', flexDirection: 'column', alignItems: 'center', cursor: 'pointer', transition: 'all 0.2s', position: 'relative' }}
                >
                  <span>=</span>
                  <div className="anatomy-tooltip" style={{ position: 'absolute', top: '100%', left: '50%', transform: 'translateX(-50%)', marginTop: '16px', width: '200px', background: COLORS.bg, border: `1px solid ${COLORS.text}`, padding: '12px', borderRadius: '8px', fontSize: '0.8rem', fontWeight: 600, color: COLORS.text, textAlign: 'center', opacity: 0, pointerEvents: 'none', transition: 'opacity 0.2s', zIndex: 10 }}>
                    ASSIGN THE RESULT TO THE NAME
                  </div>
                </div>
                
                {/* price */}
                <div 
                  className="anatomy-piece"
                  style={{ padding: '16px 24px', background: 'rgba(59,130,246,0.1)', color: COLORS.blue, border: `2px solid rgba(59,130,246,0.3)`, borderRadius: '12px', display: 'flex', flexDirection: 'column', alignItems: 'center', cursor: 'pointer', transition: 'all 0.2s', position: 'relative' }}
                >
                  <span>price</span>
                  <div className="anatomy-tooltip" style={{ position: 'absolute', top: '100%', left: '50%', transform: 'translateX(-50%)', marginTop: '16px', width: '200px', background: COLORS.bg, border: `1px solid ${COLORS.blue}`, padding: '12px', borderRadius: '8px', fontSize: '0.8rem', fontWeight: 600, color: COLORS.text, textAlign: 'center', opacity: 0, pointerEvents: 'none', transition: 'opacity 0.2s', zIndex: 10 }}>
                    VALUE USED IN THE CALCULATION
                  </div>
                </div>
                
                {/* * */}
                <div 
                  className="anatomy-piece"
                  style={{ padding: '16px 24px', background: 'rgba(245,158,11,0.1)', color: COLORS.amber, border: `2px solid rgba(245,158,11,0.3)`, borderRadius: '12px', display: 'flex', flexDirection: 'column', alignItems: 'center', cursor: 'pointer', transition: 'all 0.2s', position: 'relative' }}
                >
                  <span>*</span>
                  <div className="anatomy-tooltip" style={{ position: 'absolute', top: '100%', left: '50%', transform: 'translateX(-50%)', marginTop: '16px', width: '200px', background: COLORS.bg, border: `1px solid ${COLORS.amber}`, padding: '12px', borderRadius: '8px', fontSize: '0.8rem', fontWeight: 600, color: COLORS.text, textAlign: 'center', opacity: 0, pointerEvents: 'none', transition: 'opacity 0.2s', zIndex: 10 }}>
                    MULTIPLICATION OPERATOR
                  </div>
                </div>
                
                {/* quantity */}
                <div 
                  className="anatomy-piece"
                  style={{ padding: '16px 24px', background: 'rgba(59,130,246,0.1)', color: COLORS.blue, border: `2px solid rgba(59,130,246,0.3)`, borderRadius: '12px', display: 'flex', flexDirection: 'column', alignItems: 'center', cursor: 'pointer', transition: 'all 0.2s', position: 'relative' }}
                >
                  <span>quantity</span>
                  <div className="anatomy-tooltip" style={{ position: 'absolute', top: '100%', left: '50%', transform: 'translateX(-50%)', marginTop: '16px', width: '200px', background: COLORS.bg, border: `1px solid ${COLORS.blue}`, padding: '12px', borderRadius: '8px', fontSize: '0.8rem', fontWeight: 600, color: COLORS.text, textAlign: 'center', opacity: 0, pointerEvents: 'none', transition: 'opacity 0.2s', zIndex: 10 }}>
                    VALUE USED IN THE CALCULATION
                  </div>
                </div>
              </div>
              <p style={{ textAlign: 'center', color: COLORS.subtext, marginTop: '40px', fontStyle: 'italic', fontSize: '0.9rem' }}>Hover or tap each piece above to see what it does.</p>
            </div>

            {/* Expression First Focus */}
            <SectionTitle badge="THE KEY CONCEPT">4. What is the Expression?</SectionTitle>
            <div style={{ background: COLORS.panel, borderRadius: '16px', border: `1px solid ${COLORS.purple}`, padding: '40px', marginBottom: '24px', position: 'relative', overflow: 'hidden' }}>
              <div style={{ position: 'absolute', top: 0, left: 0, width: '100%', height: '4px', background: 'linear-gradient(90deg, #a855f7, #ec4899)' }} />
              
              <div style={{ display: 'flex', justifyContent: 'center', alignItems: 'center', gap: '20px', fontFamily: '"JetBrains Mono", monospace', fontSize: '1.5rem', fontWeight: 800, opacity: 0.3, marginBottom: '20px' }}>
                <span style={{ color: COLORS.blue }}>total</span>
                <span style={{ color: COLORS.text }}>=</span>
              </div>
              
              <div style={{ display: 'flex', justifyContent: 'center', alignItems: 'center', gap: '20px', fontFamily: '"JetBrains Mono", monospace', fontSize: '2rem', fontWeight: 900, marginBottom: '20px' }}>
                <div style={{ padding: '20px 40px', background: 'rgba(168,85,247,0.1)', border: `2px solid ${COLORS.purple}`, borderRadius: '16px', display: 'flex', gap: '16px' }}>
                  <span style={{ color: COLORS.blue }}>price</span>
                  <span style={{ color: COLORS.amber }}>*</span>
                  <span style={{ color: COLORS.blue }}>quantity</span>
                </div>
              </div>
              
              <div style={{ textAlign: 'center', marginBottom: '24px', paddingTop: '10px', fontFamily: '"Inter", sans-serif' }}>
                ↑ THIS PART IS THE EXPRESSION ↑
              </div>
              
              <p style={{ fontSize: '1.1rem', textAlign: 'center', maxWidth: '600px', margin: '0 auto', color: COLORS.text }}>
                "Python can evaluate this part and produce a single value."
              </p>
            </div>

            {/* Evaluation Animation Steps */}
            <SectionTitle>5. What Python "Sees"</SectionTitle>
            <div style={{ display: 'grid', gridTemplateColumns: 'repeat(auto-fit, minmax(200px, 1fr))', gap: '20px', marginBottom: '24px' }}>
              <div style={{ background: COLORS.bg, border: `1px solid ${COLORS.border}`, borderRadius: '12px', padding: '24px', display: 'flex', flexDirection: 'column', alignItems: 'center', textAlign: 'center', gap: '16px' }}>
                <div style={{ fontSize: '0.75rem', fontWeight: 800, color: COLORS.subtext, letterSpacing: '1px' }}>1. YOUR CODE</div>
                <div style={{ fontFamily: '"JetBrains Mono", monospace', fontSize: '1.1rem', fontWeight: 700 }}>
                  <span style={{ color: COLORS.blue }}>price</span> <span style={{ color: COLORS.amber }}>*</span> <span style={{ color: COLORS.blue }}>quantity</span>
                </div>
              </div>
              
              <div style={{ background: COLORS.bg, border: `1px solid ${COLORS.border}`, borderRadius: '12px', padding: '24px', display: 'flex', flexDirection: 'column', alignItems: 'center', textAlign: 'center', gap: '16px' }}>
                <div style={{ fontSize: '0.75rem', fontWeight: 800, color: COLORS.blue, letterSpacing: '1px' }}>2. LOOK UP NAMES</div>
                <div style={{ fontFamily: '"JetBrains Mono", monospace', fontSize: '1.1rem', fontWeight: 700, color: COLORS.subtext }}>
                  price → <span style={{ color: COLORS.green }}>50</span><br/>
                  quantity → <span style={{ color: COLORS.green }}>3</span>
                </div>
              </div>
              
              <div style={{ background: COLORS.bg, border: `1px solid ${COLORS.border}`, borderRadius: '12px', padding: '24px', display: 'flex', flexDirection: 'column', alignItems: 'center', textAlign: 'center', gap: '16px' }}>
                <div style={{ fontSize: '0.75rem', fontWeight: 800, color: COLORS.amber, letterSpacing: '1px' }}>3. EVALUATE EXPRESSION</div>
                <div style={{ fontFamily: '"JetBrains Mono", monospace', fontSize: '1.5rem', fontWeight: 800 }}>
                  <span style={{ color: COLORS.green }}>50</span> <span style={{ color: COLORS.amber }}>*</span> <span style={{ color: COLORS.green }}>3</span>
                </div>
              </div>

              <div style={{ background: COLORS.bg, border: `1px solid ${COLORS.green}`, borderRadius: '12px', padding: '24px', display: 'flex', flexDirection: 'column', alignItems: 'center', textAlign: 'center', gap: '16px', boxShadow: '0 0 20px rgba(16,185,129,0.1)' }}>
                <div style={{ fontSize: '0.75rem', fontWeight: 800, color: COLORS.green, letterSpacing: '1px' }}>4. PRODUCE VALUE</div>
                <div style={{ fontFamily: '"JetBrains Mono", monospace', fontSize: '2rem', fontWeight: 900, color: COLORS.green }}>
                  150
                </div>
              </div>
            </div>

            <div style={{ display: 'flex', justifyContent: 'center', marginTop: '40px' }}>
              <button 
                onClick={() => setStep(3)}
                style={{ background: COLORS.purple, color: '#fff', border: 'none', padding: '14px 40px', borderRadius: '8px', fontSize: '1.1rem', fontWeight: 700, cursor: 'pointer', display: 'flex', alignItems: 'center', gap: '8px' }}
              >
                Continue to Variables & Vocabulary <ArrowDown size={18} />
              </button>
            </div>
            
            <style>{`
              .anatomy-piece:hover .anatomy-tooltip {
                opacity: 1 !important;
              }
              .anatomy-piece:hover {
                transform: translateY(-5px);
                box-shadow: 0 10px 20px rgba(0,0,0,0.3);
              }
            `}</style>
          </motion.div>
        )}
      </AnimatePresence>

      {/* 8-10. VARIABLES, ASSIGNMENT, EQUALS WARNING */}
      <AnimatePresence>
        {step >= 3 && (
          <motion.div initial={{ opacity: 0, y: 20 }} animate={{ opacity: 1, y: 0 }} style={{ marginBottom: '24px' }}>
            <SectionTitle>6. Now Give the Pieces Names</SectionTitle>
            <div style={{ background: COLORS.panel, borderRadius: '16px', border: `1px solid ${COLORS.border}`, padding: '40px', marginBottom: '24px' }}>
              <div style={{ display: 'flex', justifyContent: 'center', gap: '30px', flexWrap: 'wrap', marginBottom: '24px' }}>
                <div style={{ display: 'flex', flexDirection: 'column', alignItems: 'center', gap: '12px' }}>
                  <div style={{ fontSize: '2.5rem', fontFamily: '"JetBrains Mono", monospace', fontWeight: 900, color: COLORS.green }}>50</div>
                  <ArrowDown size={24} color={COLORS.subtext} />
                  <div style={{ padding: '8px 16px', background: 'rgba(59,130,246,0.1)', color: COLORS.blue, borderRadius: '8px', fontWeight: 800, fontSize: '0.9rem', letterSpacing: '1px' }}>OPERAND</div>
                </div>
                <div style={{ display: 'flex', flexDirection: 'column', alignItems: 'center', gap: '12px', marginTop: '10px' }}>
                  <div style={{ fontSize: '2.5rem', fontFamily: '"JetBrains Mono", monospace', fontWeight: 900, color: COLORS.amber }}>*</div>
                  <ArrowDown size={24} color={COLORS.subtext} />
                  <div style={{ padding: '8px 16px', background: 'rgba(245,158,11,0.1)', color: COLORS.amber, borderRadius: '8px', fontWeight: 800, fontSize: '0.9rem', letterSpacing: '1px' }}>OPERATOR</div>
                </div>
                <div style={{ display: 'flex', flexDirection: 'column', alignItems: 'center', gap: '12px' }}>
                  <div style={{ fontSize: '2.5rem', fontFamily: '"JetBrains Mono", monospace', fontWeight: 900, color: COLORS.green }}>3</div>
                  <ArrowDown size={24} color={COLORS.subtext} />
                  <div style={{ padding: '8px 16px', background: 'rgba(59,130,246,0.1)', color: COLORS.blue, borderRadius: '8px', fontWeight: 800, fontSize: '0.9rem', letterSpacing: '1px' }}>OPERAND</div>
                </div>
              </div>
              
              <div style={{ display: 'flex', flexDirection: 'column', gap: '16px', maxWidth: '600px', margin: '0 auto', fontSize: '1.1rem', color: COLORS.text, textAlign: 'center' }}>
                <p>An <strong>operator</strong> tells Python what operation to perform.</p>
                <p><strong>Operands</strong> are the values the operator works with.</p>
              </div>
            </div>

            <SectionTitle badge="CRITICAL CONCEPT">7. Where does the result go?</SectionTitle>
            <div style={{ background: COLORS.panel, borderRadius: '16px', border: `1px solid ${COLORS.border}`, padding: '40px', marginBottom: '24px' }}>
              <div style={{ display: 'flex', justifyContent: 'center', alignItems: 'center', gap: '40px', flexWrap: 'wrap' }}>
                
                {/* Left Side */}
                <div style={{ display: 'flex', flexDirection: 'column', alignItems: 'center', gap: '16px', flex: 1, minWidth: '200px' }}>
                  <div style={{ fontSize: '0.8rem', fontWeight: 800, color: COLORS.subtext, letterSpacing: '1px' }}>LEFT SIDE</div>
                  <div style={{ padding: '20px', background: COLORS.bg, border: `2px dashed ${COLORS.blue}`, borderRadius: '12px', width: '100%', textAlign: 'center' }}>
                    <div style={{ fontSize: '1.5rem', fontFamily: '"JetBrains Mono", monospace', fontWeight: 800, color: COLORS.blue, marginBottom: '8px' }}>total</div>
                    <div style={{ color: COLORS.subtext, fontSize: '0.9rem' }}>(Empty container)</div>
                  </div>
                </div>

                <div style={{ fontSize: '3rem', color: COLORS.subtext }}>=</div>

                {/* Right Side */}
                <div style={{ display: 'flex', flexDirection: 'column', alignItems: 'center', gap: '16px', flex: 1, minWidth: '200px' }}>
                  <div style={{ fontSize: '0.8rem', fontWeight: 800, color: COLORS.subtext, letterSpacing: '1px' }}>RIGHT SIDE</div>
                  <div style={{ padding: '20px', background: 'rgba(168,85,247,0.05)', border: `2px solid ${COLORS.purple}`, borderRadius: '12px', width: '100%', textAlign: 'center', display: 'flex', flexDirection: 'column', alignItems: 'center', gap: '8px' }}>
                    <div style={{ fontSize: '1.5rem', fontFamily: '"JetBrains Mono", monospace', fontWeight: 800, color: COLORS.text }}>price * quantity</div>
                    <ArrowDown size={16} color={COLORS.subtext} />
                    <div style={{ fontSize: '1.1rem', fontFamily: '"JetBrains Mono", monospace', fontWeight: 800, color: COLORS.green }}>150</div>
                  </div>
                </div>
                
              </div>

              <div style={{ display: 'flex', justifyContent: 'center', margin: '40px 0' }}>
                <div style={{ display: 'flex', alignItems: 'center', gap: '16px', background: 'rgba(16,185,129,0.1)', padding: '16px 32px', borderRadius: '999px', border: `1px solid rgba(16,185,129,0.3)` }}>
                  <div style={{ fontSize: '1.1rem', fontFamily: '"JetBrains Mono", monospace', fontWeight: 800, color: COLORS.green }}>150</div>
                  <ArrowRight size={24} color={COLORS.green} />
                  <div style={{ fontSize: '1.1rem', fontFamily: '"JetBrains Mono", monospace', fontWeight: 800, color: COLORS.blue }}>total</div>
                </div>
              </div>

              <p style={{ fontSize: '1.1rem', textAlign: 'center', maxWidth: '700px', margin: '0 auto', color: COLORS.text, fontWeight: 600 }}>
                "Python evaluates the expression on the right and <span style={{ color: COLORS.blue }}>stores</span> the resulting value in the name on the left."
              </p>
            </div>

            {/* Warning: = is not equals */}
            <div style={{ background: 'rgba(244,63,94,0.05)', border: `1px solid rgba(244,63,94,0.3)`, borderRadius: '12px', padding: '24px', display: 'flex', gap: '20px', alignItems: 'flex-start' }}>
              <div style={{ padding: '12px', background: 'rgba(244,63,94,0.1)', borderRadius: '50%' }}>
                <span style={{ fontSize: '1.5rem' }}>⚠️</span>
              </div>
              <div>
                <h4 style={{ color: COLORS.red, margin: '0 0 12px 0', fontSize: '1.1rem', fontWeight: 800 }}>BEGINNER TRAP: `=` does NOT mean "equals"</h4>
                <p style={{ color: COLORS.text, fontSize: '1.05rem', margin: '0 0 16px 0', lineHeight: 1.5 }}>
                  In math, `=` means two things are exactly identical. In Python, `=` is an action: it takes the result from the right side and puts it into the name on the left side.
                </p>
                <div style={{ display: 'flex', gap: '16px', fontFamily: '"JetBrains Mono", monospace', fontWeight: 700 }}>
                  <div style={{ display: 'flex', alignItems: 'center', gap: '8px' }}>
                    <span style={{ color: COLORS.subtext }}>MATH:</span> <span style={{ color: COLORS.red }}>x = y</span> <span style={{ color: COLORS.subtext }}>(Fact)</span>
                  </div>
                  <div style={{ display: 'flex', alignItems: 'center', gap: '8px' }}>
                    <span style={{ color: COLORS.subtext }}>PYTHON:</span> <span style={{ color: COLORS.green }}>x = y</span> <span style={{ color: COLORS.subtext }}>(Action: Put y into x)</span>
                  </div>
                </div>
              </div>
            </div>

            <div style={{ display: 'flex', justifyContent: 'center', marginTop: '40px' }}>
              <button 
                onClick={() => setStep(4)}
                style={{ background: COLORS.purple, color: '#fff', border: 'none', padding: '14px 40px', borderRadius: '8px', fontSize: '1.1rem', fontWeight: 700, cursor: 'pointer', display: 'flex', alignItems: 'center', gap: '8px' }}
              >
                Continue to Experimentation <ArrowDown size={18} />
              </button>
            </div>

          </motion.div>
        )}
      </AnimatePresence>

      {/* 11-14. COMPLETE MAP, INSPECTOR, EXPERIMENT */}
      <AnimatePresence>
        {step >= 4 && (
          <motion.div initial={{ opacity: 0, y: 20 }} animate={{ opacity: 1, y: 0 }} style={{ marginBottom: '24px' }}>
            <SectionTitle badge="THE BIG PICTURE">8. Complete Anatomy Map</SectionTitle>
            <div style={{ background: COLORS.panel, borderRadius: '16px', border: `1px solid ${COLORS.border}`, padding: '40px', marginBottom: '24px', fontFamily: '"JetBrains Mono", monospace' }}>
              <div style={{ display: 'flex', justifyContent: 'center', gap: '40px', marginBottom: '20px', textAlign: 'center', fontSize: '0.8rem', fontWeight: 800, color: COLORS.subtext, letterSpacing: '1px' }}>
                <div style={{ width: '80px' }}>NAME<br/>↓</div>
                <div style={{ width: '80px' }}>ASSIGN<br/>↓</div>
                <div style={{ width: '180px' }}>EXPRESSION<br/>↓</div>
              </div>
              
              <div style={{ display: 'flex', justifyContent: 'center', gap: '40px', fontSize: '2rem', fontWeight: 900, marginBottom: '20px' }}>
                <div style={{ width: '80px', textAlign: 'center', color: COLORS.blue }}>total</div>
                <div style={{ width: '80px', textAlign: 'center', color: COLORS.text }}>=</div>
                <div style={{ width: '180px', textAlign: 'center', color: COLORS.text }}>
                  <span style={{ color: COLORS.blue }}>price</span> <span style={{ color: COLORS.amber }}>*</span> <span style={{ color: COLORS.blue }}>quantity</span>
                </div>
              </div>

              <div style={{ display: 'flex', justifyContent: 'center', gap: '40px', marginBottom: '24px', textAlign: 'center', fontSize: '0.8rem', fontWeight: 800, color: COLORS.subtext, letterSpacing: '1px' }}>
                <div style={{ width: '80px' }}></div>
                <div style={{ width: '80px' }}></div>
                <div style={{ width: '180px', display: 'flex', justifyContent: 'space-between' }}>
                  <span>VALUE</span>
                  <span>OPERATOR</span>
                  <span>VALUE</span>
                </div>
              </div>

              <div style={{ borderTop: `1px dashed ${COLORS.border}`, paddingTop: '10px', display: 'flex', flexDirection: 'column', alignItems: 'center', gap: '20px' }}>
                <div style={{ color: COLORS.subtext, fontSize: '0.9rem' }}>Because `price` and `quantity` are names, Python looks up their stored values:</div>
                <div style={{ display: 'flex', gap: '40px', fontSize: '1.1rem', fontWeight: 700 }}>
                  <div>price → <span style={{ color: COLORS.green }}>50</span></div>
                  <div>quantity → <span style={{ color: COLORS.green }}>3</span></div>
                </div>
                
                <div style={{ width: '2px', height: '30px', background: COLORS.border, margin: '10px 0' }} />
                
                <div style={{ display: 'flex', gap: '16px', alignItems: 'center', fontSize: '1.5rem', fontWeight: 800 }}>
                  <span style={{ color: COLORS.blue }}>price</span> <span style={{ color: COLORS.amber }}>*</span> <span style={{ color: COLORS.blue }}>quantity</span>
                </div>
                <ArrowDown size={20} color={COLORS.subtext} />
                <div style={{ display: 'flex', gap: '16px', alignItems: 'center', fontSize: '1.5rem', fontWeight: 800 }}>
                  <span style={{ color: COLORS.green }}>50</span> <span style={{ color: COLORS.amber }}>*</span> <span style={{ color: COLORS.green }}>3</span>
                </div>
                <ArrowDown size={20} color={COLORS.subtext} />
                <div style={{ fontSize: '2rem', fontWeight: 900, color: COLORS.green }}>150</div>
                <ArrowDown size={20} color={COLORS.subtext} />
                <div style={{ fontSize: '1.5rem', fontWeight: 800, color: COLORS.blue }}>total → <span style={{ color: COLORS.green }}>150</span></div>
              </div>
            </div>

            <SectionTitle>9. Change One Thing</SectionTitle>
            <div style={{ background: COLORS.panel, borderRadius: '16px', border: `1px solid ${COLORS.border}`, padding: '40px', marginBottom: '24px' }}>
              <p style={{ color: COLORS.subtext, fontSize: '1.1rem', marginBottom: '24px' }}>
                What happens if the customer buys 5 notebooks instead? Let's update `quantity` and see how the expression evaluates using the NEW values.
              </p>

              <div style={{ display: 'flex', gap: '40px', flexWrap: 'wrap' }}>
                <div style={{ flex: 1, minWidth: '250px', display: 'flex', flexDirection: 'column', gap: '20px' }}>
                  <div style={{ padding: '20px', background: COLORS.bg, borderRadius: '12px', border: `1px solid ${COLORS.border}`, fontFamily: '"JetBrains Mono", monospace' }}>
                    <div style={{ marginBottom: '8px' }}><span style={{ color: COLORS.blue }}>price</span> = <span style={{ color: COLORS.green }}>50</span></div>
                    <div>
                      <span style={{ color: COLORS.blue }}>quantity</span> = <span style={{ color: COLORS.green }}>5</span>
                      <span style={{ color: COLORS.purple, fontSize: '0.8rem', marginLeft: '12px' }}>← CHANGED</span>
                    </div>
                  </div>
                  
                  <div style={{ padding: '20px', background: 'rgba(59,130,246,0.05)', borderRadius: '12px', border: `1px solid rgba(59,130,246,0.2)`, fontFamily: '"JetBrains Mono", monospace' }}>
                    <span style={{ color: COLORS.blue }}>total</span> = <span style={{ color: COLORS.blue }}>price</span> <span style={{ color: COLORS.amber }}>*</span> <span style={{ color: COLORS.blue }}>quantity</span>
                  </div>
                </div>

                <div style={{ flex: 1, minWidth: '250px', display: 'flex', flexDirection: 'column', alignItems: 'center', gap: '12px', fontFamily: '"JetBrains Mono", monospace', fontWeight: 800 }}>
                  <div style={{ fontSize: '1.1rem' }}>
                    <span style={{ color: COLORS.blue }}>price</span> <span style={{ color: COLORS.amber }}>*</span> <span style={{ color: COLORS.blue }}>quantity</span>
                  </div>
                  <ArrowDown size={20} color={COLORS.subtext} />
                  <div style={{ fontSize: '1.5rem' }}>
                    <span style={{ color: COLORS.green }}>50</span> <span style={{ color: COLORS.amber }}>*</span> <span style={{ color: COLORS.green }}>5</span>
                  </div>
                  <ArrowDown size={20} color={COLORS.subtext} />
                  <div style={{ fontSize: '2rem', color: COLORS.green }}>250</div>
                  <ArrowDown size={20} color={COLORS.subtext} />
                  <div style={{ padding: '12px 24px', background: COLORS.bg, borderRadius: '8px', border: `1px solid ${COLORS.blue}`, color: COLORS.blue, fontSize: '1.1rem' }}>
                    total → 250
                  </div>
                </div>
              </div>
            </div>

            <div style={{ display: 'flex', justifyContent: 'center', marginTop: '40px' }}>
              <button 
                onClick={() => setStep(5)}
                style={{ background: COLORS.purple, color: '#fff', border: 'none', padding: '14px 40px', borderRadius: '8px', fontSize: '1.1rem', fontWeight: 700, cursor: 'pointer', display: 'flex', alignItems: 'center', gap: '8px' }}
              >
                Continue to Debugging <ArrowDown size={18} />
              </button>
            </div>
          </motion.div>
        )}
      </AnimatePresence>

      {/* 15-22. SECOND EXAMPLE, DEBUGGING, PREDICTION, FINAL MODEL */}
      <AnimatePresence>
        {step >= 5 && (
          <motion.div initial={{ opacity: 0, y: 20 }} animate={{ opacity: 1, y: 0 }} style={{ marginBottom: '100px' }}>
            <SectionTitle>10. Second Example</SectionTitle>
            <div style={{ background: COLORS.panel, borderRadius: '16px', border: `1px solid ${COLORS.border}`, padding: '40px', marginBottom: '24px', display: 'flex', gap: '40px', flexWrap: 'wrap', alignItems: 'center' }}>
              <div style={{ flex: 1, minWidth: '250px' }}>
                <p style={{ color: COLORS.subtext, fontSize: '1.1rem', marginBottom: '24px' }}>
                  The same mental model works for any expression. Let's look at a new one.
                </p>
                <div style={{ padding: '24px', background: COLORS.bg, borderRadius: '12px', border: `1px solid ${COLORS.border}`, fontFamily: '"JetBrains Mono", monospace', fontSize: '1.1rem' }}>
                  <div style={{ marginBottom: '12px' }}><span style={{ color: COLORS.blue }}>age</span> = <span style={{ color: COLORS.green }}>22</span></div>
                  <div><span style={{ color: COLORS.blue }}>next_year</span> = <span style={{ color: COLORS.blue }}>age</span> <span style={{ color: COLORS.amber }}>+</span> <span style={{ color: COLORS.green }}>1</span></div>
                </div>
              </div>
              <div style={{ flex: 1, minWidth: '250px', display: 'flex', flexDirection: 'column', alignItems: 'center', gap: '8px', fontFamily: '"JetBrains Mono", monospace', fontWeight: 800 }}>
                  <div style={{ display: 'flex', alignItems: 'center', gap: '16px', fontSize: '1.1rem' }}>
                    <span style={{ color: COLORS.blue }}>age</span> <span style={{ color: COLORS.amber }}>+</span> <span style={{ color: COLORS.green }}>1</span>
                    <span style={{ color: COLORS.subtext, fontSize: '0.9rem', fontWeight: 600 }}>← expression</span>
                  </div>
                  <ArrowDown size={16} color={COLORS.subtext} />
                  <div style={{ display: 'flex', alignItems: 'center', gap: '16px', fontSize: '1.5rem' }}>
                    <span style={{ color: COLORS.green }}>22</span> <span style={{ color: COLORS.amber }}>+</span> <span style={{ color: COLORS.green }}>1</span>
                  </div>
                  <ArrowDown size={16} color={COLORS.subtext} />
                  <div style={{ fontSize: '2rem', color: COLORS.green }}>23</div>
                  <ArrowDown size={16} color={COLORS.subtext} />
                  <div style={{ padding: '12px 24px', background: 'rgba(59,130,246,0.1)', borderRadius: '8px', border: `1px solid rgba(59,130,246,0.3)`, color: COLORS.blue, fontSize: '1.1rem' }}>
                    next_year → 23
                  </div>
              </div>
            </div>

            <SectionTitle badge="PRACTICAL APPLICATION">11. Why this matters when Debugging</SectionTitle>
            <div style={{ background: 'rgba(245,158,11,0.05)', borderRadius: '16px', border: `1px solid rgba(245,158,11,0.2)`, padding: '40px', marginBottom: '24px' }}>
              <h3 style={{ color: COLORS.amber, marginTop: 0, fontSize: '1.3rem', fontWeight: 800 }}>If Python gives you an unexpected result...</h3>
              <p style={{ fontSize: '1.1rem', color: COLORS.text, marginBottom: '24px' }}>
                Don't just stare at the line and say "Python is broken." Look at the specific <strong>expression</strong> that produced the value.
              </p>
              
              <div style={{ padding: '24px', background: COLORS.bg, borderRadius: '12px', border: `1px solid ${COLORS.border}`, display: 'flex', flexDirection: 'column', gap: '16px', fontFamily: '"JetBrains Mono", monospace' }}>
                <div style={{ color: COLORS.subtext, fontSize: '0.9rem', fontStyle: 'italic' }}>Instead of guessing, inspect the pieces:</div>
                <div style={{ display: 'flex', gap: '40px', fontSize: '1.1rem' }}>
                  <div><span style={{ color: COLORS.blue }}>price</span> → ?</div>
                  <div><span style={{ color: COLORS.blue }}>quantity</span> → ?</div>
                  <div><span style={{ color: COLORS.amber }}>operator</span> → ?</div>
                </div>
                <div style={{ color: COLORS.subtext, fontSize: '0.9rem', fontStyle: 'italic', marginTop: '10px' }}>Then manually evaluate it:</div>
                <div style={{ fontSize: '1.3rem', fontWeight: 800 }}><span style={{ color: COLORS.blue }}>price</span> <span style={{ color: COLORS.amber }}>*</span> <span style={{ color: COLORS.blue }}>quantity</span></div>
              </div>
              <p style={{ fontSize: '1rem', color: COLORS.subtext, marginTop: '20px', fontStyle: 'italic', textAlign: 'center' }}>
                This teaches evidence-first debugging.
              </p>
            </div>

            <SectionTitle badge="YOUR TURN">12. Mini Prediction</SectionTitle>
            <div style={{ background: COLORS.panel, borderRadius: '16px', border: `1px solid ${COLORS.border}`, padding: '40px', marginBottom: '24px' }}>
              <div style={{ padding: '24px', background: '#000', borderRadius: '12px', border: `1px solid ${COLORS.border}`, fontFamily: '"JetBrains Mono", monospace', fontSize: '1.1rem', marginBottom: '30px' }}>
                <div><span style={{ color: COLORS.blue }}>price</span> = <span style={{ color: COLORS.green }}>20</span></div>
                <div><span style={{ color: COLORS.blue }}>quantity</span> = <span style={{ color: COLORS.green }}>4</span></div>
                <div style={{ marginTop: '16px' }}><span style={{ color: COLORS.blue }}>total</span> = <span style={{ color: COLORS.blue }}>price</span> <span style={{ color: COLORS.amber }}>*</span> <span style={{ color: COLORS.blue }}>quantity</span></div>
              </div>
              
              <div style={{ marginBottom: '24px' }}>
                <h3 style={{ margin: '0 0 16px 0', color: COLORS.text }}>What value will `total` contain?</h3>
                <p style={{ color: COLORS.subtext, margin: 0 }}>Predict the result before moving forward.</p>
              </div>
              
              {!isTerminalRunning && step === 5 ? (
                <div style={{ display: 'flex', flexDirection: 'column', gap: '16px' }}>
                  <textarea 
                    placeholder="Explain it in your own words..."
                    style={{ width: '100%', minHeight: '120px', padding: '16px', background: COLORS.bg, border: `1px solid ${COLORS.purple}`, borderRadius: '12px', color: COLORS.text, fontSize: '1rem', outline: 'none', resize: 'vertical' }}
                  />
                  <button 
                    onClick={() => {
                      setStep(6);
                    }}
                    style={{ background: COLORS.purple, color: '#fff', border: 'none', padding: '14px 24px', borderRadius: '8px', fontSize: '1.1rem', fontWeight: 700, cursor: 'pointer', alignSelf: 'flex-start' }}
                  >
                    Submit Prediction
                  </button>
                </div>
              ) : (
                <div style={{ display: 'flex', flexDirection: 'column', alignItems: 'center', gap: '12px', padding: '30px', background: 'rgba(16,185,129,0.05)', borderRadius: '12px', border: `1px solid rgba(16,185,129,0.2)` }}>
                  <div style={{ fontSize: '1.1rem', fontWeight: 800, color: COLORS.green }}>Answer: 80</div>
                  <div style={{ display: 'flex', alignItems: 'center', gap: '16px', fontFamily: '"JetBrains Mono", monospace', fontSize: '1.5rem', fontWeight: 800, marginTop: '16px' }}>
                    <span style={{ color: COLORS.green }}>20</span> <span style={{ color: COLORS.amber }}>*</span> <span style={{ color: COLORS.green }}>4</span>
                  </div>
                  <ArrowDown size={20} color={COLORS.subtext} />
                  <div style={{ fontSize: '2rem', fontWeight: 900, color: COLORS.green }}>80</div>
                  <ArrowDown size={20} color={COLORS.subtext} />
                  <div style={{ padding: '8px 16px', background: COLORS.bg, borderRadius: '8px', border: `1px solid ${COLORS.blue}`, color: COLORS.blue, fontSize: '1.1rem', fontWeight: 800, fontFamily: '"JetBrains Mono", monospace' }}>
                    total → 80
                  </div>
                </div>
              )}
            </div>

            {step >= 6 && (
              <motion.div initial={{ opacity: 0, scale: 0.95 }} animate={{ opacity: 1, scale: 1 }}>
                <SectionTitle badge="MASTERY ACHIEVED">13. Final Mental Model</SectionTitle>
                <div style={{ background: 'linear-gradient(180deg, #18181b 0%, #09090b 100%)', borderRadius: '24px', border: `1px solid rgba(168,85,247,0.3)`, padding: '60px', textAlign: 'center', boxShadow: '0 20px 60px rgba(0,0,0,0.5)' }}>
                  
                  <div style={{ display: 'inline-block', border: `1px solid ${COLORS.border}`, borderRadius: '16px', padding: '40px', background: '#000', minWidth: '300px' }}>
                    <div style={{ fontSize: '0.9rem', fontWeight: 800, color: COLORS.purple, letterSpacing: '2px', marginBottom: '30px' }}>PYTHON EXPRESSION</div>
                    
                    <div style={{ fontSize: '1.8rem', fontFamily: '"JetBrains Mono", monospace', fontWeight: 800, marginBottom: '20px' }}>
                      <span style={{ color: COLORS.blue }}>price</span> <span style={{ color: COLORS.amber }}>*</span> <span style={{ color: COLORS.blue }}>quantity</span>
                    </div>
                    
                    <div style={{ height: '40px', display: 'flex', justifyContent: 'center', position: 'relative' }}>
                      <div style={{ width: '2px', height: '100%', background: COLORS.border }} />
                    </div>
                    
                    <div style={{ fontSize: '0.8rem', fontWeight: 800, color: COLORS.subtext, letterSpacing: '1px', marginBottom: '20px' }}>LOOK UP VALUES</div>
                    
                    <div style={{ display: 'flex', justifyContent: 'center', gap: '60px', fontSize: '2rem', fontFamily: '"JetBrains Mono", monospace', fontWeight: 900, color: COLORS.green, marginBottom: '20px' }}>
                      <div>50</div>
                      <div>3</div>
                    </div>
                    
                    <div style={{ height: '40px', display: 'flex', justifyContent: 'center', position: 'relative' }}>
                      <div style={{ width: '2px', height: '100%', background: COLORS.border }} />
                    </div>
                    
                    <div style={{ fontSize: '1.8rem', fontFamily: '"JetBrains Mono", monospace', fontWeight: 800, marginBottom: '20px' }}>
                      <span style={{ color: COLORS.green }}>50</span> <span style={{ color: COLORS.amber }}>*</span> <span style={{ color: COLORS.green }}>3</span>
                    </div>
                    
                    <div style={{ height: '40px', display: 'flex', justifyContent: 'center', position: 'relative' }}>
                      <div style={{ width: '2px', height: '100%', background: COLORS.border }} />
                    </div>
                    
                    <div style={{ fontSize: '3rem', fontFamily: '"JetBrains Mono", monospace', fontWeight: 900, color: COLORS.green, marginBottom: '20px', textShadow: '0 0 30px rgba(16,185,129,0.2)' }}>
                      150
                    </div>

                    <div style={{ height: '40px', display: 'flex', justifyContent: 'center', position: 'relative' }}>
                      <div style={{ width: '2px', height: '100%', background: COLORS.border }} />
                    </div>
                    
                    <div style={{ padding: '16px 32px', background: 'rgba(59,130,246,0.1)', border: `1px solid rgba(59,130,246,0.3)`, borderRadius: '12px', fontSize: '1.5rem', fontFamily: '"JetBrains Mono", monospace', fontWeight: 800, color: COLORS.blue, display: 'inline-block' }}>
                      total → <span style={{ color: COLORS.green }}>150</span>
                    </div>
                  </div>

                  <div style={{ marginTop: '50px', display: 'flex', flexDirection: 'column', gap: '16px' }}>
                    <div style={{ fontSize: '1.5rem', fontWeight: 800, color: COLORS.text }}>"An expression produces a value."</div>
                    <div style={{ fontSize: '1.1rem', color: COLORS.subtext }}>"Python can use that value in the rest of the program."</div>
                  </div>
                  
                </div>
              </motion.div>
            )}
            
          </motion.div>
        )}
      </AnimatePresence>

    </div>
  );
};

export default ExpressionAnatomyLab;
