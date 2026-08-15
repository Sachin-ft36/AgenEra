import React, { useState, useEffect, useRef } from 'react';
import { motion, AnimatePresence } from 'framer-motion';
import { Play, Terminal as TerminalIcon, CheckCircle2, ChevronRight, XCircle, ArrowRight, ArrowDown, HelpCircle, Box, AlertTriangle, Lightbulb, Lock, Eye } from 'lucide-react';

const COLORS = {
  value: '#3b82f6', // blue-500
  group: '#f59e0b', // amber-500
  remainder: '#f43f5e', // rose-500
  result: '#10b981', // emerald-500
  bg: '#09090b', // zinc-950
  panel: '#18181b', // zinc-900
  text: '#f8fafc', // slate-50
  subtext: '#94a3b8', // slate-400
  border: '#27272a', // zinc-800
};

// ========================================================
// REUSABLE UI COMPONENTS
// ========================================================
const SectionTitle = ({ children }: { children: React.ReactNode }) => (
  <h2 style={{ fontSize: '1.5rem', fontWeight: 800, margin: '60px 0 20px 0', color: COLORS.text, letterSpacing: '-0.5px' }}>
    {children}
  </h2>
);

const TokenItem = ({ color = COLORS.subtext, opacity = 1 }) => (
  <div style={{ width: '24px', height: '24px', borderRadius: '50%', background: color, opacity, boxShadow: `0 0 10px ${color}40` }} />
);

// ========================================================
// 1. HERO SECTION & 2-5. REAL VISUAL DIVISION LAB
// ========================================================
const MainLabSection = () => {
  const [activeTab, setActiveTab] = useState('/');
  const [runStep, setRunStep] = useState(0);
  const [watchMode, setWatchMode] = useState(false);
  const [terminalOutput, setTerminalOutput] = useState<string[]>([]);
  const [prediction, setPrediction] = useState<string | null>(null);
  const items = 17;
  const groupSize = 5;

  const handleRun = async () => {
    if (runStep > 0 && runStep < 5) return;
    setRunStep(1);
    setTerminalOutput([`>>> ${items} ${activeTab} ${groupSize}`]);
    
    const delay = watchMode ? 1200 : 500;
    
    await new Promise(r => setTimeout(r, delay));
    setTerminalOutput(prev => [...prev, 'Python evaluating...', `${items} ÷ ${groupSize}`]);
    setRunStep(2);

    await new Promise(r => setTimeout(r, delay));
    
    if (activeTab === '/') {
      setTerminalOutput(prev => [...prev, `Result: ${items / groupSize}`]);
      setRunStep(5);
    } else {
      const cGroups = Math.floor(items / groupSize);
      const rem = items % groupSize;
      
      setTerminalOutput(prev => [...prev, `Complete groups: ${cGroups}`]);
      setRunStep(3);

      await new Promise(r => setTimeout(r, delay));
      setTerminalOutput(prev => [...prev, `Remaining: ${rem}`]);
      setRunStep(4);

      await new Promise(r => setTimeout(r, delay));
      if (activeTab === '//') {
        setTerminalOutput(prev => [...prev, `Output: ${cGroups}`]);
      } else {
        setTerminalOutput(prev => [...prev, `Output: ${rem}`]);
      }
      setRunStep(5);
    }
  };

  const reset = (tab: string) => {
    setActiveTab(tab);
    setRunStep(0);
    setTerminalOutput([]);
    setPrediction(null);
  };

  const cGroups = Math.floor(items / groupSize);
  const rem = items % groupSize;

  return (
    <div style={{ marginBottom: '80px', zoom: 0.85 }}>
      
      {/* MASSIVE HERO TITLE */}
      <div style={{ textAlign: 'center', marginBottom: '24px', paddingTop: '10px', fontFamily: '"Inter", sans-serif' }}>
        <div className="text-[#94a3b8] text-sm font-extrabold tracking-widest mb-4 uppercase">
          SECTION 03
        </div>
        <h1 style={{ fontSize: '2.25rem', fontWeight: 900, letterSpacing: '-1.5px', marginTop: 0, marginBottom: '16px', color: '#f8fafc', lineHeight: 1.2, fontFamily: '"Inter", sans-serif' }}>
          <span style={{ color: COLORS.result }}>/</span> <span style={{ color: COLORS.subtext, fontSize: '2rem', verticalAlign: 'middle' }}>vs</span> <span style={{ color: COLORS.group }}>//</span> <span style={{ color: COLORS.subtext, fontSize: '2rem', verticalAlign: 'middle' }}>vs</span> <span style={{ color: COLORS.remainder }}>%</span>
        </h1>
        <p style={{ fontSize: '1.1rem', color: COLORS.subtext, maxWidth: '600px', margin: '0 auto', lineHeight: 1.6 }}>
          Three operators. One division problem. Three different questions.
        </p>
      </div>

      <div style={{ display: 'flex', flexDirection: 'column', alignItems: 'center', marginBottom: '24px' }}>
        
        {/* NEW HERO INTERACTIVE CARD */}
        <div style={{ display: 'flex', justifyContent: 'center', alignItems: 'center', padding: '30px 40px', background: COLORS.panel, borderRadius: '24px', border: `1px solid ${COLORS.border}`, gap: '40px', flexWrap: 'nowrap', width: 'auto', maxWidth: '100%' }}>
          
          <div style={{ fontSize: '3rem', fontWeight: 800, fontFamily: '"JetBrains Mono", monospace', color: COLORS.text, whiteSpace: 'nowrap' }}>
            17 <span style={{ color: COLORS.subtext }}>÷</span> 5
          </div>

          <div style={{ display: 'flex', flexDirection: 'column' }}>
            <div style={{ background: '#13141b', padding: '20px 30px', borderRadius: '16px', fontFamily: '"JetBrains Mono", monospace', border: '1px solid rgba(255,255,255,0.03)' }}>
              
              {/* Quotient */}
              <div style={{ display: 'flex', gap: '16px', fontSize: '1.1rem' }}>
                <div style={{ width: '20px' }}> </div>
                <div style={{ width: '50px', textAlign: 'center', borderBottom: `2px solid ${COLORS.text}`, paddingBottom: '6px' }}>
                  <div style={{ color: activeTab === '//' ? COLORS.group : COLORS.subtext, fontWeight: activeTab === '//' ? 800 : 400, transition: 'all 0.3s' }}>
                    3
                  </div>
                </div>
                <div style={{ opacity: activeTab === '//' ? 1 : 0.2, transition: 'all 0.3s' }}>
                  <div style={{ color: COLORS.group, fontWeight: 800, fontSize: '0.9rem', display: 'flex', alignItems: 'center', gap: '8px', whiteSpace: 'nowrap' }}>← // Floor Division</div>
                  <div style={{ color: COLORS.group, fontSize: '0.75rem', opacity: 0.8, marginTop: '4px', whiteSpace: 'nowrap' }}>Number of complete groups</div>
                </div>
              </div>

              {/* Divisor and Dividend */}
              <div style={{ display: 'flex', gap: '16px', fontSize: '1.1rem', marginTop: '10px' }}>
                <div style={{ width: '20px', textAlign: 'right', color: COLORS.subtext, opacity: 0.7 }}>5</div>
                <div style={{ width: '50px', textAlign: 'center', borderLeft: `2px solid ${COLORS.text}`, paddingBottom: '6px', color: COLORS.text, letterSpacing: '6px' }}>
                  17
                </div>
                <div style={{ flex: 1 }}></div>
              </div>
              
              {/* Subtraction */}
              <div style={{ display: 'flex', gap: '16px', fontSize: '1.1rem' }}>
                <div style={{ width: '20px' }}></div>
                <div style={{ width: '50px', textAlign: 'center', paddingBottom: '10px', color: COLORS.subtext, opacity: 0.6, letterSpacing: '6px' }}>
                  -15
                </div>
                <div style={{ flex: 1 }}></div>
              </div>
              
              {/* Remainder */}
              <div style={{ display: 'flex', gap: '16px', fontSize: '1.1rem' }}>
                <div style={{ width: '20px' }}></div>
                <div style={{ width: '50px', textAlign: 'center', borderTop: `1px solid rgba(255,255,255,0.2)`, paddingTop: '10px' }}>
                  <div style={{ color: activeTab === '%' ? COLORS.remainder : COLORS.subtext, fontWeight: activeTab === '%' ? 800 : 400, transition: 'all 0.3s' }}>
                    2
                  </div>
                </div>
                <div style={{ opacity: activeTab === '%' ? 1 : 0.2, transition: 'all 0.3s', paddingTop: '10px' }}>
                  <div style={{ color: COLORS.remainder, fontWeight: 800, fontSize: '0.9rem', display: 'flex', alignItems: 'center', gap: '8px', whiteSpace: 'nowrap' }}>← % Remainder</div>
                  <div style={{ color: COLORS.remainder, fontSize: '0.75rem', opacity: 0.8, marginTop: '4px', whiteSpace: 'nowrap' }}>Leftovers</div>
                </div>
              </div>

            </div>

            <div style={{ textAlign: 'right', marginTop: '16px', opacity: activeTab === '/' ? 1 : 0.3, transition: 'all 0.3s' }}>
              <span style={{ color: COLORS.result, fontWeight: 700, fontSize: '0.9rem' }}>(/ Ordinary Division would be exactly 3.4)</span>
            </div>
          </div>
        </div>

        {/* CONTROLS */}
        <div style={{ display: 'flex', justifyContent: 'center', gap: '16px', marginTop: '40px' }}>
          {[
            { id: '/', label: '/ Division', color: COLORS.result },
            { id: '//', label: '// Floor Division', color: COLORS.group },
            { id: '%', label: '% Remainder', color: COLORS.remainder }
          ].map(tab => (
            <button
              key={tab.id}
              onClick={() => reset(tab.id)}
              style={{
                background: activeTab === tab.id ? `${tab.color}15` : COLORS.panel,
                border: `1px solid ${activeTab === tab.id ? tab.color : COLORS.border}`,
                color: activeTab === tab.id ? tab.color : COLORS.subtext,
                padding: '16px 32px', borderRadius: '12px', fontSize: '1.1rem', fontWeight: 700, cursor: 'pointer', transition: 'all 0.2s'
              }}
            >
              {tab.label}
            </button>
          ))}
        </div>

        {/* DYNAMIC QUESTION TEXT */}
        <div style={{ marginTop: '24px', textAlign: 'center' }}>
          {activeTab === '/' && (
            <motion.div initial={{ opacity: 0, y: 5 }} animate={{ opacity: 1, y: 0 }}>
              <div style={{ fontSize: '1.4rem', fontWeight: 700, color: COLORS.result, letterSpacing: '0.5px', marginBottom: '8px' }}>
                “How much is each group worth exactly?”
              </div>
              <div style={{ fontSize: '0.95rem', color: COLORS.subtext, maxWidth: '500px', margin: '0 auto', lineHeight: 1.5 }}>
                Ordinary division (<span style={{ color: COLORS.result, fontWeight: 700 }}>/</span>) always returns a precise floating-point decimal, even if the numbers divide perfectly.
              </div>
            </motion.div>
          )}
          
          {activeTab === '//' && (
            <motion.div initial={{ opacity: 0, y: 5 }} animate={{ opacity: 1, y: 0 }}>
              <div style={{ fontSize: '1.4rem', fontWeight: 700, color: COLORS.group, letterSpacing: '0.5px', marginBottom: '8px' }}>
                “How many complete groups fit?”
              </div>
              <div style={{ fontSize: '0.95rem', color: COLORS.subtext, maxWidth: '500px', margin: '0 auto', lineHeight: 1.5 }}>
                Floor division (<span style={{ color: COLORS.group, fontWeight: 700 }}>//</span>) chops off any fractional remainder and only keeps the whole integer quotient.
              </div>
            </motion.div>
          )}
          
          {activeTab === '%' && (
            <motion.div initial={{ opacity: 0, y: 5 }} animate={{ opacity: 1, y: 0 }}>
              <div style={{ fontSize: '1.4rem', fontWeight: 700, color: COLORS.remainder, letterSpacing: '0.5px', marginBottom: '8px' }}>
                “What is left after making complete groups?”
              </div>
              <div style={{ fontSize: '0.95rem', color: COLORS.subtext, maxWidth: '500px', margin: '0 auto', lineHeight: 1.5 }}>
                The modulo operator (<span style={{ color: COLORS.remainder, fontWeight: 700 }}>%</span>) ignores the quotient entirely and only returns the leftover remainder.
              </div>
            </motion.div>
          )}
        </div>
      </div>

      <div style={{ display: 'grid', gridTemplateColumns: '1fr 380px', gap: '30px' }}>
        
        {/* VISUALIZATION PANEL */}
        <div style={{ background: COLORS.panel, borderRadius: '16px', border: `1px solid ${COLORS.border}`, padding: '30px', display: 'flex', flexDirection: 'column' }}>
          <div style={{ display: 'flex', justifyContent: 'space-between', marginBottom: '30px' }}>
            <div style={{ fontWeight: 700, color: COLORS.text }}>PYTHON DIVISION LAB</div>
            <div style={{ display: 'flex', gap: '20px' }}>
              <div><span style={{ color: COLORS.subtext }}>ITEMS:</span> <span style={{ color: COLORS.value, fontWeight: 700 }}>{items}</span></div>
              <div><span style={{ color: COLORS.subtext }}>GROUP SIZE:</span> <span style={{ color: COLORS.group, fontWeight: 700 }}>{groupSize}</span></div>
            </div>
          </div>

          <div style={{ flex: 1, display: 'flex', flexDirection: 'column', justifyContent: 'center', minHeight: '300px' }}>
            {activeTab === '/' && (
              <motion.div initial={{ opacity: 0 }} animate={{ opacity: 1 }} style={{ textAlign: 'center' }}>
                <div style={{ display: 'flex', flexWrap: 'wrap', justifyContent: 'center', gap: '8px', marginBottom: '24px', maxWidth: '300px', margin: '0 auto 40px auto' }}>
                  {Array.from({ length: items }).map((_, i) => <TokenItem key={i} color={COLORS.result} />)}
                </div>
                
                {runStep >= 2 && (
                  <motion.div initial={{ opacity: 0, y: 10 }} animate={{ opacity: 1, y: 0 }}>
                    <div style={{ fontSize: '1.1rem', fontFamily: '"JetBrains Mono", monospace', display: 'flex', justifyContent: 'center', alignItems: 'center', gap: '16px' }}>
                      <div style={{ display: 'flex', flexDirection: 'column', alignItems: 'center' }}>
                        <div style={{ borderBottom: `2px solid ${COLORS.subtext}`, padding: '0 8px' }}>{items}</div>
                        <div>{groupSize}</div>
                      </div>
                      <div>=</div>
                      <div style={{ color: COLORS.result }}>{cGroups} + {rem/groupSize}</div>
                    </div>
                  </motion.div>
                )}

                {runStep >= 5 && (
                  <motion.div initial={{ opacity: 0, scale: 0.9 }} animate={{ opacity: 1, scale: 1 }} style={{ marginTop: '30px' }}>
                    <div style={{ fontSize: '3rem', fontWeight: 800, color: COLORS.result, fontFamily: '"JetBrains Mono", monospace' }}>{items/groupSize}</div>
                    <div style={{ color: COLORS.subtext, marginTop: '8px' }}>Exact division result</div>
                  </motion.div>
                )}
              </motion.div>
            )}

            {(activeTab === '//' || activeTab === '%') && (
              <motion.div initial={{ opacity: 0 }} animate={{ opacity: 1 }}>
                <div style={{ display: 'flex', gap: '20px', flexWrap: 'wrap' }}>
                  
                  {/* Complete Groups */}
                  <div style={{ flex: 1 }}>
                    <div style={{ color: activeTab === '//' && runStep >= 3 ? COLORS.group : COLORS.subtext, fontSize: '0.8rem', fontWeight: 700, letterSpacing: '1px', marginBottom: '16px', transition: 'color 0.3s' }}>
                      COMPLETE GROUPS = {runStep >= 3 ? cGroups : '?'}
                    </div>
                    <div style={{ display: 'flex', flexDirection: 'column', gap: '12px' }}>
                      {Array.from({ length: cGroups }).map((_, r) => (
                        <motion.div 
                          key={r}
                          initial={{ opacity: 0.3, scale: 0.95 }}
                          animate={{ opacity: runStep >= 3 ? 1 : 0.3, scale: runStep >= 3 ? 1 : 0.95 }}
                          style={{ 
                            display: 'flex', gap: '8px', padding: '12px', background: activeTab === '//' && runStep >= 3 ? `${COLORS.group}15` : COLORS.bg, 
                            border: `1px solid ${activeTab === '//' && runStep >= 3 ? COLORS.group : COLORS.border}`, borderRadius: '8px' 
                          }}
                        >
                          {Array.from({ length: groupSize }).map((_, c) => <TokenItem key={c} color={COLORS.group} />)}
                        </motion.div>
                      ))}
                    </div>
                  </div>

                  {/* Leftovers */}
                  <div style={{ width: '150px' }}>
                    <div style={{ color: activeTab === '%' && runStep >= 4 ? COLORS.remainder : COLORS.subtext, fontSize: '0.8rem', fontWeight: 700, letterSpacing: '1px', marginBottom: '16px', transition: 'color 0.3s' }}>
                      {activeTab === '%' ? 'REMAINDER' : 'LEFTOVER'} = {runStep >= 4 ? rem : '?'}
                    </div>
                    <motion.div 
                      initial={{ opacity: 0.3 }}
                      animate={{ opacity: runStep >= 4 ? 1 : 0.3 }}
                      style={{ 
                        display: 'flex', gap: '8px', padding: '12px', flexWrap: 'wrap',
                        background: activeTab === '%' && runStep >= 4 ? `${COLORS.remainder}15` : 'transparent',
                        border: `1px solid ${activeTab === '%' && runStep >= 4 ? COLORS.remainder : 'transparent'}`, borderRadius: '8px'
                      }}
                    >
                      {Array.from({ length: rem }).map((_, c) => <TokenItem key={c} color={activeTab === '%' && runStep >= 4 ? COLORS.remainder : COLORS.subtext} />)}
                    </motion.div>
                  </div>

                </div>

                {runStep >= 4 && (
                  <motion.div initial={{ opacity: 0, y: 10 }} animate={{ opacity: 1, y: 0 }} style={{ marginTop: '30px', background: 'rgba(255,255,255,0.03)', padding: '20px 24px', borderRadius: '12px', borderLeft: `4px solid ${activeTab === '//' ? COLORS.group : COLORS.remainder}` }}>
                    <div style={{ color: COLORS.text, fontSize: '1.05rem', lineHeight: 1.6 }}>
                      We take <span style={{ color: COLORS.value, fontWeight: 700 }}>{items}</span> items and pack them into groups of <span style={{ color: COLORS.group, fontWeight: 700 }}>{groupSize}</span>. <br/>
                      This gives us <span style={{ color: activeTab === '//' ? COLORS.group : COLORS.text, fontWeight: 700 }}>{cGroups}</span> complete groups, with <span style={{ color: activeTab === '%' ? COLORS.remainder : COLORS.text, fontWeight: 700 }}>{rem}</span> items left over.
                      <div style={{ marginTop: '12px', paddingTop: '12px', borderTop: '1px solid rgba(255,255,255,0.1)', color: activeTab === '//' ? COLORS.group : COLORS.remainder, fontWeight: 600 }}>
                        {activeTab === '//' ? `Because we are using Floor Division (//), we only care about the ${cGroups} complete groups. We throw away the leftovers.` : `Because we are using Modulo (%), we only care about the ${rem} leftovers. We ignore the complete groups.`}
                      </div>
                    </div>
                  </motion.div>
                )}

                {runStep >= 5 && (
                  <motion.div initial={{ opacity: 0, y: 20 }} animate={{ opacity: 1, y: 0 }} style={{ marginTop: '30px', textAlign: 'center' }}>
                    <div style={{ fontSize: '3rem', fontWeight: 800, fontFamily: '"JetBrains Mono", monospace' }}>
                      <span style={{ color: COLORS.value }}>{items}</span> <span style={{ color: COLORS.subtext }}>{activeTab}</span> <span style={{ color: COLORS.group }}>{groupSize}</span> <span style={{ color: COLORS.subtext }}>=</span> <span style={{ color: activeTab === '//' ? COLORS.group : COLORS.remainder }}>{activeTab === '//' ? cGroups : rem}</span>
                    </div>
                  </motion.div>
                )}
              </motion.div>
            )}
          </div>
        </div>

        {/* RIGHT COLUMN: PREDICTION + TERMINAL */}
        <div style={{ display: 'flex', flexDirection: 'column', gap: '20px' }}>
          
          {/* PREDICTION PANEL */}
          <div style={{ background: COLORS.panel, borderRadius: '16px', border: `1px solid ${COLORS.border}`, padding: '24px' }}>
            <div style={{ display: 'flex', alignItems: 'center', gap: '8px', color: COLORS.group, fontWeight: 800, fontSize: '0.9rem', marginBottom: '16px', textTransform: 'uppercase' }}>
              <Eye size={16} /> PREDICT BEFORE YOU RUN
            </div>
            
            <div style={{ color: COLORS.text, marginBottom: '12px' }}>What will Python return?</div>
            <div style={{ fontSize: '2rem', fontFamily: '"JetBrains Mono", monospace', color: COLORS.group, marginBottom: '20px', fontWeight: 800 }}>
              17 {activeTab} 5
            </div>
            
            <div style={{ display: 'grid', gridTemplateColumns: '1fr 1fr', gap: '12px' }}>
              {(activeTab === '/' ? ['3.4', '3', '2', '4'] : activeTab === '//' ? ['4', '2', '3.4', '3'] : ['3', '3.4', '2', '5']).map(opt => (
                <button
                  key={opt}
                  onClick={() => {
                    if (runStep === 0) setPrediction(opt);
                  }}
                  style={{ 
                    background: prediction === opt ? `${COLORS.group}20` : 'transparent', 
                    border: `1px solid ${prediction === opt ? COLORS.group : 'rgba(255,255,255,0.1)'}`, 
                    color: prediction === opt ? COLORS.group : COLORS.text, 
                    padding: '12px', borderRadius: '12px', fontSize: '1.1rem', fontFamily: '"JetBrains Mono", monospace', 
                    cursor: runStep > 0 ? 'default' : 'pointer',
                    transition: 'all 0.2s'
                  }}
                >
                  {opt}
                </button>
              ))}
            </div>
          </div>

          {/* TERMINAL PANEL */}
          <div style={{ background: '#000', borderRadius: '16px', border: `1px solid ${COLORS.border}`, display: 'flex', flexDirection: 'column', flex: 1, minHeight: '250px' }}>
            <div style={{ padding: '16px 24px', borderBottom: `1px solid ${COLORS.border}`, display: 'flex', justifyContent: 'space-between', alignItems: 'center' }}>
              <div style={{ display: 'flex', alignItems: 'center', gap: '8px', color: COLORS.subtext, fontSize: '0.8rem', fontFamily: '"JetBrains Mono", monospace' }}>
                <TerminalIcon size={16} /> PYTHON TERMINAL
              </div>
            </div>
            <div style={{ padding: '24px', flex: 1, fontFamily: '"JetBrains Mono", monospace', fontSize: '1rem', color: COLORS.result, display: 'flex', flexDirection: 'column', gap: '12px' }}>
              {terminalOutput.map((line, i) => (
                <motion.div key={i} initial={{ opacity: 0, x: -10 }} animate={{ opacity: 1, x: 0 }}>
                  {line}
                </motion.div>
              ))}
              {runStep > 0 && runStep < 5 && (
                <motion.div animate={{ opacity: [0, 1, 0] }} transition={{ repeat: Infinity, duration: 0.8 }} style={{ width: 8, height: 16, background: COLORS.result }} />
              )}
            </div>
            <div style={{ padding: '16px 24px', borderTop: `1px solid ${COLORS.border}` }}>
              <button
                onClick={handleRun}
                disabled={!prediction || (runStep > 0 && runStep < 5)}
                style={{
                  width: '100%', padding: '14px', background: (!prediction || (runStep > 0 && runStep < 5)) ? COLORS.border : COLORS.result, color: '#000', border: 'none', borderRadius: '8px',
                  fontSize: '1rem', fontWeight: 800, cursor: (!prediction || (runStep > 0 && runStep < 5)) ? 'not-allowed' : 'pointer', display: 'flex', justifyContent: 'center', alignItems: 'center', gap: '8px', transition: 'background 0.2s'
                }}
              >
                <Play size={18} fill="currentColor" /> {(runStep > 0 && runStep < 5) ? 'RUNNING...' : 'RUN PYTHON'}
              </button>
            </div>
          </div>
        </div>
      </div>
    </div>
  );
};

// ========================================================
// 6. ONE PROBLEM - THREE QUESTIONS (Comparison Columns)
// ========================================================
const ComparisonColumns = () => {
  const [activeCol, setActiveCol] = useState<string | null>(null);

  const cols = [
    { id: '/', label: 'exact division', res: '3.4', color: COLORS.result, detail: 'Includes fractions & decimals' },
    { id: '//', label: 'floor division', res: '3', color: COLORS.group, detail: 'Only counts complete groups' },
    { id: '%', label: 'modulo', res: '2', color: COLORS.remainder, detail: 'Returns only the leftovers' }
  ];

  return (
    <div style={{ marginBottom: '80px' }}>
      <SectionTitle>SAME NUMBERS. DIFFERENT QUESTIONS.</SectionTitle>
      <div style={{ display: 'grid', gridTemplateColumns: 'repeat(3, 1fr)', gap: '20px' }}>
        {cols.map(c => (
          <div 
            key={c.id} 
            onMouseEnter={() => setActiveCol(c.id)}
            onMouseLeave={() => setActiveCol(null)}
            style={{ 
              background: activeCol === c.id ? `${c.color}15` : COLORS.panel, 
              border: `1px solid ${activeCol === c.id ? c.color : COLORS.border}`, 
              borderRadius: '16px', padding: '30px', textAlign: 'center',
              transition: 'all 0.3s', cursor: 'pointer',
              boxShadow: activeCol === c.id ? `0 10px 30px -10px ${c.color}40` : 'none',
              transform: activeCol === c.id ? 'translateY(-4px)' : 'translateY(0)'
            }}
          >
            <div style={{ fontSize: '2rem', color: c.color, fontWeight: 800, fontFamily: '"JetBrains Mono", monospace', marginBottom: '20px' }}>{c.id}</div>
            <div style={{ fontSize: '1.1rem', color: COLORS.text, fontFamily: '"JetBrains Mono", monospace', marginBottom: '20px' }}>17 {c.id} 5</div>
            <div style={{ fontSize: '3.5rem', color: c.color, fontWeight: 800, fontFamily: '"JetBrains Mono", monospace', marginBottom: '16px' }}>{c.res}</div>
            <div style={{ color: COLORS.text, textTransform: 'uppercase', letterSpacing: '1px', fontSize: '0.9rem', fontWeight: 800, marginBottom: '8px' }}>{c.label}</div>
            <div style={{ color: activeCol === c.id ? COLORS.text : COLORS.subtext, fontSize: '0.85rem', opacity: activeCol === c.id ? 1 : 0.6, transition: 'all 0.3s' }}>
              {c.detail}
            </div>
          </div>
        ))}
      </div>
    </div>
  );
};

// ========================================================
// 8, 9, 11. THE DIVISION EQUATION & PHYSICAL GROUPING
// ========================================================
const DivisionEquation = () => {
  return (
    <div style={{ marginBottom: '80px', background: COLORS.panel, borderRadius: '16px', border: `1px solid ${COLORS.border}`, padding: '40px', display: 'flex', flexDirection: 'column', alignItems: 'center' }}>
      <h3 style={{ color: COLORS.subtext, fontSize: '0.9rem', textTransform: 'uppercase', letterSpacing: '1px', marginBottom: '24px' }}>The Core Relationship</h3>
      
      <div style={{ fontSize: '2.5rem', fontWeight: 800, fontFamily: '"JetBrains Mono", monospace', display: 'flex', alignItems: 'center', gap: '16px', flexWrap: 'wrap', justifyContent: 'center' }}>
        <span style={{ color: COLORS.value }}>17</span>
        <span style={{ color: COLORS.subtext }}>=</span>
        <span style={{ color: COLORS.subtext }}>(</span>
        <span style={{ color: COLORS.text }}>5</span>
        <span style={{ color: COLORS.subtext }}>×</span>
        <span style={{ color: COLORS.group }}>3</span>
        <span style={{ color: COLORS.subtext }}>)</span>
        <span style={{ color: COLORS.subtext }}>+</span>
        <span style={{ color: COLORS.remainder }}>2</span>
      </div>

      <div style={{ display: 'grid', gridTemplateColumns: '1fr 1fr', gap: '60px', marginTop: '40px', width: '100%', maxWidth: '600px' }}>
        <div style={{ textAlign: 'center' }}>
          <ArrowDown size={32} color={COLORS.group} style={{ margin: '0 auto 16px auto' }} />
          <div style={{ color: COLORS.group, fontSize: '1.5rem', fontWeight: 800, fontFamily: '"JetBrains Mono", monospace', marginBottom: '8px' }}>quotient</div>
          <div style={{ color: COLORS.text, fontFamily: '"JetBrains Mono", monospace', fontSize: '1.1rem' }}>17 // 5 → 3</div>
        </div>
        <div style={{ textAlign: 'center' }}>
          <ArrowDown size={32} color={COLORS.remainder} style={{ margin: '0 auto 16px auto' }} />
          <div style={{ color: COLORS.remainder, fontSize: '1.5rem', fontWeight: 800, fontFamily: '"JetBrains Mono", monospace', marginBottom: '8px' }}>remainder</div>
          <div style={{ color: COLORS.text, fontFamily: '"JetBrains Mono", monospace', fontSize: '1.1rem' }}>17 % 5 → 2</div>
        </div>
      </div>
    </div>
  );
};

// ========================================================
// 10. FLOOR DIVISION WARNING
// ========================================================
const FloorWarning = () => (
  <div style={{ marginBottom: '80px', padding: '24px', background: 'rgba(59, 130, 246, 0.05)', borderLeft: `4px solid ${COLORS.value}`, borderRadius: '0 12px 12px 0' }}>
    <div style={{ display: 'flex', alignItems: 'center', gap: '12px', color: COLORS.value, fontWeight: 700, marginBottom: '16px', fontSize: '1.1rem' }}>
      <AlertTriangle size={20} /> ENGINEERING NOTE
    </div>
    <p style={{ color: COLORS.text, fontSize: '1.05rem', lineHeight: 1.6, marginBottom: '16px' }}>
      Floor division is <strong>not</strong> simply "remove the decimal" in every situation. It literally means "round down to the next lowest integer".
    </p>
    <div style={{ fontFamily: '"JetBrains Mono", monospace', fontSize: '1.1rem', color: COLORS.subtext, background: '#000', padding: '16px', borderRadius: '8px', display: 'inline-block' }}>
      <div>-7 / 2 = -3.5</div>
      <div style={{ margin: '8px 0', color: COLORS.value }}>floor(-3.5) = -4</div>
      <div style={{ color: COLORS.text, fontWeight: 700 }}>-7 // 2 = -4</div>
    </div>
  </div>
);



// ========================================================
// 13 & 14. INTERACTIVE EXPERIMENT
// ========================================================
const ExperimentLab = () => {
  const [items, setItems] = useState(20);
  const [groupSize, setGroupSize] = useState(4);
  const [hoverBtn, setHoverBtn] = useState<string | null>(null);

  const cGroups = Math.floor(items / groupSize);
  const rem = items % groupSize;

  return (
    <div style={{ marginBottom: '80px' }}>
      <SectionTitle>CHANGE THE NUMBERS</SectionTitle>
      <p style={{ color: COLORS.subtext, fontSize: '1.1rem', marginBottom: '30px' }}>
        Experiment with your own values to see how the exact division, floor division, and modulo operators respond.
      </p>
      
      <div style={{ display: 'flex', flexWrap: 'wrap', gap: '30px', marginBottom: '50px', background: COLORS.panel, padding: '24px', borderRadius: '16px', border: `1px solid ${COLORS.border}` }}>
        <div style={{ display: 'flex', gap: '20px' }}>
          <div style={{ display: 'flex', flexDirection: 'column', gap: '10px' }}>
            <label style={{ color: COLORS.subtext, fontSize: '0.85rem', textTransform: 'uppercase', letterSpacing: '1px', fontWeight: 700 }}>Items (Dividend):</label>
            <input 
              type="number" 
              value={items} 
              onChange={e => setItems(Math.max(1, parseInt(e.target.value)||1))} 
              style={{ background: COLORS.bg, border: `2px solid ${COLORS.border}`, color: COLORS.text, padding: '14px 20px', borderRadius: '8px', fontSize: '1.3rem', fontFamily: '"JetBrains Mono", monospace', width: '130px', outline: 'none', transition: 'border 0.3s' }} 
              onFocus={e => e.target.style.border = `2px solid ${COLORS.value}`}
              onBlur={e => e.target.style.border = `2px solid ${COLORS.border}`}
            />
          </div>
          <div style={{ display: 'flex', flexDirection: 'column', gap: '10px' }}>
            <label style={{ color: COLORS.subtext, fontSize: '0.85rem', textTransform: 'uppercase', letterSpacing: '1px', fontWeight: 700 }}>Group Size (Divisor):</label>
            <input 
              type="number" 
              value={groupSize} 
              onChange={e => setGroupSize(Math.max(1, parseInt(e.target.value)||1))} 
              style={{ background: COLORS.bg, border: `2px solid ${COLORS.border}`, color: COLORS.text, padding: '14px 20px', borderRadius: '8px', fontSize: '1.3rem', fontFamily: '"JetBrains Mono", monospace', width: '130px', outline: 'none', transition: 'border 0.3s' }} 
              onFocus={e => e.target.style.border = `2px solid ${COLORS.group}`}
              onBlur={e => e.target.style.border = `2px solid ${COLORS.border}`}
            />
          </div>
        </div>
        
        <div style={{ display: 'flex', alignItems: 'flex-end', gap: '16px', flex: 1 }}>
          <div style={{ paddingBottom: '4px', width: '100%' }}>
            <div style={{ color: COLORS.subtext, fontSize: '0.85rem', textTransform: 'uppercase', letterSpacing: '1px', fontWeight: 700, marginBottom: '10px' }}>Quick Presets:</div>
            <div style={{ display: 'flex', gap: '16px', flexWrap: 'wrap' }}>
              <button 
                onMouseEnter={() => setHoverBtn('btn1')} onMouseLeave={() => setHoverBtn(null)}
                onClick={() => { setItems(20); setGroupSize(4); }} 
                style={{ 
                  background: hoverBtn === 'btn1' ? COLORS.value : `${COLORS.value}20`, 
                  border: `2px solid ${COLORS.value}`, 
                  color: hoverBtn === 'btn1' ? '#fff' : COLORS.value, 
                  padding: '16px 32px', borderRadius: '12px', fontSize: '1.1rem', cursor: 'pointer', fontWeight: 800, transition: 'all 0.2s',
                  boxShadow: hoverBtn === 'btn1' ? `0 8px 25px ${COLORS.value}60` : `0 4px 10px ${COLORS.value}20`,
                  transform: hoverBtn === 'btn1' ? 'translateY(-3px)' : 'translateY(0)'
                }}>
                Try 20 ÷ 4 (Perfect Match)
              </button>
              <button 
                onMouseEnter={() => setHoverBtn('btn2')} onMouseLeave={() => setHoverBtn(null)}
                onClick={() => { setItems(23); setGroupSize(4); }} 
                style={{ 
                  background: hoverBtn === 'btn2' ? COLORS.group : `${COLORS.group}20`, 
                  border: `2px solid ${COLORS.group}`, 
                  color: hoverBtn === 'btn2' ? '#fff' : COLORS.group, 
                  padding: '16px 32px', borderRadius: '12px', fontSize: '1.1rem', cursor: 'pointer', fontWeight: 800, transition: 'all 0.2s',
                  boxShadow: hoverBtn === 'btn2' ? `0 8px 25px ${COLORS.group}60` : `0 4px 10px ${COLORS.group}20`,
                  transform: hoverBtn === 'btn2' ? 'translateY(-3px)' : 'translateY(0)'
                }}>
                Try 23 ÷ 4 (With Remainder)
              </button>
            </div>
          </div>
        </div>
      </div>

      <div style={{ display: 'grid', gridTemplateColumns: '1fr', gap: '40px', '@media (min-width: 768px)': { gridTemplateColumns: '1fr 1fr' } } as any}>
        <div style={{ background: COLORS.panel, borderRadius: '16px', padding: '30px', border: `1px solid ${COLORS.border}`, boxShadow: '0 10px 30px rgba(0,0,0,0.5)' }}>
          <div style={{ display: 'flex', flexDirection: 'column', gap: '12px', marginBottom: '30px' }}>
            {Array.from({ length: cGroups }).map((_, r) => (
              <div key={r} style={{ display: 'flex', gap: '8px', padding: '8px', background: `${COLORS.group}15`, border: `1px solid ${COLORS.group}40`, borderRadius: '8px' }}>
                {Array.from({ length: groupSize }).map((_, c) => <TokenItem key={c} color={COLORS.group} />)}
              </div>
            ))}
          </div>
          <div style={{ display: 'flex', gap: '8px', padding: '8px', background: `${COLORS.remainder}15`, border: `1px solid ${COLORS.remainder}40`, borderRadius: '8px', flexWrap: 'wrap' }}>
            {Array.from({ length: rem }).map((_, c) => <TokenItem key={c} color={COLORS.remainder} />)}
            {rem === 0 && <span style={{ color: COLORS.remainder, fontSize: '0.9rem', fontWeight: 600, padding: '4px' }}>No Remainder (0)</span>}
          </div>
        </div>

        <div style={{ display: 'flex', flexDirection: 'column', justifyContent: 'center', gap: '20px', background: '#13141b', padding: '30px', borderRadius: '16px', border: `1px solid ${COLORS.border}` }}>
          
          <div style={{ display: 'flex', justifyContent: 'space-between', alignItems: 'center', borderBottom: `1px solid rgba(255,255,255,0.05)`, paddingBottom: '16px' }}>
            <div>
              <div style={{ color: COLORS.subtext, fontSize: '0.75rem', textTransform: 'uppercase', letterSpacing: '1px', fontWeight: 700, marginBottom: '4px' }}>Exact Division (/)</div>
              <div style={{ fontFamily: '"JetBrains Mono", monospace', fontSize: '1.6rem', color: COLORS.text }}>{items} / {groupSize}</div>
            </div>
            <span style={{ color: COLORS.result, fontFamily: '"JetBrains Mono", monospace', fontSize: '2.5rem', fontWeight: 800 }}>{(items/groupSize).toFixed(2).replace(/\.00$/, '')}</span>
          </div>
          
          <div style={{ display: 'flex', justifyContent: 'space-between', alignItems: 'center', borderBottom: `1px solid rgba(255,255,255,0.05)`, paddingBottom: '16px' }}>
            <div>
              <div style={{ color: COLORS.subtext, fontSize: '0.75rem', textTransform: 'uppercase', letterSpacing: '1px', fontWeight: 700, marginBottom: '4px' }}>Floor Division (//)</div>
              <div style={{ fontFamily: '"JetBrains Mono", monospace', fontSize: '1.6rem', color: COLORS.text }}>{items} // {groupSize}</div>
            </div>
            <span style={{ color: COLORS.group, fontFamily: '"JetBrains Mono", monospace', fontSize: '2.5rem', fontWeight: 800 }}>{cGroups}</span>
          </div>
          
          <div style={{ display: 'flex', justifyContent: 'space-between', alignItems: 'center' }}>
            <div>
              <div style={{ color: COLORS.subtext, fontSize: '0.75rem', textTransform: 'uppercase', letterSpacing: '1px', fontWeight: 700, marginBottom: '4px' }}>Modulo Remainder (%)</div>
              <div style={{ fontFamily: '"JetBrains Mono", monospace', fontSize: '1.6rem', color: COLORS.text }}>{items} % {groupSize}</div>
            </div>
            <span style={{ color: COLORS.remainder, fontFamily: '"JetBrains Mono", monospace', fontSize: '2.5rem', fontWeight: 800 }}>{rem}</span>
          </div>
          
        </div>
      </div>
    </div>
  );
};

// ========================================================
// 15, 18, 19. SUMMARY & ANALOGIES
// ========================================================
const SummaryTable = () => (
  <div style={{ marginBottom: '80px' }}>
    <SectionTitle>WHAT DID YOU JUST SEE?</SectionTitle>
    <div style={{ display: 'flex', flexDirection: 'column', gap: '16px', marginBottom: '24px' }}>
      <div style={{ display: 'flex', gap: '20px', background: COLORS.panel, padding: '24px', borderRadius: '12px', border: `1px solid ${COLORS.border}`, alignItems: 'center' }}>
        <div style={{ fontSize: '2rem', fontWeight: 800, color: COLORS.result, width: '60px', textAlign: 'center', fontFamily: '"JetBrains Mono", monospace' }}>/</div>
        <div style={{ flex: 1, color: COLORS.text, fontSize: '1.1rem' }}>Regular division gives the exact division result.</div>
      </div>
      <div style={{ display: 'flex', gap: '20px', background: COLORS.panel, padding: '24px', borderRadius: '12px', border: `1px solid ${COLORS.border}`, alignItems: 'center' }}>
        <div style={{ fontSize: '2rem', fontWeight: 800, color: COLORS.group, width: '60px', textAlign: 'center', fontFamily: '"JetBrains Mono", monospace' }}>//</div>
        <div style={{ flex: 1, color: COLORS.text, fontSize: '1.1rem' }}>Floor division gives the floor of the quotient (how many complete groups fit).</div>
      </div>
      <div style={{ display: 'flex', gap: '20px', background: COLORS.panel, padding: '24px', borderRadius: '12px', border: `1px solid ${COLORS.border}`, alignItems: 'center' }}>
        <div style={{ fontSize: '2rem', fontWeight: 800, color: COLORS.remainder, width: '60px', textAlign: 'center', fontFamily: '"JetBrains Mono", monospace' }}>%</div>
        <div style={{ flex: 1, color: COLORS.text, fontSize: '1.1rem' }}>Modulo gives the remainder after forming complete groups.</div>
      </div>
    </div>

    <div style={{ background: 'rgba(168, 85, 247, 0.05)', border: '1px solid rgba(168, 85, 247, 0.2)', padding: '30px', borderRadius: '16px', display: 'flex', gap: '24px', alignItems: 'flex-start' }}>
      <Lightbulb size={32} color="#a855f7" />
      <div>
        <h3 style={{ margin: '0 0 12px 0', color: '#e9d5ff', fontSize: '1.1rem' }}>Real-World Analogy</h3>
        <p style={{ color: '#d8b4fe', margin: '0 0 16px 0', fontSize: '1.1rem', lineHeight: 1.5 }}>
          You have 17 chocolates and want to pack them into boxes of 5.
        </p>
        <ul style={{ color: '#c084fc', listStyleType: 'disc', paddingLeft: '20px', margin: 0, fontSize: '1.05rem', lineHeight: 1.8 }}>
          <li>Number of complete boxes → <code style={{ background: 'rgba(0,0,0,0.5)', padding: '2px 6px', borderRadius: '4px' }}>//</code></li>
          <li>Chocolates left over → <code style={{ background: 'rgba(0,0,0,0.5)', padding: '2px 6px', borderRadius: '4px' }}>%</code></li>
          <li>Ordinary numerical division → <code style={{ background: 'rgba(0,0,0,0.5)', padding: '2px 6px', borderRadius: '4px' }}>/</code></li>
        </ul>
      </div>
    </div>
  </div>
);

// ========================================================
// 21. FINAL VISUAL MEMORY MODEL
// ========================================================
const FinalMemoryModel = () => (
  <div style={{ marginBottom: '80px', padding: '60px 20px', background: COLORS.panel, borderRadius: '24px', border: `1px solid ${COLORS.border}`, display: 'flex', flexDirection: 'column', alignItems: 'center' }}>
    <h2 style={{ fontSize: '1.5rem', fontWeight: 800, color: COLORS.text, marginBottom: '24px', letterSpacing: '1px' }}>VISUAL MEMORY MODEL</h2>
    
    <div style={{ display: 'flex', flexDirection: 'column', alignItems: 'center', gap: '20px' }}>
      <div style={{ background: '#000', padding: '16px 32px', borderRadius: '12px', border: `1px solid ${COLORS.value}`, color: COLORS.value, fontWeight: 800, fontSize: '1.1rem', letterSpacing: '2px' }}>
        17 ITEMS
      </div>
      
      <ArrowDown size={32} color={COLORS.subtext} />
      
      <div style={{ background: '#000', padding: '16px 32px', borderRadius: '12px', border: `1px solid ${COLORS.subtext}`, color: COLORS.text, fontWeight: 800, fontSize: '1.1rem', letterSpacing: '2px' }}>
        GROUP BY 5
      </div>
      
      <div style={{ display: 'flex', gap: '80px', marginTop: '20px' }}>
        <div style={{ display: 'flex', flexDirection: 'column', alignItems: 'center', gap: '20px' }}>
          <ArrowDown size={32} color={COLORS.subtext} />
          <div style={{ textAlign: 'center' }}>
            <div style={{ fontSize: '1.5rem', fontWeight: 800, color: COLORS.group }}>3</div>
            <div style={{ color: COLORS.subtext, fontSize: '0.9rem', textTransform: 'uppercase' }}>COMPLETE GROUPS</div>
          </div>
          <ArrowDown size={32} color={COLORS.group} />
          <div style={{ background: `${COLORS.group}20`, color: COLORS.group, padding: '12px 24px', borderRadius: '8px', fontSize: '1.5rem', fontWeight: 800, fontFamily: '"JetBrains Mono", monospace' }}>
            // → 3
          </div>
        </div>
        
        <div style={{ display: 'flex', flexDirection: 'column', alignItems: 'center', gap: '20px' }}>
          <ArrowDown size={32} color={COLORS.subtext} />
          <div style={{ textAlign: 'center' }}>
            <div style={{ fontSize: '1.5rem', fontWeight: 800, color: COLORS.remainder }}>2</div>
            <div style={{ color: COLORS.subtext, fontSize: '0.9rem', textTransform: 'uppercase' }}>LEFT OVER</div>
          </div>
          <ArrowDown size={32} color={COLORS.remainder} />
          <div style={{ background: `${COLORS.remainder}20`, color: COLORS.remainder, padding: '12px 24px', borderRadius: '8px', fontSize: '1.5rem', fontWeight: 800, fontFamily: '"JetBrains Mono", monospace' }}>
            % → 2
          </div>
        </div>
      </div>
    </div>
  </div>
);


export const ArithmeticLaboratory: React.FC = () => {
  return (
    <div style={{ width: '100%', background: 'transparent', color: COLORS.text, fontFamily: 'system-ui, -apple-system, sans-serif' }}>
      <MainLabSection />
      <ComparisonColumns />
      <DivisionEquation />
      <FloorWarning />
      <ExperimentLab />
      <SummaryTable />
      <FinalMemoryModel />
    </div>
  );
};

export default ArithmeticLaboratory;
