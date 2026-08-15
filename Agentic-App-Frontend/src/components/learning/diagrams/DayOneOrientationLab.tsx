import React, { useState } from 'react';
import {
  ArrowRight, CheckCircle2, Lock, ChevronDown, ChevronUp,
  Terminal, GitBranch, Database, Bot, BrainCircuit, ShieldCheck,
  Play, Eye, AlertTriangle, Layers, Code, Settings, Server, HeartHandshake, Lightbulb
} from 'lucide-react';
import { useLearningStore } from '../../../store/useLearningStore';
import { InteractionBlock } from '../blocks/InteractionBlock';

// Data for the 6-Month Master Roadmap
const roadmapMonths = [
  {
    id: 1,
    title: "Programming Foundation",
    purpose: "Learn how programs actually work.",
    skills: ["Python", "Values", "Types", "Variables", "Input", "Expressions", "Operators", "Conditions", "Functions", "Debugging"],
    practicalOutput: "Build small Python programs independently.",
    milestone: "I can read, write, run and debug basic Python programs.",
    whyItMatters: "These are the primitives used by larger software systems.",
    project: "Mini Checkout System",
    readyWhen: "You can predict, code, debug and explain basic Python behavior.",
    icon: Terminal,
    color: "#c084fc", // purple
  },
  {
    id: 2,
    title: "Computational Thinking",
    purpose: "Learn to break problems into steps.",
    skills: ["Problem decomposition", "Algorithms", "Data structures", "DSA", "Complexity", "Problem solving", "Testing"],
    practicalOutput: "Solve programming problems systematically.",
    milestone: "I can turn a problem into a sequence of executable steps.",
    whyItMatters: "Without structure, code becomes impossible to maintain or scale.",
    project: "Problem Solving Projects",
    readyWhen: "You can confidently approach a new problem and break it down.",
    icon: BrainCircuit,
    color: "#60a5fa", // blue
  },
  {
    id: 3,
    title: "Software + Data",
    purpose: "Learn how real software handles information.",
    skills: ["Git", "Linux", "SQL", "APIs", "JSON", "HTTP", "Databases", "Python applications", "Testing"],
    practicalOutput: "Build programs that communicate with real systems.",
    milestone: "I can build software that works with external data and services.",
    whyItMatters: "Real applications don't live in a vacuum; they connect to the world.",
    project: "Data-Driven Web Services",
    readyWhen: "You can fetch, store, and manipulate external data reliably.",
    icon: Database,
    color: "#f472b6", // pink
  },
  {
    id: 4,
    title: "LLM Engineering",
    purpose: "Learn how modern AI applications use language models.",
    skills: ["LLM fundamentals", "Prompt engineering", "Structured outputs", "Embeddings", "RAG", "Model APIs", "Evaluation", "AI application architecture"],
    practicalOutput: "Build useful LLM-powered applications.",
    milestone: "I can integrate an LLM into a real software application.",
    whyItMatters: "Language models are the new reasoning engine for modern software.",
    project: "Context-Aware AI Assistant",
    readyWhen: "You can control LLM outputs and integrate them with real logic.",
    icon: Bot,
    color: "#34d399", // emerald
  },
  {
    id: 5,
    title: "Agentic AI Engineering",
    purpose: "Turn AI models into systems that can reason through tasks and use tools.",
    skills: ["Agents", "Tool calling", "Planning", "State", "Memory", "Workflows", "Multi-step tasks", "Agent evaluation"],
    practicalOutput: "Build agentic workflows.",
    milestone: "I can design and implement an AI system that uses tools and follows a workflow.",
    whyItMatters: "Agents bridge the gap between thinking and acting.",
    project: "Autonomous Task Agent",
    readyWhen: "You can build an agent that plans and executes complex tool sequences.",
    icon: GitBranch,
    color: "#fbbf24", // amber
  },
  {
    id: 6,
    title: "Production AI Systems",
    purpose: "Move from demos to reliable engineering systems.",
    skills: ["Deployment", "Observability", "Evaluation", "Security", "Performance", "Cost control", "Reliability", "Production architecture", "Portfolio", "Interview preparation"],
    practicalOutput: "Build and explain production-oriented AI systems.",
    milestone: "I can reason about an AI system beyond the demo stage.",
    whyItMatters: "A prototype is useless if it fails in the real world.",
    project: "Production AI Platform",
    readyWhen: "You can deploy, monitor, and scale your AI systems confidently.",
    icon: Server,
    color: "#f87171", // red
  }
];

export const DayOneOrientationLab: React.FC = () => {
  const { dayData, activeTaskId, recordEvidence } = useLearningStore();
  const [expandedMonth, setExpandedMonth] = useState<number | null>(null);
  const [isReady, setIsReady] = useState(false);

  // Determine current day from dayData or default to 1
  let currentDayNumber = 1;
  if (dayData?.id) {
    const match = dayData.id.match(/\d+/);
    if (match) currentDayNumber = parseInt(match[0], 10);
  }

  // Determine current month based on day (roughly 18 days per month, or just mapping statically)
  const currentMonthNumber = Math.ceil(currentDayNumber / 18) || 1;

  const toggleMonth = (id: number) => {
    setExpandedMonth(expandedMonth === id ? null : id);
  };

  const getMonthState = (monthId: number) => {
    if (monthId < currentMonthNumber) return 'verified';
    if (monthId === currentMonthNumber) return 'active';
    return 'locked';
  };

  return (
    <div style={{
      width: '100%',
      minHeight: '100vh',
      padding: '10px 0 40px 0',
      margin: 0
    }}>
      <div style={{
        maxWidth: '1200px',
        margin: '0 auto',
        padding: '0 20px',
        fontFamily: '"Inter", sans-serif',
        display: 'flex',
        flexDirection: 'column',
        gap: '32px',
        color: '#e2e8f0'
      }}>

      {/* ==========================================
          1. HERO
      ========================================== */}
      <section style={{
        textAlign: 'center',
        paddingTop: '10px',
        display: 'flex',
        flexDirection: 'column',
        alignItems: 'center',
        gap: '24px'
      }}>
        <div style={{
          color: '#70798D',
          fontSize: '0.85rem',
          fontWeight: 800,
          letterSpacing: '0.15em',
          textTransform: 'uppercase'
        }}>
          SECTION 01 • MASTER ORIENTATION
        </div>

        <div style={{ position: 'relative' }}>
          <div style={{
            position: 'absolute',
            top: '50%',
            left: '50%',
            transform: 'translate(-50%, -50%)',
            width: '140%',
            height: '160%',
            background: 'radial-gradient(ellipse at center, rgba(124, 58, 237, 0.07) 0%, transparent 70%)',
            filter: 'blur(50px)',
            pointerEvents: 'none',
            zIndex: 0
          }} />
          <h1 style={{
            position: 'relative',
            zIndex: 1,
            fontSize: 'clamp(2.5rem, 5vw, 4rem)',
            fontWeight: 900,
            letterSpacing: '-0.03em',
            margin: 0,
            color: '#F5F7FF',
            lineHeight: 1.1,
            maxWidth: '900px'
          }}>
            Your 6-Month Journey to Agentic AI Engineering
          </h1>
        </div>

        <p style={{
          fontSize: '1.25rem',
          color: '#A8B0C2',
          margin: 0,
          maxWidth: '600px',
          lineHeight: 1.6
        }}>
          From zero programming foundations to building real AI-powered systems.
        </p>

        <div style={{
          background: 'rgba(16, 185, 129, 0.1)',
          border: '1px solid rgba(16, 185, 129, 0.2)',
          color: '#34d399',
          padding: '8px 24px',
          borderRadius: '100px',
          fontSize: '0.9rem',
          fontWeight: 700,
          letterSpacing: '1px'
        }}>
          NO COMPUTER SCIENCE BACKGROUND REQUIRED
        </div>

        <div style={{
          display: 'flex',
          alignItems: 'center',
          gap: '16px',
          marginTop: '32px',
          padding: '24px 32px',
          background: '#0D1018',
          border: '1px solid rgba(255,255,255,0.07)',
          borderRadius: '16px',
          boxShadow: '0 20px 40px rgba(0,0,0,0.4)',
          transition: 'background 0.3s ease'
        }}
        onMouseEnter={(e) => e.currentTarget.style.background = '#111521'}
        onMouseLeave={(e) => e.currentTarget.style.background = '#0D1018'}>
          <div style={{ textAlign: 'right' }}>
            <div style={{ fontSize: '0.75rem', color: '#70798D', fontWeight: 700, textTransform: 'uppercase', marginBottom: '4px' }}>Starting Point</div>
            <div style={{ fontSize: '1.1rem', fontWeight: 700, color: '#F5F7FF' }}>Complete Beginner</div>
          </div>

          <div style={{ color: '#a855f7', padding: '0 12px' }}>
            <ArrowRight size={24} />
          </div>

          <div style={{ textAlign: 'left' }}>
            <div style={{ fontSize: '0.75rem', color: '#70798D', fontWeight: 700, textTransform: 'uppercase', marginBottom: '4px' }}>Destination</div>
            <div style={{ fontSize: '1.1rem', fontWeight: 700, color: '#F5F7FF' }}>Agentic AI Engineer</div>
          </div>
        </div>

        <p style={{
          fontSize: '0.9rem',
          color: '#A8B0C2',
          maxWidth: '500px',
          lineHeight: 1.6,
          marginTop: '16px'
        }}>
          Six months of structured engineering practice designed to build a strong foundation toward Agentic AI Engineering.
        </p>
      </section>


      {/* ==========================================
          2 & 9 & 10. THE MASTER ROADMAP
      ========================================== */}
      <section style={{ position: 'relative', marginTop: '-60px' }}>
        <h2 style={{ fontSize: '2rem', fontWeight: 800, color: '#F5F7FF', marginBottom: '30px', textAlign: 'center' }}>
          The Master Roadmap
        </h2>

        <div style={{ display: 'flex', flexDirection: 'column', gap: '24px', position: 'relative', paddingLeft: '48px' }}>
          {/* Roadmap Atmosphere Glow */}
          <div style={{
            position: 'absolute',
            left: '-60px',
            top: '0',
            bottom: '0',
            width: '160px',
            background: 'linear-gradient(180deg, rgba(124, 58, 237, 0.05) 0%, rgba(124, 58, 237, 0.05) 100%)',
            filter: 'blur(50px)',
            zIndex: 0,
            pointerEvents: 'none'
          }} />
          {/* Vertical Connecting Line */}
          <div style={{
            position: 'absolute',
            left: '23px', // 24px center 
            top: '48px', // Center of first circle (32px + 16px)
            bottom: '48px',
            width: '2px',
            background: 'linear-gradient(to bottom, #a855f7 0%, #34d399 50%, #f87171 100%)',
            opacity: 0.3,
            zIndex: 0
          }} />

          {roadmapMonths.map((month) => {
            const isExpanded = expandedMonth === month.id;
            const state = getMonthState(month.id);
            const Icon = month.icon;

            let borderCol = 'rgba(255,255,255,0.07)';
            let bgCol = '#0D1018';
            let markerBg = '#18181b';
            let markerIcon = <Lock size={16} color="#70798D" />;

            if (state === 'verified') {
              borderCol = 'rgba(16, 185, 129, 0.3)';
              bgCol = 'rgba(16, 185, 129, 0.02)';
              markerBg = '#10b981';
              markerIcon = <CheckCircle2 size={16} color="#fff" />;
            } else if (state === 'active') {
              borderCol = 'rgba(168, 85, 247, 0.5)';
              bgCol = 'rgba(168, 85, 247, 0.05)';
              markerBg = '#a855f7';
              markerIcon = <Icon size={16} color="#fff" />;
            }

            return (
              <div
                key={month.id}
                onClick={() => toggleMonth(month.id)}
                onMouseEnter={(e) => {
                  if (state !== 'active' && state !== 'verified') {
                    e.currentTarget.style.background = '#111521';
                  }
                }}
                onMouseLeave={(e) => {
                  if (state !== 'active' && state !== 'verified') {
                    e.currentTarget.style.background = bgCol;
                  }
                }}
                style={{
                  position: 'relative',
                  zIndex: 1,
                  background: bgCol,
                  border: `1px solid ${borderCol}`,
                  borderRadius: '16px',
                  padding: '24px',
                  cursor: 'pointer',
                  transition: 'background 0.3s ease, box-shadow 0.3s ease',
                  boxShadow: state === 'active' ? '0 0 30px rgba(168, 85, 247, 0.1)' : 'none'
                }}
              >
                {/* Node Marker */}
                <div style={{
                  position: 'absolute',
                  left: '-40px', // -40px + 16px center = -24px. Container padding 48px - 24px = 24px center!
                  top: '32px',
                  width: '32px',
                  height: '32px',
                  borderRadius: '50%',
                  background: markerBg,
                  display: 'flex',
                  alignItems: 'center',
                  justifyContent: 'center',
                  boxShadow: state === 'active' ? '0 0 20px rgba(168, 85, 247, 0.6)' : 'none',
                  zIndex: 2,
                  border: '4px solid #09090b'
                }}>
                  {markerIcon}
                </div>

                <div style={{ display: 'flex', justifyContent: 'space-between', alignItems: 'center' }}>
                  <div>
                    <div style={{
                      fontSize: '0.75rem',
                      fontWeight: 800,
                      color: state === 'active' ? '#d8b4fe' : '#64748b',
                      textTransform: 'uppercase',
                      letterSpacing: '1px',
                      marginBottom: '8px',
                      display: 'flex',
                      alignItems: 'center',
                      gap: '12px'
                    }}>
                      MONTH {month.id < 10 ? `0${month.id}` : month.id}

                      {state === 'active' && (
                        <span style={{
                          background: 'rgba(168, 85, 247, 0.2)',
                          color: '#e9d5ff',
                          padding: '2px 8px',
                          borderRadius: '4px',
                          fontSize: '0.65rem',
                          animation: 'pulse 2s infinite'
                        }}>
                          YOU ARE HERE (DAY {currentDayNumber})
                        </span>
                      )}
                    </div>
                    <h3 style={{ fontSize: '1.5rem', fontWeight: 700, color: state === 'locked' ? '#94a3b8' : '#f8fafc', margin: 0 }}>
                      {month.title}
                    </h3>
                  </div>
                  <div>
                    {isExpanded ? <ChevronUp size={24} color="#64748b" /> : <ChevronDown size={24} color="#64748b" />}
                  </div>
                </div>

                {isExpanded && (
                  <div style={{
                    marginTop: '24px',
                    paddingTop: '24px',
                    borderTop: `1px solid ${borderCol}`,
                    display: 'grid',
                    gridTemplateColumns: 'repeat(auto-fit, minmax(250px, 1fr))',
                    gap: '24px'
                  }}>
                    <div>
                      <div style={{ fontSize: '0.75rem', color: '#64748b', fontWeight: 800, marginBottom: '8px' }}>WHAT YOU LEARN</div>
                      <div style={{ display: 'flex', flexWrap: 'wrap', gap: '8px' }}>
                        {month.skills.map((skill, i) => (
                          <span key={i} style={{ background: '#18181b', border: '1px solid #333', padding: '4px 10px', borderRadius: '6px', fontSize: '0.8rem', color: '#cbd5e1' }}>
                            {skill}
                          </span>
                        ))}
                      </div>
                    </div>

                    <div>
                      <div style={{ fontSize: '0.75rem', color: '#64748b', fontWeight: 800, marginBottom: '8px' }}>WHY IT MATTERS</div>
                      <p style={{ margin: 0, fontSize: '0.9rem', color: '#94a3b8', lineHeight: 1.5 }}>{month.whyItMatters}</p>

                      <div style={{ fontSize: '0.75rem', color: '#64748b', fontWeight: 800, margin: '16px 0 8px 0' }}>WHAT YOU BUILD</div>
                      <p style={{ margin: 0, fontSize: '0.95rem', color: '#e2e8f0', fontWeight: 600 }}>{month.project}</p>
                    </div>

                    <div style={{ background: 'rgba(255,255,255,0.02)', padding: '16px', borderRadius: '12px' }}>
                      <div style={{ fontSize: '0.75rem', color: '#64748b', fontWeight: 800, marginBottom: '8px' }}>READY WHEN</div>
                      <p style={{ margin: 0, fontSize: '0.9rem', color: '#cbd5e1', lineHeight: 1.5 }}>
                        {month.readyWhen}
                      </p>
                    </div>
                  </div>
                )}
              </div>
            );
          })}
        </div>
      </section>

      {/* ==========================================
          11. WHY THE ORDER MATTERS
      ========================================== */}
      <section style={{ background: '#0a0a0c', padding: '40px', borderRadius: '24px', border: '1px solid #27272a' }}>
        <h2 style={{ fontSize: '1.75rem', fontWeight: 800, color: '#f8fafc', marginBottom: '16px', textAlign: 'center' }}>
          Why This Order?
        </h2>
        <p style={{ textAlign: 'center', color: '#94a3b8', marginBottom: '40px', maxWidth: '600px', margin: '0 auto 40px auto' }}>
          Each layer rigorously depends on the concepts underneath it. You cannot build a robust Agentic workflow if you do not understand the data types it manipulates.
        </p>

        <div style={{ display: 'flex', flexDirection: 'column', alignItems: 'center', gap: '8px' }}>
          {[
            { t: 'PROGRAMMING', desc: 'Programs manipulate values.', icon: Terminal },
            { t: 'DATA', desc: 'Data has structure and types.', icon: Database },
            { t: 'SOFTWARE', desc: 'Software handles external data.', icon: Layers },
            { t: 'LLM APPLICATIONS', desc: 'LLMs integrate into software.', icon: Bot },
            { t: 'AGENTS', desc: 'Agents call tools implemented as software.', icon: GitBranch },
            { t: 'PRODUCTION AI', desc: 'The entire stack deployed reliably.', icon: Server }
          ].map((item, i) => (
            <div key={i} style={{ display: 'flex', flexDirection: 'column', alignItems: 'center' }}>
              <div style={{
                background: '#111',
                border: '1px solid #333',
                padding: '12px 24px',
                borderRadius: '12px',
                width: '300px',
                display: 'flex',
                alignItems: 'center',
                gap: '16px'
              }}>
                <div style={{ color: '#60a5fa' }}><item.icon size={20} /></div>
                <div>
                  <div style={{ fontWeight: 700, fontSize: '0.9rem', color: '#f8fafc' }}>{item.t}</div>
                  <div style={{ fontSize: '0.75rem', color: '#64748b' }}>{item.desc}</div>
                </div>
              </div>
              {i < 5 && <div style={{ width: '2px', height: '24px', background: '#333' }} />}
            </div>
          ))}
        </div>
      </section>

      {/* ==========================================
          12. REAL EXAMPLE (Program Evolution)
      ========================================== */}
      <section style={{ display: 'grid', gridTemplateColumns: 'repeat(auto-fit, minmax(300px, 1fr))', gap: '32px' }}>
        <div>
          <h2 style={{ fontSize: '1.5rem', fontWeight: 800, color: '#f8fafc', marginBottom: '16px' }}>
            The Complexity Scales. <br /><span style={{ color: '#a855f7' }}>The Engineering Remains.</span>
          </h2>
          <p style={{ color: '#94a3b8', lineHeight: 1.6 }}>
            The complexity increases drastically over 6 months, but the underlying engineering idea remains identical: data enters a system, the system processes it, and a result comes out.
          </p>
          <p style={{ color: '#94a3b8', lineHeight: 1.6 }}>
            This is why Day 1 focuses heavily on Python primitive values. They are the DNA of the most advanced AI architectures.
          </p>
        </div>

        <div style={{ display: 'flex', gap: '24px' }}>
          {/* Day 1 Concept */}
          <div style={{ flex: 1, background: '#111', border: '1px solid #222', borderRadius: '16px', padding: '24px' }}>
            <div style={{ fontSize: '0.75rem', fontWeight: 700, color: '#64748b', marginBottom: '16px' }}>DAY 1: BEGINNER CONCEPT</div>

            <div style={{ background: '#000', padding: '12px', borderRadius: '8px', border: '1px solid #333', marginBottom: '8px', fontSize: '0.85rem', color: '#34d399', fontFamily: 'monospace' }}>
              price = 50<br />qty = 2
            </div>
            <div style={{ textAlign: 'center', color: '#64748b', fontSize: '12px', margin: '4px 0' }}>↓ OPERATION</div>
            <div style={{ background: '#000', padding: '12px', borderRadius: '8px', border: '1px solid #333', marginBottom: '8px', fontSize: '0.85rem', color: '#f8fafc', fontFamily: 'monospace' }}>
              price * qty
            </div>
            <div style={{ textAlign: 'center', color: '#64748b', fontSize: '12px', margin: '4px 0' }}>↓ RESULT</div>
            <div style={{ background: '#000', padding: '12px', borderRadius: '8px', border: '1px solid #333', fontSize: '0.85rem', color: '#60a5fa', fontFamily: 'monospace' }}>
              100
            </div>
          </div>

          {/* Month 5 Concept */}
          <div style={{ flex: 1, background: '#111', border: '1px solid #222', borderRadius: '16px', padding: '24px' }}>
            <div style={{ fontSize: '0.75rem', fontWeight: 700, color: '#64748b', marginBottom: '16px' }}>MONTH 5: AI WORKFLOW</div>

            <div style={{ background: '#000', padding: '12px', borderRadius: '8px', border: '1px solid #333', marginBottom: '8px', fontSize: '0.85rem', color: '#34d399', fontFamily: 'monospace' }}>
              User Query
            </div>
            <div style={{ textAlign: 'center', color: '#64748b', fontSize: '12px', margin: '4px 0' }}>↓ TOOL CALL</div>
            <div style={{ background: '#000', padding: '12px', borderRadius: '8px', border: '1px solid #333', marginBottom: '8px', fontSize: '0.85rem', color: '#f8fafc', fontFamily: 'monospace' }}>
              Agent Reasoning
            </div>
            <div style={{ textAlign: 'center', color: '#64748b', fontSize: '12px', margin: '4px 0' }}>↓ RESULT</div>
            <div style={{ background: '#000', padding: '12px', borderRadius: '8px', border: '1px solid #333', fontSize: '0.85rem', color: '#60a5fa', fontFamily: 'monospace' }}>
              Structured JSON
            </div>
          </div>
        </div>
      </section>

      {/* ==========================================
          13. NO CS BACKGROUND SECTION
      ========================================== */}
      <section style={{
        background: 'linear-gradient(135deg, rgba(16, 185, 129, 0.05), transparent)',
        border: '1px solid rgba(16, 185, 129, 0.2)',
        borderRadius: '24px',
        padding: '40px',
        display: 'flex',
        flexDirection: 'column',
        alignItems: 'center',
        textAlign: 'center'
      }}>
        <div style={{ width: '64px', height: '64px', borderRadius: '16px', background: 'rgba(16, 185, 129, 0.1)', display: 'flex', alignItems: 'center', justifyContent: 'center', marginBottom: '24px' }}>
          <ShieldCheck size={32} color="#34d399" />
        </div>
        <h2 style={{ fontSize: '1.75rem', fontWeight: 800, color: '#f8fafc', marginBottom: '16px' }}>
          No Computer Science Background? <br />You're Still In The Right Place.
        </h2>
        <p style={{ color: '#94a3b8', maxWidth: '600px', marginBottom: '32px' }}>
          You are <strong>not</strong> expected to already know Programming, DSA, SQL, Linux, Git, or AI Engineering.
        </p>

        <div style={{ display: 'flex', alignItems: 'center', gap: '16px', flexWrap: 'wrap', justifyContent: 'center' }}>
          <div style={{ background: '#111', padding: '12px 20px', borderRadius: '8px', border: '1px solid #333', fontSize: '0.85rem', fontWeight: 600, color: '#94a3b8' }}>
            NOT REQUIRED AT START
          </div>
          <ArrowRight size={16} color="#475569" />
          <div style={{ background: 'rgba(59, 130, 246, 0.1)', padding: '12px 20px', borderRadius: '8px', border: '1px solid rgba(59, 130, 246, 0.3)', fontSize: '0.85rem', fontWeight: 600, color: '#60a5fa' }}>
            INTRODUCED WHEN NEEDED
          </div>
          <ArrowRight size={16} color="#475569" />
          <div style={{ background: 'rgba(168, 85, 247, 0.1)', padding: '12px 20px', borderRadius: '8px', border: '1px solid rgba(168, 85, 247, 0.3)', fontSize: '0.85rem', fontWeight: 600, color: '#c084fc' }}>
            PRACTICED
          </div>
          <ArrowRight size={16} color="#475569" />
          <div style={{ background: 'rgba(16, 185, 129, 0.1)', padding: '12px 20px', borderRadius: '8px', border: '1px solid rgba(16, 185, 129, 0.3)', fontSize: '0.85rem', fontWeight: 600, color: '#34d399' }}>
            CONNECTED TO SYSTEMS
          </div>
        </div>
      </section>

      {/* ==========================================
          14. WHAT HAPPENS WHEN SOMETHING IS UNFAMILIAR
      ========================================== */}
      <section>
        <h2 style={{ fontSize: '1.5rem', fontWeight: 800, color: '#f8fafc', marginBottom: '24px', textAlign: 'center' }}>
          What happens when something is unfamiliar?
        </h2>
        <div style={{ display: 'grid', gridTemplateColumns: 'repeat(6, 1fr)', gap: '16px' }}>
          {[
            { t: 'Understand Concept', icon: Lightbulb, color: '#a855f7' },
            { t: 'See Real Example', icon: Eye, color: '#60a5fa' },
            { t: 'Try It Yourself', icon: Code, color: '#34d399' },
            { t: 'Debug Mistakes', icon: AlertTriangle, color: '#f59e0b' },
            { t: 'Explain It', icon: HeartHandshake, color: '#f43f5e' },
            { t: 'Use In Project', icon: Layers, color: '#6366f1' },
          ].map((step, idx) => (
            <div key={idx} 
              onMouseEnter={(e) => e.currentTarget.style.background = '#111521'}
              onMouseLeave={(e) => e.currentTarget.style.background = '#0D1018'}
              style={{
              background: '#0D1018',
              border: '1px solid rgba(255,255,255,0.07)',
              padding: '24px 16px',
              borderRadius: '16px',
              display: 'flex',
              flexDirection: 'column',
              alignItems: 'center',
              textAlign: 'center',
              gap: '12px',
              transition: 'background 0.3s ease'
            }}>
              <div style={{ width: '48px', height: '48px', borderRadius: '50%', background: `${step.color}15`, display: 'flex', alignItems: 'center', justifyContent: 'center', color: step.color }}>
                <step.icon size={24} />
              </div>
              <div style={{ fontSize: '0.7rem', color: '#70798D', fontWeight: 800 }}>STEP 0{idx + 1}</div>
              <div style={{ fontSize: '0.9rem', fontWeight: 700, color: '#F5F7FF' }}>{step.t}</div>
            </div>
          ))}
        </div>
      </section>

      {/* ==========================================
          15 & 17. TODAY'S TARGET & MENTAL MODEL
      ========================================== */}
      <section style={{ display: 'flex', gap: '32px', flexWrap: 'wrap' }}>
        <div style={{ flex: 1, minWidth: '300px', background: '#0a0a0c', border: '1px solid #27272a', padding: '40px', borderRadius: '24px' }}>
          <div style={{ fontSize: '0.8rem', fontWeight: 800, color: '#60a5fa', letterSpacing: '1px', marginBottom: '16px' }}>TODAY'S TARGET</div>
          <h2 style={{ fontSize: '1.5rem', fontWeight: 800, color: '#f8fafc', marginBottom: '32px' }}>
            Every program you write follows the same simple idea.
          </h2>

          <div style={{ display: 'flex', flexDirection: 'column', gap: '8px' }}>
            <div style={{ display: 'flex', gap: '16px', alignItems: 'stretch' }}>
              <div style={{ width: '120px', background: '#111', border: '1px solid #333', borderRadius: '8px', padding: '16px', textAlign: 'center', color: '#94a3b8', fontSize: '0.8rem', fontWeight: 700 }}>
                USER<br />enters:
              </div>
              <div style={{ flex: 1, background: 'rgba(52, 211, 153, 0.1)', border: '1px solid rgba(52, 211, 153, 0.3)', borderRadius: '8px', padding: '16px', color: '#34d399', fontFamily: 'monospace', display: 'flex', alignItems: 'center' }}>
                22
              </div>
            </div>

            <div style={{ paddingLeft: '50px' }}><ArrowRight size={20} color="#475569" style={{ transform: 'rotate(90deg)' }} /></div>

            <div style={{ display: 'flex', gap: '16px', alignItems: 'stretch' }}>
              <div style={{ width: '120px', background: '#111', border: '1px solid #333', borderRadius: '8px', padding: '16px', textAlign: 'center', color: '#94a3b8', fontSize: '0.8rem', fontWeight: 700 }}>
                PROGRAM<br />processes:
              </div>
              <div style={{ flex: 1, background: 'rgba(168, 85, 247, 0.1)', border: '1px solid rgba(168, 85, 247, 0.3)', borderRadius: '8px', padding: '16px', color: '#e9d5ff', fontFamily: 'monospace', display: 'flex', alignItems: 'center' }}>
                age = 22<br />age + 1
              </div>
            </div>

            <div style={{ paddingLeft: '50px' }}><ArrowRight size={20} color="#475569" style={{ transform: 'rotate(90deg)' }} /></div>

            <div style={{ display: 'flex', gap: '16px', alignItems: 'stretch' }}>
              <div style={{ width: '120px', background: '#111', border: '1px solid #333', borderRadius: '8px', padding: '16px', textAlign: 'center', color: '#94a3b8', fontSize: '0.8rem', fontWeight: 700 }}>
                OUTPUT<br />shows:
              </div>
              <div style={{ flex: 1, background: 'rgba(96, 165, 250, 0.1)', border: '1px solid rgba(96, 165, 250, 0.3)', borderRadius: '8px', padding: '16px', color: '#93c5fd', fontFamily: 'monospace', display: 'flex', alignItems: 'center' }}>
                23
              </div>
            </div>
          </div>
        </div>

        <div style={{ flex: 1, minWidth: '300px', display: 'flex', flexDirection: 'column', gap: '24px' }}>
          <div style={{ background: '#111', border: '1px dashed #333', padding: '32px', borderRadius: '24px', flex: 1, display: 'flex', flexDirection: 'column', justifyContent: 'center' }}>
            <div style={{ fontSize: '0.8rem', fontWeight: 800, color: '#f472b6', letterSpacing: '1px', marginBottom: '16px', textAlign: 'center' }}>KEEP THIS MENTAL MODEL</div>
            <div style={{ display: 'flex', justifyContent: 'center', alignItems: 'center', gap: '12px', fontSize: '1.2rem', fontWeight: 800, color: '#f8fafc' }}>
              INPUT <ArrowRight size={20} color="#64748b" /> PROCESS <ArrowRight size={20} color="#64748b" /> OUTPUT
            </div>
            <p style={{ textAlign: 'center', color: '#94a3b8', marginTop: '24px', fontSize: '0.9rem' }}>
              Every complex system performs transformations exactly like this. Behind every program are <strong>values, types, operations, logic, state, and results.</strong>
            </p>
          </div>
        </div>
      </section>

      {/* ==========================================
          18. WHAT YOU WILL BUILD
      ========================================== */}
      <section>
        <h2 style={{ fontSize: '1.75rem', fontWeight: 800, color: '#f8fafc', marginBottom: '8px', textAlign: 'center' }}>
          You won't just watch lessons.
        </h2>
        <h2 style={{ fontSize: '2rem', fontWeight: 900, color: '#34d399', marginBottom: '40px', textAlign: 'center' }}>
          YOU WILL BUILD.
        </h2>

        <div style={{ display: 'grid', gridTemplateColumns: 'repeat(auto-fit, minmax(180px, 1fr))', gap: '16px' }}>
          {[
            { m: 'MONTH 01', p: 'Mini Python Programs' },
            { m: 'MONTH 02', p: 'Problem Solving Projects' },
            { m: 'MONTH 03', p: 'Software & Data' },
            { m: 'MONTH 04', p: 'LLM Applications' },
            { m: 'MONTH 05', p: 'AI Agents' },
            { m: 'MONTH 06', p: 'Production System' }
          ].map((proj, i) => (
            <div key={i} style={{ background: '#09090b', border: '1px solid #27272a', padding: '24px 16px', borderRadius: '16px', textAlign: 'center' }}>
              <div style={{ fontSize: '0.7rem', color: '#64748b', fontWeight: 800, marginBottom: '12px' }}>{proj.m}</div>
              <div style={{ fontSize: '1rem', fontWeight: 700, color: '#e2e8f0', marginBottom: '24px' }}>{proj.p}</div>
              <div style={{ display: 'flex', flexDirection: 'column', gap: '4px', fontSize: '0.75rem', color: '#94a3b8', fontWeight: 600 }}>
                <div>BUILD</div>
                <div>LEARN</div>
                <div>DEBUG</div>
                <div>EXPLAIN</div>
              </div>
            </div>
          ))}
        </div>
      </section>

      {/* ==========================================
          19 & 20. ENGINEERING HABIT & 4-DIMENSION
      ========================================== */}
      <section style={{ display: 'grid', gridTemplateColumns: 'repeat(auto-fit, minmax(300px, 1fr))', gap: '32px' }}>
        <div style={{ background: '#0a0a0c', border: '1px solid #27272a', padding: '40px', borderRadius: '24px' }}>
          <div style={{ fontSize: '0.8rem', fontWeight: 800, color: '#f59e0b', letterSpacing: '1px', marginBottom: '16px' }}>THE HABIT WE ARE BUILDING</div>
          <h2 style={{ fontSize: '1.5rem', fontWeight: 800, color: '#f8fafc', marginBottom: '24px' }}>
            Don't just ask: "Does it work?"
          </h2>
          <div style={{ display: 'flex', flexDirection: 'column', gap: '12px', color: '#cbd5e1', fontSize: '0.95rem' }}>
            <div style={{ paddingLeft: '16px', borderLeft: '2px solid #333' }}>What value entered?</div>
            <div style={{ paddingLeft: '16px', borderLeft: '2px solid #333' }}>What type is it?</div>
            <div style={{ paddingLeft: '16px', borderLeft: '2px solid #333' }}>What operation occurred?</div>
            <div style={{ paddingLeft: '16px', borderLeft: '2px solid #333' }}>What result did I expect?</div>
            <div style={{ paddingLeft: '16px', borderLeft: '2px solid #f59e0b', color: '#f59e0b', fontWeight: 600 }}>What actually happened? Why?</div>
          </div>
        </div>

        <div style={{ background: '#0a0a0c', border: '1px solid #27272a', padding: '40px', borderRadius: '24px' }}>
          <div style={{ fontSize: '0.8rem', fontWeight: 800, color: '#60a5fa', letterSpacing: '1px', marginBottom: '16px' }}>EVERY MONTH USES 4 DIMENSIONS</div>
          <div style={{ display: 'grid', gridTemplateColumns: '1fr 1fr', gap: '20px' }}>
            <div>
              <div style={{ fontSize: '0.9rem', fontWeight: 700, color: '#f8fafc', marginBottom: '4px' }}>KNOWLEDGE</div>
              <div style={{ fontSize: '0.8rem', color: '#94a3b8' }}>Can you explain it?</div>
            </div>
            <div>
              <div style={{ fontSize: '0.9rem', fontWeight: 700, color: '#f8fafc', marginBottom: '4px' }}>CODING</div>
              <div style={{ fontSize: '0.8rem', color: '#94a3b8' }}>Can you build it?</div>
            </div>
            <div>
              <div style={{ fontSize: '0.9rem', fontWeight: 700, color: '#f8fafc', marginBottom: '4px' }}>PROBLEM SOLVING</div>
              <div style={{ fontSize: '0.8rem', color: '#94a3b8' }}>Can you reason through it?</div>
            </div>
            <div>
              <div style={{ fontSize: '0.9rem', fontWeight: 700, color: '#f8fafc', marginBottom: '4px' }}>INTERVIEW</div>
              <div style={{ fontSize: '0.8rem', color: '#94a3b8' }}>Can you communicate it?</div>
            </div>
          </div>
        </div>
      </section>

      {/* ==========================================
          21, 22, 23. FINAL CHECKPOINT & CTA
      ========================================== */}
      <section style={{
        background: 'linear-gradient(180deg, #09090b 0%, #111 100%)',
        border: '1px solid #27272a',
        padding: '60px 40px',
        borderRadius: '24px',
        textAlign: 'center'
      }}>
        <h2 style={{ fontSize: '2rem', fontWeight: 900, color: '#f8fafc', marginBottom: '16px' }}>
          Where This Journey Leads
        </h2>
        <p style={{ color: '#94a3b8', maxWidth: '600px', margin: '0 auto 40px auto', lineHeight: 1.6 }}>
          The goal is not to memorize a list of technologies. The goal is to develop the engineering ability to understand, build, debug and improve AI systems.
        </p>

        <div style={{
          display: 'flex',
          justifyContent: 'center',
          alignItems: 'center',
          gap: '12px',
          flexWrap: 'wrap',
          marginBottom: '60px'
        }}>
          {['Python', 'Software Engineering', 'Data & APIs', 'LLMs', 'Tools', 'Agents', 'Workflows'].map((t, i) => (
            <React.Fragment key={i}>
              <div style={{ fontSize: '0.8rem', fontWeight: 700, color: '#64748b' }}>{t}</div>
              <ArrowRight size={14} color="#333" />
            </React.Fragment>
          ))}
          <div style={{ fontSize: '1rem', fontWeight: 800, color: '#a855f7', background: 'rgba(168, 85, 247, 0.1)', padding: '6px 16px', borderRadius: '8px' }}>
            AGENTIC AI ENGINEERING
          </div>
        </div>

        <div style={{ background: '#000', border: '1px solid #222', borderRadius: '16px', padding: '32px', maxWidth: '500px', margin: '0 auto' }}>
          <div style={{ fontSize: '0.85rem', fontWeight: 800, color: '#f43f5e', letterSpacing: '1px', marginBottom: '16px' }}>
            YOU DON'T NEED TO KNOW EVERYTHING TODAY.
          </div>
          <p style={{ color: '#cbd5e1', marginBottom: '32px' }}>
            You only need to understand the layer directly in front of you. Build the next layer. Then build the next one. That is how the engineer is built.
          </p>

          <div style={{ background: '#111', border: '1px solid #333', borderRadius: '12px', padding: '24px' }}>
            <div style={{ fontSize: '0.75rem', fontWeight: 800, color: '#34d399', letterSpacing: '1px', marginBottom: '8px' }}>CURRENT TARGET</div>
            <h3 style={{ fontSize: '1.5rem', fontWeight: 800, color: '#f8fafc', margin: '0 0 16px 0' }}>DAY {currentDayNumber}</h3>

            <div style={{ display: 'flex', gap: '12px', justifyContent: 'center', color: '#94a3b8', fontSize: '0.85rem', fontWeight: 600, marginBottom: '24px' }}>
              <span>Learn.</span>
              <span>Practice.</span>
              <span>Debug.</span>
              <span>Verify.</span>
            </div>

            <InteractionBlock type="checkpoint" isCompleted={isReady}>
              <button 
                onClick={() => {
                  setIsReady(true);
                  if (activeTaskId) recordEvidence(activeTaskId, 'req_orientation_ready', true);
                }}
                disabled={isReady}
                style={{
                  background: isReady ? '#34d399' : '#f8fafc',
                  color: isReady ? '#fff' : '#0f172a',
                  border: 'none',
                  padding: '12px 24px',
                  borderRadius: '8px',
                  fontSize: '0.9rem',
                  fontWeight: 800,
                  cursor: isReady ? 'default' : 'pointer',
                  display: 'flex',
                  alignItems: 'center',
                  gap: '8px',
                  margin: '0 auto'
                }}>
                {isReady ? 'ORIENTATION COMPLETE' : `CONTINUE DAY ${currentDayNumber}`} {isReady ? <CheckCircle2 size={18} /> : <ArrowRight size={18} />}
              </button>
            </InteractionBlock>
          </div>
        </div>
      </section>

      </div>
    </div>
  );
};
