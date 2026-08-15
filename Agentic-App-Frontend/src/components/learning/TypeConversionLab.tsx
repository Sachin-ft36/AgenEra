import React, { useState, useEffect } from 'react';
import { motion, AnimatePresence } from 'framer-motion';
import {
  Play, Database, ArrowRight, ArrowDown, HelpCircle,
  Terminal as TerminalIcon, CheckCircle2, XCircle, Search,
  AlertTriangle, Type, FileCode, Layers, RotateCw
} from 'lucide-react';

const COLORS = {
  blue: '#3b82f6', // input/user
  cyan: '#06b6d4', // float
  green: '#10b981', // integer
  amber: '#f59e0b', // conversion
  purple: '#a855f7', // string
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
      <span style={{ display: 'inline-block', background: 'rgba(245,158,11,0.1)', color: COLORS.amber, padding: '4px 12px', borderRadius: '4px', fontSize: '0.75rem', fontWeight: 800, letterSpacing: '1px', textTransform: 'uppercase', marginBottom: '12px', border: `1px solid rgba(245,158,11,0.3)` }}>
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

const MemoryBlock = ({ name, value, typeLabel, color = COLORS.text, glow = false }: { name: string, value: string, typeLabel?: string, color?: string, glow?: boolean }) => (
  <div style={{ border: `1px solid ${glow ? color : COLORS.border}`, borderRadius: '12px', overflow: 'hidden', background: glow ? `rgba(${color === COLORS.green ? '16,185,129' : '168,85,247'}, 0.05)` : COLORS.bg, minWidth: '140px', boxShadow: glow ? `0 0 20px rgba(${color === COLORS.green ? '16,185,129' : '168,85,247'}, 0.1)` : 'none', transition: 'all 0.3s' }}>
    <div style={{ padding: '8px', background: 'rgba(255,255,255,0.02)', borderBottom: `1px solid ${glow ? color : COLORS.border}`, color: COLORS.subtext, fontSize: '0.9rem', fontFamily: '"JetBrains Mono", monospace', fontWeight: 800, textAlign: 'center' }}>
      {name}
    </div>
    <div style={{ padding: '20px', textAlign: 'center', color: color, fontSize: '1.5rem', fontFamily: '"JetBrains Mono", monospace', fontWeight: 900 }}>
      {value}
    </div>
    {typeLabel && (
      <div style={{ padding: '4px', background: color, color: '#000', fontSize: '0.8rem', fontFamily: '"JetBrains Mono", monospace', fontWeight: 900, textAlign: 'center' }}>
        {typeLabel}
      </div>
    )}
  </div>
);

const TypewriterText = ({ text, onComplete }: { text: string, onComplete?: () => void }) => {
  const [displayed, setDisplayed] = useState('');

  useEffect(() => {
    let i = 0;
    setDisplayed('');
    const interval = setInterval(() => {
      setDisplayed(text.substring(0, i + 1));
      i++;
      if (i >= text.length) {
        clearInterval(interval);
        if (onComplete) onComplete();
      }
    }, 150);
    return () => clearInterval(interval);
  }, [text]);

  return <span>{displayed}</span>;
};

const TypeConversionLab = () => {
  // 3. Start with User Input
  const [inputDemoRun, setInputDemoRun] = useState(false);
  const [inputDemoTyped, setInputDemoTyped] = useState(false);

  // 6. Real Conversion
  const [realConvRun, setRealConvRun] = useState(false);

  // 9. Conversion Machine
  const [machineInput, setMachineInput] = useState('22');
  const [machineTarget, setMachineTarget] = useState<'int' | 'float'>('int');
  const [machineRun, setMachineRun] = useState(false);

  // 18. Conversion Lab
  const [labInput, setLabInput] = useState('22');
  const [labTarget, setLabTarget] = useState<'int' | 'float'>('int');
  const [labRun, setLabRun] = useState(false);

  // 22. Type Inspector
  const [inspectorValue, setInspectorValue] = useState<'int' | 'float' | null>(null);
  const [inspectorType, setInspectorType] = useState(false);

  // 25 & 26. Predict Before Running
  const [pred1Ans, setPred1Ans] = useState<string | null>(null);
  const [pred1Run, setPred1Run] = useState(false);
  const [pred2Ans, setPred2Ans] = useState<string | null>(null);
  const [pred2Run, setPred2Run] = useState(false);

  // 29. Real Execution Trace
  const [traceStep, setTraceStep] = useState(0);

  return (
    <div style={{ maxWidth: '1000px', margin: '0 auto', fontFamily: '"Inter", sans-serif', color: COLORS.text, paddingBottom: '120px' }}>

      {/* 1. SECTION HERO */}
      <div style={{ textAlign: 'center', marginBottom: '24px', paddingTop: '10px', fontFamily: '"Inter", sans-serif' }}>
        <div className="text-[#94a3b8] text-sm font-extrabold tracking-widest mb-4 uppercase">
          SECTION 02
        </div>
        <h1 style={{ fontSize: '2.25rem', fontWeight: 900, letterSpacing: '-1.5px', marginTop: 0, marginBottom: '16px', color: '#f8fafc', lineHeight: 1.2, fontFamily: '"Inter", sans-serif' }}>
          Conversion Is a <span style={{ color: COLORS.amber }}>Deliberate Change</span>
        </h1>
        <p style={{ fontSize: '1.1rem', color: COLORS.subtext, fontStyle: 'italic', maxWidth: '700px', margin: '0 auto', fontWeight: 600, marginBottom: '24px' }}>
          "Python will not guess the type you need. You choose when to convert."
        </p>

        <div style={{ background: COLORS.panel, borderRadius: '24px', border: `1px solid ${COLORS.border}`, padding: '40px', display: 'flex', flexDirection: 'column', alignItems: 'center' }}>

          <div style={{ display: 'flex', gap: '80px' }}>
            <div style={{ display: 'flex', flexDirection: 'column', alignItems: 'center', gap: '16px' }}>
              <div style={{ color: COLORS.subtext, fontWeight: 800, letterSpacing: '1px' }}>USER TYPES</div>
              <div style={{ fontFamily: '"JetBrains Mono", monospace', fontSize: '2rem', fontWeight: 900 }}>22</div>
            </div>

            <div style={{ display: 'flex', flexDirection: 'column', alignItems: 'center', gap: '16px' }}>
              <div style={{ color: COLORS.subtext, fontWeight: 800, letterSpacing: '1px' }}>PROGRAM NEEDS</div>
              <div style={{ fontFamily: '"JetBrains Mono", monospace', fontSize: '1.5rem', fontWeight: 900, color: COLORS.green, marginTop: '8px' }}>number</div>
            </div>
          </div>

          <ArrowDown size={32} color={COLORS.subtext} style={{ margin: '24px 0' }} />

          <div style={{ display: 'flex', flexDirection: 'column', alignItems: 'center', gap: '16px', background: COLORS.bg, padding: '24px 40px', borderRadius: '16px', border: `1px solid ${COLORS.border}` }}>
            <div style={{ color: COLORS.subtext, fontWeight: 800, letterSpacing: '1px' }}>PYTHON RECEIVES</div>
            <div style={{ fontFamily: '"JetBrains Mono", monospace', fontSize: '2.5rem', fontWeight: 900, color: COLORS.purple }}>"22"</div>
            <div style={{ padding: '4px 16px', background: COLORS.purple, color: '#000', borderRadius: '4px', fontFamily: '"JetBrains Mono", monospace', fontWeight: 900 }}>str</div>
          </div>

          <ArrowDown size={32} color={COLORS.amber} style={{ margin: '24px 0' }} />

          <div style={{ background: 'rgba(245,158,11,0.1)', border: `1px solid ${COLORS.amber}`, padding: '16px 32px', borderRadius: '12px', color: COLORS.amber, fontWeight: 900, letterSpacing: '2px' }}>
            CONVERT
          </div>
          <div style={{ fontFamily: '"JetBrains Mono", monospace', fontSize: '1.5rem', fontWeight: 800, marginTop: '16px', color: COLORS.amber }}>
            int("22")
          </div>

          <ArrowDown size={32} color={COLORS.amber} style={{ margin: '24px 0' }} />

          <div style={{ display: 'flex', flexDirection: 'column', alignItems: 'center', gap: '16px', background: 'rgba(16,185,129,0.1)', padding: '24px 40px', borderRadius: '16px', border: `1px solid ${COLORS.green}` }}>
            <div style={{ color: COLORS.subtext, fontWeight: 800, letterSpacing: '1px' }}>NEW VALUE</div>
            <div style={{ fontFamily: '"JetBrains Mono", monospace', fontSize: '3rem', fontWeight: 900, color: COLORS.green }}>22</div>
            <div style={{ padding: '4px 16px', background: COLORS.green, color: '#000', borderRadius: '4px', fontFamily: '"JetBrains Mono", monospace', fontWeight: 900 }}>int</div>
          </div>

        </div>
      </div>

      {/* 2. REAL-LIFE ANALOGY */}
      <div style={{ display: 'flex', gap: '40px', marginBottom: '80px', flexWrap: 'wrap' }}>
        <div style={{ flex: 1, background: COLORS.panel, borderRadius: '16px', border: `1px solid ${COLORS.border}`, padding: '40px', display: 'flex', flexDirection: 'column', alignItems: 'center', textAlign: 'center' }}>
          <h3 style={{ fontSize: '1.1rem', fontWeight: 800, marginBottom: '32px', color: COLORS.amber }}>THINK OF CONVERSION LIKE CHANGING FORM</h3>

          <div style={{ color: COLORS.subtext, fontWeight: 800, letterSpacing: '1px', marginBottom: '16px' }}>TEXT LABEL</div>
          <div style={{ fontFamily: '"JetBrains Mono", monospace', fontSize: '2.5rem', fontWeight: 900, color: COLORS.purple }}>"22"</div>

          <ArrowDown size={32} color={COLORS.subtext} style={{ margin: '24px 0' }} />

          <div style={{ color: COLORS.subtext, fontWeight: 800, letterSpacing: '1px', marginBottom: '16px' }}>INTERPRET AS NUMBER</div>
          <div style={{ fontFamily: '"JetBrains Mono", monospace', fontSize: '2.5rem', fontWeight: 900, color: COLORS.green }}>22</div>

          <p style={{ marginTop: '32px', color: COLORS.text, lineHeight: 1.6 }}>
            The characters did not change visually. Python changed how it interprets the value.
          </p>
        </div>
      </div>

      {/* 3 & 5. START WITH USER INPUT */}
      <SectionTitle badge="THE INPUT TRAP">What Input Really Returns</SectionTitle>
      <div style={{ display: 'flex', gap: '40px', marginBottom: '80px', flexWrap: 'wrap' }}>
        <div style={{ flex: 1 }}>
          <Terminal title="input_demo.py" onRun={() => { setInputDemoRun(true); setInputDemoTyped(false); }} ran={inputDemoRun}>
            <div>age = <span style={{ color: COLORS.blue }}>input</span>("Age: ")</div>
            <div style={{ marginTop: '16px' }}><span style={{ color: COLORS.blue }}>print</span>(age)</div>
            <div><span style={{ color: COLORS.blue }}>print</span>(type(age))</div>

            {inputDemoRun && (
              <motion.div initial={{ opacity: 0 }} animate={{ opacity: 1 }} style={{ marginTop: '24px', paddingTop: '16px', borderTop: `1px dashed ${COLORS.border}` }}>
                <div style={{ color: COLORS.subtext }}>
                  Age: {inputDemoRun && <TypewriterText text="22" onComplete={() => setInputDemoTyped(true)} />}
                </div>
                {inputDemoTyped && (
                  <motion.div initial={{ opacity: 0 }} animate={{ opacity: 1 }} transition={{ delay: 0.5 }}>
                    <div style={{ marginTop: '16px' }}>22</div>
                    <div style={{ color: COLORS.subtext }}>&lt;class 'str'&gt;</div>
                  </motion.div>
                )}
              </motion.div>
            )}
          </Terminal>
        </div>

        <div style={{ flex: 1, background: COLORS.panel, borderRadius: '16px', border: `1px solid ${COLORS.border}`, padding: '40px', display: 'flex', flexDirection: 'column', justifyContent: 'center' }}>
          {inputDemoTyped ? (
            <motion.div initial={{ opacity: 0, scale: 0.9 }} animate={{ opacity: 1, scale: 1 }} style={{ display: 'flex', flexDirection: 'column', alignItems: 'center', gap: '16px' }}>
              <div style={{ color: COLORS.subtext, fontWeight: 800, letterSpacing: '1px' }}>STORED IN `age`</div>
              <div style={{ fontFamily: '"JetBrains Mono", monospace', fontSize: '3rem', fontWeight: 900, color: COLORS.purple }}>"22"</div>
              <div style={{ padding: '8px 24px', background: COLORS.purple, color: '#000', borderRadius: '4px', fontFamily: '"JetBrains Mono", monospace', fontWeight: 900, fontSize: '1.1rem' }}>TYPE: str</div>

              <p style={{ marginTop: '24px', textAlign: 'center', color: COLORS.text, lineHeight: 1.6 }}>
                Seeing <code>22</code> on the screen does not mean Python received an integer. Python stored it as text.
              </p>
            </motion.div>
          ) : (
            <div style={{ color: COLORS.subtext, fontStyle: 'italic', textAlign: 'center' }}>Run the code to see what Python receives</div>
          )}
        </div>
      </div>

      {/* 4. THE MOST IMPORTANT VISUAL */}
      <SectionTitle badge="WHY IT MATTERS">Text vs Numbers</SectionTitle>
      <div style={{ display: 'flex', gap: '40px', marginBottom: '80px', flexWrap: 'wrap' }}>
        <div style={{ flex: 1, background: COLORS.panel, borderRadius: '16px', border: `1px solid ${COLORS.purple}`, padding: '40px', display: 'flex', flexDirection: 'column', alignItems: 'center' }}>
          <div style={{ color: COLORS.subtext, fontWeight: 800, letterSpacing: '1px', marginBottom: '16px' }}>TEXT</div>
          <div style={{ fontFamily: '"JetBrains Mono", monospace', fontSize: '3rem', fontWeight: 900, color: COLORS.purple }}>"22"</div>
          <div style={{ color: COLORS.purple, fontFamily: '"JetBrains Mono", monospace', fontWeight: 800, marginTop: '8px' }}>TYPE: str</div>

          <div style={{ height: '1px', width: '100%', background: COLORS.border, margin: '32px 0' }} />

          <div style={{ fontFamily: '"JetBrains Mono", monospace', fontSize: '1.5rem', fontWeight: 900, color: COLORS.purple }}>"22" + "3"</div>
          <ArrowDown size={24} color={COLORS.subtext} style={{ margin: '16px 0' }} />
          <div style={{ fontFamily: '"JetBrains Mono", monospace', fontSize: '2.5rem', fontWeight: 900, color: COLORS.purple }}>"223"</div>
        </div>

        <div style={{ flex: 1, background: COLORS.panel, borderRadius: '16px', border: `1px solid ${COLORS.green}`, padding: '40px', display: 'flex', flexDirection: 'column', alignItems: 'center' }}>
          <div style={{ color: COLORS.subtext, fontWeight: 800, letterSpacing: '1px', marginBottom: '16px' }}>NUMBER</div>
          <div style={{ fontFamily: '"JetBrains Mono", monospace', fontSize: '3rem', fontWeight: 900, color: COLORS.green }}>22</div>
          <div style={{ color: COLORS.green, fontFamily: '"JetBrains Mono", monospace', fontWeight: 800, marginTop: '8px' }}>TYPE: int</div>

          <div style={{ height: '1px', width: '100%', background: COLORS.border, margin: '32px 0' }} />

          <div style={{ fontFamily: '"JetBrains Mono", monospace', fontSize: '1.5rem', fontWeight: 900, color: COLORS.green }}>22 + 3</div>
          <ArrowDown size={24} color={COLORS.subtext} style={{ margin: '16px 0' }} />
          <div style={{ fontFamily: '"JetBrains Mono", monospace', fontSize: '2.5rem', fontWeight: 900, color: COLORS.green }}>25</div>
        </div>
      </div>

      {/* 6. REAL CONVERSION & 7. SPLIT LINE INTO PARTS & 8. NESTED EXPRESSION */}
      <SectionTitle badge="THE SOLUTION">How Conversion Works</SectionTitle>
      <div style={{ background: COLORS.panel, borderRadius: '24px', border: `1px solid ${COLORS.border}`, padding: '40px', marginBottom: '80px' }}>
        <div style={{ fontFamily: '"JetBrains Mono", monospace', fontSize: '2rem', fontWeight: 900, textAlign: 'center', marginBottom: '24px' }}>
          age <span style={{ color: COLORS.text }}>=</span> <span style={{ color: COLORS.amber }}>int</span>(<span style={{ color: COLORS.blue }}>input</span>("Age: "))
        </div>

        <div style={{ display: 'grid', gridTemplateColumns: 'repeat(auto-fit, minmax(180px, 1fr))', gap: '20px', alignItems: 'start' }}>

          <div style={{ display: 'flex', flexDirection: 'column', alignItems: 'center', gap: '12px' }}>
            <div style={{ width: '30px', height: '30px', background: COLORS.bg, borderRadius: '50%', display: 'flex', alignItems: 'center', justifyContent: 'center', fontWeight: 900, border: `1px solid ${COLORS.border}` }}>1</div>
            <div style={{ fontFamily: '"JetBrains Mono", monospace', fontSize: '1.1rem', fontWeight: 800, color: COLORS.blue }}>input()</div>
            <ArrowDown size={20} color={COLORS.subtext} />
            <div style={{ fontSize: '0.9rem', color: COLORS.subtext, textAlign: 'center' }}>receives text</div>
          </div>

          <div style={{ display: 'flex', flexDirection: 'column', alignItems: 'center', gap: '12px' }}>
            <div style={{ width: '30px', height: '30px', background: COLORS.bg, borderRadius: '50%', display: 'flex', alignItems: 'center', justifyContent: 'center', fontWeight: 900, border: `1px solid ${COLORS.border}` }}>2</div>
            <div style={{ fontFamily: '"JetBrains Mono", monospace', fontSize: '1.5rem', fontWeight: 900, color: COLORS.purple }}>"22"</div>
            <ArrowDown size={20} color={COLORS.subtext} />
            <div style={{ padding: '2px 8px', background: COLORS.purple, color: '#000', borderRadius: '4px', fontFamily: '"JetBrains Mono", monospace', fontWeight: 900, fontSize: '0.8rem' }}>str</div>
          </div>

          <div style={{ display: 'flex', flexDirection: 'column', alignItems: 'center', gap: '12px' }}>
            <div style={{ width: '30px', height: '30px', background: COLORS.bg, borderRadius: '50%', display: 'flex', alignItems: 'center', justifyContent: 'center', fontWeight: 900, border: `1px solid ${COLORS.border}` }}>3</div>
            <div style={{ fontFamily: '"JetBrains Mono", monospace', fontSize: '1.1rem', fontWeight: 800, color: COLORS.amber }}>int("22")</div>
            <ArrowDown size={20} color={COLORS.subtext} />
            <div style={{ fontSize: '0.9rem', color: COLORS.subtext, textAlign: 'center' }}>convert text<br />to integer</div>
          </div>

          <div style={{ display: 'flex', flexDirection: 'column', alignItems: 'center', gap: '12px' }}>
            <div style={{ width: '30px', height: '30px', background: COLORS.bg, borderRadius: '50%', display: 'flex', alignItems: 'center', justifyContent: 'center', fontWeight: 900, border: `1px solid ${COLORS.border}` }}>4</div>
            <div style={{ fontFamily: '"JetBrains Mono", monospace', fontSize: '1.5rem', fontWeight: 900, color: COLORS.green }}>22</div>
            <ArrowDown size={20} color={COLORS.subtext} />
            <div style={{ padding: '2px 8px', background: COLORS.green, color: '#000', borderRadius: '4px', fontFamily: '"JetBrains Mono", monospace', fontWeight: 900, fontSize: '0.8rem' }}>int</div>
          </div>

          <div style={{ display: 'flex', flexDirection: 'column', alignItems: 'center', gap: '12px' }}>
            <div style={{ width: '30px', height: '30px', background: COLORS.bg, borderRadius: '50%', display: 'flex', alignItems: 'center', justifyContent: 'center', fontWeight: 900, border: `1px solid ${COLORS.border}` }}>5</div>
            <div style={{ fontFamily: '"JetBrains Mono", monospace', fontSize: '1.1rem', fontWeight: 800 }}>age = 22</div>
            <ArrowDown size={20} color={COLORS.subtext} />
            <div style={{ fontSize: '0.9rem', color: COLORS.subtext, textAlign: 'center' }}>store the<br />converted value</div>
          </div>

        </div>
      </div>

      {/* 9 & 10. CONVERSION MACHINE */}
      <SectionTitle badge="INTERACTIVE">Type Conversion Machine</SectionTitle>
      <div style={{ background: COLORS.panel, borderRadius: '24px', border: `1px solid ${COLORS.border}`, padding: '60px 40px', marginBottom: '80px', display: 'flex', flexDirection: 'column', alignItems: 'center' }}>

        <div style={{ display: 'flex', alignItems: 'center', gap: '40px', flexWrap: 'wrap', justifyContent: 'center', width: '100%' }}>

          <div style={{ display: 'flex', flexDirection: 'column', alignItems: 'center', gap: '16px' }}>
            <div style={{ color: COLORS.subtext, fontWeight: 800, letterSpacing: '1px' }}>INPUT TEXT</div>
            <input
              value={machineInput}
              onChange={(e) => { setMachineInput(e.target.value); setMachineRun(false); }}
              style={{ background: COLORS.bg, border: `2px solid ${COLORS.purple}`, color: COLORS.purple, padding: '12px 24px', borderRadius: '8px', fontSize: '2rem', fontFamily: '"JetBrains Mono", monospace', width: '150px', textAlign: 'center', fontWeight: 900 }}
            />
            <div style={{ padding: '4px 16px', background: 'rgba(168,85,247,0.2)', color: COLORS.purple, borderRadius: '4px', fontFamily: '"JetBrains Mono", monospace', fontWeight: 900 }}>str</div>
          </div>

          <div style={{ display: 'flex', flexDirection: 'column', alignItems: 'center', gap: '16px' }}>
            <button
              onClick={() => setMachineRun(true)}
              style={{ padding: '16px 32px', background: COLORS.amber, color: '#000', border: 'none', borderRadius: '12px', fontSize: '1.1rem', fontWeight: 900, cursor: 'pointer', display: 'flex', flexDirection: 'column', alignItems: 'center', gap: '8px' }}
            >
              <RotateCw size={24} />
              CONVERT TO {machineTarget.toUpperCase()}
            </button>
            <div style={{ display: 'flex', gap: '8px' }}>
              <button onClick={() => { setMachineTarget('int'); setMachineRun(false); }} style={{ padding: '4px 12px', background: machineTarget === 'int' ? COLORS.green : COLORS.bg, color: machineTarget === 'int' ? '#000' : COLORS.text, border: `1px solid ${COLORS.border}`, borderRadius: '4px', fontFamily: '"JetBrains Mono", monospace', fontWeight: 900, cursor: 'pointer' }}>int()</button>
              <button onClick={() => { setMachineTarget('float'); setMachineRun(false); }} style={{ padding: '4px 12px', background: machineTarget === 'float' ? COLORS.cyan : COLORS.bg, color: machineTarget === 'float' ? '#000' : COLORS.text, border: `1px solid ${COLORS.border}`, borderRadius: '4px', fontFamily: '"JetBrains Mono", monospace', fontWeight: 900, cursor: 'pointer' }}>float()</button>
            </div>
          </div>

          <div style={{ display: 'flex', flexDirection: 'column', alignItems: 'center', gap: '16px', minWidth: '150px' }}>
            <div style={{ color: COLORS.subtext, fontWeight: 800, letterSpacing: '1px' }}>NEW VALUE</div>
            {machineRun ? (
              <motion.div initial={{ opacity: 0, scale: 0.8 }} animate={{ opacity: 1, scale: 1 }} style={{ display: 'flex', flexDirection: 'column', alignItems: 'center', gap: '16px' }}>
                {(() => {
                  let resultStr = '';
                  let isError = false;
                  try {
                    if (machineTarget === 'int') {
                      if (machineInput.includes('.')) throw new Error("Decimal");
                      const val = parseInt(machineInput, 10);
                      if (isNaN(val)) throw new Error("NaN");
                      resultStr = val.toString();
                    } else {
                      const val = parseFloat(machineInput);
                      if (isNaN(val)) throw new Error("NaN");
                      resultStr = val.toString();
                    }
                  } catch (e) {
                    isError = true;
                    resultStr = 'Error';
                  }

                  return isError ? (
                    <div style={{ fontFamily: '"JetBrains Mono", monospace', fontSize: '2rem', fontWeight: 900, color: COLORS.red, padding: '12px 0' }}>{resultStr}</div>
                  ) : (
                    <>
                      <div style={{ fontFamily: '"JetBrains Mono", monospace', fontSize: '2.5rem', fontWeight: 900, color: machineTarget === 'int' ? COLORS.green : COLORS.cyan }}>{resultStr}</div>
                      <div style={{ padding: '4px 16px', background: machineTarget === 'int' ? COLORS.green : COLORS.cyan, color: '#000', borderRadius: '4px', fontFamily: '"JetBrains Mono", monospace', fontWeight: 900 }}>{machineTarget}</div>
                    </>
                  );
                })()}
              </motion.div>
            ) : (
              <div style={{ height: '80px', display: 'flex', alignItems: 'center', justifyContent: 'center', color: COLORS.subtext, fontStyle: 'italic' }}>Waiting...</div>
            )}
          </div>

        </div>
      </div>

      {/* 13, 14, 15. ARITHMETIC PROBLEM & FIX */}
      <SectionTitle badge="THE BIG DIFFERENCE">Why We Convert</SectionTitle>
      <div style={{ display: 'flex', gap: '40px', marginBottom: '80px', flexWrap: 'wrap' }}>

        {/* WITHOUT CONVERSION */}
        <div style={{ flex: 1, background: 'rgba(244,63,94,0.05)', borderRadius: '16px', border: `1px solid rgba(244,63,94,0.3)`, padding: '40px', display: 'flex', flexDirection: 'column' }}>
          <div style={{ color: COLORS.red, fontWeight: 900, letterSpacing: '1px', marginBottom: '24px', textAlign: 'center' }}>WITHOUT CONVERSION</div>
          <div style={{ fontFamily: '"JetBrains Mono", monospace', fontSize: '1.1rem', fontWeight: 800, background: COLORS.bg, padding: '16px', borderRadius: '8px', border: `1px solid ${COLORS.border}`, marginBottom: '32px' }}>
            age = input("Age: ")<br /><br />
            age + 1
          </div>

          <div style={{ display: 'flex', flexDirection: 'column', alignItems: 'center', gap: '16px', flex: 1, justifyContent: 'center' }}>
            <div style={{ fontFamily: '"JetBrains Mono", monospace', fontSize: '2rem', fontWeight: 900, display: 'flex', alignItems: 'center', gap: '16px' }}>
              <span style={{ color: COLORS.purple }}>"22"</span> + <span style={{ color: COLORS.green }}>1</span>
            </div>
            <div style={{ display: 'flex', gap: '16px', color: COLORS.subtext, fontWeight: 800, fontSize: '0.9rem' }}>
              <span>TEXT</span><span>+</span><span>NUMBER</span>
            </div>
            <ArrowDown size={24} color={COLORS.red} style={{ margin: '8px 0' }} />
            <div style={{ background: COLORS.red, color: '#000', padding: '8px 24px', borderRadius: '8px', fontWeight: 900, letterSpacing: '1px' }}>
              TYPE MISMATCH
            </div>
          </div>
        </div>

        {/* WITH CONVERSION */}
        <div style={{ flex: 1, background: 'rgba(16,185,129,0.05)', borderRadius: '16px', border: `1px solid rgba(16,185,129,0.3)`, padding: '40px', display: 'flex', flexDirection: 'column' }}>
          <div style={{ color: COLORS.green, fontWeight: 900, letterSpacing: '1px', marginBottom: '24px', textAlign: 'center' }}>WITH CONVERSION</div>
          <div style={{ fontFamily: '"JetBrains Mono", monospace', fontSize: '1.1rem', fontWeight: 800, background: COLORS.bg, padding: '16px', borderRadius: '8px', border: `1px solid ${COLORS.border}`, marginBottom: '32px' }}>
            age = <span style={{ color: COLORS.amber }}>int</span>(input("Age: "))<br /><br />
            age + 1
          </div>

          <div style={{ display: 'flex', flexDirection: 'column', alignItems: 'center', gap: '16px', flex: 1, justifyContent: 'center' }}>
            <div style={{ fontFamily: '"JetBrains Mono", monospace', fontSize: '2rem', fontWeight: 900, display: 'flex', alignItems: 'center', gap: '16px' }}>
              <span style={{ color: COLORS.green }}>22</span> + <span style={{ color: COLORS.green }}>1</span>
            </div>
            <div style={{ display: 'flex', gap: '16px', color: COLORS.subtext, fontWeight: 800, fontSize: '0.9rem' }}>
              <span>NUMBER</span><span>+</span><span>NUMBER</span>
            </div>
            <ArrowDown size={24} color={COLORS.green} style={{ margin: '8px 0' }} />
            <div style={{ fontFamily: '"JetBrains Mono", monospace', fontSize: '3rem', fontWeight: 900, color: COLORS.green }}>
              23
            </div>
          </div>
        </div>

      </div>

      {/* 16 & 17. CONVERSION DOES NOT "CHANGE TEXT" */}
      <div style={{ background: COLORS.panel, borderRadius: '16px', border: `1px solid ${COLORS.border}`, padding: '40px', marginBottom: '80px' }}>
        <h3 style={{ fontSize: '1.1rem', fontWeight: 800, marginBottom: '32px', textAlign: 'center' }}>Conversion Does Not Mutate Text</h3>

        <div style={{ display: 'flex', justifyContent: 'center', gap: '60px', flexWrap: 'wrap' }}>

          <div style={{ display: 'flex', flexDirection: 'column', gap: '16px', alignItems: 'center' }}>
            <div style={{ color: COLORS.subtext, fontWeight: 800, letterSpacing: '1px' }}>BEFORE</div>
            <MemoryBlock name="Value" value='"22"' typeLabel="str" color={COLORS.purple} />
          </div>

          <div style={{ display: 'flex', flexDirection: 'column', alignItems: 'center', justifyContent: 'center' }}>
            <div style={{ fontFamily: '"JetBrains Mono", monospace', fontSize: '1.1rem', fontWeight: 800, color: COLORS.amber, marginBottom: '8px' }}>int(...)</div>
            <ArrowRight size={32} color={COLORS.amber} />
          </div>

          <div style={{ display: 'flex', flexDirection: 'column', gap: '16px', alignItems: 'center' }}>
            <div style={{ color: COLORS.subtext, fontWeight: 800, letterSpacing: '1px' }}>AFTER</div>
            <MemoryBlock name="Value" value="22" typeLabel="int" color={COLORS.green} />
          </div>

        </div>

        <p style={{ marginTop: '40px', textAlign: 'center', color: COLORS.text, lineHeight: 1.6, maxWidth: '700px', margin: '40px auto 0 auto' }}>
          The characters <code>2</code> and <code>2</code> were originally received as text. <code>int()</code> tells Python to interpret that text to <strong>produce a brand new integer value</strong>. The old string is not magically modified.
        </p>
      </div>

      {/* 19 & 20. INVALID CONVERSION */}
      <SectionTitle badge="ERRORS">When Conversion Fails</SectionTitle>
      <div style={{ display: 'flex', gap: '40px', marginBottom: '80px', flexWrap: 'wrap' }}>

        <div style={{ flex: 1, background: COLORS.panel, borderRadius: '16px', border: `1px solid ${COLORS.border}`, padding: '30px' }}>
          <div style={{ fontFamily: '"JetBrains Mono", monospace', fontSize: '1.5rem', fontWeight: 900, color: COLORS.amber, marginBottom: '24px' }}>int("hello")</div>

          <div style={{ display: 'flex', flexDirection: 'column', gap: '16px', marginBottom: '24px' }}>
            <div style={{ display: 'flex', justifyContent: 'space-between', borderBottom: `1px solid ${COLORS.border}`, paddingBottom: '8px' }}>
              <span style={{ color: COLORS.subtext, fontWeight: 800 }}>SOURCE:</span>
              <span style={{ fontFamily: '"JetBrains Mono", monospace', color: COLORS.purple, fontWeight: 800 }}>"hello"</span>
            </div>
            <div style={{ display: 'flex', justifyContent: 'space-between', borderBottom: `1px solid ${COLORS.border}`, paddingBottom: '8px' }}>
              <span style={{ color: COLORS.subtext, fontWeight: 800 }}>TYPE:</span>
              <span style={{ fontFamily: '"JetBrains Mono", monospace', color: COLORS.subtext, fontWeight: 800 }}>str</span>
            </div>
            <div style={{ display: 'flex', justifyContent: 'space-between', borderBottom: `1px solid ${COLORS.border}`, paddingBottom: '8px' }}>
              <span style={{ color: COLORS.subtext, fontWeight: 800 }}>REQUEST:</span>
              <span style={{ fontWeight: 800 }}>Convert to int</span>
            </div>
          </div>

          <div style={{ background: 'rgba(244,63,94,0.1)', padding: '16px', borderRadius: '8px', border: `1px solid ${COLORS.red}` }}>
            <div style={{ fontStyle: 'italic', marginBottom: '12px' }}>"Can the text `hello` be interpreted as a whole number?"</div>
            <div style={{ fontWeight: 900, color: COLORS.red, letterSpacing: '1px' }}>NO → ValueError</div>
          </div>
          <p style={{ marginTop: '16px', fontSize: '0.9rem', color: COLORS.subtext }}>The problem is not that `int()` is broken. The text does not represent a valid integer.</p>
        </div>

        <div style={{ flex: 1, background: COLORS.panel, borderRadius: '16px', border: `1px solid ${COLORS.border}`, padding: '30px' }}>
          <div style={{ fontFamily: '"JetBrains Mono", monospace', fontSize: '1.5rem', fontWeight: 900, color: COLORS.amber, marginBottom: '24px' }}>int("22.5")</div>

          <div style={{ background: 'rgba(244,63,94,0.1)', padding: '16px', borderRadius: '8px', border: `1px solid ${COLORS.red}`, marginBottom: '24px' }}>
            <div style={{ fontStyle: 'italic', marginBottom: '12px' }}>"Can `22.5` be interpreted as a whole number?"</div>
            <div style={{ fontWeight: 900, color: COLORS.red, letterSpacing: '1px' }}>NO → ValueError</div>
          </div>

          <div style={{ display: 'flex', alignItems: 'center', gap: '16px', background: 'rgba(6,182,212,0.1)', padding: '16px', borderRadius: '8px', border: `1px solid ${COLORS.cyan}` }}>
            <div style={{ fontFamily: '"JetBrains Mono", monospace', fontSize: '1.1rem', fontWeight: 900, color: COLORS.amber }}>float("22.5")</div>
            <ArrowRight size={20} color={COLORS.cyan} />
            <div style={{ fontFamily: '"JetBrains Mono", monospace', fontSize: '1.5rem', fontWeight: 900, color: COLORS.cyan }}>22.5</div>
          </div>
          <p style={{ marginTop: '16px', fontSize: '0.9rem', color: COLORS.subtext }}>You must choose the appropriate target type for the data.</p>
        </div>

      </div>

      {/* 22. TYPE INSPECTOR */}
      <SectionTitle badge="INSPECTOR">Inspect the Conversion</SectionTitle>
      <div style={{ display: 'flex', gap: '40px', marginBottom: '80px', flexWrap: 'wrap' }}>
        <div style={{ flex: 1, display: 'flex', flexDirection: 'column', gap: '16px' }}>
          <button onClick={() => { setInspectorValue('int'); setInspectorType(false); }} style={{ padding: '20px', background: COLORS.panel, border: `1px solid ${inspectorValue === 'int' ? COLORS.green : COLORS.border}`, borderRadius: '12px', textAlign: 'left', cursor: 'pointer', display: 'flex', justifyContent: 'space-between', alignItems: 'center' }}>
            <span style={{ fontFamily: '"JetBrains Mono", monospace', fontSize: '1.1rem', fontWeight: 800, color: COLORS.text }}>value = <span style={{ color: COLORS.amber }}>int</span>("22")</span>
            {inspectorValue === 'int' && <ArrowRight size={20} color={COLORS.green} />}
          </button>

          <button onClick={() => { setInspectorValue('float'); setInspectorType(false); }} style={{ padding: '20px', background: COLORS.panel, border: `1px solid ${inspectorValue === 'float' ? COLORS.cyan : COLORS.border}`, borderRadius: '12px', textAlign: 'left', cursor: 'pointer', display: 'flex', justifyContent: 'space-between', alignItems: 'center' }}>
            <span style={{ fontFamily: '"JetBrains Mono", monospace', fontSize: '1.1rem', fontWeight: 800, color: COLORS.text }}>value = <span style={{ color: COLORS.amber }}>float</span>("22.5")</span>
            {inspectorValue === 'float' && <ArrowRight size={20} color={COLORS.cyan} />}
          </button>

          <div style={{ display: 'flex', gap: '16px', marginTop: '16px' }}>
            <button onClick={() => setInspectorType(false)} disabled={!inspectorValue} style={{ flex: 1, padding: '16px', background: !inspectorType && inspectorValue ? COLORS.text : COLORS.bg, color: !inspectorType && inspectorValue ? '#000' : COLORS.text, border: `1px solid ${COLORS.border}`, borderRadius: '8px', fontWeight: 800, cursor: !inspectorValue ? 'not-allowed' : 'pointer', opacity: !inspectorValue ? 0.5 : 1 }}>Inspect Value</button>
            <button onClick={() => setInspectorType(true)} disabled={!inspectorValue} style={{ flex: 1, padding: '16px', background: inspectorType ? COLORS.text : COLORS.bg, color: inspectorType ? '#000' : COLORS.text, border: `1px solid ${COLORS.border}`, borderRadius: '8px', fontWeight: 800, cursor: !inspectorValue ? 'not-allowed' : 'pointer', opacity: !inspectorValue ? 0.5 : 1 }}>Inspect Type</button>
          </div>
        </div>

        <div style={{ flex: 1, background: '#000', borderRadius: '12px', border: `1px solid ${COLORS.border}`, padding: '40px', display: 'flex', flexDirection: 'column', justifyContent: 'center' }}>
          {inspectorValue ? (
            <motion.div initial={{ opacity: 0 }} animate={{ opacity: 1 }}>
              <div style={{ fontSize: '0.9rem', color: COLORS.subtext, fontWeight: 800, marginBottom: '8px' }}>VALUE:</div>
              <div style={{ fontFamily: '"JetBrains Mono", monospace', fontSize: '2rem', fontWeight: 900, color: inspectorValue === 'int' ? COLORS.green : COLORS.cyan, marginBottom: '32px' }}>
                {!inspectorType ? (inspectorValue === 'int' ? '22' : '22.5') : '???'}
              </div>

              <div style={{ fontSize: '0.9rem', color: COLORS.subtext, fontWeight: 800, marginBottom: '8px' }}>TYPE:</div>
              <div style={{ fontFamily: '"JetBrains Mono", monospace', fontSize: '1.5rem', fontWeight: 900, color: inspectorType ? COLORS.subtext : '#333' }}>
                {inspectorType ? (inspectorValue === 'int' ? "<class 'int'>" : "<class 'float'>") : '???'}
              </div>
            </motion.div>
          ) : (
            <div style={{ color: COLORS.subtext, fontStyle: 'italic', textAlign: 'center' }}>Select an expression to inspect</div>
          )}
        </div>
      </div>

      {/* 25. PREDICT BEFORE RUNNING */}
      <SectionTitle badge="CHALLENGE 1">Predict the Type</SectionTitle>
      <div style={{ background: COLORS.panel, borderRadius: '16px', border: `1px solid ${COLORS.border}`, padding: '40px', marginBottom: '24px', display: 'flex', gap: '40px', flexWrap: 'wrap' }}>
        <div style={{ flex: 1 }}>
          <div style={{ fontFamily: '"JetBrains Mono", monospace', fontSize: '1.1rem', lineHeight: 1.8, background: COLORS.bg, padding: '24px', borderRadius: '8px', border: `1px solid ${COLORS.border}` }}>
            <div>age = <span style={{ color: COLORS.amber }}>int</span>(input("Age: "))</div>
          </div>

          <div style={{ marginTop: '24px', fontStyle: 'italic', color: COLORS.subtext }}>User enters: 22</div>

          <div style={{ marginTop: '24px', fontSize: '1.1rem', fontWeight: 800 }}>What type will `age` have after this line finishes?</div>

          {!pred1Run ? (
            <div style={{ display: 'flex', gap: '16px', marginTop: '16px' }}>
              {['str', 'int', 'float'].map(t => (
                <button key={t} onClick={() => setPred1Ans(t)} style={{ flex: 1, padding: '16px', background: pred1Ans === t ? 'rgba(255,255,255,0.1)' : COLORS.bg, border: `2px solid ${pred1Ans === t ? COLORS.text : COLORS.border}`, color: COLORS.text, borderRadius: '8px', fontFamily: '"JetBrains Mono", monospace', fontSize: '1.1rem', fontWeight: 800, cursor: 'pointer' }}>{t}</button>
              ))}
            </div>
          ) : (
            <div style={{ marginTop: '24px', padding: '16px', background: 'rgba(16,185,129,0.1)', border: `1px solid ${COLORS.green}`, borderRadius: '8px', display: 'flex', alignItems: 'center', gap: '12px' }}>
              <CheckCircle2 color={COLORS.green} size={24} />
              <span style={{ fontSize: '1.1rem', fontWeight: 800, color: COLORS.green }}>The correct answer is int</span>
            </div>
          )}

          {!pred1Run && (
            <button onClick={() => setPred1Run(true)} disabled={pred1Ans === null} style={{ width: '100%', marginTop: '24px', padding: '16px', background: COLORS.text, color: '#000', border: 'none', borderRadius: '8px', fontSize: '1.1rem', fontWeight: 800, cursor: pred1Ans === null ? 'not-allowed' : 'pointer', opacity: pred1Ans === null ? 0.5 : 1 }}>
              CHECK ANSWER
            </button>
          )}
        </div>

        <div style={{ flex: 1, display: 'flex', alignItems: 'center', justifyContent: 'center' }}>
          {pred1Run && (
            <motion.div initial={{ opacity: 0, x: 20 }} animate={{ opacity: 1, x: 0 }}>
              <MemoryBlock name="age" value="22" typeLabel="int" color={COLORS.green} glow={true} />
            </motion.div>
          )}
        </div>
      </div>

      {/* 26. MINI CHALLENGE 2 */}
      <SectionTitle badge="CHALLENGE 2">Two-Step Conversion</SectionTitle>
      <div style={{ background: COLORS.panel, borderRadius: '16px', border: `1px solid ${COLORS.border}`, padding: '40px', marginBottom: '80px', display: 'flex', gap: '40px', flexWrap: 'wrap' }}>
        <div style={{ flex: 1 }}>
          <div style={{ fontFamily: '"JetBrains Mono", monospace', fontSize: '1.1rem', lineHeight: 1.8, background: COLORS.bg, padding: '24px', borderRadius: '8px', border: `1px solid ${COLORS.border}` }}>
            <div>price = input("Price: ")</div>
            <div>price = <span style={{ color: COLORS.amber }}>float</span>(price)</div>
          </div>

          <div style={{ marginTop: '24px', fontStyle: 'italic', color: COLORS.subtext }}>User enters: 22.5</div>

          <div style={{ marginTop: '24px', fontSize: '1.1rem', fontWeight: 800 }}>What is the type of `price` after the second line?</div>

          {!pred2Run ? (
            <div style={{ display: 'flex', gap: '16px', marginTop: '16px' }}>
              {['str', 'int', 'float'].map(t => (
                <button key={t} onClick={() => setPred2Ans(t)} style={{ flex: 1, padding: '16px', background: pred2Ans === t ? 'rgba(255,255,255,0.1)' : COLORS.bg, border: `2px solid ${pred2Ans === t ? COLORS.text : COLORS.border}`, color: COLORS.text, borderRadius: '8px', fontFamily: '"JetBrains Mono", monospace', fontSize: '1.1rem', fontWeight: 800, cursor: 'pointer' }}>{t}</button>
              ))}
            </div>
          ) : (
            <div style={{ marginTop: '24px', padding: '16px', background: 'rgba(6,182,212,0.1)', border: `1px solid ${COLORS.cyan}`, borderRadius: '8px', display: 'flex', alignItems: 'center', gap: '12px' }}>
              <CheckCircle2 color={COLORS.cyan} size={24} />
              <span style={{ fontSize: '1.1rem', fontWeight: 800, color: COLORS.cyan }}>The correct answer is float</span>
            </div>
          )}

          {!pred2Run && (
            <button onClick={() => setPred2Run(true)} disabled={pred2Ans === null} style={{ width: '100%', marginTop: '24px', padding: '16px', background: COLORS.text, color: '#000', border: 'none', borderRadius: '8px', fontSize: '1.1rem', fontWeight: 800, cursor: pred2Ans === null ? 'not-allowed' : 'pointer', opacity: pred2Ans === null ? 0.5 : 1 }}>
              CHECK ANSWER
            </button>
          )}
        </div>

        <div style={{ flex: 1, display: 'flex', alignItems: 'center', justifyContent: 'center' }}>
          {pred2Run && (
            <motion.div initial={{ opacity: 0, x: 20 }} animate={{ opacity: 1, x: 0 }} style={{ display: 'flex', flexDirection: 'column', alignItems: 'center', gap: '12px' }}>
              <div style={{ fontFamily: '"JetBrains Mono", monospace', fontSize: '1.5rem', fontWeight: 800, color: COLORS.purple }}>"22.5"</div>
              <ArrowDown size={20} color={COLORS.subtext} />
              <div style={{ fontFamily: '"JetBrains Mono", monospace', fontSize: '1.1rem', fontWeight: 800, color: COLORS.amber }}>float("22.5")</div>
              <ArrowDown size={20} color={COLORS.subtext} />
              <MemoryBlock name="price" value="22.5" typeLabel="float" color={COLORS.cyan} glow={true} />
            </motion.div>
          )}
        </div>
      </div>

      {/* 29. REAL EXECUTION TRACE */}
      <SectionTitle badge="DEBUGGER">Execution Trace</SectionTitle>
      <div style={{ background: COLORS.panel, borderRadius: '16px', border: `1px solid ${COLORS.border}`, padding: '30px', marginBottom: '80px' }}>
        <div style={{ display: 'flex', gap: '40px', flexWrap: 'wrap' }}>

          <div style={{ flex: 1 }}>
            <div style={{ background: '#000', borderRadius: '8px', padding: '24px', fontFamily: '"JetBrains Mono", monospace', fontSize: '1.1rem', border: `1px solid ${COLORS.border}` }}>
              <div>
                age = <span style={{ background: traceStep === 4 || traceStep === 5 ? 'rgba(245,158,11,0.2)' : 'transparent', borderRadius: '4px' }}><span style={{ color: COLORS.amber }}>int</span>(</span><span style={{ background: traceStep === 1 || traceStep === 2 || traceStep === 3 ? 'rgba(59,130,246,0.2)' : 'transparent', borderRadius: '4px' }}><span style={{ color: COLORS.blue }}>input</span>("Age: ")</span><span style={{ background: traceStep === 4 || traceStep === 5 ? 'rgba(245,158,11,0.2)' : 'transparent', borderRadius: '4px' }}>)</span>
              </div>
            </div>
            <div style={{ display: 'flex', gap: '12px', marginTop: '24px' }}>
              <button onClick={() => setTraceStep(Math.max(0, traceStep - 1))} disabled={traceStep === 0} style={{ padding: '8px 16px', background: COLORS.bg, color: COLORS.text, border: `1px solid ${COLORS.border}`, borderRadius: '4px', cursor: traceStep === 0 ? 'not-allowed' : 'pointer' }}>Previous</button>
              <button onClick={() => setTraceStep(Math.min(6, traceStep + 1))} disabled={traceStep === 6} style={{ padding: '8px 16px', background: COLORS.text, color: '#000', border: 'none', borderRadius: '4px', fontWeight: 800, cursor: traceStep === 6 ? 'not-allowed' : 'pointer' }}>Next Step</button>
              <button onClick={() => setTraceStep(0)} style={{ padding: '8px 16px', background: 'transparent', color: COLORS.subtext, border: 'none', cursor: 'pointer' }}>Reset</button>
            </div>
          </div>

          <div style={{ flex: 1.5, background: COLORS.bg, borderRadius: '8px', border: `1px solid ${COLORS.border}`, padding: '30px', minHeight: '250px', display: 'flex', alignItems: 'center', justifyContent: 'center' }}>
            {traceStep === 1 && (
              <motion.div initial={{ opacity: 0 }} animate={{ opacity: 1 }} style={{ textAlign: 'center' }}>
                <div style={{ color: COLORS.subtext, fontWeight: 800, marginBottom: '16px' }}>STEP 1</div>
                <div style={{ fontSize: '1.5rem', fontWeight: 800 }}>Run <code style={{ color: COLORS.blue }}>input()</code></div>
              </motion.div>
            )}
            {traceStep === 2 && (
              <motion.div initial={{ opacity: 0 }} animate={{ opacity: 1 }} style={{ textAlign: 'center' }}>
                <div style={{ color: COLORS.subtext, fontWeight: 800, marginBottom: '16px' }}>STEP 2</div>
                <div style={{ fontSize: '1.1rem', color: COLORS.subtext, marginBottom: '8px' }}>User types:</div>
                <div style={{ fontFamily: '"JetBrains Mono", monospace', fontSize: '2rem', fontWeight: 900 }}>22</div>
              </motion.div>
            )}
            {traceStep === 3 && (
              <motion.div initial={{ opacity: 0 }} animate={{ opacity: 1 }} style={{ textAlign: 'center' }}>
                <div style={{ color: COLORS.subtext, fontWeight: 800, marginBottom: '16px' }}>STEP 3</div>
                <div style={{ fontSize: '1.1rem', color: COLORS.subtext, marginBottom: '8px' }}><code>input()</code> returns:</div>
                <div style={{ fontFamily: '"JetBrains Mono", monospace', fontSize: '2rem', fontWeight: 900, color: COLORS.purple }}>"22"</div>
                <div style={{ color: COLORS.subtext, fontFamily: '"JetBrains Mono", monospace', fontWeight: 800, marginTop: '8px' }}>type: str</div>
              </motion.div>
            )}
            {traceStep === 4 && (
              <motion.div initial={{ opacity: 0 }} animate={{ opacity: 1 }} style={{ textAlign: 'center' }}>
                <div style={{ color: COLORS.subtext, fontWeight: 800, marginBottom: '16px' }}>STEP 4</div>
                <div style={{ fontSize: '1.1rem', color: COLORS.subtext, marginBottom: '8px' }}>Pass string to conversion:</div>
                <div style={{ fontFamily: '"JetBrains Mono", monospace', fontSize: '2rem', fontWeight: 900, color: COLORS.amber }}>int(<span style={{ color: COLORS.purple }}>"22"</span>)</div>
              </motion.div>
            )}
            {traceStep === 5 && (
              <motion.div initial={{ opacity: 0 }} animate={{ opacity: 1 }} style={{ textAlign: 'center' }}>
                <div style={{ color: COLORS.subtext, fontWeight: 800, marginBottom: '16px' }}>STEP 5</div>
                <div style={{ fontSize: '1.1rem', color: COLORS.subtext, marginBottom: '8px' }}><code>int()</code> returns:</div>
                <div style={{ fontFamily: '"JetBrains Mono", monospace', fontSize: '2rem', fontWeight: 900, color: COLORS.green }}>22</div>
                <div style={{ color: COLORS.subtext, fontFamily: '"JetBrains Mono", monospace', fontWeight: 800, marginTop: '8px' }}>type: int</div>
              </motion.div>
            )}
            {traceStep === 6 && (
              <motion.div initial={{ opacity: 0 }} animate={{ opacity: 1 }} style={{ textAlign: 'center' }}>
                <div style={{ color: COLORS.subtext, fontWeight: 800, marginBottom: '16px' }}>STEP 6</div>
                <div style={{ fontSize: '1.1rem', color: COLORS.subtext, marginBottom: '16px' }}>Store converted value:</div>
                <MemoryBlock name="age" value="22" typeLabel="int" color={COLORS.green} glow={true} />
              </motion.div>
            )}
            {traceStep === 0 && (
              <div style={{ color: COLORS.subtext, fontStyle: 'italic' }}>Click Next Step to begin trace</div>
            )}
          </div>
        </div>
      </div>

      {/* 30. FINAL MENTAL MODEL */}
      <SectionTitle badge="SUMMARY">Final Mental Model</SectionTitle>
      <div style={{ display: 'flex', justifyContent: 'center', marginBottom: '80px' }}>
        <div style={{ display: 'flex', gap: '60px', background: COLORS.panel, padding: '60px', borderRadius: '24px', border: `1px solid ${COLORS.border}` }}>

          <div style={{ display: 'flex', flexDirection: 'column', alignItems: 'center', gap: '16px' }}>
            <div style={{ color: COLORS.subtext, fontWeight: 800, letterSpacing: '1px' }}>USER INPUT</div>
            <div style={{ fontFamily: '"JetBrains Mono", monospace', fontSize: '1.5rem', fontWeight: 800 }}>22</div>

            <ArrowDown size={32} color={COLORS.subtext} />

            <div style={{ fontFamily: '"JetBrains Mono", monospace', fontSize: '2rem', fontWeight: 900, color: COLORS.purple }}>"22"</div>
            <div style={{ color: COLORS.subtext, fontFamily: '"JetBrains Mono", monospace', fontWeight: 800 }}>str</div>

            <ArrowDown size={32} color={COLORS.amber} />

            <div style={{ fontFamily: '"JetBrains Mono", monospace', fontSize: '1.5rem', fontWeight: 800, color: COLORS.amber }}>int("22")</div>

            <ArrowDown size={32} color={COLORS.amber} />

            <div style={{ fontFamily: '"JetBrains Mono", monospace', fontSize: '2rem', fontWeight: 900, color: COLORS.green }}>22</div>
            <div style={{ color: COLORS.subtext, fontFamily: '"JetBrains Mono", monospace', fontWeight: 800 }}>int</div>

            <ArrowDown size={32} color={COLORS.subtext} />

            <div style={{ fontFamily: '"JetBrains Mono", monospace', fontSize: '1.5rem', fontWeight: 900 }}>age = <span style={{ color: COLORS.green }}>22</span></div>
          </div>

          <div style={{ width: '1px', background: COLORS.border }} />

          <div style={{ display: 'flex', flexDirection: 'column', justifyContent: 'space-between', padding: '40px 0', color: COLORS.subtext, fontWeight: 800, fontSize: '1.1rem', gap: '30px' }}>
            <div>INPUT<br /><span style={{ color: COLORS.purple }}>→ str</span></div>
            <div>CONVERSION<br /><span style={{ color: COLORS.text }}>→ new value</span></div>
            <div>TYPE<br /><span style={{ color: COLORS.green }}>→ int</span></div>
          </div>

        </div>
      </div>

      {/* 31. FINAL RECAP */}
      <div style={{ display: 'flex', gap: '40px', flexWrap: 'wrap' }}>
        <div style={{ flex: 1, background: COLORS.bg, borderRadius: '16px', border: `1px solid ${COLORS.border}`, padding: '40px' }}>
          <h3 style={{ fontSize: '1.5rem', fontWeight: 900, marginBottom: '32px' }}>The Rules of Conversion</h3>

          <div style={{ display: 'flex', flexDirection: 'column', gap: '24px' }}>
            <div style={{ display: 'flex', gap: '16px' }}>
              <div style={{ width: '32px', height: '32px', background: COLORS.text, color: '#000', borderRadius: '50%', display: 'flex', alignItems: 'center', justifyContent: 'center', fontWeight: 900, flexShrink: 0 }}>1</div>
              <div style={{ fontSize: '1.1rem', fontWeight: 600 }}><code style={{ color: COLORS.blue }}>input()</code> gives your program text.</div>
            </div>
            <div style={{ display: 'flex', gap: '16px' }}>
              <div style={{ width: '32px', height: '32px', background: COLORS.text, color: '#000', borderRadius: '50%', display: 'flex', alignItems: 'center', justifyContent: 'center', fontWeight: 900, flexShrink: 0 }}>2</div>
              <div style={{ fontSize: '1.1rem', fontWeight: 600 }}>Use conversion when your program needs another type.</div>
            </div>
            <div style={{ display: 'flex', gap: '16px' }}>
              <div style={{ width: '32px', height: '32px', background: COLORS.text, color: '#000', borderRadius: '50%', display: 'flex', alignItems: 'center', justifyContent: 'center', fontWeight: 900, flexShrink: 0 }}>3</div>
              <div style={{ fontSize: '1.1rem', fontWeight: 600 }}><code style={{ color: COLORS.amber }}>int("22")</code> produces an integer value.</div>
            </div>
            <div style={{ display: 'flex', gap: '16px' }}>
              <div style={{ width: '32px', height: '32px', background: COLORS.text, color: '#000', borderRadius: '50%', display: 'flex', alignItems: 'center', justifyContent: 'center', fontWeight: 900, flexShrink: 0 }}>4</div>
              <div style={{ fontSize: '1.1rem', fontWeight: 600 }}><code style={{ color: COLORS.amber }}>float("22.5")</code> produces a float value.</div>
            </div>
            <div style={{ display: 'flex', gap: '16px' }}>
              <div style={{ width: '32px', height: '32px', background: COLORS.text, color: '#000', borderRadius: '50%', display: 'flex', alignItems: 'center', justifyContent: 'center', fontWeight: 900, flexShrink: 0 }}>5</div>
              <div style={{ fontSize: '1.1rem', fontWeight: 600 }}>Always understand the value AND its type.</div>
            </div>
          </div>
        </div>
      </div>

    </div>
  );
};

export default TypeConversionLab;
