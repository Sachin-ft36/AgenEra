import os

file_path = "src/components/learning/diagrams/ValuesNamesTypesLab.tsx"

header = """import React, { useState, useEffect } from 'react';
import { motion, AnimatePresence } from 'framer-motion';
import { 
  Box, Tag, Fingerprint, Activity, CheckCircle2, Check,
  ArrowRight, Database, Hash, Type, Play, XCircle, AlertTriangle, ArrowDown, Code, Zap
} from 'lucide-react';

const COLORS = {
  bg: '#070912',
  card: '#0D1017',
  cardSecondary: '#11141C',
  border: 'rgba(255,255,255,0.08)',
  textPrimary: '#F5F7FF',
  textSecondary: '#A8B0C2',
  textMuted: '#737C90',
  purple: '#A855F7',
  blue: '#3B82F6',
  green: '#10B981',
  yellow: '#F59E0B',
  red: '#EF4444'
};
"""

hero_component = """
const HeroSection = () => {
  return (
    <div style={{ position: 'relative', marginBottom: '80px', paddingTop: '40px' }}>
      <div style={{ position: 'absolute', top: 0, left: '50%', transform: 'translateX(-50%)', width: '80%', height: '400px', background: 'radial-gradient(ellipse at 50% 0%, rgba(168, 85, 247, 0.15), transparent 60%)', pointerEvents: 'none', zIndex: 0, filter: 'blur(40px)' }} />
      <div style={{ position: 'relative', zIndex: 1, textAlign: 'center' }}>
        <div style={{ color: COLORS.textMuted, fontSize: '0.85rem', fontWeight: 800, letterSpacing: '2px', marginBottom: '16px', textTransform: 'uppercase' }}>
          SECTION 01
        </div>
        <div style={{ color: COLORS.purple, fontSize: '0.75rem', fontWeight: 800, letterSpacing: '1px', textTransform: 'uppercase', marginBottom: '24px' }}>
          PYTHON FOUNDATION • VALUES, NAMES & TYPES
        </div>
        
        <h1 style={{ fontSize: 'clamp(2.5rem, 5vw, 4rem)', fontWeight: 900, letterSpacing: '-1.5px', marginTop: 0, marginBottom: '24px', color: COLORS.textPrimary, lineHeight: 1.1 }}>
          Values, Names and Types
        </h1>
        <p style={{ fontSize: '1.4rem', color: COLORS.textSecondary, maxWidth: '700px', margin: '0 auto', fontWeight: 500, lineHeight: 1.5, marginBottom: '24px' }}>
          "Three ideas you'll use in almost every Python program."
        </p>
        <p style={{ fontSize: '1.1rem', color: COLORS.textMuted, maxWidth: '800px', margin: '0 auto', lineHeight: 1.6, marginBottom: '60px' }}>
          Python programs work with values. We give those values names so we can refer to them later, and every value has a type that tells Python what kind of data it is.
        </p>

        {/* CORE MENTAL MODEL */}
        <div style={{ background: COLORS.card, borderRadius: '24px', border: `1px solid ${COLORS.border}`, padding: '40px', textAlign: 'left' }}>
          <div style={{ fontSize: '1.2rem', fontWeight: 800, color: COLORS.textPrimary, marginBottom: '40px', textAlign: 'center' }}>How Python Thinks About Data</div>
          
          <div style={{ display: 'flex', flexDirection: 'row', flexWrap: 'wrap', alignItems: 'center', justifyContent: 'center', gap: '16px' }}>
            
            <div style={{ flex: '1 1 150px', background: COLORS.cardSecondary, border: `1px solid ${COLORS.blue}`, borderRadius: '16px', padding: '24px', textAlign: 'center', position: 'relative', overflow: 'hidden' }}>
              <div style={{ position: 'absolute', top: 0, left: 0, right: 0, height: '4px', background: COLORS.blue }}></div>
              <div style={{ fontSize: '0.75rem', fontWeight: 900, color: COLORS.blue, letterSpacing: '1px', marginBottom: '12px' }}>VALUE</div>
              <div style={{ fontSize: '2rem', fontWeight: 900, color: COLORS.textPrimary, fontFamily: '"JetBrains Mono", monospace', marginBottom: '8px' }}>22</div>
              <div style={{ fontSize: '0.8rem', color: COLORS.textMuted }}>"The actual data"</div>
            </div>

            <ArrowRight size={24} color={COLORS.textMuted} style={{ flexShrink: 0 }} />

            <div style={{ flex: '1 1 150px', background: COLORS.cardSecondary, border: `1px solid ${COLORS.purple}`, borderRadius: '16px', padding: '24px', textAlign: 'center', position: 'relative', overflow: 'hidden' }}>
              <div style={{ position: 'absolute', top: 0, left: 0, right: 0, height: '4px', background: COLORS.purple }}></div>
              <div style={{ fontSize: '0.75rem', fontWeight: 900, color: COLORS.purple, letterSpacing: '1px', marginBottom: '12px' }}>NAME</div>
              <div style={{ fontSize: '2rem', fontWeight: 900, color: COLORS.textPrimary, fontFamily: '"JetBrains Mono", monospace', marginBottom: '8px' }}>age</div>
              <div style={{ fontSize: '0.8rem', color: COLORS.textMuted }}>"The name we use"</div>
            </div>

            <ArrowRight size={24} color={COLORS.textMuted} style={{ flexShrink: 0 }} />

            <div style={{ flex: '1 1 150px', background: COLORS.cardSecondary, border: `1px solid ${COLORS.green}`, borderRadius: '16px', padding: '24px', textAlign: 'center', position: 'relative', overflow: 'hidden' }}>
              <div style={{ position: 'absolute', top: 0, left: 0, right: 0, height: '4px', background: COLORS.green }}></div>
              <div style={{ fontSize: '0.75rem', fontWeight: 900, color: COLORS.green, letterSpacing: '1px', marginBottom: '12px' }}>TYPE</div>
              <div style={{ fontSize: '2rem', fontWeight: 900, color: COLORS.textPrimary, fontFamily: '"JetBrains Mono", monospace', marginBottom: '8px' }}>int</div>
              <div style={{ fontSize: '0.8rem', color: COLORS.textMuted }}>"What kind of data"</div>
            </div>

            <ArrowRight size={24} color={COLORS.textMuted} style={{ flexShrink: 0 }} />

            <div style={{ flex: '1 1 150px', background: COLORS.cardSecondary, border: `1px solid ${COLORS.yellow}`, borderRadius: '16px', padding: '24px', textAlign: 'center', position: 'relative', overflow: 'hidden' }}>
              <div style={{ position: 'absolute', top: 0, left: 0, right: 0, height: '4px', background: COLORS.yellow }}></div>
              <div style={{ fontSize: '0.75rem', fontWeight: 900, color: COLORS.yellow, letterSpacing: '1px', marginBottom: '12px' }}>OPERATION</div>
              <div style={{ fontSize: '1.6rem', fontWeight: 900, color: COLORS.textPrimary, fontFamily: '"JetBrains Mono", monospace', marginBottom: '8px', whiteSpace: 'nowrap' }}>age + 1</div>
              <div style={{ fontSize: '0.8rem', color: COLORS.textMuted }}>"What Python does"</div>
            </div>

            <ArrowRight size={24} color={COLORS.textMuted} style={{ flexShrink: 0 }} />

            <div style={{ flex: '1 1 150px', background: COLORS.cardSecondary, border: `1px solid ${COLORS.green}`, borderRadius: '16px', padding: '24px', textAlign: 'center', position: 'relative', overflow: 'hidden' }}>
              <div style={{ position: 'absolute', top: 0, left: 0, right: 0, height: '4px', background: COLORS.green }}></div>
              <div style={{ fontSize: '0.75rem', fontWeight: 900, color: COLORS.green, letterSpacing: '1px', marginBottom: '12px' }}>RESULT</div>
              <div style={{ fontSize: '2rem', fontWeight: 900, color: COLORS.textPrimary, fontFamily: '"JetBrains Mono", monospace', marginBottom: '8px' }}>23</div>
              <div style={{ fontSize: '0.8rem', color: COLORS.textMuted }}>"What Python produces"</div>
            </div>

          </div>
        </div>
      </div>
    </div>
  );
};
"""

start_value = """
const StartWithValue = () => {
  return (
    <div style={{ marginBottom: '80px' }}>
      <h2 style={{ fontSize: '2rem', fontWeight: 900, letterSpacing: '-0.5px', marginBottom: '16px', textAlign: 'center', color: COLORS.textPrimary }}>Start With a Value</h2>
      <p style={{ fontSize: '1.1rem', color: COLORS.textMuted, textAlign: 'center', marginBottom: '8px' }}>
        Before we give data a name, Python is already dealing with a value.
      </p>
      <p style={{ fontSize: '1.2rem', color: COLORS.textSecondary, textAlign: 'center', marginBottom: '40px', fontWeight: 500 }}>
        "A value is the actual piece of data your program is working with."
      </p>
      
      <div style={{ display: 'flex', gap: '24px', flexWrap: 'wrap', marginBottom: '40px' }}>
        <div style={{ flex: 1, minWidth: '300px', background: COLORS.card, borderRadius: '24px', border: `1px solid ${COLORS.border}`, padding: '40px' }}>
          <div style={{ fontSize: '0.75rem', fontWeight: 900, color: COLORS.textMuted, letterSpacing: '1px', marginBottom: '24px' }}>PYTHON TERMINAL</div>
          <div style={{ fontFamily: '"JetBrains Mono", monospace', fontSize: '1.2rem', background: '#000', padding: '24px', borderRadius: '12px', border: `1px solid ${COLORS.border}` }}>
            <div><span style={{ color: COLORS.textMuted }}>&gt;&gt;&gt;</span> <span style={{ color: '#b5cea8' }}>22</span></div>
            <div style={{ color: COLORS.textSecondary, marginTop: '8px' }}>22</div>
          </div>
          <p style={{ color: COLORS.textSecondary, lineHeight: 1.6, marginTop: '24px' }}>
            22 is a value representing a whole number.
          </p>
        </div>

        <div style={{ flex: 1, minWidth: '300px', background: COLORS.cardSecondary, borderRadius: '24px', border: `1px solid ${COLORS.border}`, display: 'flex', alignItems: 'center', justifyContent: 'center', padding: '40px' }}>
          <div style={{ width: '200px', height: '200px', background: 'linear-gradient(135deg, #1e3a8a, #1e40af)', borderRadius: '24px', border: `1px solid ${COLORS.blue}`, display: 'flex', flexDirection: 'column', alignItems: 'center', justifyContent: 'center', boxShadow: '0 20px 40px rgba(0,0,0,0.4)' }}>
            <div style={{ fontSize: '0.8rem', fontWeight: 900, color: '#93c5fd', letterSpacing: '2px', marginBottom: '16px' }}>VALUE</div>
            <div style={{ fontSize: '4rem', fontWeight: 900, color: '#fff', fontFamily: '"JetBrains Mono", monospace', lineHeight: 1 }}>22</div>
            <div style={{ fontSize: '0.9rem', color: '#93c5fd', marginTop: '16px' }}>integer value</div>
          </div>
        </div>
      </div>

      <div style={{ display: 'flex', gap: '24px', flexWrap: 'wrap' }}>
        <div style={{ flex: 1, minWidth: '300px', background: COLORS.card, borderRadius: '24px', border: `1px solid ${COLORS.border}`, padding: '40px' }}>
          <div style={{ fontSize: '0.75rem', fontWeight: 900, color: COLORS.textMuted, letterSpacing: '1px', marginBottom: '24px' }}>PYTHON TERMINAL</div>
          <div style={{ fontFamily: '"JetBrains Mono", monospace', fontSize: '1.2rem', background: '#000', padding: '24px', borderRadius: '12px', border: `1px solid ${COLORS.border}` }}>
            <div><span style={{ color: COLORS.textMuted }}>&gt;&gt;&gt;</span> <span style={{ color: '#ce9178' }}>"hello"</span></div>
            <div style={{ color: '#ce9178', marginTop: '8px' }}>"hello"</div>
          </div>
          <p style={{ color: COLORS.textSecondary, lineHeight: 1.6, marginTop: '24px' }}>
            "hello" is a value representing text.
          </p>
        </div>

        <div style={{ flex: 1, minWidth: '300px', background: COLORS.cardSecondary, borderRadius: '24px', border: `1px solid ${COLORS.border}`, display: 'flex', alignItems: 'center', justifyContent: 'center', padding: '40px' }}>
          <div style={{ width: '200px', height: '200px', background: 'linear-gradient(135deg, #78350f, #92400e)', borderRadius: '24px', border: `1px solid ${COLORS.yellow}`, display: 'flex', flexDirection: 'column', alignItems: 'center', justifyContent: 'center', boxShadow: '0 20px 40px rgba(0,0,0,0.4)' }}>
            <div style={{ fontSize: '0.8rem', fontWeight: 900, color: '#fcd34d', letterSpacing: '2px', marginBottom: '16px' }}>VALUE</div>
            <div style={{ fontSize: '2.5rem', fontWeight: 900, color: '#fff', fontFamily: '"JetBrains Mono", monospace', lineHeight: 1 }}>"hello"</div>
            <div style={{ fontSize: '0.9rem', color: '#fcd34d', marginTop: '16px' }}>text</div>
          </div>
        </div>
      </div>
      <p style={{ textAlign: 'center', color: COLORS.textMuted, marginTop: '24px' }}>
        Values can represent numbers, text, truth values and many other kinds of data.
      </p>
    </div>
  );
};
"""

giving_name = """
const GivingAName = () => {
  const [step, setStep] = useState(1);
  const [interactiveAge, setInteractiveAge] = useState(22);

  useEffect(() => {
    const timer = setInterval(() => {
      setStep(s => s >= 4 ? 1 : s + 1);
    }, 2500);
    return () => clearInterval(timer);
  }, []);

  return (
    <div style={{ marginBottom: '80px' }}>
      <h2 style={{ fontSize: '2rem', fontWeight: 900, letterSpacing: '-0.5px', marginBottom: '16px', textAlign: 'center', color: COLORS.textPrimary }}>Giving It a Name</h2>
      <p style={{ fontSize: '1.2rem', color: COLORS.textSecondary, textAlign: 'center', marginBottom: '40px', fontWeight: 500, maxWidth: '800px', margin: '0 auto 40px' }}>
        "Typing the value directly works, but programs often need to use the same value again. A name lets us refer to it."
      </p>

      {/* Decomposition */}
      <div style={{ background: COLORS.card, borderRadius: '24px', border: `1px solid ${COLORS.border}`, padding: '60px 40px', marginBottom: '40px' }}>
        <div style={{ display: 'flex', justifyContent: 'center', alignItems: 'center', fontFamily: '"JetBrains Mono", monospace', fontSize: '3rem', fontWeight: 900, marginBottom: '40px' }}>
          <span style={{ color: COLORS.purple }}>age</span>
          <span style={{ color: COLORS.textMuted, margin: '0 30px' }}>=</span>
          <span style={{ color: COLORS.blue }}>22</span>
        </div>
        
        <div style={{ position: 'relative', height: '150px', display: 'flex', justifyContent: 'center' }}>
          <div style={{ position: 'absolute', left: 'calc(50% - 100px)', display: 'flex', flexDirection: 'column', alignItems: 'center' }}>
            <div style={{ width: '2px', height: '40px', background: COLORS.border }}></div>
            <div style={{ marginTop: '12px', color: COLORS.purple, fontWeight: 900, letterSpacing: '1px' }}>NAME</div>
          </div>
          
          <div style={{ position: 'absolute', left: 'calc(50% + 100px)', display: 'flex', flexDirection: 'column', alignItems: 'center' }}>
            <div style={{ width: '2px', height: '40px', background: COLORS.border }}></div>
            <div style={{ marginTop: '12px', color: COLORS.blue, fontWeight: 900, letterSpacing: '1px' }}>VALUE</div>
          </div>

          <div style={{ position: 'absolute', top: '100px', width: '300px', height: '30px', border: `2px dashed ${COLORS.textMuted}`, borderTop: 'none', borderBottomLeftRadius: '16px', borderBottomRightRadius: '16px', display: 'flex', justifyContent: 'center', alignItems: 'flex-end' }}>
            <div style={{ background: COLORS.card, padding: '0 16px', transform: 'translateY(50%)', color: COLORS.textMuted, fontWeight: 700, fontSize: '0.9rem' }}>
              refers to
            </div>
          </div>
        </div>

        <div style={{ textAlign: 'center', marginTop: '40px' }}>
          <div style={{ display: 'inline-block', background: 'rgba(255,255,255,0.05)', border: `1px solid ${COLORS.border}`, padding: '4px 12px', borderRadius: '8px', color: COLORS.textMuted, fontSize: '0.8rem', fontWeight: 900, letterSpacing: '1px', marginBottom: '16px' }}>ASSIGNMENT</div>
          <p style={{ color: COLORS.textSecondary, fontSize: '1.1rem' }}>The = sign assigns the value on the right to the name on the left.</p>
          <p style={{ color: COLORS.textPrimary, fontSize: '1.2rem', fontWeight: 700, marginTop: '24px', background: 'rgba(168,85,247,0.1)', border: `1px solid rgba(168,85,247,0.2)`, padding: '16px', borderRadius: '12px', display: 'inline-block' }}>
            <code style={{ color: COLORS.purple }}>age</code> is the name we use to refer to the value <code style={{ color: COLORS.blue }}>22</code>.
          </p>
        </div>
      </div>

      {/* Animation Sequence */}
      <div style={{ background: COLORS.cardSecondary, borderRadius: '24px', border: `1px solid ${COLORS.border}`, padding: '40px' }}>
        <h3 style={{ textAlign: 'center', color: COLORS.textPrimary, marginBottom: '40px' }}>How Assignment Works</h3>
        <div style={{ display: 'flex', alignItems: 'center', justifyContent: 'center', gap: '32px', height: '200px' }}>
          
          <div style={{ flex: 1, maxWidth: '250px', textAlign: 'center' }}>
            <div style={{ color: COLORS.purple, fontSize: '0.8rem', fontWeight: 900, marginBottom: '16px' }}>STEP 0{step}</div>
            <div style={{ color: COLORS.textSecondary, height: '40px' }}>
              {step === 1 && "Python evaluates the value on the right"}
              {step === 2 && "Python associates the name with the value"}
              {step === 3 && "Now we can use the name in code"}
              {step === 4 && "Python automatically gets the associated value"}
            </div>
          </div>

          <div style={{ display: 'flex', alignItems: 'center', gap: '40px', background: COLORS.card, padding: '32px', borderRadius: '24px', border: `1px solid ${COLORS.border}` }}>
            
            <motion.div animate={{ opacity: step >= 2 ? 1 : 0, scale: step >= 2 ? 1 : 0.8 }} style={{ display: 'flex', flexDirection: 'column', alignItems: 'center', gap: '16px' }}>
              <div style={{ fontSize: '0.8rem', color: COLORS.purple, fontWeight: 900, letterSpacing: '1px' }}>NAME</div>
              <div style={{ background: 'rgba(168,85,247,0.1)', border: `1px solid ${COLORS.purple}`, padding: '16px 24px', borderRadius: '12px', color: COLORS.textPrimary, fontFamily: '"JetBrains Mono", monospace', fontSize: '1.5rem', fontWeight: 900 }}>age</div>
            </motion.div>

            <div style={{ position: 'relative', width: '100px', height: '2px', background: COLORS.border }}>
              <AnimatePresence>
                {step >= 2 && (
                  <motion.div initial={{ width: 0 }} animate={{ width: '100%' }} exit={{ opacity: 0 }} style={{ position: 'absolute', top: 0, left: 0, height: '100%', background: COLORS.purple, display: 'flex', alignItems: 'center', justifyContent: 'flex-end' }}>
                    <div style={{ width: 0, height: 0, borderTop: '6px solid transparent', borderBottom: '6px solid transparent', borderLeft: `8px solid ${COLORS.purple}`, transform: 'translateX(4px)' }} />
                  </motion.div>
                )}
              </AnimatePresence>
            </div>

            <motion.div animate={{ opacity: step >= 1 ? 1 : 0.5, scale: step === 1 || step === 4 ? 1.1 : 1 }} style={{ display: 'flex', flexDirection: 'column', alignItems: 'center', gap: '16px' }}>
              <div style={{ fontSize: '0.8rem', color: COLORS.blue, fontWeight: 900, letterSpacing: '1px' }}>VALUE</div>
              <div style={{ background: '#1e3a8a', border: `1px solid ${COLORS.blue}`, padding: '24px', borderRadius: '16px', color: '#fff', fontFamily: '"JetBrains Mono", monospace', fontSize: '2rem', fontWeight: 900 }}>22</div>
            </motion.div>

          </div>

        </div>
      </div>

      {/* Name vs Value */}
      <div style={{ marginTop: '80px' }}>
        <h2 style={{ fontSize: '2rem', fontWeight: 900, letterSpacing: '-0.5px', marginBottom: '16px', textAlign: 'center', color: COLORS.textPrimary }}>A Name Is Not the Value</h2>
        <p style={{ fontSize: '1.2rem', color: COLORS.textSecondary, textAlign: 'center', marginBottom: '40px', fontWeight: 500 }}>
          "When Python sees a name, it looks up the value associated with it."
        </p>
        
        <div style={{ background: COLORS.card, borderRadius: '24px', border: `1px solid ${COLORS.border}`, padding: '60px 40px', display: 'flex', flexDirection: 'column', alignItems: 'center' }}>
          
          <div style={{ display: 'flex', alignItems: 'center', gap: '60px', marginBottom: '40px' }}>
            <div style={{ textAlign: 'center' }}>
              <div style={{ color: COLORS.purple, fontSize: '0.9rem', fontWeight: 900, letterSpacing: '2px', marginBottom: '16px' }}>NAME</div>
              <div style={{ fontSize: '2.5rem', color: COLORS.textPrimary, fontFamily: '"JetBrains Mono", monospace', fontWeight: 900 }}>age</div>
            </div>

            <div style={{ position: 'relative', width: '150px' }}>
              <div style={{ height: '4px', background: COLORS.purple, width: '100%' }}></div>
              <div style={{ position: 'absolute', right: '-4px', top: '-6px', width: 0, height: 0, borderTop: '8px solid transparent', borderBottom: '8px solid transparent', borderLeft: `12px solid ${COLORS.purple}` }}></div>
            </div>

            <div style={{ textAlign: 'center' }}>
              <div style={{ color: COLORS.blue, fontSize: '0.9rem', fontWeight: 900, letterSpacing: '2px', marginBottom: '16px' }}>VALUE</div>
              <div style={{ fontSize: '3rem', color: '#fff', background: '#1e3a8a', padding: '16px 32px', borderRadius: '16px', fontFamily: '"JetBrains Mono", monospace', fontWeight: 900 }}>
                {interactiveAge}
              </div>
            </div>
          </div>

          <div style={{ background: '#000', padding: '24px', borderRadius: '12px', border: `1px solid ${COLORS.border}`, width: '100%', maxWidth: '500px', marginBottom: '32px' }}>
            <div style={{ fontFamily: '"JetBrains Mono", monospace', color: COLORS.textPrimary, fontSize: '1.2rem' }}>
              <span style={{ color: '#dcdcaa' }}>print</span>(<span style={{ color: '#9cdcfe' }}>age</span>)
            </div>
            <div style={{ color: COLORS.textMuted, marginTop: '12px', fontSize: '1.1rem' }}>
              <ArrowDown size={16} />
            </div>
            <div style={{ color: COLORS.textSecondary, marginTop: '8px', fontSize: '1.2rem', fontFamily: '"JetBrains Mono", monospace' }}>
              {interactiveAge}
            </div>
          </div>

          <div style={{ display: 'flex', gap: '16px' }}>
            <button 
              onClick={() => setInteractiveAge(22)}
              style={{ background: interactiveAge === 22 ? 'rgba(168,85,247,0.2)' : 'transparent', border: `1px solid ${COLORS.purple}`, padding: '12px 24px', borderRadius: '8px', color: COLORS.textPrimary, cursor: 'pointer', fontWeight: 700 }}
            >
              Run: age = 22
            </button>
            <button 
              onClick={() => setInteractiveAge(25)}
              style={{ background: interactiveAge === 25 ? 'rgba(168,85,247,0.2)' : 'transparent', border: `1px solid ${COLORS.purple}`, padding: '12px 24px', borderRadius: '8px', color: COLORS.textPrimary, cursor: 'pointer', fontWeight: 700 }}
            >
              Run: age = 25
            </button>
          </div>
          
          <p style={{ color: COLORS.textSecondary, marginTop: '32px', fontSize: '1.1rem' }}>
            The name stays the same. The value associated with it can change.
          </p>

        </div>
      </div>

    </div>
  );
};
"""

types_section = """
const TypesSection = () => {
  return (
    <div style={{ marginBottom: '80px' }}>
      <h2 style={{ fontSize: '2rem', fontWeight: 900, letterSpacing: '-0.5px', marginBottom: '16px', textAlign: 'center', color: COLORS.textPrimary }}>Types Tell Python What Kind of Value It Is</h2>
      <p style={{ fontSize: '1.2rem', color: COLORS.textSecondary, textAlign: 'center', marginBottom: '40px', fontWeight: 500 }}>
        "A type describes what kind of value Python is working with."
      </p>

      {/* 4 Core Types Grid */}
      <div style={{ display: 'grid', gridTemplateColumns: 'repeat(auto-fit, minmax(400px, 1fr))', gap: '24px', marginBottom: '80px' }}>
        
        <div style={{ background: COLORS.card, borderRadius: '24px', border: `1px solid ${COLORS.border}`, padding: '40px', position: 'relative', overflow: 'hidden' }}>
          <div style={{ position: 'absolute', top: 0, left: 0, right: 0, height: '4px', background: COLORS.blue }}></div>
          <div style={{ display: 'flex', justifyContent: 'space-between', alignItems: 'flex-start', marginBottom: '32px' }}>
            <div>
              <div style={{ color: COLORS.textMuted, fontSize: '0.75rem', fontWeight: 900, letterSpacing: '1px', marginBottom: '8px' }}>VALUE</div>
              <div style={{ fontSize: '3rem', fontWeight: 900, color: '#fff', fontFamily: '"JetBrains Mono", monospace' }}>22</div>
            </div>
            <div style={{ textAlign: 'right' }}>
              <div style={{ color: COLORS.green, fontSize: '0.75rem', fontWeight: 900, letterSpacing: '1px', marginBottom: '8px' }}>TYPE</div>
              <div style={{ background: 'rgba(16,185,129,0.1)', border: `1px solid rgba(16,185,129,0.3)`, color: COLORS.green, padding: '8px 16px', borderRadius: '12px', fontSize: '1.2rem', fontWeight: 900, fontFamily: '"JetBrains Mono", monospace' }}>int</div>
            </div>
          </div>
          <div style={{ background: COLORS.cardSecondary, padding: '16px', borderRadius: '12px', border: `1px solid ${COLORS.border}` }}>
            <div style={{ color: COLORS.textMuted, fontSize: '0.75rem', fontWeight: 900, letterSpacing: '1px', marginBottom: '4px' }}>MEANING</div>
            <div style={{ color: COLORS.textPrimary, fontWeight: 700, marginBottom: '16px' }}>Whole number</div>
            <code style={{ background: '#000', padding: '8px 12px', borderRadius: '8px', color: '#9cdcfe', fontFamily: '"JetBrains Mono", monospace', display: 'block' }}>age = <span style={{color: '#b5cea8'}}>22</span></code>
          </div>
        </div>

        <div style={{ background: COLORS.card, borderRadius: '24px', border: `1px solid ${COLORS.border}`, padding: '40px', position: 'relative', overflow: 'hidden' }}>
          <div style={{ position: 'absolute', top: 0, left: 0, right: 0, height: '4px', background: '#06b6d4' }}></div>
          <div style={{ display: 'flex', justifyContent: 'space-between', alignItems: 'flex-start', marginBottom: '32px' }}>
            <div>
              <div style={{ color: COLORS.textMuted, fontSize: '0.75rem', fontWeight: 900, letterSpacing: '1px', marginBottom: '8px' }}>VALUE</div>
              <div style={{ fontSize: '3rem', fontWeight: 900, color: '#fff', fontFamily: '"JetBrains Mono", monospace' }}>22.5</div>
            </div>
            <div style={{ textAlign: 'right' }}>
              <div style={{ color: COLORS.green, fontSize: '0.75rem', fontWeight: 900, letterSpacing: '1px', marginBottom: '8px' }}>TYPE</div>
              <div style={{ background: 'rgba(16,185,129,0.1)', border: `1px solid rgba(16,185,129,0.3)`, color: COLORS.green, padding: '8px 16px', borderRadius: '12px', fontSize: '1.2rem', fontWeight: 900, fontFamily: '"JetBrains Mono", monospace' }}>float</div>
            </div>
          </div>
          <div style={{ background: COLORS.cardSecondary, padding: '16px', borderRadius: '12px', border: `1px solid ${COLORS.border}` }}>
            <div style={{ color: COLORS.textMuted, fontSize: '0.75rem', fontWeight: 900, letterSpacing: '1px', marginBottom: '4px' }}>MEANING</div>
            <div style={{ color: COLORS.textPrimary, fontWeight: 700, marginBottom: '16px' }}>Decimal number</div>
            <code style={{ background: '#000', padding: '8px 12px', borderRadius: '8px', color: '#9cdcfe', fontFamily: '"JetBrains Mono", monospace', display: 'block' }}>price = <span style={{color: '#b5cea8'}}>22.5</span></code>
          </div>
        </div>

        <div style={{ background: COLORS.card, borderRadius: '24px', border: `1px solid ${COLORS.border}`, padding: '40px', position: 'relative', overflow: 'hidden' }}>
          <div style={{ position: 'absolute', top: 0, left: 0, right: 0, height: '4px', background: COLORS.yellow }}></div>
          <div style={{ display: 'flex', justifyContent: 'space-between', alignItems: 'flex-start', marginBottom: '32px' }}>
            <div>
              <div style={{ color: COLORS.textMuted, fontSize: '0.75rem', fontWeight: 900, letterSpacing: '1px', marginBottom: '8px' }}>VALUE</div>
              <div style={{ fontSize: '3rem', fontWeight: 900, color: '#fcd34d', fontFamily: '"JetBrains Mono", monospace' }}>"22"</div>
            </div>
            <div style={{ textAlign: 'right' }}>
              <div style={{ color: COLORS.green, fontSize: '0.75rem', fontWeight: 900, letterSpacing: '1px', marginBottom: '8px' }}>TYPE</div>
              <div style={{ background: 'rgba(16,185,129,0.1)', border: `1px solid rgba(16,185,129,0.3)`, color: COLORS.green, padding: '8px 16px', borderRadius: '12px', fontSize: '1.2rem', fontWeight: 900, fontFamily: '"JetBrains Mono", monospace' }}>str</div>
            </div>
          </div>
          <div style={{ background: COLORS.cardSecondary, padding: '16px', borderRadius: '12px', border: `1px solid ${COLORS.border}` }}>
            <div style={{ color: COLORS.textMuted, fontSize: '0.75rem', fontWeight: 900, letterSpacing: '1px', marginBottom: '4px' }}>MEANING</div>
            <div style={{ color: COLORS.textPrimary, fontWeight: 700, marginBottom: '16px' }}>Text</div>
            <code style={{ background: '#000', padding: '8px 12px', borderRadius: '8px', color: '#9cdcfe', fontFamily: '"JetBrains Mono", monospace', display: 'block' }}>code = <span style={{color: '#ce9178'}}>"22"</span></code>
          </div>
        </div>

        <div style={{ background: COLORS.card, borderRadius: '24px', border: `1px solid ${COLORS.border}`, padding: '40px', position: 'relative', overflow: 'hidden' }}>
          <div style={{ position: 'absolute', top: 0, left: 0, right: 0, height: '4px', background: COLORS.purple }}></div>
          <div style={{ display: 'flex', justifyContent: 'space-between', alignItems: 'flex-start', marginBottom: '32px' }}>
            <div>
              <div style={{ color: COLORS.textMuted, fontSize: '0.75rem', fontWeight: 900, letterSpacing: '1px', marginBottom: '8px' }}>VALUE</div>
              <div style={{ fontSize: '3rem', fontWeight: 900, color: COLORS.purple, fontFamily: '"JetBrains Mono", monospace' }}>True</div>
            </div>
            <div style={{ textAlign: 'right' }}>
              <div style={{ color: COLORS.green, fontSize: '0.75rem', fontWeight: 900, letterSpacing: '1px', marginBottom: '8px' }}>TYPE</div>
              <div style={{ background: 'rgba(16,185,129,0.1)', border: `1px solid rgba(16,185,129,0.3)`, color: COLORS.green, padding: '8px 16px', borderRadius: '12px', fontSize: '1.2rem', fontWeight: 900, fontFamily: '"JetBrains Mono", monospace' }}>bool</div>
            </div>
          </div>
          <div style={{ background: COLORS.cardSecondary, padding: '16px', borderRadius: '12px', border: `1px solid ${COLORS.border}` }}>
            <div style={{ color: COLORS.textMuted, fontSize: '0.75rem', fontWeight: 900, letterSpacing: '1px', marginBottom: '4px' }}>MEANING</div>
            <div style={{ color: COLORS.textPrimary, fontWeight: 700, marginBottom: '16px' }}>True / False value</div>
            <code style={{ background: '#000', padding: '8px 12px', borderRadius: '8px', color: '#9cdcfe', fontFamily: '"JetBrains Mono", monospace', display: 'block' }}>is_ready = <span style={{color: '#569cd6'}}>True</span></code>
          </div>
        </div>

      </div>

      {/* Confusion Section */}
      <h2 style={{ fontSize: '2rem', fontWeight: 900, letterSpacing: '-0.5px', marginBottom: '40px', textAlign: 'center', color: COLORS.textPrimary }}>22 and "22" Look Similar. Python Does Not Treat Them the Same.</h2>
      
      <div style={{ background: COLORS.card, borderRadius: '24px', border: `1px solid ${COLORS.border}`, padding: '40px', display: 'flex', flexDirection: 'column', alignItems: 'center' }}>
        
        <div style={{ display: 'flex', gap: '40px', alignItems: 'center', flexWrap: 'wrap', justifyContent: 'center' }}>
          
          <div style={{ width: '250px', background: COLORS.cardSecondary, border: `1px solid ${COLORS.blue}`, borderRadius: '20px', padding: '32px', textAlign: 'center' }}>
            <div style={{ fontSize: '4rem', fontWeight: 900, color: '#fff', fontFamily: '"JetBrains Mono", monospace', marginBottom: '16px' }}>22</div>
            <div style={{ background: 'rgba(16,185,129,0.1)', color: COLORS.green, padding: '4px 12px', borderRadius: '8px', fontWeight: 900, display: 'inline-block', marginBottom: '8px' }}>int</div>
            <div style={{ color: COLORS.textMuted, fontWeight: 700, letterSpacing: '1px' }}>NUMBER</div>
          </div>

          <div style={{ background: 'rgba(239,68,68,0.1)', border: `1px solid rgba(239,68,68,0.3)`, color: COLORS.red, padding: '12px 24px', borderRadius: '12px', fontWeight: 900, letterSpacing: '1px' }}>
            NOT THE SAME TYPE
          </div>

          <div style={{ width: '250px', background: COLORS.cardSecondary, border: `1px solid ${COLORS.yellow}`, borderRadius: '20px', padding: '32px', textAlign: 'center' }}>
            <div style={{ fontSize: '4rem', fontWeight: 900, color: '#fcd34d', fontFamily: '"JetBrains Mono", monospace', marginBottom: '16px' }}>"22"</div>
            <div style={{ background: 'rgba(16,185,129,0.1)', color: COLORS.green, padding: '4px 12px', borderRadius: '8px', fontWeight: 900, display: 'inline-block', marginBottom: '8px' }}>str</div>
            <div style={{ color: COLORS.textMuted, fontWeight: 700, letterSpacing: '1px' }}>TEXT</div>
          </div>

        </div>

        <div style={{ width: '100%', height: '1px', background: COLORS.border, margin: '40px 0' }}></div>

        <div style={{ display: 'flex', gap: '24px', width: '100%', flexWrap: 'wrap' }}>
          
          <div style={{ flex: 1, background: '#000', padding: '24px', borderRadius: '16px', border: `1px solid ${COLORS.border}`, textAlign: 'center' }}>
            <div style={{ fontFamily: '"JetBrains Mono", monospace', color: COLORS.textPrimary, fontSize: '1.2rem', marginBottom: '16px' }}><span style={{color: '#b5cea8'}}>22</span> + <span style={{color: '#b5cea8'}}>5</span></div>
            <ArrowDown size={20} color={COLORS.textMuted} style={{ margin: '0 auto 16px' }} />
            <div style={{ fontFamily: '"JetBrains Mono", monospace', color: COLORS.green, fontSize: '1.5rem', fontWeight: 900 }}>27</div>
          </div>

          <div style={{ flex: 1, background: '#000', padding: '24px', borderRadius: '16px', border: `1px solid ${COLORS.border}`, textAlign: 'center' }}>
            <div style={{ fontFamily: '"JetBrains Mono", monospace', color: COLORS.textPrimary, fontSize: '1.2rem', marginBottom: '16px' }}><span style={{color: '#ce9178'}}>"22"</span> + <span style={{color: '#ce9178'}}>"5"</span></div>
            <ArrowDown size={20} color={COLORS.textMuted} style={{ margin: '0 auto 16px' }} />
            <div style={{ fontFamily: '"JetBrains Mono", monospace', color: COLORS.yellow, fontSize: '1.5rem', fontWeight: 900 }}>"225"</div>
          </div>

          <div style={{ flex: 1, background: '#000', padding: '24px', borderRadius: '16px', border: `1px solid ${COLORS.border}`, textAlign: 'center' }}>
            <div style={{ fontFamily: '"JetBrains Mono", monospace', color: COLORS.textPrimary, fontSize: '1.2rem', marginBottom: '16px' }}><span style={{color: '#ce9178'}}>"22"</span> + <span style={{color: '#b5cea8'}}>5</span></div>
            <ArrowDown size={20} color={COLORS.textMuted} style={{ margin: '0 auto 16px' }} />
            <div style={{ fontFamily: '"JetBrains Mono", monospace', color: COLORS.red, fontSize: '1.2rem', fontWeight: 900 }}>TypeError</div>
          </div>

        </div>
        
        <p style={{ color: COLORS.textSecondary, marginTop: '32px', textAlign: 'center', maxWidth: '600px', fontSize: '1.1rem' }}>
          This visually explains why types matter. Operations depend entirely on the type.
        </p>

      </div>
    </div>
  );
};
"""

inspector = """
const TypeInspector = () => {
  const [inspected, setInspected] = useState<string | null>(null);

  const getTypeData = (id: string) => {
    switch(id) {
      case '22': return { val: '22', type: "<class 'int'>", meaning: "Whole number", color: COLORS.blue };
      case '22.5': return { val: '22.5', type: "<class 'float'>", meaning: "Decimal number", color: '#06b6d4' };
      case 'str22': return { val: '"22"', type: "<class 'str'>", meaning: "Text", color: COLORS.yellow };
      case 'True': return { val: 'True', type: "<class 'bool'>", meaning: "True / False value", color: COLORS.purple };
      default: return null;
    }
  };

  const data = inspected ? getTypeData(inspected) : null;

  return (
    <div style={{ marginBottom: '80px' }}>
      <h2 style={{ fontSize: '2rem', fontWeight: 900, letterSpacing: '-0.5px', marginBottom: '16px', textAlign: 'center', color: COLORS.textPrimary }}>Ask Python Instead of Guessing</h2>
      <p style={{ fontSize: '1.2rem', color: COLORS.textSecondary, textAlign: 'center', marginBottom: '40px', fontWeight: 500 }}>
        "When you're unsure about a value, Python can tell you its type using <code style={{color: COLORS.purple}}>type()</code>."
      </p>

      <div style={{ display: 'flex', gap: '32px', flexWrap: 'wrap' }}>
        
        <div style={{ flex: 1, minWidth: '300px', background: COLORS.card, borderRadius: '24px', border: `1px solid ${COLORS.border}`, padding: '40px' }}>
          <h3 style={{ color: COLORS.textPrimary, marginBottom: '24px', fontSize: '1.2rem' }}>Type Inspector</h3>
          
          <div style={{ display: 'flex', flexDirection: 'column', gap: '16px' }}>
            {['22', '22.5', 'str22', 'True'].map(id => (
              <div key={id} style={{ display: 'flex', justifyContent: 'space-between', alignItems: 'center', background: '#000', padding: '16px', borderRadius: '12px', border: `1px solid ${COLORS.border}` }}>
                <div style={{ fontFamily: '"JetBrains Mono", monospace', color: COLORS.textPrimary }}>
                  value = {id === 'str22' ? <span style={{color: '#ce9178'}}>"22"</span> : <span style={{color: id==='True'?'#569cd6':'#b5cea8'}}>{id}</span>}
                </div>
                <button 
                  onClick={() => setInspected(id)}
                  style={{ background: 'rgba(59,130,246,0.1)', color: COLORS.blue, border: `1px solid rgba(59,130,246,0.3)`, padding: '8px 16px', borderRadius: '8px', cursor: 'pointer', fontWeight: 700 }}
                >
                  Inspect
                </button>
              </div>
            ))}
          </div>
        </div>

        <div style={{ flex: 1, minWidth: '300px', background: COLORS.cardSecondary, borderRadius: '24px', border: `1px solid ${COLORS.border}`, padding: '40px', display: 'flex', alignItems: 'center', justifyContent: 'center' }}>
          {data ? (
            <motion.div initial={{ opacity: 0, scale: 0.9 }} animate={{ opacity: 1, scale: 1 }} key={inspected} style={{ width: '100%', textAlign: 'center' }}>
              <div style={{ color: COLORS.textMuted, fontSize: '0.8rem', fontWeight: 900, letterSpacing: '1px', marginBottom: '8px' }}>VALUE</div>
              <div style={{ fontSize: '3rem', fontWeight: 900, color: data.color, fontFamily: '"JetBrains Mono", monospace', marginBottom: '32px' }}>{data.val}</div>
              
              <div style={{ color: COLORS.green, fontSize: '0.8rem', fontWeight: 900, letterSpacing: '1px', marginBottom: '8px' }}>TYPE</div>
              <div style={{ background: '#000', padding: '16px', borderRadius: '12px', color: COLORS.green, fontFamily: '"JetBrains Mono", monospace', fontSize: '1.2rem', marginBottom: '32px', display: 'inline-block' }}>
                {data.type}
              </div>

              <div style={{ color: COLORS.textMuted, fontSize: '0.8rem', fontWeight: 900, letterSpacing: '1px', marginBottom: '8px' }}>MEANING</div>
              <div style={{ color: COLORS.textPrimary, fontSize: '1.2rem', fontWeight: 700 }}>{data.meaning}</div>
            </motion.div>
          ) : (
            <div style={{ color: COLORS.textMuted, textAlign: 'center' }}>
              <div style={{ marginTop: '16px' }}>Click Inspect to see what Python thinks.</div>
            </div>
          )}
        </div>

      </div>
    </div>
  );
};
"""

trace_calculation = """
const TraceCalculation = () => {
  return (
    <div style={{ marginBottom: '80px', position: 'relative' }}>
      {/* Background ambient glow */}
      <div style={{ position: 'absolute', top: '20%', left: '50%', transform: 'translate(-50%, -50%)', width: '300px', height: '800px', background: 'linear-gradient(180deg, rgba(168, 85, 247, 0.05) 0%, rgba(59, 130, 246, 0.05) 100%)', filter: 'blur(60px)', zIndex: 0, pointerEvents: 'none' }} />
      
      <h2 style={{ fontSize: '2rem', fontWeight: 900, letterSpacing: '-0.5px', marginBottom: '16px', textAlign: 'center', color: COLORS.textPrimary, position: 'relative', zIndex: 1 }}>Trace One Python Calculation</h2>
      <p style={{ fontSize: '1.2rem', color: COLORS.textSecondary, textAlign: 'center', marginBottom: '40px', fontWeight: 500, position: 'relative', zIndex: 1 }}>
        See exactly where 22 becomes 23.
      </p>

      <div style={{ background: COLORS.card, borderRadius: '24px', border: `1px solid ${COLORS.border}`, padding: '40px', display: 'flex', flexDirection: 'column', alignItems: 'center', position: 'relative', zIndex: 1 }}>
        
        <div style={{ fontFamily: '"JetBrains Mono", monospace', fontSize: '1.2rem', background: '#000', padding: '24px', borderRadius: '12px', border: `1px solid ${COLORS.border}`, marginBottom: '60px' }}>
          <div><span style={{ color: '#9cdcfe' }}>age</span> <span style={{ color: '#d4d4d4' }}>=</span> <span style={{ color: '#b5cea8' }}>22</span></div>
          <div><span style={{ color: '#9cdcfe' }}>result</span> <span style={{ color: '#d4d4d4' }}>=</span> <span style={{ color: '#9cdcfe' }}>age</span> <span style={{ color: '#d4d4d4' }}>+</span> <span style={{ color: '#b5cea8' }}>1</span></div>
        </div>

        <div style={{ display: 'flex', flexDirection: 'column', alignItems: 'center', gap: '16px', position: 'relative' }}>
          
          {/* Connecting Line */}
          <div style={{ position: 'absolute', top: 0, bottom: 0, left: '50%', width: '2px', background: `linear-gradient(to bottom, ${COLORS.blue}, ${COLORS.purple}, ${COLORS.green}, ${COLORS.yellow}, ${COLORS.blue})`, transform: 'translateX(-50%)', zIndex: 0, opacity: 0.5 }}></div>

          <div style={{ background: COLORS.cardSecondary, border: `1px solid ${COLORS.blue}`, padding: '16px 32px', borderRadius: '16px', zIndex: 1, textAlign: 'center', minWidth: '200px' }}>
            <div style={{ color: COLORS.blue, fontSize: '0.75rem', fontWeight: 900, letterSpacing: '1px', marginBottom: '4px' }}>INPUT VALUE</div>
            <div style={{ fontSize: '2rem', color: '#fff', fontFamily: '"JetBrains Mono", monospace', fontWeight: 900 }}>22</div>
          </div>
          
          <div style={{ background: COLORS.card, padding: '4px', zIndex: 1 }}><ArrowDown color={COLORS.textMuted} /></div>

          <div style={{ background: COLORS.cardSecondary, border: `1px solid ${COLORS.purple}`, padding: '16px 32px', borderRadius: '16px', zIndex: 1, textAlign: 'center', minWidth: '200px' }}>
            <div style={{ color: COLORS.purple, fontSize: '0.75rem', fontWeight: 900, letterSpacing: '1px', marginBottom: '4px' }}>NAME</div>
            <div style={{ fontSize: '2rem', color: '#fff', fontFamily: '"JetBrains Mono", monospace', fontWeight: 900 }}>age</div>
          </div>

          <div style={{ background: COLORS.card, padding: '4px', zIndex: 1 }}><ArrowDown color={COLORS.textMuted} /></div>

          <div style={{ background: COLORS.cardSecondary, border: `1px solid ${COLORS.green}`, padding: '16px 32px', borderRadius: '16px', zIndex: 1, textAlign: 'center', minWidth: '200px' }}>
            <div style={{ color: COLORS.green, fontSize: '0.75rem', fontWeight: 900, letterSpacing: '1px', marginBottom: '4px' }}>TYPE</div>
            <div style={{ fontSize: '2rem', color: '#fff', fontFamily: '"JetBrains Mono", monospace', fontWeight: 900 }}>int</div>
          </div>

          <div style={{ background: COLORS.card, padding: '4px', zIndex: 1 }}><ArrowDown color={COLORS.textMuted} /></div>

          <div style={{ background: COLORS.cardSecondary, border: `1px solid ${COLORS.yellow}`, padding: '16px 32px', borderRadius: '16px', zIndex: 1, textAlign: 'center', minWidth: '200px' }}>
            <div style={{ color: COLORS.yellow, fontSize: '0.75rem', fontWeight: 900, letterSpacing: '1px', marginBottom: '4px' }}>OPERATION</div>
            <div style={{ fontSize: '2rem', color: '#fff', fontFamily: '"JetBrains Mono", monospace', fontWeight: 900 }}>age + 1</div>
          </div>

          <div style={{ background: COLORS.card, padding: '4px', zIndex: 1 }}><ArrowDown color={COLORS.textMuted} /></div>

          <div style={{ background: 'rgba(59,130,246,0.1)', border: `2px solid ${COLORS.blue}`, padding: '24px 48px', borderRadius: '20px', zIndex: 1, textAlign: 'center', minWidth: '250px' }}>
            <div style={{ color: COLORS.blue, fontSize: '0.75rem', fontWeight: 900, letterSpacing: '1px', marginBottom: '4px' }}>RESULT</div>
            <div style={{ fontSize: '3rem', color: '#fff', fontFamily: '"JetBrains Mono", monospace', fontWeight: 900 }}>23</div>
            <div style={{ color: COLORS.green, fontSize: '0.9rem', fontWeight: 900, marginTop: '8px' }}>TYPE: int</div>
          </div>

        </div>
      </div>
    </div>
  );
};
"""

exercises = """
const MiniExercises = () => {
  const [prediction, setPrediction] = useState('');
  const [showResult, setShowResult] = useState(false);
  const [q1, setQ1] = useState(false);
  const [q2, setQ2] = useState(false);
  const [q3, setQ3] = useState(false);
  const [q4, setQ4] = useState(false);
  const [traceDone, setTraceDone] = useState(false);

  return (
    <>
      <div style={{ marginBottom: '80px' }}>
        <h2 style={{ fontSize: '2rem', fontWeight: 900, letterSpacing: '-0.5px', marginBottom: '40px', textAlign: 'center', color: COLORS.textPrimary }}>Common Beginner Mistakes</h2>
        <div style={{ display: 'grid', gridTemplateColumns: 'repeat(auto-fit, minmax(300px, 1fr))', gap: '24px' }}>
          
          <div style={{ background: COLORS.card, borderRadius: '24px', border: `1px solid ${COLORS.border}`, padding: '32px' }}>
            <div style={{ color: COLORS.red, fontSize: '0.75rem', fontWeight: 900, letterSpacing: '1px', marginBottom: '16px' }}>MISTAKE 01</div>
            <code style={{ background: '#000', padding: '12px', borderRadius: '8px', display: 'block', color: '#fff', fontFamily: '"JetBrains Mono", monospace', marginBottom: '16px' }}>age = <span style={{color: '#ce9178'}}>"22"</span></code>
            <div style={{ color: COLORS.textMuted, fontSize: '0.9rem', marginBottom: '8px' }}>Thinking: "Python knows this is a number."</div>
            <div style={{ color: COLORS.textPrimary, fontWeight: 700 }}>Reality: It's a string.</div>
          </div>

          <div style={{ background: COLORS.card, borderRadius: '24px', border: `1px solid ${COLORS.border}`, padding: '32px' }}>
            <div style={{ color: COLORS.red, fontSize: '0.75rem', fontWeight: 900, letterSpacing: '1px', marginBottom: '16px' }}>MISTAKE 02</div>
            <code style={{ background: '#000', padding: '12px', borderRadius: '8px', display: 'block', color: '#fff', fontFamily: '"JetBrains Mono", monospace', marginBottom: '16px' }}>age = <span style={{color: '#b5cea8'}}>22</span><br/><span style={{color: '#dcdcaa'}}>print</span>(<span style={{color: '#ce9178'}}>"age"</span>)</code>
            <div style={{ color: COLORS.textMuted, fontSize: '0.9rem', marginBottom: '8px' }}>Thinking: "This prints the value of age."</div>
            <div style={{ color: COLORS.textPrimary, fontWeight: 700 }}>Reality: It prints the text 'age'. Correct: print(age)</div>
          </div>

        </div>
      </div>

      <div style={{ marginBottom: '80px' }}>
        <h2 style={{ fontSize: '2rem', fontWeight: 900, letterSpacing: '-0.5px', marginBottom: '16px', textAlign: 'center', color: COLORS.textPrimary }}>Before You Run, Predict</h2>
        <p style={{ fontSize: '1.2rem', color: COLORS.textSecondary, textAlign: 'center', marginBottom: '40px', fontWeight: 500 }}>
          "Good programmers don't blindly run every expression. They first inspect what Python is likely to do."
        </p>

        <div style={{ background: COLORS.card, borderRadius: '24px', border: `1px solid ${COLORS.border}`, padding: '40px', maxWidth: '600px', margin: '0 auto' }}>
          <code style={{ background: '#000', padding: '24px', borderRadius: '12px', display: 'block', color: '#fff', fontFamily: '"JetBrains Mono", monospace', fontSize: '1.2rem', marginBottom: '32px' }}>
            age = <span style={{color: '#b5cea8'}}>22</span><br/><br/>
            age + <span style={{color: '#b5cea8'}}>5</span>
          </code>

          <div style={{ display: 'flex', flexDirection: 'column', gap: '16px', marginBottom: '32px' }}>
            <div style={{ display: 'flex', justifyContent: 'space-between' }}><span style={{color: COLORS.textMuted}}>What is the value?</span> <span style={{fontWeight: 900, color: '#fff'}}>22</span></div>
            <div style={{ display: 'flex', justifyContent: 'space-between' }}><span style={{color: COLORS.textMuted}}>What is the type?</span> <span style={{fontWeight: 900, color: COLORS.green}}>int</span></div>
            <div style={{ display: 'flex', justifyContent: 'space-between' }}><span style={{color: COLORS.textMuted}}>What operation?</span> <span style={{fontWeight: 900, color: COLORS.yellow}}>+</span></div>
          </div>

          <div style={{ background: COLORS.cardSecondary, padding: '24px', borderRadius: '16px', border: `1px solid ${COLORS.border}` }}>
            <div style={{ color: COLORS.textMuted, fontSize: '0.8rem', fontWeight: 900, letterSpacing: '1px', marginBottom: '12px' }}>YOUR PREDICTION</div>
            <input type="text" value={prediction} onChange={e => setPrediction(e.target.value)} placeholder="Type result..." style={{ width: '100%', padding: '16px', background: '#000', border: `1px solid ${COLORS.border}`, borderRadius: '8px', color: '#fff', fontSize: '1.2rem', fontFamily: '"JetBrains Mono", monospace', marginBottom: '16px' }} />
            
            {!showResult ? (
              <button onClick={() => setShowResult(true)} style={{ width: '100%', padding: '16px', background: COLORS.purple, color: '#fff', border: 'none', borderRadius: '8px', fontSize: '1.1rem', fontWeight: 900, cursor: 'pointer' }}>Run Code</button>
            ) : (
              <div style={{ background: 'rgba(16,185,129,0.1)', padding: '16px', borderRadius: '8px', border: `1px solid ${COLORS.green}`, display: 'flex', alignItems: 'center', gap: '12px' }}>
                <CheckCircle2 color={COLORS.green} />
                <div>
                  <div style={{ color: COLORS.green, fontWeight: 900, fontSize: '0.8rem', letterSpacing: '1px' }}>ACTUAL RESULT</div>
                  <div style={{ color: '#fff', fontSize: '1.5rem', fontWeight: 900, fontFamily: '"JetBrains Mono", monospace' }}>27</div>
                  {prediction.trim() === '27' && <div style={{ color: COLORS.green, marginTop: '4px', fontSize: '0.9rem' }}>✓ Prediction correct</div>}
                </div>
              </div>
            )}
          </div>
        </div>
      </div>

      <div style={{ marginBottom: '80px' }}>
        <h2 style={{ fontSize: '2rem', fontWeight: 900, letterSpacing: '-0.5px', marginBottom: '40px', textAlign: 'center', color: COLORS.textPrimary }}>Quick Check</h2>
        <div style={{ display: 'grid', gridTemplateColumns: 'repeat(auto-fit, minmax(200px, 1fr))', gap: '16px' }}>
          
          <div style={{ background: COLORS.card, padding: '24px', borderRadius: '16px', border: `1px solid ${COLORS.border}` }}>
            <div style={{ color: COLORS.textMuted, fontSize: '0.8rem', fontWeight: 900, marginBottom: '12px' }}>QUESTION 01</div>
            <div style={{ color: COLORS.textPrimary, marginBottom: '16px' }}>What is the value?<br/><code style={{color:'#9cdcfe'}}>age = 22</code></div>
            {!q1 ? <button onClick={() => setQ1(true)} style={{ padding: '8px 16px', background: COLORS.cardSecondary, border: `1px solid ${COLORS.border}`, color: '#fff', borderRadius: '8px', cursor: 'pointer' }}>Check Answer</button> : <div style={{ color: COLORS.blue, fontWeight: 900, fontSize: '1.2rem' }}>22</div>}
          </div>

          <div style={{ background: COLORS.card, padding: '24px', borderRadius: '16px', border: `1px solid ${COLORS.border}` }}>
            <div style={{ color: COLORS.textMuted, fontSize: '0.8rem', fontWeight: 900, marginBottom: '12px' }}>QUESTION 02</div>
            <div style={{ color: COLORS.textPrimary, marginBottom: '16px' }}>What is the type?<br/><code style={{color:'#9cdcfe'}}>age = 22</code></div>
            {!q2 ? <button onClick={() => setQ2(true)} style={{ padding: '8px 16px', background: COLORS.cardSecondary, border: `1px solid ${COLORS.border}`, color: '#fff', borderRadius: '8px', cursor: 'pointer' }}>Check Answer</button> : <div style={{ color: COLORS.green, fontWeight: 900, fontSize: '1.2rem' }}>int</div>}
          </div>

          <div style={{ background: COLORS.card, padding: '24px', borderRadius: '16px', border: `1px solid ${COLORS.border}` }}>
            <div style={{ color: COLORS.textMuted, fontSize: '0.8rem', fontWeight: 900, marginBottom: '12px' }}>QUESTION 03</div>
            <div style={{ color: COLORS.textPrimary, marginBottom: '16px' }}>What type is "22"?</div>
            {!q3 ? <button onClick={() => setQ3(true)} style={{ padding: '8px 16px', background: COLORS.cardSecondary, border: `1px solid ${COLORS.border}`, color: '#fff', borderRadius: '8px', cursor: 'pointer' }}>Check Answer</button> : <div style={{ color: COLORS.green, fontWeight: 900, fontSize: '1.2rem' }}>str</div>}
          </div>

          <div style={{ background: COLORS.card, padding: '24px', borderRadius: '16px', border: `1px solid ${COLORS.border}` }}>
            <div style={{ color: COLORS.textMuted, fontSize: '0.8rem', fontWeight: 900, marginBottom: '12px' }}>QUESTION 04</div>
            <div style={{ color: COLORS.textPrimary, marginBottom: '16px' }}>What does this produce?<br/><code>22 + 5</code></div>
            {!q4 ? <button onClick={() => setQ4(true)} style={{ padding: '8px 16px', background: COLORS.cardSecondary, border: `1px solid ${COLORS.border}`, color: '#fff', borderRadius: '8px', cursor: 'pointer' }}>Check Answer</button> : <div style={{ color: COLORS.blue, fontWeight: 900, fontSize: '1.2rem' }}>27</div>}
          </div>

        </div>
      </div>
      
      <div style={{ marginBottom: '80px' }}>
        <div style={{ textAlign: 'center', marginBottom: '40px' }}>
          <h2 style={{ fontSize: '2rem', fontWeight: 900, letterSpacing: '-0.5px', marginBottom: '16px', color: COLORS.textPrimary }}>Can You Trace This?</h2>
          <code style={{ background: '#000', padding: '24px', borderRadius: '12px', display: 'inline-block', color: '#fff', fontFamily: '"JetBrains Mono", monospace', fontSize: '1.2rem', textAlign: 'left', border: `1px solid ${COLORS.border}` }}>
            <span style={{color: '#9cdcfe'}}>price</span> = <span style={{color: '#b5cea8'}}>20</span><br/>
            <span style={{color: '#9cdcfe'}}>quantity</span> = <span style={{color: '#b5cea8'}}>3</span><br/>
            <span style={{color: '#9cdcfe'}}>total</span> = <span style={{color: '#9cdcfe'}}>price</span> * <span style={{color: '#9cdcfe'}}>quantity</span>
          </code>
        </div>
        
        <div style={{ display: 'flex', justifyContent: 'center' }}>
          {!traceDone ? (
            <button onClick={() => setTraceDone(true)} style={{ padding: '16px 32px', background: COLORS.purple, color: '#fff', border: 'none', borderRadius: '12px', fontSize: '1.1rem', fontWeight: 900, cursor: 'pointer', boxShadow: '0 10px 20px rgba(168,85,247,0.3)' }}>Trace Variables</button>
          ) : (
            <motion.div initial={{ opacity: 0, y: 20 }} animate={{ opacity: 1, y: 0 }} style={{ display: 'flex', gap: '12px', alignItems: 'center', flexWrap: 'wrap', justifyContent: 'center' }}>
              <div style={{ background: COLORS.card, padding: '16px', borderRadius: '12px', border: `1px solid ${COLORS.blue}`, textAlign: 'center' }}>
                <div style={{ color: COLORS.textMuted, fontSize: '0.7rem' }}>VALUE</div>
                <div style={{ color: '#fff', fontWeight: 900 }}>20</div>
              </div>
              <ArrowRight color={COLORS.textMuted} size={16} />
              <div style={{ background: COLORS.card, padding: '16px', borderRadius: '12px', border: `1px solid ${COLORS.purple}`, textAlign: 'center' }}>
                <div style={{ color: COLORS.textMuted, fontSize: '0.7rem' }}>NAME</div>
                <div style={{ color: '#fff', fontWeight: 900 }}>price</div>
              </div>
              <ArrowRight color={COLORS.textMuted} size={16} />
              <div style={{ background: COLORS.card, padding: '16px', borderRadius: '12px', border: `1px solid ${COLORS.green}`, textAlign: 'center' }}>
                <div style={{ color: COLORS.textMuted, fontSize: '0.7rem' }}>TYPE</div>
                <div style={{ color: '#fff', fontWeight: 900 }}>int</div>
              </div>
              <ArrowRight color={COLORS.textMuted} size={16} />
              <div style={{ background: COLORS.card, padding: '16px', borderRadius: '12px', border: `1px solid ${COLORS.yellow}`, textAlign: 'center' }}>
                <div style={{ color: COLORS.textMuted, fontSize: '0.7rem' }}>OPERATION</div>
                <div style={{ color: '#fff', fontWeight: 900 }}>price * quantity</div>
              </div>
              <ArrowRight color={COLORS.textMuted} size={16} />
              <div style={{ background: 'rgba(16,185,129,0.1)', padding: '16px 24px', borderRadius: '12px', border: `1px solid ${COLORS.green}`, textAlign: 'center' }}>
                <div style={{ color: COLORS.textMuted, fontSize: '0.7rem' }}>RESULT</div>
                <div style={{ color: COLORS.green, fontWeight: 900, fontSize: '1.2rem' }}>60</div>
              </div>
            </motion.div>
          )}
        </div>
      </div>
    </>
  );
};
"""

footer = """
export const ValuesNamesTypesLab: React.FC = () => {
  const [understood, setUnderstood] = useState<boolean | null>(null);

  return (
    <div style={{ maxWidth: '1100px', margin: '0 auto', fontFamily: '"Inter", sans-serif', color: COLORS.textPrimary, paddingBottom: '120px', backgroundColor: COLORS.bg }}>
      <HeroSection />
      <StartWithValue />
      <GivingAName />
      <TypesSection />
      <TypeInspector />
      <TraceCalculation />
      <MiniExercises />
      
      {/* Bottom Feedback */}
      <div style={{ marginTop: '100px', textAlign: 'center', borderTop: `1px solid ${COLORS.border}`, paddingTop: '60px' }}>
        <h2 style={{ fontSize: '1.5rem', fontWeight: 800, marginBottom: '32px' }}>Did you understand this concept?</h2>
        
        {understood === null ? (
          <div style={{ display: 'flex', gap: '16px', justifyContent: 'center' }}>
            <button onClick={() => setUnderstood(true)} style={{ background: 'rgba(16,185,129,0.1)', border: `1px solid ${COLORS.green}`, color: COLORS.green, padding: '16px 32px', borderRadius: '12px', fontSize: '1.1rem', fontWeight: 700, cursor: 'pointer', display: 'flex', alignItems: 'center', gap: '8px' }}>
              <Check size={20} /> I Understand
            </button>
            <button onClick={() => setUnderstood(false)} style={{ background: 'rgba(239,68,68,0.1)', border: `1px solid ${COLORS.red}`, color: COLORS.red, padding: '16px 32px', borderRadius: '12px', fontSize: '1.1rem', fontWeight: 700, cursor: 'pointer', display: 'flex', alignItems: 'center', gap: '8px' }}>
              <XCircle size={20} /> I Don't Understand
            </button>
          </div>
        ) : understood === true ? (
          <motion.div initial={{ opacity: 0, scale: 0.9 }} animate={{ opacity: 1, scale: 1 }}>
            <div style={{ color: COLORS.green, fontSize: '1.2rem', fontWeight: 700, marginBottom: '24px' }}>Great job!</div>
            <button style={{ background: COLORS.textPrimary, color: '#000', border: 'none', padding: '16px 32px', borderRadius: '12px', fontSize: '1.1rem', fontWeight: 900, cursor: 'pointer' }}>
              Continue to Predict Before You Run →
            </button>
          </motion.div>
        ) : (
          <motion.div initial={{ opacity: 0, scale: 0.9 }} animate={{ opacity: 1, scale: 1 }}>
            <div style={{ color: COLORS.textSecondary, fontSize: '1.2rem', fontWeight: 500, background: COLORS.card, padding: '24px', borderRadius: '16px', border: `1px solid ${COLORS.border}`, display: 'inline-block' }}>
              That's okay. Review the <strong style={{color: '#fff'}}>Value → Name → Type</strong> section again.
            </div>
          </motion.div>
        )}
      </div>
    </div>
  );
};
"""

with open(file_path, "w", encoding="utf-8") as f:
    f.write(header)
    f.write(hero_component)
    f.write(start_value)
    f.write(giving_name)
    f.write(types_section)
    f.write(inspector)
    f.write(trace_calculation)
    f.write(exercises)
    f.write(footer)

print("Generated successfully!")
