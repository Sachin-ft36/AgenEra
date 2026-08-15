import React, { useState, useEffect } from 'react';
import { motion, AnimatePresence } from 'framer-motion';
import { Terminal, Database, ArrowRight, ArrowDown, Type, Binary, Hash, ToggleLeft, AlertTriangle, Play, RefreshCw, CheckCircle, Search, Eye } from 'lucide-react';

const COLORS = {
  int: '#34d399', // green/teal
  float: '#60a5fa', // blue
  str: '#fbbf24', // amber/yellow
  bool: '#d8b4fe' // purple/pink
};

const Section1_FirstValue = () => {
  const [stage, setStage] = useState(0);

  useEffect(() => {
    if (stage === 1) setTimeout(() => setStage(2), 800);
    if (stage === 3) setTimeout(() => setStage(4), 1000);
  }, [stage]);

  return (
    <div style={{ width: '100%', marginBottom: '24px', display: 'flex', flexDirection: 'column', alignItems: 'center' }}>
      {/* SECTION HERO */}
      <div style={{ textAlign: 'center', marginBottom: '10px', paddingTop: '20px', fontFamily: '"Inter", sans-serif' }}>
        <div className="text-[#94a3b8] text-sm font-extrabold tracking-widest mb-4 uppercase">
          SECTION 02
        </div>
        <h1 style={{ fontSize: '2.25rem', fontWeight: 900, letterSpacing: '-1.5px', marginTop: 0, marginBottom: '16px', color: '#f8fafc' }}>
          Four Core Types
        </h1>
      </div>

      <h3 style={{ fontSize: '1.1rem', color: '#a1a1aa', margin: '0 0 12px 0', fontWeight: 400, textAlign: 'center', maxWidth: '600px', fontStyle: 'italic' }}>
        “Python values are not all the same kind of thing.”
      </h3>
      <p style={{ color: '#e2e8f0', fontSize: '1.1rem', textAlign: 'center', maxWidth: '650px', lineHeight: 1.6, marginBottom: '24px' }}>
        When Python sees a value, it also knows what <strong>type</strong> of value it is.<br />
        The type helps Python decide what operations make sense.
      </p>

      <motion.div initial={{ opacity: 0, y: 10 }} animate={{ opacity: 1, y: 0 }} transition={{ delay: 0.5 }} style={{ display: 'flex', alignItems: 'center', gap: '8px', color: '#38bdf8', fontSize: '0.95rem', fontWeight: 600, marginBottom: '16px', textTransform: 'uppercase', letterSpacing: '1px' }}>
        <Play size={16} /> INTERACTIVE DEMO — CLICK THE BUTTONS BELOW
      </motion.div>

      <div style={{ background: '#09090b', borderRadius: '12px', border: '1px solid #27272a', width: '100%', maxWidth: '650px', overflow: 'hidden', boxShadow: '0 20px 40px rgba(0,0,0,0.4)' }}>
        <div style={{ background: '#18181b', padding: '12px 16px', display: 'flex', alignItems: 'center', gap: '8px', borderBottom: '1px solid #27272a' }}>
          <div style={{ width: 12, height: 12, borderRadius: '50%', background: '#ef4444' }} />
          <div style={{ width: 12, height: 12, borderRadius: '50%', background: '#f59e0b' }} />
          <div style={{ width: 12, height: 12, borderRadius: '50%', background: '#10b981' }} />
          <span style={{ color: '#a1a1aa', fontSize: '0.8rem', marginLeft: '12px', fontFamily: 'monospace', display: 'flex', alignItems: 'center', gap: '8px' }}><Terminal size={14} /> PYTHON TERMINAL</span>
        </div>
        <div style={{ padding: '32px 40px', fontFamily: '"JetBrains Mono", monospace', fontSize: '1.1rem', lineHeight: 1.8, minHeight: '220px' }}>
          {stage >= 1 && (
            <div style={{ color: '#e2e8f0', marginBottom: '16px' }}>
              <span style={{ color: '#3b82f6' }}>&gt;&gt;&gt;</span> age = <span style={{ color: COLORS.int }}>22</span>
            </div>
          )}
          {stage >= 3 && (
            <div style={{ color: '#e2e8f0', marginBottom: '16px' }}>
              <span style={{ color: '#3b82f6' }}>&gt;&gt;&gt;</span> type(age)
            </div>
          )}
          {stage >= 4 && (
            <motion.div initial={{ opacity: 0 }} animate={{ opacity: 1 }} style={{ color: '#a1a1aa', marginTop: '8px', marginBottom: '16px' }}>
              &lt;class '<span style={{ color: COLORS.int, fontWeight: 700 }}>int</span>'&gt;
            </motion.div>
          )}

          {(stage === 0 || stage === 2) && (
            <div style={{ color: '#3b82f6', opacity: 0.7, animation: 'pulse 1s infinite' }}>&gt;&gt;&gt; _</div>
          )}
        </div>
      </div>

      <div style={{ marginTop: '32px', display: 'flex', gap: '16px' }}>
        <motion.button
          whileHover={{ scale: stage === 0 ? 1.05 : 1 }}
          whileTap={{ scale: stage === 0 ? 0.95 : 1 }}
          onClick={() => setStage(1)}
          disabled={stage !== 0}
          style={{ background: stage === 0 ? 'linear-gradient(135deg, #3b82f6, #2563eb)' : '#18181b', color: stage === 0 ? '#ffffff' : '#52525b', border: `1px solid ${stage === 0 ? '#60a5fa' : '#27272a'}`, padding: '14px 28px', borderRadius: '10px', cursor: stage === 0 ? 'pointer' : 'default', fontWeight: 700, fontSize: '1rem', boxShadow: stage === 0 ? '0 8px 20px rgba(59, 130, 246, 0.3)' : 'none', display: 'flex', alignItems: 'center', gap: '8px', transition: 'all 0.3s' }}
        >
          <Play size={18} /> Create Value
        </motion.button>

        <motion.button
          whileHover={{ scale: stage === 2 ? 1.05 : 1 }}
          whileTap={{ scale: stage === 2 ? 0.95 : 1 }}
          onClick={() => setStage(3)}
          disabled={stage !== 2}
          style={{ background: stage === 2 ? 'linear-gradient(135deg, #8b5cf6, #7c3aed)' : '#18181b', color: stage === 2 ? '#ffffff' : '#52525b', border: `1px solid ${stage === 2 ? '#a78bfa' : '#27272a'}`, padding: '14px 28px', borderRadius: '10px', cursor: stage === 2 ? 'pointer' : 'default', fontWeight: 700, fontSize: '1rem', boxShadow: stage === 2 ? '0 8px 20px rgba(139, 92, 246, 0.3)' : 'none', display: 'flex', alignItems: 'center', gap: '8px', transition: 'all 0.3s' }}
        >
          <Search size={18} /> Check Type
        </motion.button>

        <motion.button
          whileHover={{ scale: 1.05 }}
          whileTap={{ scale: 0.95 }}
          onClick={() => setStage(0)}
          style={{ background: '#18181b', border: '1px solid #3f3f46', color: '#a1a1aa', padding: '14px 28px', borderRadius: '10px', cursor: 'pointer', fontWeight: 600, fontSize: '1rem', display: 'flex', alignItems: 'center', gap: '8px', transition: 'all 0.3s' }}
        >
          <RefreshCw size={18} /> Reset
        </motion.button>
      </div>
    </div>
  );
};

const Section2_WatchIdentify = () => {
  const [seq, setSeq] = useState(0); // 0: start, 1: 22, 2: 22.5, 3: "22", 4: True
  const [step, setStep] = useState(0);

  const sequences = [
    { value: '22', type: 'int', desc: 'Whole-number value', color: COLORS.int },
    { value: '22.5', type: 'float', desc: 'Decimal-number value', color: COLORS.float },
    { value: '"22"', type: 'str', desc: 'Text value', color: COLORS.str },
    { value: 'True', type: 'bool', desc: 'Boolean value', color: COLORS.bool }
  ];

  useEffect(() => {
    if (step === 1) setTimeout(() => setStep(2), 1000);
    if (step === 2) setTimeout(() => setStep(3), 1000);
    if (step === 3) setTimeout(() => setStep(4), 1000);
  }, [step]);

  const runSeq = (idx: number) => {
    setSeq(idx);
    setStep(1);
  };

  const curr = sequences[seq];

  return (
    <div style={{ width: '100%', marginBottom: '24px', display: 'flex', flexDirection: 'column', alignItems: 'center' }}>
      <h3 style={{ fontSize: '1.5rem', color: '#f8fafc', marginBottom: '16px' }}>Watch Python Identify the Value</h3>

      <div style={{ display: 'flex', alignItems: 'center', gap: '8px', color: '#a855f7', fontSize: '0.9rem', fontWeight: 600, marginBottom: '32px', textTransform: 'uppercase', letterSpacing: '1px' }}>
        <Play size={16} /> CLICK A VALUE BELOW TO TRACE IT
      </div>

      <div style={{ background: '#0a0a0a', border: '1px solid #27272a', borderRadius: '16px', padding: '48px', width: '100%', maxWidth: '700px', display: 'flex', flexDirection: 'column', alignItems: 'center', minHeight: '400px' }}>

        <div style={{ display: 'flex', gap: '16px', marginBottom: '24px' }}>
          {sequences.map((s, i) => (
            <motion.button
              whileHover={{ scale: (step > 0 && step < 4) ? 1 : 1.05 }}
              whileTap={{ scale: (step > 0 && step < 4) ? 1 : 0.95 }}
              key={i}
              onClick={() => runSeq(i)}
              disabled={step > 0 && step < 4}
              style={{ background: '#18181b', border: `1px solid ${seq === i && step > 0 ? s.color : '#3f3f46'}`, color: '#e2e8f0', padding: '12px 32px', borderRadius: '8px', cursor: (step > 0 && step < 4) ? 'not-allowed' : 'pointer', fontFamily: '"JetBrains Mono", monospace', fontSize: '1.4rem', boxShadow: seq === i && step > 0 ? `0 0 15px ${s.color}40` : 'none', transition: 'box-shadow 0.3s' }}
            >
              {s.value}
            </motion.button>
          ))}
        </div>

        <div style={{ display: 'flex', flexDirection: 'column', alignItems: 'center', width: '100%', minHeight: '200px' }}>
          <AnimatePresence mode="wait">
            {step >= 1 && (
              <motion.div key={`val-${seq}`} initial={{ opacity: 0, y: -20 }} animate={{ opacity: 1, y: 0 }} exit={{ opacity: 0 }} style={{ fontFamily: '"JetBrains Mono", monospace', fontSize: '2.5rem', color: '#f8fafc', fontWeight: 800, marginBottom: '24px' }}>
                {curr.value}
              </motion.div>
            )}
          </AnimatePresence>

          <AnimatePresence>
            {step >= 2 && (
              <motion.div initial={{ opacity: 0, height: 0 }} animate={{ opacity: 1, height: 'auto' }} style={{ display: 'flex', flexDirection: 'column', alignItems: 'center', overflow: 'hidden' }}>
                <ArrowDown size={24} color="#52525b" style={{ marginBottom: '16px' }} />
                <div style={{ background: 'rgba(255,255,255,0.05)', padding: '12px 24px', borderRadius: '8px', display: 'flex', alignItems: 'center', gap: '12px', color: '#a1a1aa', border: '1px solid #27272a', marginBottom: '24px' }}>
                  <Search size={18} /> Python examines value
                </div>
              </motion.div>
            )}
          </AnimatePresence>

          <AnimatePresence>
            {step >= 3 && (
              <motion.div initial={{ opacity: 0, height: 0 }} animate={{ opacity: 1, height: 'auto' }} style={{ display: 'flex', flexDirection: 'column', alignItems: 'center', overflow: 'hidden' }}>
                <ArrowDown size={24} color="#52525b" style={{ marginBottom: '16px' }} />
                <div style={{ color: '#e2e8f0', fontSize: '1.1rem', marginBottom: '24px' }}>
                  {curr.desc}
                </div>
              </motion.div>
            )}
          </AnimatePresence>

          <AnimatePresence>
            {step >= 4 && (
              <motion.div initial={{ opacity: 0, height: 0 }} animate={{ opacity: 1, height: 'auto' }} style={{ display: 'flex', flexDirection: 'column', alignItems: 'center', overflow: 'hidden' }}>
                <ArrowDown size={24} color="#52525b" style={{ marginBottom: '16px' }} />
                <div style={{ background: `${curr.color}1A`, padding: '12px 48px', borderRadius: '12px', border: `1px solid ${curr.color}4D`, color: curr.color, fontFamily: '"JetBrains Mono", monospace', fontSize: '2rem', fontWeight: 700 }}>
                  {curr.type}
                </div>
              </motion.div>
            )}
          </AnimatePresence>
        </div>
      </div>
    </div>
  );
};

const Section3_Stations = () => {
  return (
    <div style={{ width: '100%', marginBottom: '24px' }}>
      <h3 style={{ fontSize: '1.5rem', color: '#f8fafc', marginBottom: '24px', textAlign: 'center' }}>The Four Types as Real Value Objects</h3>
      <div style={{ display: 'grid', gridTemplateColumns: '1fr 1fr', gap: '32px', maxWidth: '900px', margin: '0 auto' }}>

        {/* STATION 1 */}
        <div style={{ background: '#18181b', border: '1px solid #27272a', borderRadius: '16px', padding: '32px', display: 'flex', flexDirection: 'column', alignItems: 'center' }}>
          <div style={{ fontSize: '0.8rem', letterSpacing: '2px', color: '#a1a1aa', marginBottom: '24px' }}>VALUE</div>
          <div style={{ fontFamily: '"JetBrains Mono", monospace', fontSize: '3rem', color: '#e2e8f0', fontWeight: 800 }}>22</div>
          <ArrowDown size={24} color="#52525b" style={{ margin: '16px 0' }} />
          <div style={{ fontFamily: '"JetBrains Mono", monospace', fontSize: '1.5rem', color: COLORS.int, fontWeight: 700 }}>int</div>
          <ArrowDown size={24} color="#52525b" style={{ margin: '16px 0' }} />
          <div style={{ fontSize: '1.1rem', color: '#94a3b8', marginBottom: '32px' }}>Whole number</div>

          <div style={{ width: '100%', height: '1px', background: '#27272a', marginBottom: '24px' }}></div>
          <div style={{ fontSize: '0.9rem', color: '#a1a1aa', marginBottom: '16px' }}>Python can perform numeric arithmetic:</div>
          <div style={{ background: '#09090b', padding: '16px', borderRadius: '8px', border: '1px solid #27272a', display: 'flex', flexDirection: 'column', alignItems: 'center', width: '100%' }}>
            <div style={{ fontFamily: '"JetBrains Mono", monospace', fontSize: '1.1rem', color: '#e2e8f0' }}><span style={{ color: COLORS.int }}>22</span> + <span style={{ color: COLORS.int }}>5</span></div>
            <ArrowDown size={16} color="#52525b" style={{ margin: '8px 0' }} />
            <div style={{ fontFamily: '"JetBrains Mono", monospace', fontSize: '1.1rem', color: COLORS.int, fontWeight: 700 }}>27</div>
          </div>
        </div>

        {/* STATION 2 */}
        <div style={{ background: '#18181b', border: '1px solid #27272a', borderRadius: '16px', padding: '32px', display: 'flex', flexDirection: 'column', alignItems: 'center' }}>
          <div style={{ fontSize: '0.8rem', letterSpacing: '2px', color: '#a1a1aa', marginBottom: '24px' }}>VALUE</div>
          <div style={{ fontFamily: '"JetBrains Mono", monospace', fontSize: '3rem', color: '#e2e8f0', fontWeight: 800 }}>22<span style={{ color: COLORS.float }}>.</span>5</div>
          <ArrowDown size={24} color="#52525b" style={{ margin: '16px 0' }} />
          <div style={{ fontFamily: '"JetBrains Mono", monospace', fontSize: '1.5rem', color: COLORS.float, fontWeight: 700 }}>float</div>
          <ArrowDown size={24} color="#52525b" style={{ margin: '16px 0' }} />
          <div style={{ fontSize: '1.1rem', color: '#94a3b8', marginBottom: '32px' }}>Decimal number</div>

          <div style={{ width: '100%', height: '1px', background: '#27272a', marginBottom: '24px' }}></div>
          <div style={{ fontSize: '0.9rem', color: '#a1a1aa', marginBottom: '16px' }}>Python handles decimals precisely:</div>
          <div style={{ background: '#09090b', padding: '16px', borderRadius: '8px', border: '1px solid #27272a', display: 'flex', flexDirection: 'column', alignItems: 'center', width: '100%' }}>
            <div style={{ fontFamily: '"JetBrains Mono", monospace', fontSize: '1.1rem', color: '#e2e8f0' }}><span style={{ color: COLORS.float }}>22.5</span> + <span style={{ color: COLORS.float }}>1.5</span></div>
            <ArrowDown size={16} color="#52525b" style={{ margin: '8px 0' }} />
            <div style={{ fontFamily: '"JetBrains Mono", monospace', fontSize: '1.1rem', color: COLORS.float, fontWeight: 700 }}>24.0</div>
          </div>
        </div>

        {/* STATION 3 */}
        <div style={{ background: '#18181b', border: '1px solid #27272a', borderRadius: '16px', padding: '32px', display: 'flex', flexDirection: 'column', alignItems: 'center' }}>
          <div style={{ fontSize: '0.8rem', letterSpacing: '2px', color: '#a1a1aa', marginBottom: '24px' }}>VALUE</div>
          <div style={{ fontFamily: '"JetBrains Mono", monospace', fontSize: '3rem', color: '#e2e8f0', fontWeight: 800 }}><span style={{ color: COLORS.str, opacity: 0.8 }}>"</span>22<span style={{ color: COLORS.str, opacity: 0.8 }}>"</span></div>
          <ArrowDown size={24} color="#52525b" style={{ margin: '16px 0' }} />
          <div style={{ fontFamily: '"JetBrains Mono", monospace', fontSize: '1.5rem', color: COLORS.str, fontWeight: 700 }}>str</div>
          <ArrowDown size={24} color="#52525b" style={{ margin: '16px 0' }} />
          <div style={{ fontSize: '1.1rem', color: '#94a3b8', marginBottom: '32px' }}>Text</div>

          <div style={{ width: '100%', height: '1px', background: '#27272a', marginBottom: '24px' }}></div>
          <div style={{ fontSize: '0.9rem', color: '#fbbf24', marginBottom: '16px' }}>The quotes change what Python understands:</div>
          <div style={{ background: '#09090b', padding: '16px', borderRadius: '8px', border: '1px solid #27272a', display: 'flex', flexDirection: 'column', alignItems: 'center', width: '100%' }}>
            <div style={{ fontFamily: '"JetBrains Mono", monospace', fontSize: '1.1rem', color: '#e2e8f0' }}><span style={{ color: COLORS.str }}>"22"</span> + <span style={{ color: COLORS.str }}>"5"</span></div>
            <ArrowDown size={16} color="#52525b" style={{ margin: '8px 0' }} />
            <div style={{ fontFamily: '"JetBrains Mono", monospace', fontSize: '1.1rem', color: COLORS.str, fontWeight: 700 }}>"225"</div>
          </div>
        </div>

        {/* STATION 4 */}
        <div style={{ background: '#18181b', border: '1px solid #27272a', borderRadius: '16px', padding: '32px', display: 'flex', flexDirection: 'column', alignItems: 'center' }}>
          <div style={{ fontSize: '0.8rem', letterSpacing: '2px', color: '#a1a1aa', marginBottom: '24px' }}>VALUE</div>
          <div style={{ fontFamily: '"JetBrains Mono", monospace', fontSize: '3rem', color: '#e2e8f0', fontWeight: 800 }}>True</div>
          <ArrowDown size={24} color="#52525b" style={{ margin: '16px 0' }} />
          <div style={{ fontFamily: '"JetBrains Mono", monospace', fontSize: '1.5rem', color: COLORS.bool, fontWeight: 700 }}>bool</div>
          <ArrowDown size={24} color="#52525b" style={{ margin: '16px 0' }} />
          <div style={{ fontSize: '1.1rem', color: '#94a3b8', marginBottom: '32px' }}>Logical value</div>

          <div style={{ width: '100%', height: '1px', background: '#27272a', marginBottom: '24px' }}></div>
          <div style={{ fontSize: '0.9rem', color: '#a1a1aa', marginBottom: '16px' }}>Result of a question/comparison:</div>
          <div style={{ background: '#09090b', padding: '16px', borderRadius: '8px', border: '1px solid #27272a', display: 'flex', flexDirection: 'column', alignItems: 'center', width: '100%' }}>
            <div style={{ fontFamily: '"JetBrains Mono", monospace', fontSize: '1.1rem', color: '#e2e8f0' }}><span style={{ color: COLORS.int }}>22</span> &gt; <span style={{ color: COLORS.int }}>18</span></div>
            <ArrowDown size={16} color="#52525b" style={{ margin: '8px 0' }} />
            <div style={{ fontFamily: '"JetBrains Mono", monospace', fontSize: '1.1rem', color: COLORS.bool, fontWeight: 700 }}>True</div>
          </div>
        </div>

      </div>
    </div>
  )
}

const Section4_ImportantComparison = () => {
  const [hovered, setHovered] = useState<'num' | 'str' | null>(null);

  return (
    <div style={{ width: '100%', marginBottom: '24px', display: 'flex', flexDirection: 'column', alignItems: 'center' }}>
      <h3 style={{ fontSize: '1.5rem', color: '#f8fafc', marginBottom: '16px', textAlign: 'center' }}>The Most Important Comparison</h3>

      <div style={{ display: 'flex', alignItems: 'center', gap: '8px', color: '#fbbf24', fontSize: '0.9rem', fontWeight: 600, marginBottom: '32px', textTransform: 'uppercase', letterSpacing: '1px' }}>
        <Eye size={16} /> HOVER OVER EACH VALUE TO REVEAL DIFFERENCES
      </div>

      <div style={{ display: 'flex', flexDirection: 'column', alignItems: 'center', background: '#0a0a0a', border: '1px solid #27272a', borderRadius: '16px', padding: '64px', width: '100%', maxWidth: '800px' }}>
        <div style={{ fontSize: '1.1rem', color: '#a1a1aa', letterSpacing: '4px', textTransform: 'uppercase', marginBottom: '24px' }}>SAME CHARACTERS</div>
        <ArrowDown size={24} color="#52525b" style={{ marginBottom: '24px' }} />

        <div style={{ display: 'flex', gap: '80px', width: '100%', justifyContent: 'center' }}>
          {/* Number Side */}
          <div
            onMouseEnter={() => setHovered('num')}
            onMouseLeave={() => setHovered(null)}
            style={{ display: 'flex', flexDirection: 'column', alignItems: 'center', cursor: 'pointer', transition: 'all 0.3s ease', transform: hovered === 'num' ? 'scale(1.05)' : 'scale(1)' }}
          >
            <div style={{ fontFamily: '"JetBrains Mono", monospace', fontSize: '4rem', color: hovered === 'num' ? COLORS.int : '#e2e8f0', fontWeight: 800, transition: 'all 0.3s ease' }}>22</div>

            <AnimatePresence>
              {hovered === 'num' && (
                <motion.div initial={{ opacity: 0, y: 10 }} animate={{ opacity: 1, y: 0 }} exit={{ opacity: 0, y: -10 }} style={{ display: 'flex', flexDirection: 'column', alignItems: 'center', marginTop: '32px' }}>
                  <div style={{ width: '2px', height: '40px', background: COLORS.int, marginBottom: '16px' }}></div>
                  <div style={{ background: `${COLORS.int}1A`, border: `1px solid ${COLORS.int}4D`, padding: '16px 32px', borderRadius: '12px', display: 'flex', flexDirection: 'column', gap: '12px', minWidth: '200px' }}>
                    <div style={{ display: 'flex', justifyContent: 'space-between' }}><span style={{ color: '#a1a1aa', fontSize: '0.9rem' }}>VALUE</span> <span style={{ color: '#e2e8f0', fontFamily: '"JetBrains Mono", monospace' }}>22</span></div>
                    <div style={{ display: 'flex', justifyContent: 'space-between' }}><span style={{ color: '#a1a1aa', fontSize: '0.9rem' }}>TYPE</span> <span style={{ color: COLORS.int, fontFamily: '"JetBrains Mono", monospace', fontWeight: 700 }}>int</span></div>
                    <div style={{ display: 'flex', justifyContent: 'space-between' }}><span style={{ color: '#a1a1aa', fontSize: '0.9rem' }}>ROLE</span> <span style={{ color: COLORS.int }}>number</span></div>
                  </div>

                  <div style={{ marginTop: '32px', color: '#a1a1aa', fontSize: '0.9rem' }}>Behavior:</div>
                  <div style={{ fontFamily: '"JetBrains Mono", monospace', fontSize: '1.1rem', color: '#e2e8f0', marginTop: '8px' }}>22 + 5 <ArrowRight size={16} style={{ display: 'inline', verticalAlign: 'middle', color: '#52525b' }} /> <span style={{ color: COLORS.int }}>27</span></div>
                </motion.div>
              )}
            </AnimatePresence>
          </div>

          {/* String Side */}
          <div
            onMouseEnter={() => setHovered('str')}
            onMouseLeave={() => setHovered(null)}
            style={{ display: 'flex', flexDirection: 'column', alignItems: 'center', cursor: 'pointer', transition: 'all 0.3s ease', transform: hovered === 'str' ? 'scale(1.05)' : 'scale(1)' }}
          >
            <div style={{ fontFamily: '"JetBrains Mono", monospace', fontSize: '4rem', color: hovered === 'str' ? COLORS.str : '#e2e8f0', fontWeight: 800, transition: 'all 0.3s ease' }}>"22"</div>

            <AnimatePresence>
              {hovered === 'str' && (
                <motion.div initial={{ opacity: 0, y: 10 }} animate={{ opacity: 1, y: 0 }} exit={{ opacity: 0, y: -10 }} style={{ display: 'flex', flexDirection: 'column', alignItems: 'center', marginTop: '32px' }}>
                  <div style={{ width: '2px', height: '40px', background: COLORS.str, marginBottom: '16px' }}></div>
                  <div style={{ background: `${COLORS.str}1A`, border: `1px solid ${COLORS.str}4D`, padding: '16px 32px', borderRadius: '12px', display: 'flex', flexDirection: 'column', gap: '12px', minWidth: '200px' }}>
                    <div style={{ display: 'flex', justifyContent: 'space-between' }}><span style={{ color: '#a1a1aa', fontSize: '0.9rem' }}>VALUE</span> <span style={{ color: '#e2e8f0', fontFamily: '"JetBrains Mono", monospace' }}>"22"</span></div>
                    <div style={{ display: 'flex', justifyContent: 'space-between' }}><span style={{ color: '#a1a1aa', fontSize: '0.9rem' }}>TYPE</span> <span style={{ color: COLORS.str, fontFamily: '"JetBrains Mono", monospace', fontWeight: 700 }}>str</span></div>
                    <div style={{ display: 'flex', justifyContent: 'space-between' }}><span style={{ color: '#a1a1aa', fontSize: '0.9rem' }}>ROLE</span> <span style={{ color: COLORS.str }}>text</span></div>
                  </div>

                  <div style={{ marginTop: '32px', color: '#a1a1aa', fontSize: '0.9rem' }}>Behavior:</div>
                  <div style={{ fontFamily: '"JetBrains Mono", monospace', fontSize: '1.1rem', color: '#e2e8f0', marginTop: '8px' }}>"22" + "5" <ArrowRight size={16} style={{ display: 'inline', verticalAlign: 'middle', color: '#52525b' }} /> <span style={{ color: COLORS.str }}>"225"</span></div>
                </motion.div>
              )}
            </AnimatePresence>
          </div>
        </div>
      </div>
    </div>
  )
}

const Section5_AskPython = () => {
  const [activeVal, setActiveVal] = useState<number | null>(null);

  const values = [
    { text: '22', type: 'int', color: COLORS.int },
    { text: '22.5', type: 'float', color: COLORS.float },
    { text: '"22"', type: 'str', color: COLORS.str },
    { text: 'True', type: 'bool', color: COLORS.bool }
  ];

  return (
    <div style={{ width: '100%', marginBottom: '24px', display: 'flex', flexDirection: 'column', alignItems: 'center' }}>
      <h3 style={{ fontSize: '1.5rem', color: '#f8fafc', marginBottom: '16px' }}>Ask Python (Type Detector)</h3>

      <div style={{ display: 'flex', alignItems: 'center', gap: '8px', color: '#34d399', fontSize: '0.9rem', fontWeight: 600, marginBottom: '32px', textTransform: 'uppercase', letterSpacing: '1px' }}>
        <Terminal size={16} /> SELECT A VALUE TO INSPECT IT
      </div>

      <div style={{ display: 'flex', flexDirection: 'column', width: '100%', maxWidth: '700px' }}>

        <div style={{ display: 'flex', gap: '16px', justifyContent: 'center', marginBottom: '24px' }}>
          {values.map((v, i) => (
            <motion.button
              whileHover={{ scale: 1.05 }}
              whileTap={{ scale: 0.95 }}
              key={i}
              onClick={() => setActiveVal(i)}
              style={{
                background: activeVal === i ? '#27272a' : '#18181b',
                border: `1px solid ${activeVal === i ? v.color : '#3f3f46'}`,
                color: '#e2e8f0',
                padding: '16px 32px',
                borderRadius: '8px',
                fontFamily: '"JetBrains Mono", monospace',
                fontSize: '1.5rem',
                cursor: 'pointer',
                boxShadow: activeVal === i ? `0 0 20px ${v.color}22` : 'none',
                transition: 'all 0.2s'
              }}
            >
              {v.text}
            </motion.button>
          ))}
        </div>

        <div style={{ background: '#09090b', borderRadius: '12px', border: '1px solid #27272a', width: '100%', overflow: 'hidden', boxShadow: '0 20px 40px rgba(0,0,0,0.4)' }}>
          <div style={{ background: '#18181b', padding: '12px 16px', display: 'flex', alignItems: 'center', gap: '8px', borderBottom: '1px solid #27272a' }}>
            <div style={{ width: 12, height: 12, borderRadius: '50%', background: '#ef4444' }} />
            <div style={{ width: 12, height: 12, borderRadius: '50%', background: '#f59e0b' }} />
            <div style={{ width: 12, height: 12, borderRadius: '50%', background: '#10b981' }} />
            <span style={{ color: '#a1a1aa', fontSize: '0.8rem', marginLeft: '12px', fontFamily: 'monospace', display: 'flex', alignItems: 'center', gap: '8px' }}><Terminal size={14} /> PYTHON TYPE DETECTOR</span>
          </div>

          <div style={{ padding: '32px 40px', fontFamily: '"JetBrains Mono", monospace', fontSize: '1.1rem', lineHeight: 2, minHeight: '350px', position: 'relative' }}>
            {activeVal === null ? (
              <div style={{ color: '#52525b', textAlign: 'center', marginTop: '60px' }}>Select a value above to inspect its type.</div>
            ) : (
              <motion.div key={activeVal} initial={{ opacity: 0 }} animate={{ opacity: 1 }} transition={{ duration: 0.3 }}>
                <div style={{ color: '#e2e8f0', marginBottom: '16px' }}>
                  <span style={{ color: '#3b82f6' }}>&gt;&gt;&gt;</span> value = <span style={{ color: values[activeVal].color }}>{values[activeVal].text}</span>
                </div>
                <div style={{ color: '#e2e8f0', marginBottom: '16px' }}>
                  <span style={{ color: '#3b82f6' }}>&gt;&gt;&gt;</span> type(value)
                </div>
                <motion.div initial={{ opacity: 0, y: 10 }} animate={{ opacity: 1, y: 0 }} transition={{ delay: 0.5 }} style={{ color: '#a1a1aa', marginBottom: '24px' }}>
                  &lt;class '<span style={{ color: values[activeVal].color, fontWeight: 700 }}>{values[activeVal].type}</span>'&gt;
                </motion.div>

                <motion.div initial={{ opacity: 0, scale: 0.95 }} animate={{ opacity: 1, scale: 1 }} transition={{ delay: 1 }} style={{ background: `${values[activeVal].color}0A`, border: `1px solid ${values[activeVal].color}33`, padding: '24px', borderRadius: '12px', textAlign: 'center', marginTop: '40px' }}>
                  <div style={{ color: '#94a3b8', fontSize: '0.9rem', letterSpacing: '1px', marginBottom: '16px' }}>PYTHON IDENTIFIED</div>
                  <div style={{ fontFamily: '"JetBrains Mono", monospace', fontSize: '2rem', color: '#e2e8f0', marginBottom: '16px' }}>{values[activeVal].text}</div>
                  <div style={{ color: '#94a3b8', fontSize: '0.9rem', marginBottom: '16px' }}>as</div>
                  <div style={{ fontSize: '1.5rem', color: values[activeVal].color, fontWeight: 700, letterSpacing: '2px', textTransform: 'uppercase' }}>
                    {values[activeVal].type === 'int' && 'INTEGER'}
                    {values[activeVal].type === 'float' && 'FLOAT'}
                    {values[activeVal].type === 'str' && 'STRING'}
                    {values[activeVal].type === 'bool' && 'BOOLEAN'}
                    <span style={{ color: '#52525b', margin: '0 12px' }}>/</span>
                    <span style={{ fontFamily: '"JetBrains Mono", monospace', textTransform: 'none' }}>{values[activeVal].type}</span>
                  </div>
                </motion.div>
              </motion.div>
            )}
          </div>
        </div>
      </div>
    </div>
  )
}

const Section6_HorizontalPipeline = () => {
  const types = [
    { val: '22', type: 'int', mean: 'whole number', color: COLORS.int },
    { val: '22.5', type: 'float', mean: 'decimal number', color: COLORS.float },
    { val: '"22"', type: 'str', mean: 'text', color: COLORS.str },
    { val: 'True', type: 'bool', mean: 'logical value', color: COLORS.bool }
  ];

  return (
    <div style={{ width: '100%', marginBottom: '24px' }}>
      <h3 style={{ fontSize: '1.5rem', color: '#f8fafc', marginBottom: '24px', textAlign: 'center' }}>Value → Type → Meaning</h3>

      <div style={{ display: 'flex', flexDirection: 'column', gap: '32px', maxWidth: '800px', margin: '0 auto' }}>
        {types.map((t, i) => (
          <div key={i} style={{ display: 'flex', alignItems: 'center', justifyContent: 'space-between', background: '#0a0a0a', padding: '24px 40px', borderRadius: '16px', border: `1px solid ${t.color}33` }}>

            <div style={{ display: 'flex', flexDirection: 'column', alignItems: 'center', width: '150px' }}>
              <div style={{ fontSize: '0.8rem', color: '#a1a1aa', letterSpacing: '1px', marginBottom: '12px' }}>VALUE</div>
              <div style={{ fontFamily: '"JetBrains Mono", monospace', fontSize: '2rem', color: '#e2e8f0', fontWeight: 700 }}>{t.val}</div>
            </div>

            <ArrowRight size={24} color="#52525b" />

            <div style={{ display: 'flex', flexDirection: 'column', alignItems: 'center', width: '150px' }}>
              <div style={{ fontSize: '0.8rem', color: '#a1a1aa', letterSpacing: '1px', marginBottom: '12px' }}>TYPE</div>
              <div style={{ fontFamily: '"JetBrains Mono", monospace', fontSize: '2rem', color: t.color, fontWeight: 700 }}>{t.type}</div>
            </div>

            <ArrowRight size={24} color="#52525b" />

            <div style={{ display: 'flex', flexDirection: 'column', alignItems: 'center', width: '150px' }}>
              <div style={{ fontSize: '0.8rem', color: '#a1a1aa', letterSpacing: '1px', marginBottom: '12px' }}>MEANING</div>
              <div style={{ fontSize: '1.1rem', color: '#e2e8f0', fontWeight: 500, textAlign: 'center' }}>{t.mean}</div>
            </div>

          </div>
        ))}
      </div>
    </div>
  )
}

const Section8_RealPythonComparison = () => {
  const [step, setStep] = useState(0);

  useEffect(() => {
    if (step > 0 && step < 9) {
      const timer = setTimeout(() => setStep(s => s + 1), step === 1 ? 1500 : 800);
      return () => clearTimeout(timer);
    }
  }, [step]);

  return (
    <div style={{ width: '100%', marginBottom: '24px', display: 'flex', flexDirection: 'column', alignItems: 'center' }}>
      <h3 style={{ fontSize: '1.5rem', color: '#f8fafc', marginBottom: '16px' }}>Real Python Session</h3>

      <div style={{ display: 'flex', alignItems: 'center', gap: '8px', color: '#3b82f6', fontSize: '0.9rem', fontWeight: 600, marginBottom: '32px', textTransform: 'uppercase', letterSpacing: '1px' }}>
        <Play size={16} /> CLICK TO AUTO-PLAY THE SESSION
      </div>

      <div style={{ background: '#09090b', borderRadius: '12px', border: '1px solid #27272a', width: '100%', maxWidth: '600px', overflow: 'hidden', boxShadow: '0 10px 30px rgba(0,0,0,0.5)' }}>
        <div style={{ background: '#18181b', padding: '12px 16px', display: 'flex', alignItems: 'center', borderBottom: '1px solid #27272a' }}>
          <Terminal size={16} color="#a1a1aa" style={{ marginRight: '12px' }} />
          <span style={{ color: '#a1a1aa', fontSize: '0.8rem', fontFamily: 'monospace', letterSpacing: '1px' }}>PYTHON TERMINAL</span>
        </div>

        <div style={{ padding: '32px', fontFamily: '"JetBrains Mono", monospace', fontSize: '1.1rem', minHeight: '400px' }}>
          {step >= 1 && (
            <div style={{ color: '#e2e8f0', marginBottom: '24px' }}>
              <div style={{ color: '#a1a1aa', fontSize: '0.9rem', marginBottom: '8px' }}># Define four variables</div>
              <div><span style={{ color: '#3b82f6' }}>&gt;&gt;&gt;</span> a = <span style={{ color: COLORS.int }}>22</span></div>
              <div><span style={{ color: '#3b82f6' }}>&gt;&gt;&gt;</span> b = <span style={{ color: COLORS.float }}>22.5</span></div>
              <div><span style={{ color: '#3b82f6' }}>&gt;&gt;&gt;</span> c = <span style={{ color: COLORS.str }}>"22"</span></div>
              <div><span style={{ color: '#3b82f6' }}>&gt;&gt;&gt;</span> d = <span style={{ color: COLORS.bool }}>True</span></div>
            </div>
          )}

          {step >= 2 && (
            <motion.div initial={{ opacity: 0 }} animate={{ opacity: 1 }}>
              <div><span style={{ color: '#3b82f6' }}>&gt;&gt;&gt;</span> type(a)</div>
              {step >= 3 && <div style={{ color: '#a1a1aa', marginBottom: '16px' }}>&lt;class '<span style={{ color: COLORS.int }}>int</span>'&gt;</div>}
            </motion.div>
          )}

          {step >= 4 && (
            <motion.div initial={{ opacity: 0 }} animate={{ opacity: 1 }}>
              <div><span style={{ color: '#3b82f6' }}>&gt;&gt;&gt;</span> type(b)</div>
              {step >= 5 && <div style={{ color: '#a1a1aa', marginBottom: '16px' }}>&lt;class '<span style={{ color: COLORS.float }}>float</span>'&gt;</div>}
            </motion.div>
          )}

          {step >= 6 && (
            <motion.div initial={{ opacity: 0 }} animate={{ opacity: 1 }}>
              <div><span style={{ color: '#3b82f6' }}>&gt;&gt;&gt;</span> type(c)</div>
              {step >= 7 && <div style={{ color: '#a1a1aa', marginBottom: '16px' }}>&lt;class '<span style={{ color: COLORS.str }}>str</span>'&gt;</div>}
            </motion.div>
          )}

          {step >= 8 && (
            <motion.div initial={{ opacity: 0 }} animate={{ opacity: 1 }}>
              <div><span style={{ color: '#3b82f6' }}>&gt;&gt;&gt;</span> type(d)</div>
              {step >= 9 && <div style={{ color: '#a1a1aa', marginBottom: '16px' }}>&lt;class '<span style={{ color: COLORS.bool }}>bool</span>'&gt;</div>}
            </motion.div>
          )}

          {(step === 0 || step === 9) && (
            <div style={{ color: '#3b82f6', opacity: 0.7, animation: 'pulse 1s infinite', marginTop: '8px' }}>&gt;&gt;&gt; _</div>
          )}
        </div>
      </div>

      <div style={{ marginTop: '32px' }}>
        <button onClick={() => setStep(1)} disabled={step > 0 && step < 9} style={{ background: (step > 0 && step < 9) ? '#27272a' : '#3b82f6', color: (step > 0 && step < 9) ? '#52525b' : '#fff', border: 'none', padding: '12px 32px', borderRadius: '8px', cursor: (step > 0 && step < 9) ? 'not-allowed' : 'pointer', fontWeight: 600, display: 'flex', alignItems: 'center', gap: '8px' }}>
          <Play size={18} fill="currentColor" /> {step >= 9 ? 'Run Again' : 'Run Session'}
        </button>
      </div>
    </div>
  )
}

const Section9_WhatChanges = () => {
  const [active, setActive] = useState(0);

  const ops = [
    { expr: '22 + 5', res: '27', type: 'int', color: COLORS.int, msg: 'Math addition' },
    { expr: '"22" + "5"', res: '"225"', type: 'str', color: COLORS.str, msg: 'Text joining (concatenation)' },
    { expr: '22 + "5"', res: 'TypeError', type: 'error', color: '#ef4444', msg: 'Python refuses because these values are different types.' }
  ];

  return (
    <div style={{ width: '100%', marginBottom: '24px', display: 'flex', flexDirection: 'column', alignItems: 'center' }}>
      <h3 style={{ fontSize: '1.5rem', color: '#f8fafc', marginBottom: '16px' }}>What Changes? (The Operations)</h3>

      <div style={{ display: 'flex', alignItems: 'center', gap: '8px', color: '#f43f5e', fontSize: '0.9rem', fontWeight: 600, marginBottom: '32px', textTransform: 'uppercase', letterSpacing: '1px' }}>
        <Play size={16} /> CLICK AN OPERATION TO SEE WHAT HAPPENS
      </div>

      <div style={{ display: 'flex', gap: '32px', marginBottom: '24px' }}>
        {ops.map((o, i) => (
          <motion.button
            whileHover={{ scale: 1.05 }}
            whileTap={{ scale: 0.95 }}
            key={i}
            onClick={() => setActive(i)}
            style={{ background: active === i ? '#27272a' : '#18181b', border: `1px solid ${active === i ? o.color : '#3f3f46'}`, padding: '16px 32px', borderRadius: '8px', color: '#e2e8f0', fontFamily: '"JetBrains Mono", monospace', fontSize: '1.1rem', cursor: 'pointer', transition: 'all 0.2s', boxShadow: active === i ? `0 0 15px ${o.color}33` : 'none' }}>
            {o.expr}
          </motion.button>
        ))}
      </div>

      <div style={{ background: '#0a0a0a', border: '1px solid #27272a', padding: '48px', borderRadius: '16px', width: '100%', maxWidth: '600px', display: 'flex', flexDirection: 'column', alignItems: 'center', minHeight: '250px' }}>
        <div style={{ fontSize: '0.9rem', color: '#a1a1aa', letterSpacing: '2px', marginBottom: '24px' }}>PYTHON RESULT</div>

        <AnimatePresence mode="wait">
          <motion.div key={active} initial={{ opacity: 0, scale: 0.9 }} animate={{ opacity: 1, scale: 1 }} exit={{ opacity: 0 }} style={{ display: 'flex', flexDirection: 'column', alignItems: 'center' }}>
            <div style={{ fontFamily: '"JetBrains Mono", monospace', fontSize: '3rem', color: ops[active].color, fontWeight: 800, marginBottom: '24px', display: 'flex', alignItems: 'center', gap: '16px' }}>
              {ops[active].type === 'error' && <AlertTriangle size={36} color="#ef4444" />}
              {ops[active].res}
            </div>
            <div style={{ background: `${ops[active].color}1A`, border: `1px solid ${ops[active].color}4D`, color: ops[active].type === 'error' ? '#fca5a5' : '#e2e8f0', padding: '12px 24px', borderRadius: '8px', fontSize: '1.1rem', textAlign: 'center' }}>
              {ops[active].msg}
            </div>
          </motion.div>
        </AnimatePresence>
      </div>
    </div>
  )
}

const Section10_MentalModel = () => {
  return (
    <div style={{ width: '100%', marginBottom: '80px', display: 'flex', flexDirection: 'column', alignItems: 'center' }}>
      <div style={{ background: '#18181b', border: '1px solid #27272a', borderRadius: '16px', padding: '64px', width: '100%', maxWidth: '800px', display: 'flex', flexDirection: 'column', alignItems: 'center' }}>

        <div style={{ background: '#27272a', padding: '16px 32px', borderRadius: '8px', color: '#f8fafc', fontSize: '1.1rem', fontWeight: 600, letterSpacing: '2px', marginBottom: '32px' }}>PYTHON VALUE</div>
        <ArrowDown size={32} color="#52525b" style={{ marginBottom: '32px' }} />
        <div style={{ fontSize: '1.5rem', color: '#e2e8f0', fontStyle: 'italic', marginBottom: '32px' }}>"WHAT TYPE?"</div>

        <div style={{ display: 'flex', gap: '48px', marginBottom: '24px' }}>
          <ArrowDown size={32} color="#52525b" style={{ transform: 'rotate(45deg)' }} />
          <ArrowDown size={32} color="#52525b" />
          <ArrowDown size={32} color="#52525b" style={{ transform: 'rotate(-45deg)' }} />
        </div>

        <div style={{ display: 'flex', width: '100%', justifyContent: 'space-between', padding: '0 40px', marginBottom: '32px' }}>
          <div style={{ fontSize: '1.1rem', color: '#a1a1aa' }}>number</div>
          <div style={{ fontSize: '1.1rem', color: '#a1a1aa' }}>text</div>
          <div style={{ fontSize: '1.1rem', color: '#a1a1aa' }}>boolean</div>
        </div>

        <div style={{ display: 'flex', width: '100%', justifyContent: 'space-between', padding: '0 40px' }}>
          <div style={{ display: 'flex', flexDirection: 'column', gap: '16px' }}>
            <div style={{ background: `${COLORS.int}1A`, border: `1px solid ${COLORS.int}`, color: COLORS.int, fontFamily: '"JetBrains Mono", monospace', fontSize: '1.5rem', fontWeight: 700, padding: '12px 32px', borderRadius: '8px', textAlign: 'center' }}>int</div>
            <div style={{ background: `${COLORS.float}1A`, border: `1px solid ${COLORS.float}`, color: COLORS.float, fontFamily: '"JetBrains Mono", monospace', fontSize: '1.5rem', fontWeight: 700, padding: '12px 32px', borderRadius: '8px', textAlign: 'center' }}>float</div>
          </div>

          <div style={{ display: 'flex', flexDirection: 'column' }}>
            <div style={{ background: `${COLORS.str}1A`, border: `1px solid ${COLORS.str}`, color: COLORS.str, fontFamily: '"JetBrains Mono", monospace', fontSize: '1.5rem', fontWeight: 700, padding: '12px 32px', borderRadius: '8px', textAlign: 'center' }}>str</div>
          </div>

          <div style={{ display: 'flex', flexDirection: 'column' }}>
            <div style={{ background: `${COLORS.bool}1A`, border: `1px solid ${COLORS.bool}`, color: COLORS.bool, fontFamily: '"JetBrains Mono", monospace', fontSize: '1.5rem', fontWeight: 700, padding: '12px 32px', borderRadius: '8px', textAlign: 'center' }}>bool</div>
          </div>
        </div>

      </div>

      <div style={{ marginTop: '64px', textAlign: 'center', background: 'rgba(59, 130, 246, 0.1)', borderLeft: '4px solid #3b82f6', padding: '24px 40px', borderRadius: '0 12px 12px 0' }}>
        <div style={{ fontSize: '1.4rem', color: '#bfdbfe', lineHeight: 1.6, fontWeight: 500 }}>
          “Before asking what Python will do,<br />ask what kind of value Python has.”
        </div>
      </div>
    </div>
  )
}

export const FourCoreTypesBlock = () => {
  return (
    <div style={{ width: '100%', padding: '0', fontFamily: 'system-ui, -apple-system, sans-serif' }}>
      <Section1_FirstValue />
      <Section2_WatchIdentify />
      <Section3_Stations />
      <Section4_ImportantComparison />
      <Section5_AskPython />
      <Section6_HorizontalPipeline />
      <Section8_RealPythonComparison />
      <Section9_WhatChanges />
      <Section10_MentalModel />
    </div>
  );
};
