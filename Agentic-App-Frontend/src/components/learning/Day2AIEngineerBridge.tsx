import React, { useState } from 'react';
import { motion, AnimatePresence } from 'framer-motion';
import { 
  ArrowRight, Layers, Database, Cpu, Network, Bot, Settings, Search, CheckCircle2, Navigation,
  Code2, AlertTriangle, ArrowDown
} from 'lucide-react';

const COLORS = {
  blue: '#3b82f6', // python / foundation
  cyan: '#06b6d4', // data
  purple: '#a855f7', // ai / agents
  amber: '#f59e0b', // logic / decision
  red: '#f43f5e', // debugging
  green: '#10b981', // verified
  bg: '#09090b',
  panel: '#18181b',
  text: '#f8fafc',
  subtext: '#94a3b8',
  border: '#27272a',
};

const EXPLORER_NODES = [
  { id: 'python', label: 'PYTHON', color: COLORS.blue, icon: Code2, desc: 'The core programming logic.', conn: 'Functions, Variables, Types', ex: 'def get_orders():' },
  { id: 'data', label: 'DATA', color: COLORS.cyan, icon: Database, desc: 'Information the system needs to process.', conn: 'Types (str, int, dict)', ex: '{"order_id": 4821}' },
  { id: 'api', label: 'API', color: COLORS.cyan, icon: Network, desc: 'How systems talk to each other.', conn: 'Structured Dictionaries', ex: 'requests.get("/orders")' },
  { id: 'tool', label: 'TOOL', color: COLORS.amber, icon: Settings, desc: 'An action an agent can perform.', conn: 'Reusable Functions', ex: 'search_flights()' },
  { id: 'llm', label: 'LLM', color: COLORS.purple, icon: Cpu, desc: 'The reasoning engine.', conn: 'Strings & Text Processing', ex: 'model.generate("Summary")' },
  { id: 'agent', label: 'AGENT', color: COLORS.purple, icon: Bot, desc: 'An autonomous system making decisions.', conn: 'Conditional Logic (if/else)', ex: 'if task == "done":' },
  { id: 'workflow', label: 'WORKFLOW', color: COLORS.blue, icon: Layers, desc: 'The orchestrated steps of an AI system.', conn: 'Loops (for/while)', ex: 'for step in plan:' },
];

export const Day2AIEngineerBridge = () => {
  const [activeNode, setActiveNode] = useState<string | null>(null);
  const [reflection, setReflection] = useState('');
  const [submitted, setSubmitted] = useState(false);

  return (
    <div style={{ maxWidth: '1100px', margin: '0 auto', fontFamily: '"Inter", sans-serif', color: COLORS.text, paddingBottom: '120px', zoom: 0.9 }}>
      
      {/* 1. SECTION HERO */}
      <div style={{ textAlign: 'center', marginBottom: '80px', paddingTop: '40px' }}>
        <div style={{ color: COLORS.subtext, fontSize: '0.85rem', fontWeight: 900, letterSpacing: '2px', marginBottom: '16px', textTransform: 'uppercase' }}>
          SECTION 12
        </div>
        <h1 style={{ fontSize: '3.5rem', fontWeight: 900, letterSpacing: '-1.5px', marginTop: 0, marginBottom: '24px', color: '#f8fafc', lineHeight: 1.1 }}>
          From Python Foundations<br/>to <span style={{ color: COLORS.purple }}>Agentic AI</span>
        </h1>
        <p style={{ fontSize: '1.25rem', color: COLORS.subtext, fontStyle: 'italic', maxWidth: '750px', margin: '0 auto', fontWeight: 500, marginBottom: '24px' }}>
          "The AI systems you build later will still depend on the programming fundamentals you are learning today."
        </p>

        <div style={{ background: 'rgba(59,130,246,0.1)', border: `1px solid rgba(59,130,246,0.2)`, color: COLORS.blue, padding: '16px 24px', borderRadius: '12px', display: 'inline-block', fontWeight: 900, marginTop: '16px' }}>
          You are not building an AI agent yet.<br/>
          <span style={{ color: COLORS.text, fontWeight: 500 }}>You are building the foundation that makes them possible.</span>
        </div>
      </div>

      {/* 2. REAL "BRIDGE" VISUAL */}
      <div style={{ background: COLORS.panel, borderRadius: '24px', border: `1px solid ${COLORS.border}`, padding: '40px', marginBottom: '60px', position: 'relative', overflow: 'hidden' }}>
        <div style={{ position: 'absolute', top: 0, left: 0, width: '100%', height: '100%', background: 'linear-gradient(90deg, rgba(59,130,246,0.03) 0%, rgba(168,85,247,0.03) 100%)', pointerEvents: 'none' }} />
        
        <div style={{ display: 'flex', justifyContent: 'space-between', alignItems: 'flex-start', position: 'relative', zIndex: 1 }}>
          <div style={{ flex: 1, paddingRight: '40px' }}>
            <div style={{ color: COLORS.blue, fontWeight: 900, letterSpacing: '1px', marginBottom: '24px' }}>PYTHON FOUNDATION (TODAY)</div>
            <div style={{ fontFamily: '"JetBrains Mono", monospace', fontSize: '0.9rem', color: '#d4d4d4', background: '#1e1e1e', padding: '16px', borderRadius: '8px', marginBottom: '24px' }}>
              age = 22<br/>price = 50.0<br/>name = "Sachin"
            </div>
            <div style={{ display: 'flex', flexDirection: 'column', gap: '12px', color: COLORS.subtext, fontWeight: 900, fontSize: '0.9rem' }}>
              <div>VALUES</div>
              <ArrowRight size={16} />
              <div>TYPES</div>
              <ArrowRight size={16} />
              <div>OPERATIONS</div>
              <ArrowRight size={16} />
              <div>LOGIC</div>
              <ArrowRight size={16} />
              <div>PROGRAM</div>
            </div>
          </div>

          <div style={{ width: '2px', background: `linear-gradient(180deg, ${COLORS.blue} 0%, ${COLORS.purple} 100%)`, alignSelf: 'stretch', margin: '0 20px' }} />

          <div style={{ flex: 1, paddingLeft: '40px' }}>
            <div style={{ color: COLORS.purple, fontWeight: 900, letterSpacing: '1px', marginBottom: '24px' }}>AGENTIC AI ENGINEERING (LATER)</div>
            <div style={{ display: 'flex', flexDirection: 'column', gap: '12px', color: COLORS.text, fontWeight: 900, fontSize: '0.9rem' }}>
              <div style={{ color: COLORS.cyan }}>DATA</div>
              <ArrowRight size={16} color={COLORS.purple} />
              <div style={{ color: COLORS.amber }}>TOOLS</div>
              <ArrowRight size={16} color={COLORS.purple} />
              <div style={{ color: COLORS.purple }}>LLM</div>
              <ArrowRight size={16} color={COLORS.purple} />
              <div style={{ color: COLORS.purple }}>AGENT</div>
              <ArrowRight size={16} color={COLORS.purple} />
              <div style={{ color: COLORS.blue }}>WORKFLOW</div>
              <ArrowRight size={16} color={COLORS.purple} />
              <div style={{ color: COLORS.green }}>RESULT</div>
            </div>
          </div>
        </div>
      </div>

      {/* 3 & 14. LAYERED ARCHITECTURE STACK */}
      <div style={{ display: 'flex', gap: '40px', marginBottom: '80px', alignItems: 'center' }}>
        <div style={{ flex: 1 }}>
          <h2 style={{ fontSize: '2rem', fontWeight: 900, color: COLORS.text, marginBottom: '24px', letterSpacing: '-0.5px' }}>Why This Matters Later</h2>
          <p style={{ color: COLORS.subtext, lineHeight: 1.6, fontSize: '1.1rem', marginBottom: '24px' }}>
            Future AI systems may look complicated because they contain models, tools, APIs, and workflows. But underneath those layers are ordinary programming concepts.
          </p>
          <p style={{ color: COLORS.text, fontWeight: 500, fontSize: '1.1rem' }}>
            If the Python foundation is weak, the higher AI layers become impossible to build or debug.
          </p>
        </div>
        <div style={{ flex: 1, display: 'flex', flexDirection: 'column-reverse', gap: '8px' }}>
          {[
            { id: 1, name: 'PROGRAMMING FOUNDATIONS', color: COLORS.blue },
            { id: 2, name: 'PYTHON APPLICATIONS', color: COLORS.blue },
            { id: 3, name: 'APIs + TOOLS + DATA', color: COLORS.cyan },
            { id: 4, name: 'LLM APPLICATIONS', color: COLORS.purple },
            { id: 5, name: 'AGENTS', color: COLORS.purple },
            { id: 6, name: 'AGENTIC AI', color: COLORS.purple },
          ].map(layer => (
            <div key={layer.id} style={{ background: layer.id === 1 ? `rgba(59,130,246,0.15)` : COLORS.panel, border: `1px solid ${layer.id === 1 ? COLORS.blue : COLORS.border}`, padding: '16px 24px', borderRadius: '8px', display: 'flex', justifyContent: 'space-between', alignItems: 'center' }}>
              <div style={{ color: COLORS.subtext, fontSize: '0.8rem', fontWeight: 900 }}>LAYER {String(layer.id).padStart(2, '0')}</div>
              <div style={{ color: layer.id === 1 ? COLORS.blue : COLORS.text, fontWeight: 900 }}>{layer.name}</div>
            </div>
          ))}
          <div style={{ textAlign: 'center', color: COLORS.blue, fontWeight: 900, fontSize: '0.9rem', marginBottom: '16px', display: 'flex', flexDirection: 'column', alignItems: 'center' }}>
            <ArrowDown style={{ marginBottom: '8px' }} />
            YOU ARE BUILDING LAYER 01 TODAY.
          </div>
        </div>
      </div>


      {/* 4. PYTHON -> AI MAP */}
      <div style={{ background: '#000', borderRadius: '24px', border: `1px solid ${COLORS.border}`, padding: '40px', marginBottom: '80px' }}>
        <h3 style={{ color: COLORS.text, fontSize: '1.5rem', fontWeight: 900, marginBottom: '32px', textAlign: 'center' }}>The Engineering Translation</h3>
        
        <div style={{ display: 'grid', gridTemplateColumns: '1fr 1fr', gap: '2px', background: COLORS.border }}>
          <div style={{ background: COLORS.panel, padding: '16px', color: COLORS.subtext, fontWeight: 900, fontSize: '0.85rem', letterSpacing: '1px', textAlign: 'center' }}>WHAT YOU ARE LEARNING NOW</div>
          <div style={{ background: COLORS.panel, padding: '16px', color: COLORS.purple, fontWeight: 900, fontSize: '0.85rem', letterSpacing: '1px', textAlign: 'center' }}>WHERE IT APPEARS LATER</div>
          
          {[
            ['VARIABLES', 'Agent State'],
            ['TYPES', 'Structured Data & Schemas'],
            ['OPERATIONS', 'Data Transformations'],
            ['CONDITIONS (if/else)', 'Agent Decisions'],
            ['LOOPS', 'Repeated Workflows'],
            ['FUNCTIONS', 'Reusable AI Tools'],
            ['DICTIONARIES', 'API JSON Responses'],
            ['ERROR HANDLING', 'Reliable AI Systems'],
          ].map(([now, later], idx) => (
            <React.Fragment key={idx}>
              <div style={{ background: '#111', padding: '20px', display: 'flex', alignItems: 'center', justifyContent: 'center', color: COLORS.blue, fontWeight: 900 }}>{now}</div>
              <div style={{ background: '#111', padding: '20px', display: 'flex', alignItems: 'center', justifyContent: 'center', color: COLORS.text, fontWeight: 500 }}>{later}</div>
            </React.Fragment>
          ))}
        </div>
      </div>

      {/* 8 & 9 & 10. SPECIFIC BRIDGES */}
      <h3 style={{ fontSize: '2rem', fontWeight: 900, color: COLORS.text, marginBottom: '32px', textAlign: 'center' }}>How Today Connects to Tomorrow</h3>
      <div style={{ display: 'grid', gridTemplateColumns: '1fr 1fr', gap: '24px', marginBottom: '80px' }}>
        
        {/* Type Boundary */}
        <div style={{ background: COLORS.panel, padding: '32px', borderRadius: '16px', border: `1px solid ${COLORS.border}` }}>
          <div style={{ color: COLORS.cyan, fontWeight: 900, marginBottom: '16px', fontSize: '1.2rem' }}>Type Boundaries</div>
          <p style={{ color: COLORS.subtext, fontSize: '0.9rem', marginBottom: '24px', lineHeight: 1.6 }}>AI systems constantly receive data from outside (APIs, tools, users). The program must validate and convert types before the AI uses them.</p>
          
          <div style={{ display: 'flex', gap: '16px' }}>
            <div style={{ flex: 1 }}>
              <div style={{ color: COLORS.subtext, fontSize: '0.75rem', fontWeight: 900, marginBottom: '8px' }}>TODAY</div>
              <div style={{ background: COLORS.bg, border: `1px solid ${COLORS.border}`, padding: '12px', borderRadius: '8px', fontFamily: '"JetBrains Mono", monospace', fontSize: '0.8rem', color: '#d4d4d4' }}>
                <div style={{ color: COLORS.cyan }}>"22"</div>
                <div style={{ color: COLORS.subtext, margin: '4px 0' }}>↓ int()</div>
                <div style={{ color: COLORS.blue }}>22</div>
              </div>
            </div>
            <div style={{ flex: 1 }}>
              <div style={{ color: COLORS.purple, fontSize: '0.75rem', fontWeight: 900, marginBottom: '8px' }}>LATER (API)</div>
              <div style={{ background: COLORS.bg, border: `1px solid ${COLORS.border}`, padding: '12px', borderRadius: '8px', fontFamily: '"JetBrains Mono", monospace', fontSize: '0.8rem', color: '#d4d4d4' }}>
                <div style={{ color: COLORS.cyan }}>{'{ "age": "22" }'}</div>
                <div style={{ color: COLORS.subtext, margin: '4px 0' }}>↓ validate</div>
                <div style={{ color: COLORS.purple }}>age = 22</div>
              </div>
            </div>
          </div>
        </div>

        {/* Logic */}
        <div style={{ background: COLORS.panel, padding: '32px', borderRadius: '16px', border: `1px solid ${COLORS.border}` }}>
          <div style={{ color: COLORS.amber, fontWeight: 900, marginBottom: '16px', fontSize: '1.2rem' }}>Conditional Logic</div>
          <p style={{ color: COLORS.subtext, fontSize: '0.9rem', marginBottom: '24px', lineHeight: 1.6 }}>An agent uses an LLM to reason, but hard software logic (if/else) controls concrete decisions and error handling.</p>
          
          <div style={{ display: 'flex', gap: '16px' }}>
            <div style={{ flex: 1 }}>
              <div style={{ color: COLORS.subtext, fontSize: '0.75rem', fontWeight: 900, marginBottom: '8px' }}>TODAY</div>
              <div style={{ background: COLORS.bg, border: `1px solid ${COLORS.border}`, padding: '12px', borderRadius: '8px', fontFamily: '"JetBrains Mono", monospace', fontSize: '0.8rem', color: '#d4d4d4' }}>
                <div>if age &gt;= 18:</div>
                <div style={{ color: COLORS.blue }}>&nbsp;&nbsp;adult = True</div>
              </div>
            </div>
            <div style={{ flex: 1 }}>
              <div style={{ color: COLORS.purple, fontSize: '0.75rem', fontWeight: 900, marginBottom: '8px' }}>LATER (AGENT)</div>
              <div style={{ background: COLORS.bg, border: `1px solid ${COLORS.border}`, padding: '12px', borderRadius: '8px', fontFamily: '"JetBrains Mono", monospace', fontSize: '0.8rem', color: '#d4d4d4' }}>
                <div>if tool == "fail":</div>
                <div style={{ color: COLORS.purple }}>&nbsp;&nbsp;retry_task()</div>
              </div>
            </div>
          </div>
        </div>

        {/* Tools */}
        <div style={{ background: COLORS.panel, padding: '32px', borderRadius: '16px', border: `1px solid ${COLORS.border}` }}>
          <div style={{ color: COLORS.blue, fontWeight: 900, marginBottom: '16px', fontSize: '1.2rem' }}>Functions to Tools</div>
          <p style={{ color: COLORS.subtext, fontSize: '0.9rem', marginBottom: '24px', lineHeight: 1.6 }}>Later, many things an agent can do (search web, read file, fetch data) are exposed as standard Python functions.</p>
          
          <div style={{ display: 'flex', gap: '16px' }}>
            <div style={{ flex: 1 }}>
              <div style={{ color: COLORS.subtext, fontSize: '0.75rem', fontWeight: 900, marginBottom: '8px' }}>TODAY</div>
              <div style={{ background: COLORS.bg, border: `1px solid ${COLORS.border}`, padding: '12px', borderRadius: '8px', fontFamily: '"JetBrains Mono", monospace', fontSize: '0.8rem', color: '#d4d4d4' }}>
                <div>def calc_total():</div>
                <div style={{ color: COLORS.subtext }}>&nbsp;&nbsp;# returns float</div>
              </div>
            </div>
            <div style={{ flex: 1 }}>
              <div style={{ color: COLORS.purple, fontSize: '0.75rem', fontWeight: 900, marginBottom: '8px' }}>LATER (TOOL)</div>
              <div style={{ background: COLORS.bg, border: `1px solid ${COLORS.border}`, padding: '12px', borderRadius: '8px', fontFamily: '"JetBrains Mono", monospace', fontSize: '0.8rem', color: '#d4d4d4' }}>
                <div>@tool</div>
                <div>def calc_total():</div>
              </div>
            </div>
          </div>
        </div>

        {/* Debugging */}
        <div style={{ background: COLORS.panel, padding: '32px', borderRadius: '16px', border: `1px solid ${COLORS.border}` }}>
          <div style={{ color: COLORS.red, fontWeight: 900, marginBottom: '16px', fontSize: '1.2rem' }}>Debugging</div>
          <p style={{ color: COLORS.subtext, fontSize: '0.9rem', marginBottom: '24px', lineHeight: 1.6 }}>Reliable AI systems require debugging. You must inspect state, types, and logic rather than guessing what the LLM did.</p>
          
          <div style={{ display: 'flex', gap: '16px' }}>
            <div style={{ flex: 1 }}>
              <div style={{ color: COLORS.subtext, fontSize: '0.75rem', fontWeight: 900, marginBottom: '8px' }}>TODAY</div>
              <div style={{ background: COLORS.bg, border: `1px solid ${COLORS.border}`, padding: '12px', borderRadius: '8px', fontSize: '0.8rem', color: COLORS.subtext, fontWeight: 900 }}>
                <div>Inspect Values</div>
                <div>Inspect Types</div>
              </div>
            </div>
            <div style={{ flex: 1 }}>
              <div style={{ color: COLORS.purple, fontSize: '0.75rem', fontWeight: 900, marginBottom: '8px' }}>LATER (AGENT)</div>
              <div style={{ background: COLORS.bg, border: `1px solid ${COLORS.border}`, padding: '12px', borderRadius: '8px', fontSize: '0.8rem', color: COLORS.subtext, fontWeight: 900 }}>
                <div>Inspect Tool Result</div>
                <div>Inspect Agent State</div>
              </div>
            </div>
          </div>
        </div>

      </div>

      {/* 20. FUTURE SYSTEM EXPLORER */}
      <div style={{ background: COLORS.panel, borderRadius: '24px', border: `1px solid ${COLORS.border}`, padding: '40px', marginBottom: '80px' }}>
        <h3 style={{ color: COLORS.text, fontSize: '1.5rem', fontWeight: 900, marginBottom: '8px' }}>Future System Explorer</h3>
        <p style={{ color: COLORS.subtext, marginBottom: '32px' }}>Click a component to see how it connects to your current Python foundation.</p>

        <div style={{ display: 'flex', gap: '12px', flexWrap: 'wrap', marginBottom: '32px' }}>
          {EXPLORER_NODES.map(node => (
            <button key={node.id} onClick={() => setActiveNode(node.id)} style={{ background: activeNode === node.id ? `${node.color}22` : COLORS.bg, border: `1px solid ${activeNode === node.id ? node.color : COLORS.border}`, color: activeNode === node.id ? node.color : COLORS.subtext, padding: '12px 24px', borderRadius: '12px', fontWeight: 900, cursor: 'pointer', display: 'flex', alignItems: 'center', gap: '8px' }}>
              <node.icon size={16} /> {node.label}
            </button>
          ))}
        </div>

        {activeNode && (
          <div style={{ background: COLORS.bg, border: `1px solid ${COLORS.border}`, borderRadius: '16px', padding: '32px' }}>
            {EXPLORER_NODES.filter(n => n.id === activeNode).map(node => (
              <div key={node.id}>
                <div style={{ color: node.color, fontWeight: 900, fontSize: '1.2rem', marginBottom: '16px', display: 'flex', alignItems: 'center', gap: '12px' }}>
                  <node.icon /> {node.label}
                </div>
                <p style={{ color: COLORS.text, fontSize: '1.1rem', marginBottom: '24px', lineHeight: 1.6 }}>{node.desc}</p>
                
                <div style={{ display: 'flex', gap: '24px' }}>
                  <div style={{ flex: 1, background: COLORS.panel, padding: '20px', borderRadius: '12px', border: `1px solid ${COLORS.border}` }}>
                    <div style={{ color: COLORS.subtext, fontSize: '0.8rem', fontWeight: 900, marginBottom: '8px' }}>PYTHON CONNECTION</div>
                    <div style={{ color: COLORS.blue, fontWeight: 900 }}>{node.conn}</div>
                  </div>
                  <div style={{ flex: 1, background: COLORS.panel, padding: '20px', borderRadius: '12px', border: `1px solid ${COLORS.border}` }}>
                    <div style={{ color: COLORS.subtext, fontSize: '0.8rem', fontWeight: 900, marginBottom: '8px' }}>FUTURE EXAMPLE</div>
                    <div style={{ fontFamily: '"JetBrains Mono", monospace', color: COLORS.purple, fontSize: '0.9rem' }}>{node.ex}</div>
                  </div>
                </div>
              </div>
            ))}
          </div>
        )}
      </div>

      {/* 18. ROADMAP */}
      <div style={{ textAlign: 'center', marginBottom: '80px' }}>
        <h3 style={{ color: COLORS.text, fontSize: '1.5rem', fontWeight: 900, marginBottom: '32px' }}>Your 6-Month Journey</h3>
        <div style={{ display: 'flex', gap: '12px', alignItems: 'center', justifyContent: 'center', flexWrap: 'wrap' }}>
          {[
            { m: 1, name: 'Foundation' },
            { m: 2, name: 'DSA & Logic' },
            { m: 3, name: 'Software & Data' },
            { m: 4, name: 'LLM Apps' },
            { m: 5, name: 'Agentic Systems' },
            { m: 6, name: 'Production & Interview' },
          ].map(m => (
            <React.Fragment key={m.m}>
              <div style={{ background: m.m === 1 ? 'rgba(59,130,246,0.1)' : COLORS.panel, border: `1px solid ${m.m === 1 ? COLORS.blue : COLORS.border}`, padding: '16px', borderRadius: '12px', width: '140px' }}>
                <div style={{ color: m.m === 1 ? COLORS.blue : COLORS.subtext, fontWeight: 900, fontSize: '0.8rem', marginBottom: '8px' }}>MONTH {String(m.m).padStart(2, '0')}</div>
                <div style={{ color: COLORS.text, fontSize: '0.85rem', fontWeight: 500 }}>{m.name}</div>
                {m.m === 1 && <div style={{ marginTop: '12px', background: COLORS.blue, color: '#000', fontSize: '0.7rem', fontWeight: 900, padding: '4px', borderRadius: '4px' }}>DAY 2</div>}
              </div>
              {m.m < 6 && <ArrowRight color={COLORS.border} />}
            </React.Fragment>
          ))}
        </div>
      </div>

      {/* 17. REASSURANCE PANEL */}
      <div style={{ display: 'flex', gap: '24px', marginBottom: '80px' }}>
        <div style={{ flex: 1, background: 'rgba(59,130,246,0.05)', border: `1px solid rgba(59,130,246,0.2)`, padding: '32px', borderRadius: '16px' }}>
          <div style={{ color: COLORS.blue, fontWeight: 900, marginBottom: '16px' }}>TODAY, YOU ARE LEARNING:</div>
          <ul style={{ color: COLORS.text, lineHeight: 1.8, paddingLeft: '20px', margin: 0, fontSize: '0.95rem' }}>
            <li>How programs receive data.</li>
            <li>How values have specific types.</li>
            <li>How operations transform those values.</li>
            <li>How programs make decisions.</li>
            <li>How to inspect and debug logic.</li>
          </ul>
        </div>
        <div style={{ flex: 1, background: 'rgba(244,63,94,0.05)', border: `1px solid rgba(244,63,94,0.2)`, padding: '32px', borderRadius: '16px' }}>
          <div style={{ color: COLORS.subtext, fontWeight: 900, marginBottom: '16px' }}>NOT TODAY:</div>
          <ul style={{ color: COLORS.subtext, lineHeight: 1.8, paddingLeft: '20px', margin: 0, fontSize: '0.95rem' }}>
            <li>Building autonomous agents.</li>
            <li>Calling LLMs or external APIs.</li>
            <li>Building complex tool ecosystems.</li>
            <li>Managing agent memory.</li>
          </ul>
          <div style={{ color: COLORS.red, fontWeight: 900, marginTop: '16px', fontSize: '0.9rem' }}>We introduce those layers only when the foundation is ready.</div>
        </div>
      </div>

      {/* 22. FINAL REFLECTION */}
      <div style={{ background: COLORS.panel, borderRadius: '24px', border: `1px solid ${COLORS.border}`, padding: '40px', marginBottom: '80px', textAlign: 'center' }}>
        <h3 style={{ color: COLORS.text, fontSize: '1.8rem', fontWeight: 900, marginBottom: '16px' }}>Final Reflection</h3>
        <p style={{ color: COLORS.subtext, fontSize: '1.1rem', marginBottom: '32px' }}>Why are we learning Python before AI?</p>
        
        {!submitted ? (
          <div>
            <textarea 
              value={reflection}
              onChange={e => setReflection(e.target.value)}
              placeholder="Because AI systems still need..."
              style={{ width: '100%', maxWidth: '600px', height: '100px', background: '#000', border: `1px solid ${COLORS.border}`, color: COLORS.text, padding: '16px', borderRadius: '12px', fontFamily: '"Inter", sans-serif', resize: 'none', marginBottom: '24px' }}
            />
            <br/>
            <button 
              onClick={() => setSubmitted(true)}
              disabled={reflection.length < 15}
              style={{ background: COLORS.blue, color: '#fff', padding: '16px 32px', border: 'none', borderRadius: '8px', fontWeight: 900, fontSize: '1.1rem', cursor: reflection.length < 15 ? 'not-allowed' : 'pointer', opacity: reflection.length < 15 ? 0.5 : 1 }}
            >
              COMPLETE DAY 2
            </button>
          </div>
        ) : (
          <motion.div initial={{ opacity: 0, scale: 0.95 }} animate={{ opacity: 1, scale: 1 }}>
            <div style={{ display: 'inline-flex', alignItems: 'center', gap: '12px', color: COLORS.green, fontWeight: 900, fontSize: '1.2rem', marginBottom: '24px' }}>
              <CheckCircle2 size={24} /> REFLECTION SAVED
            </div>
            
            <div style={{ display: 'flex', flexWrap: 'wrap', gap: '12px', justifyContent: 'center', maxWidth: '600px', margin: '0 auto 32px auto' }}>
              {["Values", "Types", "Operations", "Debugging", "Mental Models"].map(t => (
                <div key={t} style={{ background: 'rgba(16,185,129,0.1)', color: COLORS.green, padding: '8px 16px', borderRadius: '20px', fontWeight: 900, fontSize: '0.85rem' }}>✓ {t}</div>
              ))}
            </div>

            <div style={{ fontSize: '2rem', fontWeight: 900, color: COLORS.text, letterSpacing: '-0.5px' }}>
              THE AGENT COMES LATER.<br/>
              <span style={{ color: COLORS.blue }}>THE ENGINEERING FOUNDATION STARTS NOW.</span>
            </div>
          </motion.div>
        )}
      </div>

    </div>
  );
};
