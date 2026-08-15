import React, { useState, useEffect } from 'react';
import { motion, AnimatePresence } from 'framer-motion';
import { Play, Pause, ArrowDown, ArrowRight, Terminal as TerminalIcon, SkipBack, SkipForward, RotateCcw, Info, Activity } from 'lucide-react';

const COLORS = {
  blue: '#3b82f6', // code/value
  green: '#10b981', // completed/result
  amber: '#f59e0b', // operation being investigated
  purple: '#a855f7', // current learning step
  red: '#f43f5e', // error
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

const TokenInspector = () => {
  const [activeToken, setActiveToken] = useState<string | null>(null);

  const tokens = [
    { id: '2', type: 'VALUE', val: '2', role: 'Number used by the expression.' },
    { id: '+', type: 'OPERATOR', val: '+', role: 'Addition.' },
    { id: '3', type: 'VALUE', val: '3', role: 'Number used by the expression.' },
    { id: '*', type: 'OPERATOR', val: '*', role: 'Multiplication.' },
    { id: '4', type: 'VALUE', val: '4', role: 'Number used by the expression.' },
  ];

  return (
    <div style={{ background: COLORS.panel, borderRadius: '16px', border: `1px solid ${COLORS.border}`, padding: '40px', display: 'flex', flexDirection: 'column', alignItems: 'center', marginBottom: '24px' }}>
      <h3 style={{ margin: '0 0 12px 0', color: COLORS.text }}>Click any piece to inspect it</h3>
      <div style={{ display: 'flex', gap: '8px', fontSize: '2rem', fontFamily: '"JetBrains Mono", monospace', fontWeight: 800, marginBottom: '24px' }}>
        {tokens.map((t) => (
          <button
            key={t.id}
            onClick={() => setActiveToken(t.id)}
            style={{
              background: activeToken === t.id ? 'rgba(59,130,246,0.2)' : COLORS.bg,
              color: activeToken === t.id ? COLORS.blue : COLORS.text,
              border: `2px solid ${activeToken === t.id ? COLORS.blue : COLORS.border}`,
              padding: '8px 16px',
              borderRadius: '8px',
              cursor: 'pointer',
              transition: 'all 0.2s'
            }}
          >
            {t.val}
          </button>
        ))}
      </div>

      <div style={{ minHeight: '120px', width: '100%', maxWidth: '400px', background: COLORS.bg, borderRadius: '12px', border: `1px solid ${COLORS.border}`, padding: '24px', display: 'flex', flexDirection: 'column', justifyContent: 'center' }}>
        {activeToken ? (
          <AnimatePresence mode="wait">
            <motion.div
              key={activeToken}
              initial={{ opacity: 0, y: 10 }}
              animate={{ opacity: 1, y: 0 }}
              exit={{ opacity: 0, y: -10 }}
            >
              <div style={{ fontSize: '0.8rem', color: COLORS.purple, fontWeight: 800, letterSpacing: '1px', marginBottom: '8px' }}>
                {tokens.find(t => t.id === activeToken)?.type}
              </div>
              <div style={{ fontSize: '2rem', fontFamily: '"JetBrains Mono", monospace', fontWeight: 900, color: COLORS.blue, marginBottom: '8px' }}>
                {tokens.find(t => t.id === activeToken)?.val}
              </div>
              <div style={{ color: COLORS.subtext, fontSize: '1rem' }}>
                ROLE: {tokens.find(t => t.id === activeToken)?.role}
              </div>
            </motion.div>
          </AnimatePresence>
        ) : (
          <div style={{ color: COLORS.subtext, textAlign: 'center', fontStyle: 'italic' }}>
            Select a piece above.
          </div>
        )}
      </div>
    </div>
  );
};

const TraceEvaluationLab = () => {
  const [step, setStep] = useState(0);

  // Debugger state
  const [traceStep, setTraceStep] = useState(0);
  const [tracePredicted, setTracePredicted] = useState(false);
  const [predictionInput, setPredictionInput] = useState('');

  // Expression Type state
  const [exprType, setExprType] = useState(1); // 1 = 2+3*4, 2 = (2+3)*4, 3 = 20-6/2, 4 = (20-6)/2

  // Handle reset when changing expression
  useEffect(() => {
    setTraceStep(0);
    setTracePredicted(false);
    setPredictionInput('');
  }, [exprType]);

  const getTraceState = () => {
    if (exprType === 1) { // 2 + 3 * 4
      return [
        { label: "STEP 0: ORIGINAL EXPRESSION", expr: <><span style={{ color: COLORS.text }}>2</span> <span style={{ color: COLORS.text }}>+</span> <span style={{ color: COLORS.text }}>3</span> <span style={{ color: COLORS.text }}>*</span> <span style={{ color: COLORS.text }}>4</span></>, pyAction: "Read the expression.", why: "Python has not calculated the expression yet.", highlight: false },
        { label: "STEP 1: FIRST OPERATION", expr: <>2 + <span style={{ color: COLORS.amber, background: 'rgba(245,158,11,0.1)', padding: '4px 8px', borderRadius: '4px' }}>3 * 4</span></>, pyAction: "Find the operation that should happen first.", why: "Multiplication is evaluated before addition, so Python completes this part first.", highlight: true, change: "3 * 4 → 12" },
        { label: "STEP 2: INTERMEDIATE EXPRESSION", expr: <>2 + <span style={{ color: COLORS.blue }}>12</span></>, pyAction: "Replace the completed operation with its value.", why: "Python has simplified one part of the expression. The expression is not finished yet.", highlight: false },
        { label: "STEP 3: NEXT OPERATION", expr: <><span style={{ color: COLORS.amber, background: 'rgba(245,158,11,0.1)', padding: '4px 8px', borderRadius: '4px' }}>2 + 12</span></>, pyAction: "Continue evaluating.", why: "Only one operation remains.", highlight: true, change: "2 + 12 → 14" },
        { label: "STEP 4: FINAL RESULT", expr: <><span style={{ color: COLORS.green }}>14</span></>, pyAction: "Store the final value.", why: "The expression has been completely evaluated, so Python can store the final value in `result`.", highlight: false, isFinal: true }
      ];
    } else if (exprType === 2) { // (2 + 3) * 4
      return [
        { label: "STEP 0: ORIGINAL EXPRESSION", expr: <><span style={{ color: COLORS.text }}>(2 + 3) * 4</span></>, pyAction: "Read the expression.", why: "Python has not calculated the expression yet.", highlight: false },
        { label: "STEP 1: FIRST OPERATION", expr: <><span style={{ color: COLORS.amber, background: 'rgba(245,158,11,0.1)', padding: '4px 8px', borderRadius: '4px' }}>(2 + 3)</span> * 4</>, pyAction: "Find the operation that should happen first.", why: "Parentheses group parts of an expression to be evaluated first.", highlight: true, change: "(2 + 3) → 5" },
        { label: "STEP 2: INTERMEDIATE EXPRESSION", expr: <><span style={{ color: COLORS.blue }}>5</span> * 4</>, pyAction: "Replace the completed operation with its value.", why: "Python has simplified one part of the expression.", highlight: false },
        { label: "STEP 3: NEXT OPERATION", expr: <><span style={{ color: COLORS.amber, background: 'rgba(245,158,11,0.1)', padding: '4px 8px', borderRadius: '4px' }}>5 * 4</span></>, pyAction: "Continue evaluating.", why: "Only one operation remains.", highlight: true, change: "5 * 4 → 20" },
        { label: "STEP 4: FINAL RESULT", expr: <><span style={{ color: COLORS.green }}>20</span></>, pyAction: "Store the final value.", why: "The expression has been completely evaluated.", highlight: false, isFinal: true }
      ];
    }
    return [];
  };

  const states = getTraceState();
  const currentState = states[traceStep];

  return (
    <div style={{ maxWidth: '1000px', margin: '0 auto', fontFamily: '"Inter", sans-serif', color: COLORS.text }}>

      {/* 1. HERO */}
      <div style={{ textAlign: 'center', marginBottom: '24px', paddingTop: '10px', fontFamily: '"Inter", sans-serif' }}>
        <div className="text-[#94a3b8] text-sm font-extrabold tracking-widest mb-4 uppercase">
          SECTION 04
        </div>
        <h1 style={{ fontSize: '2.25rem', fontWeight: 900, letterSpacing: '-1.5px', marginTop: 0, marginBottom: '16px', color: '#f8fafc', lineHeight: 1.2, fontFamily: '"Inter", sans-serif' }}>
          Trace One Evaluation
        </h1>
        <p style={{ fontSize: '1.1rem', color: COLORS.purple, fontStyle: 'italic', maxWidth: '600px', margin: '0 auto', fontWeight: 600 }}>
          "Slow Python down and watch one expression become a result."
        </p>

        <div style={{ display: 'flex', justifyContent: 'center', alignItems: 'center', gap: '16px', marginTop: '40px', fontSize: '1rem', fontWeight: 800, color: COLORS.subtext, letterSpacing: '1px' }}>
          <span style={{ color: COLORS.text }}>EXPRESSION</span> <ArrowRight size={16} />
          <span style={{ color: COLORS.blue }}>STEP</span> <ArrowRight size={16} />
          <span style={{ color: COLORS.blue }}>STEP</span> <ArrowRight size={16} />
          <span style={{ color: COLORS.green }}>RESULT</span>
        </div>

        <div style={{ marginTop: '30px', padding: '24px', background: COLORS.panel, borderRadius: '16px', border: `1px solid ${COLORS.border}`, maxWidth: '700px', margin: '30px auto 0 auto' }}>
          <p style={{ fontSize: '1.1rem', margin: 0, lineHeight: 1.6, color: COLORS.subtext }}>
            Tracing means following an expression step by step instead of jumping directly to the final answer.
          </p>
        </div>
      </div>

      {/* 2. REAL EXAMPLE SEPARATION */}
      <SectionTitle>Before storing, Python must evaluate.</SectionTitle>
      <div style={{ background: COLORS.panel, borderRadius: '16px', border: `1px solid ${COLORS.border}`, padding: '40px', marginBottom: '24px', display: 'flex', flexDirection: 'column', alignItems: 'center' }}>
        <div style={{ fontSize: '2rem', fontFamily: '"JetBrains Mono", monospace', fontWeight: 800, marginBottom: '30px', display: 'flex', alignItems: 'center', gap: '20px' }}>
          <span style={{ color: COLORS.text }}>result = 2 + 3 * 4</span>
        </div>
        <p style={{ color: COLORS.subtext, fontSize: '1.1rem', marginBottom: '30px', textAlign: 'center' }}>
          "Before Python can store the result, it has to evaluate the expression on the right."
        </p>

        <div style={{ display: 'flex', alignItems: 'center', gap: '20px', fontSize: '2.5rem', fontFamily: '"JetBrains Mono", monospace', fontWeight: 800 }}>
          <div style={{ color: COLORS.subtext }}>result = </div>
          <div style={{ padding: '16px 24px', border: `2px dashed ${COLORS.blue}`, borderRadius: '12px', background: 'rgba(59,130,246,0.05)', position: 'relative' }}>
            <div style={{ position: 'absolute', bottom: '-28px', left: '50%', transform: 'translateX(-50%)', fontSize: '0.8rem', color: COLORS.blue, letterSpacing: '2px' }}>EXPRESSION</div>
            <span style={{ color: COLORS.text }}>2 + 3 * 4</span>
          </div>
        </div>

        <p style={{ color: COLORS.text, fontSize: '1.1rem', marginTop: '40px', fontWeight: 600 }}>
          The right side is what Python evaluates.
        </p>
      </div>

      {/* 11. TOKEN INSPECTOR */}
      <TokenInspector />

      {/* 3-8, 10, 14, 17, 19. TRACE LAB & DEBUGGER */}
      <SectionTitle badge="INTERACTIVE DEBUGGER">Python Expression Trace</SectionTitle>

      {!tracePredicted ? (
        <div style={{ background: COLORS.panel, borderRadius: '16px', border: `1px solid ${COLORS.border}`, padding: '40px', display: 'flex', flexDirection: 'column', alignItems: 'center', marginBottom: '80px' }}>
          <h3 style={{ margin: '0 0 12px 0', color: COLORS.text, fontSize: '1.5rem' }}>Prediction Before Trace</h3>
          <div style={{ fontSize: '2.5rem', fontFamily: '"JetBrains Mono", monospace', fontWeight: 800, marginBottom: '24px' }}>
            <span style={{ color: COLORS.subtext }}>result = </span>
            {exprType === 1 ? '2 + 3 * 4' : '(2 + 3) * 4'}
          </div>
          <div style={{ fontSize: '1.1rem', color: COLORS.text, marginBottom: '24px' }}>What do you think the final value will be?</div>

          <div style={{ display: 'flex', gap: '16px' }}>
            <input
              type="text"
              value={predictionInput}
              onChange={(e) => setPredictionInput(e.target.value)}
              placeholder="Your answer"
              style={{ padding: '12px 24px', borderRadius: '8px', border: `1px solid ${COLORS.border}`, background: COLORS.bg, color: COLORS.text, fontSize: '1.1rem', fontFamily: '"JetBrains Mono", monospace', width: '150px', textAlign: 'center', outline: 'none' }}
            />
            <button
              onClick={() => {
                if (predictionInput) setTracePredicted(true);
              }}
              style={{ background: COLORS.purple, color: '#fff', border: 'none', padding: '12px 32px', borderRadius: '8px', fontSize: '1.1rem', fontWeight: 700, cursor: 'pointer' }}
            >
              Start Trace
            </button>
          </div>
        </div>
      ) : (
        <div style={{ marginBottom: '80px' }}>

          <div style={{ display: 'flex', gap: '20px', marginBottom: '20px' }}>
            {/* Main Trace Area */}
            <div style={{ flex: 2, background: COLORS.bg, borderRadius: '16px', border: `1px solid ${COLORS.border}`, overflow: 'hidden', display: 'flex', flexDirection: 'column' }}>
              <div style={{ padding: '16px 24px', background: COLORS.panel, borderBottom: `1px solid ${COLORS.border}`, display: 'flex', justifyContent: 'space-between', alignItems: 'center' }}>
                <div style={{ color: COLORS.subtext, fontSize: '0.9rem', fontWeight: 800, letterSpacing: '1px' }}>{currentState.label}</div>
                <div style={{ color: COLORS.purple, fontSize: '0.9rem', fontWeight: 800 }}>STEP {traceStep} / {states.length - 1}</div>
              </div>

              <div style={{ padding: '60px 40px', flex: 1, display: 'flex', flexDirection: 'column', alignItems: 'center', justifyContent: 'center', minHeight: '300px' }}>

                <AnimatePresence mode="wait">
                  <motion.div
                    key={traceStep}
                    initial={{ opacity: 0, scale: 0.95 }}
                    animate={{ opacity: 1, scale: 1 }}
                    exit={{ opacity: 0 }}
                    transition={{ duration: 0.3 }}
                    style={{ fontSize: '3rem', fontFamily: '"JetBrains Mono", monospace', fontWeight: 900, textAlign: 'center' }}
                  >
                    {!currentState.isFinal && <span style={{ color: COLORS.subtext }}>result = </span>}
                    {currentState.isFinal ? <span style={{ color: COLORS.subtext }}>result = </span> : null}
                    {currentState.expr}
                  </motion.div>
                </AnimatePresence>

                <AnimatePresence>
                  {currentState.highlight && currentState.change && (
                    <motion.div
                      initial={{ opacity: 0, y: 20 }}
                      animate={{ opacity: 1, y: 0 }}
                      style={{ marginTop: '40px', padding: '16px 32px', background: 'rgba(245,158,11,0.1)', border: `1px solid rgba(245,158,11,0.3)`, borderRadius: '12px', color: COLORS.amber, fontFamily: '"JetBrains Mono", monospace', fontSize: '1.5rem', fontWeight: 800 }}
                    >
                      {currentState.change}
                    </motion.div>
                  )}
                </AnimatePresence>

              </div>

              {/* Debugger Controls */}
              <div style={{ padding: '16px 24px', background: COLORS.panel, borderTop: `1px solid ${COLORS.border}`, display: 'flex', justifyContent: 'center', gap: '16px' }}>
                <button
                  onClick={() => setTraceStep(0)}
                  style={{ background: COLORS.bg, color: COLORS.subtext, border: `1px solid ${COLORS.border}`, padding: '8px 16px', borderRadius: '8px', cursor: 'pointer', display: 'flex', alignItems: 'center', gap: '8px' }}
                >
                  <RotateCcw size={18} /> Reset
                </button>
                <button
                  onClick={() => setTraceStep(Math.max(0, traceStep - 1))}
                  disabled={traceStep === 0}
                  style={{ background: COLORS.bg, color: traceStep === 0 ? COLORS.border : COLORS.text, border: `1px solid ${COLORS.border}`, padding: '8px 16px', borderRadius: '8px', cursor: traceStep === 0 ? 'not-allowed' : 'pointer', display: 'flex', alignItems: 'center', gap: '8px' }}
                >
                  <SkipBack size={18} /> Prev
                </button>
                <button
                  onClick={() => setTraceStep(Math.min(states.length - 1, traceStep + 1))}
                  disabled={traceStep === states.length - 1}
                  style={{ background: COLORS.blue, color: '#fff', border: 'none', padding: '8px 24px', borderRadius: '8px', cursor: traceStep === states.length - 1 ? 'not-allowed' : 'pointer', display: 'flex', alignItems: 'center', gap: '8px', fontWeight: 700 }}
                >
                  Next <SkipForward size={18} />
                </button>
              </div>
            </div>

            {/* Side Panels */}
            <div style={{ flex: 1, display: 'flex', flexDirection: 'column', gap: '20px' }}>

              {/* Computer View */}
              <div style={{ background: COLORS.panel, borderRadius: '16px', border: `1px solid ${COLORS.border}`, padding: '24px' }}>
                <div style={{ display: 'flex', alignItems: 'center', gap: '8px', color: COLORS.subtext, fontSize: '0.8rem', fontWeight: 800, letterSpacing: '1px', marginBottom: '16px' }}>
                  <TerminalIcon size={16} /> WHAT PYTHON IS DOING
                </div>
                <div style={{ fontSize: '1.1rem', color: COLORS.text, lineHeight: 1.5 }}>
                  {currentState.pyAction}
                </div>
              </div>

              {/* Why Panel */}
              <div style={{ background: 'rgba(168,85,247,0.05)', borderRadius: '16px', border: `1px solid rgba(168,85,247,0.2)`, padding: '24px', flex: 1 }}>
                <div style={{ display: 'flex', alignItems: 'center', gap: '8px', color: COLORS.purple, fontSize: '0.8rem', fontWeight: 800, letterSpacing: '1px', marginBottom: '16px' }}>
                  <Info size={16} /> WHY THIS STEP?
                </div>
                <div style={{ fontSize: '1.1rem', color: COLORS.text, lineHeight: 1.6 }}>
                  {currentState.why}
                </div>
              </div>

            </div>
          </div>

          {/* Try Another */}
          <div style={{ textAlign: 'center', marginTop: '20px' }}>
            <span style={{ color: COLORS.subtext, marginRight: '16px' }}>Try Another Expression:</span>
            <button
              onClick={() => setExprType(1)}
              style={{ background: exprType === 1 ? 'rgba(59,130,246,0.2)' : COLORS.bg, color: exprType === 1 ? COLORS.blue : COLORS.subtext, border: `1px solid ${exprType === 1 ? COLORS.blue : COLORS.border}`, padding: '8px 16px', borderRadius: '8px', cursor: 'pointer', fontFamily: '"JetBrains Mono", monospace', marginRight: '12px' }}
            >
              2 + 3 * 4
            </button>
            <button
              onClick={() => setExprType(2)}
              style={{ background: exprType === 2 ? 'rgba(168,85,247,0.2)' : COLORS.bg, color: exprType === 2 ? COLORS.purple : COLORS.subtext, border: `1px solid ${exprType === 2 ? COLORS.purple : COLORS.border}`, padding: '8px 16px', borderRadius: '8px', cursor: 'pointer', fontFamily: '"JetBrains Mono", monospace' }}
            >
              (2 + 3) * 4
            </button>
          </div>

        </div>
      )}

      {/* 9. COMPLETE TRACE TIMELINE */}
      <AnimatePresence>
        {traceStep === states.length - 1 && (
          <motion.div initial={{ opacity: 0, y: 20 }} animate={{ opacity: 1, y: 0 }} style={{ marginBottom: '80px' }}>
            <SectionTitle badge="SUMMARY">Complete Trace Timeline</SectionTitle>
            <div style={{ background: COLORS.panel, borderRadius: '16px', border: `1px solid ${COLORS.border}`, padding: '40px', display: 'flex', flexDirection: 'column', gap: '20px' }}>
              {states.map((s, i) => (
                <div key={i} style={{ display: 'flex', alignItems: 'center', gap: '24px' }}>
                  <div style={{ width: '40px', height: '40px', borderRadius: '50%', background: i === states.length - 1 ? 'rgba(16,185,129,0.2)' : 'rgba(59,130,246,0.1)', border: `2px solid ${i === states.length - 1 ? COLORS.green : COLORS.blue}`, display: 'flex', alignItems: 'center', justifyContent: 'center', color: i === states.length - 1 ? COLORS.green : COLORS.blue, fontWeight: 800 }}>
                    {i}
                  </div>
                  <div style={{ flex: 1, padding: '16px 24px', background: COLORS.bg, borderRadius: '12px', border: `1px solid ${COLORS.border}`, display: 'flex', justifyContent: 'space-between', alignItems: 'center' }}>
                    <div style={{ display: 'flex', flexDirection: 'column', gap: '4px' }}>
                      <span style={{ fontSize: '0.8rem', color: COLORS.subtext, fontWeight: 800 }}>{s.label.split(': ')[1]}</span>
                      <span style={{ fontSize: '1.1rem', fontFamily: '"JetBrains Mono", monospace', fontWeight: 800, color: COLORS.text }}>{s.change ? s.change : s.expr}</span>
                    </div>
                    <div style={{ fontSize: '0.9rem', color: COLORS.subtext, fontStyle: 'italic', maxWidth: '300px', textAlign: 'right' }}>
                      {s.why}
                    </div>
                  </div>
                </div>
              ))}
            </div>
          </motion.div>
        )}
      </AnimatePresence>

      {/* 12. REAL PYTHON TERMINAL & 13. TRACE VS RUN */}
      <div style={{ display: 'flex', gap: '30px', flexWrap: 'wrap', marginBottom: '80px' }}>

        {/* Terminal */}
        <div style={{ flex: 1, minWidth: '300px', background: '#000', borderRadius: '12px', border: `1px solid ${COLORS.border}`, overflow: 'hidden', display: 'flex', flexDirection: 'column' }}>
          <div style={{ background: '#111', padding: '12px 20px', display: 'flex', justifyContent: 'space-between', alignItems: 'center', borderBottom: `1px solid ${COLORS.border}` }}>
            <div style={{ display: 'flex', alignItems: 'center', gap: '8px', color: COLORS.subtext, fontSize: '0.85rem', fontFamily: '"JetBrains Mono", monospace' }}>
              <TerminalIcon size={16} /> trace.py
            </div>
            <button
              onClick={() => setStep(2)}
              style={{ background: COLORS.bg, color: COLORS.text, border: `1px solid ${COLORS.border}`, padding: '6px 16px', borderRadius: '6px', fontSize: '0.9rem', fontWeight: 700, cursor: 'pointer', display: 'flex', alignItems: 'center', gap: '6px' }}
            >
              <Play size={14} /> Run in Studio
            </button>
          </div>
          <div style={{ padding: '24px', fontFamily: '"JetBrains Mono", monospace', fontSize: '1.1rem', color: '#e2e8f0', display: 'flex', flexDirection: 'column', gap: '12px', flex: 1 }}>
            <div><span style={{ color: COLORS.blue }}>result</span> = {exprType === 1 ? '2 + 3 * 4' : '(2 + 3) * 4'}</div>
            <div><span style={{ color: COLORS.purple }}>print</span>(result)</div>

            {step >= 2 && (
              <motion.div initial={{ opacity: 0 }} animate={{ opacity: 1 }} style={{ marginTop: '20px', color: COLORS.subtext, fontSize: '1rem', display: 'flex', flexDirection: 'column', gap: '8px' }}>
                <div>$ python trace.py</div>
                <div style={{ color: COLORS.text }}>{exprType === 1 ? '14' : '20'}</div>
              </motion.div>
            )}
          </div>
        </div>

        {/* Trace vs Run */}
        <div style={{ flex: 1, minWidth: '300px', background: COLORS.panel, borderRadius: '12px', border: `1px solid ${COLORS.border}`, padding: '30px' }}>
          <h3 style={{ margin: '0 0 12px 0', color: COLORS.text, fontSize: '1.1rem' }}>Trace vs Run</h3>

          <div style={{ display: 'flex', gap: '20px' }}>
            <div style={{ flex: 1, padding: '20px', background: 'rgba(59,130,246,0.05)', borderRadius: '12px', border: `1px solid rgba(59,130,246,0.2)` }}>
              <div style={{ fontSize: '0.9rem', fontWeight: 800, color: COLORS.blue, letterSpacing: '1px', marginBottom: '16px' }}>RUN</div>
              <div style={{ display: 'flex', flexDirection: 'column', alignItems: 'center', gap: '8px', fontSize: '1.1rem', fontWeight: 800 }}>
                <div>Code</div>
                <ArrowDown size={16} color={COLORS.subtext} />
                <div style={{ color: COLORS.green }}>Result</div>
              </div>
            </div>

            <div style={{ flex: 1, padding: '20px', background: 'rgba(168,85,247,0.05)', borderRadius: '12px', border: `1px solid rgba(168,85,247,0.2)` }}>
              <div style={{ fontSize: '0.9rem', fontWeight: 800, color: COLORS.purple, letterSpacing: '1px', marginBottom: '16px' }}>TRACE</div>
              <div style={{ display: 'flex', flexDirection: 'column', alignItems: 'center', gap: '8px', fontSize: '1.1rem', fontWeight: 800 }}>
                <div>Code</div>
                <ArrowDown size={16} color={COLORS.subtext} />
                <div style={{ color: COLORS.amber }}>Operation</div>
                <ArrowDown size={16} color={COLORS.subtext} />
                <div>State</div>
                <ArrowDown size={16} color={COLORS.subtext} />
                <div style={{ color: COLORS.amber }}>Operation</div>
                <ArrowDown size={16} color={COLORS.subtext} />
                <div style={{ color: COLORS.green }}>Result</div>
              </div>
            </div>
          </div>

          <div style={{ marginTop: '24px', fontSize: '1.1rem', color: COLORS.text, lineHeight: 1.6, fontStyle: 'italic' }}>
            "Running tells you <strong>WHAT</strong> happened. Tracing helps you understand <strong>WHY</strong> it happened."
          </div>
        </div>
      </div>

      {/* 21. TRACE ONE STEP YOURSELF */}
      <SectionTitle badge="YOUR TURN">Trace One Step Yourself</SectionTitle>
      <div style={{ background: COLORS.panel, borderRadius: '16px', border: `1px solid ${COLORS.border}`, padding: '40px', display: 'flex', flexDirection: 'column', alignItems: 'center', marginBottom: '80px' }}>
        <div style={{ fontSize: '2.5rem', fontFamily: '"JetBrains Mono", monospace', fontWeight: 800, marginBottom: '24px' }}>
          10 + 4 * 2
        </div>
        <div style={{ fontSize: '1.1rem', color: COLORS.text, marginBottom: '24px' }}>What should Python evaluate first?</div>

        {step < 3 ? (
          <div style={{ display: 'flex', gap: '16px', flexWrap: 'wrap', justifyContent: 'center' }}>
            <button onClick={() => { }} style={{ padding: '16px 32px', background: COLORS.bg, border: `1px solid ${COLORS.border}`, borderRadius: '8px', color: COLORS.text, fontSize: '1.1rem', fontFamily: '"JetBrains Mono", monospace', cursor: 'pointer' }}>10 + 4</button>
            <button onClick={() => setStep(3)} style={{ padding: '16px 32px', background: COLORS.bg, border: `1px solid ${COLORS.border}`, borderRadius: '8px', color: COLORS.text, fontSize: '1.1rem', fontFamily: '"JetBrains Mono", monospace', cursor: 'pointer' }}>4 * 2</button>
            <button onClick={() => { }} style={{ padding: '16px 32px', background: COLORS.bg, border: `1px solid ${COLORS.border}`, borderRadius: '8px', color: COLORS.text, fontSize: '1.1rem', fontFamily: '"JetBrains Mono", monospace', cursor: 'pointer' }}>10 * 2</button>
          </div>
        ) : (
          <div style={{ display: 'flex', flexDirection: 'column', alignItems: 'center', gap: '16px', fontFamily: '"JetBrains Mono", monospace', fontSize: '1.5rem', fontWeight: 800 }}>
            <div style={{ padding: '8px 16px', background: 'rgba(16,185,129,0.1)', color: COLORS.green, borderRadius: '8px', fontSize: '1.1rem', marginBottom: '16px' }}>Correct: 4 * 2</div>
            <div>10 + <span style={{ color: COLORS.amber }}>4 * 2</span></div>
            <ArrowDown size={20} color={COLORS.subtext} />
            <div>10 + <span style={{ color: COLORS.blue }}>8</span></div>
            <ArrowDown size={20} color={COLORS.subtext} />
            <div style={{ color: COLORS.green }}>18</div>
          </div>
        )}
      </div>

      {/* 26 & 27. FINAL MEMORY DIAGRAM & INPUT BOX */}
      {step >= 3 && (
        <motion.div initial={{ opacity: 0, y: 20 }} animate={{ opacity: 1, y: 0 }} style={{ marginBottom: '80px' }}>
          <SectionTitle badge="MENTAL MODEL">How to Trace Any Simple Expression</SectionTitle>
          <div style={{ background: 'linear-gradient(180deg, #18181b 0%, #09090b 100%)', borderRadius: '24px', border: `1px solid rgba(168,85,247,0.3)`, padding: '60px 40px', display: 'flex', flexDirection: 'column', alignItems: 'center', boxShadow: '0 20px 60px rgba(0,0,0,0.5)' }}>

            <div style={{ display: 'flex', flexDirection: 'column', alignItems: 'center', gap: '16px', fontFamily: '"JetBrains Mono", monospace', fontSize: '1.1rem', fontWeight: 800, color: COLORS.text }}>
              <div style={{ padding: '16px 32px', background: COLORS.bg, border: `2px solid ${COLORS.purple}`, borderRadius: '12px' }}>1. Read the expression</div>
              <ArrowDown size={20} color={COLORS.purple} />
              <div style={{ padding: '16px 32px', background: COLORS.bg, border: `2px solid ${COLORS.amber}`, borderRadius: '12px' }}>2. Find what happens first</div>
              <ArrowDown size={20} color={COLORS.amber} />
              <div style={{ padding: '16px 32px', background: 'rgba(245,158,11,0.1)', border: `2px solid ${COLORS.amber}`, borderRadius: '12px', color: COLORS.amber }}>3. Evaluate one part</div>
              <ArrowDown size={20} color={COLORS.blue} />
              <div style={{ padding: '16px 32px', background: 'rgba(59,130,246,0.1)', border: `2px solid ${COLORS.blue}`, borderRadius: '12px', color: COLORS.blue }}>4. Replace it with the new value</div>
              <ArrowDown size={20} color={COLORS.subtext} />
              <div style={{ padding: '16px 32px', background: COLORS.bg, border: `1px dashed ${COLORS.subtext}`, borderRadius: '12px', color: COLORS.subtext }}>5. Repeat</div>
              <ArrowDown size={20} color={COLORS.green} />
              <div style={{ fontSize: '1.5rem', color: COLORS.green }}>6. Final value</div>
            </div>

            <div style={{ width: '100%', maxWidth: '600px', marginTop: '60px', background: '#000', padding: '30px', borderRadius: '16px', border: `1px solid ${COLORS.purple}` }}>
              <div style={{ fontSize: '1.1rem', marginBottom: '16px', textAlign: 'center', fontWeight: 600 }}>
                What does tracing an expression help you understand?
              </div>
              <textarea
                placeholder="Explain it in your own words..."
                style={{ width: '100%', minHeight: '120px', padding: '16px', background: COLORS.bg, border: `1px solid ${COLORS.border}`, borderRadius: '12px', color: COLORS.text, fontSize: '1rem', outline: 'none', resize: 'vertical' }}
              />
              <div style={{ display: 'flex', justifyContent: 'center', marginTop: '16px' }}>
                <button style={{ background: COLORS.green, color: '#000', border: 'none', padding: '12px 32px', borderRadius: '8px', fontSize: '1.1rem', fontWeight: 700, cursor: 'pointer' }}>Complete Module</button>
              </div>
            </div>

          </div>
        </motion.div>
      )}

    </div>
  );
};

export default TraceEvaluationLab;
