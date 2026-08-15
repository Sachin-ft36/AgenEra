import React, { useState } from 'react';
import { motion, AnimatePresence } from 'framer-motion';
import { 
  Play, Database, ArrowRight, ArrowDown, HelpCircle, 
  Terminal as TerminalIcon, CheckCircle2, XCircle, Search, 
  AlertTriangle, Type, FileCode, Layers
} from 'lucide-react';

const COLORS = {
  blue: '#3b82f6', // values/variables
  cyan: '#06b6d4',
  green: '#10b981', // true
  amber: '#f59e0b', // warning/operator
  purple: '#a855f7', // comparison
  red: '#f43f5e', // false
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

const MemoryBlock = ({ name, value, typeLabel, color = COLORS.blue }: { name: string, value: string, typeLabel?: string, color?: string }) => (
  <div style={{ border: `1px solid ${COLORS.border}`, borderRadius: '12px', overflow: 'hidden', background: COLORS.bg, minWidth: '140px' }}>
    <div style={{ padding: '8px', background: 'rgba(255,255,255,0.02)', borderBottom: `1px solid ${COLORS.border}`, color: COLORS.subtext, fontSize: '0.9rem', fontFamily: '"JetBrains Mono", monospace', fontWeight: 800, textAlign: 'center' }}>
      {name}
    </div>
    <div style={{ padding: '20px', textAlign: 'center', color: color, fontSize: '1.5rem', fontFamily: '"JetBrains Mono", monospace', fontWeight: 900 }}>
      {value}
    </div>
    {typeLabel && (
      <div style={{ padding: '4px', background: 'rgba(255,255,255,0.05)', color: COLORS.subtext, fontSize: '0.8rem', fontFamily: '"JetBrains Mono", monospace', fontWeight: 800, textAlign: 'center' }}>
        {typeLabel}
      </div>
    )}
  </div>
);

const BooleanDataLab = () => {
  // 4. Real Python Code
  const [realCodeRun, setRealCodeRun] = useState(false);

  // 6. Boolean Value Inspector
  const [inspectorView, setInspectorView] = useState<'none' | 'value' | 'type'>('none');

  // 9. Live Boolean Pipeline
  const [pipeAge, setPipeAge] = useState(22);
  const [pipeRun, setPipeRun] = useState(false);

  // 15. Boolean Comparison Lab
  const [labAge, setLabAge] = useState(22);
  const [labOp, setLabOp] = useState('>=');
  const [labTarget, setLabTarget] = useState(18);
  const [labRun, setLabRun] = useState(false);

  const evaluateCondition = (left: number, op: string, right: number) => {
    switch (op) {
      case '>=': return left >= right;
      case '<': return left < right;
      case '==': return left === right;
      case '!=': return left !== right;
      default: return false;
    }
  };

  // 18. Real Execution Trace
  const [traceStep, setTraceStep] = useState(0);

  // 19. Predict Before Running
  const [predAns, setPredAns] = useState<boolean | null>(null);
  const [predRun, setPredRun] = useState(false);

  // 25. Mini Challenge
  const [chalAns, setChalAns] = useState<boolean | null>(null);
  const [chalRun, setChalRun] = useState(false);

  return (
    <div style={{ maxWidth: '1000px', margin: '0 auto', fontFamily: '"Inter", sans-serif', color: COLORS.text, paddingBottom: '120px' }}>
      
      {/* 1. SECTION HERO */}
      <div style={{ textAlign: 'center', marginBottom: '24px', paddingTop: '10px', fontFamily: '"Inter", sans-serif' }}>
        <div className="text-[#94a3b8] text-sm font-extrabold tracking-widest mb-4 uppercase">
          SECTION 04
        </div>
        <h1 style={{ fontSize: '2.25rem', fontWeight: 900, letterSpacing: '-1.5px', marginTop: 0, marginBottom: '16px', color: '#f8fafc', lineHeight: 1.2, fontFamily: '"Inter", sans-serif' }}>
          Boolean Values <span style={{ color: COLORS.blue }}>as Data</span>
        </h1>
        <p style={{ fontSize: '1.1rem', color: COLORS.subtext, fontStyle: 'italic', maxWidth: '600px', margin: '0 auto', fontWeight: 600, marginBottom: '24px' }}>
          "<code style={{ color: COLORS.green }}>True</code> and <code style={{ color: COLORS.red }}>False</code> are values Python can store and use."
        </p>

        <div style={{ background: COLORS.panel, borderRadius: '16px', padding: '30px', border: `1px solid ${COLORS.border}`, display: 'inline-flex', flexDirection: 'column', alignItems: 'center', gap: '20px' }}>
          <div style={{ fontFamily: '"JetBrains Mono", monospace', fontSize: '2rem', fontWeight: 900 }}>
            22 <span style={{ color: COLORS.purple }}>&gt;=</span> 18
          </div>
          <ArrowDown size={24} color={COLORS.subtext} />
          <div style={{ color: COLORS.green, fontFamily: '"JetBrains Mono", monospace', fontSize: '2rem', fontWeight: 900 }}>
            True
          </div>
          <ArrowDown size={24} color={COLORS.subtext} />
          <div style={{ fontFamily: '"JetBrains Mono", monospace', fontSize: '1.5rem', fontWeight: 900 }}>
            is_adult <span style={{ color: COLORS.blue }}>=</span> <span style={{ color: COLORS.green }}>True</span>
          </div>
        </div>
      </div>

      {/* 2. CONNECT TO PREVIOUS LESSON */}
      <div style={{ display: 'flex', gap: '24px', marginBottom: '80px', flexWrap: 'wrap' }}>
        <div style={{ flex: 1, background: COLORS.bg, borderRadius: '16px', border: `1px solid ${COLORS.border}`, padding: '30px', display: 'flex', flexDirection: 'column', alignItems: 'center' }}>
          <div style={{ color: COLORS.subtext, fontSize: '0.8rem', fontWeight: 800, letterSpacing: '1px', marginBottom: '24px' }}>PREVIOUS LESSON</div>
          <div style={{ fontFamily: '"JetBrains Mono", monospace', fontSize: '1.5rem', fontWeight: 900 }}>age <span style={{ color: COLORS.purple }}>&gt;=</span> 18</div>
          <ArrowDown size={20} color={COLORS.subtext} style={{ margin: '16px 0' }} />
          <div style={{ padding: '8px 16px', background: 'rgba(168,85,247,0.1)', color: COLORS.purple, borderRadius: '8px', fontWeight: 800 }}>QUESTION</div>
          <div style={{ fontStyle: 'italic', color: COLORS.subtext, margin: '16px 0' }}>"Is age at least 18?"</div>
          <ArrowDown size={20} color={COLORS.subtext} style={{ marginBottom: '16px' }} />
          <div style={{ padding: '8px 16px', background: 'rgba(255,255,255,0.05)', borderRadius: '8px', fontWeight: 800 }}>ANSWER</div>
          <div style={{ fontFamily: '"JetBrains Mono", monospace', fontSize: '1.5rem', fontWeight: 900, color: COLORS.green, marginTop: '16px' }}>True</div>
        </div>

        <div style={{ flex: 1, background: COLORS.panel, borderRadius: '16px', border: `1px solid ${COLORS.blue}`, padding: '30px', display: 'flex', flexDirection: 'column', alignItems: 'center' }}>
          <div style={{ color: COLORS.blue, fontSize: '0.8rem', fontWeight: 800, letterSpacing: '1px', marginBottom: '24px' }}>NEW IDEA</div>
          <div style={{ fontFamily: '"JetBrains Mono", monospace', fontSize: '1.5rem', fontWeight: 900, color: COLORS.green }}>True</div>
          <div style={{ fontStyle: 'italic', color: COLORS.text, margin: '16px 0', fontWeight: 600 }}>is itself a VALUE.</div>
          <ArrowDown size={20} color={COLORS.subtext} style={{ margin: '16px 0' }} />
          <div style={{ display: 'flex', alignItems: 'center', gap: '16px' }}>
            <div style={{ fontFamily: '"JetBrains Mono", monospace', fontSize: '1.5rem', fontWeight: 900, color: COLORS.green }}>True</div>
            <ArrowRight size={24} color={COLORS.blue} />
            <div style={{ fontFamily: '"JetBrains Mono", monospace', fontSize: '1.5rem', fontWeight: 900 }}>is_adult</div>
          </div>
        </div>
      </div>

      {/* 3. THE CENTRAL VISUAL */}
      <SectionTitle badge="THE BIG PICTURE">Data-Flow: Comparison to Variable</SectionTitle>
      <div style={{ background: COLORS.panel, borderRadius: '24px', border: `1px solid ${COLORS.border}`, padding: '60px 40px', marginBottom: '80px', display: 'flex', flexDirection: 'column', alignItems: 'center' }}>
        
        <div style={{ fontFamily: '"JetBrains Mono", monospace', fontSize: '1.5rem', fontWeight: 900 }}>age <span style={{ color: COLORS.blue }}>=</span> 22</div>
        
        <div style={{ height: '40px', width: '2px', background: `linear-gradient(to bottom, ${COLORS.subtext}, transparent)` }} />
        
        <div style={{ display: 'flex', alignItems: 'center', gap: '20px', background: COLORS.bg, padding: '24px 40px', borderRadius: '16px', border: `1px solid ${COLORS.border}` }}>
          <div style={{ display: 'flex', flexDirection: 'column', alignItems: 'center', gap: '16px' }}>
            <div style={{ fontFamily: '"JetBrains Mono", monospace', fontSize: '1.5rem', fontWeight: 900 }}>age <span style={{ color: COLORS.purple }}>&gt;=</span> 18</div>
            <ArrowDown size={20} color={COLORS.subtext} />
            <div style={{ fontFamily: '"JetBrains Mono", monospace', fontSize: '1.5rem', fontWeight: 900 }}>22 <span style={{ color: COLORS.purple }}>&gt;=</span> 18</div>
            <ArrowDown size={20} color={COLORS.subtext} />
            <div style={{ fontFamily: '"JetBrains Mono", monospace', fontSize: '2rem', fontWeight: 900, color: COLORS.green }}>True</div>
          </div>
        </div>

        <div style={{ height: '40px', width: '2px', background: `linear-gradient(to bottom, transparent, ${COLORS.blue})` }} />

        <div style={{ display: 'flex', alignItems: 'center', gap: '24px', background: 'rgba(59,130,246,0.1)', padding: '24px 40px', borderRadius: '16px', border: `1px solid ${COLORS.blue}` }}>
          <div style={{ fontFamily: '"JetBrains Mono", monospace', fontSize: '2rem', fontWeight: 900, color: COLORS.green }}>True</div>
          <ArrowRight size={24} color={COLORS.blue} />
          <div style={{ fontFamily: '"JetBrains Mono", monospace', fontSize: '2rem', fontWeight: 900 }}>is_adult</div>
        </div>
        <div style={{ color: COLORS.blue, fontWeight: 900, letterSpacing: '1px', marginTop: '16px' }}>BOOLEAN VALUE STORED</div>
      </div>

      {/* 4. REAL PYTHON CODE */}
      <SectionTitle badge="CODE">Watching It Execute</SectionTitle>
      <div style={{ display: 'flex', gap: '40px', marginBottom: '80px', flexWrap: 'wrap' }}>
        <div style={{ flex: 1 }}>
          <Terminal title="boolean_data.py" onRun={() => setRealCodeRun(true)} ran={realCodeRun}>
            <div>age = <span style={{ color: COLORS.blue }}>22</span></div>
            <div style={{ margin: '8px 0' }}>is_adult = age <span style={{ color: COLORS.purple }}>&gt;=</span> 18</div>
            <br/>
            <div><span style={{ color: COLORS.purple }}>print</span>(is_adult)</div>

            {realCodeRun && (
              <motion.div initial={{ opacity: 0 }} animate={{ opacity: 1 }} style={{ marginTop: '24px', paddingTop: '16px', borderTop: `1px dashed ${COLORS.border}` }}>
                <div style={{ color: COLORS.subtext }}>$ python boolean_data.py</div>
                <div style={{ marginTop: '8px', color: COLORS.green, fontWeight: 900 }}>True</div>
              </motion.div>
            )}
          </Terminal>
        </div>

        <div style={{ flex: 1.5 }}>
          <div style={{ background: COLORS.panel, borderRadius: '12px', border: `1px solid ${COLORS.border}`, padding: '24px', display: 'flex', flexDirection: 'column', gap: '20px', opacity: realCodeRun ? 1 : 0.3, transition: 'opacity 0.3s' }}>
            {/* Trace Line 1 */}
            <div style={{ background: COLORS.bg, padding: '16px', borderRadius: '8px', border: `1px solid ${COLORS.border}` }}>
              <div style={{ fontSize: '0.8rem', color: COLORS.subtext, fontWeight: 800, marginBottom: '8px' }}>LINE 1</div>
              <div style={{ fontFamily: '"JetBrains Mono", monospace', fontWeight: 800 }}>age = 22</div>
              <div style={{ color: COLORS.blue, fontFamily: '"JetBrains Mono", monospace', fontWeight: 900, marginTop: '8px' }}>age → 22</div>
            </div>

            {/* Trace Line 2 */}
            <div style={{ background: COLORS.bg, padding: '16px', borderRadius: '8px', border: `1px solid ${COLORS.border}` }}>
              <div style={{ fontSize: '0.8rem', color: COLORS.subtext, fontWeight: 800, marginBottom: '8px' }}>LINE 2</div>
              <div style={{ fontFamily: '"JetBrains Mono", monospace', fontWeight: 800 }}>is_adult = age &gt;= 18</div>
              <div style={{ display: 'flex', alignItems: 'center', gap: '12px', marginTop: '8px', fontFamily: '"JetBrains Mono", monospace', fontWeight: 900, flexWrap: 'wrap' }}>
                <span style={{ color: COLORS.subtext }}>age → 22</span>
                <ArrowRight size={16} color={COLORS.subtext} />
                <span>22 <span style={{ color: COLORS.purple }}>&gt;=</span> 18</span>
                <ArrowRight size={16} color={COLORS.subtext} />
                <span style={{ color: COLORS.green }}>True</span>
                <ArrowRight size={16} color={COLORS.blue} />
                <span style={{ color: COLORS.blue }}>is_adult → True</span>
              </div>
            </div>

            {/* Trace Line 3 */}
            <div style={{ background: COLORS.bg, padding: '16px', borderRadius: '8px', border: `1px solid ${COLORS.border}` }}>
              <div style={{ fontSize: '0.8rem', color: COLORS.subtext, fontWeight: 800, marginBottom: '8px' }}>LINE 3</div>
              <div style={{ fontFamily: '"JetBrains Mono", monospace', fontWeight: 800 }}>print(is_adult)</div>
              <div style={{ color: COLORS.green, fontFamily: '"JetBrains Mono", monospace', fontWeight: 900, marginTop: '8px' }}>True</div>
            </div>
          </div>
        </div>
      </div>

      {/* 5. "TRUE IS DATA" */}
      <SectionTitle badge="DATA TYPES">True is Data</SectionTitle>
      <div style={{ background: COLORS.panel, borderRadius: '16px', border: `1px solid ${COLORS.border}`, padding: '40px', marginBottom: '80px', display: 'flex', flexDirection: 'column', alignItems: 'center' }}>
        <div style={{ display: 'flex', gap: '40px', flexWrap: 'wrap', justifyContent: 'center' }}>
          
          <div style={{ display: 'flex', flexDirection: 'column', alignItems: 'center', gap: '12px' }}>
            <div style={{ fontSize: '2rem', fontFamily: '"JetBrains Mono", monospace', fontWeight: 900 }}>22</div>
            <ArrowDown size={20} color={COLORS.subtext} />
            <div style={{ padding: '4px 12px', background: 'rgba(255,255,255,0.05)', color: COLORS.subtext, borderRadius: '4px', fontFamily: '"JetBrains Mono", monospace', fontWeight: 800 }}>int</div>
          </div>
          
          <div style={{ display: 'flex', flexDirection: 'column', alignItems: 'center', gap: '12px' }}>
            <div style={{ fontSize: '2rem', fontFamily: '"JetBrains Mono", monospace', fontWeight: 900 }}>22.5</div>
            <ArrowDown size={20} color={COLORS.subtext} />
            <div style={{ padding: '4px 12px', background: 'rgba(255,255,255,0.05)', color: COLORS.subtext, borderRadius: '4px', fontFamily: '"JetBrains Mono", monospace', fontWeight: 800 }}>float</div>
          </div>

          <div style={{ display: 'flex', flexDirection: 'column', alignItems: 'center', gap: '12px' }}>
            <div style={{ fontSize: '2rem', fontFamily: '"JetBrains Mono", monospace', fontWeight: 900, color: COLORS.cyan }}>"Sachin"</div>
            <ArrowDown size={20} color={COLORS.subtext} />
            <div style={{ padding: '4px 12px', background: 'rgba(255,255,255,0.05)', color: COLORS.subtext, borderRadius: '4px', fontFamily: '"JetBrains Mono", monospace', fontWeight: 800 }}>str</div>
          </div>

          <div style={{ display: 'flex', flexDirection: 'column', alignItems: 'center', gap: '12px', background: 'rgba(16,185,129,0.1)', padding: '20px', borderRadius: '12px', border: `1px solid ${COLORS.green}` }}>
            <div style={{ fontSize: '2.5rem', fontFamily: '"JetBrains Mono", monospace', fontWeight: 900, color: COLORS.green }}>True</div>
            <ArrowDown size={20} color={COLORS.green} />
            <div style={{ padding: '4px 12px', background: COLORS.green, color: '#000', borderRadius: '4px', fontFamily: '"JetBrains Mono", monospace', fontWeight: 900 }}>bool</div>
          </div>

        </div>

        <p style={{ marginTop: '40px', fontSize: '1.1rem', color: COLORS.text, textAlign: 'center', maxWidth: '600px', lineHeight: 1.6 }}>
          `<span style={{ color: COLORS.green }}>True</span>` is not just a green status indicator on the screen. It is a Python value with a type, just like numbers and text.
        </p>
      </div>

      {/* 6. BOOLEAN VALUE INSPECTOR */}
      <SectionTitle badge="INTERACTIVE">Boolean Value Inspector</SectionTitle>
      <div style={{ display: 'flex', gap: '40px', marginBottom: '80px', flexWrap: 'wrap' }}>
        <div style={{ flex: 1, display: 'flex', flexDirection: 'column', gap: '20px' }}>
          <div style={{ fontFamily: '"JetBrains Mono", monospace', fontSize: '2rem', fontWeight: 900, padding: '20px', background: COLORS.bg, borderRadius: '12px', border: `1px solid ${COLORS.border}` }}>
            is_adult <span style={{ color: COLORS.blue }}>=</span> <span style={{ color: COLORS.green }}>True</span>
          </div>
          <div style={{ display: 'flex', gap: '16px' }}>
            <button onClick={() => setInspectorView('value')} style={{ flex: 1, padding: '16px', background: inspectorView === 'value' ? COLORS.green : COLORS.panel, color: inspectorView === 'value' ? '#000' : COLORS.text, border: `1px solid ${inspectorView === 'value' ? COLORS.green : COLORS.border}`, borderRadius: '8px', fontWeight: 800, cursor: 'pointer' }}>
              Inspect Value
            </button>
            <button onClick={() => setInspectorView('type')} style={{ flex: 1, padding: '16px', background: inspectorView === 'type' ? COLORS.blue : COLORS.panel, color: inspectorView === 'type' ? '#000' : COLORS.text, border: `1px solid ${inspectorView === 'type' ? COLORS.blue : COLORS.border}`, borderRadius: '8px', fontWeight: 800, cursor: 'pointer' }}>
              Inspect Type
            </button>
          </div>
        </div>

        <div style={{ flex: 1, background: '#000', borderRadius: '12px', border: `1px solid ${COLORS.border}`, padding: '40px', display: 'flex', flexDirection: 'column', justifyContent: 'center' }}>
          <div style={{ fontSize: '0.9rem', color: COLORS.subtext, fontWeight: 800, marginBottom: '8px' }}>NAME:</div>
          <div style={{ fontFamily: '"JetBrains Mono", monospace', fontSize: '1.1rem', fontWeight: 800, marginBottom: '24px' }}>is_adult</div>
          
          <div style={{ opacity: inspectorView !== 'none' ? 1 : 0.3, transition: 'opacity 0.3s' }}>
            <div style={{ fontSize: '0.9rem', color: COLORS.subtext, fontWeight: 800, marginBottom: '8px' }}>VALUE:</div>
            <div style={{ fontFamily: '"JetBrains Mono", monospace', fontSize: '1.5rem', fontWeight: 900, color: COLORS.green, marginBottom: '24px' }}>
              {inspectorView === 'value' ? 'True' : (inspectorView === 'type' ? 'True' : '???')}
            </div>
            
            <div style={{ fontSize: '0.9rem', color: COLORS.subtext, fontWeight: 800, marginBottom: '8px' }}>TYPE:</div>
            <div style={{ fontFamily: '"JetBrains Mono", monospace', fontSize: '1.5rem', fontWeight: 900, color: inspectorView === 'type' ? COLORS.cyan : COLORS.subtext }}>
              {inspectorView === 'type' ? "<class 'bool'>" : '???'}
            </div>
          </div>
        </div>
      </div>

      {/* 8. IMPORTANT DISTINCTION (EXPRESSION -> RESULT -> ASSIGNMENT -> VARIABLE) */}
      <div style={{ background: COLORS.panel, borderRadius: '16px', border: `1px solid ${COLORS.border}`, padding: '40px', marginBottom: '80px' }}>
        <div style={{ display: 'flex', justifyContent: 'center', gap: '40px', flexWrap: 'wrap' }}>
          
          <div style={{ display: 'flex', flexDirection: 'column', alignItems: 'center', gap: '16px' }}>
            <div style={{ color: COLORS.subtext, fontWeight: 800, letterSpacing: '1px' }}>EXPRESSION</div>
            <div style={{ fontFamily: '"JetBrains Mono", monospace', fontSize: '1.5rem', fontWeight: 900 }}>age <span style={{ color: COLORS.purple }}>&gt;=</span> 18</div>
            <ArrowDown size={24} color={COLORS.subtext} />
            <div style={{ color: COLORS.subtext, fontWeight: 800, letterSpacing: '1px' }}>RESULT</div>
            <div style={{ fontFamily: '"JetBrains Mono", monospace', fontSize: '2rem', fontWeight: 900, color: COLORS.green }}>True</div>
          </div>

          <div style={{ display: 'flex', alignItems: 'center' }}>
            <ArrowRight size={40} color={COLORS.border} />
          </div>

          <div style={{ display: 'flex', flexDirection: 'column', alignItems: 'center', gap: '16px' }}>
            <div style={{ color: COLORS.subtext, fontWeight: 800, letterSpacing: '1px' }}>ASSIGNMENT</div>
            <div style={{ fontFamily: '"JetBrains Mono", monospace', fontSize: '1.5rem', fontWeight: 900 }}>is_adult <span style={{ color: COLORS.blue }}>=</span> <span style={{ color: COLORS.green }}>True</span></div>
            <ArrowDown size={24} color={COLORS.subtext} />
            <div style={{ color: COLORS.subtext, fontWeight: 800, letterSpacing: '1px' }}>VARIABLE</div>
            <MemoryBlock name="is_adult" value="True" color={COLORS.green} />
          </div>

        </div>
      </div>

      {/* 9. LIVE BOOLEAN PIPELINE */}
      <SectionTitle badge="EXPERIMENT">Live Boolean Pipeline</SectionTitle>
      <div style={{ display: 'flex', gap: '40px', marginBottom: '80px', flexWrap: 'wrap' }}>
        <div style={{ flex: 1, background: COLORS.panel, borderRadius: '16px', border: `1px solid ${COLORS.border}`, padding: '30px' }}>
          <div style={{ fontSize: '1.1rem', fontWeight: 800, marginBottom: '24px' }}>Input</div>
          <div style={{ display: 'flex', alignItems: 'center', gap: '16px', marginBottom: '32px' }}>
            <div style={{ fontFamily: '"JetBrains Mono", monospace', fontSize: '1.5rem', fontWeight: 800 }}>age =</div>
            <input 
              type="number" 
              value={pipeAge} 
              onChange={(e) => {setPipeAge(Number(e.target.value)); setPipeRun(false);}}
              style={{ background: COLORS.bg, border: `2px solid ${COLORS.border}`, color: COLORS.text, padding: '8px 16px', borderRadius: '8px', fontSize: '1.5rem', fontFamily: '"JetBrains Mono", monospace', width: '100px' }}
            />
          </div>
          
          <div style={{ fontSize: '1.1rem', fontWeight: 800, marginBottom: '16px' }}>Rule</div>
          <div style={{ fontFamily: '"JetBrains Mono", monospace', fontSize: '1.5rem', fontWeight: 800, padding: '16px', background: COLORS.bg, borderRadius: '8px', border: `1px solid ${COLORS.border}`, marginBottom: '32px' }}>
            age <span style={{ color: COLORS.purple }}>&gt;=</span> 18
          </div>

          <button onClick={() => setPipeRun(true)} style={{ width: '100%', padding: '16px', background: COLORS.blue, color: '#000', border: 'none', borderRadius: '8px', fontSize: '1.1rem', fontWeight: 900, cursor: 'pointer' }}>
            EVALUATE PIPELINE
          </button>
        </div>

        <div style={{ flex: 1.5, background: COLORS.bg, borderRadius: '16px', border: `1px solid ${COLORS.border}`, padding: '30px', display: 'flex', flexDirection: 'column', alignItems: 'center', justifyContent: 'center', minHeight: '350px' }}>
          <AnimatePresence mode="popLayout">
            {pipeRun ? (
              <motion.div initial={{ opacity: 0, y: -20 }} animate={{ opacity: 1, y: 0 }} style={{ display: 'flex', flexDirection: 'column', alignItems: 'center', gap: '16px' }}>
                <div style={{ fontFamily: '"JetBrains Mono", monospace', fontSize: '2rem', fontWeight: 900 }}>{pipeAge}</div>
                <ArrowDown size={24} color={COLORS.subtext} />
                <div style={{ fontFamily: '"JetBrains Mono", monospace', fontSize: '2rem', fontWeight: 900 }}>{pipeAge} <span style={{ color: COLORS.purple }}>&gt;=</span> 18</div>
                <ArrowDown size={24} color={COLORS.subtext} />
                <div style={{ fontFamily: '"JetBrains Mono", monospace', fontSize: '3rem', fontWeight: 900, color: pipeAge >= 18 ? COLORS.green : COLORS.red }}>
                  {pipeAge >= 18 ? 'True' : 'False'}
                </div>
                <ArrowDown size={24} color={COLORS.subtext} />
                <div style={{ background: COLORS.panel, padding: '16px 32px', borderRadius: '12px', border: `2px solid ${COLORS.blue}`, fontFamily: '"JetBrains Mono", monospace', fontSize: '1.5rem', fontWeight: 900 }}>
                  is_adult <span style={{ color: COLORS.blue }}>=</span> <span style={{ color: pipeAge >= 18 ? COLORS.green : COLORS.red }}>{pipeAge >= 18 ? 'True' : 'False'}</span>
                </div>
              </motion.div>
            ) : (
              <div style={{ color: COLORS.subtext, fontSize: '1.1rem', fontWeight: 600 }}>Click Evaluate to run the pipeline</div>
            )}
          </AnimatePresence>
        </div>
      </div>

      {/* 11 & 12. PRINT vs INSPECT */}
      <SectionTitle badge="OUTPUT">Printing vs Existing</SectionTitle>
      <div style={{ display: 'flex', gap: '40px', marginBottom: '80px', flexWrap: 'wrap' }}>
        <div style={{ flex: 1, background: COLORS.panel, borderRadius: '16px', border: `1px solid ${COLORS.border}`, padding: '30px' }}>
          <Terminal title="print_it.py">
            <div>is_adult = age &gt;= 18</div>
            <div style={{ marginTop: '16px' }}><span style={{ color: COLORS.purple }}>print</span>(is_adult)</div>
            <div style={{ marginTop: '24px', paddingTop: '16px', borderTop: `1px dashed ${COLORS.border}` }}>
              <div style={{ color: COLORS.green, fontWeight: 900 }}>True</div>
            </div>
          </Terminal>
          <p style={{ marginTop: '24px', color: COLORS.text, lineHeight: 1.6 }}>
            `print()` does not create the Boolean. The comparison already created it. `print()` only displays it.
          </p>
        </div>
        
        <div style={{ flex: 1, background: COLORS.panel, borderRadius: '16px', border: `1px solid ${COLORS.border}`, padding: '30px' }}>
          <Terminal title="python (REPL)">
            <div><span style={{ color: COLORS.green }}>&gt;&gt;&gt;</span> is_adult = age &gt;= 18</div>
            <div style={{ marginTop: '16px' }}><span style={{ color: COLORS.green }}>&gt;&gt;&gt;</span> type(is_adult)</div>
            <div style={{ color: COLORS.subtext }}>&lt;class 'bool'&gt;</div>
            <div style={{ marginTop: '16px' }}><span style={{ color: COLORS.green }}>&gt;&gt;&gt;</span> is_adult</div>
            <div style={{ color: COLORS.green, fontWeight: 900 }}>True</div>
          </Terminal>
          <p style={{ marginTop: '24px', color: COLORS.text, lineHeight: 1.6 }}>
            The variable contains a Boolean value even when you are not printing it.
          </p>
        </div>
      </div>

      {/* 14. MULTIPLE BOOLEAN VALUES */}
      <SectionTitle badge="MEMORY">Multiple Boolean Values</SectionTitle>
      <div style={{ background: COLORS.panel, borderRadius: '16px', border: `1px solid ${COLORS.border}`, padding: '40px', marginBottom: '80px' }}>
        <div style={{ fontFamily: '"JetBrains Mono", monospace', fontSize: '1.1rem', fontWeight: 800, marginBottom: '24px', textAlign: 'center' }}>
          age = 22<br/>
          has_id = True<br/>
          is_member = False
        </div>
        
        <div style={{ display: 'flex', justifyContent: 'center', gap: '40px', flexWrap: 'wrap' }}>
          <MemoryBlock name="age" value="22" typeLabel="int" color={COLORS.text} />
          <MemoryBlock name="has_id" value="True" typeLabel="bool" color={COLORS.green} />
          <MemoryBlock name="is_member" value="False" typeLabel="bool" color={COLORS.red} />
        </div>
        
        <p style={{ marginTop: '40px', textAlign: 'center', color: COLORS.subtext, fontSize: '1.1rem' }}>
          This shows that Boolean values coexist with other Python data in memory.
        </p>
      </div>

      {/* 15. BOOLEAN COMPARISON LAB */}
      <SectionTitle badge="LAB">Boolean Comparison Lab</SectionTitle>
      <div style={{ display: 'flex', gap: '40px', marginBottom: '80px', flexWrap: 'wrap' }}>
        <div style={{ flex: 1, background: COLORS.bg, borderRadius: '16px', border: `1px solid ${COLORS.border}`, padding: '30px' }}>
          <div style={{ display: 'flex', alignItems: 'center', gap: '16px', marginBottom: '32px' }}>
            <div style={{ fontFamily: '"JetBrains Mono", monospace', fontSize: '1.1rem', fontWeight: 800 }}>age =</div>
            <input 
              type="number" 
              value={labAge} 
              onChange={(e) => {setLabAge(Number(e.target.value)); setLabRun(false);}}
              style={{ background: COLORS.panel, border: `1px solid ${COLORS.border}`, color: COLORS.text, padding: '8px', borderRadius: '4px', fontSize: '1.1rem', fontFamily: '"JetBrains Mono", monospace', width: '80px' }}
            />
          </div>
          
          <div style={{ display: 'flex', alignItems: 'center', gap: '16px', marginBottom: '32px' }}>
            <div style={{ fontFamily: '"JetBrains Mono", monospace', fontSize: '1.1rem', fontWeight: 800 }}>Comparison:</div>
            <div style={{ fontFamily: '"JetBrains Mono", monospace', fontSize: '1.1rem', fontWeight: 800 }}>age</div>
            <select 
              value={labOp} 
              onChange={(e) => {setLabOp(e.target.value); setLabRun(false);}}
              style={{ background: COLORS.panel, border: `1px solid ${COLORS.border}`, color: COLORS.purple, padding: '8px', borderRadius: '4px', fontSize: '1.1rem', fontFamily: '"JetBrains Mono", monospace', fontWeight: 900 }}
            >
              <option value=">=">&gt;=</option>
              <option value="<">&lt;</option>
              <option value="==">==</option>
              <option value="!=">!=</option>
            </select>
            <input 
              type="number" 
              value={labTarget} 
              onChange={(e) => {setLabTarget(Number(e.target.value)); setLabRun(false);}}
              style={{ background: COLORS.panel, border: `1px solid ${COLORS.border}`, color: COLORS.text, padding: '8px', borderRadius: '4px', fontSize: '1.1rem', fontFamily: '"JetBrains Mono", monospace', width: '80px' }}
            />
          </div>

          <button onClick={() => setLabRun(true)} style={{ padding: '12px 24px', background: COLORS.text, color: '#000', border: 'none', borderRadius: '8px', fontSize: '1.1rem', fontWeight: 800, cursor: 'pointer' }}>
            EVALUATE
          </button>
        </div>

        <div style={{ flex: 1, background: COLORS.panel, borderRadius: '16px', border: `1px solid ${COLORS.border}`, padding: '30px', display: 'flex', alignItems: 'center', justifyContent: 'center' }}>
          {labRun ? (
            <motion.div initial={{ opacity: 0, scale: 0.9 }} animate={{ opacity: 1, scale: 1 }} style={{ display: 'flex', flexDirection: 'column', alignItems: 'center', gap: '20px' }}>
              <div style={{ fontFamily: '"JetBrains Mono", monospace', fontSize: '1.5rem', fontWeight: 800 }}>
                result <span style={{ color: COLORS.blue }}>=</span> age {labOp} {labTarget}
              </div>
              <ArrowDown size={24} color={COLORS.subtext} />
              <div style={{ fontFamily: '"JetBrains Mono", monospace', fontSize: '2rem', fontWeight: 900, color: evaluateCondition(labAge, labOp, labTarget) ? COLORS.green : COLORS.red }}>
                {evaluateCondition(labAge, labOp, labTarget) ? 'True' : 'False'}
              </div>
              <ArrowDown size={24} color={COLORS.subtext} />
              <MemoryBlock name="result" value={evaluateCondition(labAge, labOp, labTarget) ? 'True' : 'False'} color={evaluateCondition(labAge, labOp, labTarget) ? COLORS.green : COLORS.red} />
            </motion.div>
          ) : (
             <div style={{ color: COLORS.subtext, fontStyle: 'italic' }}>Evaluate to see the result flow</div>
          )}
        </div>
      </div>

      {/* 18. REAL EXECUTION TRACE */}
      <SectionTitle badge="DEBUGGER">Execution Trace</SectionTitle>
      <div style={{ background: COLORS.panel, borderRadius: '16px', border: `1px solid ${COLORS.border}`, padding: '30px', marginBottom: '80px' }}>
        <div style={{ display: 'flex', gap: '40px', flexWrap: 'wrap' }}>
          
          <div style={{ flex: 1 }}>
            <div style={{ background: '#000', borderRadius: '8px', padding: '20px', fontFamily: '"JetBrains Mono", monospace', fontSize: '1.1rem', lineHeight: 1.8, border: `1px solid ${COLORS.border}` }}>
              <div style={{ background: traceStep === 1 ? 'rgba(59,130,246,0.2)' : 'transparent', padding: '0 8px', borderRadius: '4px' }}>1. age = 22</div>
              <div style={{ background: traceStep === 2 ? 'rgba(59,130,246,0.2)' : 'transparent', padding: '0 8px', borderRadius: '4px' }}>2. is_adult = age &gt;= 18</div>
              <div style={{ background: traceStep === 3 ? 'rgba(59,130,246,0.2)' : 'transparent', padding: '0 8px', borderRadius: '4px' }}>3. print(is_adult)</div>
            </div>
            <div style={{ display: 'flex', gap: '12px', marginTop: '24px' }}>
               <button onClick={() => setTraceStep(Math.max(0, traceStep - 1))} disabled={traceStep === 0} style={{ padding: '8px 16px', background: COLORS.bg, color: COLORS.text, border: `1px solid ${COLORS.border}`, borderRadius: '4px', cursor: traceStep === 0 ? 'not-allowed' : 'pointer' }}>Previous</button>
               <button onClick={() => setTraceStep(Math.min(3, traceStep + 1))} disabled={traceStep === 3} style={{ padding: '8px 16px', background: COLORS.blue, color: '#000', border: 'none', borderRadius: '4px', fontWeight: 800, cursor: traceStep === 3 ? 'not-allowed' : 'pointer' }}>Next Step</button>
               <button onClick={() => setTraceStep(0)} style={{ padding: '8px 16px', background: 'transparent', color: COLORS.subtext, border: 'none', cursor: 'pointer' }}>Reset</button>
            </div>
          </div>

          <div style={{ flex: 1.5, background: COLORS.bg, borderRadius: '8px', border: `1px solid ${COLORS.border}`, padding: '30px', minHeight: '250px' }}>
             {traceStep === 1 && (
               <motion.div initial={{ opacity: 0 }} animate={{ opacity: 1 }}>
                 <div style={{ color: COLORS.subtext, fontWeight: 800, marginBottom: '16px' }}>STEP 1: STORE VALUE</div>
                 <MemoryBlock name="age" value="22" color={COLORS.text} />
               </motion.div>
             )}
             {traceStep === 2 && (
               <motion.div initial={{ opacity: 0 }} animate={{ opacity: 1 }}>
                 <div style={{ color: COLORS.subtext, fontWeight: 800, marginBottom: '16px' }}>STEP 2: EVALUATE & STORE</div>
                 <div style={{ fontFamily: '"JetBrains Mono", monospace', fontSize: '1.1rem', marginBottom: '24px', display: 'flex', alignItems: 'center', gap: '12px' }}>
                   22 <span style={{ color: COLORS.purple }}>&gt;=</span> 18 <ArrowRight size={16} /> <span style={{ color: COLORS.green }}>True</span>
                 </div>
                 <div style={{ display: 'flex', gap: '20px' }}>
                   <MemoryBlock name="age" value="22" color={COLORS.text} />
                   <MemoryBlock name="is_adult" value="True" color={COLORS.green} />
                 </div>
               </motion.div>
             )}
             {traceStep === 3 && (
               <motion.div initial={{ opacity: 0 }} animate={{ opacity: 1 }}>
                 <div style={{ color: COLORS.subtext, fontWeight: 800, marginBottom: '16px' }}>STEP 3: PRINT</div>
                 <Terminal title="Output" ran={true}>
                   <div style={{ color: COLORS.green }}>True</div>
                 </Terminal>
               </motion.div>
             )}
             {traceStep === 0 && (
               <div style={{ color: COLORS.subtext, fontStyle: 'italic', display: 'flex', alignItems: 'center', justifyContent: 'center', height: '100%' }}>Click Next Step to begin trace</div>
             )}
          </div>
        </div>
      </div>

      {/* 22 & 23. BOOLEAN VS TEXT */}
      <div style={{ background: 'rgba(244,63,94,0.05)', borderRadius: '16px', border: `1px solid rgba(244,63,94,0.3)`, padding: '40px', marginBottom: '80px' }}>
        <div style={{ display: 'flex', alignItems: 'center', gap: '12px', color: COLORS.red, fontSize: '1.1rem', fontWeight: 900, letterSpacing: '1px', marginBottom: '32px' }}>
          <AlertTriangle size={24} /> DO NOT CONFUSE THEM
        </div>
        
        <div style={{ display: 'flex', gap: '40px', flexWrap: 'wrap' }}>
          <div style={{ flex: 1, display: 'flex', flexDirection: 'column', alignItems: 'center', gap: '16px', background: COLORS.bg, padding: '30px', borderRadius: '12px', border: `1px solid ${COLORS.border}` }}>
            <div style={{ color: COLORS.subtext, fontWeight: 800, letterSpacing: '1px' }}>TRUE VALUE</div>
            <div style={{ fontFamily: '"JetBrains Mono", monospace', fontSize: '2rem', fontWeight: 900, color: COLORS.green }}>True</div>
            <ArrowDown size={20} color={COLORS.subtext} />
            <div style={{ padding: '4px 16px', background: COLORS.green, color: '#000', borderRadius: '4px', fontFamily: '"JetBrains Mono", monospace', fontWeight: 900 }}>bool</div>
          </div>
          
          <div style={{ display: 'flex', alignItems: 'center' }}>
             <div style={{ fontSize: '1.5rem', fontWeight: 900, fontStyle: 'italic', color: COLORS.subtext }}>VS</div>
          </div>

          <div style={{ flex: 1, display: 'flex', flexDirection: 'column', alignItems: 'center', gap: '16px', background: COLORS.bg, padding: '30px', borderRadius: '12px', border: `1px solid ${COLORS.border}` }}>
            <div style={{ color: COLORS.subtext, fontWeight: 800, letterSpacing: '1px' }}>TEXT VALUE</div>
            <div style={{ fontFamily: '"JetBrains Mono", monospace', fontSize: '2rem', fontWeight: 900, color: COLORS.cyan }}>"True"</div>
            <ArrowDown size={20} color={COLORS.subtext} />
            <div style={{ padding: '4px 16px', background: 'rgba(255,255,255,0.1)', color: COLORS.subtext, borderRadius: '4px', fontFamily: '"JetBrains Mono", monospace', fontWeight: 900 }}>str</div>
          </div>
        </div>

        <p style={{ marginTop: '32px', textAlign: 'center', fontSize: '1.1rem', lineHeight: 1.6 }}>
          They look similar when displayed, but Python treats them as completely different types.
        </p>
      </div>

      {/* 25. MINI CHALLENGE */}
      <SectionTitle badge="CHALLENGE">Predict the Data</SectionTitle>
      <div style={{ background: COLORS.panel, borderRadius: '16px', border: `1px solid ${COLORS.border}`, padding: '40px', marginBottom: '80px', display: 'flex', gap: '40px', flexWrap: 'wrap' }}>
         <div style={{ flex: 1 }}>
            <div style={{ fontFamily: '"JetBrains Mono", monospace', fontSize: '1.1rem', lineHeight: 1.8, background: COLORS.bg, padding: '24px', borderRadius: '8px', border: `1px solid ${COLORS.border}` }}>
              <div>temperature = 30</div>
              <div>is_hot = temperature &gt; 25</div>
            </div>
            
            <div style={{ marginTop: '32px', fontSize: '1.1rem', fontWeight: 800 }}>What will <code style={{ color: COLORS.cyan }}>is_hot</code> contain?</div>
            
            {!chalRun ? (
              <div style={{ display: 'flex', gap: '16px', marginTop: '16px' }}>
                <button onClick={() => setChalAns(true)} style={{ flex: 1, padding: '16px', background: chalAns === true ? 'rgba(16,185,129,0.2)' : COLORS.bg, border: `2px solid ${chalAns === true ? COLORS.green : COLORS.border}`, color: chalAns === true ? COLORS.green : COLORS.text, borderRadius: '8px', fontSize: '1.1rem', fontWeight: 800, cursor: 'pointer' }}>True</button>
                <button onClick={() => setChalAns(false)} style={{ flex: 1, padding: '16px', background: chalAns === false ? 'rgba(244,63,94,0.2)' : COLORS.bg, border: `2px solid ${chalAns === false ? COLORS.red : COLORS.border}`, color: chalAns === false ? COLORS.red : COLORS.text, borderRadius: '8px', fontSize: '1.1rem', fontWeight: 800, cursor: 'pointer' }}>False</button>
              </div>
            ) : (
              <div style={{ marginTop: '24px', padding: '16px', background: 'rgba(16,185,129,0.1)', border: `1px solid ${COLORS.green}`, borderRadius: '8px', display: 'flex', alignItems: 'center', gap: '12px' }}>
                <CheckCircle2 color={COLORS.green} size={24} />
                <span style={{ fontSize: '1.1rem', fontWeight: 800, color: COLORS.green }}>The correct answer is True</span>
              </div>
            )}

            {!chalRun && (
              <button onClick={() => setChalRun(true)} disabled={chalAns === null} style={{ width: '100%', marginTop: '24px', padding: '16px', background: COLORS.text, color: '#000', border: 'none', borderRadius: '8px', fontSize: '1.1rem', fontWeight: 800, cursor: chalAns === null ? 'not-allowed' : 'pointer', opacity: chalAns === null ? 0.5 : 1 }}>
                CHECK ANSWER
              </button>
            )}
         </div>

         <div style={{ flex: 1, display: 'flex', alignItems: 'center', justifyContent: 'center' }}>
            {chalRun && (
              <motion.div initial={{ opacity: 0, x: 20 }} animate={{ opacity: 1, x: 0 }} style={{ display: 'flex', flexDirection: 'column', alignItems: 'center', gap: '12px' }}>
                <div style={{ fontFamily: '"JetBrains Mono", monospace', fontSize: '1.1rem' }}>temperature <ArrowRight size={16} style={{ display: 'inline' }} /> 30</div>
                <ArrowDown size={20} color={COLORS.subtext} />
                <div style={{ fontFamily: '"JetBrains Mono", monospace', fontSize: '1.5rem', fontWeight: 800 }}>30 &gt; 25</div>
                <ArrowDown size={20} color={COLORS.subtext} />
                <div style={{ fontFamily: '"JetBrains Mono", monospace', fontSize: '2rem', fontWeight: 900, color: COLORS.green }}>True</div>
                <ArrowDown size={20} color={COLORS.subtext} />
                <MemoryBlock name="is_hot" value="True" color={COLORS.green} />
              </motion.div>
            )}
         </div>
      </div>

      {/* 26. FINAL MENTAL MODEL */}
      <SectionTitle badge="SUMMARY">Final Mental Model</SectionTitle>
      <div style={{ display: 'flex', justifyContent: 'center', marginBottom: '80px' }}>
        <div style={{ display: 'flex', flexDirection: 'column', alignItems: 'center', gap: '20px', background: COLORS.panel, padding: '60px', borderRadius: '24px', border: `1px solid ${COLORS.border}`, minWidth: '400px' }}>
          
          <div style={{ color: COLORS.subtext, fontWeight: 800, letterSpacing: '1px' }}>INPUT VALUE</div>
          <div style={{ fontFamily: '"JetBrains Mono", monospace', fontSize: '1.5rem', fontWeight: 800 }}>age = 22</div>
          
          <ArrowDown size={32} color={COLORS.subtext} />
          
          <div style={{ color: COLORS.subtext, fontWeight: 800, letterSpacing: '1px' }}>COMPARISON</div>
          <div style={{ fontFamily: '"JetBrains Mono", monospace', fontSize: '1.5rem', fontWeight: 800 }}>age &gt;= 18</div>
          
          <ArrowDown size={32} color={COLORS.subtext} />
          
          <div style={{ color: COLORS.subtext, fontWeight: 800, letterSpacing: '1px' }}>PYTHON CHECKS</div>
          <div style={{ fontFamily: '"JetBrains Mono", monospace', fontSize: '2.5rem', fontWeight: 900, color: COLORS.green }}>True</div>
          
          <ArrowDown size={32} color={COLORS.subtext} />
          
          <div style={{ color: COLORS.subtext, fontWeight: 800, letterSpacing: '1px' }}>BOOLEAN VALUE</div>
          <div style={{ fontFamily: '"JetBrains Mono", monospace', fontSize: '1.5rem', fontWeight: 800 }}>is_adult = True</div>

          <ArrowDown size={32} color={COLORS.subtext} />

          <div style={{ color: COLORS.blue, fontWeight: 900, letterSpacing: '2px', padding: '12px 24px', background: 'rgba(59,130,246,0.1)', border: `1px solid ${COLORS.blue}`, borderRadius: '8px' }}>STORED DATA</div>

        </div>
      </div>

      {/* 27 & 28. RECAP AND FUTURE CONNECTION */}
      <div style={{ display: 'flex', gap: '40px', flexWrap: 'wrap' }}>
        <div style={{ flex: 2, background: COLORS.bg, borderRadius: '16px', border: `1px solid ${COLORS.border}`, padding: '40px' }}>
          <h3 style={{ fontSize: '1.5rem', fontWeight: 900, marginBottom: '32px' }}>The Three Rules</h3>
          
          <div style={{ display: 'flex', flexDirection: 'column', gap: '24px' }}>
            <div style={{ display: 'flex', gap: '16px' }}>
              <div style={{ width: '32px', height: '32px', background: COLORS.text, color: '#000', borderRadius: '50%', display: 'flex', alignItems: 'center', justifyContent: 'center', fontWeight: 900, flexShrink: 0 }}>1</div>
              <div style={{ fontSize: '1.1rem', fontWeight: 600 }}>A comparison produces a value.</div>
            </div>
            <div style={{ display: 'flex', gap: '16px' }}>
              <div style={{ width: '32px', height: '32px', background: COLORS.text, color: '#000', borderRadius: '50%', display: 'flex', alignItems: 'center', justifyContent: 'center', fontWeight: 900, flexShrink: 0 }}>2</div>
              <div style={{ fontSize: '1.1rem', fontWeight: 600 }}>That value can be <code style={{ color: COLORS.green }}>True</code> or <code style={{ color: COLORS.red }}>False</code>.</div>
            </div>
            <div style={{ display: 'flex', gap: '16px' }}>
              <div style={{ width: '32px', height: '32px', background: COLORS.text, color: '#000', borderRadius: '50%', display: 'flex', alignItems: 'center', justifyContent: 'center', fontWeight: 900, flexShrink: 0 }}>3</div>
              <div style={{ fontSize: '1.1rem', fontWeight: 600 }}>A Boolean value can be stored in a variable.</div>
            </div>
          </div>
        </div>

        <div style={{ flex: 1, background: 'linear-gradient(135deg, rgba(168,85,247,0.1), rgba(59,130,246,0.1))', borderRadius: '16px', border: '1px solid rgba(168,85,247,0.3)', padding: '40px', display: 'flex', flexDirection: 'column', alignItems: 'center', justifyContent: 'center', textAlign: 'center' }}>
          <div style={{ color: COLORS.purple, fontWeight: 900, letterSpacing: '1px', marginBottom: '16px' }}>COMING SOON</div>
          <div style={{ fontSize: '1.1rem', fontWeight: 600, color: COLORS.text, lineHeight: 1.6 }}>
            You will soon use Boolean values to make programs behave differently.
          </div>
        </div>
      </div>

    </div>
  );
};

export default BooleanDataLab;
