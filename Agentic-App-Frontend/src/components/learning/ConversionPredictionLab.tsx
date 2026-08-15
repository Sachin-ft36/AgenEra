import React, { useState, useEffect } from 'react';
import { motion, AnimatePresence } from 'framer-motion';
import {
  Play, ArrowRight, ArrowDown, CheckCircle2, XCircle,
  Terminal as TerminalIcon, Search, Check, Target, Lightbulb, User, LayoutGrid
} from 'lucide-react';

const COLORS = {
  blue: '#3b82f6', // source
  cyan: '#06b6d4', // inspect/float
  green: '#10b981', // success/run/integer
  amber: '#f59e0b', // predict
  purple: '#a855f7', // conversion/string
  red: '#f43f5e', // error/failure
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

const PipelineStep = ({ icon: Icon, label, active, color }: { icon: any, label: string, active: boolean, color: string }) => (
  <div style={{ display: 'flex', flexDirection: 'column', alignItems: 'center', gap: '12px', opacity: active ? 1 : 0.4 }}>
    <div style={{ width: '60px', height: '60px', borderRadius: '16px', background: active ? `rgba(${color === COLORS.blue ? '59,130,246' : color === COLORS.amber ? '245,158,11' : color === COLORS.purple ? '168,85,247' : color === COLORS.green ? '16,185,129' : '6,182,212'}, 0.1)` : COLORS.bg, border: `2px solid ${active ? color : COLORS.border}`, display: 'flex', alignItems: 'center', justifyContent: 'center', color: active ? color : COLORS.subtext, boxShadow: active ? `0 0 20px rgba(${color === COLORS.blue ? '59,130,246' : color === COLORS.amber ? '245,158,11' : color === COLORS.purple ? '168,85,247' : color === COLORS.green ? '16,185,129' : '6,182,212'}, 0.2)` : 'none' }}>
      <Icon size={24} />
    </div>
    <div style={{ fontSize: '0.8rem', fontWeight: 800, letterSpacing: '1px', color: active ? COLORS.text : COLORS.subtext, textTransform: 'uppercase' }}>
      {label}
    </div>
  </div>
);

const PredictionControl = ({ options, selected, onSelect, color, label }: { options: string[], selected: string | null, onSelect: (val: string) => void, color: string, label: string }) => (
  <div style={{ display: 'flex', flexDirection: 'column', gap: '8px' }}>
    <div style={{ color: COLORS.subtext, fontSize: '0.8rem', fontWeight: 800, letterSpacing: '1px' }}>{label}</div>
    <div style={{ display: 'flex', gap: '8px' }}>
      {options.map(opt => (
        <button key={opt} onClick={() => onSelect(opt)} style={{ flex: 1, padding: '12px', background: selected === opt ? `rgba(${color === COLORS.green ? '16,185,129' : color === COLORS.purple ? '168,85,247' : '245,158,11'}, 0.1)` : COLORS.bg, border: `2px solid ${selected === opt ? color : COLORS.border}`, borderRadius: '8px', color: selected === opt ? color : COLORS.text, fontFamily: '"JetBrains Mono", monospace', fontSize: '1rem', fontWeight: 800, cursor: 'pointer' }}>
          {opt}
        </button>
      ))}
    </div>
  </div>
);

const ConversionPredictionLab = () => {
  // 4. First Prediction (int)
  const [p1Value, setP1Value] = useState<string | null>(null);
  const [p1Type, setP1Type] = useState<string | null>(null);
  const [p1Locked, setP1Locked] = useState(false);
  const [p1Ran, setP1Ran] = useState(false);

  // 8. Second Challenge (float)
  const [p2Value, setP2Value] = useState<string | null>(null);
  const [p2Type, setP2Type] = useState<string | null>(null);
  const [p2Locked, setP2Locked] = useState(false);
  const [p2Ran, setP2Ran] = useState(false);

  // 9. Third Challenge (str)
  const [p3Value, setP3Value] = useState<string | null>(null);
  const [p3Type, setP3Type] = useState<string | null>(null);
  const [p3Locked, setP3Locked] = useState(false);
  const [p3Ran, setP3Ran] = useState(false);

  // 11. Conversion Machine
  const [machSource, setMachSource] = useState('"42"');
  const [machTarget, setMachTarget] = useState<'int' | 'float'>('int');
  const [machPValue, setMachPValue] = useState('');
  const [machPType, setMachPType] = useState('');
  const [machLocked, setMachLocked] = useState(false);
  const [machRan, setMachRan] = useState(false);

  // 13. Failure Case
  const [failAns, setFailAns] = useState<string | null>(null);
  const [failRan, setFailRan] = useState(false);

  // 15. Type Inspector
  const [insTarget, setInsTarget] = useState<'int' | 'float' | null>(null);
  const [insMode, setInsMode] = useState<'value' | 'type' | null>(null);

  // 17. Quick Round
  const [qAns, setQAns] = useState<Record<number, { value: string, type: string }>>({});
  const [qRan, setQRan] = useState(false);

  const qItems = [
    { id: 1, expr: 'int("10")', aV: '10', aT: 'int' },
    { id: 2, expr: 'float("10")', aV: '10.0', aT: 'float' },
    { id: 3, expr: 'str(10)', aV: '"10"', aT: 'str' },
    { id: 4, expr: 'int("7")', aV: '7', aT: 'int' },
    { id: 5, expr: 'float("7.5")', aV: '7.5', aT: 'float' },
  ];
  const qScore = Object.keys(qAns).filter(k => {
    const item = qItems.find(i => i.id === parseInt(k));
    return item && qAns[parseInt(k)]?.value === item.aV && qAns[parseInt(k)]?.type === item.aT;
  }).length;

  // 19. Real Execution Trace
  const [traceStep, setTraceStep] = useState(0);

  // 24. Final Challenge
  const [f1V, setF1V] = useState<string | null>(null);
  const [f1T, setF1T] = useState<string | null>(null);
  const [f2V, setF2V] = useState<string | null>(null);
  const [f2T, setF2T] = useState<string | null>(null);
  const [f3V, setF3V] = useState<string | null>(null);
  const [f3T, setF3T] = useState<string | null>(null);
  const [f4V, setF4V] = useState<string | null>(null);
  const [f4T, setF4T] = useState<string | null>(null);
  const [fRan, setFRan] = useState(false);

  return (
    <div style={{ maxWidth: '1000px', margin: '0 auto', fontFamily: '"Inter", sans-serif', color: COLORS.text, paddingBottom: '120px' }}>

      {/* 1. SECTION HERO */}
      <div style={{ textAlign: 'center', marginBottom: '24px', paddingTop: '10px', fontFamily: '"Inter", sans-serif' }}>
        <div className="text-[#94a3b8] text-sm font-extrabold tracking-widest mb-4 uppercase">
          SECTION 02
        </div>
        <h1 style={{ fontSize: '2.25rem', fontWeight: 900, letterSpacing: '-1.5px', marginTop: 0, marginBottom: '16px', color: '#f8fafc', lineHeight: 1.2, fontFamily: '"Inter", sans-serif' }}>
          Predict the <span style={{ color: COLORS.amber }}>Conversion</span>
        </h1>
        <p style={{ fontSize: '1.1rem', color: COLORS.subtext, fontStyle: 'italic', maxWidth: '700px', margin: '0 auto', fontWeight: 600, marginBottom: '24px' }}>
          "A conversion takes a value and asks Python to interpret it as another type. Before running the code, predict both the resulting value and its type."
        </p>

        <div style={{ background: COLORS.panel, borderRadius: '24px', border: `1px solid ${COLORS.border}`, padding: '40px', display: 'flex', flexDirection: 'column', alignItems: 'center' }}>

          <div style={{ display: 'flex', flexDirection: 'column', alignItems: 'center', gap: '16px' }}>
            <div style={{ color: COLORS.subtext, fontWeight: 800, letterSpacing: '1px' }}>SOURCE</div>
            <div style={{ fontFamily: '"JetBrains Mono", monospace', fontSize: '2.5rem', fontWeight: 900, color: COLORS.purple }}>"42"</div>
          </div>

          <ArrowDown size={32} color={COLORS.subtext} style={{ margin: '24px 0' }} />

          <div style={{ background: 'rgba(168,85,247,0.1)', border: `1px solid ${COLORS.purple}`, padding: '16px 32px', borderRadius: '12px', color: COLORS.purple, fontWeight: 900, letterSpacing: '2px' }}>
            CONVERSION
          </div>
          <div style={{ fontFamily: '"JetBrains Mono", monospace', fontSize: '1.5rem', fontWeight: 800, marginTop: '16px', color: COLORS.purple }}>
            int(<span style={{ color: COLORS.subtext }}>...</span>)
          </div>

          <ArrowDown size={32} color={COLORS.purple} style={{ margin: '24px 0' }} />

          <div style={{ display: 'flex', gap: '80px' }}>
            <div style={{ display: 'flex', flexDirection: 'column', alignItems: 'center', gap: '16px' }}>
              <div style={{ color: COLORS.subtext, fontWeight: 800, letterSpacing: '1px' }}>NEW VALUE</div>
              <div style={{ fontFamily: '"JetBrains Mono", monospace', fontSize: '3rem', fontWeight: 900, color: COLORS.green }}>42</div>
            </div>

            <div style={{ display: 'flex', flexDirection: 'column', alignItems: 'center', gap: '16px' }}>
              <div style={{ color: COLORS.subtext, fontWeight: 800, letterSpacing: '1px' }}>NEW TYPE</div>
              <div style={{ padding: '8px 24px', background: COLORS.green, color: '#000', borderRadius: '4px', fontFamily: '"JetBrains Mono", monospace', fontWeight: 900, fontSize: '1.1rem', marginTop: '16px' }}>int</div>
            </div>
          </div>

        </div>
      </div>

      {/* 2. EXECUTION JOURNEY PIPELINE */}
      <div style={{ background: COLORS.panel, borderRadius: '16px', border: `1px solid ${COLORS.border}`, padding: '40px', marginBottom: '80px' }}>
        <div style={{ display: 'flex', alignItems: 'center', gap: '16px', marginBottom: '32px' }}>
          <LayoutGrid size={24} color={COLORS.purple} />
          <h3 style={{ fontSize: '1.1rem', fontWeight: 800, margin: 0 }}>Conversion Prediction Pipeline</h3>
        </div>

        <div style={{ position: 'relative', display: 'flex', justifyContent: 'space-between' }}>
          <div style={{ position: 'absolute', top: '30px', left: '30px', right: '30px', height: '4px', background: `linear-gradient(to right, ${COLORS.blue} 20%, ${COLORS.amber} 40%, ${COLORS.green} 60%, ${COLORS.cyan} 80%, ${COLORS.subtext} 100%)`, opacity: 0.3, zIndex: 0 }} />

          <div style={{ zIndex: 1 }}><PipelineStep icon={Target} label="SOURCE" active={true} color={COLORS.red} /></div>
          <div style={{ zIndex: 1 }}><PipelineStep icon={Lightbulb} label="PREDICT" active={p1Locked} color={COLORS.amber} /></div>
          <div style={{ zIndex: 1 }}><PipelineStep icon={Play} label="CONVERT" active={p1Ran} color={COLORS.green} /></div>
          <div style={{ zIndex: 1 }}><PipelineStep icon={Search} label="RUN" active={p1Ran} color={COLORS.blue} /></div>
          <div style={{ zIndex: 1 }}><PipelineStep icon={TerminalIcon} label="INSPECT" active={p1Ran} color={COLORS.subtext} /></div>
        </div>
      </div>

      {/* 3 & 4 & 5 & 6 & 7. FIRST PREDICTION (int) */}
      <SectionTitle badge="CHALLENGE 1">Predict Before Running</SectionTitle>

      <div style={{ display: 'flex', gap: '40px', marginBottom: '80px', flexWrap: 'wrap' }}>
        <div style={{ flex: 1, display: 'flex', flexDirection: 'column', gap: '24px' }}>

          {/* Source Panel */}
          <div style={{ background: COLORS.panel, borderRadius: '16px', border: `1px solid ${COLORS.border}`, padding: '30px', display: 'flex', flexDirection: 'column', alignItems: 'center', gap: '16px' }}>
            <div style={{ color: COLORS.subtext, fontWeight: 800, letterSpacing: '1px' }}>SOURCE VALUE</div>
            <div style={{ fontFamily: '"JetBrains Mono", monospace', fontSize: '3rem', fontWeight: 900, color: COLORS.purple }}>"42"</div>
            <div style={{ display: 'flex', gap: '16px', alignItems: 'center' }}>
              <div style={{ color: COLORS.subtext, fontWeight: 800, letterSpacing: '1px' }}>CURRENT TYPE:</div>
              <div style={{ padding: '4px 16px', background: COLORS.purple, color: '#000', borderRadius: '4px', fontFamily: '"JetBrains Mono", monospace', fontWeight: 900 }}>str</div>
            </div>
            <div style={{ fontSize: '0.9rem', color: COLORS.subtext, fontStyle: 'italic', marginTop: '8px' }}>The quotes tell us this is text.</div>
          </div>

          <div style={{ textAlign: 'center' }}>
            <ArrowDown size={32} color={COLORS.subtext} />
          </div>

          {/* Function Panel */}
          <div style={{ background: COLORS.bg, borderRadius: '16px', border: `2px dashed ${COLORS.border}`, padding: '30px', display: 'flex', flexDirection: 'column', alignItems: 'center', gap: '16px' }}>
            <div style={{ color: COLORS.subtext, fontWeight: 800, letterSpacing: '1px' }}>FUNCTION</div>
            <div style={{ fontFamily: '"JetBrains Mono", monospace', fontSize: '2rem', fontWeight: 900, color: COLORS.amber }}>int(<span style={{ color: COLORS.purple }}>"42"</span>)</div>
          </div>

          <div style={{ textAlign: 'center' }}>
            <ArrowDown size={32} color={COLORS.subtext} />
          </div>

          {/* Prediction Panel */}
          <div style={{ background: COLORS.panel, borderRadius: '16px', border: `1px solid ${COLORS.amber}`, padding: '30px' }}>
            <div style={{ fontSize: '1.1rem', fontWeight: 800, color: COLORS.amber, marginBottom: '24px', textAlign: 'center' }}>"What will Python produce?"</div>

            {!p1Locked ? (
              <div style={{ display: 'flex', flexDirection: 'column', gap: '24px' }}>
                <PredictionControl
                  label="PREDICT VALUE:"
                  options={['42', '"42"', '42.0']}
                  selected={p1Value}
                  onSelect={setP1Value}
                  color={COLORS.amber}
                />
                <PredictionControl
                  label="PREDICT TYPE:"
                  options={['int', 'float', 'str']}
                  selected={p1Type}
                  onSelect={setP1Type}
                  color={COLORS.amber}
                />
                <button
                  onClick={() => { setP1Locked(true); setP1Ran(true); }}
                  disabled={!p1Value || !p1Type}
                  style={{ width: '100%', padding: '16px', background: COLORS.blue, color: '#fff', border: 'none', borderRadius: '8px', fontSize: '1.1rem', fontWeight: 900, cursor: (!p1Value || !p1Type) ? 'not-allowed' : 'pointer', opacity: (!p1Value || !p1Type) ? 0.5 : 1, marginTop: '16px', display: 'flex', alignItems: 'center', justifyContent: 'center', gap: '8px', boxShadow: '0 4px 15px rgba(59,130,246,0.3)' }}
                >
                  <Play size={18} /> RUN PREDICTION
                </button>
              </div>
            ) : (
              <div style={{ display: 'flex', flexDirection: 'column', alignItems: 'center', gap: '16px' }}>
                <div style={{ color: COLORS.subtext, fontWeight: 800, letterSpacing: '1px' }}>YOUR PREDICTION</div>
                <div style={{ display: 'flex', gap: '32px' }}>
                  <div style={{ display: 'flex', flexDirection: 'column', alignItems: 'center', gap: '8px' }}>
                    <div style={{ color: COLORS.subtext, fontSize: '0.8rem', fontWeight: 800 }}>Value</div>
                    <div style={{ fontFamily: '"JetBrains Mono", monospace', fontSize: '1.5rem', fontWeight: 900, color: COLORS.text }}>{p1Value}</div>
                  </div>
                  <div style={{ display: 'flex', flexDirection: 'column', alignItems: 'center', gap: '8px' }}>
                    <div style={{ color: COLORS.subtext, fontSize: '0.8rem', fontWeight: 800 }}>Type</div>
                    <div style={{ fontFamily: '"JetBrains Mono", monospace', fontSize: '1.5rem', fontWeight: 900, color: COLORS.text }}>{p1Type}</div>
                  </div>
                </div>
                <div style={{ display: 'flex', alignItems: 'center', gap: '8px', color: COLORS.amber, fontSize: '0.9rem', fontWeight: 800, marginTop: '8px' }}>
                  <CheckCircle2 size={16} /> Prediction locked.
                </div>
              </div>
            )}
          </div>
        </div>

        <div style={{ flex: 1, display: 'flex', flexDirection: 'column', gap: '24px' }}>
          {/* Terminal Panel */}
          <div style={{ opacity: p1Locked ? 1 : 0.3, transition: 'opacity 0.3s' }}>
            <Terminal title="conversion_lab.py" ran={p1Ran}>
              <div>value = <span style={{ color: COLORS.amber }}>int</span>(<span style={{ color: COLORS.purple }}>"42"</span>)</div>
              <div style={{ marginTop: '16px' }}><span style={{ color: COLORS.blue }}>print</span>(value)</div>
              <div><span style={{ color: COLORS.blue }}>print</span>(type(value))</div>

              {p1Ran && (
                <motion.div initial={{ opacity: 0 }} animate={{ opacity: 1 }} style={{ marginTop: '24px', paddingTop: '16px', borderTop: `1px dashed ${COLORS.border}`, color: COLORS.subtext }}>
                  <div>$ python conversion_lab.py</div>
                  <motion.div initial={{ opacity: 0 }} animate={{ opacity: 1 }} transition={{ delay: 0.5 }}>
                    <div style={{ marginTop: '8px', color: COLORS.text }}>42</div>
                    <div>&lt;class 'int'&gt;</div>
                  </motion.div>
                </motion.div>
              )}
            </Terminal>
          </div>

          {/* Prediction vs Actual */}
          {p1Ran && (
            <motion.div initial={{ opacity: 0, y: 20 }} animate={{ opacity: 1, y: 0 }} style={{ background: COLORS.panel, borderRadius: '16px', border: `1px solid ${COLORS.border}`, padding: '30px', display: 'flex', flexDirection: 'column', gap: '24px' }}>
              <div style={{ display: 'flex', justifyContent: 'space-between' }}>
                <div style={{ display: 'flex', flexDirection: 'column', gap: '16px', flex: 1, alignItems: 'center', borderRight: `1px solid ${COLORS.border}` }}>
                  <div style={{ color: COLORS.subtext, fontWeight: 800, letterSpacing: '1px' }}>YOUR PREDICTION</div>
                  <div style={{ fontFamily: '"JetBrains Mono", monospace', fontSize: '1.1rem', fontWeight: 900 }}>{p1Value}</div>
                  <div style={{ fontFamily: '"JetBrains Mono", monospace', fontSize: '1.1rem', fontWeight: 900 }}>{p1Type}</div>
                </div>
                <div style={{ display: 'flex', flexDirection: 'column', gap: '16px', flex: 1, alignItems: 'center' }}>
                  <div style={{ color: COLORS.subtext, fontWeight: 800, letterSpacing: '1px' }}>PYTHON</div>
                  <div style={{ fontFamily: '"JetBrains Mono", monospace', fontSize: '1.1rem', fontWeight: 900, color: COLORS.green }}>42</div>
                  <div style={{ fontFamily: '"JetBrains Mono", monospace', fontSize: '1.1rem', fontWeight: 900, color: COLORS.green }}>int</div>
                </div>
              </div>

              {p1Value === '42' && p1Type === 'int' ? (
                <div style={{ background: 'rgba(16,185,129,0.1)', border: `1px solid ${COLORS.green}`, padding: '16px', borderRadius: '8px', display: 'flex', alignItems: 'center', justifyContent: 'center', gap: '8px', color: COLORS.green, fontWeight: 900, letterSpacing: '1px' }}>
                  <CheckCircle2 size={20} /> MATCH
                </div>
              ) : (
                <div style={{ background: 'rgba(245,158,11,0.1)', border: `1px solid ${COLORS.amber}`, padding: '16px', borderRadius: '8px', display: 'flex', flexDirection: 'column', alignItems: 'center', gap: '8px', color: COLORS.amber, fontWeight: 800 }}>
                  <div style={{ display: 'flex', alignItems: 'center', gap: '8px', fontWeight: 900, letterSpacing: '1px' }}>
                    <XCircle size={20} /> YOUR PREDICTION ≠ PYTHON
                  </div>
                  <div style={{ fontSize: '0.9rem' }}>Good. A wrong prediction gives us something to investigate.</div>
                </div>
              )}
            </motion.div>
          )}

          {/* Trace */}
          {p1Ran && (
            <motion.div initial={{ opacity: 0, y: 20 }} animate={{ opacity: 1, y: 0 }} transition={{ delay: 1 }} style={{ background: COLORS.bg, borderRadius: '16px', border: `1px solid ${COLORS.border}`, padding: '30px', display: 'flex', flexDirection: 'column', alignItems: 'center', gap: '16px' }}>
              <div style={{ color: COLORS.subtext, fontWeight: 800, letterSpacing: '1px' }}>TRACE</div>
              <div style={{ display: 'flex', alignItems: 'center', gap: '12px' }}>
                <div style={{ fontFamily: '"JetBrains Mono", monospace', fontSize: '1.5rem', fontWeight: 900, color: COLORS.purple }}>"42"</div>
                <ArrowRight size={20} color={COLORS.subtext} />
                <div style={{ fontFamily: '"JetBrains Mono", monospace', fontSize: '1.1rem', fontWeight: 800, color: COLORS.amber }}>int("42")</div>
                <ArrowRight size={20} color={COLORS.subtext} />
                <MemoryBlock name="value" value="42" typeLabel="int" color={COLORS.green} glow={true} />
              </div>
            </motion.div>
          )}

        </div>
      </div>

      {/* 8. SECOND CHALLENGE (float) */}
      <SectionTitle badge="CHALLENGE 2">Float Conversion</SectionTitle>
      <div style={{ display: 'flex', gap: '40px', marginBottom: '80px', flexWrap: 'wrap' }}>
        <div style={{ flex: 1, display: 'flex', flexDirection: 'column', gap: '24px' }}>
          <div style={{ background: COLORS.bg, borderRadius: '16px', border: `2px dashed ${COLORS.border}`, padding: '30px', display: 'flex', flexDirection: 'column', alignItems: 'center', gap: '16px' }}>
            <div style={{ color: COLORS.subtext, fontWeight: 800, letterSpacing: '1px' }}>FUNCTION</div>
            <div style={{ fontFamily: '"JetBrains Mono", monospace', fontSize: '2rem', fontWeight: 900, color: COLORS.amber }}>float(<span style={{ color: COLORS.purple }}>"42"</span>)</div>
          </div>

          <div style={{ background: COLORS.panel, borderRadius: '16px', border: `1px solid ${COLORS.amber}`, padding: '30px' }}>
            {!p2Locked ? (
              <div style={{ display: 'flex', flexDirection: 'column', gap: '24px' }}>
                <PredictionControl
                  label="PREDICT VALUE:"
                  options={['42', '42.0', '"42.0"']}
                  selected={p2Value}
                  onSelect={setP2Value}
                  color={COLORS.amber}
                />
                <PredictionControl
                  label="PREDICT TYPE:"
                  options={['int', 'float', 'str']}
                  selected={p2Type}
                  onSelect={setP2Type}
                  color={COLORS.amber}
                />
                <button
                  onClick={() => { setP2Locked(true); setP2Ran(true); }}
                  disabled={!p2Value || !p2Type}
                  style={{ width: '100%', padding: '16px', background: COLORS.blue, color: '#fff', border: 'none', borderRadius: '8px', fontSize: '1.1rem', fontWeight: 900, cursor: (!p2Value || !p2Type) ? 'not-allowed' : 'pointer', opacity: (!p2Value || !p2Type) ? 0.5 : 1, marginTop: '16px', display: 'flex', alignItems: 'center', justifyContent: 'center', gap: '8px', boxShadow: '0 4px 15px rgba(59,130,246,0.3)' }}
                >
                  <Play size={18} /> RUN PREDICTION
                </button>
              </div>
            ) : (
              <div style={{ display: 'flex', alignItems: 'center', justifyContent: 'center', gap: '8px', color: COLORS.amber, fontSize: '1.1rem', fontWeight: 800 }}>
                <CheckCircle2 size={24} /> Prediction locked.
              </div>
            )}
          </div>
        </div>

        <div style={{ flex: 1, display: 'flex', flexDirection: 'column', gap: '24px' }}>
          <div style={{ opacity: p2Locked ? 1 : 0.3, transition: 'opacity 0.3s' }}>
            <Terminal title="conversion_lab.py" ran={p2Ran}>
              <div>value = <span style={{ color: COLORS.amber }}>float</span>(<span style={{ color: COLORS.purple }}>"42"</span>)</div>
              <div style={{ marginTop: '16px' }}><span style={{ color: COLORS.blue }}>print</span>(value)</div>
              <div><span style={{ color: COLORS.blue }}>print</span>(type(value))</div>

              {p2Ran && (
                <motion.div initial={{ opacity: 0 }} animate={{ opacity: 1 }} style={{ marginTop: '24px', paddingTop: '16px', borderTop: `1px dashed ${COLORS.border}`, color: COLORS.subtext }}>
                  <div>$ python conversion_lab.py</div>
                  <motion.div initial={{ opacity: 0 }} animate={{ opacity: 1 }} transition={{ delay: 0.5 }}>
                    <div style={{ marginTop: '8px', color: COLORS.text }}>42.0</div>
                    <div>&lt;class 'float'&gt;</div>
                  </motion.div>
                </motion.div>
              )}
            </Terminal>
          </div>

          {p2Ran && (
            <motion.div initial={{ opacity: 0, y: 20 }} animate={{ opacity: 1, y: 0 }} transition={{ delay: 1 }} style={{ background: COLORS.bg, borderRadius: '16px', border: `1px solid ${COLORS.border}`, padding: '30px', display: 'flex', flexDirection: 'column', alignItems: 'center', gap: '16px' }}>
              <div style={{ color: COLORS.subtext, fontWeight: 800, letterSpacing: '1px' }}>TRACE</div>
              <div style={{ display: 'flex', alignItems: 'center', gap: '12px' }}>
                <div style={{ fontFamily: '"JetBrains Mono", monospace', fontSize: '1.5rem', fontWeight: 900, color: COLORS.purple }}>"42"</div>
                <ArrowRight size={20} color={COLORS.subtext} />
                <div style={{ fontFamily: '"JetBrains Mono", monospace', fontSize: '1.1rem', fontWeight: 800, color: COLORS.amber }}>float("42")</div>
                <ArrowRight size={20} color={COLORS.subtext} />
                <MemoryBlock name="value" value="42.0" typeLabel="float" color={COLORS.cyan} glow={true} />
              </div>
              <p style={{ marginTop: '16px', fontSize: '0.9rem', color: COLORS.subtext, textAlign: 'center' }}>The value now represents a floating-point number.</p>
            </motion.div>
          )}
        </div>
      </div>

      {/* 9. THIRD CHALLENGE (str) */}
      <SectionTitle badge="CHALLENGE 3">Number to String</SectionTitle>
      <div style={{ display: 'flex', gap: '40px', marginBottom: '80px', flexWrap: 'wrap' }}>
        <div style={{ flex: 1, display: 'flex', flexDirection: 'column', gap: '24px' }}>
          <div style={{ background: COLORS.bg, borderRadius: '16px', border: `2px dashed ${COLORS.border}`, padding: '30px', display: 'flex', flexDirection: 'column', alignItems: 'center', gap: '16px' }}>
            <div style={{ color: COLORS.subtext, fontWeight: 800, letterSpacing: '1px' }}>FUNCTION</div>
            <div style={{ fontFamily: '"JetBrains Mono", monospace', fontSize: '2rem', fontWeight: 900, color: COLORS.amber }}>str(<span style={{ color: COLORS.green }}>42</span>)</div>
          </div>

          <div style={{ background: COLORS.panel, borderRadius: '16px', border: `1px solid ${COLORS.amber}`, padding: '30px' }}>
            {!p3Locked ? (
              <div style={{ display: 'flex', flexDirection: 'column', gap: '24px' }}>
                <PredictionControl
                  label="PREDICT VALUE:"
                  options={['42', '"42"', '42.0']}
                  selected={p3Value}
                  onSelect={setP3Value}
                  color={COLORS.amber}
                />
                <PredictionControl
                  label="PREDICT TYPE:"
                  options={['int', 'float', 'str']}
                  selected={p3Type}
                  onSelect={setP3Type}
                  color={COLORS.amber}
                />
                <button
                  onClick={() => { setP3Locked(true); setP3Ran(true); }}
                  disabled={!p3Value || !p3Type}
                  style={{ width: '100%', padding: '16px', background: COLORS.blue, color: '#fff', border: 'none', borderRadius: '8px', fontSize: '1.1rem', fontWeight: 900, cursor: (!p3Value || !p3Type) ? 'not-allowed' : 'pointer', opacity: (!p3Value || !p3Type) ? 0.5 : 1, marginTop: '16px', display: 'flex', alignItems: 'center', justifyContent: 'center', gap: '8px', boxShadow: '0 4px 15px rgba(59,130,246,0.3)' }}
                >
                  <Play size={18} /> RUN PREDICTION
                </button>
              </div>
            ) : (
              <div style={{ display: 'flex', alignItems: 'center', justifyContent: 'center', gap: '8px', color: COLORS.amber, fontSize: '1.1rem', fontWeight: 800 }}>
                <CheckCircle2 size={24} /> Prediction locked.
              </div>
            )}
          </div>
        </div>

        <div style={{ flex: 1, display: 'flex', flexDirection: 'column', gap: '24px' }}>
          <div style={{ opacity: p3Locked ? 1 : 0.3, transition: 'opacity 0.3s' }}>
            <Terminal title="conversion_lab.py" ran={p3Ran}>
              <div>value = <span style={{ color: COLORS.amber }}>str</span>(<span style={{ color: COLORS.green }}>42</span>)</div>
              <div style={{ marginTop: '16px' }}><span style={{ color: COLORS.blue }}>print</span>(value)</div>
              <div><span style={{ color: COLORS.blue }}>print</span>(type(value))</div>

              {p3Ran && (
                <motion.div initial={{ opacity: 0 }} animate={{ opacity: 1 }} style={{ marginTop: '24px', paddingTop: '16px', borderTop: `1px dashed ${COLORS.border}`, color: COLORS.subtext }}>
                  <div>$ python conversion_lab.py</div>
                  <motion.div initial={{ opacity: 0 }} animate={{ opacity: 1 }} transition={{ delay: 0.5 }}>
                    <div style={{ marginTop: '8px', color: COLORS.text }}>42</div>
                    <div>&lt;class 'str'&gt;</div>
                  </motion.div>
                </motion.div>
              )}
            </Terminal>
          </div>

          {p3Ran && (
            <motion.div initial={{ opacity: 0, y: 20 }} animate={{ opacity: 1, y: 0 }} transition={{ delay: 1 }} style={{ background: COLORS.bg, borderRadius: '16px', border: `1px solid ${COLORS.border}`, padding: '30px', display: 'flex', flexDirection: 'column', alignItems: 'center', gap: '16px' }}>
              <div style={{ color: COLORS.subtext, fontWeight: 800, letterSpacing: '1px' }}>TRACE</div>
              <div style={{ display: 'flex', alignItems: 'center', gap: '12px' }}>
                <div style={{ fontFamily: '"JetBrains Mono", monospace', fontSize: '1.5rem', fontWeight: 900, color: COLORS.green }}>42</div>
                <ArrowRight size={20} color={COLORS.subtext} />
                <div style={{ fontFamily: '"JetBrains Mono", monospace', fontSize: '1.1rem', fontWeight: 800, color: COLORS.amber }}>str(42)</div>
                <ArrowRight size={20} color={COLORS.subtext} />
                <MemoryBlock name="value" value='"42"' typeLabel="str" color={COLORS.purple} glow={true} />
              </div>
              <p style={{ marginTop: '16px', fontSize: '0.9rem', color: COLORS.subtext, textAlign: 'center' }}>Conversion is not only text → number. It works in the other direction too.</p>
            </motion.div>
          )}
        </div>
      </div>

      {/* 10. SHOW VALUE VS TYPE SEPARATELY */}
      <div style={{ background: COLORS.panel, borderRadius: '24px', border: `1px solid ${COLORS.border}`, padding: '60px', marginBottom: '80px', display: 'flex', flexDirection: 'column', alignItems: 'center' }}>
        <h3 style={{ fontSize: '1.5rem', fontWeight: 900, marginBottom: '24px' }}>Similar Look, Different Data</h3>

        <div style={{ display: 'flex', gap: '60px', flexWrap: 'wrap', justifyContent: 'center' }}>

          <div style={{ display: 'flex', flexDirection: 'column', alignItems: 'center', gap: '16px' }}>
            <div style={{ color: COLORS.subtext, fontWeight: 800, letterSpacing: '1px' }}>VALUE</div>
            <div style={{ fontFamily: '"JetBrains Mono", monospace', fontSize: '3rem', fontWeight: 900, color: COLORS.green }}>42</div>
            <div style={{ color: COLORS.subtext, fontWeight: 800, letterSpacing: '1px', marginTop: '16px' }}>TYPE</div>
            <div style={{ padding: '8px 24px', background: COLORS.green, color: '#000', borderRadius: '4px', fontFamily: '"JetBrains Mono", monospace', fontWeight: 900, fontSize: '1.1rem' }}>int</div>
          </div>

          <div style={{ display: 'flex', flexDirection: 'column', alignItems: 'center', gap: '16px' }}>
            <div style={{ color: COLORS.subtext, fontWeight: 800, letterSpacing: '1px' }}>VALUE</div>
            <div style={{ fontFamily: '"JetBrains Mono", monospace', fontSize: '3rem', fontWeight: 900, color: COLORS.cyan }}>42.0</div>
            <div style={{ color: COLORS.subtext, fontWeight: 800, letterSpacing: '1px', marginTop: '16px' }}>TYPE</div>
            <div style={{ padding: '8px 24px', background: COLORS.cyan, color: '#000', borderRadius: '4px', fontFamily: '"JetBrains Mono", monospace', fontWeight: 900, fontSize: '1.1rem' }}>float</div>
          </div>

          <div style={{ display: 'flex', flexDirection: 'column', alignItems: 'center', gap: '16px' }}>
            <div style={{ color: COLORS.subtext, fontWeight: 800, letterSpacing: '1px' }}>VALUE</div>
            <div style={{ fontFamily: '"JetBrains Mono", monospace', fontSize: '3rem', fontWeight: 900, color: COLORS.purple }}>"42"</div>
            <div style={{ color: COLORS.subtext, fontWeight: 800, letterSpacing: '1px', marginTop: '16px' }}>TYPE</div>
            <div style={{ padding: '8px 24px', background: COLORS.purple, color: '#000', borderRadius: '4px', fontFamily: '"JetBrains Mono", monospace', fontWeight: 900, fontSize: '1.1rem' }}>str</div>
          </div>

        </div>

        <p style={{ marginTop: '40px', fontSize: '1.1rem', color: COLORS.text, textAlign: 'center', fontStyle: 'italic', maxWidth: '600px' }}>
          "Two values can look similar but have different types. Conversion changes the type and interpretation, not just the appearance."
        </p>
      </div>

      {/* 11 & 12. CONVERSION PREDICTION MACHINE */}
      <SectionTitle badge="INTERACTIVE">Conversion Prediction Machine</SectionTitle>
      <div style={{ background: COLORS.panel, borderRadius: '24px', border: `1px solid ${COLORS.border}`, padding: '40px', marginBottom: '80px', display: 'flex', flexDirection: 'column', alignItems: 'center', gap: '40px' }}>

        <div style={{ display: 'flex', gap: '40px', flexWrap: 'wrap', width: '100%', justifyContent: 'center' }}>

          <div style={{ display: 'flex', flexDirection: 'column', alignItems: 'center', gap: '16px' }}>
            <div style={{ color: COLORS.subtext, fontWeight: 800, letterSpacing: '1px' }}>SOURCE VALUE</div>
            <input
              value={machSource}
              onChange={(e) => { setMachSource(e.target.value); setMachLocked(false); setMachRan(false); setMachPValue(''); setMachPType(''); }}
              style={{ background: COLORS.bg, border: `2px solid ${COLORS.purple}`, color: COLORS.purple, padding: '12px 24px', borderRadius: '8px', fontSize: '2rem', fontFamily: '"JetBrains Mono", monospace', width: '200px', textAlign: 'center', fontWeight: 900 }}
            />
            <div style={{ color: COLORS.subtext, fontWeight: 800, letterSpacing: '1px' }}>SOURCE TYPE</div>
            <div style={{ padding: '4px 16px', background: 'rgba(168,85,247,0.2)', color: COLORS.purple, borderRadius: '4px', fontFamily: '"JetBrains Mono", monospace', fontWeight: 900 }}>str</div>
          </div>

          <ArrowRight size={32} color={COLORS.subtext} style={{ marginTop: '40px' }} />

          <div style={{ display: 'flex', flexDirection: 'column', alignItems: 'center', gap: '16px' }}>
            <div style={{ color: COLORS.subtext, fontWeight: 800, letterSpacing: '1px' }}>TARGET TYPE</div>
            <div style={{ display: 'flex', gap: '8px' }}>
              <button onClick={() => { setMachTarget('int'); setMachLocked(false); setMachRan(false); setMachPValue(''); setMachPType(''); }} style={{ padding: '12px 24px', background: machTarget === 'int' ? COLORS.green : COLORS.bg, color: machTarget === 'int' ? '#000' : COLORS.text, border: `2px solid ${machTarget === 'int' ? COLORS.green : COLORS.border}`, borderRadius: '8px', fontFamily: '"JetBrains Mono", monospace', fontSize: '1.1rem', fontWeight: 900, cursor: 'pointer' }}>int()</button>
              <button onClick={() => { setMachTarget('float'); setMachLocked(false); setMachRan(false); setMachPValue(''); setMachPType(''); }} style={{ padding: '12px 24px', background: machTarget === 'float' ? COLORS.cyan : COLORS.bg, color: machTarget === 'float' ? '#000' : COLORS.text, border: `2px solid ${machTarget === 'float' ? COLORS.cyan : COLORS.border}`, borderRadius: '8px', fontFamily: '"JetBrains Mono", monospace', fontSize: '1.1rem', fontWeight: 900, cursor: 'pointer' }}>float()</button>
            </div>
          </div>

        </div>

        <div style={{ background: COLORS.bg, padding: '30px', borderRadius: '16px', border: `1px solid ${COLORS.border}`, width: '100%', maxWidth: '600px' }}>
          <div style={{ color: COLORS.amber, fontWeight: 900, letterSpacing: '1px', marginBottom: '24px', textAlign: 'center' }}>PREDICT</div>

          <div style={{ display: 'flex', gap: '24px' }}>
            <div style={{ flex: 1, display: 'flex', flexDirection: 'column', gap: '8px' }}>
              <div style={{ color: COLORS.subtext, fontSize: '0.8rem', fontWeight: 800 }}>VALUE:</div>
              <input
                value={machPValue}
                onChange={(e) => setMachPValue(e.target.value)}
                disabled={machLocked}
                style={{ background: COLORS.panel, border: `1px solid ${COLORS.border}`, color: COLORS.text, padding: '12px', borderRadius: '8px', fontFamily: '"JetBrains Mono", monospace', fontSize: '1.1rem', opacity: machLocked ? 0.5 : 1 }}
                placeholder="e.g. 42"
              />
            </div>
            <div style={{ flex: 1, display: 'flex', flexDirection: 'column', gap: '8px' }}>
              <div style={{ color: COLORS.subtext, fontSize: '0.8rem', fontWeight: 800 }}>TYPE:</div>
              <input
                value={machPType}
                onChange={(e) => setMachPType(e.target.value)}
                disabled={machLocked}
                style={{ background: COLORS.panel, border: `1px solid ${COLORS.border}`, color: COLORS.text, padding: '12px', borderRadius: '8px', fontFamily: '"JetBrains Mono", monospace', fontSize: '1.1rem', opacity: machLocked ? 0.5 : 1 }}
                placeholder="e.g. int"
              />
            </div>
          </div>

            <button
              onClick={() => { setMachLocked(true); setMachRan(true); }}
              disabled={!machPValue || !machPType || machRan}
              style={{ width: '100%', padding: '16px', background: (!machPValue || !machPType || machRan) ? COLORS.bg : COLORS.green, color: (!machPValue || !machPType || machRan) ? COLORS.subtext : '#000', border: (!machPValue || !machPType || machRan) ? `1px solid ${COLORS.border}` : 'none', borderRadius: '8px', fontSize: '1.1rem', fontWeight: 900, cursor: (!machPValue || !machPType || machRan) ? 'not-allowed' : 'pointer', marginTop: '24px', display: 'flex', alignItems: 'center', justifyContent: 'center', gap: '8px' }}
            >
              <Play size={20} /> RUN CONVERSION
            </button>
        </div>

        {machRan && (
          <motion.div initial={{ opacity: 0, y: 20 }} animate={{ opacity: 1, y: 0 }} style={{ display: 'flex', flexDirection: 'column', alignItems: 'center', gap: '16px', background: COLORS.bg, padding: '30px', borderRadius: '16px', border: `1px solid ${COLORS.border}`, width: '100%', maxWidth: '600px' }}>
            {(() => {
              let resultStr = '';
              let actualType = '';
              let isError = false;
              let rawInput = machSource.replace(/"/g, ''); // simplified stripping for demo
              try {
                if (machTarget === 'int') {
                  if (rawInput.includes('.')) throw new Error("Decimal");
                  const val = parseInt(rawInput, 10);
                  if (isNaN(val)) throw new Error("NaN");
                  resultStr = val.toString();
                  actualType = 'int';
                } else {
                  const val = parseFloat(rawInput);
                  if (isNaN(val)) throw new Error("NaN");
                  resultStr = val.toString();
                  if (!resultStr.includes('.')) resultStr += '.0';
                  actualType = 'float';
                }
              } catch (e) {
                isError = true;
                resultStr = 'ValueError';
                actualType = 'error';
              }

              return isError ? (
                <>
                  <div style={{ fontFamily: '"JetBrains Mono", monospace', fontSize: '2rem', fontWeight: 900, color: COLORS.red }}>{resultStr}</div>
                  <div style={{ color: COLORS.red, fontWeight: 800, marginTop: '8px' }}>Conversion Failed</div>
                </>
              ) : (
                <>
                  <div style={{ display: 'flex', alignItems: 'center', gap: '24px' }}>
                    <div style={{ fontFamily: '"JetBrains Mono", monospace', fontSize: '1.5rem', fontWeight: 900, color: COLORS.purple }}>{machSource}</div>
                    <ArrowRight size={24} color={COLORS.subtext} />
                    <div style={{ fontFamily: '"JetBrains Mono", monospace', fontSize: '1.5rem', fontWeight: 900, color: COLORS.amber }}>{machTarget}(...)</div>
                    <ArrowRight size={24} color={COLORS.subtext} />
                    <div style={{ fontFamily: '"JetBrains Mono", monospace', fontSize: '2.5rem', fontWeight: 900, color: machTarget === 'int' ? COLORS.green : COLORS.cyan }}>{resultStr}</div>
                  </div>

                  <div style={{ display: 'flex', gap: '32px', marginTop: '24px' }}>
                    <div style={{ display: 'flex', alignItems: 'center', gap: '8px', color: machPValue === resultStr ? COLORS.green : COLORS.red, fontWeight: 900 }}>
                      {machPValue === resultStr ? <CheckCircle2 size={20} /> : <XCircle size={20} />} VALUE: {resultStr}
                    </div>
                    <div style={{ display: 'flex', alignItems: 'center', gap: '8px', color: machPType === actualType ? COLORS.green : COLORS.red, fontWeight: 900 }}>
                      {machPType === actualType ? <CheckCircle2 size={20} /> : <XCircle size={20} />} TYPE: {actualType}
                    </div>
                  </div>
                </>
              );
            })()}
          </motion.div>
        )}

        {!machRan && (
          <div style={{ color: COLORS.subtext, fontStyle: 'italic', fontSize: '0.9rem' }}>Tip: Try changing the source value to "7" or "100" and predicting again.</div>
        )}
      </div>

      {/* 13 & 14. IMPORTANT FAILURE CASE */}
      <SectionTitle badge="ERRORS">When Prediction is Failure</SectionTitle>
      <div style={{ display: 'flex', gap: '40px', marginBottom: '80px', flexWrap: 'wrap' }}>

        <div style={{ flex: 1, display: 'flex', flexDirection: 'column', gap: '24px' }}>
          <div style={{ background: COLORS.bg, borderRadius: '16px', border: `2px dashed ${COLORS.border}`, padding: '30px', display: 'flex', flexDirection: 'column', alignItems: 'center', gap: '16px' }}>
            <div style={{ color: COLORS.subtext, fontWeight: 800, letterSpacing: '1px' }}>FUNCTION</div>
            <div style={{ fontFamily: '"JetBrains Mono", monospace', fontSize: '2rem', fontWeight: 900, color: COLORS.amber }}>int(<span style={{ color: COLORS.purple }}>"42.5"</span>)</div>
          </div>

          <div style={{ background: COLORS.panel, borderRadius: '16px', border: `1px solid ${COLORS.border}`, padding: '30px' }}>
            <div style={{ fontSize: '1.1rem', fontWeight: 800, marginBottom: '24px', textAlign: 'center' }}>"Will this conversion succeed?"</div>

            {!failRan ? (
              <div style={{ display: 'flex', flexDirection: 'column', gap: '24px' }}>
                <div style={{ display: 'flex', gap: '16px' }}>
                  <button onClick={() => setFailAns('yes')} style={{ flex: 1, padding: '16px', background: failAns === 'yes' ? 'rgba(255,255,255,0.1)' : COLORS.bg, border: `2px solid ${failAns === 'yes' ? COLORS.text : COLORS.border}`, borderRadius: '8px', fontWeight: 900, color: COLORS.text, cursor: 'pointer', display: 'flex', alignItems: 'center', justifyContent: 'center', gap: '8px' }}>
                    <CheckCircle2 size={20} /> Yes
                  </button>
                  <button onClick={() => setFailAns('no')} style={{ flex: 1, padding: '16px', background: failAns === 'no' ? 'rgba(255,255,255,0.1)' : COLORS.bg, border: `2px solid ${failAns === 'no' ? COLORS.text : COLORS.border}`, borderRadius: '8px', fontWeight: 900, color: COLORS.text, cursor: 'pointer', display: 'flex', alignItems: 'center', justifyContent: 'center', gap: '8px' }}>
                    <XCircle size={20} /> No
                  </button>
                </div>

                {failAns === 'no' && (
                  <div style={{ marginTop: '16px' }}>
                    <div style={{ color: COLORS.subtext, fontSize: '0.9rem', fontWeight: 800, marginBottom: '8px' }}>If it fails, why? (Think about it)</div>
                    <button onClick={() => setFailRan(true)} style={{ width: '100%', padding: '16px', background: COLORS.text, color: '#000', border: 'none', borderRadius: '8px', fontSize: '1.1rem', fontWeight: 900, cursor: 'pointer', display: 'flex', alignItems: 'center', justifyContent: 'center', gap: '8px' }}>
                      ▶ RUN
                    </button>
                  </div>
                )}
                {failAns === 'yes' && (
                  <button onClick={() => setFailRan(true)} style={{ width: '100%', padding: '16px', background: COLORS.text, color: '#000', border: 'none', borderRadius: '8px', fontSize: '1.1rem', fontWeight: 900, cursor: 'pointer', display: 'flex', alignItems: 'center', justifyContent: 'center', gap: '8px', marginTop: '16px' }}>
                    ▶ RUN
                  </button>
                )}
              </div>
            ) : (
              <div style={{ display: 'flex', alignItems: 'center', justifyContent: 'center', gap: '8px', color: COLORS.subtext, fontSize: '1.1rem', fontWeight: 800 }}>
                Prediction evaluated.
              </div>
            )}
          </div>
        </div>

        <div style={{ flex: 1, display: 'flex', flexDirection: 'column', gap: '24px' }}>
          <div style={{ opacity: failRan ? 1 : 0.3, transition: 'opacity 0.3s' }}>
            <Terminal title="conversion_lab.py" onRun={() => { }} ran={failRan} runLabel="▶ RUN PYTHON">
              <div>value = <span style={{ color: COLORS.amber }}>int</span>(<span style={{ color: COLORS.purple }}>"42.5"</span>)</div>

              {failRan && (
                <motion.div initial={{ opacity: 0 }} animate={{ opacity: 1 }} style={{ marginTop: '24px', paddingTop: '16px', borderTop: `1px dashed ${COLORS.border}`, color: COLORS.subtext }}>
                  <div>$ python conversion_lab.py</div>
                  <motion.div initial={{ opacity: 0 }} animate={{ opacity: 1 }} transition={{ delay: 0.5 }}>
                    <div style={{ marginTop: '8px', color: COLORS.red, fontWeight: 900 }}>ValueError: invalid literal for int() with base 10: '42.5'</div>
                  </motion.div>
                </motion.div>
              )}
            </Terminal>
          </div>

          {failRan && (
            <motion.div initial={{ opacity: 0, y: 20 }} animate={{ opacity: 1, y: 0 }} transition={{ delay: 1 }} style={{ background: 'rgba(244,63,94,0.05)', borderRadius: '16px', border: `1px solid ${COLORS.red}`, padding: '30px' }}>
              <div style={{ color: COLORS.red, fontWeight: 900, letterSpacing: '1px', marginBottom: '24px', textAlign: 'center' }}>FAILURE TRACE</div>

              <div style={{ display: 'flex', flexDirection: 'column', gap: '16px' }}>
                <div style={{ display: 'flex', justifyContent: 'space-between', borderBottom: `1px solid ${COLORS.border}`, paddingBottom: '8px' }}>
                  <span style={{ color: COLORS.subtext, fontWeight: 800 }}>SOURCE:</span>
                  <span style={{ fontFamily: '"JetBrains Mono", monospace', color: COLORS.purple, fontWeight: 800 }}>"42.5"</span>
                </div>
                <div style={{ display: 'flex', justifyContent: 'space-between', borderBottom: `1px solid ${COLORS.border}`, paddingBottom: '8px' }}>
                  <span style={{ color: COLORS.subtext, fontWeight: 800 }}>REQUEST:</span>
                  <span style={{ fontWeight: 800 }}>int(...)</span>
                </div>
                <div style={{ background: 'rgba(244,63,94,0.1)', padding: '16px', borderRadius: '8px', marginTop: '8px' }}>
                  <div style={{ fontStyle: 'italic', marginBottom: '8px', color: COLORS.text }}>"Can this text be interpreted as a whole integer?"</div>
                  <div style={{ fontWeight: 900, color: COLORS.red, letterSpacing: '1px' }}>No.</div>
                </div>
              </div>

              <div style={{ marginTop: '32px', background: 'rgba(6,182,212,0.1)', padding: '20px', borderRadius: '12px', border: `1px solid ${COLORS.cyan}` }}>
                <div style={{ color: COLORS.cyan, fontWeight: 900, letterSpacing: '1px', marginBottom: '12px' }}>THE FIX</div>
                <div style={{ display: 'flex', alignItems: 'center', gap: '16px' }}>
                  <div style={{ fontFamily: '"JetBrains Mono", monospace', fontSize: '1.1rem', fontWeight: 900, color: COLORS.amber }}>float("42.5")</div>
                  <ArrowRight size={20} color={COLORS.cyan} />
                  <MemoryBlock name="value" value="42.5" typeLabel="float" color={COLORS.cyan} />
                </div>
              </div>
            </motion.div>
          )}
        </div>

      </div>

      {/* 15. TYPE INSPECTOR */}
      <SectionTitle badge="INSPECTOR">Verify with Python</SectionTitle>
      <div style={{ display: 'flex', gap: '40px', marginBottom: '80px', flexWrap: 'wrap' }}>
        <div style={{ flex: 1, display: 'flex', flexDirection: 'column', gap: '16px' }}>
          <button onClick={() => { setInsTarget('int'); setInsMode(null); }} style={{ padding: '24px', background: COLORS.panel, border: `1px solid ${insTarget === 'int' ? COLORS.green : COLORS.border}`, borderRadius: '12px', textAlign: 'left', cursor: 'pointer', display: 'flex', justifyContent: 'space-between', alignItems: 'center' }}>
            <span style={{ fontFamily: '"JetBrains Mono", monospace', fontSize: '1.1rem', fontWeight: 800, color: COLORS.text }}>value = <span style={{ color: COLORS.amber }}>int</span>("42")</span>
            {insTarget === 'int' && <Check size={24} color={COLORS.green} />}
          </button>

          <button onClick={() => { setInsTarget('float'); setInsMode(null); }} style={{ padding: '24px', background: COLORS.panel, border: `1px solid ${insTarget === 'float' ? COLORS.cyan : COLORS.border}`, borderRadius: '12px', textAlign: 'left', cursor: 'pointer', display: 'flex', justifyContent: 'space-between', alignItems: 'center' }}>
            <span style={{ fontFamily: '"JetBrains Mono", monospace', fontSize: '1.1rem', fontWeight: 800, color: COLORS.text }}>value = <span style={{ color: COLORS.amber }}>float</span>("42.5")</span>
            {insTarget === 'float' && <Check size={24} color={COLORS.cyan} />}
          </button>
        </div>

        <div style={{ flex: 1, display: 'flex', flexDirection: 'column', gap: '16px' }}>
          <div style={{ display: 'flex', gap: '16px' }}>
            <button onClick={() => setInsMode('value')} disabled={!insTarget} style={{ flex: 1, padding: '16px', background: insMode === 'value' ? COLORS.text : COLORS.bg, color: insMode === 'value' ? '#000' : COLORS.text, border: `1px solid ${COLORS.border}`, borderRadius: '8px', fontWeight: 800, cursor: !insTarget ? 'not-allowed' : 'pointer', opacity: !insTarget ? 0.5 : 1 }}>INSPECT VALUE</button>
            <button onClick={() => setInsMode('type')} disabled={!insTarget} style={{ flex: 1, padding: '16px', background: insMode === 'type' ? COLORS.text : COLORS.bg, color: insMode === 'type' ? '#000' : COLORS.text, border: `1px solid ${COLORS.border}`, borderRadius: '8px', fontWeight: 800, cursor: !insTarget ? 'not-allowed' : 'pointer', opacity: !insTarget ? 0.5 : 1 }}>INSPECT TYPE</button>
          </div>

          <div style={{ flex: 1, background: '#000', borderRadius: '12px', border: `1px solid ${COLORS.border}`, padding: '40px', display: 'flex', flexDirection: 'column', justifyContent: 'center', alignItems: 'center', minHeight: '150px' }}>
            {insMode && insTarget ? (
              <motion.div initial={{ opacity: 0, scale: 0.9 }} animate={{ opacity: 1, scale: 1 }} style={{ textAlign: 'center' }}>
                <div style={{ color: COLORS.subtext, fontWeight: 800, letterSpacing: '1px', marginBottom: '16px' }}>PYTHON SAYS:</div>
                {insMode === 'value' ? (
                  <div style={{ fontFamily: '"JetBrains Mono", monospace', fontSize: '3rem', fontWeight: 900, color: insTarget === 'int' ? COLORS.green : COLORS.cyan }}>
                    {insTarget === 'int' ? '42' : '42.5'}
                  </div>
                ) : (
                  <div style={{ fontFamily: '"JetBrains Mono", monospace', fontSize: '2rem', fontWeight: 900, color: COLORS.subtext }}>
                    &lt;class '{insTarget}'&gt;
                  </div>
                )}
              </motion.div>
            ) : (
              <div style={{ color: COLORS.subtext, fontStyle: 'italic' }}>Select a conversion and click inspect</div>
            )}
          </div>
        </div>
      </div>

      {/* 17 & 18. QUICK PREDICTION ROUND */}
      <SectionTitle badge="QUIZ">Quick Prediction Round</SectionTitle>
      <div style={{ display: 'flex', gap: '40px', marginBottom: '80px', flexWrap: 'wrap' }}>

        <div style={{ flex: 1.5, display: 'flex', flexDirection: 'column', gap: '16px' }}>
          {qItems.map(item => (
            <div key={item.id} style={{ background: COLORS.panel, borderRadius: '12px', border: `1px solid ${COLORS.border}`, padding: '24px', display: 'flex', alignItems: 'center', gap: '24px' }}>
              <div style={{ width: '30px', height: '30px', borderRadius: '50%', background: COLORS.bg, display: 'flex', alignItems: 'center', justifyContent: 'center', fontWeight: 900, color: COLORS.subtext, border: `1px solid ${COLORS.border}` }}>{item.id}</div>
              <div style={{ fontFamily: '"JetBrains Mono", monospace', fontSize: '1.1rem', fontWeight: 900, width: '150px' }}>{item.expr}</div>

              {!qRan ? (
                <div style={{ display: 'flex', gap: '16px', flex: 1 }}>
                  <input
                    placeholder="Value?"
                    value={qAns[item.id]?.value || ''}
                    onChange={(e) => setQAns({ ...qAns, [item.id]: { ...qAns[item.id], value: e.target.value } })}
                    style={{ flex: 1, background: COLORS.bg, border: `1px solid ${COLORS.border}`, color: COLORS.text, padding: '8px 12px', borderRadius: '4px', fontFamily: '"JetBrains Mono", monospace' }}
                  />
                  <select
                    value={qAns[item.id]?.type || ''}
                    onChange={(e) => setQAns({ ...qAns, [item.id]: { ...qAns[item.id], type: e.target.value } })}
                    style={{ flex: 1, background: COLORS.bg, border: `1px solid ${COLORS.border}`, color: COLORS.text, padding: '8px 12px', borderRadius: '4px', fontFamily: '"JetBrains Mono", monospace' }}
                  >
                    <option value="" disabled>Type?</option>
                    <option value="int">int</option>
                    <option value="float">float</option>
                    <option value="str">str</option>
                  </select>
                </div>
              ) : (
                <div style={{ display: 'flex', gap: '24px', flex: 1, alignItems: 'center' }}>
                  <div style={{ display: 'flex', alignItems: 'center', gap: '8px', color: qAns[item.id]?.value === item.aV ? COLORS.green : COLORS.red }}>
                    {qAns[item.id]?.value === item.aV ? <CheckCircle2 size={16} /> : <XCircle size={16} />}
                    <span style={{ fontFamily: '"JetBrains Mono", monospace', fontWeight: 800 }}>{item.aV}</span>
                  </div>
                  <div style={{ display: 'flex', alignItems: 'center', gap: '8px', color: qAns[item.id]?.type === item.aT ? COLORS.green : COLORS.red }}>
                    {qAns[item.id]?.type === item.aT ? <CheckCircle2 size={16} /> : <XCircle size={16} />}
                    <span style={{ fontFamily: '"JetBrains Mono", monospace', fontWeight: 800 }}>{item.aT}</span>
                  </div>
                </div>
              )}
            </div>
          ))}

          {!qRan && (
            <button
              onClick={() => setQRan(true)}
              disabled={Object.keys(qAns).length < 5 || Object.values(qAns).some(a => !a.value || !a.type)}
              style={{ width: '100%', padding: '16px', background: COLORS.green, color: '#000', border: 'none', borderRadius: '8px', fontSize: '1.1rem', fontWeight: 900, cursor: (Object.keys(qAns).length < 5 || Object.values(qAns).some(a => !a.value || !a.type)) ? 'not-allowed' : 'pointer', opacity: (Object.keys(qAns).length < 5 || Object.values(qAns).some(a => !a.value || !a.type)) ? 0.5 : 1, marginTop: '8px', display: 'flex', alignItems: 'center', justifyContent: 'center', gap: '8px' }}
            >
              <Play size={20} /> RUN ALL
            </button>
          )}
        </div>

        <div style={{ flex: 1 }}>
          <div style={{ background: COLORS.panel, borderRadius: '16px', border: `1px solid ${COLORS.border}`, padding: '40px', position: 'sticky', top: '40px' }}>
            <div style={{ color: COLORS.subtext, fontWeight: 900, letterSpacing: '1px', marginBottom: '24px' }}>PREDICTION SCOREBOARD</div>

            <div style={{ display: 'flex', flexDirection: 'column', gap: '16px' }}>
              {[1, 2, 3, 4, 5].map(id => {
                const isComplete = qAns[id]?.value && qAns[id]?.type;
                const isCorrect = qRan && qAns[id]?.value === qItems.find(i => i.id === id)?.aV && qAns[id]?.type === qItems.find(i => i.id === id)?.aT;
                return (
                  <div key={id} style={{ display: 'flex', justifyContent: 'space-between', alignItems: 'center', paddingBottom: '8px', borderBottom: `1px solid ${COLORS.border}` }}>
                    <span style={{ fontWeight: 800, color: COLORS.text }}>Challenge {id}</span>
                    {qRan ? (
                      isCorrect ? <CheckCircle2 color={COLORS.green} size={20} /> : <XCircle color={COLORS.red} size={20} />
                    ) : (
                      isComplete ? <CheckCircle2 color={COLORS.subtext} size={20} /> : <div style={{ width: '16px', height: '16px', borderRadius: '50%', border: `2px solid ${COLORS.subtext}` }} />
                    )}
                  </div>
                )
              })}
            </div>

            {qRan && (
              <motion.div initial={{ opacity: 0 }} animate={{ opacity: 1 }} style={{ marginTop: '32px', textAlign: 'center' }}>
                <div style={{ color: COLORS.subtext, fontSize: '0.9rem', fontWeight: 800, marginBottom: '8px' }}>Prediction accuracy:</div>
                <div style={{ fontSize: '3rem', fontWeight: 900, color: qScore === 5 ? COLORS.green : COLORS.amber }}>{qScore} / 5</div>
              </motion.div>
            )}
          </div>
        </div>

      </div>

      {/* 19. REAL EXECUTION TRACE */}
      <SectionTitle badge="DEBUGGER">Real Execution Trace</SectionTitle>
      <div style={{ background: COLORS.panel, borderRadius: '16px', border: `1px solid ${COLORS.border}`, padding: '30px', marginBottom: '80px' }}>
        <div style={{ display: 'flex', gap: '40px', flexWrap: 'wrap' }}>

          <div style={{ flex: 1 }}>
            <div style={{ background: '#000', borderRadius: '8px', padding: '24px', fontFamily: '"JetBrains Mono", monospace', fontSize: '1.5rem', border: `1px solid ${COLORS.border}` }}>
              <div>
                value = <span style={{ background: traceStep === 3 || traceStep === 4 ? 'rgba(245,158,11,0.2)' : 'transparent', borderRadius: '4px' }}><span style={{ color: COLORS.amber }}>int</span>(</span><span style={{ background: traceStep === 1 || traceStep === 2 ? 'rgba(168,85,247,0.2)' : 'transparent', borderRadius: '4px', color: COLORS.purple }}>"42"</span><span style={{ background: traceStep === 3 || traceStep === 4 ? 'rgba(245,158,11,0.2)' : 'transparent', borderRadius: '4px' }}>)</span>
              </div>
            </div>
            <div style={{ display: 'flex', gap: '12px', marginTop: '24px' }}>
              <button onClick={() => setTraceStep(Math.max(0, traceStep - 1))} disabled={traceStep === 0} style={{ padding: '8px 16px', background: COLORS.bg, color: COLORS.text, border: `1px solid ${COLORS.border}`, borderRadius: '4px', cursor: traceStep === 0 ? 'not-allowed' : 'pointer' }}>Previous</button>
              <button onClick={() => setTraceStep(Math.min(7, traceStep + 1))} disabled={traceStep === 7} style={{ padding: '8px 16px', background: COLORS.text, color: '#000', border: 'none', borderRadius: '4px', fontWeight: 800, cursor: traceStep === 7 ? 'not-allowed' : 'pointer' }}>Next Step</button>
              <button onClick={() => setTraceStep(0)} style={{ padding: '8px 16px', background: 'transparent', color: COLORS.subtext, border: 'none', cursor: 'pointer' }}>Reset</button>
            </div>
          </div>

          <div style={{ flex: 1.5, background: COLORS.bg, borderRadius: '8px', border: `1px solid ${COLORS.border}`, padding: '30px', minHeight: '250px', display: 'flex', alignItems: 'center', justifyContent: 'center' }}>
            {traceStep === 1 && (
              <motion.div initial={{ opacity: 0 }} animate={{ opacity: 1 }} style={{ textAlign: 'center' }}>
                <div style={{ color: COLORS.subtext, fontWeight: 800, marginBottom: '16px' }}>STEP 1</div>
                <div style={{ fontSize: '1.1rem', color: COLORS.subtext, marginBottom: '8px' }}>Read Source:</div>
                <div style={{ fontFamily: '"JetBrains Mono", monospace', fontSize: '2.5rem', fontWeight: 900, color: COLORS.purple }}>"42"</div>
              </motion.div>
            )}
            {traceStep === 2 && (
              <motion.div initial={{ opacity: 0 }} animate={{ opacity: 1 }} style={{ textAlign: 'center' }}>
                <div style={{ color: COLORS.subtext, fontWeight: 800, marginBottom: '16px' }}>STEP 2</div>
                <div style={{ fontSize: '1.1rem', color: COLORS.subtext, marginBottom: '8px' }}>Identify Current Type:</div>
                <div style={{ padding: '8px 24px', background: COLORS.purple, color: '#000', borderRadius: '4px', fontFamily: '"JetBrains Mono", monospace', fontWeight: 900, fontSize: '1.5rem', display: 'inline-block' }}>str</div>
              </motion.div>
            )}
            {traceStep === 3 && (
              <motion.div initial={{ opacity: 0 }} animate={{ opacity: 1 }} style={{ textAlign: 'center' }}>
                <div style={{ color: COLORS.subtext, fontWeight: 800, marginBottom: '16px' }}>STEP 3</div>
                <div style={{ fontSize: '1.1rem', color: COLORS.subtext, marginBottom: '8px' }}>Call Conversion:</div>
                <div style={{ fontFamily: '"JetBrains Mono", monospace', fontSize: '2.5rem', fontWeight: 900, color: COLORS.amber }}>int("42")</div>
              </motion.div>
            )}
            {traceStep === 4 && (
              <motion.div initial={{ opacity: 0 }} animate={{ opacity: 1 }} style={{ textAlign: 'center' }}>
                <div style={{ color: COLORS.subtext, fontWeight: 800, marginBottom: '16px' }}>STEP 4</div>
                <div style={{ fontSize: '1.1rem', color: COLORS.green, fontWeight: 800 }}>Conversion succeeds.</div>
              </motion.div>
            )}
            {traceStep === 5 && (
              <motion.div initial={{ opacity: 0 }} animate={{ opacity: 1 }} style={{ textAlign: 'center' }}>
                <div style={{ color: COLORS.subtext, fontWeight: 800, marginBottom: '16px' }}>STEP 5</div>
                <div style={{ fontSize: '1.1rem', color: COLORS.subtext, marginBottom: '8px' }}>New Value Produced:</div>
                <div style={{ fontFamily: '"JetBrains Mono", monospace', fontSize: '3rem', fontWeight: 900, color: COLORS.green }}>42</div>
              </motion.div>
            )}
            {traceStep === 6 && (
              <motion.div initial={{ opacity: 0 }} animate={{ opacity: 1 }} style={{ textAlign: 'center' }}>
                <div style={{ color: COLORS.subtext, fontWeight: 800, marginBottom: '16px' }}>STEP 6</div>
                <div style={{ fontSize: '1.1rem', color: COLORS.subtext, marginBottom: '8px' }}>New Type:</div>
                <div style={{ padding: '8px 24px', background: COLORS.green, color: '#000', borderRadius: '4px', fontFamily: '"JetBrains Mono", monospace', fontWeight: 900, fontSize: '1.5rem', display: 'inline-block' }}>int</div>
              </motion.div>
            )}
            {traceStep === 7 && (
              <motion.div initial={{ opacity: 0 }} animate={{ opacity: 1 }} style={{ textAlign: 'center' }}>
                <div style={{ color: COLORS.subtext, fontWeight: 800, marginBottom: '16px' }}>STEP 7</div>
                <div style={{ fontSize: '1.1rem', color: COLORS.subtext, marginBottom: '16px' }}>Assign to name:</div>
                <MemoryBlock name="value" value="42" typeLabel="int" color={COLORS.green} glow={true} />
              </motion.div>
            )}
            {traceStep === 0 && (
              <div style={{ color: COLORS.subtext, fontStyle: 'italic' }}>Click Next Step to begin trace</div>
            )}
          </div>
        </div>
      </div>

      {/* 22. CONVERSION IS DELIBERATE */}
      <div style={{ background: COLORS.panel, borderRadius: '16px', border: `1px solid ${COLORS.border}`, padding: '40px', marginBottom: '80px', textAlign: 'center' }}>
        <h3 style={{ fontSize: '1.5rem', fontWeight: 900, marginBottom: '32px' }}>Conversion is Deliberate</h3>

        <p style={{ fontSize: '1.1rem', color: COLORS.subtext, fontStyle: 'italic', maxWidth: '600px', margin: '0 auto 32px auto' }}>
          Python does not automatically decide: "I think you probably want an integer."
        </p>

        <div style={{ color: COLORS.text, fontWeight: 900, letterSpacing: '1px', marginBottom: '24px' }}>INSTEAD, YOU ASK PYTHON:</div>

        <div style={{ display: 'flex', justifyContent: 'center', gap: '24px' }}>
          <div style={{ background: COLORS.bg, padding: '16px 32px', borderRadius: '8px', border: `1px solid ${COLORS.border}`, fontFamily: '"JetBrains Mono", monospace', fontSize: '1.5rem', fontWeight: 900, color: COLORS.amber }}>int("42")</div>
          <div style={{ color: COLORS.subtext, fontWeight: 900, alignSelf: 'center' }}>or</div>
          <div style={{ background: COLORS.bg, padding: '16px 32px', borderRadius: '8px', border: `1px solid ${COLORS.border}`, fontFamily: '"JetBrains Mono", monospace', fontSize: '1.5rem', fontWeight: 900, color: COLORS.amber }}>float("42.5")</div>
        </div>

        <p style={{ fontSize: '1.1rem', color: COLORS.text, marginTop: '32px' }}>
          Then Python attempts that specific conversion. You are always in control of types.
        </p>
      </div>

      {/* 24. FINAL CHALLENGE */}
      <SectionTitle badge="SYNTHESIS">Final Challenge</SectionTitle>
      <div style={{ background: COLORS.panel, borderRadius: '16px', border: `1px solid ${COLORS.border}`, padding: '40px', marginBottom: '80px' }}>
        <div style={{ display: 'flex', gap: '40px', flexWrap: 'wrap' }}>
          <div style={{ flex: 1 }}>
            <div style={{ background: COLORS.bg, padding: '24px', borderRadius: '12px', border: `1px solid ${COLORS.border}`, fontFamily: '"JetBrains Mono", monospace', fontSize: '1.1rem', marginBottom: '32px' }}>
              <div>a = <span style={{ color: COLORS.purple }}>"25"</span></div>
              <div>b = <span style={{ color: COLORS.purple }}>"2.5"</span></div>
            </div>

            <div style={{ display: 'flex', flexDirection: 'column', gap: '16px' }}>
              <div style={{ display: 'flex', alignItems: 'center', gap: '16px' }}>
                <div style={{ width: '120px', fontFamily: '"JetBrains Mono", monospace', fontWeight: 900, color: COLORS.amber }}>int(a)</div>
                <input placeholder="Value" value={f1V || ''} onChange={e => setF1V(e.target.value)} disabled={fRan} style={{ flex: 1, background: COLORS.bg, border: `1px solid ${COLORS.border}`, padding: '8px', color: COLORS.text }} />
                <input placeholder="Type" value={f1T || ''} onChange={e => setF1T(e.target.value)} disabled={fRan} style={{ flex: 1, background: COLORS.bg, border: `1px solid ${COLORS.border}`, padding: '8px', color: COLORS.text }} />
              </div>
              <div style={{ display: 'flex', alignItems: 'center', gap: '16px' }}>
                <div style={{ width: '120px', fontFamily: '"JetBrains Mono", monospace', fontWeight: 900, color: COLORS.amber }}>float(b)</div>
                <input placeholder="Value" value={f2V || ''} onChange={e => setF2V(e.target.value)} disabled={fRan} style={{ flex: 1, background: COLORS.bg, border: `1px solid ${COLORS.border}`, padding: '8px', color: COLORS.text }} />
                <input placeholder="Type" value={f2T || ''} onChange={e => setF2T(e.target.value)} disabled={fRan} style={{ flex: 1, background: COLORS.bg, border: `1px solid ${COLORS.border}`, padding: '8px', color: COLORS.text }} />
              </div>
              <div style={{ display: 'flex', alignItems: 'center', gap: '16px' }}>
                <div style={{ width: '120px', fontFamily: '"JetBrains Mono", monospace', fontWeight: 900, color: COLORS.amber }}>float(a)</div>
                <input placeholder="Value" value={f3V || ''} onChange={e => setF3V(e.target.value)} disabled={fRan} style={{ flex: 1, background: COLORS.bg, border: `1px solid ${COLORS.border}`, padding: '8px', color: COLORS.text }} />
                <input placeholder="Type" value={f3T || ''} onChange={e => setF3T(e.target.value)} disabled={fRan} style={{ flex: 1, background: COLORS.bg, border: `1px solid ${COLORS.border}`, padding: '8px', color: COLORS.text }} />
              </div>
              <div style={{ display: 'flex', alignItems: 'center', gap: '16px' }}>
                <div style={{ width: '120px', fontFamily: '"JetBrains Mono", monospace', fontWeight: 900, color: COLORS.amber }}>int(b)</div>
                <input placeholder="Value" value={f4V || ''} onChange={e => setF4V(e.target.value)} disabled={fRan} style={{ flex: 1, background: COLORS.bg, border: `1px solid ${COLORS.border}`, padding: '8px', color: COLORS.text }} />
                <input placeholder="Type" value={f4T || ''} onChange={e => setF4T(e.target.value)} disabled={fRan} style={{ flex: 1, background: COLORS.bg, border: `1px solid ${COLORS.border}`, padding: '8px', color: COLORS.text }} />
              </div>
            </div>

            {!fRan && (
              <button
                onClick={() => setFRan(true)}
                style={{ marginTop: '24px', width: '100%', padding: '16px', background: COLORS.text, color: '#000', border: 'none', borderRadius: '8px', fontSize: '1.1rem', fontWeight: 900, cursor: 'pointer' }}
              >
                RUN ALL
              </button>
            )}
          </div>

          <div style={{ flex: 1 }}>
            {fRan && (
              <motion.div initial={{ opacity: 0, x: 20 }} animate={{ opacity: 1, x: 0 }} style={{ display: 'flex', flexDirection: 'column', gap: '16px', height: '100%' }}>
                <div style={{ flex: 1, display: 'flex', alignItems: 'center', gap: '16px', padding: '8px 16px', background: 'rgba(16,185,129,0.1)', borderRadius: '8px', color: COLORS.green, fontWeight: 900 }}>
                  <CheckCircle2 /> 25 (int)
                </div>
                <div style={{ flex: 1, display: 'flex', alignItems: 'center', gap: '16px', padding: '8px 16px', background: 'rgba(6,182,212,0.1)', borderRadius: '8px', color: COLORS.cyan, fontWeight: 900 }}>
                  <CheckCircle2 /> 2.5 (float)
                </div>
                <div style={{ flex: 1, display: 'flex', alignItems: 'center', gap: '16px', padding: '8px 16px', background: 'rgba(6,182,212,0.1)', borderRadius: '8px', color: COLORS.cyan, fontWeight: 900 }}>
                  <CheckCircle2 /> 25.0 (float)
                </div>
                <div style={{ flex: 1, display: 'flex', flexDirection: 'column', justifyContent: 'center', padding: '8px 16px', background: 'rgba(244,63,94,0.1)', borderRadius: '8px', color: COLORS.red, fontWeight: 900, border: `1px solid ${COLORS.red}` }}>
                  <div style={{ display: 'flex', alignItems: 'center', gap: '8px' }}>
                    <XCircle /> ValueError
                  </div>
                  <div style={{ fontSize: '0.8rem', marginTop: '4px', fontWeight: 400 }}>"2.5" cannot be interpreted as a whole number.</div>
                </div>
              </motion.div>
            )}
          </div>
        </div>
      </div>

      {/* 25. FINAL MENTAL MODEL */}
      <SectionTitle badge="SUMMARY">The Predictive Loop</SectionTitle>
      <div style={{ display: 'flex', justifyContent: 'center', marginBottom: '80px' }}>
        <div style={{ display: 'flex', gap: '60px', background: COLORS.panel, padding: '60px', borderRadius: '24px', border: `1px solid ${COLORS.border}` }}>

          <div style={{ display: 'flex', flexDirection: 'column', alignItems: 'center', gap: '16px' }}>
            <div style={{ color: COLORS.subtext, fontWeight: 800, letterSpacing: '1px' }}>SOURCE</div>
            <div style={{ fontFamily: '"JetBrains Mono", monospace', fontSize: '2rem', fontWeight: 900, color: COLORS.purple }}>"42"</div>
            <div style={{ color: COLORS.subtext, fontFamily: '"JetBrains Mono", monospace', fontWeight: 800 }}>str</div>

            <ArrowDown size={32} color={COLORS.amber} />

            <div style={{ color: COLORS.subtext, fontWeight: 800, letterSpacing: '1px' }}>CONVERSION</div>
            <div style={{ fontFamily: '"JetBrains Mono", monospace', fontSize: '1.5rem', fontWeight: 800, color: COLORS.amber }}>int("42")</div>

            <ArrowDown size={32} color={COLORS.amber} />

            <div style={{ color: COLORS.subtext, fontWeight: 800, letterSpacing: '1px' }}>NEW VALUE</div>
            <div style={{ fontFamily: '"JetBrains Mono", monospace', fontSize: '2rem', fontWeight: 900, color: COLORS.green }}>42</div>
            <div style={{ color: COLORS.subtext, fontFamily: '"JetBrains Mono", monospace', fontWeight: 800 }}>int</div>

            <ArrowDown size={32} color={COLORS.subtext} />

            <div style={{ color: COLORS.subtext, fontWeight: 800, letterSpacing: '1px' }}>STORE</div>
            <div style={{ fontFamily: '"JetBrains Mono", monospace', fontSize: '1.5rem', fontWeight: 900 }}>value = <span style={{ color: COLORS.green }}>42</span></div>
          </div>

          <div style={{ width: '1px', background: COLORS.border }} />

          <div style={{ display: 'flex', flexDirection: 'column', justifyContent: 'space-between', padding: '40px 0', color: COLORS.subtext, fontWeight: 800, fontSize: '1.1rem', gap: '30px' }}>
            <div><span style={{ color: COLORS.amber }}>1.</span> Prediction</div>
            <div><span style={{ color: COLORS.blue }}>2.</span> Run</div>
            <div><span style={{ color: COLORS.cyan }}>3.</span> Inspect</div>
            <div><span style={{ color: COLORS.text }}>4.</span> Understand</div>
          </div>

        </div>
      </div>

    </div>
  );
};

export default ConversionPredictionLab;
