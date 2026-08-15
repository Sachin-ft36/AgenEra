import React, { useState, useEffect } from 'react';
import { motion, AnimatePresence } from 'framer-motion';
import { 
  Terminal as TerminalIcon, Play, AlertTriangle, ArrowRight, ArrowDown, CheckCircle2, 
  Settings, Layers, Database, HelpCircle, XCircle, ShoppingCart, Activity, Bug
} from 'lucide-react';

const COLORS = {
  blue: '#3b82f6', // Input / values
  cyan: '#06b6d4', // Type conversion
  green: '#10b981', // Success
  amber: '#f59e0b', // Calculation
  purple: '#a855f7', // Concept / Python
  red: '#f43f5e', // Bug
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

const PipelineStep = ({ num, title, icon: Icon, active, activeColor }: any) => (
  <div style={{ display: 'flex', flexDirection: 'column', alignItems: 'center', gap: '8px', opacity: active ? 1 : 0.4, transition: 'opacity 0.3s' }}>
    <div style={{ width: '40px', height: '40px', borderRadius: '50%', background: active ? `rgba(${activeColor},0.2)` : COLORS.bg, border: `2px solid ${active ? activeColor : COLORS.border}`, display: 'flex', alignItems: 'center', justifyContent: 'center', color: active ? activeColor : COLORS.subtext }}>
      <Icon size={20} />
    </div>
    <div style={{ fontSize: '0.7rem', fontWeight: 800, color: COLORS.subtext, letterSpacing: '1px' }}>{num}</div>
    <div style={{ fontSize: '0.9rem', fontWeight: 700, color: active ? activeColor : COLORS.subtext }}>{title}</div>
  </div>
);

export const CheckoutMiniProjectLab = () => {
  // --- STATE ---
  // Input Stage
  const [price, setPrice] = useState("299");
  const [quantity, setQuantity] = useState("2");
  const [discount, setDiscount] = useState("10");

  // Execution Engine
  const [runStep, setRunStep] = useState(-1);
  // -1: Not started
  // 0: Reading Price
  // 1: Reading Quantity
  // 2: Reading Discount
  // 3: Subtotal
  // 4: Discount Amount
  // 5: Final Total
  // 6: Receipt
  
  // Scenarios
  const scenarios = [
    { name: "01", p: "299", q: "2", d: "10" },
    { name: "02", p: "499", q: "3", d: "20" },
    { name: "03", p: "99.50", q: "4", d: "5" }
  ];

  const [activeScenario, setActiveScenario] = useState(0);
  const [prediction, setPrediction] = useState("");
  const [predictionChecked, setPredictionChecked] = useState(false);

  // Debugging Challenge
  const [debugAnswer, setDebugAnswer] = useState<string | null>(null);

  // Computed Values
  const parsedPrice = parseFloat(price) || 0;
  const parsedQuantity = parseInt(quantity) || 0;
  const parsedDiscount = parseFloat(discount) || 0;
  
  const subtotal = parsedPrice * parsedQuantity;
  const discountAmount = (subtotal * parsedDiscount) / 100;
  const finalTotal = subtotal - discountAmount;

  const startExecution = () => {
    setRunStep(0);
    setTimeout(() => setRunStep(1), 1000);
    setTimeout(() => setRunStep(2), 2000);
    setTimeout(() => setRunStep(3), 3500);
    setTimeout(() => setRunStep(4), 5000);
    setTimeout(() => setRunStep(5), 6500);
    setTimeout(() => setRunStep(6), 8000);
    setPredictionChecked(true);
  };

  const getVarState = (name: string, val: string, type: string, visibleStep: number) => {
    if (runStep < visibleStep) return { val: '—', type: '' };
    return { val, type };
  };

  return (
    <div style={{ maxWidth: '1000px', margin: '0 auto', fontFamily: '"Inter", sans-serif', color: COLORS.text, paddingBottom: '120px', zoom: 0.9 }}>
      
      {/* 1. SECTION HERO */}
      <div style={{ textAlign: 'center', marginBottom: '40px', paddingTop: '20px' }}>
        <div style={{ color: COLORS.subtext, fontSize: '0.85rem', fontWeight: 900, letterSpacing: '2px', marginBottom: '16px', textTransform: 'uppercase' }}>
          SECTION 05
        </div>
        <h1 style={{ fontSize: '3rem', fontWeight: 900, letterSpacing: '-1.5px', marginTop: 0, marginBottom: '24px', color: '#f8fafc', lineHeight: 1.1 }}>
          Build Your First <span style={{ color: COLORS.purple }}>Real Mini Program</span>
        </h1>
        <p style={{ fontSize: '1.25rem', color: COLORS.subtext, fontStyle: 'italic', maxWidth: '650px', margin: '0 auto', fontWeight: 500, marginBottom: '24px' }}>
          "Turn Python fundamentals into a small working program."
        </p>
        <p style={{ fontSize: '1.1rem', color: COLORS.text, maxWidth: '700px', margin: '0 auto', lineHeight: 1.6 }}>
          You are going to build a simple checkout system that accepts product information, calculates a subtotal, applies a discount, and produces a final total.
        </p>

        {/* Hero Visual */}
        <div style={{ display: 'flex', justifyContent: 'center', gap: '8px', marginTop: '40px', flexWrap: 'wrap', opacity: 0.8 }}>
          {["INPUT", "CONVERSION", "SUBTOTAL", "DISCOUNT", "FINAL TOTAL"].map((step, i, arr) => (
            <React.Fragment key={step}>
              <div style={{ background: COLORS.panel, padding: '8px 16px', borderRadius: '8px', border: `1px solid ${COLORS.border}`, fontSize: '0.8rem', fontWeight: 800, letterSpacing: '1px', color: COLORS.purple }}>
                {step}
              </div>
              {i < arr.length - 1 && <ArrowRight size={16} color={COLORS.subtext} style={{ alignSelf: 'center' }} />}
            </React.Fragment>
          ))}
        </div>
      </div>

      {/* 2. REAL-WORLD CONTEXT */}
      <div style={{ display: 'flex', gap: '40px', marginBottom: '80px', flexWrap: 'wrap', background: 'linear-gradient(135deg, #18181b 0%, #09090b 100%)', padding: '40px', borderRadius: '24px', border: `1px solid ${COLORS.border}` }}>
        <div style={{ flex: 1, display: 'flex', flexDirection: 'column', justifyContent: 'center' }}>
          <div style={{ color: COLORS.blue, fontSize: '0.9rem', fontWeight: 900, letterSpacing: '2px', marginBottom: '16px' }}>REAL WORLD PROBLEM</div>
          <h2 style={{ fontSize: '2rem', fontWeight: 900, marginBottom: '24px', lineHeight: 1.2 }}>Imagine a small online store.</h2>
          <p style={{ fontSize: '1.1rem', color: COLORS.subtext, lineHeight: 1.6, marginBottom: '24px' }}>
            A customer buys products. The checkout system needs to know:<br/><br/>
            • Product price<br/>
            • Quantity<br/>
            • Discount percentage<br/><br/>
            Then calculate:<br/>
            • Subtotal<br/>
            • Discount amount<br/>
            • Final total
          </p>
        </div>
        <div style={{ flex: 1, minWidth: '300px', background: '#000', borderRadius: '16px', border: `1px solid ${COLORS.border}`, padding: '24px', fontFamily: '"JetBrains Mono", monospace' }}>
          <div style={{ textAlign: 'center', borderBottom: `1px dashed ${COLORS.subtext}`, paddingBottom: '16px', marginBottom: '16px', color: COLORS.text, fontWeight: 900, letterSpacing: '2px' }}>
            PYTHON STORE
          </div>
          <div style={{ display: 'flex', justifyContent: 'space-between', color: COLORS.subtext, marginBottom: '8px' }}><span>Product</span><span>Notebook</span></div>
          <div style={{ display: 'flex', justifyContent: 'space-between', color: COLORS.subtext, marginBottom: '8px' }}><span>Price</span><span>₹299.00</span></div>
          <div style={{ display: 'flex', justifyContent: 'space-between', color: COLORS.subtext, marginBottom: '24px' }}><span>Quantity</span><span>2</span></div>
          
          <div style={{ display: 'flex', justifyContent: 'space-between', color: COLORS.text, marginBottom: '8px' }}><span>Subtotal</span><span>₹598.00</span></div>
          <div style={{ display: 'flex', justifyContent: 'space-between', color: COLORS.amber, marginBottom: '24px' }}><span>Discount (10%)</span><span>-₹59.80</span></div>
          
          <div style={{ borderTop: `1px dashed ${COLORS.subtext}`, paddingTop: '16px', display: 'flex', justifyContent: 'space-between', color: COLORS.green, fontWeight: 900, fontSize: '1.2rem' }}>
            <span>FINAL TOTAL</span><span>₹538.20</span>
          </div>
        </div>
      </div>

      {/* 3. PROGRAM PIPELINE */}
      <div style={{ background: COLORS.panel, padding: '24px', borderRadius: '16px', border: `1px solid ${COLORS.border}`, marginBottom: '80px', position: 'sticky', top: '20px', zIndex: 10, boxShadow: '0 20px 40px rgba(0,0,0,0.6)' }}>
        <div style={{ display: 'flex', justifyContent: 'space-between', alignItems: 'center', flexWrap: 'wrap', gap: '16px' }}>
          <PipelineStep num="01" title="INPUT" icon={TerminalIcon} active={runStep >= 0} activeColor="59,130,246" />
          <ArrowRight size={20} color={COLORS.border} />
          <PipelineStep num="02" title="CONVERSION" icon={Layers} active={runStep >= 1} activeColor="6,182,212" />
          <ArrowRight size={20} color={COLORS.border} />
          <PipelineStep num="03" title="SUBTOTAL" icon={Activity} active={runStep >= 3} activeColor="245,158,11" />
          <ArrowRight size={20} color={COLORS.border} />
          <PipelineStep num="04" title="DISCOUNT" icon={ShoppingCart} active={runStep >= 4} activeColor="245,158,11" />
          <ArrowRight size={20} color={COLORS.border} />
          <PipelineStep num="05" title="TOTAL" icon={CheckCircle2} active={runStep >= 5} activeColor="16,185,129" />
          <ArrowRight size={20} color={COLORS.border} />
          <PipelineStep num="06" title="OUTPUT" icon={Database} active={runStep >= 6} activeColor="168,85,247" />
        </div>
      </div>

      {/* 4. INPUT SECTION */}
      <SectionTitle badge="STEP 01">Collect The Input</SectionTitle>
      <div style={{ display: 'flex', gap: '40px', marginBottom: '40px', flexWrap: 'wrap' }}>
        <div style={{ flex: 1, background: '#000', borderRadius: '16px', border: `1px solid ${COLORS.border}`, overflow: 'hidden', minWidth: '300px' }}>
          <div style={{ background: '#111', padding: '12px 16px', display: 'flex', alignItems: 'center', gap: '8px', color: COLORS.subtext, fontSize: '0.8rem', fontFamily: '"JetBrains Mono", monospace', borderBottom: `1px solid ${COLORS.border}` }}>
            <TerminalIcon size={14} /> checkout.py
          </div>
          <div style={{ padding: '24px', fontFamily: '"JetBrains Mono", monospace', fontSize: '1.1rem', color: '#e2e8f0', lineHeight: 1.8 }}>
            <div style={{ color: COLORS.subtext }}>$ python checkout.py</div>
            <div style={{ marginTop: '16px' }}>
              Product price: <span style={{ color: COLORS.blue }}>299</span>
            </div>
            <div style={{ marginTop: '8px' }}>
              Quantity: <span style={{ color: COLORS.blue }}>2</span>
            </div>
            <div style={{ marginTop: '8px' }}>
              Discount percentage: <span style={{ color: COLORS.blue }}>10</span>
            </div>
          </div>
        </div>
      </div>

      {/* 5 & 6. EXPLAIN INPUT AND TYPE BOUNDARY */}
      <div style={{ display: 'flex', gap: '20px', marginBottom: '80px', flexWrap: 'wrap' }}>
        {[
          { label: "PRICE", val: "299", typeFunc: "float()", result: "299.0", resType: "float" },
          { label: "QUANTITY", val: "2", typeFunc: "int()", result: "2", resType: "int" },
          { label: "DISCOUNT", val: "10", typeFunc: "float()", result: "10.0", resType: "float" }
        ].map((item, i) => (
          <div key={i} style={{ flex: 1, background: COLORS.panel, borderRadius: '16px', border: `1px solid ${COLORS.border}`, padding: '30px', display: 'flex', flexDirection: 'column', alignItems: 'center', minWidth: '200px' }}>
            <div style={{ fontSize: '0.8rem', fontWeight: 900, color: COLORS.subtext, letterSpacing: '1px', marginBottom: '24px' }}>{item.label}</div>
            
            <div style={{ color: COLORS.subtext, fontSize: '0.9rem', marginBottom: '8px' }}>User enters text:</div>
            <div style={{ fontFamily: '"JetBrains Mono", monospace', fontSize: '1.5rem', fontWeight: 900, color: COLORS.blue }}>"{item.val}"</div>
            
            <ArrowDown size={20} color={COLORS.border} style={{ margin: '16px 0' }} />
            
            <div style={{ background: 'rgba(6,182,212,0.1)', color: COLORS.cyan, border: `1px solid rgba(6,182,212,0.3)`, padding: '8px 16px', borderRadius: '8px', fontFamily: '"JetBrains Mono", monospace', fontWeight: 800 }}>
              {item.typeFunc}
            </div>

            <ArrowDown size={20} color={COLORS.border} style={{ margin: '16px 0' }} />
            
            <div style={{ color: COLORS.subtext, fontSize: '0.9rem', marginBottom: '8px' }}>Python stores number:</div>
            <div style={{ fontFamily: '"JetBrains Mono", monospace', fontSize: '1.5rem', fontWeight: 900, color: COLORS.cyan }}>{item.result}</div>
            <div style={{ fontSize: '0.8rem', color: COLORS.subtext, marginTop: '4px' }}>type: {item.resType}</div>
          </div>
        ))}
      </div>
      
      <p style={{ textAlign: 'center', fontSize: '1.2rem', color: COLORS.text, fontWeight: 600, maxWidth: '700px', margin: '0 auto 80px auto', background: 'rgba(168,85,247,0.1)', padding: '24px', borderRadius: '16px', border: `1px solid rgba(168,85,247,0.3)` }}>
        <span style={{ color: COLORS.purple, fontWeight: 900 }}>Key Message:</span> User input arrives as text. Your program deliberately converts it into the type required for the calculation.
      </p>

      {/* 8, 9, 10, 11, 12. LIVE EDITOR, INSPECTOR, EXECUTION TRACE, RECEIPT */}
      <SectionTitle badge="LABORATORY">Execution Engine</SectionTitle>
      
      {/* Test Controls */}
      <div style={{ background: COLORS.panel, borderRadius: '16px', border: `1px solid ${COLORS.border}`, padding: '30px', marginBottom: '24px', display: 'flex', gap: '24px', alignItems: 'center', flexWrap: 'wrap' }}>
        <div style={{ fontWeight: 900, color: COLORS.subtext, letterSpacing: '1px' }}>SCENARIOS:</div>
        {scenarios.map((sc, i) => (
          <button 
            key={i} 
            onClick={() => { setActiveScenario(i); setPrice(sc.p); setQuantity(sc.q); setDiscount(sc.d); setRunStep(-1); setPrediction(""); setPredictionChecked(false); }}
            style={{ padding: '8px 16px', background: activeScenario === i ? COLORS.purple : COLORS.bg, border: `1px solid ${activeScenario === i ? COLORS.purple : COLORS.border}`, color: activeScenario === i ? '#fff' : COLORS.text, borderRadius: '8px', cursor: 'pointer', fontWeight: 800 }}
          >
            {sc.name}
          </button>
        ))}
      </div>

      <div style={{ background: '#000', padding: '24px', borderRadius: '16px', border: `1px dashed ${COLORS.border}`, marginBottom: '24px', display: 'flex', gap: '20px', alignItems: 'center', flexWrap: 'wrap' }}>
        <div style={{ display: 'flex', alignItems: 'center', gap: '12px' }}>
          <span style={{ color: COLORS.subtext, fontWeight: 800 }}>Price:</span>
          <input value={price} onChange={e => {setPrice(e.target.value); setRunStep(-1);}} style={{ background: COLORS.bg, border: `1px solid ${COLORS.border}`, color: COLORS.text, padding: '8px', borderRadius: '4px', width: '80px', fontFamily: '"JetBrains Mono", monospace' }} />
        </div>
        <div style={{ display: 'flex', alignItems: 'center', gap: '12px' }}>
          <span style={{ color: COLORS.subtext, fontWeight: 800 }}>Qty:</span>
          <input value={quantity} onChange={e => {setQuantity(e.target.value); setRunStep(-1);}} style={{ background: COLORS.bg, border: `1px solid ${COLORS.border}`, color: COLORS.text, padding: '8px', borderRadius: '4px', width: '60px', fontFamily: '"JetBrains Mono", monospace' }} />
        </div>
        <div style={{ display: 'flex', alignItems: 'center', gap: '12px' }}>
          <span style={{ color: COLORS.subtext, fontWeight: 800 }}>Discount %:</span>
          <input value={discount} onChange={e => {setDiscount(e.target.value); setRunStep(-1);}} style={{ background: COLORS.bg, border: `1px solid ${COLORS.border}`, color: COLORS.text, padding: '8px', borderRadius: '4px', width: '60px', fontFamily: '"JetBrains Mono", monospace' }} />
        </div>
        
        <div style={{ width: '1px', height: '30px', background: COLORS.border, margin: '0 10px' }} />

        <div style={{ display: 'flex', alignItems: 'center', gap: '12px' }}>
          <span style={{ color: COLORS.amber, fontWeight: 800 }}>Predict Final Total:</span>
          <input value={prediction} onChange={e => setPrediction(e.target.value)} style={{ background: COLORS.bg, border: `1px solid ${COLORS.amber}`, color: COLORS.text, padding: '8px', borderRadius: '4px', width: '100px', fontFamily: '"JetBrains Mono", monospace' }} placeholder="0.0" />
        </div>

        <button onClick={startExecution} disabled={runStep > -1 && runStep < 6} style={{ marginLeft: 'auto', background: COLORS.green, color: '#000', padding: '12px 24px', borderRadius: '8px', border: 'none', fontWeight: 900, cursor: (runStep > -1 && runStep < 6) ? 'not-allowed' : 'pointer', display: 'flex', alignItems: 'center', gap: '8px', opacity: (runStep > -1 && runStep < 6) ? 0.5 : 1 }}>
          <Play size={16} fill="#000" /> RUN CHECKOUT
        </button>
      </div>

      {predictionChecked && runStep >= 6 && (
        <motion.div initial={{ opacity: 0, y: -10 }} animate={{ opacity: 1, y: 0 }} style={{ marginBottom: '24px', padding: '16px', background: parseFloat(prediction) === finalTotal ? 'rgba(16,185,129,0.1)' : 'rgba(244,63,94,0.1)', border: `1px solid ${parseFloat(prediction) === finalTotal ? COLORS.green : COLORS.red}`, borderRadius: '12px', display: 'flex', alignItems: 'center', justifyContent: 'space-between' }}>
          <div>
            <div style={{ fontSize: '0.8rem', color: COLORS.subtext, fontWeight: 800 }}>YOUR PREDICTION</div>
            <div style={{ fontFamily: '"JetBrains Mono", monospace', fontSize: '1.5rem', fontWeight: 900 }}>{prediction || "None"}</div>
          </div>
          <div>
            <div style={{ fontSize: '0.8rem', color: COLORS.subtext, fontWeight: 800 }}>ACTUAL RESULT</div>
            <div style={{ fontFamily: '"JetBrains Mono", monospace', fontSize: '1.5rem', fontWeight: 900 }}>{finalTotal.toFixed(2)}</div>
          </div>
          <div style={{ color: parseFloat(prediction) === finalTotal ? COLORS.green : COLORS.red, fontWeight: 900, fontSize: '1.2rem', display: 'flex', alignItems: 'center', gap: '8px' }}>
            {parseFloat(prediction) === finalTotal ? <><CheckCircle2 /> CORRECT</> : <><AlertTriangle /> GOOD TRY, CHECK THE MATH</>}
          </div>
        </motion.div>
      )}

      <div style={{ display: 'flex', gap: '24px', marginBottom: '80px', flexWrap: 'wrap' }}>
        
        {/* Editor */}
        <div style={{ flex: 1.5, minWidth: '400px', background: '#000', borderRadius: '16px', border: `1px solid ${COLORS.border}`, overflow: 'hidden' }}>
          <div style={{ background: '#111', padding: '12px 16px', display: 'flex', alignItems: 'center', gap: '8px', color: COLORS.subtext, fontSize: '0.8rem', fontFamily: '"JetBrains Mono", monospace', borderBottom: `1px solid ${COLORS.border}` }}>
            <TerminalIcon size={14} /> checkout.py
          </div>
          <div style={{ padding: '24px', fontFamily: '"JetBrains Mono", monospace', fontSize: '1.1rem', color: '#e2e8f0', lineHeight: 1.8 }}>
            <div style={{ background: runStep === 0 ? 'rgba(59,130,246,0.2)' : 'transparent', padding: '2px 8px', borderRadius: '4px', transition: 'background 0.3s' }}>
              price = <span style={{ color: COLORS.cyan }}>float</span>(<span style={{ color: COLORS.purple }}>input</span>(<span style={{ color: COLORS.green }}>"Price: "</span>))
            </div>
            <div style={{ background: runStep === 1 ? 'rgba(59,130,246,0.2)' : 'transparent', padding: '2px 8px', borderRadius: '4px', transition: 'background 0.3s' }}>
              quantity = <span style={{ color: COLORS.cyan }}>int</span>(<span style={{ color: COLORS.purple }}>input</span>(<span style={{ color: COLORS.green }}>"Quantity: "</span>))
            </div>
            <div style={{ background: runStep === 2 ? 'rgba(59,130,246,0.2)' : 'transparent', padding: '2px 8px', borderRadius: '4px', transition: 'background 0.3s' }}>
              discount = <span style={{ color: COLORS.cyan }}>float</span>(<span style={{ color: COLORS.purple }}>input</span>(<span style={{ color: COLORS.green }}>"Discount %: "</span>))
            </div>
            <br/>
            <div style={{ background: runStep === 3 ? 'rgba(245,158,11,0.2)' : 'transparent', padding: '2px 8px', borderRadius: '4px', transition: 'background 0.3s' }}>
              subtotal = price * quantity
            </div>
            <div style={{ background: runStep === 4 ? 'rgba(245,158,11,0.2)' : 'transparent', padding: '2px 8px', borderRadius: '4px', transition: 'background 0.3s' }}>
              discount_amount = subtotal * discount / 100
            </div>
            <div style={{ background: runStep === 5 ? 'rgba(245,158,11,0.2)' : 'transparent', padding: '2px 8px', borderRadius: '4px', transition: 'background 0.3s' }}>
              final_total = subtotal - discount_amount
            </div>
            <br/>
            <div style={{ background: runStep === 6 ? 'rgba(168,85,247,0.2)' : 'transparent', padding: '2px 8px', borderRadius: '4px', transition: 'background 0.3s' }}>
              <span style={{ color: COLORS.purple }}>print</span>(<span style={{ color: COLORS.green }}>"Subtotal:"</span>, subtotal)
            </div>
            <div style={{ background: runStep === 6 ? 'rgba(168,85,247,0.2)' : 'transparent', padding: '2px 8px', borderRadius: '4px', transition: 'background 0.3s' }}>
              <span style={{ color: COLORS.purple }}>print</span>(<span style={{ color: COLORS.green }}>"Discount:"</span>, discount_amount)
            </div>
            <div style={{ background: runStep === 6 ? 'rgba(168,85,247,0.2)' : 'transparent', padding: '2px 8px', borderRadius: '4px', transition: 'background 0.3s' }}>
              <span style={{ color: COLORS.purple }}>print</span>(<span style={{ color: COLORS.green }}>"Final total:"</span>, final_total)
            </div>
          </div>
        </div>

        {/* Variable Inspector */}
        <div style={{ flex: 1, minWidth: '300px', background: COLORS.panel, borderRadius: '16px', border: `1px solid ${COLORS.border}`, padding: '24px' }}>
          <div style={{ fontSize: '0.8rem', fontWeight: 900, color: COLORS.subtext, letterSpacing: '2px', marginBottom: '24px', display: 'flex', alignItems: 'center', gap: '8px' }}>
            <Database size={16} /> VARIABLE STATE
          </div>
          
          <div style={{ display: 'flex', flexDirection: 'column', gap: '16px' }}>
            {[
              { name: 'price', valState: getVarState(price, parsedPrice.toString(), 'float', 0) },
              { name: 'quantity', valState: getVarState(quantity, parsedQuantity.toString(), 'int', 1) },
              { name: 'discount', valState: getVarState(discount, parsedDiscount.toString(), 'float', 2) },
              { name: 'subtotal', valState: getVarState('', subtotal.toString(), 'float', 3) },
              { name: 'discount_amount', valState: getVarState('', discountAmount.toString(), 'float', 4) },
              { name: 'final_total', valState: getVarState('', finalTotal.toString(), 'float', 5) },
            ].map((v, i) => (
              <div key={i} style={{ display: 'flex', justifyContent: 'space-between', alignItems: 'center', paddingBottom: '12px', borderBottom: `1px dashed ${COLORS.border}` }}>
                <span style={{ fontFamily: '"JetBrains Mono", monospace', fontWeight: 800 }}>{v.name}</span>
                <div style={{ textAlign: 'right' }}>
                  <div style={{ fontFamily: '"JetBrains Mono", monospace', fontWeight: 900, color: v.valState.val !== '—' ? COLORS.cyan : COLORS.subtext }}>{v.valState.val}</div>
                  {v.valState.type && <div style={{ fontSize: '0.75rem', color: COLORS.subtext }}>{v.valState.type}</div>}
                </div>
              </div>
            ))}
          </div>
        </div>

      </div>

      {/* 11 & 12. CALCULATION VISUALIZATION (Execution Trace) */}
      <AnimatePresence>
        {runStep >= 3 && (
          <motion.div initial={{ opacity: 0, y: 20 }} animate={{ opacity: 1, y: 0 }} style={{ marginBottom: '80px' }}>
            <SectionTitle badge="TRACE">Execution Trace</SectionTitle>
            
            <div style={{ display: 'flex', flexDirection: 'column', gap: '16px' }}>
              {/* Trace 1 */}
              <div style={{ background: COLORS.panel, padding: '24px', borderRadius: '16px', border: `1px solid ${COLORS.border}`, display: 'flex', alignItems: 'center', justifyContent: 'space-between', flexWrap: 'wrap', gap: '16px' }}>
                <div style={{ flex: 1, minWidth: '200px' }}>
                  <div style={{ fontSize: '0.8rem', color: COLORS.subtext, fontWeight: 800, marginBottom: '8px' }}>subtotal = price * quantity</div>
                  <div style={{ display: 'flex', alignItems: 'center', gap: '12px', fontFamily: '"JetBrains Mono", monospace', fontSize: '1.5rem', fontWeight: 900 }}>
                    <span style={{ color: COLORS.cyan }}>{parsedPrice}</span>
                    <span style={{ color: COLORS.subtext }}>×</span>
                    <span style={{ color: COLORS.cyan }}>{parsedQuantity}</span>
                    <span style={{ color: COLORS.subtext }}>=</span>
                    <span style={{ color: COLORS.amber }}>{subtotal}</span>
                  </div>
                </div>
              </div>

              {/* Trace 2 */}
              {runStep >= 4 && (
                <motion.div initial={{ opacity: 0, y: 10 }} animate={{ opacity: 1, y: 0 }} style={{ background: COLORS.panel, padding: '24px', borderRadius: '16px', border: `1px solid ${COLORS.border}`, display: 'flex', alignItems: 'center', justifyContent: 'space-between', flexWrap: 'wrap', gap: '16px' }}>
                  <div style={{ flex: 1, minWidth: '200px' }}>
                    <div style={{ fontSize: '0.8rem', color: COLORS.subtext, fontWeight: 800, marginBottom: '8px' }}>discount_amount = subtotal * discount / 100</div>
                    <div style={{ display: 'flex', alignItems: 'center', gap: '12px', fontFamily: '"JetBrains Mono", monospace', fontSize: '1.5rem', fontWeight: 900 }}>
                      <span style={{ color: COLORS.amber }}>{subtotal}</span>
                      <span style={{ color: COLORS.subtext }}>×</span>
                      <span style={{ color: COLORS.cyan }}>{parsedDiscount}</span>
                      <span style={{ color: COLORS.subtext }}>/ 100</span>
                      <span style={{ color: COLORS.subtext }}>=</span>
                      <span style={{ color: COLORS.amber }}>{discountAmount}</span>
                    </div>
                  </div>
                </motion.div>
              )}

              {/* Trace 3 */}
              {runStep >= 5 && (
                <motion.div initial={{ opacity: 0, y: 10 }} animate={{ opacity: 1, y: 0 }} style={{ background: COLORS.panel, padding: '24px', borderRadius: '16px', border: `1px solid ${COLORS.border}`, display: 'flex', alignItems: 'center', justifyContent: 'space-between', flexWrap: 'wrap', gap: '16px' }}>
                  <div style={{ flex: 1, minWidth: '200px' }}>
                    <div style={{ fontSize: '0.8rem', color: COLORS.subtext, fontWeight: 800, marginBottom: '8px' }}>final_total = subtotal - discount_amount</div>
                    <div style={{ display: 'flex', alignItems: 'center', gap: '12px', fontFamily: '"JetBrains Mono", monospace', fontSize: '1.5rem', fontWeight: 900 }}>
                      <span style={{ color: COLORS.amber }}>{subtotal}</span>
                      <span style={{ color: COLORS.subtext }}>−</span>
                      <span style={{ color: COLORS.amber }}>{discountAmount}</span>
                      <span style={{ color: COLORS.subtext }}>=</span>
                      <span style={{ color: COLORS.green }}>{finalTotal}</span>
                    </div>
                  </div>
                </motion.div>
              )}

              {/* RECEIPT PREVIEW */}
              {runStep >= 6 && (
                <motion.div initial={{ opacity: 0, y: 20 }} animate={{ opacity: 1, y: 0 }} style={{ marginTop: '24px', display: 'flex', justifyContent: 'center' }}>
                  <div style={{ background: '#000', borderRadius: '16px', border: `1px solid ${COLORS.border}`, padding: '40px', fontFamily: '"JetBrains Mono", monospace', width: '400px' }}>
                    <div style={{ textAlign: 'center', borderBottom: `1px dashed ${COLORS.subtext}`, paddingBottom: '16px', marginBottom: '16px', color: COLORS.text, fontWeight: 900, letterSpacing: '2px' }}>
                      PYTHON STORE
                    </div>
                    <div style={{ display: 'flex', justifyContent: 'space-between', color: COLORS.subtext, marginBottom: '8px' }}><span>Price</span><span>₹{parsedPrice.toFixed(2)}</span></div>
                    <div style={{ display: 'flex', justifyContent: 'space-between', color: COLORS.subtext, marginBottom: '24px' }}><span>Quantity</span><span>{parsedQuantity}</span></div>
                    
                    <div style={{ display: 'flex', justifyContent: 'space-between', color: COLORS.text, marginBottom: '8px' }}><span>Subtotal</span><span>₹{subtotal.toFixed(2)}</span></div>
                    <div style={{ display: 'flex', justifyContent: 'space-between', color: COLORS.subtext, marginBottom: '24px' }}><span>Discount ({parsedDiscount}%)</span><span>-₹{discountAmount.toFixed(2)}</span></div>
                    
                    <div style={{ borderTop: `1px dashed ${COLORS.subtext}`, paddingTop: '16px', display: 'flex', justifyContent: 'space-between', color: COLORS.green, fontWeight: 900, fontSize: '1.2rem' }}>
                      <span>TOTAL</span><span>₹{finalTotal.toFixed(2)}</span>
                    </div>
                  </div>
                </motion.div>
              )}
            </div>
          </motion.div>
        )}
      </AnimatePresence>

      {/* 17. DEBUGGING CHALLENGE */}
      <SectionTitle badge="CHALLENGE">The Debugging Challenge</SectionTitle>
      <div style={{ background: 'rgba(244,63,94,0.05)', borderRadius: '24px', border: `1px solid rgba(244,63,94,0.3)`, padding: '40px', marginBottom: '80px' }}>
        <div style={{ display: 'flex', alignItems: 'center', gap: '12px', color: COLORS.red, fontSize: '1.2rem', fontWeight: 900, letterSpacing: '1px', marginBottom: '24px' }}>
          <Bug size={24} /> DELIBERATELY BROKEN CODE
        </div>
        <p style={{ fontSize: '1.1rem', color: COLORS.text, marginBottom: '32px' }}>
          A student wrote this simplified checkout. If the user enters <code>10</code>, they expect <code>20</code>. But they get <code>1010</code>. Why?
        </p>

        <div style={{ display: 'flex', gap: '40px', flexWrap: 'wrap', marginBottom: '40px' }}>
          <div style={{ flex: 1, background: '#000', borderRadius: '12px', padding: '24px', fontFamily: '"JetBrains Mono", monospace', fontSize: '1.1rem', color: '#e2e8f0', border: `1px dashed ${COLORS.red}` }}>
            <div>price = <span style={{ color: COLORS.purple }}>input</span>(<span style={{ color: COLORS.green }}>"Price: "</span>)</div>
            <div>quantity = <span style={{ color: COLORS.cyan }}>2</span></div>
            <br/>
            <div>subtotal = price * quantity</div>
            <br/>
            <div><span style={{ color: COLORS.purple }}>print</span>(subtotal)</div>
          </div>
          <div style={{ flex: 1, background: COLORS.panel, borderRadius: '12px', padding: '24px', display: 'flex', flexDirection: 'column', gap: '16px', border: `1px solid ${COLORS.border}` }}>
            <div style={{ color: COLORS.subtext, fontWeight: 800, fontSize: '0.8rem' }}>EXPECTED OUTPUT:</div>
            <div style={{ fontFamily: '"JetBrains Mono", monospace', fontSize: '1.5rem', fontWeight: 900, color: COLORS.green }}>20</div>
            <div style={{ color: COLORS.subtext, fontWeight: 800, fontSize: '0.8rem', marginTop: '16px' }}>ACTUAL OUTPUT:</div>
            <div style={{ fontFamily: '"JetBrains Mono", monospace', fontSize: '1.5rem', fontWeight: 900, color: COLORS.red }}>1010</div>
          </div>
        </div>

        <div style={{ marginBottom: '24px', fontWeight: 800, fontSize: '1.1rem' }}>What should you inspect first?</div>
        <div style={{ display: 'flex', flexDirection: 'column', gap: '12px' }}>
          {[
            { id: 'A', text: 'price value' },
            { id: 'B', text: 'price type' },
            { id: 'C', text: 'quantity variable' },
            { id: 'D', text: 'print()' }
          ].map(opt => (
            <button 
              key={opt.id}
              onClick={() => setDebugAnswer(opt.id)}
              style={{ padding: '16px 24px', background: debugAnswer === opt.id ? (opt.id === 'B' ? 'rgba(16,185,129,0.1)' : 'rgba(244,63,94,0.1)') : COLORS.panel, border: `1px solid ${debugAnswer === opt.id ? (opt.id === 'B' ? COLORS.green : COLORS.red) : COLORS.border}`, color: COLORS.text, borderRadius: '12px', fontSize: '1.1rem', fontWeight: 800, cursor: 'pointer', textAlign: 'left', display: 'flex', alignItems: 'center', gap: '16px' }}
            >
              <div style={{ width: '32px', height: '32px', borderRadius: '8px', background: COLORS.bg, display: 'flex', alignItems: 'center', justifyContent: 'center' }}>{opt.id}</div>
              {opt.text}
              {debugAnswer === opt.id && (
                <div style={{ marginLeft: 'auto' }}>
                  {opt.id === 'B' ? <CheckCircle2 color={COLORS.green} /> : <XCircle color={COLORS.red} />}
                </div>
              )}
            </button>
          ))}
        </div>

        <AnimatePresence>
          {debugAnswer === 'B' && (
            <motion.div initial={{ opacity: 0, height: 0 }} animate={{ opacity: 1, height: 'auto' }} style={{ marginTop: '40px', overflow: 'hidden' }}>
              <div style={{ padding: '30px', background: COLORS.bg, borderRadius: '16px', border: `1px solid ${COLORS.green}` }}>
                <div style={{ display: 'flex', gap: '40px', flexWrap: 'wrap' }}>
                  <div style={{ flex: 1 }}>
                    <div style={{ color: COLORS.green, fontWeight: 900, marginBottom: '16px', display: 'flex', alignItems: 'center', gap: '8px' }}><CheckCircle2 /> CORRECT!</div>
                    <p style={{ color: COLORS.subtext, lineHeight: 1.6, marginBottom: '24px' }}>
                      The `input()` function always returns a string (text). If you multiply a string by 2, Python repeats it: `"10" * 2 = "1010"`.
                    </p>
                    <div style={{ background: '#000', padding: '16px', borderRadius: '12px', fontFamily: '"JetBrains Mono", monospace' }}>
                      <div style={{ color: COLORS.red, textDecoration: 'line-through' }}>- price = input("Price: ")</div>
                      <div style={{ color: COLORS.green }}>+ price = float(input("Price: "))</div>
                    </div>
                  </div>
                  <div style={{ flex: 1, background: COLORS.panel, borderRadius: '12px', padding: '24px', display: 'flex', flexDirection: 'column', alignItems: 'center', justifyContent: 'center' }}>
                    <div style={{ fontSize: '0.8rem', fontWeight: 900, color: COLORS.subtext, letterSpacing: '1px', marginBottom: '16px' }}>ONE CHANGE</div>
                    <div style={{ fontFamily: '"JetBrains Mono", monospace', fontSize: '1.5rem', fontWeight: 900, color: COLORS.blue }}>"10"</div>
                    <ArrowDown size={20} color={COLORS.border} style={{ margin: '8px 0' }} />
                    <div style={{ background: 'rgba(6,182,212,0.1)', color: COLORS.cyan, padding: '4px 12px', borderRadius: '4px', fontFamily: '"JetBrains Mono", monospace', fontWeight: 800 }}>float()</div>
                    <ArrowDown size={20} color={COLORS.border} style={{ margin: '8px 0' }} />
                    <div style={{ fontFamily: '"JetBrains Mono", monospace', fontSize: '1.5rem', fontWeight: 900, color: COLORS.cyan }}>10.0</div>
                    <ArrowDown size={20} color={COLORS.border} style={{ margin: '8px 0' }} />
                    <div style={{ fontFamily: '"JetBrains Mono", monospace', fontSize: '1.5rem', fontWeight: 900, color: COLORS.amber }}>10.0 * 2 = 20.0</div>
                  </div>
                </div>
              </div>
            </motion.div>
          )}
        </AnimatePresence>
      </div>

      {/* 23. MINI PROJECT COMPLETION */}
      <div style={{ background: 'rgba(16,185,129,0.05)', borderRadius: '24px', border: `1px solid rgba(16,185,129,0.3)`, padding: '40px', textAlign: 'center' }}>
        <CheckCircle2 size={48} color={COLORS.green} style={{ margin: '0 auto 24px auto' }} />
        <h2 style={{ fontSize: '2rem', fontWeight: 900, color: COLORS.text, marginBottom: '16px' }}>Checkout Program Working</h2>
        <p style={{ fontSize: '1.1rem', color: COLORS.subtext, maxWidth: '600px', margin: '0 auto 32px auto', lineHeight: 1.6 }}>
          Congratulations — you built a small working command-line application using Python fundamentals. You understand what happens to data as it moves through a program.
        </p>
        <div style={{ display: 'flex', justifyContent: 'center', gap: '24px', flexWrap: 'wrap' }}>
          <div style={{ background: COLORS.bg, padding: '16px 24px', borderRadius: '12px', border: `1px solid ${COLORS.border}`, display: 'flex', alignItems: 'center', gap: '12px' }}>
            <CheckCircle2 size={20} color={COLORS.green} /> <span style={{ fontWeight: 800 }}>Inputs & Types</span>
          </div>
          <div style={{ background: COLORS.bg, padding: '16px 24px', borderRadius: '12px', border: `1px solid ${COLORS.border}`, display: 'flex', alignItems: 'center', gap: '12px' }}>
            <CheckCircle2 size={20} color={COLORS.green} /> <span style={{ fontWeight: 800 }}>Calculations</span>
          </div>
          <div style={{ background: COLORS.bg, padding: '16px 24px', borderRadius: '12px', border: `1px solid ${COLORS.border}`, display: 'flex', alignItems: 'center', gap: '12px' }}>
            <CheckCircle2 size={20} color={COLORS.green} /> <span style={{ fontWeight: 800 }}>Receipt Output</span>
          </div>
        </div>
      </div>

    </div>
  );
};
