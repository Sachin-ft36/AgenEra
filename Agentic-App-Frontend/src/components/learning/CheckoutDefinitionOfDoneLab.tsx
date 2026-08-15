import React, { useState } from 'react';
import { motion, AnimatePresence } from 'framer-motion';
import { 
  CheckCircle2, AlertTriangle, ArrowRight, ArrowDown, XCircle, ChevronDown, ChevronRight,
  Terminal, ShieldCheck, Activity, Search, ShieldAlert, Cpu, ListChecks, HelpCircle
} from 'lucide-react';

const COLORS = {
  blue: '#3b82f6', // Inputs / values
  cyan: '#06b6d4', // Types / runtime
  green: '#10b981', // Success / verified
  amber: '#f59e0b', // Testing / calculation
  purple: '#a855f7', // Concept / workflow
  red: '#f43f5e', // Missing / bug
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

export const CheckoutDefinitionOfDoneLab = () => {
  const [expandedReq, setExpandedReq] = useState<number | null>(null);
  
  // States for final checklist
  const [checks, setChecks] = useState([false, false, false, false, false, false, false, false, false]);
  const verifiedCount = checks.filter(c => c).length;

  // Engineer Interview State
  const [interviewAnswer, setInterviewAnswer] = useState("");
  const [interviewSubmitted, setInterviewSubmitted] = useState(false);

  const toggleCheck = (index: number) => {
    const newChecks = [...checks];
    newChecks[index] = !newChecks[index];
    setChecks(newChecks);
  };

  const reqs = [
    { id: 1, title: 'ALL REQUIRED INPUTS WORK', status: 'INPUTS ACCEPTED' },
    { id: 2, title: 'NUMERIC INPUTS ARE CONVERTED INTENTIONALLY', status: 'TYPES VERIFIED' },
    { id: 3, title: 'SUBTOTAL IS CORRECT', status: 'SUBTOTAL VERIFIED' },
    { id: 4, title: 'DISCOUNT IS CORRECT', status: 'DISCOUNT VERIFIED' },
    { id: 5, title: 'FINAL TOTAL IS CORRECT', status: 'FINAL TOTAL VERIFIED' },
    { id: 6, title: 'OUTPUT IS CLEAR', status: 'OUTPUT VERIFIED' },
    { id: 7, title: 'MULTIPLE TEST CASES PASS', status: 'TEST COVERAGE COMPLETE' },
    { id: 8, title: 'TYPES CAN BE EXPLAINED', status: 'TYPE MODEL VERIFIED' },
    { id: 9, title: 'ONE CALCULATION CAN BE EXPLAINED', status: 'CALCULATION EXPLAINED' },
  ];

  return (
    <div style={{ maxWidth: '1000px', margin: '0 auto', fontFamily: '"Inter", sans-serif', color: COLORS.text, paddingBottom: '120px', zoom: 0.9 }}>
      
      {/* 1. SECTION HERO */}
      <div style={{ textAlign: 'center', marginBottom: '40px', paddingTop: '20px' }}>
        <div style={{ color: COLORS.subtext, fontSize: '0.85rem', fontWeight: 900, letterSpacing: '2px', marginBottom: '16px', textTransform: 'uppercase' }}>
          SECTION 08
        </div>
        <h1 style={{ fontSize: '3rem', fontWeight: 900, letterSpacing: '-1.5px', marginTop: 0, marginBottom: '24px', color: '#f8fafc', lineHeight: 1.1 }}>
          When Is Your Project <span style={{ color: COLORS.green }}>Actually Done?</span>
        </h1>
        <p style={{ fontSize: '1.25rem', color: COLORS.subtext, fontStyle: 'italic', maxWidth: '650px', margin: '0 auto', fontWeight: 500, marginBottom: '24px' }}>
          "Running successfully once is not the same as being finished."
        </p>
        <p style={{ fontSize: '1.1rem', color: COLORS.text, maxWidth: '700px', margin: '0 auto', lineHeight: 1.6, marginBottom: '40px' }}>
          A program is not done just because Python executes it without an error. You need evidence that the important inputs, calculations, outputs, and behaviors work correctly.
        </p>

        {/* Hero Pipeline */}
        <div style={{ display: 'flex', justifyContent: 'center', gap: '8px', flexWrap: 'wrap', opacity: 0.8 }}>
          {["BUILD", "RUN", "TEST", "DEBUG", "VERIFY", "EXPLAIN", "DONE"].map((st, i, arr) => (
            <React.Fragment key={st}>
              <div style={{ background: COLORS.panel, padding: '8px 16px', borderRadius: '8px', border: `1px solid ${COLORS.border}`, fontSize: '0.8rem', fontWeight: 900, letterSpacing: '1px', color: st === 'DONE' ? COLORS.green : COLORS.purple }}>
                {st}
              </div>
              {i < arr.length - 1 && <ArrowRight size={16} color={COLORS.subtext} style={{ alignSelf: 'center' }} />}
            </React.Fragment>
          ))}
        </div>
      </div>

      {/* 2. CURRENT PROBLEM: NOT DONE VS DONE */}
      <div style={{ display: 'flex', gap: '40px', flexWrap: 'wrap', marginBottom: '80px' }}>
        <div style={{ flex: 1, background: 'rgba(244,63,94,0.05)', borderRadius: '16px', border: `1px solid rgba(244,63,94,0.2)`, padding: '30px' }}>
          <div style={{ display: 'flex', alignItems: 'center', gap: '12px', color: COLORS.red, fontWeight: 900, letterSpacing: '1px', marginBottom: '24px' }}>
            <AlertTriangle size={20} /> NOT DONE YET
          </div>
          <div style={{ display: 'flex', flexDirection: 'column', gap: '12px' }}>
            <div style={{ display: 'flex', justifyContent: 'space-between', color: COLORS.text }}><span style={{ textDecoration: 'line-through' }}>Code runs once</span> <CheckCircle2 size={18} color={COLORS.green} /></div>
            <div style={{ color: COLORS.subtext, fontSize: '0.9rem', fontStyle: 'italic', marginBottom: '8px' }}>But:</div>
            <div style={{ display: 'flex', justifyContent: 'space-between', color: COLORS.subtext }}><span>Inputs not tested</span> <HelpCircle size={18} /></div>
            <div style={{ display: 'flex', justifyContent: 'space-between', color: COLORS.subtext }}><span>Calculations not verified</span> <HelpCircle size={18} /></div>
            <div style={{ display: 'flex', justifyContent: 'space-between', color: COLORS.subtext }}><span>Different cases not tested</span> <HelpCircle size={18} /></div>
            <div style={{ display: 'flex', justifyContent: 'space-between', color: COLORS.subtext }}><span>Bug behavior unknown</span> <HelpCircle size={18} /></div>
            <div style={{ display: 'flex', justifyContent: 'space-between', color: COLORS.subtext }}><span>Cannot explain calculation</span> <HelpCircle size={18} /></div>
          </div>
          <div style={{ marginTop: '32px', background: 'rgba(244,63,94,0.1)', color: COLORS.red, padding: '12px', borderRadius: '8px', textAlign: 'center', fontWeight: 900 }}>
            ⚠ NOT VERIFIED
          </div>
        </div>

        <div style={{ flex: 1, background: 'rgba(16,185,129,0.05)', borderRadius: '16px', border: `1px solid rgba(16,185,129,0.2)`, padding: '30px' }}>
          <div style={{ display: 'flex', alignItems: 'center', gap: '12px', color: COLORS.green, fontWeight: 900, letterSpacing: '1px', marginBottom: '24px' }}>
            <ShieldCheck size={20} /> DONE
          </div>
          <div style={{ display: 'flex', flexDirection: 'column', gap: '12px' }}>
            <div style={{ display: 'flex', justifyContent: 'space-between', color: COLORS.text }}><span>Program runs</span> <CheckCircle2 size={18} color={COLORS.green} /></div>
            <div style={{ display: 'flex', justifyContent: 'space-between', color: COLORS.text }}><span>Inputs tested</span> <CheckCircle2 size={18} color={COLORS.green} /></div>
            <div style={{ display: 'flex', justifyContent: 'space-between', color: COLORS.text }}><span>Calculations verified</span> <CheckCircle2 size={18} color={COLORS.green} /></div>
            <div style={{ display: 'flex', justifyContent: 'space-between', color: COLORS.text }}><span>Multiple cases pass</span> <CheckCircle2 size={18} color={COLORS.green} /></div>
            <div style={{ display: 'flex', justifyContent: 'space-between', color: COLORS.text }}><span>Important types understood</span> <CheckCircle2 size={18} color={COLORS.green} /></div>
            <div style={{ display: 'flex', justifyContent: 'space-between', color: COLORS.text }}><span>Calculation can be explained</span> <CheckCircle2 size={18} color={COLORS.green} /></div>
          </div>
          <div style={{ marginTop: '32px', background: 'rgba(16,185,129,0.1)', color: COLORS.green, padding: '12px', borderRadius: '8px', textAlign: 'center', fontWeight: 900 }}>
            ✓ VERIFIED
          </div>
        </div>
      </div>

      {/* 4. PROJECT QUALITY GATE */}
      <SectionTitle badge="VERIFICATION">Project Quality Gate</SectionTitle>
      
      <div style={{ background: COLORS.panel, borderRadius: '24px', border: `1px solid ${COLORS.border}`, padding: '40px', marginBottom: '80px', display: 'flex', gap: '40px', flexWrap: 'wrap' }}>
        
        {/* Quality Meter Sidebar */}
        <div style={{ flex: 1, minWidth: '250px' }}>
          <div style={{ color: COLORS.subtext, fontSize: '0.9rem', fontWeight: 900, letterSpacing: '1px', marginBottom: '16px' }}>OVERALL PROGRESS</div>
          <div style={{ fontSize: '1.5rem', fontWeight: 900, color: verifiedCount === 9 ? COLORS.green : COLORS.cyan, marginBottom: '16px' }}>
            {verifiedCount} / 9 requirements verified
          </div>
          <div style={{ width: '100%', height: '8px', background: COLORS.bg, borderRadius: '4px', overflow: 'hidden', marginBottom: '32px' }}>
            <motion.div animate={{ width: `${(verifiedCount / 9) * 100}%` }} style={{ height: '100%', background: verifiedCount === 9 ? COLORS.green : COLORS.cyan }} />
          </div>

          <div style={{ color: COLORS.subtext, fontSize: '0.9rem', fontWeight: 900, letterSpacing: '1px', marginBottom: '16px' }}>PROJECT STATUS</div>
          <div style={{ background: verifiedCount === 9 ? 'rgba(16,185,129,0.1)' : COLORS.bg, border: `1px solid ${verifiedCount === 9 ? COLORS.green : COLORS.border}`, color: verifiedCount === 9 ? COLORS.green : COLORS.subtext, padding: '16px', borderRadius: '12px', textAlign: 'center', fontWeight: 900, fontSize: '1.2rem' }}>
            {verifiedCount === 9 ? '✓ DONE' : 'NOT READY'}
          </div>
          {verifiedCount === 9 && (
            <div style={{ textAlign: 'center', color: COLORS.green, fontSize: '0.8rem', marginTop: '12px', fontWeight: 800 }}>
              VERIFIED AGAINST CURRENT REQUIREMENTS
            </div>
          )}
        </div>

        {/* Requirements Accordion */}
        <div style={{ flex: 2, minWidth: '350px', display: 'flex', flexDirection: 'column', gap: '12px' }}>
          <div style={{ color: COLORS.text, fontWeight: 900, fontSize: '1.2rem', marginBottom: '8px' }}>Requirements Checklist:</div>
          
          {reqs.map((req, i) => {
            const isExpanded = expandedReq === req.id;
            const isChecked = checks[i];

            return (
              <div key={req.id} style={{ background: COLORS.bg, borderRadius: '12px', border: `1px solid ${isChecked ? COLORS.green : COLORS.border}`, overflow: 'hidden' }}>
                <div 
                  style={{ padding: '16px 20px', display: 'flex', alignItems: 'center', gap: '16px', cursor: 'pointer', background: isExpanded ? 'rgba(255,255,255,0.02)' : 'transparent' }}
                  onClick={() => setExpandedReq(isExpanded ? null : req.id)}
                >
                  <button 
                    onClick={(e) => { e.stopPropagation(); toggleCheck(i); }} 
                    style={{ background: isChecked ? COLORS.green : 'transparent', border: `2px solid ${isChecked ? COLORS.green : COLORS.subtext}`, width: '24px', height: '24px', borderRadius: '6px', display: 'flex', alignItems: 'center', justifyContent: 'center', cursor: 'pointer' }}
                  >
                    {isChecked && <CheckCircle2 size={16} color="#000" />}
                  </button>
                  <div style={{ fontWeight: 800, color: isChecked ? COLORS.green : COLORS.text, flex: 1 }}>{req.id.toString().padStart(2, '0')} — {req.title}</div>
                  <div style={{ color: COLORS.subtext }}>
                    {isExpanded ? <ChevronDown size={20} /> : <ChevronRight size={20} />}
                  </div>
                </div>

                <AnimatePresence>
                  {isExpanded && (
                    <motion.div initial={{ height: 0, opacity: 0 }} animate={{ height: 'auto', opacity: 1 }} exit={{ height: 0, opacity: 0 }} style={{ overflow: 'hidden' }}>
                      <div style={{ padding: '24px', borderTop: `1px solid ${COLORS.border}`, background: 'rgba(0,0,0,0.2)' }}>
                        
                        {req.id === 1 && (
                          <div>
                            <div style={{ color: COLORS.subtext, marginBottom: '16px' }}>The program receives the information it needs before performing the calculation.</div>
                            <div style={{ display: 'flex', gap: '12px', flexWrap: 'wrap' }}>
                              <div style={{ background: COLORS.panel, padding: '12px 16px', borderRadius: '8px', border: `1px solid ${COLORS.border}` }}>
                                <div style={{ fontSize: '0.8rem', color: COLORS.subtext, fontWeight: 800 }}>PRICE</div>
                                <div style={{ fontFamily: '"JetBrains Mono", monospace', fontWeight: 900, color: COLORS.blue }}>[ 299 ]</div>
                              </div>
                              <div style={{ background: COLORS.panel, padding: '12px 16px', borderRadius: '8px', border: `1px solid ${COLORS.border}` }}>
                                <div style={{ fontSize: '0.8rem', color: COLORS.subtext, fontWeight: 800 }}>QUANTITY</div>
                                <div style={{ fontFamily: '"JetBrains Mono", monospace', fontWeight: 900, color: COLORS.blue }}>[ 2 ]</div>
                              </div>
                              <div style={{ background: COLORS.panel, padding: '12px 16px', borderRadius: '8px', border: `1px solid ${COLORS.border}` }}>
                                <div style={{ fontSize: '0.8rem', color: COLORS.subtext, fontWeight: 800 }}>DISCOUNT</div>
                                <div style={{ fontFamily: '"JetBrains Mono", monospace', fontWeight: 900, color: COLORS.blue }}>[ 10 ]</div>
                              </div>
                            </div>
                          </div>
                        )}

                        {req.id === 2 && (
                          <div>
                            <div style={{ color: COLORS.subtext, marginBottom: '16px' }}>User input arrives as text. The program deliberately converts it into the numeric type required by the calculation.</div>
                            <div style={{ display: 'flex', gap: '24px', flexWrap: 'wrap' }}>
                              <div style={{ display: 'flex', flexDirection: 'column', gap: '8px', alignItems: 'center' }}>
                                <div style={{ fontWeight: 800 }}>Price</div>
                                <div style={{ fontFamily: '"JetBrains Mono", monospace', color: COLORS.blue, fontWeight: 900 }}>"299"</div>
                                <div style={{ fontSize: '0.8rem', color: COLORS.subtext }}>str</div>
                                <ArrowDown size={16} />
                                <div style={{ fontFamily: '"JetBrains Mono", monospace', color: COLORS.purple }}>float()</div>
                                <ArrowDown size={16} />
                                <div style={{ fontFamily: '"JetBrains Mono", monospace', color: COLORS.cyan, fontWeight: 900 }}>299.0</div>
                                <div style={{ fontSize: '0.8rem', color: COLORS.subtext }}>float</div>
                              </div>
                              {/* Quantity and Discount omitted for brevity in preview, but conceptually the same */}
                              <div style={{ display: 'flex', flexDirection: 'column', gap: '8px', alignItems: 'center' }}>
                                <div style={{ fontWeight: 800 }}>Quantity</div>
                                <div style={{ fontFamily: '"JetBrains Mono", monospace', color: COLORS.blue, fontWeight: 900 }}>"2"</div>
                                <div style={{ fontSize: '0.8rem', color: COLORS.subtext }}>str</div>
                                <ArrowDown size={16} />
                                <div style={{ fontFamily: '"JetBrains Mono", monospace', color: COLORS.purple }}>int()</div>
                                <ArrowDown size={16} />
                                <div style={{ fontFamily: '"JetBrains Mono", monospace', color: COLORS.cyan, fontWeight: 900 }}>2</div>
                                <div style={{ fontSize: '0.8rem', color: COLORS.subtext }}>int</div>
                              </div>
                            </div>
                          </div>
                        )}

                        {req.id === 3 && (
                          <div>
                            <div style={{ display: 'flex', alignItems: 'center', gap: '16px', fontFamily: '"JetBrains Mono", monospace', fontSize: '1.2rem', fontWeight: 900, marginBottom: '16px' }}>
                              <span style={{ color: COLORS.subtext }}>Price:</span> <span style={{ color: COLORS.cyan }}>299.00</span>
                              <span style={{ color: COLORS.subtext }}>×</span>
                              <span style={{ color: COLORS.subtext }}>Qty:</span> <span style={{ color: COLORS.cyan }}>2</span>
                              <ArrowRight />
                              <span style={{ color: COLORS.amber }}>598.00</span>
                            </div>
                            <div style={{ background: '#000', padding: '12px', borderRadius: '8px', fontFamily: '"JetBrains Mono", monospace', color: COLORS.subtext }}>
                              subtotal = price * quantity
                            </div>
                          </div>
                        )}

                        {req.id === 4 && (
                          <div>
                            <div style={{ color: COLORS.subtext, marginBottom: '16px' }}>The discount amount is calculated from the subtotal and the discount percentage.</div>
                            <div style={{ display: 'flex', alignItems: 'center', gap: '16px', fontFamily: '"JetBrains Mono", monospace', fontSize: '1.2rem', fontWeight: 900 }}>
                              <span style={{ color: COLORS.amber }}>598</span>
                              <span style={{ color: COLORS.subtext }}>×</span>
                              <span style={{ color: COLORS.cyan }}>10</span>
                              <span style={{ color: COLORS.subtext }}>/ 100</span>
                              <ArrowRight />
                              <span style={{ color: COLORS.amber }}>59.80</span>
                            </div>
                          </div>
                        )}

                        {req.id === 5 && (
                          <div>
                            <div style={{ display: 'flex', alignItems: 'center', gap: '16px', fontFamily: '"JetBrains Mono", monospace', fontSize: '1.2rem', fontWeight: 900, marginBottom: '16px' }}>
                              <span style={{ color: COLORS.amber }}>598.00</span>
                              <span style={{ color: COLORS.subtext }}>−</span>
                              <span style={{ color: COLORS.amber }}>59.80</span>
                              <ArrowRight />
                              <span style={{ color: COLORS.green }}>538.20</span>
                            </div>
                            <div style={{ background: '#000', padding: '12px', borderRadius: '8px', fontFamily: '"JetBrains Mono", monospace', color: COLORS.subtext }}>
                              final_total = subtotal - discount_amount
                            </div>
                          </div>
                        )}

                        {req.id === 6 && (
                          <div>
                            <div style={{ color: COLORS.subtext, marginBottom: '16px' }}>The program doesn't just calculate the answer. It communicates the result.</div>
                            <div style={{ background: '#000', padding: '24px', borderRadius: '12px', fontFamily: '"JetBrains Mono", monospace', fontSize: '0.9rem', color: COLORS.text }}>
                              <div style={{ color: COLORS.subtext, textAlign: 'center', borderBottom: `1px dashed ${COLORS.subtext}`, paddingBottom: '12px', marginBottom: '12px' }}>PYTHON STORE</div>
                              <div style={{ display: 'flex', justifyContent: 'space-between' }}><span>Subtotal</span><span>₹598.00</span></div>
                              <div style={{ display: 'flex', justifyContent: 'space-between' }}><span>Discount</span><span>-₹59.80</span></div>
                              <div style={{ borderTop: `1px dashed ${COLORS.subtext}`, paddingTop: '12px', marginTop: '12px', display: 'flex', justifyContent: 'space-between', color: COLORS.green }}><span>Final Total</span><span>₹538.20</span></div>
                            </div>
                          </div>
                        )}

                        {req.id === 7 && (
                          <div>
                            <div style={{ color: COLORS.subtext, marginBottom: '16px' }}>One successful run is not enough. We tested different realistic inputs.</div>
                            <div style={{ background: '#000', padding: '16px', borderRadius: '12px', fontFamily: '"JetBrains Mono", monospace', fontSize: '0.9rem' }}>
                              <div style={{ display: 'grid', gridTemplateColumns: '1fr 1fr 1fr 1fr', borderBottom: `1px solid ${COLORS.border}`, paddingBottom: '8px', color: COLORS.subtext }}>
                                <div>TEST</div><div>EXPECTED</div><div>ACTUAL</div><div>STATUS</div>
                              </div>
                              <div style={{ display: 'grid', gridTemplateColumns: '1fr 1fr 1fr 1fr', padding: '8px 0', borderBottom: `1px solid ${COLORS.border}` }}>
                                <div>Notebook</div><div>₹538.20</div><div>₹538.20</div><div style={{ color: COLORS.green }}>✓</div>
                              </div>
                              <div style={{ display: 'grid', gridTemplateColumns: '1fr 1fr 1fr 1fr', padding: '8px 0', borderBottom: `1px solid ${COLORS.border}` }}>
                                <div>Pen</div><div>₹50.00</div><div>₹50.00</div><div style={{ color: COLORS.green }}>✓</div>
                              </div>
                              <div style={{ display: 'grid', gridTemplateColumns: '1fr 1fr 1fr 1fr', padding: '8px 0' }}>
                                <div>Bag</div><div>₹849.99</div><div>₹849.99</div><div style={{ color: COLORS.green }}>✓</div>
                              </div>
                            </div>
                            <div style={{ marginTop: '16px', color: COLORS.green, fontWeight: 900 }}>3 / 3 TEST CASES PASSED</div>
                          </div>
                        )}

                        {req.id === 8 && (
                          <div>
                            <div style={{ color: COLORS.subtext, marginBottom: '16px' }}>Why does each value have the type it does?</div>
                            <div style={{ display: 'flex', gap: '24px', flexWrap: 'wrap' }}>
                              <div style={{ display: 'flex', flexDirection: 'column', alignItems: 'center', gap: '8px' }}>
                                <div style={{ fontFamily: '"JetBrains Mono", monospace', fontSize: '1.2rem', fontWeight: 900 }}>299.0</div>
                                <ArrowDown size={16} color={COLORS.subtext}/>
                                <div style={{ color: COLORS.cyan, fontWeight: 900 }}>float</div>
                              </div>
                              <div style={{ display: 'flex', flexDirection: 'column', alignItems: 'center', gap: '8px' }}>
                                <div style={{ fontFamily: '"JetBrains Mono", monospace', fontSize: '1.2rem', fontWeight: 900 }}>2</div>
                                <ArrowDown size={16} color={COLORS.subtext}/>
                                <div style={{ color: COLORS.cyan, fontWeight: 900 }}>int</div>
                              </div>
                              <div style={{ display: 'flex', flexDirection: 'column', alignItems: 'center', gap: '8px' }}>
                                <div style={{ fontFamily: '"JetBrains Mono", monospace', fontSize: '1.2rem', fontWeight: 900 }}>"Notebook"</div>
                                <ArrowDown size={16} color={COLORS.subtext}/>
                                <div style={{ color: COLORS.blue, fontWeight: 900 }}>str</div>
                              </div>
                            </div>
                          </div>
                        )}

                        {req.id === 9 && (
                          <div>
                            <div style={{ background: '#000', padding: '12px', borderRadius: '8px', fontFamily: '"JetBrains Mono", monospace', color: COLORS.text, marginBottom: '16px' }}>
                              subtotal = price * quantity
                            </div>
                            <div style={{ display: 'flex', alignItems: 'center', gap: '16px', fontFamily: '"JetBrains Mono", monospace', fontSize: '1.2rem', fontWeight: 900, marginBottom: '16px' }}>
                              <div style={{ textAlign: 'center' }}><span style={{ color: COLORS.subtext, fontSize: '0.8rem' }}>price</span><br/>299.0</div>
                              <span style={{ color: COLORS.subtext }}>×</span>
                              <div style={{ textAlign: 'center' }}><span style={{ color: COLORS.subtext, fontSize: '0.8rem' }}>quantity</span><br/>2</div>
                              <ArrowRight />
                              <span style={{ color: COLORS.amber }}>598.0</span>
                            </div>
                            <div style={{ color: COLORS.subtext }}>"The program multiplies the numeric price by the quantity and stores the result in subtotal."</div>
                          </div>
                        )}

                        <div style={{ marginTop: '24px', display: 'flex', justifyContent: 'flex-end' }}>
                          <div style={{ color: COLORS.green, fontWeight: 900, display: 'flex', alignItems: 'center', gap: '8px' }}>
                            ✓ {req.status}
                          </div>
                        </div>

                      </div>
                    </motion.div>
                  )}
                </AnimatePresence>
              </div>
            );
          })}
        </div>
      </div>

      {/* 15. DONE DOES NOT MEAN */}
      <div style={{ display: 'flex', gap: '40px', flexWrap: 'wrap', marginBottom: '80px' }}>
        <div style={{ flex: 1, background: COLORS.panel, borderRadius: '16px', border: `1px solid ${COLORS.border}`, padding: '30px' }}>
          <div style={{ color: COLORS.text, fontWeight: 900, fontSize: '1.2rem', marginBottom: '24px' }}>DONE DOES NOT MEAN:</div>
          <div style={{ display: 'flex', flexDirection: 'column', gap: '12px', color: COLORS.subtext }}>
            <div style={{ display: 'flex', gap: '12px' }}><XCircle color={COLORS.red} size={20} style={{ flexShrink: 0 }} /> No bugs can ever exist.</div>
            <div style={{ display: 'flex', gap: '12px' }}><XCircle color={COLORS.red} size={20} style={{ flexShrink: 0 }} /> The program handles every possible input.</div>
            <div style={{ display: 'flex', gap: '12px' }}><XCircle color={COLORS.red} size={20} style={{ flexShrink: 0 }} /> The code is production-ready.</div>
            <div style={{ display: 'flex', gap: '12px' }}><XCircle color={COLORS.red} size={20} style={{ flexShrink: 0 }} /> Error handling is complete.</div>
          </div>
        </div>

        <div style={{ flex: 1, background: 'rgba(16,185,129,0.05)', borderRadius: '16px', border: `1px solid rgba(16,185,129,0.2)`, padding: '30px' }}>
          <div style={{ color: COLORS.green, fontWeight: 900, fontSize: '1.2rem', marginBottom: '24px' }}>DONE FOR THIS LESSON MEANS:</div>
          <div style={{ display: 'flex', flexDirection: 'column', gap: '12px', color: COLORS.text }}>
            <div style={{ display: 'flex', gap: '12px' }}><CheckCircle2 color={COLORS.green} size={20} style={{ flexShrink: 0 }} /> Required behavior works.</div>
            <div style={{ display: 'flex', gap: '12px' }}><CheckCircle2 color={COLORS.green} size={20} style={{ flexShrink: 0 }} /> Important calculations are verified.</div>
            <div style={{ display: 'flex', gap: '12px' }}><CheckCircle2 color={COLORS.green} size={20} style={{ flexShrink: 0 }} /> Current test cases pass.</div>
            <div style={{ display: 'flex', gap: '12px' }}><CheckCircle2 color={COLORS.green} size={20} style={{ flexShrink: 0 }} /> Important value types are understood.</div>
            <div style={{ display: 'flex', gap: '12px' }}><CheckCircle2 color={COLORS.green} size={20} style={{ flexShrink: 0 }} /> The student can explain the core calculation.</div>
          </div>
        </div>
      </div>

      {/* 19. FINAL MINI INTERVIEW QUESTION */}
      <SectionTitle badge="ENGINEER CHECK">Final Interview</SectionTitle>
      <div style={{ background: COLORS.panel, borderRadius: '24px', border: `1px solid ${COLORS.border}`, padding: '40px', marginBottom: '80px' }}>
        <p style={{ fontSize: '1.2rem', color: COLORS.text, fontWeight: 800, marginBottom: '24px', fontStyle: 'italic' }}>
          "If someone asks you: 'How do you know your checkout program works?' What would you say?"
        </p>
        <textarea 
          value={interviewAnswer}
          onChange={(e) => setInterviewAnswer(e.target.value)}
          disabled={interviewSubmitted}
          placeholder="I know it works because I..."
          style={{ width: '100%', height: '120px', background: COLORS.bg, border: `1px solid ${COLORS.border}`, color: COLORS.text, padding: '16px', borderRadius: '12px', fontFamily: '"Inter", sans-serif', fontSize: '1.1rem', marginBottom: '24px', resize: 'vertical' }}
        />
        <div style={{ display: 'flex', justifyContent: 'space-between', alignItems: 'center' }}>
          <div style={{ color: COLORS.subtext, fontSize: '0.9rem' }}>Think about: building, testing, verifying calculations, and tracing data.</div>
          <button 
            onClick={() => setInterviewSubmitted(true)}
            disabled={interviewSubmitted || interviewAnswer.length < 10}
            style={{ background: interviewSubmitted ? 'rgba(16,185,129,0.1)' : COLORS.purple, color: interviewSubmitted ? COLORS.green : '#fff', padding: '12px 24px', border: `1px solid ${interviewSubmitted ? COLORS.green : 'transparent'}`, borderRadius: '8px', fontWeight: 900, cursor: interviewSubmitted || interviewAnswer.length < 10 ? 'not-allowed' : 'pointer', display: 'flex', alignItems: 'center', gap: '8px' }}
          >
            {interviewSubmitted ? <><CheckCircle2 /> SUBMITTED</> : 'SUBMIT ANSWER'}
          </button>
        </div>
      </div>

      {/* 21. FINAL ENGINEERING PRINCIPLE */}
      <div style={{ background: '#000', borderRadius: '24px', border: `1px solid ${COLORS.border}`, padding: '60px 40px', textAlign: 'center' }}>
        <h2 style={{ fontSize: '2.5rem', fontWeight: 900, color: COLORS.text, marginBottom: '24px' }}>
          DONE IS A VERIFICATION STATE, <span style={{ color: COLORS.purple }}>NOT A FEELING.</span>
        </h2>
        <p style={{ fontSize: '1.2rem', color: COLORS.subtext, marginBottom: '40px' }}>
          You don't decide that the program works because it looks right. You gather evidence.
        </p>
        
        <div style={{ display: 'flex', justifyContent: 'center', gap: '16px', flexWrap: 'wrap', marginBottom: '40px' }}>
          {["CODE", "EXECUTION", "TESTS", "RESULTS", "COMPARISON", "VERIFICATION", "DONE"].map((step, i, arr) => (
            <React.Fragment key={step}>
              <div style={{ background: COLORS.panel, padding: '12px 24px', borderRadius: '8px', border: `1px solid ${COLORS.border}`, fontSize: '1rem', fontWeight: 900, color: step === 'DONE' ? COLORS.green : COLORS.text }}>
                {step}
              </div>
              {i < arr.length - 1 && <ArrowDown size={24} color={COLORS.subtext} style={{ alignSelf: 'center', transform: 'rotate(-90deg)' }} />}
            </React.Fragment>
          ))}
        </div>

        <div style={{ color: COLORS.text, fontSize: '1.2rem', fontWeight: 800, marginTop: '32px' }}>
          A PROGRAM IS DONE FOR THIS LESSON WHEN ITS REQUIRED BEHAVIOR HAS BEEN BUILT, TESTED, VERIFIED, AND EXPLAINED.
        </div>
      </div>

    </div>
  );
};
