import React, { useState } from 'react';
import { motion, AnimatePresence } from 'framer-motion';
import { 
  Terminal as TerminalIcon, Play, AlertTriangle, ArrowRight, ArrowDown, CheckCircle2, 
  Settings, Layers, Database, HelpCircle, XCircle, ChevronDown, ChevronRight, Activity, Bug, TestTube
} from 'lucide-react';

const COLORS = {
  blue: '#3b82f6', // Input / values
  cyan: '#06b6d4', // Type conversion / runtime
  green: '#10b981', // Success
  amber: '#f59e0b', // Calculation / prediction
  purple: '#a855f7', // Concept / workflow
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

type TestData = {
  id: string;
  title: string;
  scenario: string;
  product: string;
  price: string;
  qty: string;
  discount: string;
  expected: string;
  explanation?: string;
  isBug?: boolean;
};

const TESTS: TestData[] = [
  { id: 'T1', title: 'TEST 01 — NORMAL PURCHASE', scenario: 'A customer buys 2 notebooks with a 10% discount.', product: 'Notebook', price: '299', qty: '2', discount: '10', expected: '538.20' },
  { id: 'T2', title: 'TEST 02 — DECIMAL PRICE', scenario: 'A customer buys 4 pens priced at ₹12.50 each with no discount.', product: 'Pen', price: '12.50', qty: '4', discount: '0', expected: '50.00', explanation: 'This test proves that the program handles decimal prices.' },
  { id: 'T3', title: 'TEST 03 — DISCOUNT CALCULATION', scenario: 'A customer buys 1 bag for 999.99 with a 15% discount.', product: 'Bag', price: '999.99', qty: '1', discount: '15', expected: '849.99' },
  { id: 'T4', title: 'TEST 04 — NO DISCOUNT', scenario: 'Testing when the discount is mathematically 0.', product: 'Book', price: '500', qty: '3', discount: '0', expected: '1500.00', explanation: 'A zero discount should leave the subtotal unchanged.' },
  { id: 'T5', title: 'TEST 05 — LARGE QUANTITY', scenario: 'Testing behavior with larger multipliers.', product: 'Pencil', price: '25', qty: '20', discount: '5', expected: '475.00', explanation: 'This proves the program is not accidentally working only for quantity 1 or 2.' },
  { id: 'TB', title: 'TEST 06 — REGRESSION BUG (CHALLENGE)', scenario: 'A broken version of the checkout system where discount is applied incorrectly.', product: 'Course', price: '49.50', qty: '2', discount: '10', expected: '89.10', isBug: true },
];

export const CheckoutTestMatrixLab = () => {
  // State for each test
  const [expandedTest, setExpandedTest] = useState<string | null>(null);
  const [predictions, setPredictions] = useState<Record<string, string>>({});
  const [runSteps, setRunSteps] = useState<Record<string, number>>({});
  const [debugAnswer, setDebugAnswer] = useState<string | null>(null);
  
  // Custom test
  const [cp, setCp] = useState("");
  const [cq, setCq] = useState("");
  const [cd, setCd] = useState("");
  const [cPred, setCpred] = useState("");
  const [cRun, setCRun] = useState(-1);

  // Computed totals for custom test
  const cPrice = parseFloat(cp) || 0;
  const cQty = parseInt(cq) || 0;
  const cDisc = parseFloat(cd) || 0;
  const cSub = cPrice * cQty;
  const cDiscAmt = (cSub * cDisc) / 100;
  const cTotal = cSub - cDiscAmt;

  const getStatus = (test: TestData) => {
    const step = runSteps[test.id] || -1;
    if (step < 6) return 'WAITING';
    if (test.isBug && debugAnswer !== 'C') return 'FAIL';
    return 'PASS';
  };

  const completedCount = TESTS.filter(t => !t.isBug && getStatus(t) === 'PASS').length;

  const runTest = (id: string) => {
    setRunSteps(prev => ({ ...prev, [id]: 0 }));
    setTimeout(() => setRunSteps(prev => ({ ...prev, [id]: 1 })), 800);
    setTimeout(() => setRunSteps(prev => ({ ...prev, [id]: 2 })), 1600);
    setTimeout(() => setRunSteps(prev => ({ ...prev, [id]: 3 })), 2400);
    setTimeout(() => setRunSteps(prev => ({ ...prev, [id]: 4 })), 3200);
    setTimeout(() => setRunSteps(prev => ({ ...prev, [id]: 5 })), 4000);
    setTimeout(() => setRunSteps(prev => ({ ...prev, [id]: 6 })), 4800);
  };

  const renderTestDetails = (test: TestData) => {
    const pred = predictions[test.id] || "";
    const step = runSteps[test.id] || -1;
    const isRunning = step > -1 && step < 6;
    const isFinished = step >= 6;
    
    // Simulate calc
    const p = parseFloat(test.price);
    const q = parseInt(test.qty);
    const d = parseFloat(test.discount);
    const sub = p * q;
    // bug simulation logic:
    const discAmt = test.isBug && debugAnswer !== 'C' ? sub * d : (sub * d) / 100;
    const total = sub - discAmt;

    const actualStr = total.toFixed(2);
    const pass = test.expected === actualStr;

    return (
      <div style={{ background: COLORS.bg, padding: '30px', borderTop: `1px solid ${COLORS.border}`, display: 'flex', flexDirection: 'column', gap: '40px' }}>
        
        {/* Input & Predict Phase */}
        <div style={{ display: 'flex', gap: '40px', flexWrap: 'wrap' }}>
          <div style={{ flex: 1, minWidth: '250px' }}>
            <div style={{ fontSize: '0.8rem', color: COLORS.subtext, fontWeight: 800, marginBottom: '16px' }}>SCENARIO</div>
            <div style={{ fontSize: '1.1rem', marginBottom: '24px' }}>{test.scenario}</div>
            
            <div style={{ display: 'flex', flexDirection: 'column', gap: '12px', background: COLORS.panel, padding: '20px', borderRadius: '12px', border: `1px solid ${COLORS.border}` }}>
              <div style={{ display: 'flex', justifyContent: 'space-between' }}>
                <span style={{ color: COLORS.subtext, fontWeight: 800 }}>Price:</span>
                <span style={{ fontFamily: '"JetBrains Mono", monospace', fontWeight: 900 }}>{test.price}</span>
              </div>
              <div style={{ display: 'flex', justifyContent: 'space-between' }}>
                <span style={{ color: COLORS.subtext, fontWeight: 800 }}>Quantity:</span>
                <span style={{ fontFamily: '"JetBrains Mono", monospace', fontWeight: 900 }}>{test.qty}</span>
              </div>
              <div style={{ display: 'flex', justifyContent: 'space-between' }}>
                <span style={{ color: COLORS.subtext, fontWeight: 800 }}>Discount:</span>
                <span style={{ fontFamily: '"JetBrains Mono", monospace', fontWeight: 900 }}>{test.discount}%</span>
              </div>
            </div>
          </div>
          
          <div style={{ flex: 1, minWidth: '250px', display: 'flex', flexDirection: 'column', gap: '20px' }}>
            <div style={{ fontSize: '0.8rem', color: COLORS.subtext, fontWeight: 800 }}>PREDICT FINAL TOTAL</div>
            <div style={{ display: 'flex', alignItems: 'center', gap: '12px' }}>
              <span style={{ color: COLORS.amber, fontWeight: 900, fontSize: '1.5rem' }}>₹</span>
              <input 
                disabled={isRunning || isFinished}
                value={pred} 
                onChange={e => setPredictions(prev => ({...prev, [test.id]: e.target.value}))}
                style={{ background: COLORS.panel, border: `2px solid ${COLORS.amber}`, color: COLORS.text, padding: '12px 16px', borderRadius: '8px', width: '100%', fontFamily: '"JetBrains Mono", monospace', fontSize: '1.5rem', fontWeight: 900 }} 
                placeholder="0.00" 
              />
            </div>
            
            <button 
              onClick={() => runTest(test.id)} 
              disabled={isRunning || !pred}
              style={{ width: '100%', padding: '16px', background: isRunning || !pred ? COLORS.panel : COLORS.purple, color: isRunning || !pred ? COLORS.subtext : '#fff', border: 'none', borderRadius: '8px', fontSize: '1.1rem', fontWeight: 900, cursor: isRunning || !pred ? 'not-allowed' : 'pointer', display: 'flex', alignItems: 'center', justifyContent: 'center', gap: '8px' }}
            >
              <Play fill={isRunning || !pred ? COLORS.subtext : "#fff"} size={18} /> 
              {isRunning ? 'RUNNING...' : 'RUN TEST'}
            </button>
          </div>
        </div>

        {/* Execution Trace */}
        <AnimatePresence>
          {step >= 0 && (
            <motion.div initial={{ opacity: 0, height: 0 }} animate={{ opacity: 1, height: 'auto' }}>
              <div style={{ height: '1px', background: COLORS.border, margin: '20px 0' }} />
              <div style={{ fontSize: '0.8rem', color: COLORS.subtext, fontWeight: 800, marginBottom: '24px' }}>PROGRAM EXECUTION</div>
              
              <div style={{ display: 'flex', gap: '40px', flexWrap: 'wrap' }}>
                <div style={{ flex: 1, minWidth: '200px', display: 'flex', flexDirection: 'column', gap: '16px' }}>
                  {step >= 1 && (
                    <motion.div initial={{ opacity: 0, x: -20 }} animate={{ opacity: 1, x: 0 }} style={{ display: 'flex', alignItems: 'center', gap: '16px', fontFamily: '"JetBrains Mono", monospace', fontWeight: 800 }}>
                      <span style={{ color: COLORS.blue }}>"{test.price}"</span> <ArrowRight size={16} color={COLORS.subtext}/> <span style={{ color: COLORS.cyan }}>float()</span> <ArrowRight size={16} color={COLORS.subtext}/> <span style={{ color: COLORS.cyan }}>{p.toFixed(2)}</span>
                    </motion.div>
                  )}
                  {step >= 2 && (
                    <motion.div initial={{ opacity: 0, x: -20 }} animate={{ opacity: 1, x: 0 }} style={{ display: 'flex', alignItems: 'center', gap: '16px', fontFamily: '"JetBrains Mono", monospace', fontWeight: 800 }}>
                      <span style={{ color: COLORS.blue }}>"{test.qty}"</span> <ArrowRight size={16} color={COLORS.subtext}/> <span style={{ color: COLORS.cyan }}>int()</span> <ArrowRight size={16} color={COLORS.subtext}/> <span style={{ color: COLORS.cyan }}>{q}</span>
                    </motion.div>
                  )}
                  {step >= 3 && (
                    <motion.div initial={{ opacity: 0, x: -20 }} animate={{ opacity: 1, x: 0 }} style={{ display: 'flex', alignItems: 'center', gap: '16px', fontFamily: '"JetBrains Mono", monospace', fontWeight: 800 }}>
                      <span style={{ color: COLORS.blue }}>"{test.discount}"</span> <ArrowRight size={16} color={COLORS.subtext}/> <span style={{ color: COLORS.cyan }}>float()</span> <ArrowRight size={16} color={COLORS.subtext}/> <span style={{ color: COLORS.cyan }}>{d.toFixed(1)}</span>
                    </motion.div>
                  )}
                </div>

                <div style={{ flex: 1.5, minWidth: '250px', display: 'flex', flexDirection: 'column', gap: '20px' }}>
                  {step >= 4 && (
                    <motion.div initial={{ opacity: 0, y: 10 }} animate={{ opacity: 1, y: 0 }} style={{ display: 'flex', justifyContent: 'space-between', fontFamily: '"JetBrains Mono", monospace', fontSize: '1.2rem', fontWeight: 900 }}>
                      <span style={{ color: COLORS.subtext }}>{p} × {q}</span>
                      <span style={{ color: COLORS.amber }}>{sub.toFixed(2)}</span>
                    </motion.div>
                  )}
                  {step >= 5 && (
                    <motion.div initial={{ opacity: 0, y: 10 }} animate={{ opacity: 1, y: 0 }} style={{ display: 'flex', justifyContent: 'space-between', fontFamily: '"JetBrains Mono", monospace', fontSize: '1.2rem', fontWeight: 900 }}>
                      <span style={{ color: test.isBug && debugAnswer !== 'C' ? COLORS.red : COLORS.subtext }}>
                        {sub.toFixed(2)} × {d} {test.isBug && debugAnswer !== 'C' ? '' : '/ 100'}
                      </span>
                      <span style={{ color: COLORS.amber }}>{discAmt.toFixed(2)}</span>
                    </motion.div>
                  )}
                  {step >= 6 && (
                    <motion.div initial={{ opacity: 0, y: 10 }} animate={{ opacity: 1, y: 0 }} style={{ display: 'flex', justifyContent: 'space-between', fontFamily: '"JetBrains Mono", monospace', fontSize: '1.5rem', fontWeight: 900, borderTop: `1px solid ${COLORS.border}`, paddingTop: '16px' }}>
                      <span style={{ color: COLORS.subtext }}>{sub.toFixed(2)} − {discAmt.toFixed(2)}</span>
                      <span style={{ color: pass ? COLORS.green : COLORS.red }}>{actualStr}</span>
                    </motion.div>
                  )}
                </div>
              </div>
            </motion.div>
          )}
        </AnimatePresence>

        {/* Comparison & Pass/Fail */}
        <AnimatePresence>
          {isFinished && (
            <motion.div initial={{ opacity: 0, y: 20 }} animate={{ opacity: 1, y: 0 }} style={{ marginTop: '20px' }}>
              <div style={{ display: 'flex', gap: '20px', flexWrap: 'wrap' }}>
                <div style={{ flex: 1, background: COLORS.panel, borderRadius: '12px', border: `1px solid ${COLORS.border}`, padding: '24px', display: 'flex', flexDirection: 'column', alignItems: 'center' }}>
                  <div style={{ fontSize: '0.8rem', color: COLORS.subtext, fontWeight: 800, marginBottom: '12px' }}>YOUR PREDICTION</div>
                  <div style={{ fontFamily: '"JetBrains Mono", monospace', fontSize: '2rem', fontWeight: 900, color: COLORS.amber }}>₹{pred}</div>
                </div>
                <div style={{ flex: 1, background: pass ? 'rgba(16,185,129,0.05)' : 'rgba(244,63,94,0.05)', borderRadius: '12px', border: `1px solid ${pass ? COLORS.green : COLORS.red}`, padding: '24px', display: 'flex', flexDirection: 'column', alignItems: 'center' }}>
                  <div style={{ fontSize: '0.8rem', color: COLORS.subtext, fontWeight: 800, marginBottom: '12px' }}>EXPECTED RESULT</div>
                  <div style={{ fontFamily: '"JetBrains Mono", monospace', fontSize: '2rem', fontWeight: 900, color: COLORS.text }}>₹{test.expected}</div>
                </div>
                <div style={{ flex: 1, background: pass ? 'rgba(16,185,129,0.05)' : 'rgba(244,63,94,0.05)', borderRadius: '12px', border: `1px dashed ${pass ? COLORS.green : COLORS.red}`, padding: '24px', display: 'flex', flexDirection: 'column', alignItems: 'center' }}>
                  <div style={{ fontSize: '0.8rem', color: COLORS.subtext, fontWeight: 800, marginBottom: '12px' }}>ACTUAL RESULT</div>
                  <div style={{ fontFamily: '"JetBrains Mono", monospace', fontSize: '2rem', fontWeight: 900, color: pass ? COLORS.green : COLORS.red }}>₹{actualStr}</div>
                </div>
              </div>

              <div style={{ marginTop: '24px', background: pass ? 'rgba(16,185,129,0.1)' : 'rgba(244,63,94,0.1)', border: `1px solid ${pass ? COLORS.green : COLORS.red}`, borderRadius: '12px', padding: '24px', display: 'flex', alignItems: 'center', justifyContent: 'center', gap: '16px', fontSize: '1.5rem', fontWeight: 900, color: pass ? COLORS.green : COLORS.red }}>
                {pass ? <><CheckCircle2 size={32} /> PASS: EXPECTED = ACTUAL</> : <><XCircle size={32} /> FAIL: EXPECTED ≠ ACTUAL</>}
              </div>

              {test.explanation && pass && (
                <div style={{ marginTop: '16px', textAlign: 'center', color: COLORS.subtext, fontSize: '1.1rem' }}>
                  {test.explanation}
                </div>
              )}
            </motion.div>
          )}
        </AnimatePresence>

        {/* Debugging Loop if Failed */}
        <AnimatePresence>
          {isFinished && !pass && test.isBug && debugAnswer !== 'C' && (
            <motion.div initial={{ opacity: 0, y: 20 }} animate={{ opacity: 1, y: 0 }} style={{ marginTop: '24px', background: COLORS.panel, borderRadius: '16px', border: `1px solid ${COLORS.red}`, padding: '40px' }}>
              <div style={{ display: 'flex', alignItems: 'center', gap: '12px', color: COLORS.red, fontSize: '1.2rem', fontWeight: 900, letterSpacing: '1px', marginBottom: '24px' }}>
                <AlertTriangle size={24} /> INVESTIGATE FAILURE
              </div>
              <p style={{ fontSize: '1.1rem', color: COLORS.text, marginBottom: '32px' }}>
                The test failed. The expected discount was for 10%, but the actual output is much higher (891.00 instead of 89.10). 
              </p>
              
              <div style={{ marginBottom: '24px', fontWeight: 800, fontSize: '1.1rem' }}>What should you investigate?</div>
              <div style={{ display: 'flex', flexDirection: 'column', gap: '12px' }}>
                {[
                  { id: 'A', text: 'Price type conversion' },
                  { id: 'B', text: 'Quantity type conversion' },
                  { id: 'C', text: 'Discount calculation logic' },
                  { id: 'D', text: 'print() statement' }
                ].map(opt => (
                  <button 
                    key={opt.id}
                    onClick={() => setDebugAnswer(opt.id)}
                    style={{ padding: '16px 24px', background: debugAnswer === opt.id ? (opt.id === 'C' ? 'rgba(16,185,129,0.1)' : 'rgba(244,63,94,0.1)') : COLORS.bg, border: `1px solid ${debugAnswer === opt.id ? (opt.id === 'C' ? COLORS.green : COLORS.red) : COLORS.border}`, color: COLORS.text, borderRadius: '12px', fontSize: '1.1rem', fontWeight: 800, cursor: 'pointer', textAlign: 'left', display: 'flex', alignItems: 'center', gap: '16px' }}
                  >
                    <div style={{ width: '32px', height: '32px', borderRadius: '8px', background: COLORS.panel, display: 'flex', alignItems: 'center', justifyContent: 'center' }}>{opt.id}</div>
                    {opt.text}
                    {debugAnswer === opt.id && (
                      <div style={{ marginLeft: 'auto' }}>
                        {opt.id === 'C' ? <CheckCircle2 color={COLORS.green} /> : <XCircle color={COLORS.red} />}
                      </div>
                    )}
                  </button>
                ))}
              </div>
            </motion.div>
          )}
        </AnimatePresence>

        {/* Debug Fix Success */}
        <AnimatePresence>
          {debugAnswer === 'C' && test.isBug && (
            <motion.div initial={{ opacity: 0, height: 0 }} animate={{ opacity: 1, height: 'auto' }} style={{ marginTop: '24px', overflow: 'hidden' }}>
              <div style={{ padding: '30px', background: COLORS.bg, borderRadius: '16px', border: `1px solid ${COLORS.green}` }}>
                <div style={{ color: COLORS.green, fontWeight: 900, marginBottom: '16px', display: 'flex', alignItems: 'center', gap: '8px' }}><CheckCircle2 /> HYPOTHESIS CORRECT!</div>
                <p style={{ color: COLORS.text, lineHeight: 1.6, marginBottom: '24px', fontSize: '1.1rem' }}>
                  The program forgot to divide the discount percentage by 100. It multiplied the subtotal by 10 instead of 0.10.
                </p>
                <div style={{ background: '#000', padding: '24px', borderRadius: '12px', fontFamily: '"JetBrains Mono", monospace', marginBottom: '24px' }}>
                  <div style={{ color: COLORS.red, textDecoration: 'line-through' }}>- discount_amount = subtotal * discount</div>
                  <div style={{ color: COLORS.green }}>+ discount_amount = subtotal * discount / 100</div>
                </div>
                <button 
                  onClick={() => runTest(test.id)} 
                  style={{ width: '100%', padding: '16px', background: COLORS.green, color: '#000', border: 'none', borderRadius: '8px', fontSize: '1.1rem', fontWeight: 900, cursor: 'pointer', display: 'flex', alignItems: 'center', justifyContent: 'center', gap: '8px' }}
                >
                  <Play fill="#000" size={18} /> RETEST PROGRAM
                </button>
              </div>
            </motion.div>
          )}
        </AnimatePresence>

      </div>
    );
  };

  return (
    <div style={{ maxWidth: '1000px', margin: '0 auto', fontFamily: '"Inter", sans-serif', color: COLORS.text, paddingBottom: '120px', zoom: 0.9 }}>
      
      {/* 1. SECTION HERO & MISSION */}
      <div style={{ textAlign: 'center', marginBottom: '40px', paddingTop: '20px' }}>
        <div style={{ color: COLORS.subtext, fontSize: '0.85rem', fontWeight: 900, letterSpacing: '2px', marginBottom: '16px', textTransform: 'uppercase' }}>
          SECTION 06
        </div>
        <h1 style={{ fontSize: '3rem', fontWeight: 900, letterSpacing: '-1.5px', marginTop: 0, marginBottom: '24px', color: '#f8fafc', lineHeight: 1.1 }}>
          Test Your <span style={{ color: COLORS.purple }}>Checkout Program</span>
        </h1>
        <p style={{ fontSize: '1.25rem', color: COLORS.subtext, fontStyle: 'italic', maxWidth: '650px', margin: '0 auto', fontWeight: 500, marginBottom: '24px' }}>
          "Don't trust one successful run. Test the program with different inputs."
        </p>
        <p style={{ fontSize: '1.1rem', color: COLORS.text, maxWidth: '700px', margin: '0 auto', lineHeight: 1.6, marginBottom: '40px' }}>
          A good program should behave correctly across different realistic inputs, not just the example you used while building it.
        </p>

        {/* Hero Pipeline */}
        <div style={{ display: 'flex', justifyContent: 'center', gap: '8px', flexWrap: 'wrap', opacity: 0.8 }}>
          {["INPUT CASE", "PREDICT", "RUN", "ACTUAL", "COMPARE", "INVESTIGATE"].map((step, i, arr) => (
            <React.Fragment key={step}>
              <div style={{ background: COLORS.panel, padding: '8px 16px', borderRadius: '8px', border: `1px solid ${COLORS.border}`, fontSize: '0.8rem', fontWeight: 800, letterSpacing: '1px', color: COLORS.cyan }}>
                {step}
              </div>
              {i < arr.length - 1 && <ArrowRight size={16} color={COLORS.subtext} style={{ alignSelf: 'center' }} />}
            </React.Fragment>
          ))}
        </div>
      </div>

      <div style={{ background: 'linear-gradient(135deg, #18181b 0%, #09090b 100%)', borderRadius: '24px', border: `1px solid ${COLORS.border}`, padding: '40px', marginBottom: '80px', display: 'flex', gap: '40px', flexWrap: 'wrap' }}>
        <div style={{ flex: 1, minWidth: '300px' }}>
          <div style={{ display: 'flex', alignItems: 'center', gap: '12px', color: COLORS.purple, fontSize: '1.1rem', fontWeight: 900, letterSpacing: '1px', marginBottom: '16px' }}>
            <TestTube size={24} /> CHECKOUT TESTING MISSION
          </div>
          <p style={{ color: COLORS.subtext, fontSize: '1.1rem', lineHeight: 1.6, marginBottom: '24px' }}>
            Verify that the checkout calculator produces the correct result for different products, prices, quantities, and discounts.
          </p>
          <div style={{ background: '#000', padding: '20px', borderRadius: '12px', border: `1px solid ${COLORS.border}` }}>
            <div style={{ display: 'flex', justifyContent: 'space-between', marginBottom: '12px' }}>
              <span style={{ color: COLORS.text, fontWeight: 800 }}>Progress:</span>
              <span style={{ color: completedCount === 5 ? COLORS.green : COLORS.cyan, fontWeight: 900 }}>{completedCount} / 5 TESTS PASSED</span>
            </div>
            <div style={{ width: '100%', height: '8px', background: COLORS.panel, borderRadius: '4px', overflow: 'hidden' }}>
              <motion.div animate={{ width: `${(completedCount / 5) * 100}%` }} style={{ height: '100%', background: completedCount === 5 ? COLORS.green : COLORS.cyan }} />
            </div>
          </div>
        </div>

        {/* 3. SHOW THE PROGRAM BEING TESTED */}
        <div style={{ flex: 1, minWidth: '300px', background: '#000', borderRadius: '16px', border: `1px solid ${COLORS.border}`, overflow: 'hidden' }}>
          <div style={{ background: '#111', padding: '12px 16px', display: 'flex', alignItems: 'center', gap: '8px', color: COLORS.subtext, fontSize: '0.8rem', fontFamily: '"JetBrains Mono", monospace', borderBottom: `1px solid ${COLORS.border}` }}>
            <TerminalIcon size={14} /> checkout.py (Program under test)
          </div>
          <div style={{ padding: '24px', fontFamily: '"JetBrains Mono", monospace', fontSize: '0.85rem', color: '#e2e8f0', lineHeight: 1.6 }}>
            <div>price = float(input("Price: "))</div>
            <div>quantity = int(input("Quantity: "))</div>
            <div>discount = float(input("Discount %: "))</div>
            <br/>
            <div>subtotal = price * quantity</div>
            <div>discount_amount = subtotal * discount / 100</div>
            <div>final_total = subtotal - discount_amount</div>
            <br/>
            <div>print("Final total:", final_total)</div>
          </div>
        </div>
      </div>

      {/* 4. TEST MATRIX */}
      <SectionTitle badge="QA LABORATORY">Test Matrix</SectionTitle>
      <div style={{ background: COLORS.panel, borderRadius: '16px', border: `1px solid ${COLORS.border}`, overflow: 'hidden', marginBottom: '80px' }}>
        
        {/* Table Header */}
        <div style={{ display: 'grid', gridTemplateColumns: '1.5fr 1fr 1fr 1fr 1fr 1fr 1.5fr', padding: '20px 24px', background: '#111', borderBottom: `1px solid ${COLORS.border}`, fontSize: '0.8rem', fontWeight: 900, color: COLORS.subtext, letterSpacing: '1px' }}>
          <div>TEST</div>
          <div>PRODUCT</div>
          <div>PRICE</div>
          <div>QTY</div>
          <div>DISC %</div>
          <div>EXPECTED</div>
          <div>STATUS</div>
        </div>

        {/* Table Rows */}
        {TESTS.map((test) => {
          const status = getStatus(test);
          const isExpanded = expandedTest === test.id;
          return (
            <React.Fragment key={test.id}>
              <div 
                onClick={() => setExpandedTest(isExpanded ? null : test.id)}
                style={{ 
                  display: 'grid', 
                  gridTemplateColumns: '1.5fr 1fr 1fr 1fr 1fr 1fr 1.5fr', 
                  padding: '20px 24px', 
                  borderBottom: `1px solid ${COLORS.border}`, 
                  cursor: 'pointer',
                  background: isExpanded ? 'rgba(255,255,255,0.02)' : 'transparent',
                  alignItems: 'center',
                  transition: 'background 0.2s'
                }}
                onMouseEnter={e => e.currentTarget.style.background = 'rgba(255,255,255,0.05)'}
                onMouseLeave={e => e.currentTarget.style.background = isExpanded ? 'rgba(255,255,255,0.02)' : 'transparent'}
              >
                <div style={{ fontWeight: 900, display: 'flex', alignItems: 'center', gap: '8px' }}>
                  {isExpanded ? <ChevronDown size={18} /> : <ChevronRight size={18} />}
                  {test.id}
                </div>
                <div style={{ color: COLORS.subtext }}>{test.product}</div>
                <div style={{ fontFamily: '"JetBrains Mono", monospace' }}>{test.price}</div>
                <div style={{ fontFamily: '"JetBrains Mono", monospace' }}>{test.qty}</div>
                <div style={{ fontFamily: '"JetBrains Mono", monospace' }}>{test.discount}</div>
                <div style={{ fontFamily: '"JetBrains Mono", monospace', fontWeight: 800 }}>{test.expected}</div>
                <div style={{ 
                  fontWeight: 900, 
                  display: 'flex', 
                  alignItems: 'center', 
                  gap: '6px',
                  color: status === 'PASS' ? COLORS.green : status === 'FAIL' ? COLORS.red : COLORS.subtext 
                }}>
                  {status === 'PASS' && <CheckCircle2 size={16} />}
                  {status === 'FAIL' && <XCircle size={16} />}
                  {status === 'WAITING' && <Activity size={16} />}
                  {status}
                </div>
              </div>
              
              <AnimatePresence>
                {isExpanded && (
                  <motion.div initial={{ height: 0, opacity: 0 }} animate={{ height: 'auto', opacity: 1 }} exit={{ height: 0, opacity: 0 }} style={{ overflow: 'hidden' }}>
                    {renderTestDetails(test)}
                  </motion.div>
                )}
              </AnimatePresence>
            </React.Fragment>
          );
        })}
      </div>

      {/* 17. TEST MATRIX SUMMARY */}
      <div style={{ display: 'flex', gap: '40px', marginBottom: '80px', flexWrap: 'wrap' }}>
        <div style={{ flex: 1, background: '#000', borderRadius: '16px', border: `1px solid ${COLORS.border}`, padding: '40px' }}>
          <div style={{ fontSize: '1.1rem', fontWeight: 900, color: COLORS.subtext, letterSpacing: '2px', marginBottom: '24px' }}>TEST SUMMARY</div>
          <div style={{ fontFamily: '"JetBrains Mono", monospace', fontSize: '1.1rem', color: '#e2e8f0', lineHeight: 2 }}>
            <div style={{ display: 'flex', justifyContent: 'space-between' }}><span>Total Tests:</span><span>{TESTS.length - 1}</span></div>
            <div style={{ display: 'flex', justifyContent: 'space-between', color: COLORS.green }}><span>Passed:</span><span>{completedCount}</span></div>
            <div style={{ display: 'flex', justifyContent: 'space-between' }}><span>Failed:</span><span>0</span></div>
            <div style={{ display: 'flex', justifyContent: 'space-between', color: COLORS.cyan, marginTop: '16px', borderTop: `1px dashed ${COLORS.border}`, paddingTop: '16px' }}><span>Coverage:</span><span>{Math.round((completedCount/5)*100)}%</span></div>
          </div>
          
          <div style={{ marginTop: '32px', background: completedCount === 5 ? 'rgba(16,185,129,0.1)' : 'rgba(255,255,255,0.05)', border: `1px solid ${completedCount === 5 ? COLORS.green : COLORS.border}`, padding: '16px', borderRadius: '8px', textAlign: 'center', fontWeight: 900, color: completedCount === 5 ? COLORS.green : COLORS.text }}>
            {completedCount === 5 ? '✓ CHECKOUT PROGRAM VERIFIED' : 'TESTING IN PROGRESS'}
          </div>
          <div style={{ textAlign: 'center', color: COLORS.subtext, fontSize: '0.9rem', marginTop: '12px' }}>Verified against the current test cases.</div>
        </div>

        <div style={{ flex: 1, background: COLORS.panel, borderRadius: '16px', border: `1px solid ${COLORS.border}`, padding: '40px' }}>
          <div style={{ fontSize: '1.1rem', fontWeight: 900, color: COLORS.subtext, letterSpacing: '2px', marginBottom: '24px' }}>INPUT COVERAGE</div>
          <div style={{ display: 'flex', flexDirection: 'column', gap: '16px' }}>
            {[
              { label: 'Whole price', checked: runSteps['T1'] >= 6 },
              { label: 'Decimal price', checked: runSteps['T2'] >= 6 },
              { label: 'Quantity > 1', checked: runSteps['T1'] >= 6 },
              { label: 'Quantity = 1', checked: runSteps['T3'] >= 6 },
              { label: 'Zero discount', checked: runSteps['T4'] >= 6 },
              { label: 'Non-zero discount', checked: runSteps['T1'] >= 6 },
              { label: 'Large quantity', checked: runSteps['T5'] >= 6 },
            ].map((item, i) => (
              <div key={i} style={{ display: 'flex', justifyContent: 'space-between', alignItems: 'center' }}>
                <span style={{ color: item.checked ? COLORS.text : COLORS.subtext, fontWeight: item.checked ? 800 : 500 }}>{item.label}</span>
                {item.checked ? <CheckCircle2 size={20} color={COLORS.green} /> : <div style={{ width: '20px', height: '20px', border: `1px solid ${COLORS.border}`, borderRadius: '50%' }} />}
              </div>
            ))}
          </div>
        </div>
      </div>

      {/* 20. STUDENT TEST CREATOR */}
      <SectionTitle badge="YOUR TURN">Custom Test Creator</SectionTitle>
      <div style={{ background: 'linear-gradient(135deg, rgba(168,85,247,0.1) 0%, rgba(6,182,212,0.1) 100%)', borderRadius: '24px', border: `1px solid rgba(168,85,247,0.3)`, padding: '40px', marginBottom: '80px' }}>
        <p style={{ fontSize: '1.1rem', color: COLORS.text, marginBottom: '32px', textAlign: 'center' }}>
          Create ONE custom test. You must predict the expected result before running.
        </p>
        
        <div style={{ display: 'flex', gap: '20px', flexWrap: 'wrap', marginBottom: '32px' }}>
          <div style={{ flex: 1, minWidth: '150px' }}>
            <div style={{ fontSize: '0.8rem', color: COLORS.subtext, fontWeight: 800, marginBottom: '8px' }}>PRICE</div>
            <input value={cp} onChange={e => {setCp(e.target.value); setCRun(-1);}} style={{ width: '100%', background: COLORS.bg, border: `1px solid ${COLORS.border}`, color: COLORS.text, padding: '12px', borderRadius: '8px', fontFamily: '"JetBrains Mono", monospace' }} placeholder="e.g. 150" />
          </div>
          <div style={{ flex: 1, minWidth: '150px' }}>
            <div style={{ fontSize: '0.8rem', color: COLORS.subtext, fontWeight: 800, marginBottom: '8px' }}>QUANTITY</div>
            <input value={cq} onChange={e => {setCq(e.target.value); setCRun(-1);}} style={{ width: '100%', background: COLORS.bg, border: `1px solid ${COLORS.border}`, color: COLORS.text, padding: '12px', borderRadius: '8px', fontFamily: '"JetBrains Mono", monospace' }} placeholder="e.g. 5" />
          </div>
          <div style={{ flex: 1, minWidth: '150px' }}>
            <div style={{ fontSize: '0.8rem', color: COLORS.subtext, fontWeight: 800, marginBottom: '8px' }}>DISCOUNT %</div>
            <input value={cd} onChange={e => {setCd(e.target.value); setCRun(-1);}} style={{ width: '100%', background: COLORS.bg, border: `1px solid ${COLORS.border}`, color: COLORS.text, padding: '12px', borderRadius: '8px', fontFamily: '"JetBrains Mono", monospace' }} placeholder="e.g. 20" />
          </div>
        </div>

        <div style={{ background: COLORS.panel, borderRadius: '16px', padding: '30px', border: `1px solid ${COLORS.border}`, display: 'flex', flexDirection: 'column', alignItems: 'center', gap: '24px' }}>
          <div style={{ fontSize: '1.2rem', fontWeight: 900 }}>What is the expected Final Total?</div>
          <input 
            value={cPred} 
            onChange={e => setCpred(e.target.value)} 
            disabled={cRun >= 0}
            style={{ background: COLORS.bg, border: `2px solid ${COLORS.amber}`, color: COLORS.text, padding: '16px 24px', borderRadius: '12px', fontFamily: '"JetBrains Mono", monospace', fontSize: '2rem', fontWeight: 900, textAlign: 'center', maxWidth: '300px' }} 
            placeholder="0.00" 
          />
          <button 
            onClick={() => {
              setCRun(0);
              setTimeout(() => setCRun(1), 1000);
            }} 
            disabled={!cp || !cq || !cd || !cPred || cRun >= 0}
            style={{ padding: '16px 40px', background: (!cp || !cq || !cd || !cPred || cRun >= 0) ? COLORS.bg : COLORS.purple, color: (!cp || !cq || !cd || !cPred || cRun >= 0) ? COLORS.subtext : '#fff', border: 'none', borderRadius: '30px', fontSize: '1.2rem', fontWeight: 900, cursor: (!cp || !cq || !cd || !cPred || cRun >= 0) ? 'not-allowed' : 'pointer', display: 'flex', alignItems: 'center', gap: '12px' }}
          >
            <Play fill={(!cp || !cq || !cd || !cPred || cRun >= 0) ? COLORS.subtext : "#fff"} /> RUN CUSTOM TEST
          </button>
        </div>

        <AnimatePresence>
          {cRun >= 1 && (
            <motion.div initial={{ opacity: 0, y: 20 }} animate={{ opacity: 1, y: 0 }} style={{ display: 'flex', gap: '24px', marginTop: '40px', flexWrap: 'wrap' }}>
              <div style={{ flex: 1, background: COLORS.panel, borderRadius: '12px', border: `1px solid ${COLORS.border}`, padding: '24px', textAlign: 'center' }}>
                <div style={{ fontSize: '0.8rem', color: COLORS.subtext, fontWeight: 800, marginBottom: '12px' }}>YOUR PREDICTION</div>
                <div style={{ fontFamily: '"JetBrains Mono", monospace', fontSize: '2rem', fontWeight: 900, color: COLORS.amber }}>₹{cPred}</div>
              </div>
              <div style={{ flex: 1, background: COLORS.panel, borderRadius: '12px', border: `1px solid ${COLORS.border}`, padding: '24px', textAlign: 'center' }}>
                <div style={{ fontSize: '0.8rem', color: COLORS.subtext, fontWeight: 800, marginBottom: '12px' }}>ACTUAL RESULT</div>
                <div style={{ fontFamily: '"JetBrains Mono", monospace', fontSize: '2rem', fontWeight: 900, color: parseFloat(cPred) === cTotal ? COLORS.green : COLORS.red }}>₹{cTotal.toFixed(2)}</div>
              </div>
              <div style={{ flex: 1, background: parseFloat(cPred) === cTotal ? 'rgba(16,185,129,0.1)' : 'rgba(244,63,94,0.1)', borderRadius: '12px', border: `1px solid ${parseFloat(cPred) === cTotal ? COLORS.green : COLORS.red}`, padding: '24px', display: 'flex', alignItems: 'center', justifyContent: 'center', color: parseFloat(cPred) === cTotal ? COLORS.green : COLORS.red, fontWeight: 900, fontSize: '1.2rem' }}>
                {parseFloat(cPred) === cTotal ? <><CheckCircle2 style={{ marginRight: '8px' }} /> PASS</> : <><XCircle style={{ marginRight: '8px' }} /> MISMATCH</>}
              </div>
            </motion.div>
          )}
        </AnimatePresence>
      </div>

      {/* 22 & 23. FINAL MENTAL MODEL & LOOP */}
      <div style={{ background: COLORS.panel, borderRadius: '24px', border: `1px solid ${COLORS.border}`, padding: '60px 40px', textAlign: 'center' }}>
        <h2 style={{ fontSize: '2.5rem', fontWeight: 900, color: COLORS.text, marginBottom: '24px' }}>ONE INPUT ≠ PROOF</h2>
        <div style={{ display: 'flex', justifyContent: 'center', gap: '16px', flexWrap: 'wrap', marginBottom: '40px' }}>
          {["MULTIPLE CASES", "EXPECTED", "ACTUAL", "COMPARE", "CONFIDENCE"].map((step, i, arr) => (
            <React.Fragment key={step}>
              <div style={{ background: COLORS.bg, padding: '12px 24px', borderRadius: '8px', border: `1px solid ${COLORS.border}`, fontSize: '1rem', fontWeight: 900, color: COLORS.purple }}>
                {step}
              </div>
              {i < arr.length - 1 && <ArrowRight size={24} color={COLORS.subtext} style={{ alignSelf: 'center' }} />}
            </React.Fragment>
          ))}
        </div>
        
        <div style={{ background: '#000', padding: '30px', borderRadius: '16px', border: `1px solid ${COLORS.border}`, maxWidth: '800px', margin: '0 auto' }}>
          <div style={{ color: COLORS.subtext, fontSize: '1.2rem', fontWeight: 800, marginBottom: '16px' }}>TESTING DOES NOT MEAN:</div>
          <div style={{ color: COLORS.red, fontSize: '1.5rem', fontWeight: 900, textDecoration: 'line-through', marginBottom: '32px' }}>"Run the program once."</div>
          
          <div style={{ color: COLORS.subtext, fontSize: '1.2rem', fontWeight: 800, marginBottom: '16px' }}>TESTING MEANS:</div>
          <div style={{ color: COLORS.green, fontSize: '1.5rem', fontWeight: 900, lineHeight: 1.4 }}>"Deliberately try different situations and compare what should happen with what actually happens."</div>
        </div>
      </div>

    </div>
  );
};
