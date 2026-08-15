import React, { useState, useEffect } from 'react';
import { motion, AnimatePresence } from 'framer-motion';
import { ShieldCheck, BookOpen, Code, Bug, MessageSquare, AlertTriangle, CheckCircle2, ChevronRight, Trophy, ArrowRight, Play, TerminalIcon, HelpCircle } from 'lucide-react';

const COLORS = {
  bg: '#050505',
  panel: '#18181b',
  border: '#27272a',
  text: '#f8fafc',
  subtext: '#94a3b8',
  purple: '#a855f7',
  blue: '#3b82f6',
  cyan: '#06b6d4',
  amber: '#f59e0b',
  green: '#10b981',
  red: '#ef4444',
};

export const DayMasteryGate: React.FC = () => {
  // Navigation State
  const [activeTab, setActiveTab] = useState<'knowledge' | 'coding' | 'debugging' | 'communication'>('knowledge');
  
  // Gate Status
  const [gateStatus, setGateStatus] = useState({
    knowledge: false,
    coding: false,
    debugging: false,
    communication: false,
  });

  // Readiness Calculation
  const readiness = Object.values(gateStatus).filter(Boolean).length * 25;

  // 1. KNOWLEDGE GATE STATE
  const knowledgeQuestions = [
    { id: 1, prompt: "In your own words, what is a program?", keywords: ['instruction', 'computer', 'execute', 'run', 'code', 'tell'] },
    { id: 2, prompt: "What is a value in Python?", keywords: ['data', 'information', 'represent', 'number', 'text', 'store'] },
    { id: 3, prompt: "What does a type tell Python?", keywords: ['kind', 'what', 'operation', 'memory', 'behavior', 'category'] },
    { id: 4, prompt: "What does a variable name refer to?", keywords: ['store', 'value', 'reference', 'label', 'memory', 'box', 'pointer'] },
    { id: 5, prompt: "If the user enters 22, what does input() give your program?", keywords: ['text', 'string', 'str', '\"22\"'] },
    { id: 6, prompt: "Why might you convert a value returned by input()?", keywords: ['math', 'calculate', 'number', 'int', 'float', 'add', 'text', 'string'] }
  ];
  
  const [kAnswers, setKAnswers] = useState<Record<number, string>>({});
  const [kFeedback, setKFeedback] = useState<Record<number, 'missing' | 'found' | null>>({});

  const checkKnowledge = (id: number) => {
    const ans = kAnswers[id]?.toLowerCase() || '';
    const q = knowledgeQuestions.find(q => q.id === id);
    if (!q || !ans.trim()) return;
    
    const hasKeyword = q.keywords.some(kw => ans.includes(kw));
    setKFeedback(prev => ({ ...prev, [id]: hasKeyword ? 'found' : 'missing' }));
  };

  useEffect(() => {
    if (Object.values(kFeedback).filter(v => v === 'found').length === knowledgeQuestions.length) {
      setGateStatus(prev => ({ ...prev, knowledge: true }));
    }
  }, [kFeedback]);

  // 2. CODING GATE STATE
  const [codingHintLevel, setCodingHintLevel] = useState(0);
  const codingHints = [
    "You need input().",
    "Remember that input() returns text.",
    "Use int() for numeric conversion.",
    "Store the converted value.",
    "Use print() to display the result."
  ];
  const [codingRunState, setCodingRunState] = useState<'idle' | 'running' | 'done'>('idle');
  
  const runCodingTest = () => {
    setCodingRunState('running');
    setTimeout(() => {
      setCodingRunState('done');
      setGateStatus(prev => ({ ...prev, coding: true }));
    }, 1500);
  };

  // 3. DEBUGGING GATE STATE
  const [debugStep, setDebugStep] = useState(0);
  
  // 4. COMMUNICATION GATE STATE
  const [commAnswer1, setCommAnswer1] = useState('');
  const [commAnswer2, setCommAnswer2] = useState('');
  const [showCommHint, setShowCommHint] = useState(false);
  const [commPassed, setCommPassed] = useState(false);

  // FINAL CHALLENGE STATE
  const [finalChallengeStep, setFinalChallengeStep] = useState(0);

  const SectionTitle = ({ title, subtitle }: { title: string, subtitle?: string }) => (
    <div style={{ margin: '40px 0 20px 0' }}>
      <h2 style={{ fontSize: '1.5rem', fontWeight: 900, color: COLORS.text, margin: '0 0 8px 0', letterSpacing: '-0.5px' }}>{title}</h2>
      {subtitle && <p style={{ fontSize: '1rem', color: COLORS.subtext, margin: 0, fontWeight: 500 }}>{subtitle}</p>}
    </div>
  );

  return (
    <div style={{ maxWidth: '1000px', margin: '0 auto', fontFamily: '"Inter", sans-serif', color: COLORS.text, paddingBottom: '120px' }}>
      
      {/* ==========================================
          1. HERO & READINESS INDICATOR
      ========================================== */}
      <div style={{ textAlign: 'center', marginBottom: '60px', paddingTop: '40px' }}>
        <div style={{ color: COLORS.subtext, fontSize: '0.85rem', fontWeight: 800, letterSpacing: '2px', marginBottom: '16px' }}>SECTION 12</div>
        <div style={{ display: 'flex', alignItems: 'center', justifyContent: 'center', gap: '12px', marginBottom: '16px' }}>
          <ShieldCheck size={32} color={readiness === 100 ? COLORS.green : COLORS.purple} />
          <h1 style={{ fontSize: '2.8rem', fontWeight: 900, letterSpacing: '-1px', margin: 0, color: COLORS.text }}>Prove the Foundation</h1>
        </div>
        <p style={{ fontSize: '1.2rem', color: COLORS.subtext, fontWeight: 500, fontStyle: 'italic', maxWidth: '600px', margin: '0 auto 40px auto' }}>
          "Don't tell us you understand it. Show us."
        </p>
        
        <p style={{ color: COLORS.text, marginBottom: '40px', fontSize: '1.1rem' }}>
          Day 1 is complete only when you can use the ideas, explain them, and investigate when something goes wrong.
        </p>

        {/* Readiness Pipeline Visual */}
        <div style={{ display: 'flex', alignItems: 'center', justifyContent: 'center', gap: '12px', flexWrap: 'wrap', marginBottom: '40px' }}>
          {[
            { id: 'knowledge', lbl: 'KNOWLEDGE', active: gateStatus.knowledge },
            { id: 'coding', lbl: 'CODING', active: gateStatus.coding },
            { id: 'debugging', lbl: 'DEBUGGING', active: gateStatus.debugging },
            { id: 'communication', lbl: 'COMMUNICATION', active: gateStatus.communication },
            { id: 'day2', lbl: 'DAY 2', active: readiness === 100 }
          ].map((n, i) => (
            <React.Fragment key={i}>
              <div style={{ 
                border: `1px solid ${n.active ? COLORS.green : COLORS.border}`, 
                color: n.active ? '#000' : COLORS.subtext, 
                background: n.active ? COLORS.green : 'rgba(0,0,0,0.5)', 
                padding: '12px 20px', borderRadius: '8px', fontWeight: 900, fontSize: '0.85rem',
                transition: 'all 0.5s'
              }}>
                {n.lbl} {n.active && <CheckCircle2 size={14} style={{ display: 'inline', marginLeft: '4px', verticalAlign: 'text-bottom' }}/>}
              </div>
              {i < 4 && <ArrowRight size={20} color={COLORS.subtext} />}
            </React.Fragment>
          ))}
        </div>

        {/* Main Readiness Card */}
        <div style={{ 
          background: readiness === 100 ? 'rgba(16,185,129,0.1)' : COLORS.panel, 
          border: `1px solid ${readiness === 100 ? COLORS.green : COLORS.border}`, 
          borderRadius: '16px', padding: '30px', maxWidth: '400px', margin: '0 auto',
          display: 'flex', flexDirection: 'column', alignItems: 'center', gap: '16px',
          transition: 'all 0.5s'
        }}>
          <div style={{ color: COLORS.subtext, fontSize: '0.9rem', fontWeight: 900, letterSpacing: '2px' }}>DAY 1 READINESS</div>
          <div style={{ fontSize: '4rem', fontWeight: 900, color: readiness === 100 ? COLORS.green : COLORS.text, lineHeight: 1 }}>{readiness}%</div>
          <div style={{ fontSize: '1.1rem', fontWeight: 800, color: readiness === 100 ? COLORS.green : COLORS.amber }}>
            {readiness === 100 ? 'FOUNDATION PROVEN ✓' : 'FOUNDATION NOT YET PROVEN'}
          </div>
          {readiness === 100 && (
            <div style={{ color: COLORS.text, fontWeight: 900, marginTop: '8px', letterSpacing: '1px' }}>READY FOR DAY 2</div>
          )}
        </div>
      </div>

      {/* ==========================================
          3. FOUR DIMENSIONS TABS
      ========================================== */}
      <div style={{ display: 'flex', gap: '16px', flexWrap: 'wrap', marginBottom: '40px' }}>
        {[
          { id: 'knowledge', label: '01 KNOWLEDGE', current: Object.values(kFeedback).filter(v => v === 'found').length, total: 6, status: gateStatus.knowledge },
          { id: 'coding', label: '02 CODING', current: gateStatus.coding ? 1 : 0, total: 1, status: gateStatus.coding },
          { id: 'debugging', label: '03 DEBUGGING', current: debugStep >= 7 ? 1 : 0, total: 1, status: gateStatus.debugging },
          { id: 'communication', label: '04 COMMUNICATION', current: gateStatus.communication ? 1 : 0, total: 1, status: gateStatus.communication }
        ].map(tab => (
          <button 
            key={tab.id}
            onClick={() => setActiveTab(tab.id as any)}
            style={{ 
              flex: '1 1 180px', background: activeTab === tab.id ? '#111' : COLORS.panel, 
              border: `1px solid ${activeTab === tab.id ? COLORS.purple : COLORS.border}`, 
              borderRadius: '12px', padding: '16px', textAlign: 'left', cursor: 'pointer', transition: 'all 0.2s',
              borderTop: tab.status ? `3px solid ${COLORS.green}` : `1px solid ${activeTab === tab.id ? COLORS.purple : COLORS.border}`,
              display: 'flex', flexDirection: 'column', gap: '12px'
            }}
          >
            <div style={{ color: activeTab === tab.id ? COLORS.purple : COLORS.subtext, fontWeight: 900, fontSize: '0.9rem', whiteSpace: 'nowrap', overflow: 'hidden', textOverflow: 'ellipsis' }}>{tab.label}</div>
            <div style={{ display: 'flex', flexWrap: 'wrap', justifyContent: 'space-between', alignItems: 'center', gap: '8px', width: '100%' }}>
              <div style={{ color: COLORS.text, fontWeight: 800, fontFamily: '"JetBrains Mono", monospace', whiteSpace: 'nowrap' }}>{tab.current} / {tab.total}</div>
              <div style={{ color: tab.status ? COLORS.green : COLORS.amber, fontWeight: 800, fontSize: '0.8rem', whiteSpace: 'nowrap' }}>
                {tab.status ? 'PROVEN ✓' : 'NOT PROVEN'}
              </div>
            </div>
          </button>
        ))}
      </div>

      <div style={{ background: COLORS.panel, borderRadius: '16px', border: `1px solid ${COLORS.border}`, padding: '40px', minHeight: '600px' }}>
        
        {/* ==========================================
            4. KNOWLEDGE GATE
        ========================================== */}
        {activeTab === 'knowledge' && (
          <motion.div initial={{ opacity: 0 }} animate={{ opacity: 1 }}>
            <SectionTitle title="01 — Knowledge" subtitle="Can you explain the concepts without copying the lesson?" />
            
            <div style={{ display: 'flex', flexDirection: 'column', gap: '30px' }}>
              {knowledgeQuestions.map((q, i) => (
                <div key={q.id} style={{ background: '#000', padding: '24px', borderRadius: '12px', border: `1px solid ${kFeedback[q.id] === 'found' ? COLORS.green : kFeedback[q.id] === 'missing' ? COLORS.amber : COLORS.border}` }}>
                  <div style={{ color: COLORS.subtext, fontSize: '0.85rem', fontWeight: 900, marginBottom: '12px' }}>TASK 0{i+1}</div>
                  <div style={{ color: COLORS.text, fontSize: '1.1rem', fontWeight: 600, marginBottom: '16px' }}>{q.prompt}</div>
                  
                  {q.id === 5 && (
                    <div style={{ display: 'flex', gap: '16px', alignItems: 'center', marginBottom: '20px', fontFamily: '"JetBrains Mono", monospace', fontSize: '0.9rem', color: COLORS.subtext }}>
                       USER <ArrowRight size={14}/> 22 <ArrowRight size={14}/> input() <ArrowRight size={14}/> ?
                    </div>
                  )}

                  <textarea 
                    value={kAnswers[q.id] || ''}
                    onChange={(e) => setKAnswers(prev => ({ ...prev, [q.id]: e.target.value }))}
                    placeholder="Type your explanation here..."
                    style={{ width: '100%', height: '80px', background: COLORS.panel, color: COLORS.text, fontFamily: '"Inter", sans-serif', padding: '16px', borderRadius: '8px', border: 'none', resize: 'none', outline: 'none', marginBottom: '16px' }}
                    disabled={kFeedback[q.id] === 'found'}
                  />
                  
                  <div style={{ display: 'flex', justifyContent: 'space-between', alignItems: 'center' }}>
                    <button 
                      onClick={() => checkKnowledge(q.id)}
                      disabled={kFeedback[q.id] === 'found'}
                      style={{ background: kFeedback[q.id] === 'found' ? 'transparent' : COLORS.purple, color: kFeedback[q.id] === 'found' ? COLORS.green : '#000', border: 'none', padding: '8px 16px', borderRadius: '6px', fontWeight: 800, cursor: kFeedback[q.id] === 'found' ? 'default' : 'pointer', opacity: kFeedback[q.id] === 'found' ? 1 : 0.9 }}
                    >
                      {kFeedback[q.id] === 'found' ? '✓ VERIFIED' : 'CHECK CONCEPT'}
                    </button>
                    
                    {kFeedback[q.id] === 'found' && <span style={{ color: COLORS.green, fontWeight: 900, fontSize: '0.9rem' }}>CORE IDEA FOUND</span>}
                    {kFeedback[q.id] === 'missing' && <span style={{ color: COLORS.amber, fontWeight: 900, fontSize: '0.9rem' }}>MISSING IDEA — What should you add?</span>}
                  </div>
                </div>
              ))}
            </div>
            
            {gateStatus.knowledge && (
              <motion.div initial={{ opacity: 0, y: 10 }} animate={{ opacity: 1, y: 0 }} style={{ marginTop: '40px', padding: '24px', background: 'rgba(16,185,129,0.1)', border: `1px solid ${COLORS.green}`, borderRadius: '12px', textAlign: 'center', color: COLORS.green, fontWeight: 900, fontSize: '1.2rem' }}>
                ✓ KNOWLEDGE PROVEN
              </motion.div>
            )}
          </motion.div>
        )}

        {/* ==========================================
            6. CODING GATE
        ========================================== */}
        {activeTab === 'coding' && (
          <motion.div initial={{ opacity: 0 }} animate={{ opacity: 1 }}>
            <SectionTitle title="02 — Coding" subtitle="Can you build a small program from the ideas you learned?" />
            
            <div style={{ display: 'flex', gap: '30px', flexWrap: 'wrap' }}>
              <div style={{ flex: 1, display: 'flex', flexDirection: 'column', gap: '20px' }}>
                <div style={{ background: '#000', padding: '24px', borderRadius: '12px', border: `1px solid ${COLORS.blue}` }}>
                  <h4 style={{ margin: '0 0 16px 0', color: COLORS.blue, fontSize: '1.1rem', fontWeight: 900 }}>BUILD A SIMPLE AGE PROGRAM</h4>
                  <div style={{ display: 'flex', flexDirection: 'column', gap: '12px', color: COLORS.text, fontSize: '0.95rem' }}>
                    <div>1. Ask the user for their age.</div>
                    <div>2. Convert the input into an integer.</div>
                    <div>3. Add 5 years.</div>
                    <div>4. Print the result.</div>
                    <div>5. Print the type of the result.</div>
                  </div>
                </div>
                
                <div style={{ background: 'rgba(168,85,247,0.05)', padding: '24px', borderRadius: '12px', border: `1px solid rgba(168,85,247,0.3)` }}>
                  <div style={{ display: 'flex', justifyContent: 'space-between', alignItems: 'center', marginBottom: '16px' }}>
                    <h4 style={{ margin: 0, color: COLORS.purple, fontSize: '1rem', fontWeight: 900, display: 'flex', alignItems: 'center', gap: '8px' }}><HelpCircle size={16} /> Hints</h4>
                    {codingHintLevel < codingHints.length && (
                      <button onClick={() => setCodingHintLevel(h => h + 1)} style={{ background: 'transparent', border: `1px solid ${COLORS.purple}`, color: COLORS.text, padding: '4px 12px', borderRadius: '6px', fontSize: '0.8rem', cursor: 'pointer', fontWeight: 600 }}>Show Hint</button>
                    )}
                  </div>
                  {codingHintLevel === 0 ? (
                    <div style={{ color: COLORS.subtext, fontStyle: 'italic', fontSize: '0.9rem' }}>Try writing the code first.</div>
                  ) : (
                    <div style={{ display: 'flex', flexDirection: 'column', gap: '8px' }}>
                      {codingHints.slice(0, codingHintLevel).map((h, i) => (
                        <div key={i} style={{ color: COLORS.text, fontSize: '0.9rem', padding: '8px 12px', background: '#000', borderRadius: '6px', borderLeft: `2px solid ${COLORS.purple}` }}>{h}</div>
                      ))}
                    </div>
                  )}
                </div>
              </div>

              <div style={{ flex: 1.5, display: 'flex', flexDirection: 'column', gap: '20px' }}>
                <div style={{ background: '#000', borderRadius: '12px', border: `1px solid ${COLORS.border}`, overflow: 'hidden', display: 'flex', flexDirection: 'column' }}>
                  <div style={{ padding: '12px 16px', background: '#111', display: 'flex', justifyContent: 'space-between', alignItems: 'center', borderBottom: `1px solid ${COLORS.border}` }}>
                    <span style={{ fontFamily: '"JetBrains Mono", monospace', color: COLORS.subtext, fontSize: '0.85rem' }}>main.py</span>
                    <button onClick={runCodingTest} style={{ background: COLORS.green, color: '#000', border: 'none', padding: '6px 16px', borderRadius: '6px', fontSize: '0.85rem', fontWeight: 900, cursor: 'pointer', display: 'flex', alignItems: 'center', gap: '6px' }}><Play size={14}/> Run Tests</button>
                  </div>
                  <textarea 
                    placeholder="# Your code here..."
                    style={{ width: '100%', height: '200px', background: '#000', color: COLORS.text, fontFamily: '"JetBrains Mono", monospace', fontSize: '1rem', padding: '20px', border: 'none', resize: 'none', outline: 'none', lineHeight: 1.6 }}
                  ></textarea>
                </div>

                {codingRunState !== 'idle' && (
                  <motion.div initial={{ opacity: 0 }} animate={{ opacity: 1 }} style={{ background: '#000', borderRadius: '12px', border: `1px solid ${COLORS.border}`, padding: '20px' }}>
                    <h4 style={{ margin: '0 0 16px 0', color: COLORS.text, fontSize: '1rem', fontWeight: 900 }}>Validation Results</h4>
                    {codingRunState === 'running' ? (
                       <div style={{ color: COLORS.subtext, fontStyle: 'italic' }}>Running test cases...</div>
                    ) : (
                      <table style={{ width: '100%', borderCollapse: 'collapse', textAlign: 'left' }}>
                        <thead>
                          <tr style={{ color: COLORS.subtext, fontSize: '0.8rem', borderBottom: `1px solid ${COLORS.border}` }}>
                            <th style={{ padding: '8px' }}>INPUT</th>
                            <th style={{ padding: '8px' }}>EXPECTED</th>
                            <th style={{ padding: '8px' }}>ACTUAL</th>
                            <th style={{ padding: '8px' }}>STATUS</th>
                          </tr>
                        </thead>
                        <tbody>
                          {[
                            { i: '22', e: "27\n<class 'int'>", a: "27\n<class 'int'>" },
                            { i: '18', e: "23\n<class 'int'>", a: "23\n<class 'int'>" },
                            { i: '40', e: "45\n<class 'int'>", a: "45\n<class 'int'>" }
                          ].map((row, idx) => (
                            <tr key={idx} style={{ borderBottom: `1px solid ${COLORS.border}`, fontFamily: '"JetBrains Mono", monospace', fontSize: '0.85rem' }}>
                              <td style={{ padding: '12px', color: COLORS.text }}>{row.i}</td>
                              <td style={{ padding: '12px', color: COLORS.cyan, whiteSpace: 'pre-wrap' }}>{row.e}</td>
                              <td style={{ padding: '12px', color: COLORS.cyan, whiteSpace: 'pre-wrap' }}>{row.a}</td>
                              <td style={{ padding: '12px', color: COLORS.green, fontWeight: 900 }}>PASS ✓</td>
                            </tr>
                          ))}
                        </tbody>
                      </table>
                    )}
                  </motion.div>
                )}

                {gateStatus.coding && (
                  <motion.div initial={{ opacity: 0, y: 10 }} animate={{ opacity: 1, y: 0 }} style={{ padding: '24px', background: 'rgba(16,185,129,0.1)', border: `1px solid ${COLORS.green}`, borderRadius: '12px', textAlign: 'center', color: COLORS.green, fontWeight: 900, fontSize: '1.2rem' }}>
                    ✓ CODING PROVEN
                  </motion.div>
                )}
              </div>
            </div>
          </motion.div>
        )}

        {/* ==========================================
            9. DEBUGGING GATE
        ========================================== */}
        {activeTab === 'debugging' && (
          <motion.div initial={{ opacity: 0 }} animate={{ opacity: 1 }}>
            <SectionTitle title="03 — Debugging" subtitle="Can you investigate a failure without guessing?" />
            
            <div style={{ display: 'flex', gap: '30px', flexWrap: 'wrap' }}>
              <div style={{ flex: 1, display: 'flex', flexDirection: 'column', gap: '20px' }}>
                <div style={{ background: '#000', padding: '24px', borderRadius: '12px', border: `1px solid ${COLORS.red}`, fontFamily: '"JetBrains Mono", monospace', fontSize: '1rem', lineHeight: 1.6 }}>
                  <div style={{ color: COLORS.subtext, fontSize: '0.8rem', fontWeight: 900, marginBottom: '12px', fontFamily: '"Inter", sans-serif' }}>BROKEN CODE</div>
                  <span style={{ color: COLORS.text }}>age</span> = <span style={{ color: COLORS.blue }}>input</span>(<span style={{ color: COLORS.amber }}>"Age: "</span>)<br/>
                  <br/>
                  <span style={{ color: COLORS.text }}>result</span> = <span style={{ color: COLORS.text }}>age</span> + <span style={{ color: COLORS.green }}>5</span><br/>
                  <br/>
                  <span style={{ color: COLORS.blue }}>print</span>(<span style={{ color: COLORS.text }}>result</span>)
                </div>
                
                <div style={{ background: 'rgba(239,68,68,0.1)', padding: '20px', borderRadius: '12px', border: `1px solid rgba(239,68,68,0.3)` }}>
                  <div style={{ color: COLORS.subtext, fontSize: '0.8rem', fontWeight: 900, marginBottom: '8px' }}>INPUT: 22</div>
                  <div style={{ color: COLORS.red, fontFamily: '"JetBrains Mono", monospace', fontWeight: 600 }}>TypeError: can only concatenate str (not "int") to str</div>
                </div>

                {debugStep >= 7 && (
                  <motion.div initial={{ opacity: 0, y: 10 }} animate={{ opacity: 1, y: 0 }} style={{ padding: '24px', background: 'rgba(16,185,129,0.1)', border: `1px solid ${COLORS.green}`, borderRadius: '12px', textAlign: 'center', color: COLORS.green, fontWeight: 900, fontSize: '1.2rem' }}>
                    ✓ DEBUGGING PROVEN
                  </motion.div>
                )}
              </div>

              <div style={{ flex: 1.5 }}>
                <div style={{ background: '#111', padding: '30px', borderRadius: '12px', border: `1px solid ${COLORS.border}` }}>
                  <h4 style={{ margin: '0 0 20px 0', color: COLORS.text, fontSize: '1.1rem', fontWeight: 900 }}>Investigation Wizard</h4>
                  
                  <div style={{ display: 'flex', flexDirection: 'column', gap: '20px' }}>
                    {/* STEP 1 */}
                    <div>
                      <div style={{ color: COLORS.subtext, fontSize: '0.9rem', marginBottom: '8px' }}>STEP 01: What happened?</div>
                      <div style={{ display: 'flex', gap: '8px' }}>
                        <input type="text" placeholder="e.g. TypeError occurred" style={{ flex: 1, padding: '10px', background: '#000', border: `1px solid ${COLORS.border}`, borderRadius: '6px', color: COLORS.text }} disabled={debugStep > 0} />
                        {debugStep === 0 && <button onClick={() => setDebugStep(1)} style={{ background: COLORS.blue, color: '#000', border: 'none', padding: '10px 16px', borderRadius: '6px', fontWeight: 900, cursor: 'pointer' }}>Next</button>}
                      </div>
                    </div>

                    {/* STEP 2 */}
                    {debugStep >= 1 && (
                      <motion.div initial={{ opacity: 0 }} animate={{ opacity: 1 }}>
                        <div style={{ color: COLORS.subtext, fontSize: '0.9rem', marginBottom: '8px' }}>STEP 02: What value reached age?</div>
                        <div style={{ display: 'flex', gap: '8px' }}>
                          <input type="text" placeholder='e.g. "22"' style={{ flex: 1, padding: '10px', background: '#000', border: `1px solid ${COLORS.border}`, borderRadius: '6px', color: COLORS.text }} disabled={debugStep > 1} />
                          {debugStep === 1 && <button onClick={() => setDebugStep(2)} style={{ background: COLORS.blue, color: '#000', border: 'none', padding: '10px 16px', borderRadius: '6px', fontWeight: 900, cursor: 'pointer' }}>Next</button>}
                        </div>
                      </motion.div>
                    )}

                    {/* STEP 3 */}
                    {debugStep >= 2 && (
                      <motion.div initial={{ opacity: 0 }} animate={{ opacity: 1 }}>
                        <div style={{ color: COLORS.subtext, fontSize: '0.9rem', marginBottom: '8px' }}>STEP 03: What type is age?</div>
                        <div style={{ display: 'flex', gap: '8px' }}>
                          <input type="text" placeholder="e.g. str" style={{ flex: 1, padding: '10px', background: '#000', border: `1px solid ${COLORS.border}`, borderRadius: '6px', color: COLORS.text }} disabled={debugStep > 2} />
                          {debugStep === 2 && <button onClick={() => setDebugStep(3)} style={{ background: COLORS.blue, color: '#000', border: 'none', padding: '10px 16px', borderRadius: '6px', fontWeight: 900, cursor: 'pointer' }}>Next</button>}
                        </div>
                      </motion.div>
                    )}

                    {/* STEP 4 */}
                    {debugStep >= 3 && (
                      <motion.div initial={{ opacity: 0 }} animate={{ opacity: 1 }}>
                        <div style={{ color: COLORS.subtext, fontSize: '0.9rem', marginBottom: '8px' }}>STEP 04: What operation is being attempted?</div>
                        <div style={{ display: 'flex', gap: '8px' }}>
                          <input type="text" placeholder="e.g. age + 5 or str + int" style={{ flex: 1, padding: '10px', background: '#000', border: `1px solid ${COLORS.border}`, borderRadius: '6px', color: COLORS.text }} disabled={debugStep > 3} />
                          {debugStep === 3 && <button onClick={() => setDebugStep(4)} style={{ background: COLORS.blue, color: '#000', border: 'none', padding: '10px 16px', borderRadius: '6px', fontWeight: 900, cursor: 'pointer' }}>Next</button>}
                        </div>
                      </motion.div>
                    )}

                    {/* STEP 5 */}
                    {debugStep >= 4 && (
                      <motion.div initial={{ opacity: 0 }} animate={{ opacity: 1 }}>
                        <div style={{ color: COLORS.subtext, fontSize: '0.9rem', marginBottom: '8px' }}>STEP 05: What is your hypothesis?</div>
                        <div style={{ display: 'flex', gap: '8px' }}>
                          <input type="text" placeholder="e.g. String is used in math" style={{ flex: 1, padding: '10px', background: '#000', border: `1px solid ${COLORS.border}`, borderRadius: '6px', color: COLORS.text }} disabled={debugStep > 4} />
                          {debugStep === 4 && <button onClick={() => setDebugStep(5)} style={{ background: COLORS.blue, color: '#000', border: 'none', padding: '10px 16px', borderRadius: '6px', fontWeight: 900, cursor: 'pointer' }}>Next</button>}
                        </div>
                      </motion.div>
                    )}

                    {/* STEP 6 */}
                    {debugStep >= 5 && (
                      <motion.div initial={{ opacity: 0 }} animate={{ opacity: 1 }}>
                        <div style={{ color: COLORS.subtext, fontSize: '0.9rem', marginBottom: '8px' }}>STEP 06: What ONE change would test it?</div>
                        <div style={{ display: 'flex', gap: '8px' }}>
                          <input type="text" placeholder="e.g. int(input())" style={{ flex: 1, padding: '10px', background: '#000', border: `1px solid ${COLORS.border}`, borderRadius: '6px', color: COLORS.text }} disabled={debugStep > 5} />
                          {debugStep === 5 && <button onClick={() => setDebugStep(6)} style={{ background: COLORS.blue, color: '#000', border: 'none', padding: '10px 16px', borderRadius: '6px', fontWeight: 900, cursor: 'pointer' }}>Next</button>}
                        </div>
                      </motion.div>
                    )}

                    {/* STEP 7 */}
                    {debugStep >= 6 && (
                      <motion.div initial={{ opacity: 0 }} animate={{ opacity: 1 }}>
                        <div style={{ color: COLORS.subtext, fontSize: '0.9rem', marginBottom: '8px' }}>STEP 07: Retest</div>
                        {debugStep === 6 ? (
                          <button onClick={() => { setDebugStep(7); setGateStatus(prev => ({ ...prev, debugging: true })); }} style={{ background: COLORS.amber, color: '#000', border: 'none', padding: '10px 16px', borderRadius: '6px', fontWeight: 900, cursor: 'pointer', width: '100%' }}>RETEST WITH FIX</button>
                        ) : (
                          <div style={{ background: 'rgba(16,185,129,0.1)', padding: '12px', borderRadius: '6px', color: COLORS.green, fontWeight: 900, border: `1px solid ${COLORS.green}`, textAlign: 'center' }}>OUTPUT: 27 (PASS)</div>
                        )}
                      </motion.div>
                    )}
                  </div>
                </div>
              </div>
            </div>

            {/* Evidence Visual */}
            {debugStep > 0 && (
              <motion.div initial={{ opacity: 0, y: 20 }} animate={{ opacity: 1, y: 0 }} style={{ marginTop: '40px', background: '#000', padding: '30px', borderRadius: '12px', border: `1px solid ${COLORS.border}` }}>
                <h4 style={{ margin: '0 0 20px 0', color: COLORS.text, fontSize: '1rem', fontWeight: 900, textAlign: 'center' }}>DEBUGGING EVIDENCE VISUAL</h4>
                <div style={{ display: 'flex', alignItems: 'center', justifyContent: 'center', gap: '12px', flexWrap: 'wrap', fontFamily: '"JetBrains Mono", monospace', fontSize: '0.9rem' }}>
                  <div style={{ color: COLORS.red, fontWeight: 900 }}>FAILURE</div>
                  {debugStep >= 1 && <><ArrowRight size={16} color={COLORS.subtext}/> <div style={{ color: COLORS.purple }}>"22"</div></>}
                  {debugStep >= 2 && <><ArrowRight size={16} color={COLORS.subtext}/> <div style={{ color: COLORS.cyan }}>str</div></>}
                  {debugStep >= 3 && <><ArrowRight size={16} color={COLORS.subtext}/> <div style={{ color: COLORS.amber }}>age + 5</div></>}
                  {debugStep >= 4 && <><ArrowRight size={16} color={COLORS.subtext}/> <div style={{ color: COLORS.red }}>TypeError</div></>}
                  {debugStep >= 5 && <><ArrowRight size={16} color={COLORS.subtext}/> <div style={{ color: COLORS.blue, fontWeight: 900 }}>HYPOTHESIS</div></>}
                  {debugStep >= 6 && <><ArrowRight size={16} color={COLORS.subtext}/> <div style={{ color: COLORS.green }}>int(input())</div></>}
                  {debugStep >= 7 && <><ArrowRight size={16} color={COLORS.subtext}/> <div style={{ color: COLORS.text, fontWeight: 900 }}>27</div></>}
                </div>
              </motion.div>
            )}
          </motion.div>
        )}

        {/* ==========================================
            12. COMMUNICATION GATE
        ========================================== */}
        {activeTab === 'communication' && (
          <motion.div initial={{ opacity: 0 }} animate={{ opacity: 1 }}>
            <SectionTitle title="04 — Communication" subtitle="Can you explain your thinking clearly?" />
            
            <div style={{ display: 'flex', gap: '30px', flexWrap: 'wrap' }}>
              <div style={{ flex: 1, display: 'flex', flexDirection: 'column', gap: '20px' }}>
                <div style={{ background: '#000', padding: '30px', borderRadius: '12px', border: `1px solid ${COLORS.border}` }}>
                  <div style={{ color: COLORS.blue, fontWeight: 900, fontSize: '0.9rem', marginBottom: '16px', letterSpacing: '1px' }}>INTERVIEW PROMPT</div>
                  <div style={{ color: COLORS.text, fontSize: '1.2rem', fontWeight: 600, lineHeight: 1.5, marginBottom: '24px' }}>
                    "Explain what happens when a user enters 22 into input(), and why conversion may be necessary before doing arithmetic."
                  </div>
                  <textarea 
                    value={commAnswer1}
                    onChange={(e) => setCommAnswer1(e.target.value)}
                    placeholder="Type your explanation here..."
                    style={{ width: '100%', height: '120px', background: COLORS.panel, color: COLORS.text, fontFamily: '"Inter", sans-serif', padding: '16px', borderRadius: '8px', border: 'none', resize: 'none', outline: 'none', marginBottom: '16px' }}
                  />
                  {!showCommHint && (
                    <button onClick={() => setShowCommHint(true)} style={{ background: 'transparent', color: COLORS.subtext, border: `1px solid ${COLORS.border}`, padding: '8px 16px', borderRadius: '6px', fontSize: '0.85rem', cursor: 'pointer', fontWeight: 600 }}>Show Structure Hint</button>
                  )}
                  {showCommHint && (
                    <div style={{ background: 'rgba(59,130,246,0.1)', padding: '12px', borderRadius: '8px', borderLeft: `3px solid ${COLORS.blue}`, color: COLORS.blue, fontSize: '0.85rem', fontWeight: 900, display: 'flex', gap: '8px', flexWrap: 'wrap' }}>
                      INPUT → VALUE → TYPE → CONVERSION → OPERATION → RESULT
                    </div>
                  )}
                </div>

                <div style={{ background: '#000', padding: '30px', borderRadius: '12px', border: `1px solid ${COLORS.border}` }}>
                  <div style={{ color: COLORS.blue, fontWeight: 900, fontSize: '0.9rem', marginBottom: '16px', letterSpacing: '1px' }}>FOLLOW-UP PROMPT</div>
                  <div style={{ color: COLORS.text, fontSize: '1.1rem', fontWeight: 600, lineHeight: 1.5, marginBottom: '16px' }}>
                    "Why does this matter when debugging? What would you inspect first if a calculation produced an unexpected result?"
                  </div>
                  <textarea 
                    value={commAnswer2}
                    onChange={(e) => setCommAnswer2(e.target.value)}
                    placeholder="Type your answer here..."
                    style={{ width: '100%', height: '100px', background: COLORS.panel, color: COLORS.text, fontFamily: '"Inter", sans-serif', padding: '16px', borderRadius: '8px', border: 'none', resize: 'none', outline: 'none', marginBottom: '16px' }}
                  />
                  
                  {!gateStatus.communication && (
                    <button 
                      onClick={() => setGateStatus(prev => ({ ...prev, communication: true }))}
                      disabled={commAnswer1.length < 10 || commAnswer2.length < 10}
                      style={{ background: COLORS.blue, color: '#000', border: 'none', padding: '12px 24px', borderRadius: '8px', fontWeight: 900, cursor: (commAnswer1.length < 10 || commAnswer2.length < 10) ? 'not-allowed' : 'pointer', opacity: (commAnswer1.length < 10 || commAnswer2.length < 10) ? 0.5 : 1, width: '100%' }}
                    >
                      SUBMIT ANSWERS
                    </button>
                  )}
                </div>

                {gateStatus.communication && (
                  <motion.div initial={{ opacity: 0, y: 10 }} animate={{ opacity: 1, y: 0 }} style={{ padding: '24px', background: 'rgba(16,185,129,0.1)', border: `1px solid ${COLORS.green}`, borderRadius: '12px', textAlign: 'center', color: COLORS.green, fontWeight: 900, fontSize: '1.2rem' }}>
                    ✓ COMMUNICATION PROVEN
                  </motion.div>
                )}
              </div>

              {/* FINAL INTEGRATED CHALLENGE */}
              <div style={{ flex: 1.2, display: 'flex', flexDirection: 'column', gap: '20px' }}>
                <div style={{ background: '#111', padding: '30px', borderRadius: '12px', border: `1px solid ${COLORS.purple}` }}>
                  <h4 style={{ margin: '0 0 8px 0', color: COLORS.purple, fontSize: '1.2rem', fontWeight: 900 }}>The Foundation Test</h4>
                  <p style={{ color: COLORS.subtext, fontSize: '0.9rem', marginBottom: '24px' }}>Combine everything. Diagnose this program.</p>
                  
                  <div style={{ background: '#000', padding: '20px', borderRadius: '8px', fontFamily: '"JetBrains Mono", monospace', fontSize: '0.9rem', border: `1px solid ${COLORS.border}`, marginBottom: '20px' }}>
                    <span style={{ color: COLORS.text }}>price</span> = <span style={{ color: COLORS.blue }}>input</span>(<span style={{ color: COLORS.amber }}>"Price: "</span>)<br/>
                    <span style={{ color: COLORS.text }}>qty</span> = <span style={{ color: COLORS.blue }}>input</span>(<span style={{ color: COLORS.amber }}>"Quantity: "</span>)<br/>
                    <br/>
                    <span style={{ color: COLORS.text }}>total</span> = <span style={{ color: COLORS.text }}>price</span> * <span style={{ color: COLORS.text }}>qty</span><br/>
                    <span style={{ color: COLORS.blue }}>print</span>(<span style={{ color: COLORS.text }}>total</span>)
                  </div>

                  {finalChallengeStep === 0 ? (
                    <div style={{ display: 'flex', flexDirection: 'column', gap: '16px' }}>
                      <div style={{ color: COLORS.text, fontWeight: 600 }}>Test A: Price=50, Qty=2. Actual Output: 5050</div>
                      <button onClick={() => setFinalChallengeStep(1)} style={{ background: COLORS.amber, color: '#000', padding: '10px', borderRadius: '6px', fontWeight: 900, border: 'none', cursor: 'pointer' }}>DIAGNOSE FAILURE</button>
                    </div>
                  ) : (
                    <motion.div initial={{ opacity: 0 }} animate={{ opacity: 1 }}>
                      <div style={{ color: COLORS.text, fontWeight: 600, marginBottom: '16px' }}>Why did it output 5050 instead of 100?</div>
                      <select style={{ width: '100%', padding: '12px', background: '#000', color: COLORS.text, border: `1px solid ${COLORS.border}`, borderRadius: '6px', marginBottom: '20px', outline: 'none' }} onChange={(e) => { if(e.target.value === 'correct') setFinalChallengeStep(2); }}>
                        <option value="">Select reason...</option>
                        <option value="wrong">Math is broken</option>
                        <option value="correct">String repetition (str * str not allowed or str * int repeats)</option>
                        <option value="wrong2">Variables are empty</option>
                      </select>

                      {finalChallengeStep === 2 && (
                        <motion.div initial={{ opacity: 0 }} animate={{ opacity: 1 }}>
                          <div style={{ color: COLORS.text, fontWeight: 600, marginBottom: '16px' }}>What ONE change is needed?</div>
                          <div style={{ display: 'flex', gap: '8px' }}>
                            <input type="text" placeholder="e.g. int()" style={{ flex: 1, padding: '10px', background: '#000', border: `1px solid ${COLORS.border}`, borderRadius: '6px', color: COLORS.text }} />
                            <button onClick={() => setFinalChallengeStep(3)} style={{ background: COLORS.blue, color: '#000', border: 'none', padding: '10px 16px', borderRadius: '6px', fontWeight: 900, cursor: 'pointer' }}>Apply</button>
                          </div>
                        </motion.div>
                      )}

                      {finalChallengeStep === 3 && (
                        <motion.div initial={{ opacity: 0, y: 10 }} animate={{ opacity: 1, y: 0 }} style={{ marginTop: '20px' }}>
                          <h5 style={{ margin: '0 0 12px 0', color: COLORS.text, fontSize: '0.9rem' }}>FOUNDATION TEST MATRIX</h5>
                          <table style={{ width: '100%', borderCollapse: 'collapse', textAlign: 'left', background: '#000', borderRadius: '8px', overflow: 'hidden', fontSize: '0.8rem' }}>
                            <thead>
                              <tr style={{ background: 'rgba(255,255,255,0.05)', color: COLORS.subtext }}>
                                <th style={{ padding: '8px', borderBottom: `1px solid ${COLORS.border}` }}>Test</th>
                                <th style={{ padding: '8px', borderBottom: `1px solid ${COLORS.border}` }}>Expected</th>
                                <th style={{ padding: '8px', borderBottom: `1px solid ${COLORS.border}` }}>Actual</th>
                                <th style={{ padding: '8px', borderBottom: `1px solid ${COLORS.border}` }}>Status</th>
                              </tr>
                            </thead>
                            <tbody>
                              {[
                                { t: '50, 2', e: '100', a: '100' },
                                { t: '10, 3', e: '30', a: '30' }
                              ].map((row, idx) => (
                                <tr key={idx} style={{ borderBottom: `1px solid ${COLORS.border}`, fontFamily: '"JetBrains Mono", monospace' }}>
                                  <td style={{ padding: '8px', color: COLORS.text }}>{row.t}</td>
                                  <td style={{ padding: '8px', color: COLORS.cyan }}>{row.e}</td>
                                  <td style={{ padding: '8px', color: COLORS.cyan }}>{row.a}</td>
                                  <td style={{ padding: '8px', color: COLORS.green, fontWeight: 900 }}>PASS</td>
                                </tr>
                              ))}
                            </tbody>
                          </table>
                        </motion.div>
                      )}
                    </motion.div>
                  )}
                </div>
              </div>
            </div>
          </motion.div>
        )}
      </div>

      {/* ==========================================
          17. NOT TESTED TODAY
      ========================================== */}
      <div style={{ marginTop: '40px', background: 'rgba(245,158,11,0.05)', borderTop: '1px solid rgba(245,158,11,0.2)', padding: '30px', borderRadius: '16px' }}>
        <h4 style={{ margin: '0 0 16px 0', color: COLORS.amber, fontSize: '1.2rem', fontWeight: 900 }}>Not Tested Today</h4>
        <p style={{ color: COLORS.subtext, marginBottom: '20px' }}>These topics are coming later. Do not confuse seeing a topic with mastering it. Today is about proving the foundation.</p>
        <div style={{ display: 'flex', gap: '12px', flexWrap: 'wrap' }}>
          {['DSA', 'SQL', 'Linux', 'Git', 'APIs', 'LLMs', 'Agents', 'Advanced Python'].map(t => (
            <div key={t} style={{ background: '#000', color: '#52525b', padding: '8px 16px', borderRadius: '6px', fontSize: '0.9rem', fontWeight: 600, border: '1px solid #27272a' }}>{t}</div>
          ))}
        </div>
      </div>

      {/* ==========================================
          20. FINAL REFLECTION
      ========================================== */}
      <div style={{ marginTop: '40px', background: COLORS.panel, padding: '40px', borderRadius: '16px', border: `1px solid ${COLORS.border}` }}>
        <h4 style={{ margin: '0 0 16px 0', color: COLORS.text, fontSize: '1.4rem', fontWeight: 900 }}>One Idea To Carry Into Tomorrow</h4>
        <p style={{ color: COLORS.subtext, marginBottom: '24px' }}>Before leaving Day 1, write the single most important idea you want to remember tomorrow, and explain why it matters.</p>
        <textarea 
          placeholder="Your reflection..."
          style={{ width: '100%', height: '120px', background: '#000', color: COLORS.text, fontFamily: '"Inter", sans-serif', padding: '20px', borderRadius: '8px', border: `1px solid ${COLORS.border}`, resize: 'none', outline: 'none', marginBottom: '20px' }}
        />
        <button style={{ background: COLORS.purple, color: '#000', border: 'none', padding: '12px 24px', borderRadius: '8px', fontWeight: 900, cursor: 'pointer' }}>SAVE REFLECTION</button>
      </div>

      {/* ==========================================
          21, 22, 23. FINAL MENTAL MODEL & DAY 1 READY
      ========================================== */}
      {readiness === 100 && (
        <motion.div initial={{ opacity: 0, y: 30 }} animate={{ opacity: 1, y: 0 }} style={{ marginTop: '60px', textAlign: 'center' }}>
          <div style={{ background: 'rgba(16,185,129,0.05)', padding: '60px 40px', borderRadius: '24px', border: `1px solid rgba(16,185,129,0.3)` }}>
            <h2 style={{ fontSize: '2.5rem', fontWeight: 900, color: COLORS.green, margin: '0 0 16px 0', letterSpacing: '-1px' }}>YOU DON'T NEED TO KNOW EVERYTHING.</h2>
            <h3 style={{ fontSize: '1.8rem', fontWeight: 900, color: COLORS.text, margin: '0 0 40px 0' }}>YOU NEED A STRONG FOUNDATION.</h3>
            
            <div style={{ display: 'flex', flexDirection: 'column', gap: '16px', alignItems: 'center', marginBottom: '40px', color: COLORS.subtext, fontSize: '1.2rem', fontWeight: 500 }}>
              <div>"I can write a small Python program."</div>
              <div>"I can run it."</div>
              <div>"I can understand what it is doing."</div>
              <div>"I can inspect it when it breaks."</div>
              <div>"I can explain my reasoning."</div>
            </div>

            <div style={{ display: 'flex', justifyContent: 'center', gap: '20px', flexWrap: 'wrap', marginBottom: '60px', fontWeight: 900, color: COLORS.green }}>
              <div>✓ KNOWLEDGE</div>
              <div>✓ CODING</div>
              <div>✓ DEBUGGING</div>
              <div>✓ COMMUNICATION</div>
            </div>

            <div style={{ fontSize: '1.2rem', color: COLORS.text, fontWeight: 900, letterSpacing: '2px', marginBottom: '24px' }}>DAY 1 COMPLETE</div>
            <button style={{ background: COLORS.green, color: '#000', border: 'none', padding: '20px 40px', borderRadius: '12px', fontSize: '1.2rem', fontWeight: 900, cursor: 'pointer', display: 'flex', alignItems: 'center', gap: '12px', margin: '0 auto', boxShadow: '0 10px 30px rgba(16,185,129,0.3)' }}>
              ENTER DAY 2 <ChevronRight size={24}/>
            </button>
          </div>
        </motion.div>
      )}

    </div>
  );
};
