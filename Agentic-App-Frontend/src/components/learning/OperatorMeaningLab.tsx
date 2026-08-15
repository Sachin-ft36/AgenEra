import React, { useState, useEffect, useRef } from 'react';
import { motion, AnimatePresence } from 'framer-motion';
import { Play, CheckCircle2, ChevronRight, XCircle, ArrowRight, ArrowDown, HelpCircle, Box, AlertTriangle, Lightbulb, Lock, Eye, Terminal as TerminalIcon } from 'lucide-react';

const COLORS = {
  blue: '#3b82f6', // input/division
  green: '#10b981', // success
  amber: '#f59e0b', // group size / remainder
  purple: '#a855f7', // accent
  red: '#f43f5e', // error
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

// ========================================================
// PIPELINE PROGRESS BAR
// ========================================================
const Pipeline = ({ currentStep }: { currentStep: number }) => {
  const steps = ['PREDICT', 'RUN', 'INSPECT', 'COMPARE', 'EXPLAIN'];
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
            <span style={{ fontSize: '0.75rem', fontWeight: 700, letterSpacing: '1px', color: currentStep >= idx ? COLORS.text : COLORS.subtext }}>{step}</span>
          </div>
          {idx < steps.length - 1 && (
            <div style={{ flex: 1, height: '2px', background: currentStep > idx ? COLORS.green : COLORS.border, margin: '0 16px', marginTop: '-20px' }} />
          )}
        </React.Fragment>
      ))}
    </div>
  );
};

// ========================================================
// PHYSICAL VISUALIZER
// ========================================================
const ChocolateVisualizer = ({ total, groupSize }: { total: number, groupSize: number }) => {
  const completeGroups = Math.floor(total / groupSize);
  const remainder = total % groupSize;
  
  return (
    <div style={{ display: 'flex', flexDirection: 'column', gap: '20px', background: COLORS.bg, padding: '30px', borderRadius: '16px', border: `1px solid ${COLORS.border}` }}>
      <div style={{ display: 'flex', gap: '30px', flexWrap: 'wrap' }}>
        {Array.from({ length: completeGroups }).map((_, gIdx) => (
          <div key={`group-${gIdx}`} style={{ background: 'rgba(245,158,11,0.1)', border: '1px solid rgba(245,158,11,0.3)', padding: '16px', borderRadius: '12px', display: 'flex', flexDirection: 'column', alignItems: 'center', gap: '8px' }}>
            <div style={{ fontSize: '0.75rem', fontWeight: 800, color: COLORS.amber, letterSpacing: '1px' }}>GROUP {gIdx + 1}</div>
            <div style={{ display: 'flex', gap: '8px' }}>
              {Array.from({ length: groupSize }).map((_, cIdx) => (
                <div key={cIdx} style={{ fontSize: '1.5rem' }}>🍫</div>
              ))}
            </div>
          </div>
        ))}
      </div>
      
      {remainder > 0 && (
        <div style={{ borderTop: `1px dashed ${COLORS.border}`, paddingTop: '20px' }}>
          <div style={{ background: 'rgba(244,63,94,0.1)', border: '1px solid rgba(244,63,94,0.3)', padding: '16px', borderRadius: '12px', display: 'inline-flex', flexDirection: 'column', alignItems: 'center', gap: '8px' }}>
            <div style={{ fontSize: '0.75rem', fontWeight: 800, color: COLORS.red, letterSpacing: '1px' }}>REMAINDER</div>
            <div style={{ display: 'flex', gap: '8px' }}>
              {Array.from({ length: remainder }).map((_, cIdx) => (
                <div key={cIdx} style={{ fontSize: '1.5rem' }}>🍫</div>
              ))}
            </div>
          </div>
        </div>
      )}
      
      <div style={{ display: 'flex', gap: '20px', marginTop: '20px' }}>
        <div style={{ padding: '12px 24px', background: COLORS.panel, borderRadius: '8px', border: `1px solid ${COLORS.amber}`, color: COLORS.text, fontWeight: 700 }}>
          COMPLETE GROUPS = {completeGroups}
        </div>
        <div style={{ padding: '12px 24px', background: COLORS.panel, borderRadius: '8px', border: `1px solid ${COLORS.red}`, color: COLORS.text, fontWeight: 700 }}>
          LEFTOVER = {remainder}
        </div>
      </div>
    </div>
  );
};

// ========================================================
// MAIN COMPONENT
// ========================================================
const OperatorMeaningLab = () => {
  const [step, setStep] = useState(0); // 0=PREDICT, 1=RUN, 2=INSPECT, 3=COMPARE, 4=EXPLAIN
  const [predictError, setPredictError] = useState(false);
  const [feedback, setFeedback] = useState<{type: 'success' | 'error', message: string} | null>(null);
  
  // Predictions
  const [predDiv, setPredDiv] = useState('');
  const [predFloor, setPredFloor] = useState('');
  const [predMod, setPredMod] = useState('');
  
  // Terminal state
  const [termOutput, setTermOutput] = useState<string[]>([]);
  const [isTerminalRunning, setIsTerminalRunning] = useState(false);
  
  // Experiment State
  const [expTotal, setExpTotal] = useState(10);
  const [expGroupSize, setExpGroupSize] = useState(3);
  const [expOutput, setExpOutput] = useState<{ total: number, group: number } | null>(null);

  const handlePredictSubmit = () => {
    if (predDiv && predFloor && predMod) {
      setPredictError(false);
      setStep(1);
    } else {
      setPredictError(true);
    }
  };

  const handleRunTerminal = async () => {
    if (isTerminalRunning || step > 1) return;
    setIsTerminalRunning(true);
    setTermOutput(['>>> print(10 / 3)']);
    
    await new Promise(r => setTimeout(r, 600));
    setTermOutput(prev => [...prev, '3.3333333333333335', '>>> print(10 // 3)']);
    
    await new Promise(r => setTimeout(r, 600));
    setTermOutput(prev => [...prev, '3', '>>> print(10 % 3)']);
    
    await new Promise(r => setTimeout(r, 600));
    setTermOutput(prev => [...prev, '1']);
    
    setIsTerminalRunning(false);
    setTimeout(() => setStep(2), 500);
  };

  return (
    <div style={{ maxWidth: '900px', margin: '0 auto', fontFamily: '"Inter", sans-serif', color: COLORS.text }}>
      
      {/* 1. HERO */}
      <div style={{ textAlign: 'center', marginBottom: '24px', paddingTop: '10px', fontFamily: '"Inter", sans-serif' }}>
        <div className="text-[#94a3b8] text-sm font-extrabold tracking-widest mb-4 uppercase">
          SECTION 04
        </div>
        <h1 style={{ fontSize: '2.25rem', fontWeight: 900, letterSpacing: '-1.5px', marginTop: 0, marginBottom: '16px', color: '#f8fafc', lineHeight: 1.2, fontFamily: '"Inter", sans-serif' }}>
          Break-It: Operator Meaning
        </h1>
        <p style={{ fontSize: '1.1rem', color: COLORS.subtext, fontStyle: 'italic', maxWidth: '600px', margin: '0 auto', fontWeight: 500 }}>
          "Don’t memorize what the operators mean. Break the code and discover it."
        </p>
        <div style={{ marginTop: '24px', marginBottom: '24px' }}>
          <span style={{ background: 'rgba(59,130,246,0.1)', color: COLORS.blue, padding: '6px 16px', borderRadius: '9999px', fontSize: '0.8rem', fontWeight: 800, letterSpacing: '1px', border: `1px solid rgba(59,130,246,0.3)` }}>
            PYTHON INVESTIGATION LAB
          </span>
        </div>
      </div>

      <Pipeline currentStep={step} />

      {/* 2. INVESTIGATION SCENARIO */}
      <SectionTitle>1. The Scenario</SectionTitle>
      <div style={{ background: COLORS.panel, padding: '30px', borderRadius: '16px', border: `1px solid ${COLORS.border}`, marginBottom: '24px' }}>
        <p style={{ fontSize: '1.1rem', marginBottom: '24px' }}>
          You have <strong>10 chocolates</strong> and want to put them into <strong>boxes of 3</strong>.
        </p>
        <div style={{ fontSize: '2rem', display: 'flex', gap: '8px', flexWrap: 'wrap', marginBottom: '24px' }}>
          🍫 🍫 🍫 🍫 🍫 🍫 🍫 🍫 🍫 🍫
        </div>
        <div style={{ display: 'flex', gap: '24px', fontFamily: '"JetBrains Mono", monospace', fontSize: '1.1rem', fontWeight: 700, color: COLORS.subtext }}>
          <div>TOTAL = 10</div>
          <div>BOX SIZE = 3</div>
        </div>
        <p style={{ fontSize: '1.1rem', fontWeight: 600, color: COLORS.purple, marginTop: '24px', margin: '24px 0 0 0' }}>
          What should Python tell us?
        </p>
      </div>

      {/* 3. PREDICT FIRST */}
      <SectionTitle>2. Predict First</SectionTitle>
      <div style={{ background: COLORS.panel, padding: '30px', borderRadius: '16px', border: `1px solid ${COLORS.border}`, marginBottom: '24px', opacity: step >= 0 ? 1 : 0.4 }}>
        <p style={{ color: COLORS.subtext, marginBottom: '24px' }}>Predict before running Python. Enter your best guess for what each expression will return.</p>
        
        <div style={{ display: 'grid', gridTemplateColumns: 'repeat(auto-fit, minmax(250px, 1fr))', gap: '20px' }}>
          {/* / Prediction */}
          <div style={{ background: COLORS.bg, padding: '20px', borderRadius: '12px', border: `1px solid ${COLORS.border}` }}>
            <div style={{ fontFamily: '"JetBrains Mono", monospace', fontSize: '1.5rem', fontWeight: 800, marginBottom: '16px' }}>10 / 3</div>
            <input 
              type="text" 
              placeholder="Your prediction" 
              value={predDiv} 
              onChange={e => setPredDiv(e.target.value)}
              disabled={step > 0}
              style={{ width: '100%', padding: '12px', background: COLORS.panel, border: `1px solid ${COLORS.border}`, color: COLORS.text, borderRadius: '8px', fontSize: '1rem', fontFamily: '"JetBrains Mono", monospace', outline: 'none' }} 
            />
          </div>
          
          {/* // Prediction */}
          <div style={{ background: COLORS.bg, padding: '20px', borderRadius: '12px', border: `1px solid ${COLORS.border}` }}>
            <div style={{ fontFamily: '"JetBrains Mono", monospace', fontSize: '1.5rem', fontWeight: 800, marginBottom: '16px' }}>10 // 3</div>
            <input 
              type="text" 
              placeholder="Your prediction" 
              value={predFloor} 
              onChange={e => setPredFloor(e.target.value)}
              disabled={step > 0}
              style={{ width: '100%', padding: '12px', background: COLORS.panel, border: `1px solid ${COLORS.border}`, color: COLORS.text, borderRadius: '8px', fontSize: '1rem', fontFamily: '"JetBrains Mono", monospace', outline: 'none' }} 
            />
          </div>

          {/* % Prediction */}
          <div style={{ background: COLORS.bg, padding: '20px', borderRadius: '12px', border: `1px solid ${COLORS.border}` }}>
            <div style={{ fontFamily: '"JetBrains Mono", monospace', fontSize: '1.5rem', fontWeight: 800, marginBottom: '16px' }}>10 % 3</div>
            <input 
              type="text" 
              placeholder="Your prediction" 
              value={predMod} 
              onChange={e => setPredMod(e.target.value)}
              disabled={step > 0}
              style={{ width: '100%', padding: '12px', background: COLORS.panel, border: `1px solid ${COLORS.border}`, color: COLORS.text, borderRadius: '8px', fontSize: '1rem', fontFamily: '"JetBrains Mono", monospace', outline: 'none' }} 
            />
          </div>
        </div>

        {step === 0 && (
          <div style={{ display: 'flex', flexDirection: 'column', alignItems: 'center' }}>
            <button 
              onClick={handlePredictSubmit}
              style={{ marginTop: '24px', background: COLORS.blue, color: '#fff', border: 'none', padding: '12px 32px', borderRadius: '8px', fontSize: '1.1rem', fontWeight: 700, cursor: 'pointer', display: 'flex', alignItems: 'center', gap: '8px', margin: '24px auto 0 auto' }}
            >
              Submit Predictions <ArrowDown size={18} />
            </button>
            {predictError && (
              <div style={{ marginTop: '16px', color: COLORS.red, fontWeight: 700 }}>
                Please enter a prediction for all three operators!
              </div>
            )}
          </div>
        )}
      </div>

      {/* 4. REAL PYTHON TERMINAL */}
      <AnimatePresence>
        {step >= 1 && (
          <motion.div initial={{ opacity: 0, y: 20 }} animate={{ opacity: 1, y: 0 }} style={{ marginBottom: '24px' }}>
            <SectionTitle>3. Run Python</SectionTitle>
            <div style={{ background: '#000', borderRadius: '12px', border: `1px solid ${COLORS.border}`, overflow: 'hidden', boxShadow: '0 10px 30px rgba(0,0,0,0.5)' }}>
              {/* Terminal Header */}
              <div style={{ background: '#111', padding: '12px 20px', display: 'flex', justifyContent: 'space-between', alignItems: 'center', borderBottom: `1px solid ${COLORS.border}` }}>
                <div style={{ display: 'flex', alignItems: 'center', gap: '8px', color: COLORS.subtext, fontSize: '0.85rem', fontFamily: '"JetBrains Mono", monospace' }}>
                  <TerminalIcon size={16} /> Python 3.11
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
              <div style={{ padding: '24px', fontFamily: '"JetBrains Mono", monospace', fontSize: '1.1rem', color: '#e2e8f0', minHeight: '200px' }}>
                <div style={{ color: '#64748b', marginBottom: '16px' }}># Execute the operations</div>
                {!isTerminalRunning && termOutput.length === 0 && (
                  <div style={{ color: '#475569' }}>Click Run to execute...</div>
                )}
                {termOutput.map((line, i) => (
                  <div key={i} style={{ 
                    marginBottom: '8px', 
                    color: line.startsWith('>>>') ? COLORS.blue : (i % 2 !== 0 ? COLORS.green : '#e2e8f0') 
                  }}>
                    {line}
                  </div>
                ))}
              </div>
            </div>
          </motion.div>
        )}
      </AnimatePresence>

      {/* 5-8. INSPECTOR & VISUALS */}
      <AnimatePresence>
        {step >= 2 && (
          <motion.div initial={{ opacity: 0, y: 20 }} animate={{ opacity: 1, y: 0 }} style={{ marginBottom: '24px' }}>
            <SectionTitle>4. Inspect the Output</SectionTitle>
            
            {/* Output Inspector */}
            <div style={{ display: 'grid', gridTemplateColumns: 'repeat(auto-fit, minmax(250px, 1fr))', gap: '20px', marginBottom: '24px' }}>
              <div style={{ background: COLORS.panel, border: `1px solid ${COLORS.border}`, borderRadius: '12px', padding: '24px' }}>
                <div style={{ fontSize: '0.8rem', fontWeight: 700, color: COLORS.subtext, letterSpacing: '1px', marginBottom: '8px' }}>EXPRESSION</div>
                <div style={{ fontFamily: '"JetBrains Mono", monospace', fontSize: '1.5rem', marginBottom: '24px', color: COLORS.blue }}>10 / 3</div>
                <div style={{ fontSize: '0.8rem', fontWeight: 700, color: COLORS.subtext, letterSpacing: '1px', marginBottom: '8px' }}>OUTPUT</div>
                <div style={{ fontFamily: '"JetBrains Mono", monospace', fontSize: '1.5rem', color: COLORS.text }}>3.3333333333333335</div>
              </div>
              
              <div style={{ background: COLORS.panel, border: `1px solid ${COLORS.border}`, borderRadius: '12px', padding: '24px' }}>
                <div style={{ fontSize: '0.8rem', fontWeight: 700, color: COLORS.subtext, letterSpacing: '1px', marginBottom: '8px' }}>EXPRESSION</div>
                <div style={{ fontFamily: '"JetBrains Mono", monospace', fontSize: '1.5rem', marginBottom: '24px', color: COLORS.amber }}>10 // 3</div>
                <div style={{ fontSize: '0.8rem', fontWeight: 700, color: COLORS.subtext, letterSpacing: '1px', marginBottom: '8px' }}>OUTPUT</div>
                <div style={{ fontFamily: '"JetBrains Mono", monospace', fontSize: '1.5rem', color: COLORS.text }}>3</div>
              </div>

              <div style={{ background: COLORS.panel, border: `1px solid ${COLORS.border}`, borderRadius: '12px', padding: '24px' }}>
                <div style={{ fontSize: '0.8rem', fontWeight: 700, color: COLORS.subtext, letterSpacing: '1px', marginBottom: '8px' }}>EXPRESSION</div>
                <div style={{ fontFamily: '"JetBrains Mono", monospace', fontSize: '1.5rem', marginBottom: '24px', color: COLORS.red }}>10 % 3</div>
                <div style={{ fontSize: '0.8rem', fontWeight: 700, color: COLORS.subtext, letterSpacing: '1px', marginBottom: '8px' }}>OUTPUT</div>
                <div style={{ fontFamily: '"JetBrains Mono", monospace', fontSize: '1.5rem', color: COLORS.text }}>1</div>
              </div>
            </div>
            
            {/* Physical Visual */}
            <SectionTitle badge="CRITICAL CONCEPT">5. The Physical Reality</SectionTitle>
            <p style={{ color: COLORS.subtext, fontSize: '1.1rem', marginBottom: '24px' }}>This is exactly what Python is doing mathematically:</p>
            
            <ChocolateVisualizer total={10} groupSize={3} />
            
            {/* Connections */}
            <div style={{ marginTop: '40px', background: 'rgba(255,255,255,0.02)', border: `1px solid ${COLORS.border}`, padding: '30px', borderRadius: '16px', display: 'flex', flexDirection: 'column', gap: '30px' }}>
              <div style={{ display: 'flex', alignItems: 'center', gap: '24px' }}>
                <div style={{ fontSize: '2rem', fontFamily: '"JetBrains Mono", monospace', color: COLORS.amber, fontWeight: 800, width: '120px' }}>10 // 3</div>
                <ArrowRight size={24} color={COLORS.subtext} />
                <div style={{ fontSize: '1.5rem', fontWeight: 600 }}>3 <span style={{ color: COLORS.subtext, fontSize: '1rem', fontWeight: 400 }}>complete groups</span></div>
              </div>
              <div style={{ height: '1px', background: COLORS.border }} />
              <div style={{ display: 'flex', alignItems: 'center', gap: '24px' }}>
                <div style={{ fontSize: '2rem', fontFamily: '"JetBrains Mono", monospace', color: COLORS.red, fontWeight: 800, width: '120px' }}>10 % 3</div>
                <ArrowRight size={24} color={COLORS.subtext} />
                <div style={{ fontSize: '1.5rem', fontWeight: 600 }}>1 <span style={{ color: COLORS.subtext, fontSize: '1rem', fontWeight: 400 }}>leftover</span></div>
              </div>
            </div>

            {/* Connect / */}
            <SectionTitle>6. What about ordinary division ( / ) ?</SectionTitle>
            <div style={{ background: COLORS.panel, border: `1px solid ${COLORS.border}`, borderRadius: '16px', padding: '30px', display: 'flex', flexDirection: 'column', alignItems: 'center', gap: '20px' }}>
              <div style={{ fontSize: '2rem', display: 'flex', gap: '8px', flexWrap: 'wrap' }}>
                🍫 🍫 🍫 🍫 🍫 🍫 🍫 🍫 🍫 🍫
              </div>
              <div style={{ display: 'flex', alignItems: 'center', gap: '16px' }}>
                <span style={{ fontSize: '1.5rem', fontFamily: '"JetBrains Mono", monospace' }}>10 ÷ 3</span>
                <ArrowRight size={20} color={COLORS.subtext} />
                <span style={{ fontSize: '1.5rem', color: COLORS.blue, fontWeight: 700 }}>≈ 3.33</span>
              </div>
              <p style={{ fontSize: '1.1rem', color: COLORS.text, textAlign: 'center' }}>
                Ordinary division (<code style={{ color: COLORS.blue }}>/</code>) ignores whole groups and just gives the pure numerical division result.
              </p>
            </div>

            {/* Compare */}
            <div style={{ marginTop: '40px', display: 'flex', justifyContent: 'center' }}>
              <button 
                onClick={() => setStep(3)}
                style={{ background: COLORS.purple, color: '#fff', border: 'none', padding: '14px 40px', borderRadius: '8px', fontSize: '1.1rem', fontWeight: 700, cursor: 'pointer', display: 'flex', alignItems: 'center', gap: '8px' }}
              >
                Continue to Break The Code <ArrowDown size={18} />
              </button>
            </div>
          </motion.div>
        )}
      </AnimatePresence>

      <AnimatePresence>
        {step >= 3 && (
          <motion.div initial={{ opacity: 0, y: 20 }} animate={{ opacity: 1, y: 0 }} style={{ marginBottom: '24px' }}>
            <SectionTitle badge="YOUR TURN">7. Break The Code</SectionTitle>
            
            <div style={{ background: COLORS.panel, borderRadius: '16px', border: `1px solid ${COLORS.border}`, padding: '30px' }}>
              <p style={{ color: COLORS.subtext, fontSize: '1.1rem', marginBottom: '24px' }}>
                What changes if we replace 10 with 11? Try it yourself.
              </p>

              <div style={{ display: 'flex', flexWrap: 'wrap', gap: '30px', marginBottom: '24px', background: 'rgba(255,255,255,0.02)', padding: '24px', borderRadius: '12px', border: `1px solid ${COLORS.border}` }}>
                <div style={{ display: 'flex', flexDirection: 'column', gap: '10px' }}>
                  <label style={{ color: COLORS.subtext, fontSize: '0.85rem', fontWeight: 700, letterSpacing: '1px' }}>TOTAL ITEMS</label>
                  <input 
                    type="number" 
                    value={expTotal} 
                    onChange={e => setExpTotal(Math.max(1, parseInt(e.target.value)||1))} 
                    style={{ background: COLORS.bg, border: `2px solid ${COLORS.border}`, color: COLORS.text, padding: '12px 16px', borderRadius: '8px', fontSize: '1.1rem', fontFamily: '"JetBrains Mono", monospace', width: '120px', outline: 'none' }} 
                  />
                </div>
                <div style={{ display: 'flex', flexDirection: 'column', gap: '10px' }}>
                  <label style={{ color: COLORS.subtext, fontSize: '0.85rem', fontWeight: 700, letterSpacing: '1px' }}>GROUP SIZE</label>
                  <input 
                    type="number" 
                    value={expGroupSize} 
                    onChange={e => setExpGroupSize(Math.max(1, parseInt(e.target.value)||1))} 
                    style={{ background: COLORS.bg, border: `2px solid ${COLORS.border}`, color: COLORS.text, padding: '12px 16px', borderRadius: '8px', fontSize: '1.1rem', fontFamily: '"JetBrains Mono", monospace', width: '120px', outline: 'none' }} 
                  />
                </div>
                <div style={{ display: 'flex', alignItems: 'flex-end' }}>
                  <button 
                    onClick={() => setExpOutput({ total: expTotal, group: expGroupSize })}
                    style={{ background: COLORS.blue, color: '#fff', border: 'none', padding: '12px 24px', borderRadius: '8px', fontSize: '1rem', fontWeight: 700, cursor: 'pointer', display: 'flex', alignItems: 'center', gap: '8px', height: '48px' }}
                  >
                    Run Experiment <Play size={16} fill="#fff" />
                  </button>
                </div>
              </div>

              {expOutput && (
                <motion.div initial={{ opacity: 0, height: 0 }} animate={{ opacity: 1, height: 'auto' }}>
                  <div style={{ display: 'flex', flexWrap: 'wrap', gap: '40px' }}>
                    <div style={{ flex: 1, minWidth: '300px' }}>
                      <div style={{ fontSize: '0.85rem', fontWeight: 700, color: COLORS.subtext, letterSpacing: '1px', marginBottom: '16px' }}>PYTHON'S OUTPUT</div>
                      
                      <div style={{ display: 'flex', flexDirection: 'column', gap: '16px', fontFamily: '"JetBrains Mono", monospace', fontSize: '1.3rem' }}>
                        <div style={{ display: 'flex', justifyContent: 'space-between', borderBottom: `1px solid ${COLORS.border}`, paddingBottom: '8px' }}>
                          <span>{expOutput.total} / {expOutput.group}</span>
                          <span style={{ color: COLORS.blue }}>{(expOutput.total / expOutput.group).toFixed(3).replace(/\.?0+$/, '')}</span>
                        </div>
                        <div style={{ display: 'flex', justifyContent: 'space-between', borderBottom: `1px solid ${COLORS.border}`, paddingBottom: '8px' }}>
                          <span>{expOutput.total} // {expOutput.group}</span>
                          <span style={{ color: COLORS.amber }}>{Math.floor(expOutput.total / expOutput.group)}</span>
                        </div>
                        <div style={{ display: 'flex', justifyContent: 'space-between' }}>
                          <span>{expOutput.total} % {expOutput.group}</span>
                          <span style={{ color: COLORS.red }}>{expOutput.total % expOutput.group}</span>
                        </div>
                      </div>
                    </div>
                    
                    <div style={{ flex: 1, minWidth: '300px' }}>
                      <div style={{ fontSize: '0.85rem', fontWeight: 700, color: COLORS.subtext, letterSpacing: '1px', marginBottom: '16px' }}>PHYSICAL REALITY</div>
                      <ChocolateVisualizer total={expOutput.total} groupSize={expOutput.group} />
                    </div>
                  </div>
                </motion.div>
              )}
            </div>

            {/* Inspect Prediction */}
            <SectionTitle>8. Inspect Your Prediction</SectionTitle>
            <div style={{ display: 'flex', gap: '20px', flexWrap: 'wrap' }}>
              {[
                { title: '10 / 3', pred: predDiv, act: '3.3333333333333335', actDisplay: '3.333...', col: COLORS.blue, expName: 'Ordinary division (/) returns exact decimal values. It does not round or drop the decimal.' },
                { title: '10 // 3', pred: predFloor, act: '3', actDisplay: '3', col: COLORS.amber, expName: 'Floor division (//) only counts complete whole groups. You can fit exactly 3 groups of 3 in 10.' },
                { title: '10 % 3', pred: predMod, act: '1', actDisplay: '1', col: COLORS.red, expName: 'Modulo (%) gives the leftover remainder. 10 items minus 3 complete groups of 3 leaves exactly 1 item.' }
              ].map((item, i) => {
                let isCorrect = item.pred.trim() === item.act;
                if (item.title === '10 / 3') {
                  const pNum = parseFloat(item.pred);
                  if (!isNaN(pNum) && Math.abs(pNum - (10/3)) < 0.1) isCorrect = true;
                }
                
                return (
                  <div key={i} style={{ flex: 1, minWidth: '250px', background: COLORS.panel, border: `1px solid ${COLORS.border}`, borderRadius: '12px', padding: '24px' }}>
                    <div style={{ fontSize: '1.1rem', fontFamily: '"JetBrains Mono", monospace', fontWeight: 800, marginBottom: '20px' }}>{item.title}</div>
                    <div style={{ display: 'flex', justifyContent: 'space-between', marginBottom: '12px' }}>
                      <span style={{ color: COLORS.subtext }}>Your Prediction:</span>
                      <span style={{ color: isCorrect ? COLORS.green : COLORS.red, fontWeight: 700 }}>
                        {item.pred || '(none)'} {isCorrect ? '✓' : '❌'}
                      </span>
                    </div>
                    <div style={{ display: 'flex', justifyContent: 'space-between' }}>
                      <span style={{ color: COLORS.subtext }}>Python:</span>
                      <span style={{ color: item.col, fontWeight: 700 }}>{item.actDisplay} ✓</span>
                    </div>
                    
                    {!isCorrect && item.pred.trim() !== '' && (
                      <div style={{ marginTop: '20px', padding: '16px', background: 'rgba(244,63,94,0.1)', border: `1px solid rgba(244,63,94,0.2)`, borderRadius: '8px', color: COLORS.red, fontSize: '0.9rem', lineHeight: 1.5 }}>
                        {isNaN(Number(item.pred)) ? (
                          <><strong style={{fontWeight:800}}>Type Error:</strong> You entered "{item.pred}" which is text. Arithmetic operators always return numbers.</>
                        ) : (
                          <><strong style={{fontWeight:800}}>Incorrect:</strong> {item.expName}</>
                        )}
                      </div>
                    )}
                  </div>
                );
              })}
            </div>

            <div style={{ marginTop: '40px', display: 'flex', justifyContent: 'center' }}>
              <button 
                onClick={() => setStep(4)}
                style={{ background: COLORS.purple, color: '#fff', border: 'none', padding: '14px 40px', borderRadius: '8px', fontSize: '1.1rem', fontWeight: 700, cursor: 'pointer', display: 'flex', alignItems: 'center', gap: '8px' }}
              >
                Explain the Concept <ArrowDown size={18} />
              </button>
            </div>
          </motion.div>
        )}
      </AnimatePresence>

      <AnimatePresence>
        {step >= 4 && (
          <motion.div initial={{ opacity: 0, y: 20 }} animate={{ opacity: 1, y: 0 }} style={{ marginBottom: '100px' }}>
            <SectionTitle badge="MASTERY CHECK">9. Explain It</SectionTitle>
            
            <div style={{ background: COLORS.panel, borderRadius: '16px', border: `1px solid ${COLORS.border}`, padding: '30px', marginBottom: '24px' }}>
              <p style={{ fontSize: '1.1rem', marginBottom: '24px', fontWeight: 600 }}>
                Without looking at the definitions, explain the difference between <code style={{ color: COLORS.blue }}>/</code>, <code style={{ color: COLORS.amber }}>//</code>, and <code style={{ color: COLORS.red }}>%</code> using the 10 chocolates example.
              </p>
              
              {/* Custom Input Box replicating the AI trigger behavior */}
              <div style={{ display: 'flex', flexDirection: 'column', gap: '16px' }}>
                <textarea 
                  placeholder="Explain it in your own words..."
                  style={{ width: '100%', minHeight: '120px', background: COLORS.bg, border: `2px solid ${COLORS.border}`, borderRadius: '12px', padding: '16px', color: COLORS.text, fontSize: '1.1rem', fontFamily: '"Inter", sans-serif', resize: 'vertical', outline: 'none' }}
                />
                <button 
                  onClick={(e) => {
                    const btn = e.currentTarget;
                    btn.innerHTML = 'Submitted ✓';
                    btn.style.background = COLORS.green;
                    btn.style.color = '#000';
                    setTimeout(() => {
                      const solutionBox = document.getElementById('solution-reveal');
                      if (solutionBox) {
                        solutionBox.style.display = 'block';
                        solutionBox.style.opacity = '1';
                      }
                    }, 500);
                  }}
                  style={{ alignSelf: 'flex-start', background: COLORS.purple, color: '#fff', border: 'none', padding: '12px 32px', borderRadius: '8px', fontSize: '1rem', fontWeight: 700, cursor: 'pointer', transition: 'all 0.3s' }}
                >
                  Submit Explanation
                </button>
              </div>

              {/* Solution Reveal (Hidden initially) */}
              <div id="solution-reveal" style={{ display: 'none', opacity: 0, transition: 'opacity 0.5s', marginTop: '40px', paddingTop: '10px', borderTop: `1px dashed ${COLORS.border}` }}>
                <div style={{ fontSize: '0.85rem', fontWeight: 800, color: COLORS.green, letterSpacing: '1px', marginBottom: '20px' }}>SOLUTION</div>
                
                <div style={{ display: 'flex', flexDirection: 'column', gap: '16px', fontSize: '1.1rem', marginBottom: '30px' }}>
                  <div><code style={{ color: COLORS.blue, fontWeight: 800 }}>/</code> → ordinary division result</div>
                  <div><code style={{ color: COLORS.amber, fontWeight: 800 }}>//</code> → floor division result</div>
                  <div><code style={{ color: COLORS.red, fontWeight: 800 }}>%</code> → remainder</div>
                </div>

                <div style={{ display: 'flex', gap: '20px', fontFamily: '"JetBrains Mono", monospace', fontSize: '1.1rem', marginBottom: '30px', flexWrap: 'wrap' }}>
                  <div style={{ background: COLORS.bg, padding: '16px 24px', borderRadius: '8px', border: `1px solid ${COLORS.border}` }}>10 / 3 → 3.333...</div>
                  <div style={{ background: COLORS.bg, padding: '16px 24px', borderRadius: '8px', border: `1px solid ${COLORS.border}` }}>10 // 3 → 3</div>
                  <div style={{ background: COLORS.bg, padding: '16px 24px', borderRadius: '8px', border: `1px solid ${COLORS.border}` }}>10 % 3 → 1</div>
                </div>

                <div style={{ fontSize: '1.5rem', fontFamily: '"JetBrains Mono", monospace', fontWeight: 800, textAlign: 'center', marginBottom: '30px' }}>
                  10 = (<span style={{ color: COLORS.amber }}>3</span> × 3) + <span style={{ color: COLORS.red }}>1</span>
                </div>
                
                <div style={{ display: 'flex', justifyContent: 'center', gap: '40px' }}>
                  <div style={{ textAlign: 'center' }}>
                    <div style={{ fontSize: '2rem', fontWeight: 800, color: COLORS.amber, marginBottom: '8px' }}>3</div>
                    <div style={{ color: COLORS.subtext, fontSize: '0.9rem', fontWeight: 700 }}>// RESULT</div>
                  </div>
                  <div style={{ textAlign: 'center' }}>
                    <div style={{ fontSize: '2rem', fontWeight: 800, color: COLORS.red, marginBottom: '8px' }}>1</div>
                    <div style={{ color: COLORS.subtext, fontSize: '0.9rem', fontWeight: 700 }}>% RESULT</div>
                  </div>
                </div>
              </div>
            </div>

            {/* Engineering Connection */}
            <SectionTitle>Why Engineers Care</SectionTitle>
            <div style={{ display: 'grid', gridTemplateColumns: 'repeat(auto-fit, minmax(250px, 1fr))', gap: '20px', marginBottom: '24px' }}>
              <div style={{ background: 'rgba(245,158,11,0.05)', border: `1px solid rgba(245,158,11,0.2)`, padding: '24px', borderRadius: '12px' }}>
                <div style={{ fontSize: '2rem', fontFamily: '"JetBrains Mono", monospace', color: COLORS.amber, fontWeight: 800, marginBottom: '16px' }}>//</div>
                <div style={{ fontSize: '1.1rem', fontWeight: 700, marginBottom: '12px' }}>"How many complete groups?"</div>
                <ul style={{ color: COLORS.subtext, margin: 0, paddingLeft: '20px', display: 'flex', flexDirection: 'column', gap: '8px' }}>
                  <li>Pages per packet</li>
                  <li>Items per box</li>
                  <li>Full teams</li>
                </ul>
              </div>
              <div style={{ background: 'rgba(244,63,94,0.05)', border: `1px solid rgba(244,63,94,0.2)`, padding: '24px', borderRadius: '12px' }}>
                <div style={{ fontSize: '2rem', fontFamily: '"JetBrains Mono", monospace', color: COLORS.red, fontWeight: 800, marginBottom: '16px' }}>%</div>
                <div style={{ fontSize: '1.1rem', fontWeight: 700, marginBottom: '12px' }}>"What remains?"</div>
                <ul style={{ color: COLORS.subtext, margin: 0, paddingLeft: '20px', display: 'flex', flexDirection: 'column', gap: '8px' }}>
                  <li>Leftover items</li>
                  <li>Odd/even checks</li>
                  <li>Cyclic positions</li>
                </ul>
              </div>
              <div style={{ background: 'rgba(59,130,246,0.05)', border: `1px solid rgba(59,130,246,0.2)`, padding: '24px', borderRadius: '12px' }}>
                <div style={{ fontSize: '2rem', fontFamily: '"JetBrains Mono", monospace', color: COLORS.blue, fontWeight: 800, marginBottom: '16px' }}>/</div>
                <div style={{ fontSize: '1.1rem', fontWeight: 700, marginBottom: '12px' }}>"What is the exact ratio?"</div>
                <ul style={{ color: COLORS.subtext, margin: 0, paddingLeft: '20px', display: 'flex', flexDirection: 'column', gap: '8px' }}>
                  <li>Numerical division</li>
                  <li>Averages</li>
                  <li>Continuous maths</li>
                </ul>
              </div>
            </div>

            {/* Visual Memory Model */}
            <SectionTitle badge="MEMORY ANCHOR">The Visual Summary</SectionTitle>
            <div style={{ background: COLORS.panel, borderRadius: '16px', border: `1px solid ${COLORS.border}`, padding: '40px', display: 'flex', flexDirection: 'column', alignItems: 'center', gap: '20px', fontFamily: '"JetBrains Mono", monospace' }}>
              <div style={{ padding: '12px 24px', background: COLORS.bg, border: `1px solid ${COLORS.border}`, borderRadius: '8px', fontWeight: 800 }}>10 ITEMS</div>
              <ArrowDown size={24} color={COLORS.subtext} />
              <div style={{ padding: '12px 24px', background: COLORS.bg, border: `1px solid ${COLORS.border}`, borderRadius: '8px', fontWeight: 800 }}>GROUP BY 3</div>
              <div style={{ display: 'flex', gap: '80px', marginTop: '20px', position: 'relative' }}>
                <div style={{ position: 'absolute', top: '-30px', left: '50%', transform: 'translateX(-50%)', width: '220px', height: '2px', background: COLORS.border }} />
                <div style={{ position: 'absolute', top: '-30px', left: 'calc(50% - 110px)', width: '2px', height: '30px', background: COLORS.border }} />
                <div style={{ position: 'absolute', top: '-30px', left: 'calc(50% + 110px)', width: '2px', height: '30px', background: COLORS.border }} />
                
                <div style={{ display: 'flex', flexDirection: 'column', alignItems: 'center', gap: '16px' }}>
                  <div style={{ color: COLORS.subtext, fontSize: '0.9rem', fontWeight: 700 }}>COMPLETE GROUPS</div>
                  <div style={{ fontSize: '1.5rem', fontWeight: 800 }}>3</div>
                  <ArrowDown size={20} color={COLORS.subtext} />
                  <div style={{ padding: '8px 16px', background: 'rgba(245,158,11,0.1)', color: COLORS.amber, borderRadius: '8px', fontWeight: 800 }}>10 // 3</div>
                  <ArrowDown size={20} color={COLORS.subtext} />
                  <div style={{ fontSize: '1.5rem', fontWeight: 800, color: COLORS.amber }}>3</div>
                </div>

                <div style={{ display: 'flex', flexDirection: 'column', alignItems: 'center', gap: '16px' }}>
                  <div style={{ color: COLORS.subtext, fontSize: '0.9rem', fontWeight: 700 }}>LEFTOVER</div>
                  <div style={{ fontSize: '1.5rem', fontWeight: 800 }}>1</div>
                  <ArrowDown size={20} color={COLORS.subtext} />
                  <div style={{ padding: '8px 16px', background: 'rgba(244,63,94,0.1)', color: COLORS.red, borderRadius: '8px', fontWeight: 800 }}>10 % 3</div>
                  <ArrowDown size={20} color={COLORS.subtext} />
                  <div style={{ fontSize: '1.5rem', fontWeight: 800, color: COLORS.red }}>1</div>
                </div>
              </div>
              
              <div style={{ width: '100%', height: '1px', background: COLORS.border, margin: '30px 0' }} />
              
              <div style={{ display: 'flex', alignItems: 'center', gap: '20px', fontSize: '1.5rem' }}>
                <span style={{ fontWeight: 800 }}>10 / 3</span>
                <ArrowRight size={24} color={COLORS.subtext} />
                <span style={{ color: COLORS.blue, fontWeight: 800 }}>3.333...</span>
              </div>
            </div>

          </motion.div>
        )}
      </AnimatePresence>

      <div style={{ marginTop: '40px', padding: '24px', background: COLORS.panel, borderRadius: '16px', border: `1px solid ${COLORS.border}` }}>
        <h3 style={{ margin: '0 0 16px 0', fontSize: '1.1rem', fontWeight: 600, color: '#f8fafc' }}>Did you understand this concept?</h3>
        <div style={{ display: 'flex', flexDirection: 'column', gap: '16px' }}>
          <div style={{ display: 'flex', gap: '16px' }}>
            <button
              onClick={() => { setFeedback({ type: 'success', message: 'Great! Keep going to the next task.' }); }}
              style={{ background: 'linear-gradient(135deg, #10b981, #059669)', color: '#fff', border: 'none', padding: '14px 32px', borderRadius: '10px', fontSize: '1rem', fontWeight: 700, cursor: 'pointer', display: 'flex', alignItems: 'center', gap: '10px', boxShadow: '0 2px 5px rgba(0,0,0,0.2)', transition: 'all 0.2s' }}
              onMouseEnter={(e) => { e.currentTarget.style.transform = 'scale(1.03)'; }}
              onMouseLeave={(e) => { e.currentTarget.style.transform = 'scale(1)'; }}
            >
              <CheckCircle2 size={20} /> I Understand
            </button>
            <button
              onClick={() => setFeedback({ type: 'error', message: 'Please review the visuals again or ask a question in the community!' })}
              style={{ background: 'rgba(239, 68, 68, 0.15)', color: '#fca5a5', border: '1px solid rgba(239, 68, 68, 0.4)', padding: '14px 32px', borderRadius: '10px', fontSize: '1rem', fontWeight: 700, cursor: 'pointer', display: 'flex', alignItems: 'center', gap: '10px', transition: 'all 0.2s' }}
              onMouseEnter={(e) => { e.currentTarget.style.transform = 'scale(1.03)'; e.currentTarget.style.background = 'rgba(239, 68, 68, 0.2)'; }}
              onMouseLeave={(e) => { e.currentTarget.style.transform = 'scale(1)'; e.currentTarget.style.background = 'rgba(239, 68, 68, 0.15)'; }}
            >
              <XCircle size={20} /> I Don't Understand
            </button>
          </div>
          {feedback && (
            <div style={{
              padding: '16px',
              borderRadius: '8px',
              background: feedback.type === 'success' ? 'rgba(16, 185, 129, 0.1)' : 'rgba(239, 68, 68, 0.1)',
              border: `1px solid ${feedback.type === 'success' ? 'rgba(16, 185, 129, 0.3)' : 'rgba(239, 68, 68, 0.3)'}`,
              color: feedback.type === 'success' ? '#10b981' : '#f87171',
              fontWeight: 600
            }}>
              {feedback.message}
            </div>
          )}
        </div>
      </div>

    </div>
  );
};

export default OperatorMeaningLab;
