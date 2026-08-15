import React, { useState, useEffect, useRef } from 'react';
import { motion, AnimatePresence } from 'framer-motion';
import {
  Play, Eye, CheckCircle2, XCircle, ArrowRight, BookOpen,
  Brain, FastForward, AlertTriangle, Terminal, Code2,
  Database, Check, RotateCcw, Lock, ArrowDown, User, Server, Hash, FileJson, CheckCircle2 as CheckCircleIcon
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
    let tokenized = escaped
      .replace(/(".*?")/g, 'Â§STR$1Â§')
      .replace(/\b(print|input|int|float|type)\b/g, 'Â§KW$1Â§')
      .replace(/([a-zA-Z_]\w*)\s*(?==)/g, 'Â§VAR$1Â§')
      .replace(/\b(\d+\.?\d*)\b/g, 'Â§NUM$1Â§')
      .replace(/(=|\+|\*)/g, 'Â§OP$1Â§');

    return tokenized
      .replace(/Â§STR(.*?)Â§/g, '<span style="color:#ce9178">$1</span>')
      .replace(/Â§KW(.*?)Â§/g, '<span style="color:#dcdcaa">$1</span>')
      .replace(/Â§VAR(.*?)Â§/g, '<span style="color:#9cdcfe">$1</span>')
      .replace(/Â§NUM(.*?)Â§/g, '<span style="color:#b5cea8">$1</span>')
      .replace(/Â§OP(.*?)Â§/g, '<span style="color:#d4d4d4">$1</span>');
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

export const UserTypesSomething: React.FC = () => {
  const { activeTaskId, recordEvidence } = useLearningStore();

  const [liveInputValue, setLiveInputValue] = useState('');
  const [liveInputStage, setLiveInputStage] = useState<'idle' | 'typing' | 'received'>('idle');

  const [predictRunState, setPredictRunState] = useState<'predict' | 'locked' | 'run'>('predict');
  const [predictVal, setPredictVal] = useState('');

  const [miniCalcState, setMiniCalcState] = useState(0);

  const [predictChall1, setPredictChall1] = useState('');
  const [predictChall1Res, setPredictChall1Res] = useState<'none' | 'run'>('none');
  
  const [isFinished, setIsFinished] = useState(false);

  return (
    <div style={{ maxWidth: '1000px', margin: '0 auto', fontFamily: '"Inter", sans-serif', color: COLORS.text, paddingBottom: '120px', paddingTop: '40px', zoom: 0.9 }}>

      {/* 1. HERO SECTION */}
      <div style={{ textAlign: 'center', marginBottom: '100px' }}>
        <div style={{ color: COLORS.subtext, fontSize: '0.85rem', fontWeight: 900, letterSpacing: '2px', marginBottom: '16px', textTransform: 'uppercase' }}>
          SECTION 05
        </div>
        <div style={{ display: 'inline-block', background: 'rgba(168,85,247,0.1)', color: COLORS.purple, padding: '6px 16px', borderRadius: '20px', fontSize: '0.8rem', fontWeight: 800, letterSpacing: '1px', textTransform: 'uppercase', marginBottom: '24px', border: `1px solid rgba(168,85,247,0.3)` }}>
          input(): The Boundary Between You and the Program
        </div>

        <h1 style={{ fontSize: '3.5rem', fontWeight: 900, letterSpacing: '-1.5px', marginTop: 0, marginBottom: '24px', color: '#f8fafc', lineHeight: 1.1 }}>
          The Input Boundary
        </h1>
        <p style={{ fontSize: '1.4rem', color: COLORS.subtext, maxWidth: '700px', margin: '0 auto', fontWeight: 500, lineHeight: 1.5, marginBottom: '60px' }}>
          Until now, values were written inside the program. Now the user can provide them.
        </p>

        {/* Hero Visual Pipeline */}
        <div style={{ background: COLORS.panel, borderRadius: '24px', border: `1px solid ${COLORS.border}`, padding: '60px', display: 'flex', flexDirection: 'column', alignItems: 'center' }}>

          <div style={{ display: 'flex', flexDirection: 'column', alignItems: 'center', gap: '8px' }}>
            <div style={{ background: 'rgba(59,130,246,0.1)', border: `1px solid ${COLORS.blue}`, color: COLORS.blue, padding: '16px 32px', borderRadius: '16px', fontWeight: 900, letterSpacing: '2px', display: 'flex', alignItems: 'center', gap: '12px' }}>
              <User size={24} /> USER
            </div>
            <div style={{ color: COLORS.subtext, fontSize: '0.9rem', fontStyle: 'italic' }}>types: 22</div>
          </div>

          <div style={{ height: '40px', width: '2px', background: COLORS.border, margin: '8px 0' }}></div>
          <ArrowDown color={COLORS.border} size={24} style={{ marginTop: '-12px', marginBottom: '8px' }} />

          <div style={{ display: 'flex', flexDirection: 'column', alignItems: 'center', gap: '8px' }}>
            <div style={{ background: 'rgba(168,85,247,0.1)', border: `1px solid ${COLORS.purple}`, color: COLORS.purple, padding: '16px 32px', borderRadius: '16px', fontWeight: 900, fontSize: '1.2rem', fontFamily: '"JetBrains Mono", monospace' }}>
              input()
            </div>
          </div>

          <div style={{ height: '40px', width: '2px', background: COLORS.border, margin: '8px 0' }}></div>
          <ArrowDown color={COLORS.border} size={24} style={{ marginTop: '-12px', marginBottom: '8px' }} />

          <div style={{ display: 'flex', flexDirection: 'column', alignItems: 'center', gap: '8px' }}>
            <div style={{ color: COLORS.subtext, fontSize: '0.8rem', fontWeight: 900, letterSpacing: '1px' }}>PYTHON RECEIVES</div>
            <div style={{ background: 'rgba(245,158,11,0.1)', border: `1px solid ${COLORS.amber}`, color: COLORS.amber, padding: '16px 32px', borderRadius: '16px', fontWeight: 900, fontSize: '1.5rem', fontFamily: '"JetBrains Mono", monospace' }}>
              "22"
            </div>
          </div>

          <div style={{ height: '40px', width: '2px', background: COLORS.border, margin: '8px 0' }}></div>
          <ArrowDown color={COLORS.border} size={24} style={{ marginTop: '-12px', marginBottom: '8px' }} />

          <div style={{ display: 'flex', flexDirection: 'column', alignItems: 'center', gap: '8px' }}>
            <div style={{ color: COLORS.subtext, fontSize: '0.8rem', fontWeight: 900, letterSpacing: '1px' }}>TYPE</div>
            <div style={{ background: 'rgba(236,72,153,0.1)', border: `1px solid ${COLORS.pink}`, color: COLORS.pink, padding: '8px 24px', borderRadius: '12px', fontWeight: 900, fontSize: '1.1rem', fontFamily: '"JetBrains Mono", monospace' }}>
              str
            </div>
          </div>

          <div style={{ display: 'flex', alignItems: 'center', gap: '16px', margin: '24px 0' }}>
            <div style={{ height: '2px', width: '40px', background: COLORS.border }}></div>
            <div style={{ background: 'rgba(6,182,212,0.1)', border: `1px solid ${COLORS.cyan}`, color: COLORS.cyan, padding: '8px 16px', borderRadius: '12px', fontWeight: 900, fontSize: '1.1rem', fontFamily: '"JetBrains Mono", monospace' }}>
              int()
            </div>
            <div style={{ height: '2px', width: '40px', background: COLORS.border }}></div>
          </div>

          <ArrowDown color={COLORS.border} size={24} style={{ marginTop: '-12px', marginBottom: '8px' }} />

          <div style={{ display: 'flex', flexDirection: 'column', alignItems: 'center', gap: '8px' }}>
            <div style={{ color: COLORS.subtext, fontSize: '0.8rem', fontWeight: 900, letterSpacing: '1px' }}>VALUE</div>
            <div style={{ background: 'rgba(16,185,129,0.1)', border: `1px solid ${COLORS.green}`, color: COLORS.green, padding: '16px 32px', borderRadius: '16px', fontWeight: 900, fontSize: '1.5rem', fontFamily: '"JetBrains Mono", monospace' }}>
              22
            </div>
            <div style={{ color: COLORS.subtext, fontSize: '0.8rem', fontWeight: 900, letterSpacing: '1px', marginTop: '4px' }}>TYPE: int</div>
          </div>

          <div style={{ display: 'flex', alignItems: 'center', gap: '16px', margin: '24px 0' }}>
            <div style={{ height: '2px', width: '40px', background: COLORS.border }}></div>
            <div style={{ color: COLORS.text, fontWeight: 900, fontSize: '1.2rem', fontFamily: '"JetBrains Mono", monospace' }}>
              + 1
            </div>
            <div style={{ height: '2px', width: '40px', background: COLORS.border }}></div>
          </div>

          <ArrowDown color={COLORS.border} size={24} style={{ marginTop: '-12px', marginBottom: '8px' }} />

          <div style={{ display: 'flex', flexDirection: 'column', alignItems: 'center', gap: '8px' }}>
            <div style={{ color: COLORS.subtext, fontSize: '0.8rem', fontWeight: 900, letterSpacing: '1px' }}>RESULT</div>
            <div style={{ background: '#fff', color: '#000', padding: '16px 40px', borderRadius: '16px', fontWeight: 900, fontSize: '2rem', fontFamily: '"JetBrains Mono", monospace' }}>
              23
            </div>
          </div>

        </div>
      </div>

      {/* 2. THE BIG IDEA */}
      <div style={{ marginBottom: '100px' }}>
        <h2 style={{ fontSize: '2.5rem', fontWeight: 900, letterSpacing: '-1px', marginBottom: '24px' }}>A Program Can Ask the User for Data</h2>
        <p style={{ fontSize: '1.2rem', color: COLORS.subtext, lineHeight: 1.6, marginBottom: '40px' }}>
          Until now, we wrote values directly into our Python code. Now we can let the user provide the value.
        </p>

        <div style={{ display: 'flex', gap: '40px', flexWrap: 'wrap' }}>
          <div style={{ flex: 1, minWidth: '300px', background: COLORS.panel, borderRadius: '24px', border: `1px solid ${COLORS.border}`, padding: '40px' }}>
            <div style={{ fontSize: '0.9rem', fontWeight: 900, color: COLORS.subtext, letterSpacing: '2px', marginBottom: '24px' }}>OLD WAY</div>
            <CodeEditor code={`age = 22`} title="main.py" />
            <div style={{ marginTop: '32px', display: 'flex', alignItems: 'center', justifyContent: 'center', gap: '16px' }}>
              <div style={{ background: 'rgba(16,185,129,0.1)', color: COLORS.green, padding: '12px 24px', borderRadius: '12px', fontWeight: 900 }}>PROGRAM</div>
              <ArrowRight color={COLORS.border} />
              <div style={{ background: '#fff', color: '#000', padding: '12px 24px', borderRadius: '12px', fontWeight: 900 }}>22</div>
            </div>
          </div>

          <div style={{ flex: 1, minWidth: '300px', background: 'rgba(168,85,247,0.05)', borderRadius: '24px', border: `1px solid rgba(168,85,247,0.3)`, padding: '40px' }}>
            <div style={{ fontSize: '0.9rem', fontWeight: 900, color: COLORS.purple, letterSpacing: '2px', marginBottom: '24px' }}>NEW WAY</div>
            <CodeEditor code={`age = input("Age: ")`} title="main.py" />
            <div style={{ marginTop: '32px', display: 'flex', alignItems: 'center', justifyContent: 'center', gap: '16px' }}>
              <div style={{ background: 'rgba(59,130,246,0.1)', color: COLORS.blue, padding: '12px 24px', borderRadius: '12px', fontWeight: 900 }}>USER</div>
              <ArrowRight color={COLORS.border} />
              <div style={{ background: 'rgba(168,85,247,0.1)', color: COLORS.purple, padding: '12px 24px', borderRadius: '12px', fontWeight: 900, fontFamily: '"JetBrains Mono", monospace' }}>input()</div>
              <ArrowRight color={COLORS.border} />
              <div style={{ background: 'rgba(16,185,129,0.1)', color: COLORS.green, padding: '12px 24px', borderRadius: '12px', fontWeight: 900 }}>PROGRAM</div>
            </div>
          </div>
        </div>
      </div>

      {/* 3. LIVE USER INPUT SIMULATION */}
      <div style={{ marginBottom: '100px' }}>
        <h2 style={{ fontSize: '2.5rem', fontWeight: 900, letterSpacing: '-1px', marginBottom: '24px' }}>When the User Types Something</h2>
        <p style={{ fontSize: '1.2rem', color: COLORS.subtext, lineHeight: 1.6, marginBottom: '40px' }}>
          This is the most important rule of input: <strong>Whatever the user types, Python receives it as text (a string).</strong>
        </p>

        <InteractionBlock type="interactive" isCompleted={liveInputStage === 'received'}>
        <div style={{ background: COLORS.panel, borderRadius: '24px', border: `1px solid ${COLORS.border}`, padding: '40px' }}>
          <div style={{ display: 'flex', gap: '40px', flexWrap: 'wrap' }}>

            <div style={{ flex: 1, minWidth: '300px' }}>
              <div style={{ fontSize: '0.9rem', fontWeight: 900, color: COLORS.subtext, letterSpacing: '2px', marginBottom: '16px' }}>PYTHON TERMINAL</div>
              <div style={{ background: '#000', borderRadius: '16px', border: `1px solid ${COLORS.border}`, padding: '24px', fontFamily: '"JetBrains Mono", monospace', fontSize: '1.2rem', minHeight: '200px', display: 'flex', flexDirection: 'column' }}>
                <div style={{ color: '#e2e8f0' }}>Age: </div>
                <div style={{ marginTop: '16px', display: 'flex', alignItems: 'center' }}>
                  <input
                    type="text"
                    value={liveInputValue}
                    onChange={(e) => { setLiveInputValue(e.target.value); setLiveInputStage('typing'); }}
                    onKeyDown={(e) => { 
                      if (e.key === 'Enter' && liveInputValue) {
                        setLiveInputStage('received');
                        if (activeTaskId) recordEvidence(activeTaskId, 'req_uts_live_input', true);
                      }
                    }}
                    placeholder="type 22 and press Enter"
                    disabled={liveInputStage === 'received'}
                    style={{ background: 'transparent', border: 'none', borderBottom: `2px solid ${COLORS.blue}`, color: COLORS.text, fontSize: '1.2rem', fontFamily: '"JetBrains Mono", monospace', outline: 'none', width: '100%', padding: '8px 0' }}
                  />
                </div>
                {liveInputStage === 'received' && (
                  <button
                    onClick={() => { setLiveInputValue(''); setLiveInputStage('idle'); }}
                    style={{ marginTop: 'auto', background: COLORS.bg, border: `1px solid ${COLORS.border}`, color: COLORS.text, padding: '8px 16px', borderRadius: '8px', cursor: 'pointer', alignSelf: 'flex-start' }}
                  >
                    Reset Terminal
                  </button>
                )}
              </div>
            </div>

            <div style={{ flex: 1, minWidth: '300px', display: 'flex', flexDirection: 'column', alignItems: 'center', justifyContent: 'center' }}>

              <AnimatePresence>
                {liveInputStage === 'received' && (
                  <motion.div initial={{ opacity: 0, scale: 0.9 }} animate={{ opacity: 1, scale: 1 }} style={{ width: '100%', display: 'flex', flexDirection: 'column', alignItems: 'center', gap: '16px' }}>
                    <div style={{ color: COLORS.subtext, fontSize: '0.9rem', fontWeight: 900, letterSpacing: '1px' }}>USER TYPED:</div>
                    <div style={{ fontSize: '2rem', fontWeight: 900, fontFamily: '"JetBrains Mono", monospace' }}>{liveInputValue}</div>

                    <ArrowDown color={COLORS.border} size={24} />

                    <div style={{ color: COLORS.purple, fontSize: '0.9rem', fontWeight: 900, letterSpacing: '1px' }}>PYTHON RECEIVED:</div>
                    <div style={{ background: 'rgba(245,158,11,0.1)', border: `1px solid ${COLORS.amber}`, color: COLORS.amber, padding: '16px 40px', borderRadius: '16px', fontSize: '3rem', fontWeight: 900, fontFamily: '"JetBrains Mono", monospace' }}>
                      "{liveInputValue}"
                    </div>

                    <div style={{ display: 'flex', alignItems: 'center', gap: '8px', marginTop: '16px' }}>
                      <div style={{ color: COLORS.subtext, fontSize: '0.9rem', fontWeight: 900, letterSpacing: '1px' }}>TYPE:</div>
                      <div style={{ background: 'rgba(236,72,153,0.1)', border: `1px solid ${COLORS.pink}`, color: COLORS.pink, padding: '4px 12px', borderRadius: '8px', fontWeight: 900, fontFamily: '"JetBrains Mono", monospace' }}>
                        str
                      </div>
                    </div>
                  </motion.div>
                )}
                {liveInputStage !== 'received' && (
                  <div style={{ color: COLORS.subtext, opacity: 0.5, fontStyle: 'italic', textAlign: 'center' }}>
                    Type something in the terminal<br />and press Enter to see what Python receives.
                  </div>
                )}
              </AnimatePresence>

            </div>

          </div>
        </div>
        </InteractionBlock>
      </div>

      {/* 4. INPUT BOUNDARY VISUAL */}
      <div style={{ marginBottom: '100px' }}>
        <div style={{ background: 'linear-gradient(to bottom, #18181b, #09090b)', borderRadius: '24px', border: `1px solid ${COLORS.border}`, padding: '80px 40px', display: 'flex', flexDirection: 'column', alignItems: 'center' }}>

          <div style={{ width: '100%', maxWidth: '400px', border: `2px dashed ${COLORS.blue}`, borderRadius: '16px', padding: '24px', textAlign: 'center', position: 'relative' }}>
            <div style={{ position: 'absolute', top: '-12px', left: '24px', background: COLORS.bg, padding: '0 8px', color: COLORS.blue, fontWeight: 900, letterSpacing: '1px', fontSize: '0.8rem' }}>USER REALM</div>
            <User size={32} color={COLORS.blue} style={{ margin: '0 auto 16px' }} />
            <div style={{ fontSize: '1.2rem', color: COLORS.subtext, marginBottom: '8px' }}>Humans think of 22 as a number.</div>
            <div style={{ fontSize: '2rem', fontWeight: 900, fontFamily: '"JetBrains Mono", monospace', color: COLORS.text }}>22</div>
          </div>

          <div style={{ display: 'flex', alignItems: 'center', gap: '16px', margin: '24px 0' }}>
            <div style={{ height: '40px', width: '2px', background: COLORS.purple }}></div>
            <div style={{ background: 'rgba(168,85,247,0.1)', border: `2px solid ${COLORS.purple}`, color: COLORS.purple, padding: '12px 24px', borderRadius: '12px', fontWeight: 900, fontFamily: '"JetBrains Mono", monospace' }}>
              input()
            </div>
            <div style={{ height: '40px', width: '2px', background: COLORS.purple }}></div>
          </div>

          <div style={{ width: '100%', maxWidth: '400px', border: `2px dashed ${COLORS.green}`, borderRadius: '16px', padding: '24px', textAlign: 'center', position: 'relative' }}>
            <div style={{ position: 'absolute', top: '-12px', left: '24px', background: COLORS.bg, padding: '0 8px', color: COLORS.green, fontWeight: 900, letterSpacing: '1px', fontSize: '0.8rem' }}>PYTHON REALM</div>
            <Server size={32} color={COLORS.green} style={{ margin: '0 auto 16px' }} />
            <div style={{ fontSize: '1.2rem', color: COLORS.subtext, marginBottom: '8px' }}>Python receives it as text.</div>
            <div style={{ fontSize: '2.5rem', fontWeight: 900, fontFamily: '"JetBrains Mono", monospace', color: COLORS.amber }}>"22"</div>
            <div style={{ display: 'inline-block', marginTop: '8px', background: 'rgba(236,72,153,0.1)', color: COLORS.pink, padding: '4px 12px', borderRadius: '8px', fontWeight: 900, fontFamily: '"JetBrains Mono", monospace' }}>str</div>
          </div>

        </div>
      </div>

      {/* 6. PREDICT BEFORE RUNNING */}
      <div style={{ marginBottom: '100px' }}>
        <h2 style={{ fontSize: '2.5rem', fontWeight: 900, letterSpacing: '-1px', marginBottom: '24px' }}>Predict What Python Receives</h2>
        <InteractionBlock type="interactive" isCompleted={predictRunState === 'run'}>
        <div style={{ background: COLORS.panel, borderRadius: '24px', border: `1px solid ${COLORS.border}`, padding: '40px' }}>

          <CodeEditor code={`age = input("Age: ")\nprint(type(age))`} />

          <div style={{ display: 'flex', gap: '32px', marginTop: '32px', flexWrap: 'wrap' }}>

            <div style={{ flex: 1, minWidth: '300px', background: COLORS.bg, borderRadius: '16px', border: `1px solid ${COLORS.border}`, padding: '24px' }}>
              <div style={{ fontSize: '0.9rem', fontWeight: 900, color: COLORS.amber, letterSpacing: '1px', marginBottom: '16px' }}>STEP 1: PREDICT</div>
              <p style={{ marginBottom: '24px' }}>If the user types <strong>22</strong>, what type will `age` have?</p>

              <div style={{ display: 'flex', flexDirection: 'column', gap: '12px' }}>
                {['int', 'float', 'str', 'bool'].map(opt => (
                  <button
                    key={opt}
                    onClick={() => { if (predictRunState === 'predict') setPredictVal(opt); }}
                    disabled={predictRunState !== 'predict'}
                    style={{ background: predictVal === opt ? 'rgba(59,130,246,0.2)' : COLORS.panel, border: predictVal === opt ? `2px solid ${COLORS.blue}` : `1px solid ${COLORS.border}`, padding: '16px', borderRadius: '12px', color: COLORS.text, cursor: predictRunState === 'predict' ? 'pointer' : 'default', textAlign: 'left', fontWeight: 700, fontFamily: '"JetBrains Mono", monospace' }}
                  >
                    {opt}
                  </button>
                ))}
              </div>

              {predictRunState === 'predict' && predictVal && (
                <button
                  onClick={() => {
                    setPredictRunState('run');
                    if (activeTaskId) recordEvidence(activeTaskId, 'req_uts_predict', true);
                  }}
                  style={{ width: '100%', marginTop: '24px', background: COLORS.blue, color: '#fff', border: 'none', padding: '16px', borderRadius: '12px', fontWeight: 900, cursor: 'pointer', display: 'flex', alignItems: 'center', justifyContent: 'center', gap: '8px', boxShadow: '0 4px 15px rgba(59,130,246,0.3)' }}
                >
                  <Play size={18} /> RUN PREDICTION
                </button>
              )}
            </div>

            <div style={{ flex: 1, minWidth: '300px', background: COLORS.bg, borderRadius: '16px', border: `1px solid ${COLORS.border}`, padding: '24px', opacity: predictRunState !== 'predict' ? 1 : 0.5 }}>
              <div style={{ fontSize: '0.9rem', fontWeight: 900, color: COLORS.blue, letterSpacing: '1px', marginBottom: '16px' }}>STEP 2: RUN & COMPARE</div>

              {predictRunState === 'run' && (
                <div style={{ display: 'flex', flexDirection: 'column', gap: '24px' }}>
                  <div style={{ background: '#000', padding: '16px', borderRadius: '8px', border: `1px solid ${COLORS.border}`, fontFamily: '"JetBrains Mono", monospace', fontSize: '1.2rem' }}>
                    <span style={{ color: COLORS.subtext }}>Age: </span>22<br />
                    &lt;class 'str'&gt;
                  </div>

                  <div style={{ display: 'flex', alignItems: 'center', justifyContent: 'space-between', padding: '24px', background: COLORS.panel, borderRadius: '12px', border: `1px solid ${COLORS.border}` }}>
                    <div style={{ textAlign: 'center' }}>
                      <div style={{ fontSize: '0.7rem', color: COLORS.subtext, fontWeight: 900, letterSpacing: '1px', marginBottom: '8px' }}>YOUR PREDICTION</div>
                      <div style={{ fontSize: '1.5rem', fontWeight: 900, fontFamily: '"JetBrains Mono", monospace' }}>{predictVal}</div>
                    </div>

                    <div style={{ fontSize: '2rem', fontWeight: 900 }}>
                      {predictVal === 'str' ? <span style={{ color: COLORS.green }}>=</span> : <span style={{ color: COLORS.red }}>â‰ </span>}
                    </div>

                    <div style={{ textAlign: 'center' }}>
                      <div style={{ fontSize: '0.7rem', color: COLORS.subtext, fontWeight: 900, letterSpacing: '1px', marginBottom: '8px' }}>PYTHON RESULT</div>
                      <div style={{ fontSize: '1.5rem', fontWeight: 900, fontFamily: '"JetBrains Mono", monospace', color: COLORS.pink }}>str</div>
                    </div>
                  </div>

                  {predictVal === 'str' ? (
                    <div style={{ color: COLORS.green, display: 'flex', alignItems: 'center', gap: '8px', fontWeight: 700 }}>
                      <CheckCircle2 size={20} /> Correct! `input()` always returns a string.
                    </div>
                  ) : (
                    <div style={{ color: COLORS.red, display: 'flex', alignItems: 'center', gap: '8px', fontWeight: 700 }}>
                      <AlertTriangle size={20} /> Incorrect. Even if you type numbers, `input()` receives them as text.
                    </div>
                  )}

                  <button
                    onClick={() => { setPredictRunState('predict'); setPredictVal(''); }}
                    style={{ background: 'transparent', border: `1px solid ${COLORS.border}`, color: COLORS.text, padding: '12px', borderRadius: '8px', cursor: 'pointer', fontWeight: 600 }}
                  >
                    Try Again
                  </button>
                </div>
              )}
            </div>

          </div>
        </div>
        </InteractionBlock>
      </div>

      {/* 9. WHY DOES THIS MATTER? */}
      <div style={{ marginBottom: '100px' }}>
        <h2 style={{ fontSize: '2.5rem', fontWeight: 900, letterSpacing: '-1px', marginBottom: '24px' }}>Numbers Are Different</h2>
        <p style={{ fontSize: '1.2rem', color: COLORS.subtext, lineHeight: 1.6, marginBottom: '40px' }}>
          Now suppose the program needs to perform arithmetic. Watch what happens when we try to add 5 to the user's input.
        </p>

        <div style={{ background: COLORS.panel, borderRadius: '24px', border: `1px solid ${COLORS.border}`, padding: '40px', display: 'flex', gap: '40px', flexWrap: 'wrap' }}>

          <div style={{ flex: 1, minWidth: '300px' }}>
            <CodeEditor code={`age = input("Age: ")\nprint(age + 5)`} />
            <div style={{ marginTop: '24px', background: 'rgba(239,68,68,0.1)', border: `1px solid rgba(239,68,68,0.3)`, padding: '24px', borderRadius: '16px' }}>
              <div style={{ color: COLORS.red, fontWeight: 900, marginBottom: '8px', fontFamily: '"JetBrains Mono", monospace' }}>TypeError:</div>
              <div style={{ color: '#f87171', fontFamily: '"JetBrains Mono", monospace' }}>can only concatenate str (not "int") to str</div>
            </div>
          </div>

          <div style={{ flex: 1, minWidth: '300px', display: 'flex', flexDirection: 'column', alignItems: 'center', justifyContent: 'center' }}>
            <div style={{ fontSize: '0.9rem', fontWeight: 900, color: COLORS.subtext, letterSpacing: '2px', marginBottom: '24px' }}>WHY DID THIS FAIL?</div>

            <div style={{ display: 'flex', alignItems: 'center', gap: '16px' }}>

              <div style={{ background: COLORS.bg, border: `1px solid ${COLORS.border}`, padding: '24px', borderRadius: '16px', textAlign: 'center' }}>
                <div style={{ fontSize: '2rem', fontWeight: 900, fontFamily: '"JetBrains Mono", monospace', color: COLORS.amber, marginBottom: '8px' }}>"22"</div>
                <div style={{ color: COLORS.pink, fontWeight: 900, fontFamily: '"JetBrains Mono", monospace' }}>str</div>
              </div>

              <div style={{ fontSize: '2rem', fontWeight: 900, color: COLORS.subtext }}>+</div>

              <div style={{ background: COLORS.bg, border: `1px solid ${COLORS.border}`, padding: '24px', borderRadius: '16px', textAlign: 'center' }}>
                <div style={{ fontSize: '2rem', fontWeight: 900, fontFamily: '"JetBrains Mono", monospace', color: COLORS.green, marginBottom: '8px' }}>5</div>
                <div style={{ color: COLORS.cyan, fontWeight: 900, fontFamily: '"JetBrains Mono", monospace' }}>int</div>
              </div>

            </div>

            <ArrowDown color={COLORS.red} size={32} style={{ margin: '24px 0' }} />

            <div style={{ background: COLORS.red, color: '#fff', padding: '12px 32px', borderRadius: '12px', fontWeight: 900, letterSpacing: '2px', fontSize: '1.2rem' }}>
              INCOMPATIBLE
            </div>

            <div style={{ marginTop: '32px', padding: '16px', background: 'rgba(255,255,255,0.05)', borderRadius: '12px', borderLeft: `4px solid ${COLORS.amber}`, fontStyle: 'italic', color: COLORS.subtext }}>
              <strong>ENGINEERING DIAGNOSIS:</strong> The user entered 22, but input() returned it as text. Python refuses to add text and numbers together.
            </div>
          </div>

        </div>
      </div>

      {/* 11. DELIBERATE CONVERSION */}
      <div style={{ marginBottom: '100px' }}>
        <h2 style={{ fontSize: '2.5rem', fontWeight: 900, letterSpacing: '-1px', marginBottom: '24px' }}>If You Need a Number, Convert It</h2>
        <p style={{ fontSize: '1.2rem', color: COLORS.subtext, lineHeight: 1.6, marginBottom: '40px' }}>
          Conversion is a separate, deliberate step. We take the raw string from `input()` and pass it to `int()`.
        </p>

        <div style={{ background: COLORS.panel, borderRadius: '24px', border: `1px solid ${COLORS.border}`, padding: '40px' }}>

          <CodeEditor code={`age_text = input("Age: ")\nage = int(age_text)\n\nprint(age + 5)`} highlightLine={miniCalcState === 0 || miniCalcState === 1 ? 0 : miniCalcState === 2 ? 1 : miniCalcState === 3 ? 3 : -1} />

          <div style={{ display: 'flex', justifyContent: 'center', marginTop: '32px' }}>
            <button
              onClick={() => setMiniCalcState(prev => prev < 4 ? prev + 1 : 0)}
              style={{ background: COLORS.purple, color: '#fff', border: 'none', padding: '16px 32px', borderRadius: '12px', fontWeight: 900, cursor: 'pointer', display: 'flex', alignItems: 'center', gap: '8px', boxShadow: '0 4px 15px rgba(168,85,247,0.4)' }}
            >
              {miniCalcState < 4 ? <><FastForward size={20} /> Next Step</> : <><RotateCcw size={20} /> Reset</>}
            </button>
          </div>

          <div style={{ display: 'flex', gap: '16px', marginTop: '40px', flexWrap: 'wrap' }}>

            <div style={{ flex: 1, minWidth: '200px', background: COLORS.bg, borderRadius: '16px', border: `1px solid ${miniCalcState >= 1 ? COLORS.amber : COLORS.border}`, padding: '24px', textAlign: 'center', opacity: miniCalcState >= 1 ? 1 : 0.3, transition: 'all 0.3s' }}>
              <div style={{ fontSize: '0.8rem', fontWeight: 900, color: COLORS.subtext, letterSpacing: '1px', marginBottom: '16px' }}>RAW INPUT</div>
              <div style={{ color: COLORS.blue, fontWeight: 900, fontFamily: '"JetBrains Mono", monospace', marginBottom: '8px' }}>age_text</div>
              <div style={{ fontSize: '2rem', fontWeight: 900, fontFamily: '"JetBrains Mono", monospace', color: COLORS.amber }}>"22"</div>
              <div style={{ color: COLORS.pink, fontSize: '0.8rem', fontWeight: 900, fontFamily: '"JetBrains Mono", monospace', marginTop: '8px' }}>str</div>
            </div>

            <div style={{ display: 'flex', alignItems: 'center', justifyContent: 'center', opacity: miniCalcState >= 2 ? 1 : 0.3 }}>
              <ArrowRight color={COLORS.border} size={32} />
              <div style={{ background: 'rgba(6,182,212,0.1)', color: COLORS.cyan, border: `1px solid ${COLORS.cyan}`, padding: '8px 16px', borderRadius: '12px', fontWeight: 900, fontFamily: '"JetBrains Mono", monospace', margin: '0 16px' }}>int()</div>
              <ArrowRight color={COLORS.border} size={32} />
            </div>

            <div style={{ flex: 1, minWidth: '200px', background: COLORS.bg, borderRadius: '16px', border: `1px solid ${miniCalcState >= 2 ? COLORS.green : COLORS.border}`, padding: '24px', textAlign: 'center', opacity: miniCalcState >= 2 ? 1 : 0.3, transition: 'all 0.3s' }}>
              <div style={{ fontSize: '0.8rem', fontWeight: 900, color: COLORS.subtext, letterSpacing: '1px', marginBottom: '16px' }}>CONVERTED VALUE</div>
              <div style={{ color: COLORS.blue, fontWeight: 900, fontFamily: '"JetBrains Mono", monospace', marginBottom: '8px' }}>age</div>
              <div style={{ fontSize: '2rem', fontWeight: 900, fontFamily: '"JetBrains Mono", monospace', color: COLORS.green }}>22</div>
              <div style={{ color: COLORS.cyan, fontSize: '0.8rem', fontWeight: 900, fontFamily: '"JetBrains Mono", monospace', marginTop: '8px' }}>int</div>
            </div>

          </div>

          <AnimatePresence>
            {miniCalcState >= 3 && (
              <motion.div initial={{ opacity: 0, y: 20 }} animate={{ opacity: 1, y: 0 }} style={{ marginTop: '40px', background: 'rgba(16,185,129,0.1)', border: `1px solid ${COLORS.green}`, borderRadius: '16px', padding: '24px', textAlign: 'center' }}>
                <div style={{ fontSize: '0.9rem', fontWeight: 900, color: COLORS.green, letterSpacing: '2px', marginBottom: '16px' }}>OPERATION SUCCESSFUL</div>
                <div style={{ fontSize: '1.5rem', fontWeight: 900, fontFamily: '"JetBrains Mono", monospace' }}>
                  22 + 5 = 27
                </div>
              </motion.div>
            )}
          </AnimatePresence>

        </div>
      </div>

      {/* 20. PREDICTION CHALLENGE */}
      <div style={{ marginBottom: '100px' }}>
        <h2 style={{ fontSize: '2.5rem', fontWeight: 900, letterSpacing: '-1px', marginBottom: '24px' }}>Challenge: String Math</h2>

        <InteractionBlock type="interactive" isCompleted={predictChall1Res === 'run'}>
        <div style={{ background: COLORS.panel, borderRadius: '24px', border: `1px solid ${COLORS.border}`, padding: '40px' }}>

          <CodeEditor code={`x = input("Enter: ")\nprint(x + "!")`} />

          <div style={{ background: COLORS.bg, padding: '24px', borderRadius: '16px', border: `1px solid ${COLORS.border}`, marginTop: '32px' }}>
            <p style={{ fontSize: '1.2rem', marginBottom: '24px' }}>If the user enters <strong>hello</strong>, what will Python output?</p>

            <div style={{ display: 'flex', gap: '16px', flexWrap: 'wrap' }}>
              {['TypeError', 'hello!', '"hello!"', 'Nothing'].map(opt => (
                <button
                  key={opt}
                  onClick={() => { if (predictChall1Res === 'none') setPredictChall1(opt); }}
                  disabled={predictChall1Res === 'run'}
                  style={{ flex: 1, minWidth: '150px', background: predictChall1 === opt ? 'rgba(59,130,246,0.2)' : COLORS.panel, border: predictChall1 === opt ? `2px solid ${COLORS.blue}` : `1px solid ${COLORS.border}`, padding: '16px', borderRadius: '12px', color: COLORS.text, cursor: predictChall1Res === 'none' ? 'pointer' : 'default', fontWeight: 700, fontFamily: '"JetBrains Mono", monospace' }}
                >
                  {opt}
                </button>
              ))}
            </div>

            {predictChall1 && predictChall1Res === 'none' && (
              <button
                onClick={() => {
                  setPredictChall1Res('run');
                  if (activeTaskId) recordEvidence(activeTaskId, 'req_uts_challenge', true);
                }}
                style={{ width: '100%', marginTop: '24px', background: COLORS.blue, color: '#fff', border: 'none', padding: '16px', borderRadius: '12px', fontWeight: 900, cursor: 'pointer', display: 'flex', alignItems: 'center', justifyContent: 'center', gap: '8px' }}
              >
                ▶ RUN
              </button>
            )}

            {predictChall1Res === 'run' && (
              <div style={{ marginTop: '32px', padding: '24px', background: predictChall1 === 'hello!' ? 'rgba(16,185,129,0.1)' : 'rgba(239,68,68,0.1)', border: predictChall1 === 'hello!' ? `1px solid rgba(16,185,129,0.3)` : `1px solid rgba(239,68,68,0.3)`, borderRadius: '16px' }}>
                <div style={{ fontSize: '1.2rem', fontWeight: 900, marginBottom: '16px', color: predictChall1 === 'hello!' ? COLORS.green : COLORS.red }}>
                  {predictChall1 === 'hello!' ? 'Correct!' : 'Incorrect.'}
                </div>
                <div style={{ display: 'flex', alignItems: 'center', gap: '16px', justifyContent: 'center', marginBottom: '16px' }}>
                  <div style={{ background: '#000', padding: '12px 24px', borderRadius: '8px', border: `1px solid ${COLORS.border}`, fontFamily: '"JetBrains Mono", monospace', fontWeight: 900 }}>"hello"</div>
                  <div style={{ fontSize: '1.5rem', fontWeight: 900 }}>+</div>
                  <div style={{ background: '#000', padding: '12px 24px', borderRadius: '8px', border: `1px solid ${COLORS.border}`, fontFamily: '"JetBrains Mono", monospace', fontWeight: 900 }}>"!"</div>
                  <div style={{ fontSize: '1.5rem', fontWeight: 900 }}>=</div>
                  <div style={{ background: '#000', padding: '12px 24px', borderRadius: '8px', border: `1px solid ${COLORS.border}`, fontFamily: '"JetBrains Mono", monospace', fontWeight: 900, color: COLORS.green }}>"hello!"</div>
                </div>
                <p style={{ textAlign: 'center', color: COLORS.subtext, fontStyle: 'italic' }}>Because both values are strings, the `+` operator glues them together (concatenation) instead of causing a TypeError.</p>
              </div>
            )}
          </div>
        </div>
        </InteractionBlock>
      </div>

      {/* 32. FINAL MENTAL MODEL */}
      <div style={{ marginBottom: '40px' }}>
        <h2 style={{ fontSize: '2.5rem', fontWeight: 900, letterSpacing: '-1px', marginBottom: '24px', textAlign: 'center' }}>The Complete Mental Model</h2>

        <div style={{ background: COLORS.panel, borderRadius: '24px', border: `1px solid ${COLORS.border}`, padding: '60px 40px', display: 'flex', flexDirection: 'column', gap: '16px' }}>

          <div style={{ display: 'flex', alignItems: 'center', gap: '24px' }}>
            <div style={{ width: '150px', fontSize: '0.9rem', fontWeight: 900, color: COLORS.subtext, letterSpacing: '1px', textAlign: 'right' }}>USER INPUT</div>
            <div style={{ flex: 1, background: COLORS.bg, padding: '20px', borderRadius: '12px', border: `1px solid ${COLORS.border}`, display: 'flex', alignItems: 'center', gap: '16px' }}>
              <User color={COLORS.blue} /> <span style={{ fontSize: '1.2rem', fontWeight: 900 }}>22</span>
            </div>
          </div>

          <div style={{ display: 'flex', alignItems: 'center', gap: '24px' }}>
            <div style={{ width: '150px', fontSize: '0.9rem', fontWeight: 900, color: COLORS.subtext, letterSpacing: '1px', textAlign: 'right' }}>PYTHON RECEIVES</div>
            <div style={{ flex: 1, background: 'rgba(245,158,11,0.05)', padding: '20px', borderRadius: '12px', border: `1px solid ${COLORS.amber}`, display: 'flex', alignItems: 'center', justifyContent: 'space-between' }}>
              <span style={{ fontSize: '1.2rem', fontWeight: 900, fontFamily: '"JetBrains Mono", monospace', color: COLORS.amber }}>input() &rarr; "22"</span>
              <span style={{ background: 'rgba(236,72,153,0.1)', color: COLORS.pink, padding: '4px 12px', borderRadius: '8px', fontWeight: 900, fontSize: '0.8rem' }}>str</span>
            </div>
          </div>

          <div style={{ display: 'flex', alignItems: 'center', gap: '24px' }}>
            <div style={{ width: '150px', fontSize: '0.9rem', fontWeight: 900, color: COLORS.subtext, letterSpacing: '1px', textAlign: 'right' }}>CONVERSION</div>
            <div style={{ flex: 1, background: 'rgba(6,182,212,0.05)', padding: '20px', borderRadius: '12px', border: `1px solid ${COLORS.cyan}`, display: 'flex', alignItems: 'center', justifyContent: 'space-between' }}>
              <span style={{ fontSize: '1.2rem', fontWeight: 900, fontFamily: '"JetBrains Mono", monospace', color: COLORS.cyan }}>int("22")</span>
              <span style={{ background: 'rgba(16,185,129,0.1)', color: COLORS.green, padding: '4px 12px', borderRadius: '8px', fontWeight: 900, fontSize: '0.8rem' }}>int</span>
            </div>
          </div>

          <div style={{ display: 'flex', alignItems: 'center', gap: '24px' }}>
            <div style={{ width: '150px', fontSize: '0.9rem', fontWeight: 900, color: COLORS.subtext, letterSpacing: '1px', textAlign: 'right' }}>OPERATION</div>
            <div style={{ flex: 1, background: COLORS.bg, padding: '20px', borderRadius: '12px', border: `1px solid ${COLORS.border}`, display: 'flex', alignItems: 'center', gap: '16px' }}>
              <span style={{ fontSize: '1.2rem', fontWeight: 900, fontFamily: '"JetBrains Mono", monospace' }}>22 + 1</span>
            </div>
          </div>

          <div style={{ display: 'flex', alignItems: 'center', gap: '24px' }}>
            <div style={{ width: '150px', fontSize: '0.9rem', fontWeight: 900, color: COLORS.subtext, letterSpacing: '1px', textAlign: 'right' }}>RESULT</div>
            <div style={{ flex: 1, background: '#fff', padding: '20px', borderRadius: '12px', border: `1px solid ${COLORS.border}`, display: 'flex', alignItems: 'center', gap: '16px', color: '#000' }}>
              <span style={{ fontSize: '1.5rem', fontWeight: 900, fontFamily: '"JetBrains Mono", monospace' }}>23</span>
            </div>
          </div>

        </div>
      </div>
      
      {/* 33. FINISH LAB SECTION */}
      <InteractionBlock type="checkpoint" isCompleted={isFinished}>
      <div style={{ marginTop: '40px', display: 'flex', justifyContent: 'center', position: 'relative' }}>
        {!isFinished ? (
          <button
            onClick={() => {
              setIsFinished(true);
              if (activeTaskId) recordEvidence(activeTaskId, 'req_uts_finish', true);
            }}
            style={{ padding: '16px 48px', background: COLORS.green, color: '#fff', border: 'none', borderRadius: '12px', fontSize: '1.2rem', fontWeight: 900, cursor: 'pointer', boxShadow: '0 4px 15px rgba(16,185,129,0.3)', transition: 'all 0.2s' }}
            onMouseEnter={(e) => { e.currentTarget.style.transform = 'translateY(-2px)'; e.currentTarget.style.boxShadow = '0 6px 20px rgba(16,185,129,0.4)'; }}
            onMouseLeave={(e) => { e.currentTarget.style.transform = 'translateY(0)'; e.currentTarget.style.boxShadow = '0 4px 15px rgba(16,185,129,0.3)'; }}
          >
            Finish Lab
          </button>
        ) : (
          <motion.div 
            initial={{ opacity: 0, scale: 0.9 }} 
            animate={{ opacity: 1, scale: 1 }} 
            style={{ 
              width: '100%',
              background: 'linear-gradient(135deg, rgba(16,185,129,0.1) 0%, rgba(6,78,59,0.9) 100%)', 
              backdropFilter: 'blur(8px)',
              borderRadius: '24px', 
              display: 'flex', 
              flexDirection: 'column', 
              alignItems: 'center', 
              justifyContent: 'center', 
              gap: '24px',
              border: '1px solid rgba(16,185,129,0.3)',
              padding: '40px'
            }}
          >
            <div style={{ background: 'rgba(16,185,129,0.2)', padding: '30px', borderRadius: '50%', boxShadow: '0 0 50px rgba(16,185,129,0.4)' }}>
              <CheckCircleIcon size={64} color="#10b981" />
            </div>
            <h2 style={{ fontSize: '2.5rem', fontWeight: 900, color: '#fff', margin: 0, textAlign: 'center', letterSpacing: '-0.5px' }}>
              Lab Completed
            </h2>
            <p style={{ fontSize: '1.2rem', color: '#a7f3d0', textAlign: 'center', maxWidth: '500px', lineHeight: 1.6 }}>
              You've successfully mastered the input boundary. Keep up the great work as you move on to the next topic!
            </p>
          </motion.div>
        )}
      </div>
      </InteractionBlock>

    </div>
  );
};
