import React, { useState } from 'react';
import { motion, AnimatePresence } from 'framer-motion';
import { 
  CheckCircle2, AlertTriangle, ArrowRight, ArrowDown, XCircle, 
  Terminal, Activity, Search, ShieldCheck, Cpu, Code, Play, Bug
} from 'lucide-react';

const COLORS = {
  blue: '#3b82f6', // runtime / info
  cyan: '#06b6d4', // values / types
  green: '#10b981', // verified fix
  amber: '#f59e0b', // hypothesis
  purple: '#a855f7', // debugging workflow
  red: '#f43f5e', // failure
  bg: '#09090b',
  panel: '#18181b',
  text: '#f8fafc',
  subtext: '#94a3b8',
  border: '#27272a',
};

const SectionTitle = ({ children, badge }: { children: React.ReactNode, badge?: string }) => (
  <div style={{ margin: '80px 0 30px 0' }}>
    {badge && (
      <span style={{ display: 'inline-block', background: 'rgba(168,85,247,0.1)', color: COLORS.purple, padding: '4px 12px', borderRadius: '4px', fontSize: '0.75rem', fontWeight: 900, letterSpacing: '1px', textTransform: 'uppercase', marginBottom: '12px', border: `1px solid rgba(168,85,247,0.3)` }}>
        {badge}
      </span>
    )}
    <h2 style={{ fontSize: '2rem', fontWeight: 900, margin: 0, color: COLORS.text, letterSpacing: '-0.5px' }}>
      {children}
    </h2>
  </div>
);

type Case = {
  id: number;
  title: string;
  filename: string;
  code: string;
  expected: string;
  actualCrash: string;
  actualTrace: string;
  errorLine: number;
  tools: {
    observe: { input: string, exp: string, act: string };
    values: { name: string, val: string, raw: string }[];
    types: { name: string, val: string, type: string }[];
    operation: { lhs: string, lVal: string, lType: string, op: string, rhs: string, rVal: string, rType: string, err: string };
  };
  hypothesisOpts: string[];
  correctHypothesisIdx: number;
  hypothesisStmt: string;
  fixOpts: string[];
  correctFixIdx: number;
  fixedCode: string;
  retests: { d: string, t: string, e: string }[];
};

const CASES: Case[] = [
  {
    id: 1,
    title: 'Speed Calculator Produces an Unexpected Result',
    filename: 'speed_calculator.py',
    code: `distance = input("Distance: ")\ntime = input("Time: ")\nspeed = distance / time\nprint(speed)`,
    expected: '40.0',
    actualCrash: 'TypeError',
    actualTrace: 'Traceback (most recent call last):\n  File "speed_calculator.py", line 3, in <module>\n    speed = distance / time\nTypeError: unsupported operand type(s) for /: \'str\' and \'str\'',
    errorLine: 3,
    tools: {
      observe: { input: 'Distance: 120, Time: 3', exp: '40.0', act: 'TypeError' },
      values: [
        { name: 'distance', val: '120', raw: '"120"' },
        { name: 'time', val: '3', raw: '"3"' },
        { name: 'speed', val: 'undefined', raw: 'undefined' }
      ],
      types: [
        { name: 'distance', val: '"120"', type: 'str' },
        { name: 'time', val: '"3"', type: 'str' },
      ],
      operation: { lhs: 'distance', lVal: '"120"', lType: 'str', op: '/', rhs: 'time', rVal: '"3"', rType: 'str', err: 'Python cannot perform numeric division on these string values.' }
    },
    hypothesisOpts: [
      "The division operator is broken.",
      "The input values are strings instead of numbers.",
      "Python cannot divide 120 by 3."
    ],
    correctHypothesisIdx: 1,
    hypothesisStmt: "The program fails because input() gives strings. I know this because both values have type str. I should convert them before division.",
    fixOpts: [
      `distance = float(input("Distance: "))\ntime = float(input("Time: "))\nspeed = distance / time`,
      `print("hello")`,
      `speed = distance * time`
    ],
    correctFixIdx: 0,
    fixedCode: `distance = float(input("Distance: "))\ntime = float(input("Time: "))\nspeed = distance / time\nprint(speed)`,
    retests: [
      { d: '120', t: '3', e: '40.0' },
      { d: '50', t: '2', e: '25.0' },
      { d: '120', t: '4', e: '30.0' }
    ]
  },
  {
    id: 2,
    title: 'Silent Failure in Mini Checkout',
    filename: 'checkout.py',
    code: `price = input("Price: ")\nquantity = 2\nsubtotal = price * quantity\nprint(subtotal)`,
    expected: '100',
    actualCrash: 'WRONG OUTPUT',
    actualTrace: '5050',
    errorLine: 3,
    tools: {
      observe: { input: 'Price: 50', exp: '100', act: '"5050"' },
      values: [
        { name: 'price', val: '50', raw: '"50"' },
        { name: 'quantity', val: '2', raw: '2' },
      ],
      types: [
        { name: 'price', val: '"50"', type: 'str' },
        { name: 'quantity', val: '2', type: 'int' },
      ],
      operation: { lhs: 'price', lVal: '"50"', lType: 'str', op: '*', rhs: 'quantity', rVal: '2', rType: 'int', err: 'Python repeats the string instead of performing math.' }
    },
    hypothesisOpts: [
      "The multiplication operator doesn't work for numbers.",
      "The program crashed.",
      "The price is a string, so Python repeated it twice."
    ],
    correctHypothesisIdx: 2,
    hypothesisStmt: "The program produces the wrong output because price is a string. I know this because the type is str and multiplying a string by an int repeats the string. I should convert price to a float.",
    fixOpts: [
      `price = float(input("Price: "))`,
      `quantity = "2"`,
      `subtotal = price + quantity`
    ],
    correctFixIdx: 0,
    fixedCode: `price = float(input("Price: "))\nquantity = 2\nsubtotal = price * quantity\nprint(subtotal)`,
    retests: [
      { d: '50', t: '2', e: '100.0' },
      { d: '15', t: '3', e: '45.0' }
    ]
  }
];

export const Day2DebuggingLab = () => {
  const [activeCaseIdx, setActiveCaseIdx] = useState(0);
  
  // Workflow state: IDLE -> EXECUTING -> CRASHED -> INVESTIGATING -> FIXING -> RETESTING -> RESOLVED
  const [stage, setStage] = useState<'IDLE' | 'EXECUTING' | 'CRASHED' | 'INVESTIGATING' | 'FIXING' | 'RETESTING' | 'RESOLVED'>('IDLE');
  
  // Toolkit state
  const [unlockedTools, setUnlockedTools] = useState<string[]>([]);
  const [activeTool, setActiveTool] = useState<string | null>(null);

  const [hypoSel, setHypoSel] = useState<number | null>(null);
  const [fixSel, setFixSel] = useState<number | null>(null);
  const [retestProgress, setRetestProgress] = useState(0);

  const c = CASES[activeCaseIdx];

  const runCode = () => {
    setStage('EXECUTING');
    setTimeout(() => {
      setStage('CRASHED');
      setUnlockedTools(['OBSERVE', 'VALUES', 'TYPES', 'OPERATION']);
    }, 1500);
  };

  const handleHypo = (idx: number) => {
    setHypoSel(idx);
    if (idx === c.correctHypothesisIdx) {
      setTimeout(() => setStage('FIXING'), 1000);
    }
  };

  const handleFix = (idx: number) => {
    setFixSel(idx);
    if (idx === c.correctFixIdx) {
      setTimeout(() => {
        setStage('RETESTING');
        // Auto progress retests
        setTimeout(() => setRetestProgress(1), 1000);
        setTimeout(() => setRetestProgress(2), 2000);
        setTimeout(() => setRetestProgress(3), 3000);
        setTimeout(() => setStage('RESOLVED'), 4000);
      }, 1000);
    }
  };

  const nextCase = () => {
    if (activeCaseIdx < CASES.length - 1) {
      setActiveCaseIdx(activeCaseIdx + 1);
      setStage('IDLE');
      setUnlockedTools([]);
      setActiveTool(null);
      setHypoSel(null);
      setFixSel(null);
      setRetestProgress(0);
    }
  };


  return (
    <div style={{ maxWidth: '1100px', margin: '0 auto', fontFamily: '"Inter", sans-serif', color: COLORS.text, paddingBottom: '120px', zoom: 0.9 }}>
      
      {/* 1. SECTION HERO */}
      <div style={{ textAlign: 'center', marginBottom: '40px', paddingTop: '20px' }}>
        <div style={{ color: COLORS.subtext, fontSize: '0.85rem', fontWeight: 900, letterSpacing: '2px', marginBottom: '16px', textTransform: 'uppercase' }}>
          SECTION 11
        </div>
        <h1 style={{ fontSize: '3.5rem', fontWeight: 900, letterSpacing: '-1.5px', marginTop: 0, marginBottom: '24px', color: '#f8fafc', lineHeight: 1.1 }}>
          Diagnose Before You <span style={{ color: COLORS.purple }}>Fix</span>
        </h1>
        <p style={{ fontSize: '1.25rem', color: COLORS.subtext, fontStyle: 'italic', maxWidth: '650px', margin: '0 auto', fontWeight: 500, marginBottom: '24px' }}>
          "Don't guess what is wrong. Collect evidence."
        </p>
        <p style={{ fontSize: '1.1rem', color: COLORS.text, maxWidth: '800px', margin: '0 auto', lineHeight: 1.6, marginBottom: '40px' }}>
          When a program produces a surprising result, changing random lines is not debugging. First observe the behavior, inspect the values and types, form a hypothesis, then change ONE thing and retest.
        </p>

        {/* Hero Pipeline */}
        <div style={{ display: 'flex', justifyContent: 'center', gap: '8px', flexWrap: 'wrap', opacity: 0.9, marginTop: '32px' }}>
          {["FAILURE", "OBSERVE", "VALUES", "TYPES", "OPERATION", "HYPOTHESIS", "ONE FIX", "RETEST", "COMPARE"].map((st, i, arr) => (
            <React.Fragment key={st}>
              <div style={{ background: COLORS.panel, padding: '8px 12px', borderRadius: '8px', border: `1px solid ${COLORS.border}`, fontSize: '0.75rem', fontWeight: 900, letterSpacing: '1px', color: COLORS.purple }}>
                {st}
              </div>
              {i < arr.length - 1 && <ArrowRight size={14} color={COLORS.subtext} style={{ alignSelf: 'center' }} />}
            </React.Fragment>
          ))}
        </div>
      </div>


      {/* 2. CASE DASHBOARD */}
      <div style={{ background: COLORS.panel, borderRadius: '24px', border: `1px solid ${COLORS.border}`, padding: '40px', marginBottom: '80px' }}>
        
        <div style={{ display: 'flex', justifyContent: 'space-between', alignItems: 'center', marginBottom: '32px' }}>
          <div>
            <div style={{ color: COLORS.purple, fontWeight: 900, letterSpacing: '1px', marginBottom: '8px' }}>CASE #{String(activeCaseIdx + 1).padStart(2, '0')}</div>
            <h3 style={{ fontSize: '1.5rem', fontWeight: 900, color: COLORS.text, margin: 0 }}>{c.title}</h3>
          </div>
          <div style={{ background: 'rgba(244,63,94,0.1)', color: COLORS.red, padding: '8px 16px', borderRadius: '20px', fontWeight: 900, fontSize: '0.8rem', display: 'flex', alignItems: 'center', gap: '8px' }}>
            <Bug size={16} /> BUG DETECTED
          </div>
        </div>

        <div style={{ display: 'flex', gap: '24px', alignItems: 'flex-start' }}>
          
          {/* EDITOR */}
          <div style={{ flex: 1, background: '#1e1e1e', borderRadius: '16px', overflow: 'hidden', border: `1px solid ${COLORS.border}` }}>
            <div style={{ background: '#2d2d2d', padding: '12px 16px', display: 'flex', alignItems: 'center', gap: '8px', borderBottom: `1px solid #404040` }}>
              <div style={{ display: 'flex', gap: '6px' }}>
                <div style={{ width: '12px', height: '12px', borderRadius: '50%', background: '#ff5f56' }}/>
                <div style={{ width: '12px', height: '12px', borderRadius: '50%', background: '#ffbd2e' }}/>
                <div style={{ width: '12px', height: '12px', borderRadius: '50%', background: '#27c93f' }}/>
              </div>
              <div style={{ color: '#999', fontSize: '0.8rem', fontFamily: '"JetBrains Mono", monospace', marginLeft: '16px' }}>{c.filename}</div>
            </div>
            
            <div style={{ padding: '24px', fontFamily: '"JetBrains Mono", monospace', fontSize: '1.1rem', lineHeight: 1.6, color: '#d4d4d4' }}>
              {(stage === 'RETESTING' || stage === 'RESOLVED' ? c.fixedCode : c.code).split('\n').map((line, idx) => (
                <div key={idx} style={{ display: 'flex', background: (stage === 'CRASHED' || stage === 'INVESTIGATING' || stage === 'FIXING') && idx + 1 === c.errorLine ? 'rgba(244,63,94,0.2)' : 'transparent' }}>
                  <div style={{ width: '30px', color: '#858585', userSelect: 'none', textAlign: 'right', paddingRight: '16px' }}>{String(idx + 1).padStart(2, '0')}</div>
                  <div style={{ whiteSpace: 'pre-wrap' }}>{line}</div>
                </div>
              ))}
            </div>

            {/* TERMINAL */}
            <div style={{ background: '#000', borderTop: `1px solid ${COLORS.border}`, padding: '16px', fontFamily: '"JetBrains Mono", monospace' }}>
              <div style={{ color: COLORS.subtext, fontSize: '0.8rem', fontWeight: 900, marginBottom: '12px', letterSpacing: '1px', display: 'flex', justifyContent: 'space-between' }}>
                <span><Terminal size={14} style={{ display: 'inline', verticalAlign: 'middle', marginRight: '8px' }}/> TERMINAL</span>
                {stage === 'IDLE' && (
                  <button onClick={runCode} style={{ background: COLORS.bg, color: COLORS.text, border: `1px solid ${COLORS.border}`, padding: '4px 12px', borderRadius: '4px', cursor: 'pointer', display: 'flex', alignItems: 'center', gap: '4px' }}>
                    <Play size={12}/> RUN PROGRAM
                  </button>
                )}
              </div>
              
              {stage !== 'IDLE' && (
                <div style={{ fontSize: '0.9rem', color: '#e2e8f0' }}>
                  <div style={{ color: COLORS.subtext }}>$ python {c.filename}</div>
                  
                  {(stage === 'EXECUTING') && <div style={{ color: COLORS.amber, marginTop: '8px' }}><Activity size={14} className="animate-pulse" style={{ display: 'inline' }}/> Running...</div>}
                  
                  {(stage === 'CRASHED' || stage === 'INVESTIGATING' || stage === 'FIXING') && (
                    <div style={{ marginTop: '8px' }}>
                      <div>Distance: 120</div>
                      <div>Time: 3</div>
                      <div style={{ color: COLORS.red, marginTop: '12px', whiteSpace: 'pre-wrap' }}>{c.actualTrace}</div>
                    </div>
                  )}

                  {(stage === 'RETESTING' || stage === 'RESOLVED') && (
                    <div style={{ marginTop: '8px' }}>
                      {c.retests.map((rt, i) => (
                        <div key={i} style={{ opacity: retestProgress > i ? 1 : 0.3, marginBottom: '8px' }}>
                          <div>Distance: {rt.d} | Time: {rt.t}</div>
                          <div style={{ color: COLORS.green }}>&gt; {rt.e} ✓</div>
                        </div>
                      ))}
                    </div>
                  )}
                </div>
              )}
            </div>
          </div>

          {/* RIGHT COL: DEBUGGING TOOLKIT */}
          <div style={{ flex: 1, display: 'flex', flexDirection: 'column', gap: '16px' }}>
            
            {(stage === 'IDLE' || stage === 'EXECUTING') && (
              <div style={{ background: COLORS.bg, padding: '40px', borderRadius: '16px', border: `1px dashed ${COLORS.border}`, textAlign: 'center', color: COLORS.subtext, display: 'flex', flexDirection: 'column', alignItems: 'center', justifyContent: 'center', height: '100%' }}>
                <Search size={32} style={{ marginBottom: '16px' }} />
                <div style={{ fontWeight: 900 }}>WAITING FOR EXECUTION</div>
                <div>Run the program to start debugging.</div>
              </div>
            )}

            {(stage === 'CRASHED' || stage === 'INVESTIGATING' || stage === 'FIXING') && (
              <div style={{ background: COLORS.bg, borderRadius: '16px', border: `1px solid ${COLORS.border}`, overflow: 'hidden' }}>
                <div style={{ background: COLORS.panel, padding: '16px', borderBottom: `1px solid ${COLORS.border}`, fontWeight: 900, color: COLORS.purple, letterSpacing: '1px' }}>
                  DEBUGGING TOOLKIT
                </div>
                
                <div style={{ padding: '16px', display: 'flex', gap: '8px', flexWrap: 'wrap', borderBottom: `1px solid ${COLORS.border}` }}>
                  {unlockedTools.map(t => (
                    <button key={t} onClick={() => { setActiveTool(t); setStage('INVESTIGATING'); }} style={{ background: activeTool === t ? COLORS.purple : COLORS.panel, color: activeTool === t ? '#fff' : COLORS.text, border: `1px solid ${activeTool === t ? COLORS.purple : COLORS.border}`, padding: '8px 16px', borderRadius: '8px', fontWeight: 900, fontSize: '0.8rem', cursor: 'pointer' }}>
                      {t}
                    </button>
                  ))}
                </div>

                <div style={{ padding: '24px', minHeight: '300px' }}>
                  {!activeTool && (
                    <div style={{ color: COLORS.subtext, textAlign: 'center', paddingTop: '40px', fontStyle: 'italic' }}>
                      Select a tool above to inspect the runtime state.
                    </div>
                  )}

                  {activeTool === 'OBSERVE' && (
                    <div>
                      <div style={{ color: COLORS.text, fontWeight: 900, marginBottom: '16px' }}>DEBUGGING INCIDENT</div>
                      <div style={{ display: 'flex', flexDirection: 'column', gap: '16px', fontSize: '0.9rem' }}>
                        <div><div style={{ color: COLORS.subtext }}>Input:</div> <div style={{ fontFamily: '"JetBrains Mono", monospace' }}>{c.tools.observe.input}</div></div>
                        <div><div style={{ color: COLORS.subtext }}>Expected Output:</div> <div style={{ fontFamily: '"JetBrains Mono", monospace', color: COLORS.green }}>{c.tools.observe.exp}</div></div>
                        <div><div style={{ color: COLORS.subtext }}>Actual Result:</div> <div style={{ fontFamily: '"JetBrains Mono", monospace', color: COLORS.red }}>{c.tools.observe.act}</div></div>
                        <div style={{ background: 'rgba(244,63,94,0.1)', color: COLORS.red, padding: '12px', borderRadius: '8px', fontWeight: 900, textAlign: 'center' }}>BUG REPRODUCED ✓</div>
                      </div>
                    </div>
                  )}

                  {activeTool === 'VALUES' && (
                    <div>
                      <div style={{ color: COLORS.text, fontWeight: 900, marginBottom: '16px' }}>RUNTIME VALUES (Memory)</div>
                      <div style={{ display: 'flex', flexDirection: 'column', gap: '12px' }}>
                        {c.tools.values.map(v => (
                          <div key={v.name} style={{ display: 'flex', justifyContent: 'space-between', background: COLORS.panel, padding: '12px 16px', borderRadius: '8px', border: `1px solid ${COLORS.border}` }}>
                            <span style={{ fontFamily: '"JetBrains Mono", monospace', color: COLORS.subtext }}>{v.name}</span>
                            <span style={{ fontFamily: '"JetBrains Mono", monospace', color: COLORS.cyan, fontWeight: 900 }}>{v.raw}</span>
                          </div>
                        ))}
                      </div>
                      <div style={{ color: COLORS.amber, fontSize: '0.8rem', marginTop: '16px', fontStyle: 'italic' }}>
                        Notice the quotation marks around the values. What does that mean?
                      </div>
                    </div>
                  )}

                  {activeTool === 'TYPES' && (
                    <div>
                      <div style={{ color: COLORS.text, fontWeight: 900, marginBottom: '16px' }}>TYPE INSPECTOR</div>
                      <div style={{ display: 'grid', gridTemplateColumns: '1fr 1fr 1fr', gap: '12px', color: COLORS.subtext, fontSize: '0.8rem', fontWeight: 900, borderBottom: `1px solid ${COLORS.border}`, paddingBottom: '8px', marginBottom: '8px' }}>
                        <div>VARIABLE</div><div>VALUE</div><div>TYPE</div>
                      </div>
                      {c.tools.types.map(v => (
                        <div key={v.name} style={{ display: 'grid', gridTemplateColumns: '1fr 1fr 1fr', gap: '12px', padding: '8px 0', fontFamily: '"JetBrains Mono", monospace', fontSize: '0.9rem' }}>
                          <div style={{ color: COLORS.text }}>{v.name}</div>
                          <div style={{ color: COLORS.cyan }}>{v.val}</div>
                          <div style={{ color: COLORS.purple, fontWeight: 900 }}>{v.type}</div>
                        </div>
                      ))}
                      <div style={{ marginTop: '24px', background: 'rgba(245,158,11,0.1)', border: `1px solid rgba(245,158,11,0.3)`, padding: '16px', borderRadius: '8px' }}>
                        <div style={{ color: COLORS.amber, fontWeight: 900, marginBottom: '8px' }}>⚠ TYPE BOUNDARY DETECTED</div>
                        <div style={{ color: COLORS.text, fontSize: '0.9rem' }}>The operation requires numeric values, but Python currently has strings.</div>
                      </div>
                    </div>
                  )}

                  {activeTool === 'OPERATION' && (
                    <div>
                      <div style={{ color: COLORS.text, fontWeight: 900, marginBottom: '16px' }}>OPERATION MICROSCOPE</div>
                      <div style={{ display: 'flex', alignItems: 'center', justifyContent: 'center', gap: '24px', background: COLORS.panel, padding: '24px', borderRadius: '12px', border: `1px solid ${COLORS.border}` }}>
                        <div style={{ textAlign: 'center' }}>
                          <div style={{ fontSize: '0.8rem', color: COLORS.subtext, marginBottom: '4px' }}>LEFT</div>
                          <div style={{ fontFamily: '"JetBrains Mono", monospace', color: COLORS.cyan, fontWeight: 900, fontSize: '1.2rem' }}>{c.tools.operation.lVal}</div>
                          <div style={{ fontSize: '0.8rem', color: COLORS.purple, marginTop: '4px' }}>{c.tools.operation.lType}</div>
                        </div>
                        <div style={{ fontSize: '2rem', color: COLORS.text, fontWeight: 900 }}>{c.tools.operation.op}</div>
                        <div style={{ textAlign: 'center' }}>
                          <div style={{ fontSize: '0.8rem', color: COLORS.subtext, marginBottom: '4px' }}>RIGHT</div>
                          <div style={{ fontFamily: '"JetBrains Mono", monospace', color: COLORS.cyan, fontWeight: 900, fontSize: '1.2rem' }}>{c.tools.operation.rVal}</div>
                          <div style={{ fontSize: '0.8rem', color: COLORS.purple, marginTop: '4px' }}>{c.tools.operation.rType}</div>
                        </div>
                      </div>
                      <div style={{ marginTop: '24px', color: COLORS.red, display: 'flex', gap: '12px', alignItems: 'flex-start' }}>
                        <XCircle style={{ flexShrink: 0 }} />
                        <div>{c.tools.operation.err}</div>
                      </div>

                      {stage === 'INVESTIGATING' && (
                        <div style={{ marginTop: '32px', borderTop: `1px solid ${COLORS.border}`, paddingTop: '24px' }}>
                          <div style={{ color: COLORS.amber, fontWeight: 900, marginBottom: '16px' }}>WHAT DO YOU THINK IS WRONG?</div>
                          <div style={{ display: 'flex', flexDirection: 'column', gap: '8px' }}>
                            {c.hypothesisOpts.map((opt, i) => (
                              <button key={i} onClick={() => handleHypo(i)} style={{ textAlign: 'left', background: hypoSel === i ? (i === c.correctHypothesisIdx ? 'rgba(16,185,129,0.1)' : 'rgba(244,63,94,0.1)') : COLORS.panel, border: `1px solid ${hypoSel === i ? (i === c.correctHypothesisIdx ? COLORS.green : COLORS.red) : COLORS.border}`, color: COLORS.text, padding: '12px 16px', borderRadius: '8px', cursor: 'pointer' }}>
                                {opt}
                              </button>
                            ))}
                          </div>
                          {hypoSel === c.correctHypothesisIdx && (
                            <div style={{ marginTop: '16px', color: COLORS.green, fontWeight: 900, fontSize: '0.9rem' }}>
                              ✓ HYPOTHESIS SUPPORTED BY EVIDENCE
                            </div>
                          )}
                        </div>
                      )}
                    </div>
                  )}

                  {stage === 'FIXING' && (
                    <motion.div initial={{ opacity: 0, y: 10 }} animate={{ opacity: 1, y: 0 }} style={{ marginTop: '32px', borderTop: `1px solid ${COLORS.border}`, paddingTop: '24px' }}>
                      <div style={{ color: COLORS.text, fontWeight: 900, marginBottom: '16px' }}>CHOOSE ONE CHANGE</div>
                      <div style={{ display: 'flex', flexDirection: 'column', gap: '8px' }}>
                        {c.fixOpts.map((opt, i) => (
                          <button key={i} onClick={() => handleFix(i)} style={{ textAlign: 'left', background: fixSel === i ? (i === c.correctFixIdx ? 'rgba(16,185,129,0.1)' : 'rgba(244,63,94,0.1)') : COLORS.bg, border: `1px solid ${fixSel === i ? (i === c.correctFixIdx ? COLORS.green : COLORS.red) : COLORS.border}`, color: COLORS.text, padding: '16px', borderRadius: '8px', fontFamily: '"JetBrains Mono", monospace', cursor: 'pointer', whiteSpace: 'pre-wrap' }}>
                            {opt}
                          </button>
                        ))}
                      </div>
                      {fixSel === c.correctFixIdx && (
                        <div style={{ marginTop: '16px', color: COLORS.text, fontSize: '0.9rem' }}>
                          Notice: We ONLY changed the input conversion. We did not change the calculation line. Change one thing at a time.
                        </div>
                      )}
                    </motion.div>
                  )}

                </div>
              </div>
            )}

            {(stage === 'RETESTING' || stage === 'RESOLVED') && (
              <motion.div initial={{ opacity: 0, scale: 0.95 }} animate={{ opacity: 1, scale: 1 }} style={{ background: 'rgba(16,185,129,0.05)', borderRadius: '16px', border: `1px solid rgba(16,185,129,0.2)`, padding: '32px' }}>
                <div style={{ color: COLORS.green, fontWeight: 900, letterSpacing: '1px', marginBottom: '24px', display: 'flex', alignItems: 'center', gap: '12px' }}>
                  <ShieldCheck size={24} /> BUG CONFIRMED + FIX VERIFIED
                </div>
                
                <div style={{ display: 'flex', gap: '16px', marginBottom: '24px' }}>
                  <div style={{ flex: 1, background: COLORS.bg, padding: '16px', borderRadius: '8px', border: `1px solid ${COLORS.border}` }}>
                    <div style={{ color: COLORS.subtext, fontSize: '0.8rem', fontWeight: 900, marginBottom: '8px' }}>BEFORE</div>
                    <div style={{ color: COLORS.red, fontFamily: '"JetBrains Mono", monospace' }}>{c.actualCrash}</div>
                  </div>
                  <div style={{ flex: 1, background: COLORS.bg, padding: '16px', borderRadius: '8px', border: `1px solid ${COLORS.border}` }}>
                    <div style={{ color: COLORS.subtext, fontSize: '0.8rem', fontWeight: 900, marginBottom: '8px' }}>AFTER</div>
                    <div style={{ color: COLORS.green, fontFamily: '"JetBrains Mono", monospace' }}>{c.expected}</div>
                  </div>
                </div>

                <div style={{ color: COLORS.text, fontWeight: 900, marginBottom: '16px' }}>REGRESSION CHECK</div>
                <div style={{ color: COLORS.subtext, fontSize: '0.9rem', marginBottom: '16px' }}>Did our fix preserve the intended behavior for other inputs?</div>
                
                {retestProgress >= 3 && (
                  <div style={{ background: COLORS.bg, padding: '16px', borderRadius: '8px', border: `1px solid ${COLORS.green}`, color: COLORS.green, fontWeight: 900, textAlign: 'center' }}>
                    ✓ 3 / 3 TESTS PASSED (NO REGRESSION)
                  </div>
                )}

                {stage === 'RESOLVED' && (
                  <button onClick={nextCase} style={{ width: '100%', marginTop: '32px', background: COLORS.green, color: '#000', padding: '16px', border: 'none', borderRadius: '8px', fontWeight: 900, fontSize: '1.1rem', cursor: 'pointer' }}>
                    {activeCaseIdx === CASES.length - 1 ? 'FINISH LAB' : 'NEXT DEBUGGING CASE'}
                  </button>
                )}
              </motion.div>
            )}

          </div>
        </div>
      </div>

      {/* 22. WHY DEBUG THIS WAY? */}
      {activeCaseIdx === 0 && (
        <div style={{ display: 'flex', gap: '40px', flexWrap: 'wrap', marginBottom: '80px' }}>
          <div style={{ flex: 1, background: COLORS.panel, borderRadius: '16px', border: `1px solid ${COLORS.border}`, padding: '30px' }}>
            <div style={{ color: COLORS.text, fontWeight: 900, fontSize: '1.2rem', marginBottom: '24px' }}>WHY DEBUG THIS WAY?</div>
            <p style={{ color: COLORS.subtext, marginBottom: '24px', lineHeight: 1.6 }}>
              The goal of debugging is not to make the error disappear. The goal is to understand why it happened.
            </p>
            <div style={{ display: 'flex', gap: '24px' }}>
              <div style={{ flex: 1 }}>
                <div style={{ color: COLORS.red, fontWeight: 900, marginBottom: '12px', fontSize: '0.9rem' }}>WEAK APPROACH</div>
                <div style={{ display: 'flex', flexDirection: 'column', gap: '8px', color: COLORS.subtext, fontSize: '0.9rem' }}>
                  <div>❌ Change random code</div>
                  <div>❌ Run again</div>
                  <div>❌ Hope it works</div>
                </div>
              </div>
              <div style={{ flex: 1 }}>
                <div style={{ color: COLORS.green, fontWeight: 900, marginBottom: '12px', fontSize: '0.9rem' }}>STRONG APPROACH</div>
                <div style={{ display: 'flex', flexDirection: 'column', gap: '8px', color: COLORS.text, fontSize: '0.9rem', fontWeight: 500 }}>
                  <div>✓ Observe</div>
                  <div>✓ Inspect Types/Values</div>
                  <div>✓ Hypothesize</div>
                  <div>✓ Change ONE thing</div>
                  <div>✓ Retest</div>
                </div>
              </div>
            </div>
          </div>
        </div>
      )}

      {/* 30. FINAL SCORECARD */}
      {stage === 'RESOLVED' && activeCaseIdx === CASES.length - 1 && (
        <div style={{ background: 'linear-gradient(135deg, rgba(16,185,129,0.05) 0%, rgba(168,85,247,0.05) 100%)', borderRadius: '24px', border: `1px solid ${COLORS.green}`, padding: '60px 40px', textAlign: 'center', marginBottom: '80px' }}>
          <ShieldCheck size={64} color={COLORS.green} style={{ marginBottom: '24px' }} />
          <h2 style={{ fontSize: '2.5rem', fontWeight: 900, color: COLORS.text, marginBottom: '24px' }}>DAY 2 DEBUGGING MASTERY VERIFIED</h2>
          <div style={{ color: COLORS.green, fontSize: '1.2rem', fontWeight: 900, marginBottom: '40px', letterSpacing: '2px' }}>
            8 / 8 DEBUGGING SKILLS VERIFIED
          </div>
          
          <div style={{ fontSize: '1.8rem', fontWeight: 900, color: COLORS.text, marginBottom: '16px' }}>
            DON'T GUESS. <span style={{ color: COLORS.purple }}>COLLECT EVIDENCE.</span>
          </div>
          <p style={{ fontSize: '1.1rem', color: COLORS.subtext, maxWidth: '600px', margin: '0 auto' }}>
            "A debugger is not someone who changes code until it works. A debugger identifies why the program behaved the way it did."
          </p>
        </div>
      )}

    </div>
  );
};
