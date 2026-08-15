import React, { useState, useEffect } from 'react';
import { motion, AnimatePresence } from 'framer-motion';
import { 
  Play, BookOpen, HelpCircle, CheckSquare, MessageSquare, 
  ArrowRight, ArrowDown, CheckCircle2, XCircle, Terminal as TerminalIcon, 
  AlertTriangle, ArrowLeftRight, Database, Eye, Search, Layers,
  ChevronDown
} from 'lucide-react';

const COLORS = {
  blue: '#3b82f6', // assignment/store
  cyan: '#06b6d4',
  green: '#10b981', // true
  amber: '#f59e0b', // warning/operator
  purple: '#a855f7', // comparison/ask
  red: '#f43f5e', // false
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

const Terminal = ({ title, children, onRun, runLabel = "Run in Studio", ran = false }: { title: string, children: React.ReactNode, onRun?: () => void, runLabel?: string, ran?: boolean }) => (
  <div style={{ background: '#000', borderRadius: '12px', border: `1px solid ${COLORS.border}`, overflow: 'hidden', width: '100%' }}>
    <div style={{ background: '#111', padding: '8px 16px', display: 'flex', justifyContent: 'space-between', alignItems: 'center', borderBottom: `1px solid ${COLORS.border}` }}>
      <div style={{ display: 'flex', alignItems: 'center', gap: '8px', color: COLORS.subtext, fontSize: '0.8rem', fontFamily: '"JetBrains Mono", monospace' }}>
        <TerminalIcon size={14} /> {title}
      </div>
      {onRun && !ran && (
        <button onClick={onRun} style={{ display: 'flex', alignItems: 'center', gap: '6px', background: 'rgba(255,255,255,0.1)', border: 'none', padding: '4px 12px', borderRadius: '4px', color: COLORS.text, fontSize: '0.75rem', fontWeight: 700, cursor: 'pointer' }}>
          <Play size={12} /> {runLabel}
        </button>
      )}
    </div>
    <div style={{ padding: '24px', fontFamily: '"JetBrains Mono", monospace', fontSize: '1.1rem', color: '#e2e8f0', lineHeight: 1.6 }}>
      {children}
    </div>
  </div>
);

const BreakItEqualsLab = () => {
  // 3. Watch Python Work
  const [watchStep, setWatchStep] = useState(0);

  // 4 & 5. Assignment Lab
  const [assignVal, setAssignVal] = useState("22");
  const [assignRun, setAssignRun] = useState(false);

  // 9. Break-It Experiment
  const [breakItVal, setBreakItVal] = useState("22");
  const [breakItRun, setBreakItRun] = useState(false);

  // 14. Interactive Store -> Ask Lab
  const [simStoreVal, setSimStoreVal] = useState("22");
  const [simStored, setSimStored] = useState(false);
  const [simAskVal, setSimAskVal] = useState("22");
  const [simAsked, setSimAsked] = useState(false);

  // 15. Change One Side
  const [cosLeft, setCosLeft] = useState(22);
  const [cosRight, setCosRight] = useState(22);

  // 17. Mini Prediction 1
  const [pred1, setPred1] = useState<boolean | null>(null);
  const [pred1Run, setPred1Run] = useState(false);

  // 18. Mini Prediction 2
  const [pred2, setPred2] = useState<boolean | null>(null);
  const [pred2Run, setPred2Run] = useState(false);

  // 19. Mix Both Symbols
  const [mixStep, setMixStep] = useState(0);

  // 22. Final Break-It Challenge
  const [fClass1, setFClass1] = useState<string | null>(null);
  const [fClass2, setFClass2] = useState<string | null>(null);
  const [fClass3, setFClass3] = useState<string | null>(null);
  const [fRun, setFRun] = useState(false);

  return (
    <div style={{ maxWidth: '1000px', margin: '0 auto', fontFamily: '"Inter", sans-serif', color: COLORS.text, paddingBottom: '120px', zoom: 0.85 }}>
      
      {/* 1. SECTION HERO */}
      <div style={{ textAlign: 'center', marginBottom: '24px', paddingTop: '10px', fontFamily: '"Inter", sans-serif' }}>
        <div className="text-[#94a3b8] text-sm font-extrabold tracking-widest mb-4 uppercase">
          SECTION 03
        </div>
        <h1 style={{ fontSize: '2.25rem', fontWeight: 900, letterSpacing: '-1.5px', marginTop: 0, marginBottom: '16px', color: '#f8fafc', lineHeight: 1.2, fontFamily: '"Inter", sans-serif' }}>
          Break-It: <span style={{ color: COLORS.blue }}>=</span> vs <span style={{ color: COLORS.purple }}>==</span>
        </h1>
        <p style={{ fontSize: '1.1rem', color: COLORS.subtext, fontStyle: 'italic', maxWidth: '600px', margin: '0 auto', fontWeight: 600, marginBottom: '24px' }}>
          "Two similar symbols. Two completely different jobs."
        </p>

        <div style={{ display: 'flex', flexDirection: 'column', gap: '16px', maxWidth: '600px', margin: '0 auto', background: COLORS.panel, padding: '30px', borderRadius: '16px', border: `1px solid ${COLORS.border}` }}>
          <div style={{ fontSize: '1.1rem' }}>
            Python uses <strong style={{ color: COLORS.blue, fontFamily: '"JetBrains Mono", monospace' }}>=</strong> to <strong style={{ color: COLORS.blue }}>store</strong> a value.
          </div>
          <div style={{ fontSize: '1.1rem' }}>
            Python uses <strong style={{ color: COLORS.purple, fontFamily: '"JetBrains Mono", monospace' }}>==</strong> to <strong style={{ color: COLORS.purple }}>ask</strong> whether two values are equal.
          </div>
        </div>
      </div>

      {/* 2. THE CENTRAL VISUAL & 3. WATCH PYTHON WORK */}
      <div style={{ display: 'flex', justifyContent: 'center', marginBottom: '40px' }}>
        <button 
          onClick={() => {
            setWatchStep(0);
            setTimeout(() => setWatchStep(1), 500);
            setTimeout(() => setWatchStep(2), 3000);
          }}
          style={{ display: 'flex', alignItems: 'center', gap: '12px', background: '#fff', color: '#000', border: 'none', padding: '16px 40px', borderRadius: '30px', fontSize: '1.1rem', fontWeight: 900, cursor: 'pointer', boxShadow: '0 10px 30px rgba(255,255,255,0.2)' }}
        >
          <Play fill="#000" /> WATCH THE DIFFERENCE
        </button>
      </div>

      <div style={{ display: 'flex', gap: '40px', marginBottom: '80px', flexWrap: 'wrap' }}>
        {/* LEFT: STORE */}
        <div style={{ flex: 1, minWidth: '300px', background: 'rgba(59,130,246,0.05)', borderRadius: '24px', border: `2px solid rgba(59,130,246,0.2)`, padding: '40px', display: 'flex', flexDirection: 'column', alignItems: 'center' }}>
          <div style={{ fontSize: '0.9rem', fontWeight: 900, letterSpacing: '2px', color: COLORS.blue, marginBottom: '24px' }}>ASSIGNMENT</div>
          <div style={{ fontFamily: '"JetBrains Mono", monospace', fontSize: '2rem', fontWeight: 900, marginBottom: '24px' }}>
            age <span style={{ color: COLORS.blue }}>=</span> 22
          </div>
          
          <div style={{ height: '200px', display: 'flex', flexDirection: 'column', alignItems: 'center', justifyContent: 'center', position: 'relative' }}>
            <motion.div 
              initial={{ y: -50, opacity: 0 }}
              animate={watchStep > 0 ? { y: 20, opacity: 1 } : { y: -50, opacity: 0 }}
              transition={{ duration: 0.5 }}
              style={{ fontFamily: '"JetBrains Mono", monospace', fontSize: '2rem', fontWeight: 900, position: 'absolute', top: 0 }}
            >
              22
            </motion.div>
            
            {watchStep > 0 && (
              <motion.div 
                initial={{ height: 0, opacity: 0 }}
                animate={{ height: 40, opacity: 1 }}
                transition={{ delay: 0.5, duration: 0.3 }}
                style={{ position: 'absolute', top: '60px' }}
              >
                <ArrowDown size={32} color={COLORS.blue} />
              </motion.div>
            )}

            <div style={{ width: '140px', height: '80px', border: `3px solid ${COLORS.border}`, borderRadius: '12px', display: 'flex', flexDirection: 'column', alignItems: 'center', justifyContent: 'center', position: 'absolute', bottom: 0, background: watchStep > 0 ? 'rgba(59,130,246,0.1)' : 'transparent', transition: 'background 0.5s' }}>
              <div style={{ fontSize: '0.9rem', color: COLORS.subtext, fontFamily: '"JetBrains Mono", monospace', fontWeight: 800 }}>age</div>
              <motion.div 
                initial={{ opacity: 0 }}
                animate={watchStep > 0 ? { opacity: 1 } : { opacity: 0 }}
                transition={{ delay: 0.8 }}
                style={{ fontSize: '1.5rem', fontWeight: 900, fontFamily: '"JetBrains Mono", monospace', color: COLORS.blue }}
              >
                22
              </motion.div>
            </div>
          </div>
          
          <div style={{ marginTop: '40px', padding: '12px 24px', background: COLORS.blue, color: '#000', fontWeight: 900, borderRadius: '8px', letterSpacing: '1px' }}>
            STORE THIS VALUE
          </div>
          <p style={{ textAlign: 'center', color: COLORS.subtext, marginTop: '24px', lineHeight: 1.6 }}>
            `<span style={{ color: COLORS.blue }}>=</span>` tells Python to associate the value `22` with the name `age`.
          </p>
        </div>

        {/* RIGHT: ASK */}
        <div style={{ flex: 1, minWidth: '300px', background: 'rgba(168,85,247,0.05)', borderRadius: '24px', border: `2px solid rgba(168,85,247,0.2)`, padding: '40px', display: 'flex', flexDirection: 'column', alignItems: 'center' }}>
          <div style={{ fontSize: '0.9rem', fontWeight: 900, letterSpacing: '2px', color: COLORS.purple, marginBottom: '24px' }}>COMPARISON</div>
          <div style={{ fontFamily: '"JetBrains Mono", monospace', fontSize: '2rem', fontWeight: 900, marginBottom: '24px' }}>
            age <span style={{ color: COLORS.purple }}>==</span> 22
          </div>
          
          <div style={{ height: '200px', display: 'flex', flexDirection: 'column', alignItems: 'center', justifyContent: 'center', position: 'relative', width: '100%' }}>
            
            {watchStep > 1 && (
              <motion.div 
                initial={{ opacity: 0 }}
                animate={{ opacity: 1 }}
                style={{ position: 'absolute', top: '-20px', fontSize: '0.9rem', color: COLORS.subtext, fontFamily: '"JetBrains Mono", monospace' }}
              >
                age
                <br/>
                <ArrowDown size={16} style={{ margin: '4px auto', display: 'block' }}/>
              </motion.div>
            )}

            <div style={{ display: 'flex', gap: '30px', alignItems: 'center', position: 'absolute', top: '40px' }}>
              <motion.div 
                initial={{ opacity: 0, x: -20 }}
                animate={watchStep > 1 ? { opacity: 1, x: 0 } : { opacity: 0 }}
                transition={{ delay: 0.2 }}
                style={{ fontFamily: '"JetBrains Mono", monospace', fontSize: '2.5rem', fontWeight: 900 }}
              >
                22
              </motion.div>
              
              <motion.div 
                initial={{ opacity: 0, scale: 0.5 }}
                animate={watchStep > 1 ? { opacity: 1, scale: 1 } : { opacity: 0 }}
                transition={{ delay: 0.4 }}
                style={{ color: COLORS.purple }}
              >
                <HelpCircle size={40} />
              </motion.div>
              
              <motion.div 
                initial={{ opacity: 0, x: 20 }}
                animate={watchStep > 1 ? { opacity: 1, x: 0 } : { opacity: 0 }}
                transition={{ delay: 0.2 }}
                style={{ fontFamily: '"JetBrains Mono", monospace', fontSize: '2.5rem', fontWeight: 900 }}
              >
                22
              </motion.div>
            </div>

            <motion.div 
                initial={{ height: 0, opacity: 0 }}
                animate={watchStep > 1 ? { height: 30, opacity: 1 } : { height: 0, opacity: 0 }}
                transition={{ delay: 1, duration: 0.3 }}
                style={{ position: 'absolute', top: '100px' }}
              >
                <ArrowDown size={32} color={COLORS.purple} />
            </motion.div>

            <motion.div 
                initial={{ opacity: 0, y: 20 }}
                animate={watchStep > 1 ? { opacity: 1, y: 0 } : { opacity: 0 }}
                transition={{ delay: 1.3 }}
                style={{ position: 'absolute', bottom: 0, fontSize: '2.5rem', fontWeight: 900, fontFamily: '"JetBrains Mono", monospace', color: COLORS.green }}
            >
              True
            </motion.div>

          </div>

          <div style={{ marginTop: '40px', padding: '12px 24px', background: COLORS.purple, color: '#000', fontWeight: 900, borderRadius: '8px', letterSpacing: '1px' }}>
            ARE THEY EQUAL?
          </div>
          <p style={{ textAlign: 'center', color: COLORS.subtext, marginTop: '24px', lineHeight: 1.6 }}>
            `<span style={{ color: COLORS.purple }}>==</span>` does not store anything. It checks two values and produces a Boolean answer.
          </p>
        </div>
      </div>

      {/* 7. MAKE THE DIFFERENCE VISUAL */}
      <div style={{ display: 'flex', gap: '40px', marginBottom: '80px', flexWrap: 'wrap' }}>
        <div style={{ flex: 1, background: COLORS.panel, borderRadius: '16px', border: `1px solid ${COLORS.border}`, padding: '40px', display: 'flex', flexDirection: 'column', alignItems: 'center', gap: '20px' }}>
          <div style={{ fontSize: '4rem', fontFamily: '"JetBrains Mono", monospace', fontWeight: 900, color: COLORS.blue }}>=</div>
          <div style={{ color: COLORS.subtext, fontWeight: 800, letterSpacing: '2px' }}>VALUE → NAME</div>
          <div style={{ fontSize: '1.5rem', fontWeight: 900 }}>STORE</div>
          <div style={{ display: 'flex', alignItems: 'center', gap: '16px', fontFamily: '"JetBrains Mono", monospace', fontSize: '1.5rem', fontWeight: 800, marginTop: '20px' }}>
            22 <ArrowRight size={32} color={COLORS.blue} /> age
          </div>
        </div>
        <div style={{ flex: 1, background: COLORS.panel, borderRadius: '16px', border: `1px solid ${COLORS.border}`, padding: '40px', display: 'flex', flexDirection: 'column', alignItems: 'center', gap: '20px' }}>
          <div style={{ fontSize: '4rem', fontFamily: '"JetBrains Mono", monospace', fontWeight: 900, color: COLORS.purple }}>==</div>
          <div style={{ color: COLORS.subtext, fontWeight: 800, letterSpacing: '2px' }}>VALUE ↔ VALUE</div>
          <div style={{ fontSize: '1.5rem', fontWeight: 900 }}>ASK / COMPARE</div>
          <div style={{ display: 'flex', alignItems: 'center', gap: '16px', fontFamily: '"JetBrains Mono", monospace', fontSize: '1.5rem', fontWeight: 800, marginTop: '20px' }}>
            22 <ArrowLeftRight size={32} color={COLORS.purple} /> 22
          </div>
          <ArrowDown size={24} color={COLORS.subtext} />
          <div style={{ color: COLORS.green, fontFamily: '"JetBrains Mono", monospace', fontSize: '1.5rem', fontWeight: 900 }}>True</div>
        </div>
      </div>

      {/* 4 & 5. ASSIGNMENT LAB & CHANGE THE VALUE */}
      <SectionTitle badge="EXPERIMENT 01">The Assignment Lab</SectionTitle>
      <div style={{ display: 'flex', gap: '40px', marginBottom: '80px', flexWrap: 'wrap' }}>
        <div style={{ flex: 1 }}>
          <Terminal title="assignment_lab.py" onRun={() => setAssignRun(true)} ran={assignRun}>
            <div style={{ display: 'flex', alignItems: 'center', gap: '8px' }}>
              <span>age = </span>
              <input 
                value={assignVal} 
                onChange={(e) => {setAssignVal(e.target.value); setAssignRun(false);}} 
                style={{ background: '#222', border: `1px solid ${COLORS.border}`, color: COLORS.text, padding: '4px 8px', borderRadius: '4px', fontFamily: '"JetBrains Mono", monospace', fontSize: '1.1rem', width: '80px' }}
              />
            </div>
            <div style={{ marginTop: '16px' }}><span style={{ color: COLORS.purple }}>print</span>(age)</div>

            {assignRun && (
              <motion.div initial={{ opacity: 0 }} animate={{ opacity: 1 }} style={{ marginTop: '24px', paddingTop: '16px', borderTop: `1px dashed ${COLORS.border}`, color: COLORS.text }}>
                <div style={{ color: COLORS.subtext }}>$ python assignment_lab.py</div>
                <div style={{ marginTop: '8px' }}>{assignVal}</div>
              </motion.div>
            )}
          </Terminal>
          <p style={{ marginTop: '24px', color: COLORS.subtext, lineHeight: 1.6 }}>
            Change the value above and run again. `<span style={{ color: COLORS.blue }}>=</span>` changes what value is associated with the name.
          </p>
        </div>
        <div style={{ flex: 1 }}>
          {assignRun && (
            <motion.div initial={{ opacity: 0, x: 20 }} animate={{ opacity: 1, x: 0 }} style={{ background: COLORS.panel, borderRadius: '16px', padding: '30px', border: `1px solid ${COLORS.border}`, display: 'flex', flexDirection: 'column', alignItems: 'center', gap: '16px', fontFamily: '"JetBrains Mono", monospace' }}>
              <div style={{ fontSize: '1.1rem', fontWeight: 800 }}>age = {assignVal}</div>
              <ArrowDown size={20} color={COLORS.subtext} />
              <div style={{ background: 'rgba(59,130,246,0.1)', color: COLORS.blue, padding: '8px 24px', borderRadius: '8px', fontWeight: 900, letterSpacing: '1px' }}>STORE</div>
              <ArrowDown size={20} color={COLORS.subtext} />
              <div style={{ fontSize: '1.5rem', fontWeight: 900, display: 'flex', alignItems: 'center', gap: '12px' }}>age <ArrowRight size={20} color={COLORS.blue} /> {assignVal}</div>
              <ArrowDown size={20} color={COLORS.subtext} />
              <div style={{ fontSize: '1.1rem', fontWeight: 800 }}><span style={{ color: COLORS.purple }}>print</span>(age)</div>
              <ArrowDown size={20} color={COLORS.subtext} />
              <div style={{ fontSize: '1.5rem', fontWeight: 900 }}>{assignVal}</div>
              
              <div style={{ marginTop: '24px', fontSize: '0.9rem', color: COLORS.subtext, fontFamily: '"Inter", sans-serif', textAlign: 'center', lineHeight: 1.5 }}>
                The assignment happened first. The `print()` simply asked Python to show the stored value.
              </div>
            </motion.div>
          )}
        </div>
      </div>

      {/* 9. BREAK-IT EXPERIMENT */}
      <SectionTitle badge="EXPERIMENT 02">The Break-It Experiment</SectionTitle>
      <div style={{ background: COLORS.panel, borderRadius: '16px', border: `1px solid ${COLORS.border}`, padding: '40px', marginBottom: '80px' }}>
        <p style={{ fontSize: '1.1rem', color: COLORS.text, marginBottom: '32px', textAlign: 'center' }}>
          What happens if we change the assignment but keep the comparison the same?
        </p>
        
        <div style={{ display: 'flex', gap: '40px', flexWrap: 'wrap' }}>
          <div style={{ flex: 1 }}>
            <Terminal title="break_it.py" onRun={() => setBreakItRun(true)} ran={breakItRun}>
              <div style={{ display: 'flex', alignItems: 'center', gap: '8px' }}>
                <span>age = </span>
                <input 
                  value={breakItVal} 
                  onChange={(e) => {setBreakItVal(e.target.value); setBreakItRun(false);}} 
                  style={{ background: '#222', border: `1px solid ${COLORS.border}`, color: COLORS.text, padding: '4px 8px', borderRadius: '4px', fontFamily: '"JetBrains Mono", monospace', fontSize: '1.1rem', width: '80px' }}
                />
              </div>
              <div style={{ marginTop: '16px' }}><span style={{ color: COLORS.purple }}>print</span>(age == <span style={{ color: COLORS.text }}>22</span>)</div>

              {breakItRun && (
                <motion.div initial={{ opacity: 0 }} animate={{ opacity: 1 }} style={{ marginTop: '24px', paddingTop: '16px', borderTop: `1px dashed ${COLORS.border}`, color: COLORS.text }}>
                  <div style={{ color: COLORS.subtext }}>$ python break_it.py</div>
                  <div style={{ marginTop: '8px', color: breakItVal === "22" ? COLORS.green : COLORS.red, fontWeight: 900, fontSize: '1.3rem' }}>
                    {breakItVal === "22" ? "True" : "False"}
                  </div>
                </motion.div>
              )}
            </Terminal>
          </div>
          
          <div style={{ flex: 1 }}>
            {breakItRun && (
              <motion.div initial={{ opacity: 0, x: 20 }} animate={{ opacity: 1, x: 0 }} style={{ display: 'flex', flexDirection: 'column', gap: '20px' }}>
                <div style={{ background: COLORS.bg, padding: '24px', borderRadius: '12px', border: `1px solid ${COLORS.border}`, display: 'flex', alignItems: 'center', justifyContent: 'space-between' }}>
                  <div style={{ fontFamily: '"JetBrains Mono", monospace', fontWeight: 800 }}>LINE 1</div>
                  <div style={{ display: 'flex', alignItems: 'center', gap: '16px', fontFamily: '"JetBrains Mono", monospace', fontSize: '1.1rem', fontWeight: 800 }}>
                    age = {breakItVal} <ArrowRight size={20} color={COLORS.subtext}/> <span style={{ color: COLORS.blue }}>STORE</span>
                  </div>
                </div>
                
                <div style={{ background: COLORS.bg, padding: '24px', borderRadius: '12px', border: `1px solid ${COLORS.border}`, display: 'flex', alignItems: 'center', justifyContent: 'space-between' }}>
                  <div style={{ fontFamily: '"JetBrains Mono", monospace', fontWeight: 800 }}>LINE 2</div>
                  <div style={{ display: 'flex', alignItems: 'center', gap: '16px', fontFamily: '"JetBrains Mono", monospace', fontSize: '1.1rem', fontWeight: 800 }}>
                    age == 22 <ArrowRight size={20} color={COLORS.subtext}/> <span style={{ color: COLORS.purple }}>ASK</span>
                  </div>
                </div>

                <div style={{ background: breakItVal === "22" ? 'rgba(16,185,129,0.1)' : 'rgba(244,63,94,0.1)', padding: '24px', borderRadius: '12px', border: `1px solid ${breakItVal === "22" ? COLORS.green : COLORS.red}`, display: 'flex', alignItems: 'center', justifyContent: 'space-between' }}>
                  <div style={{ fontFamily: '"JetBrains Mono", monospace', fontWeight: 800, color: COLORS.subtext }}>RESULT</div>
                  <div style={{ fontFamily: '"JetBrains Mono", monospace', fontSize: '2rem', fontWeight: 900, color: breakItVal === "22" ? COLORS.green : COLORS.red }}>
                    {breakItVal === "22" ? "True" : "False"}
                  </div>
                </div>
                
                <div style={{ color: COLORS.text, fontSize: '1.1rem', textAlign: 'center', marginTop: '16px' }}>
                  `<span style={{ color: COLORS.blue, fontFamily: '"JetBrains Mono", monospace' }}>=</span>` controls the stored value. <br/>
                  `<span style={{ color: COLORS.purple, fontFamily: '"JetBrains Mono", monospace' }}>==</span>` checks the current value.
                </div>
              </motion.div>
            )}
          </div>
        </div>
      </div>

      {/* 11. WHAT DOES PYTHON SEE? */}
      <SectionTitle badge="INTERNAL VIEW">What Does Python See?</SectionTitle>
      <div style={{ display: 'flex', gap: '24px', marginBottom: '80px', flexWrap: 'wrap' }}>
        <div style={{ flex: 1, background: COLORS.panel, borderRadius: '16px', border: `1px solid ${COLORS.border}`, padding: '30px' }}>
          <div style={{ fontFamily: '"JetBrains Mono", monospace', fontSize: '1.5rem', fontWeight: 900, marginBottom: '30px', textAlign: 'center' }}>age = 22</div>
          <div style={{ background: COLORS.bg, borderRadius: '12px', padding: '20px', display: 'flex', flexDirection: 'column', gap: '16px' }}>
            <div style={{ display: 'flex', justifyContent: 'space-between', borderBottom: `1px solid ${COLORS.border}`, paddingBottom: '12px' }}>
              <span style={{ color: COLORS.subtext, fontWeight: 800 }}>NAME:</span>
              <span style={{ fontFamily: '"JetBrains Mono", monospace', fontWeight: 800 }}>age</span>
            </div>
            <div style={{ display: 'flex', justifyContent: 'space-between' }}>
              <span style={{ color: COLORS.subtext, fontWeight: 800 }}>VALUE:</span>
              <span style={{ fontFamily: '"JetBrains Mono", monospace', fontWeight: 800, color: COLORS.blue }}>22</span>
            </div>
          </div>
        </div>
        
        <div style={{ display: 'flex', alignItems: 'center', color: COLORS.subtext }}>
          <ArrowRight size={32} />
        </div>

        <div style={{ flex: 1.5, background: COLORS.panel, borderRadius: '16px', border: `1px solid ${COLORS.border}`, padding: '30px' }}>
          <div style={{ fontFamily: '"JetBrains Mono", monospace', fontSize: '1.5rem', fontWeight: 900, marginBottom: '30px', textAlign: 'center' }}>age == 22</div>
          <div style={{ background: COLORS.bg, borderRadius: '12px', padding: '20px', display: 'flex', flexDirection: 'column', gap: '16px' }}>
            <div style={{ display: 'flex', justifyContent: 'space-between', borderBottom: `1px solid ${COLORS.border}`, paddingBottom: '12px' }}>
              <span style={{ color: COLORS.subtext, fontWeight: 800 }}>LEFT (RESOLVED):</span>
              <span style={{ fontFamily: '"JetBrains Mono", monospace', fontWeight: 800 }}>22</span>
            </div>
            <div style={{ display: 'flex', justifyContent: 'space-between', borderBottom: `1px solid ${COLORS.border}`, paddingBottom: '12px' }}>
              <span style={{ color: COLORS.subtext, fontWeight: 800 }}>OPERATOR:</span>
              <span style={{ fontFamily: '"JetBrains Mono", monospace', fontWeight: 800, color: COLORS.purple }}>==</span>
            </div>
            <div style={{ display: 'flex', justifyContent: 'space-between', borderBottom: `1px solid ${COLORS.border}`, paddingBottom: '12px' }}>
              <span style={{ color: COLORS.subtext, fontWeight: 800 }}>RIGHT:</span>
              <span style={{ fontFamily: '"JetBrains Mono", monospace', fontWeight: 800 }}>22</span>
            </div>
            <div style={{ display: 'flex', justifyContent: 'space-between', alignItems: 'center', marginTop: '8px' }}>
              <span style={{ fontFamily: '"JetBrains Mono", monospace', fontWeight: 900, fontSize: '1.1rem' }}>22 == 22</span>
              <ArrowRight size={20} color={COLORS.subtext} />
              <span style={{ fontFamily: '"JetBrains Mono", monospace', fontWeight: 900, fontSize: '1.5rem', color: COLORS.green }}>True</span>
            </div>
          </div>
        </div>
      </div>

      {/* 14. INTERACTIVE STORE -> ASK LAB */}
      <SectionTitle badge="SIMULATION">Interactive Store → Ask Lab</SectionTitle>
      <div style={{ background: COLORS.panel, borderRadius: '16px', border: `1px solid ${COLORS.border}`, padding: '40px', marginBottom: '80px' }}>
        <div style={{ display: 'flex', gap: '40px', flexWrap: 'wrap' }}>
          
          <div style={{ flex: 1, display: 'flex', flexDirection: 'column', gap: '24px' }}>
            <div style={{ fontSize: '1.1rem', fontWeight: 900, color: COLORS.subtext }}>STEP 1 — STORE</div>
            <div style={{ display: 'flex', alignItems: 'center', gap: '16px', fontFamily: '"JetBrains Mono", monospace', fontSize: '2rem', fontWeight: 900 }}>
              age <span style={{ color: COLORS.blue }}>=</span>
              <input 
                type="number" 
                value={simStoreVal}
                onChange={(e) => { setSimStoreVal(e.target.value); setSimStored(false); setSimAsked(false); }}
                style={{ background: COLORS.bg, border: `2px solid ${COLORS.blue}`, color: COLORS.text, padding: '8px 16px', borderRadius: '8px', fontSize: '2rem', fontFamily: '"JetBrains Mono", monospace', width: '100px', textAlign: 'center' }}
              />
            </div>
            {!simStored ? (
              <button onClick={() => setSimStored(true)} style={{ background: COLORS.blue, color: '#000', border: 'none', padding: '16px 32px', borderRadius: '8px', fontSize: '1.1rem', fontWeight: 800, cursor: 'pointer', display: 'flex', alignItems: 'center', justifyContent: 'center', gap: '8px' }}>
                <Database size={20} /> STORE VALUE
              </button>
            ) : (
              <div style={{ display: 'flex', alignItems: 'center', gap: '12px', color: COLORS.green, fontSize: '1.1rem', fontWeight: 800 }}>
                <CheckCircle2 size={24} /> Stored in Memory
              </div>
            )}
          </div>

          <div style={{ width: '1px', background: COLORS.border }} />

          <div style={{ flex: 1, display: 'flex', flexDirection: 'column', gap: '24px', opacity: simStored ? 1 : 0.3, transition: 'opacity 0.3s', pointerEvents: simStored ? 'auto' : 'none' }}>
            <div style={{ fontSize: '1.1rem', fontWeight: 900, color: COLORS.subtext }}>STEP 2 — ASK</div>
            <div style={{ display: 'flex', alignItems: 'center', gap: '16px', fontFamily: '"JetBrains Mono", monospace', fontSize: '2rem', fontWeight: 900 }}>
              age <span style={{ color: COLORS.purple }}>==</span>
              <input 
                type="number" 
                value={simAskVal}
                onChange={(e) => { setSimAskVal(e.target.value); setSimAsked(false); }}
                style={{ background: COLORS.bg, border: `2px solid ${COLORS.purple}`, color: COLORS.text, padding: '8px 16px', borderRadius: '8px', fontSize: '2rem', fontFamily: '"JetBrains Mono", monospace', width: '100px', textAlign: 'center' }}
              />
            </div>
            {!simAsked ? (
              <button onClick={() => setSimAsked(true)} style={{ background: COLORS.purple, color: '#000', border: 'none', padding: '16px 32px', borderRadius: '8px', fontSize: '1.1rem', fontWeight: 800, cursor: 'pointer', display: 'flex', alignItems: 'center', justifyContent: 'center', gap: '8px' }}>
                <HelpCircle size={20} /> ASK PYTHON
              </button>
            ) : (
              <motion.div initial={{ opacity: 0, y: 10 }} animate={{ opacity: 1, y: 0 }} style={{ display: 'flex', flexDirection: 'column', gap: '16px' }}>
                <div style={{ fontFamily: '"JetBrains Mono", monospace', fontSize: '1.5rem', fontWeight: 800, color: COLORS.subtext }}>
                  {simStoreVal} == {simAskVal}
                </div>
                <div style={{ fontSize: '3rem', fontFamily: '"JetBrains Mono", monospace', fontWeight: 900, color: simStoreVal === simAskVal ? COLORS.green : COLORS.red }}>
                  {simStoreVal === simAskVal ? 'True' : 'False'}
                </div>
              </motion.div>
            )}
          </div>

        </div>
      </div>

      {/* 16. COMMON BEGINNER MISTAKE */}
      <div style={{ background: 'rgba(244,63,94,0.05)', borderRadius: '16px', border: `1px solid rgba(244,63,94,0.3)`, padding: '40px', marginBottom: '80px' }}>
        <div style={{ display: 'flex', alignItems: 'center', gap: '12px', color: COLORS.red, fontSize: '1.1rem', fontWeight: 900, letterSpacing: '1px', marginBottom: '32px' }}>
          <AlertTriangle size={24} /> COMMON BEGINNER MISTAKE
        </div>
        
        <div style={{ display: 'flex', gap: '40px', flexWrap: 'wrap' }}>
          <div style={{ flex: 1, background: COLORS.bg, borderRadius: '12px', padding: '24px', border: `1px dashed ${COLORS.red}` }}>
            <div style={{ fontSize: '0.9rem', color: COLORS.subtext, fontWeight: 800, letterSpacing: '1px', marginBottom: '16px' }}>INCORRECT MENTAL MODEL</div>
            <div style={{ fontSize: '1.1rem', color: COLORS.red, textDecoration: 'line-through' }}>
              "`=` means equal."
            </div>
          </div>
          <div style={{ flex: 1.5, background: COLORS.panel, borderRadius: '12px', padding: '24px', border: `2px solid ${COLORS.green}` }}>
            <div style={{ fontSize: '0.9rem', color: COLORS.subtext, fontWeight: 800, letterSpacing: '1px', marginBottom: '16px' }}>CORRECT MENTAL MODEL</div>
            <div style={{ display: 'flex', flexDirection: 'column', gap: '16px' }}>
              <div style={{ fontSize: '1.1rem' }}><strong style={{ color: COLORS.blue, fontFamily: '"JetBrains Mono", monospace', fontSize: '1.3rem' }}>=</strong> means store/assign.</div>
              <div style={{ fontSize: '1.1rem' }}><strong style={{ color: COLORS.purple, fontFamily: '"JetBrains Mono", monospace', fontSize: '1.3rem' }}>==</strong> means compare for equality.</div>
            </div>
          </div>
        </div>
      </div>

      {/* 17 & 18. PREDICTION CHALLENGES */}
      <SectionTitle badge="PREDICTION">Can you tell them apart?</SectionTitle>
      <div style={{ display: 'flex', gap: '24px', marginBottom: '80px', flexWrap: 'wrap' }}>
        {/* PREDICTION 1 */}
        <div style={{ flex: 1, background: COLORS.panel, borderRadius: '16px', border: `1px solid ${COLORS.border}`, padding: '30px' }}>
          <div style={{ fontFamily: '"JetBrains Mono", monospace', fontSize: '1.1rem', color: COLORS.subtext, marginBottom: '24px' }}>
            age = 22
          </div>
          <div style={{ fontFamily: '"JetBrains Mono", monospace', fontSize: '2rem', fontWeight: 900, marginBottom: '32px' }}>
            age == 22
          </div>
          
          {!pred1Run ? (
            <div style={{ display: 'flex', gap: '12px' }}>
              <button onClick={() => setPred1(true)} style={{ flex: 1, padding: '16px', background: pred1 === true ? 'rgba(16,185,129,0.2)' : COLORS.bg, border: `2px solid ${pred1 === true ? COLORS.green : COLORS.border}`, color: pred1 === true ? COLORS.green : COLORS.text, borderRadius: '8px', fontSize: '1.1rem', fontWeight: 800, cursor: 'pointer' }}>TRUE</button>
              <button onClick={() => setPred1(false)} style={{ flex: 1, padding: '16px', background: pred1 === false ? 'rgba(244,63,94,0.2)' : COLORS.bg, border: `2px solid ${pred1 === false ? COLORS.red : COLORS.border}`, color: pred1 === false ? COLORS.red : COLORS.text, borderRadius: '8px', fontSize: '1.1rem', fontWeight: 800, cursor: 'pointer' }}>FALSE</button>
            </div>
          ) : (
            <div style={{ display: 'flex', justifyContent: 'space-between', alignItems: 'center', background: COLORS.bg, padding: '20px', borderRadius: '8px', border: `1px solid ${COLORS.border}` }}>
               <div>
                 <div style={{ fontSize: '0.8rem', color: COLORS.subtext, fontWeight: 800 }}>PYTHON</div>
                 <div style={{ fontFamily: '"JetBrains Mono", monospace', fontSize: '1.5rem', fontWeight: 900, color: COLORS.green }}>True</div>
               </div>
               <div>
                 <div style={{ fontSize: '0.8rem', color: COLORS.subtext, fontWeight: 800, textAlign: 'right' }}>YOURS</div>
                 <div style={{ fontFamily: '"JetBrains Mono", monospace', fontSize: '1.5rem', fontWeight: 900, color: pred1 ? COLORS.green : COLORS.red, textAlign: 'right' }}>{pred1 ? 'True' : 'False'}</div>
               </div>
            </div>
          )}

          {!pred1Run && (
            <button onClick={() => setPred1Run(true)} disabled={pred1 === null} style={{ width: '100%', marginTop: '24px', padding: '16px', background: COLORS.text, color: '#000', border: 'none', borderRadius: '8px', fontSize: '1.1rem', fontWeight: 800, cursor: pred1 === null ? 'not-allowed' : 'pointer', opacity: pred1 === null ? 0.5 : 1 }}>
              RUN
            </button>
          )}
        </div>

        {/* PREDICTION 2 */}
        <div style={{ flex: 1, background: COLORS.panel, borderRadius: '16px', border: `1px solid ${COLORS.border}`, padding: '30px' }}>
          <div style={{ fontFamily: '"JetBrains Mono", monospace', fontSize: '1.1rem', color: COLORS.subtext, marginBottom: '24px' }}>
            age = 22
          </div>
          <div style={{ fontFamily: '"JetBrains Mono", monospace', fontSize: '2rem', fontWeight: 900, marginBottom: '32px' }}>
            age == 18
          </div>
          
          {!pred2Run ? (
            <div style={{ display: 'flex', gap: '12px' }}>
              <button onClick={() => setPred2(true)} style={{ flex: 1, padding: '16px', background: pred2 === true ? 'rgba(16,185,129,0.2)' : COLORS.bg, border: `2px solid ${pred2 === true ? COLORS.green : COLORS.border}`, color: pred2 === true ? COLORS.green : COLORS.text, borderRadius: '8px', fontSize: '1.1rem', fontWeight: 800, cursor: 'pointer' }}>TRUE</button>
              <button onClick={() => setPred2(false)} style={{ flex: 1, padding: '16px', background: pred2 === false ? 'rgba(244,63,94,0.2)' : COLORS.bg, border: `2px solid ${pred2 === false ? COLORS.red : COLORS.border}`, color: pred2 === false ? COLORS.red : COLORS.text, borderRadius: '8px', fontSize: '1.1rem', fontWeight: 800, cursor: 'pointer' }}>FALSE</button>
            </div>
          ) : (
            <div style={{ display: 'flex', justifyContent: 'space-between', alignItems: 'center', background: COLORS.bg, padding: '20px', borderRadius: '8px', border: `1px solid ${COLORS.border}` }}>
               <div>
                 <div style={{ fontSize: '0.8rem', color: COLORS.subtext, fontWeight: 800 }}>PYTHON</div>
                 <div style={{ fontFamily: '"JetBrains Mono", monospace', fontSize: '1.5rem', fontWeight: 900, color: COLORS.red }}>False</div>
               </div>
               <div>
                 <div style={{ fontSize: '0.8rem', color: COLORS.subtext, fontWeight: 800, textAlign: 'right' }}>YOURS</div>
                 <div style={{ fontFamily: '"JetBrains Mono", monospace', fontSize: '1.5rem', fontWeight: 900, color: pred2 === false ? COLORS.green : COLORS.red, textAlign: 'right' }}>{pred2 ? 'True' : 'False'}</div>
               </div>
            </div>
          )}

          {!pred2Run && (
            <button onClick={() => setPred2Run(true)} disabled={pred2 === null} style={{ width: '100%', marginTop: '24px', padding: '16px', background: COLORS.text, color: '#000', border: 'none', borderRadius: '8px', fontSize: '1.1rem', fontWeight: 800, cursor: pred2 === null ? 'not-allowed' : 'pointer', opacity: pred2 === null ? 0.5 : 1 }}>
              RUN
            </button>
          )}
        </div>
      </div>

      {/* 19. MIX BOTH SYMBOLS */}
      <SectionTitle badge="ADVANCED">Mixing Both Symbols</SectionTitle>
      <div style={{ background: COLORS.panel, borderRadius: '16px', border: `1px solid ${COLORS.border}`, padding: '40px', marginBottom: '80px' }}>
        <div style={{ display: 'flex', gap: '40px', flexWrap: 'wrap' }}>
          <div style={{ flex: 1, minWidth: '300px' }}>
            <Terminal title="mix_symbols.py">
              <div>age = <span style={{ color: COLORS.blue }}>22</span></div>
              <div style={{ margin: '16px 0' }}>result = age == <span style={{ color: COLORS.blue }}>22</span></div>
              <div><span style={{ color: COLORS.purple }}>print</span>(result)</div>
            </Terminal>
            <div style={{ marginTop: '24px', display: 'flex', justifyContent: 'space-between' }}>
              <button 
                onClick={() => setMixStep(Math.max(0, mixStep - 1))}
                disabled={mixStep === 0}
                style={{ padding: '12px 24px', background: COLORS.bg, border: `1px solid ${COLORS.border}`, color: COLORS.text, borderRadius: '8px', cursor: mixStep === 0 ? 'not-allowed' : 'pointer', opacity: mixStep === 0 ? 0.5 : 1 }}
              >
                Previous
              </button>
              <button 
                onClick={() => setMixStep(Math.min(4, mixStep + 1))}
                disabled={mixStep === 4}
                style={{ padding: '12px 24px', background: COLORS.purple, border: 'none', color: '#fff', borderRadius: '8px', fontWeight: 800, cursor: mixStep === 4 ? 'not-allowed' : 'pointer', opacity: mixStep === 4 ? 0.5 : 1 }}
              >
                Next Step
              </button>
            </div>
          </div>

          <div style={{ flex: 1, minWidth: '300px', display: 'flex', flexDirection: 'column', gap: '16px' }}>
            <AnimatePresence mode="popLayout">
              {mixStep >= 1 && (
                <motion.div initial={{ opacity: 0, x: 20 }} animate={{ opacity: 1, x: 0 }} style={{ background: COLORS.bg, padding: '20px', borderRadius: '12px', border: `1px solid ${COLORS.border}` }}>
                  <div style={{ fontSize: '0.8rem', color: COLORS.subtext, fontWeight: 800, marginBottom: '8px' }}>STEP 1: STORE</div>
                  <div style={{ fontFamily: '"JetBrains Mono", monospace', fontSize: '1.1rem', fontWeight: 800 }}>age <span style={{ color: COLORS.blue }}>=</span> 22</div>
                  <div style={{ color: COLORS.blue, fontWeight: 800, marginTop: '8px' }}>age → 22</div>
                </motion.div>
              )}
              {mixStep >= 2 && (
                <motion.div initial={{ opacity: 0, x: 20 }} animate={{ opacity: 1, x: 0 }} style={{ background: COLORS.bg, padding: '20px', borderRadius: '12px', border: `1px solid ${COLORS.border}` }}>
                  <div style={{ fontSize: '0.8rem', color: COLORS.subtext, fontWeight: 800, marginBottom: '8px' }}>STEP 2: ASK</div>
                  <div style={{ fontFamily: '"JetBrains Mono", monospace', fontSize: '1.1rem', fontWeight: 800 }}>age <span style={{ color: COLORS.purple }}>==</span> 22</div>
                  <div style={{ color: COLORS.purple, fontWeight: 800, marginTop: '8px' }}>22 == 22 <ArrowRight size={16} style={{ display: 'inline', verticalAlign: 'text-bottom' }} /> <span style={{ color: COLORS.green }}>True</span></div>
                </motion.div>
              )}
              {mixStep >= 3 && (
                <motion.div initial={{ opacity: 0, x: 20 }} animate={{ opacity: 1, x: 0 }} style={{ background: COLORS.bg, padding: '20px', borderRadius: '12px', border: `1px solid ${COLORS.border}` }}>
                  <div style={{ fontSize: '0.8rem', color: COLORS.subtext, fontWeight: 800, marginBottom: '8px' }}>STEP 3: STORE BOOLEAN</div>
                  <div style={{ fontFamily: '"JetBrains Mono", monospace', fontSize: '1.1rem', fontWeight: 800 }}>result <span style={{ color: COLORS.blue }}>=</span> True</div>
                  <div style={{ color: COLORS.blue, fontWeight: 800, marginTop: '8px' }}>result → True</div>
                </motion.div>
              )}
              {mixStep >= 4 && (
                <motion.div initial={{ opacity: 0, x: 20 }} animate={{ opacity: 1, x: 0 }} style={{ background: COLORS.bg, padding: '20px', borderRadius: '12px', border: `1px solid ${COLORS.green}` }}>
                  <div style={{ fontSize: '0.8rem', color: COLORS.subtext, fontWeight: 800, marginBottom: '8px' }}>STEP 4: PRINT</div>
                  <div style={{ fontFamily: '"JetBrains Mono", monospace', fontSize: '1.1rem', fontWeight: 800 }}><span style={{ color: COLORS.purple }}>print</span>(result)</div>
                  <div style={{ color: COLORS.green, fontSize: '1.5rem', fontWeight: 900, marginTop: '8px' }}>True</div>
                </motion.div>
              )}
            </AnimatePresence>
          </div>
        </div>
      </div>

      {/* 20. FINAL MENTAL MODEL */}
      <SectionTitle badge="SUMMARY">The Two Flows</SectionTitle>
      <div style={{ background: COLORS.panel, borderRadius: '24px', border: `1px solid ${COLORS.border}`, padding: '60px 40px', marginBottom: '80px', display: 'flex', justifyContent: 'center', gap: '80px', flexWrap: 'wrap' }}>
        
        {/* Assignment Flow */}
        <div style={{ display: 'flex', flexDirection: 'column', alignItems: 'center', gap: '16px', width: '250px' }}>
          <div style={{ width: '120px', height: '60px', border: `2px solid ${COLORS.subtext}`, borderRadius: '8px', display: 'flex', alignItems: 'center', justifyContent: 'center', fontFamily: '"JetBrains Mono", monospace', fontSize: '1.5rem', fontWeight: 900 }}>age</div>
          <ArrowDown size={32} color={COLORS.subtext} />
          <div style={{ fontSize: '3rem', fontFamily: '"JetBrains Mono", monospace', fontWeight: 900, color: COLORS.blue }}>=</div>
          <ArrowDown size={32} color={COLORS.subtext} />
          <div style={{ padding: '12px 24px', background: 'rgba(59,130,246,0.1)', border: `1px solid ${COLORS.blue}`, borderRadius: '8px', color: COLORS.blue, fontWeight: 900, letterSpacing: '1px' }}>STORE</div>
          <ArrowDown size={32} color={COLORS.subtext} />
          <div style={{ fontSize: '2.5rem', fontFamily: '"JetBrains Mono", monospace', fontWeight: 900 }}>22</div>
        </div>

        {/* Comparison Flow */}
        <div style={{ display: 'flex', flexDirection: 'column', alignItems: 'center', gap: '16px', width: '250px' }}>
          <div style={{ fontSize: '2.5rem', fontFamily: '"JetBrains Mono", monospace', fontWeight: 900 }}>age</div>
          <ArrowDown size={32} color={COLORS.subtext} />
          <div style={{ fontSize: '3rem', fontFamily: '"JetBrains Mono", monospace', fontWeight: 900, color: COLORS.purple }}>==</div>
          <ArrowDown size={32} color={COLORS.subtext} />
          <div style={{ padding: '12px 24px', background: 'rgba(168,85,247,0.1)', border: `1px solid ${COLORS.purple}`, borderRadius: '8px', color: COLORS.purple, fontWeight: 900, letterSpacing: '1px' }}>ASK A QUESTION</div>
          <ArrowDown size={32} color={COLORS.subtext} />
          <div style={{ fontSize: '1.5rem', fontFamily: '"JetBrains Mono", monospace', fontWeight: 900 }}>22 == 22</div>
          <ArrowDown size={32} color={COLORS.subtext} />
          <div style={{ fontSize: '2.5rem', fontFamily: '"JetBrains Mono", monospace', fontWeight: 900, color: COLORS.green }}>True</div>
          <ArrowDown size={32} color={COLORS.subtext} />
          <div style={{ padding: '8px 24px', background: 'rgba(255,255,255,0.05)', border: `1px solid ${COLORS.border}`, borderRadius: '8px', color: COLORS.subtext, fontFamily: '"JetBrains Mono", monospace', fontWeight: 800 }}>bool</div>
        </div>

      </div>

      {/* 21. QUICK REFERENCE */}
      <div style={{ display: 'flex', gap: '24px', marginBottom: '80px', flexWrap: 'wrap' }}>
        <div style={{ flex: 1, background: '#000', borderRadius: '16px', border: `1px solid ${COLORS.border}`, padding: '30px' }}>
          <div style={{ fontSize: '3rem', fontFamily: '"JetBrains Mono", monospace', fontWeight: 900, color: COLORS.blue, marginBottom: '16px' }}>=</div>
          <div style={{ fontSize: '1.1rem', fontWeight: 900, letterSpacing: '1px', marginBottom: '12px' }}>ASSIGNMENT</div>
          <div style={{ color: COLORS.subtext, fontStyle: 'italic', marginBottom: '24px' }}>"Store a value."</div>
          <div style={{ fontFamily: '"JetBrains Mono", monospace', fontSize: '1.1rem', padding: '12px', background: COLORS.panel, borderRadius: '8px' }}>age = 22</div>
        </div>
        <div style={{ flex: 1, background: '#000', borderRadius: '16px', border: `1px solid ${COLORS.border}`, padding: '30px' }}>
          <div style={{ fontSize: '3rem', fontFamily: '"JetBrains Mono", monospace', fontWeight: 900, color: COLORS.purple, marginBottom: '16px' }}>==</div>
          <div style={{ fontSize: '1.1rem', fontWeight: 900, letterSpacing: '1px', marginBottom: '12px' }}>EQUALITY COMPARISON</div>
          <div style={{ color: COLORS.subtext, fontStyle: 'italic', marginBottom: '24px' }}>"Ask whether two values are equal."</div>
          <div style={{ fontFamily: '"JetBrains Mono", monospace', fontSize: '1.1rem', padding: '12px', background: COLORS.panel, borderRadius: '8px' }}>age == 22</div>
          <div style={{ marginTop: '16px', fontSize: '0.9rem', color: COLORS.subtext }}>Result: <span style={{ color: COLORS.green, fontWeight: 800 }}>True</span> / <span style={{ color: COLORS.red, fontWeight: 800 }}>False</span></div>
        </div>
      </div>

      {/* 22. FINAL BREAK-IT CHALLENGE */}
      <SectionTitle badge="FINAL CHALLENGE">Classify the Operations</SectionTitle>
      <div style={{ background: COLORS.panel, borderRadius: '16px', border: `1px solid ${COLORS.border}`, padding: '40px', marginBottom: '80px' }}>
        <div style={{ textAlign: 'center', marginBottom: '24px', paddingTop: '10px', fontFamily: '"Inter", sans-serif' }}>
          <div style={{ display: 'inline-block', padding: '12px 32px', background: COLORS.bg, borderRadius: '8px', border: `1px solid ${COLORS.border}`, fontFamily: '"JetBrains Mono", monospace', fontSize: '1.5rem', fontWeight: 800 }}>
            age = 25
          </div>
        </div>

        <div style={{ display: 'flex', flexDirection: 'column', gap: '20px', marginBottom: '24px' }}>
          {[
            { id: 1, code: 'age = 30', state: fClass1, setter: setFClass1, ans: 'STORE', res: 'STORE' },
            { id: 2, code: 'age == 30', state: fClass2, setter: setFClass2, ans: 'ASK', res: 'TRUE' }, // because age is now 30
            { id: 3, code: 'age == 25', state: fClass3, setter: setFClass3, ans: 'ASK', res: 'FALSE' },
          ].map((item) => (
            <div key={item.id} style={{ display: 'flex', justifyContent: 'space-between', alignItems: 'center', padding: '20px 24px', background: COLORS.bg, borderRadius: '12px', border: `1px solid ${COLORS.border}` }}>
              <div style={{ fontFamily: '"JetBrains Mono", monospace', fontSize: '1.5rem', fontWeight: 800 }}>{item.code}</div>
              
              {!fRun ? (
                <div style={{ display: 'flex', gap: '12px' }}>
                  <button 
                    onClick={() => item.setter('STORE')}
                    style={{ padding: '12px 24px', background: item.state === 'STORE' ? 'rgba(59,130,246,0.2)' : COLORS.panel, border: `1px solid ${item.state === 'STORE' ? COLORS.blue : COLORS.border}`, color: item.state === 'STORE' ? COLORS.blue : COLORS.text, borderRadius: '8px', fontWeight: 800, cursor: 'pointer' }}
                  >STORE</button>
                  <button 
                    onClick={() => item.setter('ASK')}
                    style={{ padding: '12px 24px', background: item.state === 'ASK' ? 'rgba(168,85,247,0.2)' : COLORS.panel, border: `1px solid ${item.state === 'ASK' ? COLORS.purple : COLORS.border}`, color: item.state === 'ASK' ? COLORS.purple : COLORS.text, borderRadius: '8px', fontWeight: 800, cursor: 'pointer' }}
                  >ASK</button>
                </div>
              ) : (
                <div style={{ display: 'flex', alignItems: 'center', gap: '24px' }}>
                  <div style={{ fontSize: '0.9rem', color: item.state === item.ans ? COLORS.green : COLORS.red, fontWeight: 800 }}>
                    {item.state === item.ans ? '✓ CORRECT' : '❌ INCORRECT'}
                  </div>
                  <div style={{ display: 'flex', alignItems: 'center', gap: '8px', fontFamily: '"JetBrains Mono", monospace', fontSize: '1.1rem', fontWeight: 900 }}>
                    <ArrowRight size={20} color={COLORS.subtext} />
                    <span style={{ color: item.res === 'STORE' ? COLORS.blue : (item.res === 'TRUE' ? COLORS.green : COLORS.red) }}>{item.res}</span>
                  </div>
                </div>
              )}
            </div>
          ))}
        </div>

        {!fRun && (
          <div style={{ display: 'flex', justifyContent: 'center' }}>
            <button 
              onClick={() => setFRun(true)}
              disabled={!fClass1 || !fClass2 || !fClass3}
              style={{ padding: '16px 40px', background: COLORS.green, border: 'none', color: '#000', borderRadius: '8px', fontSize: '1.1rem', fontWeight: 900, cursor: (!fClass1 || !fClass2 || !fClass3) ? 'not-allowed' : 'pointer', opacity: (!fClass1 || !fClass2 || !fClass3) ? 0.5 : 1 }}
            >
              RUN PYTHON
            </button>
          </div>
        )}
      </div>

      {/* 23. REFLECTION */}
      <div style={{ background: COLORS.bg, borderRadius: '16px', border: `1px solid ${COLORS.border}`, padding: '40px', textAlign: 'center' }}>
        <h3 style={{ fontSize: '1.5rem', fontWeight: 800, marginBottom: '24px' }}>REFLECTION</h3>
        <p style={{ fontSize: '1.1rem', color: COLORS.text, marginBottom: '32px' }}>
          What is the difference between <code style={{ color: COLORS.blue }}>=</code> and <code style={{ color: COLORS.purple }}>==</code> in your own mental model?
        </p>
        {/* [AI_INPUT_BOX_TRIGGER] Remove this line and the line below if you do not want an input box here */}
        <div style={{ color: COLORS.subtext, fontStyle: 'italic' }}>Explain it in your own words.</div>
      </div>

    </div>
  );
};

export default BreakItEqualsLab;
