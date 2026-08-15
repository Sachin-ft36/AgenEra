import React, { useState, useEffect } from 'react';
import { motion, AnimatePresence } from 'framer-motion';
import { 
  Play, Eye, CheckCircle2, XCircle, ArrowRight, BookOpen, 
  Brain, FastForward, SkipForward, AlertTriangle, Terminal, 
  Code2, AlignLeft, Search, Fingerprint, Database, Check,
  RotateCcw, Lock
} from 'lucide-react';
import { useLearningStore } from '../../../store/useLearningStore';
import { InteractionBlock } from '../blocks/InteractionBlock';

const COLORS = {
  bg: '#09090b',
  panel: '#18181b',
  border: '#27272a',
  text: '#f8fafc',
  subtext: '#94a3b8',
  blue: '#3b82f6',
  cyan: '#06b6d4',
  green: '#10b981',
  amber: '#f59e0b',
  purple: '#a855f7',
  pink: '#ec4899',
  red: '#ef4444'
};

const CodeEditor: React.FC<{ code: string; highlightLine?: number; title?: string }> = ({ code, highlightLine = -1, title = "main.py" }) => {
  const lines = code.trim().split('\n');
  
  const highlightCode = (text: string) => {
    let escaped = text.replace(/</g, '&lt;').replace(/>/g, '&gt;');
    
    // Stash strings to avoid conflicts
    const strings: string[] = [];
    let tokenized = escaped.replace(/(".*?")/g, (match) => {
      strings.push(match);
      return `__STR${strings.length - 1}__`;
    });

    // Use placeholders so we don't accidentally replace characters inside HTML tags
    tokenized = tokenized
      .replace(/\b(print)\b/g, '§KW$1§')
      .replace(/([a-zA-Z_]\w*)\s*(?==)/g, '§VAR$1§')
      .replace(/\b(\d+\.?\d*)\b/g, '§NUM$1§')
      .replace(/(=|\+|\*)/g, '§OP$1§');
      
    // Replace placeholders with HTML
    tokenized = tokenized
      .replace(/§KW(.*?)§/g, '<span style="color:#dcdcaa">$1</span>')
      .replace(/§VAR(.*?)§/g, '<span style="color:#9cdcfe">$1</span>')
      .replace(/§NUM(.*?)§/g, '<span style="color:#b5cea8">$1</span>')
      .replace(/§OP(.*?)§/g, '<span style="color:#d4d4d4">$1</span>');

    // Restore strings directly to HTML
    tokenized = tokenized.replace(/__STR(\d+)__/g, (_, i) => {
      return `<span style="color:#ce9178">${strings[parseInt(i)]}</span>`;
    });

    return tokenized;
  };

  return (
    <div style={{ background: '#000', borderRadius: '16px', border: `1px solid ${COLORS.border}`, overflow: 'hidden', width: '100%' }}>
      <div style={{ display: 'flex', alignItems: 'center', justifyContent: 'space-between', padding: '12px 20px', background: 'rgba(255,255,255,0.03)', borderBottom: `1px solid ${COLORS.border}` }}>
        <div style={{ display: 'flex', alignItems: 'center', gap: '8px', color: COLORS.subtext, fontSize: '0.85rem', fontWeight: 600 }}>
          <Code2 size={16} color={COLORS.blue} /> {title}
        </div>
        <div style={{ display: 'flex', gap: '6px' }}>
          <div style={{ width: '10px', height: '10px', borderRadius: '50%', background: '#f87171' }}></div>
          <div style={{ width: '10px', height: '10px', borderRadius: '50%', background: '#fbbf24' }}></div>
          <div style={{ width: '10px', height: '10px', borderRadius: '50%', background: '#34d399' }}></div>
        </div>
      </div>
      <div style={{ padding: '24px 20px', fontFamily: '"JetBrains Mono", monospace', fontSize: '1.1rem', lineHeight: 1.6, position: 'relative' }}>
        {lines.map((line, idx) => (
          <div key={idx} style={{ 
            display: 'flex', 
            background: highlightLine === idx ? 'rgba(59,130,246,0.15)' : 'transparent',
            borderLeft: highlightLine === idx ? `3px solid ${COLORS.blue}` : '3px solid transparent',
            marginLeft: '-20px',
            paddingLeft: '17px',
            transition: 'background 0.3s ease'
          }}>
            <div style={{ color: '#4b5563', width: '30px', userSelect: 'none', textAlign: 'right', paddingRight: '16px' }}>{idx + 1}</div>
            <div style={{ color: '#e2e8f0', whiteSpace: 'pre' }} dangerouslySetInnerHTML={{ __html: highlightCode(line) }} />
          </div>
        ))}
      </div>
    </div>
  );
};


export const PredictionBeforeRunLab: React.FC = () => {
  const { activeTaskId, recordEvidence } = useLearningStore();

  const [stepEngineStage, setStepEngineStage] = useState(-1);

  // LAB ENGINE STATE
  const [currentCase, setCurrentCase] = useState(1);
  const [labState, setLabState] = useState<'predict' | 'run' | 'explain' | 'finished'>('predict');
  const [predictionVal, setPredictionVal] = useState('');
  const [explanationVal, setExplanationVal] = useState('');
  const [explanationFeedback, setExplanationFeedback] = useState<{ok: boolean, msg: string} | null>(null);
  
  const checkExplanationLogic = () => {
    const lower = explanationVal.toLowerCase();
    
    switch(currentCase) {
      case 1:
        if (lower.length < 5) return { ok: false, msg: "Explain a bit more!" };
        return { ok: true, msg: "Great!" };
      case 2:
        if (lower.includes("string") || lower.includes("text")) return { ok: false, msg: "These are integers, not strings. There are no quotes." };
        if (lower.includes("add") || lower.includes("sum") || lower.includes("math") || lower.includes("plus") || lower.includes("number") || lower.includes("integer") || lower.includes("int")) return { ok: true, msg: "Exactly! It's standard integer math." };
        return { ok: false, msg: "What operation is happening here? Mention addition or numbers." };
      case 3:
        if (lower.includes("int") || lower.includes("integer") || lower.includes("number")) return { ok: false, msg: "Look at the quotes around '10'. It's not a number!" };
        if (lower.includes("string") || lower.includes("text") || lower.includes("quote")) return { ok: true, msg: "Spot on! The quotes make it a string." };
        return { ok: false, msg: "Mention the data type of x." };
      case 4:
        if (lower.includes("int") || lower.includes("integer") || lower.includes("number") || lower.includes("math")) return { ok: false, msg: "Look closely at the quotes! These are strings, not integers." };
        if (lower.includes("string") || lower.includes("text") || lower.includes("join") || lower.includes("concat") || lower.includes("combine") || lower.includes("together") || lower.includes("append")) return { ok: true, msg: "Perfect! When you 'add' strings, they just stick together side-by-side." };
        return { ok: false, msg: "What happens when you use '+' with strings? Mention words like 'string' or 'join'." };
      case 5:
        if (lower.includes("add") && !lower.includes("can't") && !lower.includes("cannot") && !lower.includes("error")) return { ok: false, msg: "Are we allowed to add these together?" };
        if (lower.includes("type") || lower.includes("string") || lower.includes("int") || lower.includes("error") || lower.includes("different")) return { ok: true, msg: "Correct! Python refuses to add a string and an integer." };
        return { ok: false, msg: "Mention the types of the two values and why they don't mix." };
      default:
        return { ok: true, msg: "" };
    }
  };
  
  const LAB_CASES = [
    { id: 1, code: `x = 10\nprint(x)`, expected: '10' },
    { id: 2, code: `x = 10\nprint(x + 5)`, expected: '15' },
    { id: 3, code: `x = "10"\nprint(x)`, expected: '10' },
    { id: 4, code: `x = "10"\nprint(x + "5")`, expected: '105' },
    { id: 5, code: `x = "10"\nprint(x + 5)`, expected: 'TypeError', isError: true }
  ];

  return (
    <div style={{ maxWidth: '1000px', margin: '0 auto', fontFamily: '"Inter", sans-serif', color: COLORS.text, paddingBottom: '80px', paddingTop: '40px', zoom: 0.9 }}>
      
      {/* 1. HERO SECTION */}
      <div style={{ textAlign: 'center', marginBottom: '80px' }}>
        <div style={{ color: COLORS.subtext, fontSize: '0.85rem', fontWeight: 900, letterSpacing: '2px', marginBottom: '16px', textTransform: 'uppercase' }}>
          SECTION 04
        </div>
        <div style={{ display: 'inline-block', background: 'rgba(59,130,246,0.1)', color: COLORS.blue, padding: '6px 16px', borderRadius: '20px', fontSize: '0.8rem', fontWeight: 800, letterSpacing: '1px', textTransform: 'uppercase', marginBottom: '24px', border: `1px solid rgba(59,130,246,0.3)` }}>
          Predict Before You Run
        </div>
        
        <h1 style={{ fontSize: '3.5rem', fontWeight: 900, letterSpacing: '-1.5px', marginTop: 0, marginBottom: '24px', color: '#f8fafc', lineHeight: 1.1 }}>
          Predict Before You Run
        </h1>
        <p style={{ fontSize: '1.4rem', color: COLORS.subtext, maxWidth: '700px', margin: '0 auto', fontWeight: 500, lineHeight: 1.5, marginBottom: '60px' }}>
          "Strong programmers don't only run code. They think about what the code will do first."
        </p>

        {/* Central Mental Loop Visual */}
        <div style={{ background: COLORS.panel, borderRadius: '24px', border: `1px solid ${COLORS.border}`, padding: '60px 40px', display: 'flex', flexDirection: 'column', gap: '32px' }}>
          
          <div style={{ display: 'flex', alignItems: 'flex-start', justifyContent: 'space-between', flexWrap: 'wrap', gap: '16px' }}>
            
            <div style={{ flex: 1, display: 'flex', flexDirection: 'column', alignItems: 'center', gap: '16px' }}>
              <div style={{ background: 'rgba(168,85,247,0.1)', padding: '24px', borderRadius: '20px', color: COLORS.purple, border: `1px solid rgba(168,85,247,0.3)`, boxShadow: '0 10px 30px rgba(168,85,247,0.1)' }}>
                <Eye size={40} />
              </div>
              <div style={{ textAlign: 'center' }}>
                <div style={{ fontSize: '1.2rem', fontWeight: 900, letterSpacing: '1px', color: COLORS.text, marginBottom: '8px' }}>READ</div>
                <div style={{ fontSize: '0.9rem', color: COLORS.subtext, lineHeight: 1.4 }}>Inspect the code.</div>
              </div>
            </div>

            <ArrowRight size={32} color={COLORS.subtext} style={{ alignSelf: 'center', marginTop: '-40px' }} />

            <div style={{ flex: 1, display: 'flex', flexDirection: 'column', alignItems: 'center', gap: '16px' }}>
              <div style={{ background: 'rgba(245,158,11,0.1)', padding: '24px', borderRadius: '20px', color: COLORS.amber, border: `1px solid rgba(245,158,11,0.3)`, boxShadow: '0 10px 30px rgba(245,158,11,0.1)' }}>
                <Brain size={40} />
              </div>
              <div style={{ textAlign: 'center' }}>
                <div style={{ fontSize: '1.2rem', fontWeight: 900, letterSpacing: '1px', color: COLORS.text, marginBottom: '8px' }}>PREDICT</div>
                <div style={{ fontSize: '0.9rem', color: COLORS.subtext, lineHeight: 1.4 }}>What will happen?</div>
              </div>
            </div>

            <ArrowRight size={32} color={COLORS.subtext} style={{ alignSelf: 'center', marginTop: '-40px' }} />

            <div style={{ flex: 1, display: 'flex', flexDirection: 'column', alignItems: 'center', gap: '16px' }}>
              <div style={{ background: 'rgba(59,130,246,0.1)', padding: '24px', borderRadius: '20px', color: COLORS.blue, border: `1px solid rgba(59,130,246,0.3)`, boxShadow: '0 10px 30px rgba(59,130,246,0.1)' }}>
                <Play size={40} fill={COLORS.blue} />
              </div>
              <div style={{ textAlign: 'center' }}>
                <div style={{ fontSize: '1.2rem', fontWeight: 900, letterSpacing: '1px', color: COLORS.text, marginBottom: '8px' }}>RUN</div>
                <div style={{ fontSize: '0.9rem', color: COLORS.subtext, lineHeight: 1.4 }}>Let Python execute.</div>
              </div>
            </div>

            <ArrowRight size={32} color={COLORS.subtext} style={{ alignSelf: 'center', marginTop: '-40px' }} />

            <div style={{ flex: 1, display: 'flex', flexDirection: 'column', alignItems: 'center', gap: '16px' }}>
              <div style={{ background: 'rgba(16,185,129,0.1)', padding: '24px', borderRadius: '20px', color: COLORS.green, border: `1px solid rgba(16,185,129,0.3)`, boxShadow: '0 10px 30px rgba(16,185,129,0.1)' }}>
                <Search size={40} />
              </div>
              <div style={{ textAlign: 'center' }}>
                <div style={{ fontSize: '1.2rem', fontWeight: 900, letterSpacing: '1px', color: COLORS.text, marginBottom: '8px' }}>COMPARE</div>
                <div style={{ fontSize: '0.9rem', color: COLORS.subtext, lineHeight: 1.4 }}>Were you right?</div>
              </div>
            </div>

            <ArrowRight size={32} color={COLORS.subtext} style={{ alignSelf: 'center', marginTop: '-40px' }} />

            <div style={{ flex: 1, display: 'flex', flexDirection: 'column', alignItems: 'center', gap: '16px' }}>
              <div style={{ background: 'rgba(236,72,153,0.1)', padding: '24px', borderRadius: '20px', color: COLORS.pink, border: `1px solid rgba(236,72,153,0.3)`, boxShadow: '0 10px 30px rgba(236,72,153,0.1)' }}>
                <BookOpen size={40} />
              </div>
              <div style={{ textAlign: 'center' }}>
                <div style={{ fontSize: '1.2rem', fontWeight: 900, letterSpacing: '1px', color: COLORS.text, marginBottom: '8px' }}>EXPLAIN</div>
                <div style={{ fontSize: '0.9rem', color: COLORS.subtext, lineHeight: 1.4 }}>Why did it happen?</div>
              </div>
            </div>
            
          </div>
        </div>
      </div>

      {/* 2. WHY PREDICTION MATTERS */}
      <div style={{ marginBottom: '100px', background: 'linear-gradient(to bottom, #18181b, #09090b)', borderRadius: '24px', border: `1px solid ${COLORS.border}`, padding: '60px 40px' }}>
        <h2 style={{ fontSize: '2rem', fontWeight: 900, letterSpacing: '-0.5px', marginBottom: '16px', textAlign: 'center' }}>Why Predict Before Running?</h2>
        <p style={{ fontSize: '1.2rem', color: COLORS.subtext, textAlign: 'center', marginBottom: '40px', maxWidth: '800px', margin: '0 auto 40px' }}>
          If you run every piece of code immediately, you can see the answer without understanding how the answer was produced. Prediction forces your brain to <strong>simulate the program</strong>.
        </p>
        
        <div style={{ display: 'flex', justifyContent: 'center', gap: '40px', flexWrap: 'wrap' }}>
          
          <div style={{ flex: 1, minWidth: '300px', background: COLORS.bg, borderRadius: '16px', border: `1px solid ${COLORS.border}`, padding: '32px', display: 'flex', flexDirection: 'column', alignItems: 'center', gap: '20px' }}>
            <div style={{ fontSize: '1rem', fontWeight: 900, color: COLORS.amber, letterSpacing: '2px' }}>YOUR MENTAL MODEL</div>
            <div style={{ display: 'flex', flexDirection: 'column', alignItems: 'center', gap: '12px' }}>
              <Code2 color={COLORS.subtext} size={24} />
              <ArrowRight style={{ transform: 'rotate(90deg)' }} color={COLORS.border} size={20} />
              <div style={{ background: 'rgba(245,158,11,0.1)', border: `1px solid ${COLORS.amber}`, padding: '16px', borderRadius: '12px', color: COLORS.amber, fontWeight: 700 }}>Mental Execution</div>
              <ArrowRight style={{ transform: 'rotate(90deg)' }} color={COLORS.border} size={20} />
              <div style={{ background: '#f59e0b', color: '#000', padding: '12px 24px', borderRadius: '8px', fontWeight: 900 }}>PREDICTION</div>
            </div>
          </div>

          <div style={{ display: 'flex', alignItems: 'center', color: COLORS.subtext, fontWeight: 900, fontSize: '1.5rem' }}>
            VS
          </div>

          <div style={{ flex: 1, minWidth: '300px', background: COLORS.bg, borderRadius: '16px', border: `1px solid ${COLORS.border}`, padding: '32px', display: 'flex', flexDirection: 'column', alignItems: 'center', gap: '20px' }}>
            <div style={{ fontSize: '1rem', fontWeight: 900, color: COLORS.blue, letterSpacing: '2px' }}>PYTHON EXECUTION</div>
            <div style={{ display: 'flex', flexDirection: 'column', alignItems: 'center', gap: '12px' }}>
              <Code2 color={COLORS.subtext} size={24} />
              <ArrowRight style={{ transform: 'rotate(90deg)' }} color={COLORS.border} size={20} />
              <div style={{ background: 'rgba(59,130,246,0.1)', border: `1px solid ${COLORS.blue}`, padding: '16px', borderRadius: '12px', color: COLORS.blue, fontWeight: 700 }}>Python Interpreter</div>
              <ArrowRight style={{ transform: 'rotate(90deg)' }} color={COLORS.border} size={20} />
              <div style={{ background: '#3b82f6', color: '#fff', padding: '12px 24px', borderRadius: '8px', fontWeight: 900 }}>ACTUAL RESULT</div>
            </div>
          </div>

        </div>
        
        <div style={{ marginTop: '40px', textAlign: 'center', color: COLORS.text, fontSize: '1.2rem', fontWeight: 600, background: 'rgba(16,185,129,0.1)', border: `1px solid rgba(16,185,129,0.3)`, padding: '24px', borderRadius: '16px' }}>
          <CheckCircle2 color={COLORS.green} style={{ display: 'inline-block', verticalAlign: 'middle', marginRight: '12px' }} size={24} />
          The goal is not to be correct every time. The goal is to discover where your mental model differs from Python.
        </div>
      </div>

      {/* 17. MENTAL EXECUTION (STEP-BY-STEP SIMULATOR) */}
      <div style={{ marginBottom: '100px' }}>
        <h2 style={{ fontSize: '2rem', fontWeight: 900, letterSpacing: '-0.5px', marginBottom: '16px', textAlign: 'center' }}>Run the Program in Your Head</h2>
        <p style={{ fontSize: '1.2rem', color: COLORS.subtext, textAlign: 'center', marginBottom: '40px' }}>
          Do not let them run immediately. Instead, manually trace what Python does line by line.
        </p>

        <InteractionBlock type="interactive" isCompleted={stepEngineStage >= 7}>
        <div style={{ background: COLORS.panel, borderRadius: '24px', border: `1px solid ${COLORS.border}`, padding: '40px' }}>
          
          <div style={{ display: 'flex', justifyContent: 'space-between', alignItems: 'center', marginBottom: '24px' }}>
            <div style={{ fontSize: '0.9rem', fontWeight: 900, color: COLORS.subtext, letterSpacing: '2px' }}>STEP-BY-STEP EXECUTION</div>
            
            {/* Controls */}
            <div style={{ display: 'flex', gap: '8px' }}>
              <button 
                onClick={() => setStepEngineStage(-1)}
                style={{ background: COLORS.bg, border: `1px solid ${COLORS.border}`, color: COLORS.text, padding: '8px 16px', borderRadius: '8px', cursor: 'pointer', display: 'flex', alignItems: 'center', gap: '8px', fontWeight: 600 }}
              >
                <RotateCcw size={16} /> Reset
              </button>
              <button 
                onClick={() => {
                  if (stepEngineStage < 7) {
                    const nextStage = stepEngineStage + 1;
                    setStepEngineStage(nextStage);
                    if (nextStage >= 7 && activeTaskId) recordEvidence(activeTaskId, 'req_pbr_trace', true);
                  }
                }}
                disabled={stepEngineStage >= 7}
                style={{ background: stepEngineStage >= 7 ? COLORS.border : COLORS.purple, color: '#fff', border: 'none', padding: '8px 24px', borderRadius: '8px', cursor: stepEngineStage >= 7 ? 'not-allowed' : 'pointer', display: 'flex', alignItems: 'center', gap: '8px', fontWeight: 600, boxShadow: stepEngineStage >= 7 ? 'none' : '0 4px 15px rgba(168,85,247,0.4)' }}
              >
                <FastForward size={16} /> {stepEngineStage === -1 ? 'Start Trace' : 'Next Step'}
              </button>
            </div>
          </div>

          <div style={{ display: 'flex', gap: '24px', flexWrap: 'wrap' }}>
            
            {/* LEFT: CODE */}
            <div style={{ flex: 1, minWidth: '300px' }}>
              <CodeEditor 
                code={`x = 5\ny = 3\nresult = x + y\nprint(result)`}
                highlightLine={stepEngineStage === 0 || stepEngineStage === 1 ? 0 : stepEngineStage === 2 || stepEngineStage === 3 ? 1 : stepEngineStage === 4 || stepEngineStage === 5 ? 2 : stepEngineStage === 6 || stepEngineStage === 7 ? 3 : -1}
              />
              
              <div style={{ marginTop: '24px', background: '#000', border: `1px solid ${COLORS.border}`, borderRadius: '12px', overflow: 'hidden' }}>
                 <div style={{ padding: '8px 16px', background: 'rgba(255,255,255,0.05)', fontSize: '0.8rem', fontWeight: 800, color: COLORS.subtext, letterSpacing: '1px' }}>TERMINAL OUTPUT</div>
                 <div style={{ padding: '24px', fontFamily: '"JetBrains Mono", monospace', fontSize: '1.2rem', color: '#e2e8f0', minHeight: '80px', display: 'flex', alignItems: 'center' }}>
                   {stepEngineStage >= 7 ? '8' : <span style={{ opacity: 0.3 }}>Waiting for execution...</span>}
                 </div>
              </div>
            </div>

            {/* RIGHT: PROGRAM STATE */}
            <div style={{ width: '320px', background: COLORS.bg, borderRadius: '16px', border: `1px solid ${COLORS.border}`, padding: '24px', display: 'flex', flexDirection: 'column' }}>
              <div style={{ display: 'flex', alignItems: 'center', gap: '12px', marginBottom: '24px', paddingBottom: '16px', borderBottom: `1px solid ${COLORS.border}` }}>
                <Database size={24} color={COLORS.cyan} />
                <div style={{ fontSize: '1.1rem', fontWeight: 800, color: COLORS.text }}>PROGRAM STATE</div>
              </div>

              <div style={{ flex: 1, display: 'flex', flexDirection: 'column', gap: '16px' }}>
                
                <AnimatePresence>
                  {stepEngineStage >= 1 && (
                    <motion.div initial={{ opacity: 0, x: 20 }} animate={{ opacity: 1, x: 0 }} style={{ background: COLORS.panel, border: `1px solid ${COLORS.border}`, borderRadius: '12px', overflow: 'hidden' }}>
                      <div style={{ padding: '8px 16px', background: 'rgba(59,130,246,0.1)', borderBottom: `1px solid ${COLORS.border}`, color: COLORS.blue, fontWeight: 700, display: 'flex', justifyContent: 'space-between', fontFamily: '"JetBrains Mono", monospace' }}>
                        <span>x</span>
                        <span style={{ color: COLORS.subtext, fontSize: '0.8rem' }}>int</span>
                      </div>
                      <div style={{ padding: '16px', fontSize: '1.5rem', fontWeight: 900, fontFamily: '"JetBrains Mono", monospace', textAlign: 'center' }}>
                        5
                      </div>
                    </motion.div>
                  )}

                  {stepEngineStage >= 3 && (
                    <motion.div initial={{ opacity: 0, x: 20 }} animate={{ opacity: 1, x: 0 }} style={{ background: COLORS.panel, border: `1px solid ${COLORS.border}`, borderRadius: '12px', overflow: 'hidden' }}>
                      <div style={{ padding: '8px 16px', background: 'rgba(59,130,246,0.1)', borderBottom: `1px solid ${COLORS.border}`, color: COLORS.blue, fontWeight: 700, display: 'flex', justifyContent: 'space-between', fontFamily: '"JetBrains Mono", monospace' }}>
                        <span>y</span>
                        <span style={{ color: COLORS.subtext, fontSize: '0.8rem' }}>int</span>
                      </div>
                      <div style={{ padding: '16px', fontSize: '1.5rem', fontWeight: 900, fontFamily: '"JetBrains Mono", monospace', textAlign: 'center' }}>
                        3
                      </div>
                    </motion.div>
                  )}

                  {stepEngineStage >= 5 && (
                    <motion.div initial={{ opacity: 0, x: 20 }} animate={{ opacity: 1, x: 0 }} style={{ background: COLORS.panel, border: `1px solid ${COLORS.border}`, borderRadius: '12px', overflow: 'hidden', boxShadow: '0 0 20px rgba(16,185,129,0.1)' }}>
                      <div style={{ padding: '8px 16px', background: 'rgba(16,185,129,0.1)', borderBottom: `1px solid ${COLORS.border}`, color: COLORS.green, fontWeight: 700, display: 'flex', justifyContent: 'space-between', fontFamily: '"JetBrains Mono", monospace' }}>
                        <span>result</span>
                        <span style={{ color: COLORS.subtext, fontSize: '0.8rem' }}>int</span>
                      </div>
                      <div style={{ padding: '16px', fontSize: '2rem', fontWeight: 900, color: COLORS.green, fontFamily: '"JetBrains Mono", monospace', textAlign: 'center' }}>
                        8
                      </div>
                    </motion.div>
                  )}
                </AnimatePresence>
                
                {stepEngineStage < 1 && (
                  <div style={{ textAlign: 'center', color: COLORS.subtext, opacity: 0.5, fontStyle: 'italic', padding: '40px 0' }}>
                    Memory is empty.<br/>Click "Start Trace" to begin.
                  </div>
                )}
              </div>

            </div>
          </div>
        </div>
        </InteractionBlock>
      </div>

      {/* 14. PREDICTION LAB */}
      <div style={{ marginBottom: '100px' }}>
        <h2 style={{ fontSize: '2rem', fontWeight: 900, letterSpacing: '-0.5px', marginBottom: '16px', textAlign: 'center' }}>Prediction Lab</h2>
        <p style={{ fontSize: '1.2rem', color: COLORS.subtext, textAlign: 'center', marginBottom: '40px' }}>
          Test your mental execution across 5 small programs.
        </p>

        {/* Timeline */}
        <div style={{ display: 'flex', justifyContent: 'center', gap: '8px', marginBottom: '40px' }}>
          {LAB_CASES.map((c) => (
            <div key={c.id} style={{ 
              background: currentCase > c.id ? 'rgba(16,185,129,0.1)' : currentCase === c.id ? 'rgba(168,85,247,0.1)' : COLORS.bg,
              border: currentCase > c.id ? `1px solid ${COLORS.green}` : currentCase === c.id ? `1px solid ${COLORS.purple}` : `1px solid ${COLORS.border}`,
              color: currentCase > c.id ? COLORS.green : currentCase === c.id ? COLORS.purple : COLORS.subtext,
              padding: '12px 24px', borderRadius: '12px', fontSize: '0.9rem', fontWeight: 700,
              display: 'flex', alignItems: 'center', gap: '8px'
            }}>
              CASE 0{c.id}
              {currentCase > c.id && <Check size={16} />}
            </div>
          ))}
        </div>

        {/* Active Case */}
        <InteractionBlock type="interactive" isCompleted={labState === 'finished'}>
        <div style={{ background: COLORS.panel, borderRadius: '24px', border: `1px solid ${COLORS.border}`, padding: '40px', display: 'flex', flexDirection: 'column', gap: '32px', position: 'relative' }}>
          
          <div style={{ display: 'flex', gap: '32px', flexWrap: 'wrap' }}>
            
            {/* Code Panel */}
            <div style={{ flex: 1, minWidth: '300px' }}>
              <CodeEditor code={LAB_CASES[currentCase - 1].code} title={`case_0${currentCase}.py`} />
            </div>

            {/* Interaction Panel */}
            <div style={{ flex: 1, minWidth: '300px', display: 'flex', flexDirection: 'column', gap: '24px' }}>
              
              {/* Predict Step */}
              <div style={{ background: COLORS.bg, borderRadius: '16px', border: `1px solid ${COLORS.border}`, padding: '24px', opacity: labState === 'predict' ? 1 : 0.6 }}>
                <div style={{ fontSize: '0.9rem', fontWeight: 900, color: COLORS.amber, letterSpacing: '1px', marginBottom: '16px', display: 'flex', alignItems: 'center', gap: '8px' }}>
                  <Brain size={18} /> STEP 1: PREDICT
                </div>
                <div style={{ marginBottom: '16px' }}>What will Python output?</div>
                <input 
                  type="text" 
                  value={predictionVal}
                  onChange={(e) => setPredictionVal(e.target.value)}
                  disabled={labState !== 'predict'}
                  style={{ width: '100%', padding: '16px', background: '#000', border: `1px solid ${COLORS.border}`, borderRadius: '8px', color: COLORS.text, fontSize: '1.2rem', fontFamily: '"JetBrains Mono", monospace' }}
                  placeholder="Enter expected output..."
                />
                
                {labState === 'predict' && (
                  <button 
                    onClick={() => {
                      if (predictionVal.trim()) setLabState('run');
                    }}
                    style={{ width: '100%', marginTop: '16px', padding: '16px', background: COLORS.blue, color: '#fff', border: 'none', borderRadius: '8px', fontSize: '1.1rem', fontWeight: 800, cursor: 'pointer', display: 'flex', alignItems: 'center', justifyContent: 'center', gap: '8px', boxShadow: '0 4px 15px rgba(59,130,246,0.3)' }}
                  >
                    <Play size={18} /> RUN PREDICTION
                  </button>
                )}
              </div>

              {/* Run Step */}
              {(labState === 'run' || labState === 'explain') && (
                <div style={{ background: COLORS.bg, borderRadius: '16px', border: `1px solid ${COLORS.border}`, padding: '24px' }}>
                   <div style={{ fontSize: '0.9rem', fontWeight: 900, color: COLORS.blue, letterSpacing: '1px', marginBottom: '16px', display: 'flex', alignItems: 'center', gap: '8px' }}>
                    <Play size={18} /> STEP 2: RUN & COMPARE
                  </div>
                  
                  <div>
                    <div style={{ background: '#000', border: `1px solid ${COLORS.border}`, borderRadius: '8px', padding: '16px', fontFamily: '"JetBrains Mono", monospace', fontSize: '1.2rem', marginBottom: '24px' }}>
                        {LAB_CASES[currentCase - 1].isError ? (
                          <span style={{ color: COLORS.red }}>TypeError: can only concatenate str (not "int") to str</span>
                        ) : (
                          <span>{LAB_CASES[currentCase - 1].expected}</span>
                        )}
                      </div>

                      {/* Comparison */}
                      {(() => {
                        const isCorrect = LAB_CASES[currentCase - 1].isError
                          ? predictionVal.toLowerCase().includes('error')
                          : predictionVal.trim() === LAB_CASES[currentCase - 1].expected;
                        
                        return (
                          <>
                            <div style={{ display: 'flex', alignItems: 'center', justifyContent: 'space-between', padding: '16px', background: COLORS.panel, borderRadius: '8px', border: `1px solid ${COLORS.border}` }}>
                              <div style={{ textAlign: 'center' }}>
                                <div style={{ fontSize: '0.7rem', color: COLORS.subtext, fontWeight: 900, marginBottom: '4px' }}>YOUR PREDICTION</div>
                                <div style={{ fontFamily: '"JetBrains Mono", monospace', fontSize: '1.2rem' }}>{predictionVal}</div>
                              </div>
                              <div style={{ fontSize: '1.5rem', fontWeight: 900 }}>
                                {isCorrect ? (
                                  <span style={{ color: COLORS.green }}>=</span>
                                ) : (
                                  <span style={{ color: COLORS.red }}>≠</span>
                                )}
                              </div>
                              <div style={{ textAlign: 'center' }}>
                                <div style={{ fontSize: '0.7rem', color: COLORS.subtext, fontWeight: 900, marginBottom: '4px' }}>PYTHON RESULT</div>
                                <div style={{ fontFamily: '"JetBrains Mono", monospace', fontSize: '1.2rem', color: LAB_CASES[currentCase - 1].isError ? COLORS.red : COLORS.text }}>{LAB_CASES[currentCase - 1].expected}</div>
                              </div>
                            </div>

                            {!isCorrect && (
                               <div style={{ marginTop: '16px', color: COLORS.red, fontSize: '0.9rem', display: 'flex', alignItems: 'center', gap: '8px' }}>
                                 <AlertTriangle size={16} /> PREDICTION ≠ RESULT. Investigate why!
                               </div>
                            )}
                          </>
                        );
                      })()}

                      <button 
                        onClick={() => setLabState('explain')}
                        style={{ 
                          width: '100%', 
                          marginTop: '24px', 
                          padding: '16px', 
                          background: 'linear-gradient(135deg, rgba(236,72,153,0.15), rgba(168,85,247,0.15))', 
                          border: `1px solid rgba(236,72,153,0.4)`, 
                          color: '#fff', 
                          borderRadius: '12px', 
                          cursor: 'pointer', 
                          fontWeight: 800,
                          fontSize: '1.05rem',
                          display: 'flex',
                          alignItems: 'center',
                          justifyContent: 'center',
                          gap: '12px',
                          boxShadow: '0 4px 15px rgba(236,72,153,0.1)',
                          transition: 'all 0.2s ease-in-out'
                        }}
                        onMouseEnter={(e) => {
                          e.currentTarget.style.background = 'linear-gradient(135deg, rgba(236,72,153,0.25), rgba(168,85,247,0.25))';
                          e.currentTarget.style.transform = 'translateY(-2px)';
                          e.currentTarget.style.boxShadow = '0 6px 20px rgba(236,72,153,0.2)';
                        }}
                        onMouseLeave={(e) => {
                          e.currentTarget.style.background = 'linear-gradient(135deg, rgba(236,72,153,0.15), rgba(168,85,247,0.15))';
                          e.currentTarget.style.transform = 'translateY(0)';
                          e.currentTarget.style.boxShadow = '0 4px 15px rgba(236,72,153,0.1)';
                        }}
                      >
                        Proceed to Explanation <ArrowRight size={20} />
                      </button>
                    </div>
                </div>
              )}

              {/* Explain Step */}
              {labState === 'explain' && (
                <div style={{ background: 'rgba(236,72,153,0.05)', borderRadius: '16px', border: `1px solid rgba(236,72,153,0.3)`, padding: '24px' }}>
                  <div style={{ fontSize: '0.9rem', fontWeight: 900, color: COLORS.pink, letterSpacing: '1px', marginBottom: '16px', display: 'flex', alignItems: 'center', gap: '8px' }}>
                    <BookOpen size={18} /> STEP 3: EXPLAIN
                  </div>
                  <div style={{ marginBottom: '16px', fontSize: '0.95rem', lineHeight: 1.5 }}>
                    Why did Python produce this result? Write your reasoning.
                  </div>
                  <textarea 
                    value={explanationVal}
                    onChange={(e) => {
                      setExplanationVal(e.target.value);
                      if (explanationFeedback && !explanationFeedback.ok) {
                        setExplanationFeedback(null);
                      }
                    }}
                    style={{ width: '100%', height: '80px', padding: '12px', background: '#000', border: `1px solid ${explanationFeedback && !explanationFeedback.ok ? COLORS.red : COLORS.border}`, borderRadius: '8px', color: COLORS.text, resize: 'none', marginBottom: '16px' }}
                    placeholder="I predicted this because..."
                  ></textarea>

                  {!explanationFeedback?.ok ? (
                    <button 
                      onClick={() => setExplanationFeedback(checkExplanationLogic())}
                      style={{ width: '100%', padding: '16px', background: COLORS.pink, color: '#fff', border: 'none', borderRadius: '8px', fontSize: '1.1rem', fontWeight: 800, cursor: 'pointer' }}
                    >
                      Check Explanation
                    </button>
                  ) : (
                    <div style={{ background: 'rgba(16,185,129,0.1)', border: `1px solid rgba(16,185,129,0.3)`, padding: '16px', borderRadius: '8px', marginBottom: '16px', color: COLORS.green }}>
                      <div style={{ display: 'flex', alignItems: 'center', gap: '8px', fontWeight: 900, marginBottom: '8px' }}>
                        <CheckCircle2 size={18} /> Logic is sound!
                      </div>
                      <div style={{ fontSize: '0.95rem' }}>{explanationFeedback.msg}</div>
                    </div>
                  )}

                  {explanationFeedback && !explanationFeedback.ok && (
                    <div style={{ color: COLORS.red, fontSize: '0.9rem', marginTop: '16px', background: 'rgba(239,68,68,0.1)', padding: '12px', borderRadius: '8px', display: 'flex', alignItems: 'flex-start', gap: '8px' }}>
                      <AlertTriangle size={18} style={{ flexShrink: 0 }} />
                      <div>
                        <span style={{fontWeight: 900}}>Not quite right.</span> {explanationFeedback.msg}
                      </div>
                    </div>
                  )}

                  {explanationFeedback?.ok && (
                    <button 
                      onClick={() => {
                        const { activeTaskId, recordEvidence } = useLearningStore.getState();
                        if (currentCase < 5) {
                          setCurrentCase(prev => prev + 1);
                          setLabState('predict');
                          setPredictionVal('');
                          setExplanationVal('');
                          setExplanationFeedback(null);
                        } else {
                          setLabState('finished');
                          if (activeTaskId) recordEvidence(activeTaskId, 'req_pbr_cases', true);
                        }
                      }}
                      style={{ width: '100%', padding: '16px', background: COLORS.green, color: '#fff', border: 'none', borderRadius: '8px', fontSize: '1.1rem', fontWeight: 800, cursor: 'pointer' }}
                    >
                      {currentCase < 5 ? 'Next Case →' : 'Finish Lab'}
                    </button>
                  )}
                </div>
              )}

            </div>
          </div>
          
          {/* Professional Finish Screen overlay/replacement */}
          <AnimatePresence>
            {labState === 'finished' && (
              <motion.div 
                initial={{ opacity: 0, scale: 0.9 }} 
                animate={{ opacity: 1, scale: 1 }} 
                style={{ 
                  position: 'absolute', 
                  top: 0, left: 0, right: 0, bottom: 0, 
                  background: 'linear-gradient(135deg, rgba(16,185,129,0.1) 0%, rgba(6,78,59,0.9) 100%)', 
                  backdropFilter: 'blur(8px)',
                  borderRadius: '24px', 
                  display: 'flex', 
                  flexDirection: 'column', 
                  alignItems: 'center', 
                  justifyContent: 'center', 
                  gap: '24px',
                  zIndex: 10,
                  border: '1px solid rgba(16,185,129,0.3)',
                  padding: '40px'
                }}
              >
                <div style={{ background: 'rgba(16,185,129,0.2)', padding: '30px', borderRadius: '50%', boxShadow: '0 0 50px rgba(16,185,129,0.4)' }}>
                  <CheckCircle2 size={64} color="#10b981" />
                </div>
                <h2 style={{ fontSize: '2.5rem', fontWeight: 900, color: '#fff', margin: 0, textAlign: 'center', letterSpacing: '-0.5px' }}>
                  Prediction Lab Completed
                </h2>
                <p style={{ fontSize: '1.2rem', color: '#a7f3d0', textAlign: 'center', maxWidth: '500px', lineHeight: 1.6 }}>
                  You've successfully honed your mental execution skills. Keep up the great work as you move on to the next topic!
                </p>
              </motion.div>
            )}
          </AnimatePresence>

        </div>
        </InteractionBlock>
      </div>

    </div>
  );
};
