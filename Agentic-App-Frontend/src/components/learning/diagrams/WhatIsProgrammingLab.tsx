import React, { useState, useEffect, useRef } from 'react';
import { motion, AnimatePresence } from 'framer-motion';
import { 
  Target, Monitor, Code2, Terminal, CheckCircle2, ArrowRight, ArrowDown,
  Droplets, Flame, Sparkles, CupSoda, Coffee, User, Zap, AlertTriangle, 
  HelpCircle, Settings, XCircle, ArrowRightCircle, Play
} from 'lucide-react';
import { useLearningStore } from '../../../store/useLearningStore';
import { InteractionBlock } from '../blocks/InteractionBlock';

const COLORS = {
  bg: '#09090b',
  panel: '#18181b',
  cardBg: '#0f172a',
  border: '#27272a',
  text: '#f8fafc',
  subtext: '#94a3b8',
  blue: '#3b82f6',
  green: '#10b981',
  amber: '#f59e0b',
  purple: '#a855f7',
  pink: '#ec4899',
  red: '#ef4444'
};

// --- Reusable UI Components ---

const SectionContainer: React.FC<{ children: React.ReactNode, id?: string, style?: React.CSSProperties }> = ({ children, id, style }) => (
  <section id={id} style={{ marginBottom: '100px', display: 'flex', flexDirection: 'column', alignItems: 'center', ...style }}>
    {children}
  </section>
);

const SectionHeading: React.FC<{ children: React.ReactNode }> = ({ children }) => (
  <h2 style={{ fontSize: '2rem', fontWeight: 900, letterSpacing: '-0.5px', marginBottom: '16px', textAlign: 'center', color: COLORS.text }}>
    {children}
  </h2>
);

const SectionSubheading: React.FC<{ children: React.ReactNode }> = ({ children }) => (
  <p style={{ fontSize: '1.2rem', color: COLORS.subtext, textAlign: 'center', marginBottom: '40px', maxWidth: '700px' }}>
    {children}
  </p>
);

const NodeCard: React.FC<{ icon: any, title: string, desc: string, color: string, active?: boolean }> = ({ icon: Icon, title, desc, color, active = true }) => (
  <div style={{
    background: COLORS.panel,
    border: `1px solid ${active ? color : COLORS.border}`,
    borderRadius: '16px',
    padding: '24px',
    width: '220px',
    display: 'flex',
    flexDirection: 'column',
    alignItems: 'center',
    boxShadow: active ? `0 0 20px ${color}20` : 'none',
    opacity: active ? 1 : 0.5,
    transition: 'all 0.3s ease'
  }}>
    <div style={{ background: `${color}15`, padding: '12px', borderRadius: '50%', color: color, marginBottom: '16px' }}>
      <Icon size={28} />
    </div>
    <div style={{ fontSize: '0.8rem', fontWeight: 900, color: color, letterSpacing: '1px', marginBottom: '8px' }}>{title}</div>
    <div style={{ fontSize: '1rem', fontWeight: 700, color: COLORS.text, textAlign: 'center', whiteSpace: 'pre-line' }}>{desc}</div>
  </div>
);

// --- Main Component ---

export const WhatIsProgrammingLab: React.FC = () => {
  const { activeTaskId, recordEvidence } = useLearningStore();
  // Tea Making Sequence State
  const [teaStage, setTeaStage] = useState(0); // 0 = idle, 1-5 steps
  const [isPlaying, setIsPlaying] = useState(false);

  useEffect(() => {
    let timer: ReturnType<typeof setTimeout>;
    if (isPlaying) {
      if (teaStage < 5) {
        timer = setTimeout(() => {
          setTeaStage(prev => prev + 1);
        }, 1500);
      } else {
        setIsPlaying(false);
      }
    }
    return () => clearTimeout(timer);
  }, [isPlaying, teaStage]);

  const startTeaSequence = () => {
    setTeaStage(1);
    setIsPlaying(true);
    if (activeTaskId) recordEvidence(activeTaskId, 'req_wip_tea', true);
  };

  // State for interactions
  const [showWrongOrder, setShowWrongOrder] = useState(false);
  const [simState, setSimState] = useState<'idle' | 'reading' | 'executing' | 'done'>('idle');
  const [mcqAnswer, setMcqAnswer] = useState<string | null>(null);
  const [checkAnswers, setCheckAnswers] = useState<Record<number, boolean>>({});
  const [understood, setUnderstood] = useState<boolean | null>(null);

  // Auto-reset simulator
  useEffect(() => {
    if (simState === 'reading') {
      const t = setTimeout(() => setSimState('executing'), 1000);
      return () => clearTimeout(t);
    }
    if (simState === 'executing') {
      const t = setTimeout(() => setSimState('done'), 1500);
      return () => clearTimeout(t);
    }
  }, [simState]);

  return (
    <div style={{ maxWidth: '1000px', margin: '0 auto', fontFamily: '"Inter", sans-serif', color: COLORS.text, paddingBottom: '80px', paddingTop: '40px', zoom: 0.95 }}>

      {/* ==========================================
          SECTION 01 — HERO
      ========================================== */}
      <SectionContainer>
        <div style={{ color: COLORS.subtext, fontSize: '0.85rem', fontWeight: 900, letterSpacing: '2px', marginBottom: '16px', textTransform: 'uppercase' }}>
          SECTION 02
        </div>
        <div style={{ display: 'inline-block', background: 'rgba(59,130,246,0.1)', color: COLORS.blue, padding: '6px 16px', borderRadius: '20px', fontSize: '0.8rem', fontWeight: 800, letterSpacing: '1px', textTransform: 'uppercase', marginBottom: '24px', border: `1px solid rgba(59,130,246,0.3)` }}>
          What Is Programming?
        </div>
        <h1 style={{ fontSize: '3.5rem', fontWeight: 900, letterSpacing: '-1.5px', marginTop: 0, marginBottom: '24px', color: '#f8fafc', lineHeight: 1.1, textAlign: 'center' }}>
          What Is Programming?
        </h1>
        <p style={{ fontSize: '1.4rem', color: COLORS.subtext, maxWidth: '800px', margin: '0 auto', fontWeight: 500, lineHeight: 1.5, textAlign: 'center', marginBottom: '20px' }}>
          "Programming is the process of giving a computer precise instructions to accomplish a goal."
        </p>
        <p style={{ fontSize: '1.1rem', color: COLORS.subtext, maxWidth: '700px', margin: '0 auto', lineHeight: 1.6, textAlign: 'center' }}>
          A computer does not guess what you mean. It follows the instructions you give it.
        </p>
      </SectionContainer>


      {/* ==========================================
          SECTION 02 — CORE MENTAL MODEL
      ========================================== */}
      <SectionContainer>
        <div style={{ fontSize: '0.75rem', fontWeight: 900, color: COLORS.subtext, letterSpacing: '2px', marginBottom: '24px' }}>PROGRAMMING MENTAL MODEL</div>
        <div style={{ display: 'flex', alignItems: 'center', gap: '16px', flexWrap: 'wrap', justifyContent: 'center' }}>
          <NodeCard icon={Target} title="GOAL" desc="Make a cup of tea" color={COLORS.amber} />
          <ArrowRight size={24} color={COLORS.subtext} />
          <NodeCard icon={Code2} title="INSTRUCTIONS" desc="'Get water' \n 'Heat water' \n 'Add ingredients'" color={COLORS.blue} />
          <ArrowRight size={24} color={COLORS.subtext} />
          <NodeCard icon={Monitor} title="PROCESSING" desc="Computer follows the instructions in the given order." color={COLORS.purple} />
          <ArrowRight size={24} color={COLORS.subtext} />
          <NodeCard icon={CheckCircle2} title="OUTPUT" desc="Tea is ready" color={COLORS.green} />
        </div>
        <div style={{ marginTop: '40px', background: 'rgba(255,255,255,0.03)', padding: '20px', borderRadius: '12px', border: `1px solid ${COLORS.border}`, color: COLORS.subtext, fontSize: '1.1rem' }}>
          <span style={{ color: COLORS.text, fontWeight: 700 }}>The important point:</span> The computer does not understand the goal like a human. It executes instructions.
        </div>
      </SectionContainer>


      {/* ==========================================
          SECTION 03 — START WITH SOMETHING YOU ALREADY UNDERSTAND
      ========================================== */}
      <SectionContainer>
        <InteractionBlock type="interactive" isCompleted={teaStage === 5}>
        <SectionHeading>Start With Something You Already Understand</SectionHeading>
        <SectionSubheading>You already follow instructions every day. Making a cup of tea is just a sequence of steps.</SectionSubheading>
        
        <div style={{ background: COLORS.panel, borderRadius: '24px', border: `1px solid ${COLORS.border}`, padding: '40px', width: '100%', display: 'flex', gap: '40px' }}>
          <div style={{ flex: 1, display: 'flex', flexDirection: 'column', gap: '16px' }}>
            {[
              { step: 1, text: 'Get water', icon: Droplets },
              { step: 2, text: 'Heat water', icon: Flame },
              { step: 3, text: 'Add tea', icon: Sparkles },
              { step: 4, text: 'Add milk / sugar', icon: CupSoda },
              { step: 5, text: 'Serve', icon: Coffee }
            ].map((s) => (
              <div key={s.step} style={{ 
                display: 'flex', alignItems: 'center', gap: '16px', padding: '16px', borderRadius: '12px', 
                background: teaStage >= s.step ? 'rgba(59,130,246,0.1)' : COLORS.bg,
                border: teaStage === s.step ? `1px solid ${COLORS.blue}` : `1px solid ${COLORS.border}`,
                transition: 'all 0.3s ease',
                opacity: teaStage === 0 || teaStage >= s.step ? 1 : 0.4
              }}>
                <div style={{ fontSize: '1.2rem', fontWeight: 900, color: teaStage >= s.step ? COLORS.blue : COLORS.subtext }}>{String(s.step).padStart(2, '0')}</div>
                <div style={{ fontSize: '1.2rem', fontWeight: 700, color: teaStage >= s.step ? COLORS.text : COLORS.subtext }}>{s.text}</div>
                {teaStage >= s.step && <CheckCircle2 size={20} color={COLORS.blue} style={{ marginLeft: 'auto' }} />}
              </div>
            ))}
            
            <div style={{ display: 'flex', justifyContent: 'center', marginTop: '24px' }}>
              <button 
                onClick={() => {
                  if (isPlaying) return;
                  if (teaStage === 5) setTeaStage(0);
                  setTimeout(startTeaSequence, 100);
                }} 
                disabled={isPlaying}
                style={{ background: isPlaying ? COLORS.border : COLORS.blue, color: '#fff', border: 'none', padding: '16px 40px', borderRadius: '30px', fontSize: '1.2rem', fontWeight: 900, cursor: isPlaying ? 'not-allowed' : 'pointer', display: 'flex', alignItems: 'center', gap: '12px', boxShadow: isPlaying ? 'none' : '0 4px 20px rgba(59,130,246,0.4)', transition: 'all 0.2s', width: '100%', justifyContent: 'center' }}
              >
                <Play fill="#fff" size={20} />
                {isPlaying ? 'EXECUTING...' : teaStage === 5 ? 'REPLAY INSTRUCTIONS' : 'RUN INSTRUCTIONS'}
              </button>
            </div>
          </div>

          <div style={{ 
            flex: 1, 
            background: 'radial-gradient(circle at center, #1e293b 0%, #0f172a 100%)', 
            borderRadius: '16px', 
            border: `1px solid ${COLORS.border}`,
            position: 'relative',
            overflow: 'hidden',
            display: 'flex',
            flexDirection: 'column',
            boxShadow: 'inset 0 0 50px rgba(0,0,0,0.5)',
            minHeight: '400px'
          }}>
            {/* The Countertop */}
            <div style={{ position: 'absolute', bottom: 0, left: 0, right: 0, height: '120px', background: 'linear-gradient(to bottom, #27272a, #18181b)', borderTop: '2px solid #3f3f46' }}></div>

            <div style={{ position: 'relative', width: '100%', height: '100%', display: 'flex', alignItems: 'flex-end', justifyContent: 'center', paddingBottom: '80px', paddingTop: '40px' }}>
              
              {/* STOVE & SAUCEPAN */}
              <div style={{ position: 'relative', display: 'flex', flexDirection: 'column', alignItems: 'center', margin: '0 20px' }}>
                
                {/* JUG & POURING WATER */}
                <div style={{ 
                  position: 'absolute', left: '-40px', bottom: '110px', 
                  opacity: teaStage === 1 ? 1 : 0,
                  transform: teaStage === 1 ? 'translate(20px, 10px) rotate(40deg)' : 'translate(-30px, -30px) rotate(0deg)',
                  transition: 'all 1s ease', zIndex: 15,
                }}>
                  <div style={{ width: '56px', height: '76px', background: 'rgba(255,255,255,0.03)', border: '3px solid rgba(255,255,255,0.15)', borderTop: 'none', borderRadius: '4px 4px 24px 24px', position: 'relative', overflow: 'hidden', backdropFilter: 'blur(2px)', zIndex: 2 }}>
                     <div style={{ position: 'absolute', bottom: 0, left: 0, right: 0, height: teaStage === 1 ? '8px' : '65px', background: 'rgba(96, 165, 250, 0.7)', transition: 'height 1.2s ease 0.6s' }} />
                  </div>
                  <div style={{ position: 'absolute', left: '-18px', top: '16px', width: '20px', height: '44px', border: '3px solid rgba(255,255,255,0.15)', borderRadius: '16px 0 0 16px', borderRight: 'none', zIndex: 1 }} />
                  <div style={{ position: 'absolute', right: '-4px', top: '10px', width: '8px', height: '70px', background: 'linear-gradient(to bottom, rgba(96, 165, 250, 0.9), rgba(96, 165, 250, 0.2))', opacity: teaStage === 1 ? 1 : 0, transformOrigin: 'top center', transform: 'rotate(-40deg) scaleY(' + (teaStage === 1 ? 1 : 0) + ')', transition: 'transform 0.4s ease 0.8s, opacity 0.4s ease 0.8s', borderRadius: '4px' }} />
                </div>

                {/* TEA SPOON & LEAVES */}
                <div style={{ position: 'absolute', left: '10px', bottom: '110px', opacity: teaStage === 3 ? 1 : 0, transform: teaStage === 3 ? 'translate(-10px, 10px) rotate(-25deg)' : 'translate(30px, -20px) rotate(0deg)', transition: 'all 1s ease', zIndex: 15, display: 'flex', alignItems: 'center' }}>
                  <div style={{ width: '45px', height: '6px', background: 'linear-gradient(to right, #94a3b8, #cbd5e1)', borderRadius: '3px' }} />
                  <div style={{ width: '26px', height: '14px', background: '#f8fafc', borderRadius: '50%', marginLeft: '-4px', position: 'relative', boxShadow: 'inset -2px -2px 5px rgba(0,0,0,0.1)' }}>
                     <div style={{ position: 'absolute', top: '-2px', left: '4px', right: '4px', height: '10px', background: '#451a03', borderRadius: '50%', opacity: teaStage === 3 ? 0 : 1, transition: 'opacity 0.3s ease 0.9s' }} />
                  </div>
                  <div style={{ position: 'absolute', right: '10px', top: '10px', opacity: teaStage === 3 ? 1 : 0, transform: 'rotate(25deg)' }}>
                    <div style={{ position: 'absolute', top: 0, left: '0px', width: '4px', height: '4px', background: '#451a03', borderRadius: '50%', transform: teaStage===3 ? 'translateY(60px)' : 'translateY(0)', transition: 'transform 0.5s ease 0.8s, opacity 0.2s ease 1.2s', opacity: teaStage===3 ? 0 : 1 }} />
                    <div style={{ position: 'absolute', top: 0, left: '6px', width: '5px', height: '3px', background: '#78350f', borderRadius: '2px', transform: teaStage===3 ? 'translateY(65px) rotate(45deg)' : 'translateY(0) rotate(0)', transition: 'transform 0.6s ease 0.9s, opacity 0.2s ease 1.4s', opacity: teaStage===3 ? 0 : 1 }} />
                    <div style={{ position: 'absolute', top: 0, left: '3px', width: '3px', height: '4px', background: '#451a03', borderRadius: '50%', transform: teaStage===3 ? 'translateY(55px)' : 'translateY(0)', transition: 'transform 0.4s ease 1s, opacity 0.2s ease 1.3s', opacity: teaStage===3 ? 0 : 1 }} />
                  </div>
                </div>

                {/* MILK PITCHER & POURING */}
                <div style={{ position: 'absolute', left: '80px', bottom: '110px', opacity: teaStage === 4 ? 1 : 0, transform: teaStage === 4 ? 'translate(-20px, 10px) rotate(-40deg)' : 'translate(30px, -30px) rotate(0deg)', transition: 'all 1s ease', zIndex: 15 }}>
                  <div style={{ width: '44px', height: '60px', background: '#f8fafc', border: '2px solid #cbd5e1', borderTop: 'none', borderRadius: '2px 2px 12px 12px', position: 'relative', overflow: 'hidden', zIndex: 2, boxShadow: 'inset -5px 0 10px rgba(0,0,0,0.05)' }}>
                     <div style={{ position: 'absolute', bottom: 0, left: 0, right: 0, height: teaStage === 4 ? '5px' : '50px', background: '#ffffff', transition: 'height 1.2s ease 0.6s' }} />
                  </div>
                  <div style={{ position: 'absolute', right: '-14px', top: '14px', width: '16px', height: '30px', border: '3px solid #cbd5e1', borderRadius: '0 12px 12px 0', borderLeft: 'none', zIndex: 1 }} />
                  <div style={{ position: 'absolute', left: '-2px', top: '10px', width: '6px', height: '70px', background: 'linear-gradient(to bottom, rgba(255, 255, 255, 0.9), rgba(255, 255, 255, 0.2))', opacity: teaStage === 4 ? 1 : 0, transformOrigin: 'top center', transform: 'rotate(40deg) scaleY(' + (teaStage === 4 ? 1 : 0) + ')', transition: 'transform 0.4s ease 0.8s, opacity 0.4s ease 0.8s', borderRadius: '4px' }} />
                </div>
                
                {/* Heat Waves */}
                <div style={{ position: 'absolute', top: '-60px', opacity: teaStage === 2 ? 1 : 0, transition: 'opacity 0.5s', color: '#f97316', display: 'flex', gap: '8px' }}>
                  <Flame size={24} style={{ animation: teaStage === 2 ? 'pulse 1s infinite' : 'none' }} />
                  <Flame size={32} style={{ animation: teaStage === 2 ? 'pulse 1.2s infinite 0.2s' : 'none', marginTop: '-10px' }} />
                  <Flame size={24} style={{ animation: teaStage === 2 ? 'pulse 1.1s infinite 0.4s' : 'none' }} />
                </div>
                
                {/* Saucepan */}
                <div style={{ width: '120px', height: '80px', background: 'linear-gradient(135deg, #52525b, #27272a)', borderRadius: '12px 12px 24px 24px', border: '2px solid #71717a', borderTop: 'none', position: 'relative', overflow: 'hidden', zIndex: 2, boxShadow: '0 10px 20px rgba(0,0,0,0.4)' }}>
                  <div style={{ position: 'absolute', bottom: 0, left: 0, right: 0, height: teaStage >= 1 ? '60px' : '0px', background: teaStage >= 4 ? 'rgba(205, 140, 90, 0.95)' : (teaStage >= 3 ? 'rgba(120, 53, 15, 0.9)' : (teaStage >= 1 ? 'rgba(96, 165, 250, 0.4)' : 'transparent')), transition: teaStage === 4 ? 'height 0.8s ease, background 1.5s ease 1s' : teaStage === 3 ? 'height 0.8s ease, background 1.5s ease 1.2s' : 'height 0.8s ease, background 1s ease', borderTop: teaStage >= 1 ? '2px solid rgba(255,255,255,0.3)' : 'none' }} />
                </div>
                
                {/* Stove Burner */}
                <div style={{ width: '140px', height: '16px', background: (teaStage >= 2 && teaStage <= 4) ? 'linear-gradient(90deg, #ea580c, #f97316, #ea580c)' : '#18181b', borderRadius: '8px', marginTop: '4px', border: '1px solid #3f3f46', transition: 'background 0.5s ease', boxShadow: (teaStage >= 2 && teaStage <= 4) ? '0 5px 15px rgba(249, 115, 22, 0.4)' : 'none' }} />
              </div>

              {/* FINISHED CUP */}
              <div style={{ position: 'absolute', right: '40px', bottom: '80px', opacity: teaStage >= 5 ? 1 : 0, transform: teaStage >= 5 ? 'translateY(0)' : 'translateY(20px)', transition: 'all 0.8s ease', display: 'flex', flexDirection: 'column', alignItems: 'center' }}>
                <div style={{ width: '6px', height: '60px', background: 'rgba(205, 140, 90, 0.95)', position: 'absolute', top: '-50px', left: '-40px', opacity: teaStage === 5 ? 1 : 0, transform: 'rotate(20deg)', transition: 'opacity 0.3s' }} />
                
                <div style={{ width: '60px', height: '60px', background: 'linear-gradient(135deg, #e2e8f0, #cbd5e1)', borderRadius: '4px 4px 16px 16px', position: 'relative', boxShadow: '0 10px 20px rgba(0,0,0,0.5)', border: '2px solid #94a3b8', borderTop: 'none', overflow: 'hidden' }}>
                  <div style={{ position: 'absolute', right: '-12px', top: '10px', width: '16px', height: '24px', border: '3px solid #cbd5e1', borderRadius: '0 8px 8px 0', borderLeft: 'none' }} />
                  <div style={{ position: 'absolute', bottom: 0, left: 0, right: 0, height: teaStage >= 5 ? '45px' : '0px', background: 'rgba(205, 140, 90, 0.95)', transition: 'height 1s ease 0.5s' }} />
                </div>
              </div>

          </div>
        </div>
        </div>
        </InteractionBlock>
      </SectionContainer>


      {/* ==========================================
          SECTION 04 — ORDER MATTERS
      ========================================== */}
      <SectionContainer>
        <SectionHeading>Instructions Have an Order</SectionHeading>
        
        <div style={{ display: 'flex', gap: '24px', width: '100%', justifyContent: 'center', alignItems: 'stretch' }}>
          
          <div style={{ flex: 1, maxWidth: '400px', background: COLORS.panel, borderRadius: '24px', border: `1px solid ${COLORS.border}`, padding: '40px' }}>
            <div style={{ display: 'flex', alignItems: 'center', gap: '12px', marginBottom: '24px', color: COLORS.green }}>
              <CheckCircle2 size={24} /> <span style={{ fontWeight: 900 }}>CORRECT SEQUENCE</span>
            </div>
            <div style={{ display: 'flex', flexDirection: 'column', gap: '12px', color: COLORS.text, fontSize: '1.1rem', fontWeight: 600 }}>
              <div>1. Get water</div>
              <div>2. Heat water</div>
              <div>3. Add ingredients</div>
              <div>4. Mix</div>
              <div>5. Serve</div>
            </div>
          </div>

          <div style={{ flex: 1, maxWidth: '400px', background: COLORS.panel, borderRadius: '24px', border: `1px solid ${showWrongOrder ? COLORS.red : COLORS.border}`, padding: '40px', position: 'relative' }}>
            {showWrongOrder ? (
              <>
                <div style={{ display: 'flex', alignItems: 'center', gap: '12px', marginBottom: '24px', color: COLORS.red }}>
                  <XCircle size={24} /> <span style={{ fontWeight: 900 }}>WRONG SEQUENCE</span>
                </div>
                <div style={{ display: 'flex', flexDirection: 'column', gap: '12px', color: COLORS.subtext, fontSize: '1.1rem', fontWeight: 600 }}>
                  <div>1. Serve</div>
                  <div>2. Add ingredients</div>
                  <div>3. Get water</div>
                  <div>4. Heat water</div>
                </div>
                <div style={{ marginTop: '24px', padding: '16px', background: 'rgba(239, 68, 68, 0.1)', borderRadius: '8px', color: COLORS.text, fontSize: '0.9rem', lineHeight: 1.5 }}>
                  "The instructions themselves may be valid, but the order is wrong."
                </div>
              </>
            ) : (
              <div style={{ height: '100%', display: 'flex', alignItems: 'center', justifyContent: 'center' }}>
                <button 
                  onClick={() => setShowWrongOrder(true)}
                  style={{ background: 'transparent', border: `1px dashed ${COLORS.border}`, color: COLORS.text, padding: '16px 32px', borderRadius: '12px', cursor: 'pointer', fontWeight: 700 }}
                >
                  What if the order is wrong?
                </button>
              </div>
            )}
          </div>

        </div>

        <div style={{ marginTop: '40px', fontSize: '1.3rem', color: COLORS.text, fontWeight: 700, background: 'linear-gradient(90deg, rgba(59,130,246,0.1), transparent)', padding: '24px 40px', borderRadius: '12px', borderLeft: `4px solid ${COLORS.blue}` }}>
          Programs also execute instructions in an order.
        </div>
      </SectionContainer>


      {/* ==========================================
          SECTION 05 — HUMANS VS COMPUTERS
      ========================================== */}
      <SectionContainer>
        <SectionHeading>
          Humans Can Fill In The Gaps.<br/>
          <span style={{ color: COLORS.blue }}>Computers Cannot.</span>
        </SectionHeading>
        
        <div style={{ display: 'flex', gap: '24px', marginTop: '20px', width: '100%' }}>
          
          <div style={{ flex: 1, background: COLORS.panel, borderRadius: '24px', border: `1px solid ${COLORS.border}`, padding: '40px' }}>
            <div style={{ display: 'flex', alignItems: 'center', gap: '12px', marginBottom: '32px' }}>
              <div style={{ background: 'rgba(168,85,247,0.1)', padding: '8px', borderRadius: '50%', color: COLORS.purple }}><User size={24} /></div>
              <div style={{ fontSize: '1.2rem', fontWeight: 900, color: COLORS.text, letterSpacing: '1px' }}>HUMAN</div>
            </div>
            <div style={{ background: COLORS.bg, border: `1px solid ${COLORS.border}`, padding: '24px', borderRadius: '16px', fontSize: '1.5rem', fontWeight: 900, marginBottom: '32px', textAlign: 'center' }}>
              "Make me some tea."
            </div>
            <div style={{ color: COLORS.subtext, fontSize: '1rem', lineHeight: 1.6 }}>
              <div style={{ fontWeight: 700, color: COLORS.text, marginBottom: '8px' }}>Human can infer:</div>
              <ul style={{ margin: 0, paddingLeft: '20px', display: 'flex', flexDirection: 'column', gap: '8px' }}>
                <li>get water</li>
                <li>heat it</li>
                <li>add ingredients</li>
                <li>prepare the tea</li>
              </ul>
            </div>
          </div>

          <div style={{ flex: 1, background: 'rgba(59,130,246,0.02)', borderRadius: '24px', border: `1px solid rgba(59,130,246,0.2)`, padding: '40px' }}>
            <div style={{ display: 'flex', alignItems: 'center', gap: '12px', marginBottom: '32px' }}>
              <div style={{ background: 'rgba(59,130,246,0.1)', padding: '8px', borderRadius: '50%', color: COLORS.blue }}><Monitor size={24} /></div>
              <div style={{ fontSize: '1.2rem', fontWeight: 900, color: COLORS.blue, letterSpacing: '1px' }}>COMPUTER</div>
            </div>
            <div style={{ background: COLORS.bg, border: `1px solid rgba(59,130,246,0.2)`, padding: '24px', borderRadius: '16px', fontSize: '1.5rem', fontWeight: 900, marginBottom: '32px', textAlign: 'center' }}>
              "Make me some tea."
            </div>
            <div style={{ color: COLORS.subtext, fontSize: '1rem', lineHeight: 1.6 }}>
              <div style={{ fontStyle: 'italic', color: COLORS.red, marginBottom: '16px' }}>Computer: "What exactly should I do?"</div>
              <div style={{ fontWeight: 700, color: COLORS.text, marginBottom: '8px' }}>Computer needs:</div>
              <ul style={{ margin: 0, paddingLeft: '20px', display: 'flex', flexDirection: 'column', gap: '8px' }}>
                <li>1. precise instruction</li>
                <li>2. clear order</li>
                <li>3. expected action</li>
                <li>4. enough information</li>
              </ul>
            </div>
          </div>

        </div>

        <div style={{ marginTop: '40px', fontSize: '1.5rem', fontWeight: 900, color: COLORS.text, textAlign: 'center', padding: '32px', background: COLORS.panel, borderRadius: '16px', border: `1px solid ${COLORS.border}`, width: '100%' }}>
          Computers are fast, but they are <span style={{ color: COLORS.red }}>not mind readers</span>.
        </div>
      </SectionContainer>


      {/* ==========================================
          SECTION 06 — WHAT PROGRAMMING REALLY MEANS
      ========================================== */}
      <SectionContainer>
        <SectionHeading>Programming = Writing Instructions</SectionHeading>
        
        <div style={{ display: 'flex', flexDirection: 'column', alignItems: 'center', gap: '20px', width: '100%' }}>
          <div style={{ background: COLORS.panel, border: `1px solid ${COLORS.amber}`, borderRadius: '16px', padding: '24px', width: '100%', maxWidth: '400px', textAlign: 'center' }}>
            <div style={{ fontSize: '0.8rem', fontWeight: 900, color: COLORS.amber, letterSpacing: '1px', marginBottom: '8px' }}>REAL-WORLD GOAL</div>
            <div style={{ fontSize: '1.2rem', fontWeight: 700, color: COLORS.text }}>"Calculate the total price"</div>
          </div>
          
          <ArrowDown size={32} color={COLORS.subtext} />

          <div style={{ background: COLORS.panel, border: `1px solid ${COLORS.blue}`, borderRadius: '16px', padding: '24px', width: '100%', maxWidth: '400px' }}>
            <div style={{ fontSize: '0.8rem', fontWeight: 900, color: COLORS.blue, letterSpacing: '1px', marginBottom: '16px', textAlign: 'center' }}>BREAK THE GOAL INTO STEPS</div>
            <div style={{ display: 'flex', flexDirection: 'column', gap: '8px', color: COLORS.text, fontWeight: 600, paddingLeft: '20px' }}>
              <div>1. Get the price</div>
              <div>2. Get the quantity</div>
              <div>3. Multiply them</div>
              <div>4. Show the result</div>
            </div>
          </div>

          <ArrowDown size={32} color={COLORS.subtext} />

          <div style={{ background: 'rgba(16,185,129,0.1)', border: `1px solid ${COLORS.green}`, borderRadius: '16px', padding: '24px', width: '100%', maxWidth: '400px', textAlign: 'center' }}>
            <div style={{ fontSize: '0.8rem', fontWeight: 900, color: COLORS.green, letterSpacing: '1px', marginBottom: '8px' }}>PROGRAM</div>
            <div style={{ fontSize: '1.1rem', fontWeight: 600, color: COLORS.text }}>A sequence of instructions a computer can execute.</div>
          </div>
        </div>
      </SectionContainer>


      {/* ==========================================
          SECTION 07 — BREAK A BIG GOAL INTO SMALL STEPS
      ========================================== */}
      <SectionContainer>
        <SectionHeading>Computers Work Better With Small, Precise Steps</SectionHeading>
        
        <div style={{ display: 'flex', gap: '40px', alignItems: 'center', background: COLORS.panel, padding: '40px', borderRadius: '24px', border: `1px solid ${COLORS.border}`, width: '100%' }}>
          
          <div style={{ flex: 1, textAlign: 'center' }}>
            <div style={{ fontSize: '0.9rem', fontWeight: 900, color: COLORS.subtext, letterSpacing: '1px', marginBottom: '16px' }}>BIG IDEA</div>
            <div style={{ fontSize: '2rem', fontWeight: 900, color: COLORS.text, background: COLORS.bg, padding: '32px 24px', borderRadius: '16px', border: `1px solid ${COLORS.border}` }}>
              Make a sandwich
            </div>
          </div>

          <ArrowRight size={40} color={COLORS.subtext} style={{ flexShrink: 0 }} />

          <div style={{ flex: 1 }}>
            <div style={{ fontSize: '0.9rem', fontWeight: 900, color: COLORS.subtext, letterSpacing: '1px', marginBottom: '16px', textAlign: 'center' }}>BREAK IT DOWN</div>
            <div style={{ display: 'flex', flexDirection: 'column', gap: '8px' }}>
              {['Get bread', 'Add filling', 'Add vegetables', 'Close sandwich', 'Serve'].map((step, i) => (
                <div key={i} style={{ background: COLORS.bg, border: `1px solid ${COLORS.border}`, padding: '12px 20px', borderRadius: '8px', display: 'flex', gap: '16px', alignItems: 'center' }}>
                  <span style={{ color: COLORS.blue, fontWeight: 900 }}>0{i+1}</span>
                  <span style={{ color: COLORS.text, fontWeight: 600 }}>{step}</span>
                </div>
              ))}
            </div>
          </div>

        </div>
        <p style={{ marginTop: '32px', fontSize: '1.1rem', color: COLORS.subtext, fontStyle: 'italic', textAlign: 'center' }}>
          "Programming often starts by breaking a large goal into smaller, specific actions."
        </p>
      </SectionContainer>


      {/* ==========================================
          SECTION 08 — FROM IDEA TO PROGRAM
      ========================================== */}
      <SectionContainer>
        <SectionHeading>Now Turn the Idea Into Python</SectionHeading>
        
        <div style={{ display: 'flex', flexDirection: 'column', alignItems: 'center', gap: '20px', width: '100%' }}>
          <div style={{ padding: '20px 40px', background: COLORS.panel, border: `1px solid ${COLORS.border}`, borderRadius: '16px', fontSize: '1.2rem', fontWeight: 700, color: COLORS.text, textAlign: 'center' }}>
            <div style={{ fontSize: '0.8rem', color: COLORS.subtext, marginBottom: '8px', letterSpacing: '1px' }}>HUMAN IDEA</div>
            "Say hello to Sachin"
          </div>

          <ArrowDown size={24} color={COLORS.subtext} />

          {/* PYTHON TERMINAL */}
          <div style={{ width: '100%', maxWidth: '600px', background: '#000', borderRadius: '12px', border: `1px solid ${COLORS.border}`, overflow: 'hidden' }}>
            <div style={{ display: 'flex', justifyContent: 'space-between', padding: '12px 16px', background: COLORS.panel, borderBottom: `1px solid ${COLORS.border}` }}>
              <div style={{ fontSize: '0.75rem', fontWeight: 800, color: COLORS.subtext }}>PYTHON TERMINAL</div>
              <div style={{ display: 'flex', gap: '12px', fontSize: '0.75rem', color: COLORS.subtext, fontWeight: 700 }}>
                <span style={{ cursor: 'pointer' }}>[ Run in Studio ]</span>
                <span style={{ cursor: 'pointer' }}>[ Copy Code ]</span>
              </div>
            </div>
            <div style={{ padding: '24px', fontFamily: '"JetBrains Mono", monospace', fontSize: '1.2rem' }}>
              <span style={{ color: '#dcdcaa' }}>print</span><span style={{ color: '#d4d4d4' }}>(</span><span style={{ color: '#ce9178' }}>"Hello, Sachin"</span><span style={{ color: '#d4d4d4' }}>)</span>
            </div>
          </div>

          <ArrowDown size={24} color={COLORS.subtext} />
          <div style={{ fontSize: '0.8rem', fontWeight: 900, color: COLORS.subtext, letterSpacing: '1px' }}>COMPUTER EXECUTES</div>
          <ArrowDown size={24} color={COLORS.subtext} />

          <div style={{ width: '100%', maxWidth: '600px', padding: '24px', background: COLORS.bg, borderRadius: '12px', border: `1px solid ${COLORS.border}`, fontFamily: '"JetBrains Mono", monospace', fontSize: '1.1rem', color: COLORS.text }}>
            Hello, Sachin
          </div>
        </div>

        <div style={{ marginTop: '32px', padding: '20px', background: 'rgba(168, 85, 247, 0.1)', borderRadius: '12px', border: `1px solid rgba(168, 85, 247, 0.2)`, color: COLORS.text, fontSize: '1.1rem', maxWidth: '600px', textAlign: 'center' }}>
          "The <code style={{ color: COLORS.purple, fontWeight: 700 }}>print()</code> instruction tells Python to display something."
        </div>
      </SectionContainer>


      {/* ==========================================
          SECTION 09 — WATCH THE PROGRAM EXECUTE
      ========================================== */}
      <SectionContainer>
        <InteractionBlock type="interactive" isCompleted={simState === 'done'}>
        <SectionHeading>Watch the Program Execute</SectionHeading>
        
        <div style={{ width: '100%', background: COLORS.panel, borderRadius: '24px', border: `1px solid ${COLORS.border}`, padding: '40px', display: 'flex', flexDirection: 'column', alignItems: 'center' }}>
          
          <div style={{ 
            padding: '20px', background: '#000', borderRadius: '12px', border: `1px solid ${simState !== 'idle' ? COLORS.blue : COLORS.border}`, 
            fontFamily: '"JetBrains Mono", monospace', fontSize: '1.2rem', transition: 'all 0.3s',
            boxShadow: simState === 'reading' ? `0 0 20px rgba(59,130,246,0.2)` : 'none'
          }}>
            <span style={{ color: '#dcdcaa' }}>print</span><span style={{ color: '#d4d4d4' }}>(</span><span style={{ color: '#ce9178' }}>"Hello, Sachin"</span><span style={{ color: '#d4d4d4' }}>)</span>
          </div>

          <div style={{ height: '40px', display: 'flex', alignItems: 'center', justifyContent: 'center' }}>
            <ArrowDown size={24} color={simState === 'reading' ? COLORS.blue : COLORS.subtext} style={{ transition: 'all 0.3s' }} />
          </div>

          <div style={{ 
            padding: '16px 32px', borderRadius: '12px', fontWeight: 700, transition: 'all 0.3s',
            background: simState === 'reading' ? 'rgba(59,130,246,0.1)' : COLORS.bg,
            border: `1px solid ${simState === 'reading' ? COLORS.blue : COLORS.border}`,
            color: simState === 'reading' ? COLORS.blue : COLORS.subtext
          }}>
            PYTHON READS THE INSTRUCTION
          </div>

          <div style={{ height: '40px', display: 'flex', alignItems: 'center', justifyContent: 'center' }}>
            <ArrowDown size={24} color={simState === 'executing' ? COLORS.purple : COLORS.subtext} style={{ transition: 'all 0.3s' }} />
          </div>

          <div style={{ 
            padding: '16px 32px', borderRadius: '12px', fontWeight: 700, transition: 'all 0.3s',
            background: simState === 'executing' ? 'rgba(168,85,247,0.1)' : COLORS.bg,
            border: `1px solid ${simState === 'executing' ? COLORS.purple : COLORS.border}`,
            color: simState === 'executing' ? COLORS.purple : COLORS.subtext
          }}>
            PYTHON EXECUTES IT
          </div>

          <div style={{ height: '40px', display: 'flex', alignItems: 'center', justifyContent: 'center' }}>
            <ArrowDown size={24} color={simState === 'done' ? COLORS.green : COLORS.subtext} style={{ transition: 'all 0.3s' }} />
          </div>

          <div style={{ 
            width: '100%', maxWidth: '300px', padding: '20px', borderRadius: '12px', transition: 'all 0.3s',
            background: simState === 'done' ? 'rgba(16,185,129,0.05)' : '#000',
            border: `1px solid ${simState === 'done' ? COLORS.green : COLORS.border}`,
          }}>
            <div style={{ fontSize: '0.75rem', fontWeight: 800, color: COLORS.subtext, marginBottom: '8px' }}>TERMINAL</div>
            <div style={{ fontFamily: '"JetBrains Mono", monospace', fontSize: '1.1rem', color: simState === 'done' ? COLORS.text : 'transparent', transition: 'color 0.3s' }}>
              Hello, Sachin
            </div>
          </div>

          <button 
            onClick={() => {
              setSimState('reading');
              if (activeTaskId) recordEvidence(activeTaskId, 'req_wip_sim', true);
            }}
            disabled={simState !== 'idle' && simState !== 'done'}
            style={{ 
              marginTop: '40px', background: COLORS.text, color: '#000', border: 'none', padding: '12px 24px', 
              borderRadius: '30px', fontSize: '1rem', fontWeight: 800, cursor: 'pointer',
              display: 'flex', alignItems: 'center', gap: '8px'
            }}
          >
            <Play fill="#000" size={16} /> Run Program
          </button>
        </div>
        </InteractionBlock>
      </SectionContainer>


      {/* ==========================================
          SECTION 10 — THREE QUESTIONS
      ========================================== */}
      <SectionContainer>
        <SectionHeading>Whenever You See a Program, Ask Three Questions</SectionHeading>
        
        <div style={{ display: 'flex', gap: '20px', width: '100%', flexWrap: 'wrap', justifyContent: 'center' }}>
          {[
            { id: 1, q: "WHAT INFORMATION GOES IN?", ex: "Name", label: "INPUT", color: COLORS.blue },
            { id: 2, q: "WHAT INSTRUCTIONS HAPPEN?", ex: "Print a greeting", label: "PROCESS", color: COLORS.purple },
            { id: 3, q: "WHAT COMES OUT?", ex: "Hello, Sachin", label: "OUTPUT", color: COLORS.green }
          ].map((item, i) => (
            <div key={item.id} style={{ flex: 1, minWidth: '250px', background: COLORS.panel, border: `1px solid ${COLORS.border}`, borderRadius: '20px', padding: '32px', display: 'flex', flexDirection: 'column' }}>
              <div style={{ fontSize: '3rem', fontWeight: 900, color: 'rgba(255,255,255,0.05)', lineHeight: 0.8, marginBottom: '16px' }}>0{item.id}</div>
              <div style={{ fontSize: '1rem', fontWeight: 900, color: item.color, marginBottom: '16px', lineHeight: 1.4 }}>{item.q}</div>
              <div style={{ color: COLORS.subtext, fontSize: '1rem', marginBottom: '32px' }}>Example:<br/><span style={{ color: COLORS.text, fontWeight: 600 }}>{item.ex}</span></div>
              <div style={{ marginTop: 'auto', background: `${item.color}15`, padding: '8px', textAlign: 'center', borderRadius: '8px', color: item.color, fontWeight: 900, letterSpacing: '1px', fontSize: '0.8rem' }}>
                {item.label}
              </div>
            </div>
          ))}
        </div>
      </SectionContainer>


      {/* ==========================================
          SECTION 11 — PROGRAMS ARE JUST INSTRUCTIONS
      ========================================== */}
      <SectionContainer>
        <SectionHeading>A Program Is a Sequence of Instructions</SectionHeading>
        
        <div style={{ display: 'flex', flexDirection: 'column', alignItems: 'center', background: COLORS.panel, padding: '40px', borderRadius: '24px', border: `1px solid ${COLORS.border}`, width: '100%', maxWidth: '500px' }}>
          {[
            "print a greeting",
            "ask for information",
            "process information",
            "show a result"
          ].map((step, i) => (
            <React.Fragment key={i}>
              <div style={{ display: 'flex', alignItems: 'center', gap: '16px', width: '100%', padding: '16px 24px', background: COLORS.bg, border: `1px solid ${COLORS.border}`, borderRadius: '12px' }}>
                <span style={{ fontSize: '0.9rem', fontWeight: 900, color: COLORS.subtext }}>0{i+1}</span>
                <span style={{ fontSize: '1.1rem', fontWeight: 600, color: COLORS.text }}>{step}</span>
              </div>
              {i < 3 && <ArrowDown size={24} color={COLORS.subtext} style={{ margin: '12px 0' }} />}
            </React.Fragment>
          ))}
        </div>

        <p style={{ marginTop: '32px', fontSize: '1.2rem', color: COLORS.text, textAlign: 'center', maxWidth: '600px', lineHeight: 1.6 }}>
          "A program is not magic. It is a sequence of instructions that the computer executes."
        </p>
      </SectionContainer>


      {/* ==========================================
          SECTION 12 — WHAT HAPPENS IF THE INSTRUCTION IS UNCLEAR?
      ========================================== */}
      <SectionContainer>
        <SectionHeading>Computers Follow What You Write</SectionHeading>
        
        <div style={{ display: 'flex', gap: '40px', width: '100%', justifyContent: 'center' }}>
          
          <div style={{ width: '300px' }}>
            <div style={{ padding: '16px', background: '#000', borderRadius: '12px 12px 0 0', border: `1px solid ${COLORS.border}`, fontFamily: '"JetBrains Mono", monospace' }}>
              <span style={{ color: '#dcdcaa' }}>print</span><span style={{ color: '#d4d4d4' }}>(</span><span style={{ color: '#ce9178' }}>"Hello"</span><span style={{ color: '#d4d4d4' }}>)</span>
            </div>
            <div style={{ padding: '16px', background: COLORS.panel, borderRadius: '0 0 12px 12px', border: `1px solid ${COLORS.border}`, borderTop: 'none', color: COLORS.text, fontFamily: '"JetBrains Mono", monospace' }}>
              Hello
            </div>
          </div>

          <div style={{ width: '300px' }}>
            <div style={{ padding: '16px', background: '#000', borderRadius: '12px 12px 0 0', border: `1px solid ${COLORS.red}`, fontFamily: '"JetBrains Mono", monospace' }}>
              <span style={{ color: COLORS.text }}>prnt</span><span style={{ color: '#d4d4d4' }}>(</span><span style={{ color: '#ce9178' }}>"Hello"</span><span style={{ color: '#d4d4d4' }}>)</span>
            </div>
            <div style={{ padding: '16px', background: 'rgba(239, 68, 68, 0.05)', borderRadius: '0 0 12px 12px', border: `1px solid ${COLORS.red}`, borderTop: 'none', color: COLORS.red, fontFamily: '"JetBrains Mono", monospace' }}>
              NameError: name 'prnt' is not defined
            </div>
          </div>

        </div>

        <p style={{ marginTop: '40px', fontSize: '1.1rem', color: COLORS.subtext, textAlign: 'center', maxWidth: '600px', lineHeight: 1.6 }}>
          "The computer did not understand the instruction because the instruction was not written correctly."
          <br/><br/>
          <span style={{ color: COLORS.text, fontWeight: 700 }}>The computer follows the program literally.</span>
        </p>
      </SectionContainer>


      {/* ==========================================
          SECTION 13 — MINI PROGRAMMING EXPERIMENT
      ========================================== */}
      <SectionContainer>
        <InteractionBlock type="interactive" isCompleted={mcqAnswer === 'B'}>
        <SectionHeading>Your First Tiny Program</SectionHeading>
        
        <div style={{ width: '100%', maxWidth: '500px', background: COLORS.panel, borderRadius: '16px', border: `1px solid ${COLORS.border}`, padding: '32px' }}>
          <div style={{ padding: '16px', background: '#000', borderRadius: '8px', border: `1px solid ${COLORS.border}`, fontFamily: '"JetBrains Mono", monospace', marginBottom: '24px' }}>
            <span style={{ color: '#dcdcaa' }}>print</span><span style={{ color: '#d4d4d4' }}>(</span><span style={{ color: '#ce9178' }}>"I am learning Python"</span><span style={{ color: '#d4d4d4' }}>)</span>
          </div>

          <div style={{ padding: '16px', background: 'rgba(16,185,129,0.05)', borderRadius: '8px', border: `1px solid rgba(16,185,129,0.2)`, fontFamily: '"JetBrains Mono", monospace', color: COLORS.text, marginBottom: '32px' }}>
            I am learning Python
          </div>

          <div style={{ fontSize: '1.1rem', fontWeight: 700, marginBottom: '16px' }}>What did the program do?</div>
          
          <div style={{ display: 'flex', flexDirection: 'column', gap: '12px' }}>
            {[
              { id: 'A', text: "It guessed what I wanted" },
              { id: 'B', text: "It followed the instruction" },
              { id: 'C', text: "It changed the code itself" },
              { id: 'D', text: "It decided what to print" }
            ].map(opt => (
              <button 
                key={opt.id}
                onClick={() => {
                  setMcqAnswer(opt.id);
                  if (opt.id === 'B' && activeTaskId) recordEvidence(activeTaskId, 'req_wip_mcq', true);
                }}
                style={{ 
                  textAlign: 'left', padding: '16px', borderRadius: '8px', border: `1px solid ${mcqAnswer === opt.id ? (opt.id === 'B' ? COLORS.green : COLORS.red) : COLORS.border}`, 
                  background: mcqAnswer === opt.id ? (opt.id === 'B' ? 'rgba(16,185,129,0.1)' : 'rgba(239,68,68,0.1)') : COLORS.bg,
                  color: COLORS.text, cursor: 'pointer', transition: 'all 0.2s', fontWeight: 500
                }}
              >
                <span style={{ fontWeight: 800, marginRight: '12px', color: COLORS.subtext }}>{opt.id}.</span> {opt.text}
              </button>
            ))}
          </div>

          {mcqAnswer === 'B' && (
            <div style={{ marginTop: '24px', display: 'flex', alignItems: 'center', gap: '12px', color: COLORS.green, fontWeight: 700 }}>
              <CheckCircle2 /> "Correct. The program followed the instruction you wrote."
            </div>
          )}
        </div>
        </InteractionBlock>
      </SectionContainer>


      {/* ==========================================
          SECTION 14 — CHANGE THE INSTRUCTION
      ========================================== */}
      <SectionContainer>
        <SectionHeading>Change One Instruction</SectionHeading>
        
        <div style={{ display: 'flex', gap: '20px', width: '100%', justifyContent: 'center' }}>
          
          <div style={{ flex: 1, maxWidth: '350px', background: COLORS.panel, borderRadius: '16px', border: `1px solid ${COLORS.border}`, padding: '24px', display: 'flex', flexDirection: 'column', alignItems: 'center' }}>
            <div style={{ fontSize: '0.8rem', fontWeight: 900, color: COLORS.subtext, letterSpacing: '1px', marginBottom: '12px' }}>INSTRUCTION</div>
            <div style={{ padding: '12px 16px', background: '#000', borderRadius: '8px', border: `1px solid ${COLORS.border}`, fontFamily: '"JetBrains Mono", monospace' }}>
              <span style={{ color: '#dcdcaa' }}>print</span><span style={{ color: '#d4d4d4' }}>(</span><span style={{ color: '#ce9178' }}>"Hello"</span><span style={{ color: '#d4d4d4' }}>)</span>
            </div>
            <ArrowDown size={24} color={COLORS.subtext} style={{ margin: '16px 0' }} />
            <div style={{ fontSize: '0.8rem', fontWeight: 900, color: COLORS.subtext, letterSpacing: '1px', marginBottom: '12px' }}>OUTPUT</div>
            <div style={{ padding: '12px 16px', background: COLORS.bg, borderRadius: '8px', border: `1px solid ${COLORS.border}`, fontFamily: '"JetBrains Mono", monospace', color: COLORS.text }}>
              Hello
            </div>
          </div>

          <div style={{ flex: 1, maxWidth: '350px', background: 'rgba(59,130,246,0.05)', borderRadius: '16px', border: `1px solid rgba(59,130,246,0.2)`, padding: '24px', display: 'flex', flexDirection: 'column', alignItems: 'center' }}>
            <div style={{ fontSize: '0.8rem', fontWeight: 900, color: COLORS.blue, letterSpacing: '1px', marginBottom: '12px' }}>INSTRUCTION</div>
            <div style={{ padding: '12px 16px', background: '#000', borderRadius: '8px', border: `1px solid rgba(59,130,246,0.3)`, fontFamily: '"JetBrains Mono", monospace' }}>
              <span style={{ color: '#dcdcaa' }}>print</span><span style={{ color: '#d4d4d4' }}>(</span><span style={{ color: '#ce9178' }}>"Good morning"</span><span style={{ color: '#d4d4d4' }}>)</span>
            </div>
            <ArrowDown size={24} color={COLORS.blue} style={{ margin: '16px 0' }} />
            <div style={{ fontSize: '0.8rem', fontWeight: 900, color: COLORS.blue, letterSpacing: '1px', marginBottom: '12px' }}>OUTPUT</div>
            <div style={{ padding: '12px 16px', background: COLORS.bg, borderRadius: '8px', border: `1px solid rgba(59,130,246,0.3)`, fontFamily: '"JetBrains Mono", monospace', color: COLORS.text }}>
              Good morning
            </div>
          </div>

        </div>

        <p style={{ marginTop: '32px', fontSize: '1.2rem', color: COLORS.text, fontWeight: 600 }}>
          "You changed the instruction, so the output changed."
        </p>
      </SectionContainer>


      {/* ==========================================
          SECTION 15 — PROGRAMMING IS PRECISE COMMUNICATION
      ========================================== */}
      <SectionContainer>
        <SectionHeading>Programming Is Communication With a Machine</SectionHeading>
        
        <div style={{ display: 'flex', gap: '20px', width: '100%', justifyContent: 'center' }}>
          
          <div style={{ flex: 1, background: COLORS.panel, borderRadius: '16px', border: `1px solid ${COLORS.border}`, padding: '32px' }}>
            <div style={{ fontSize: '0.9rem', fontWeight: 900, color: COLORS.subtext, letterSpacing: '1px', marginBottom: '24px' }}>HUMAN COMMUNICATION:</div>
            <div style={{ fontSize: '1.4rem', fontWeight: 700, color: COLORS.text, marginBottom: '24px' }}>"Make something nice."</div>
            <div style={{ display: 'flex', alignItems: 'center', gap: '8px', color: COLORS.red, fontWeight: 700, background: 'rgba(239,68,68,0.1)', padding: '8px 16px', borderRadius: '8px', width: 'fit-content' }}>
              Ambiguous
            </div>
          </div>

          <div style={{ flex: 1, background: COLORS.panel, borderRadius: '16px', border: `1px solid ${COLORS.blue}`, padding: '32px' }}>
            <div style={{ fontSize: '0.9rem', fontWeight: 900, color: COLORS.blue, letterSpacing: '1px', marginBottom: '24px' }}>PROGRAMMING:</div>
            <div style={{ fontSize: '1.4rem', fontWeight: 700, color: COLORS.text, marginBottom: '24px', fontFamily: '"JetBrains Mono", monospace' }}>
              print("Hello, Sachin")
            </div>
            <div style={{ display: 'flex', alignItems: 'center', gap: '8px', color: COLORS.green, fontWeight: 700, background: 'rgba(16,185,129,0.1)', padding: '8px 16px', borderRadius: '8px', width: 'fit-content' }}>
              Precise
            </div>
          </div>

        </div>

        <div style={{ marginTop: '40px', padding: '24px', background: COLORS.panel, borderRadius: '12px', borderLeft: `4px solid ${COLORS.blue}`, color: COLORS.text, fontSize: '1.1rem', lineHeight: 1.6, maxWidth: '700px' }}>
          "Programming requires enough precision for the computer to execute your intention."
        </div>
      </SectionContainer>


      {/* ==========================================
          SECTION 16 — CONNECT EVERYTHING
      ========================================== */}
      <SectionContainer>
        <SectionHeading>The Programming Mental Model</SectionHeading>
        
        <div style={{ background: COLORS.panel, borderRadius: '24px', border: `1px solid ${COLORS.border}`, padding: '40px', display: 'flex', flexDirection: 'column', alignItems: 'center', gap: '16px', width: '100%' }}>
          
          <div style={{ padding: '16px 32px', background: COLORS.bg, borderRadius: '12px', border: `1px solid ${COLORS.amber}`, width: '100%', maxWidth: '400px', textAlign: 'center' }}>
            <div style={{ fontSize: '0.75rem', fontWeight: 900, color: COLORS.amber, letterSpacing: '1px', marginBottom: '4px' }}>REAL-WORLD GOAL</div>
            <div style={{ fontSize: '1.2rem', fontWeight: 700, color: COLORS.text }}>"Say hello"</div>
          </div>

          <ArrowDown size={24} color={COLORS.subtext} />

          <div style={{ padding: '16px 32px', background: COLORS.bg, borderRadius: '12px', border: `1px solid ${COLORS.blue}`, width: '100%', maxWidth: '400px', textAlign: 'center' }}>
            <div style={{ fontSize: '0.75rem', fontWeight: 900, color: COLORS.blue, letterSpacing: '1px', marginBottom: '4px' }}>BREAK INTO STEPS</div>
            <div style={{ fontSize: '1.2rem', fontWeight: 700, color: COLORS.text }}>"Display a greeting"</div>
          </div>

          <ArrowDown size={24} color={COLORS.subtext} />

          <div style={{ padding: '16px 32px', background: '#000', borderRadius: '12px', border: `1px solid ${COLORS.purple}`, width: '100%', maxWidth: '400px', textAlign: 'center' }}>
            <div style={{ fontSize: '0.75rem', fontWeight: 900, color: COLORS.purple, letterSpacing: '1px', marginBottom: '8px' }}>WRITE INSTRUCTIONS</div>
            <div style={{ fontFamily: '"JetBrains Mono", monospace', fontSize: '1.2rem', color: COLORS.text }}><span style={{ color: '#dcdcaa' }}>print</span><span style={{ color: '#d4d4d4' }}>(</span><span style={{ color: '#ce9178' }}>"Hello"</span><span style={{ color: '#d4d4d4' }}>)</span></div>
          </div>

          <ArrowDown size={24} color={COLORS.subtext} />

          <div style={{ padding: '16px 32px', background: COLORS.bg, borderRadius: '12px', border: `1px solid ${COLORS.subtext}`, width: '100%', maxWidth: '400px', textAlign: 'center' }}>
            <div style={{ fontSize: '0.75rem', fontWeight: 900, color: COLORS.subtext, letterSpacing: '1px', marginBottom: '4px' }}>RUN</div>
            <div style={{ fontSize: '1rem', fontWeight: 600, color: COLORS.text }}>Python executes the instruction</div>
          </div>

          <ArrowDown size={24} color={COLORS.subtext} />

          <div style={{ padding: '16px 32px', background: 'rgba(16,185,129,0.05)', borderRadius: '12px', border: `1px solid ${COLORS.green}`, width: '100%', maxWidth: '400px', textAlign: 'center' }}>
            <div style={{ fontSize: '0.75rem', fontWeight: 900, color: COLORS.green, letterSpacing: '1px', marginBottom: '4px' }}>OUTPUT</div>
            <div style={{ fontFamily: '"JetBrains Mono", monospace', fontSize: '1.2rem', color: COLORS.text }}>Hello</div>
          </div>

        </div>
      </SectionContainer>


      {/* ==========================================
          SECTION 17 — BRIDGE TO THE NEXT LESSON
      ========================================== */}
      <SectionContainer style={{ padding: '40px', background: 'radial-gradient(circle at center, #1e1b4b 0%, #09090b 100%)', borderRadius: '24px', border: `1px solid rgba(168,85,247,0.3)` }}>
        <div style={{ fontSize: '0.9rem', fontWeight: 900, color: COLORS.purple, letterSpacing: '2px', marginBottom: '24px' }}>NEXT: VALUES, NAMES AND TYPES</div>
        <div style={{ fontSize: '1.3rem', color: COLORS.text, textAlign: 'center', maxWidth: '600px', lineHeight: 1.6, marginBottom: '40px' }}>
          "Now that you understand that programs are made of instructions, let's look at what those instructions actually work with."
        </div>

        <div style={{ display: 'flex', flexDirection: 'column', alignItems: 'center', gap: '16px', color: COLORS.subtext, fontWeight: 700, letterSpacing: '1px' }}>
          <div style={{ padding: '12px 24px', background: COLORS.bg, borderRadius: '8px', border: `1px solid ${COLORS.border}`, color: COLORS.text }}>PROGRAM</div>
          <ArrowDown size={20} />
          <div>WORKS WITH</div>
          <ArrowDown size={20} />
          <div style={{ padding: '12px 24px', background: 'rgba(59,130,246,0.1)', borderRadius: '8px', border: `1px solid ${COLORS.blue}`, color: COLORS.blue }}>VALUES</div>
          <ArrowDown size={20} />
          <div style={{ padding: '12px 24px', background: 'rgba(168,85,247,0.1)', borderRadius: '8px', border: `1px solid ${COLORS.purple}`, color: COLORS.purple }}>GIVES THEM NAMES</div>
          <ArrowDown size={20} />
          <div style={{ padding: '12px 24px', background: 'rgba(16,185,129,0.1)', borderRadius: '8px', border: `1px solid ${COLORS.green}`, color: COLORS.green }}>EVERY VALUE HAS A TYPE</div>
        </div>
      </SectionContainer>


      {/* ==========================================
          SECTION 18 — QUICK CHECK
      ========================================== */}
      <SectionContainer>
        <SectionHeading>Before You Continue</SectionHeading>
        
        <div style={{ width: '100%', display: 'flex', flexDirection: 'column', gap: '16px' }}>
          {[
            { id: 1, q: "What is programming?", a: "Giving a computer precise instructions to accomplish a goal." },
            { id: 2, q: "Why does instruction order matter?", a: "The computer follows instructions in sequence." },
            { id: 3, q: "What happens when a computer runs a program?", a: "It executes the instructions and produces a result." },
            { id: 4, q: "What are the three basic parts of the mental model?", a: "Input → Process → Output" }
          ].map((item) => (
            <div key={item.id} style={{ background: COLORS.panel, borderRadius: '12px', border: `1px solid ${COLORS.border}`, overflow: 'hidden' }}>
              <div style={{ padding: '20px', display: 'flex', justifyContent: 'space-between', alignItems: 'center' }}>
                <div style={{ fontWeight: 600, color: COLORS.text, fontSize: '1.1rem' }}>{item.q}</div>
                <button 
                  onClick={() => setCheckAnswers(prev => ({ ...prev, [item.id]: !prev[item.id] }))}
                  style={{ background: 'transparent', border: `1px solid ${COLORS.border}`, color: COLORS.text, padding: '8px 16px', borderRadius: '8px', cursor: 'pointer' }}
                >
                  {checkAnswers[item.id] ? 'Hide Answer' : 'Show Answer'}
                </button>
              </div>
              {checkAnswers[item.id] && (
                <div style={{ padding: '20px', background: 'rgba(16,185,129,0.05)', borderTop: `1px solid ${COLORS.border}`, color: COLORS.green, fontWeight: 500 }}>
                  {item.a}
                </div>
              )}
            </div>
          ))}
        </div>
      </SectionContainer>


      {/* ==========================================
          SECTION 19 — FINAL MENTAL MODEL & CHECK
      ========================================== */}
      <SectionContainer>
        <div style={{ background: COLORS.panel, borderRadius: '24px', border: `1px solid ${COLORS.border}`, padding: '40px', width: '100%', textAlign: 'center' }}>
          <div style={{ fontSize: '0.8rem', fontWeight: 900, color: COLORS.subtext, letterSpacing: '2px', marginBottom: '24px' }}>REMEMBER THIS</div>
          
          <div style={{ fontSize: '1.5rem', fontWeight: 900, color: COLORS.text, display: 'flex', justifyContent: 'center', alignItems: 'center', gap: '16px', flexWrap: 'wrap', marginBottom: '32px' }}>
            GOAL <ArrowRight size={20} color={COLORS.subtext}/> INSTRUCTIONS <ArrowRight size={20} color={COLORS.subtext}/> EXECUTION <ArrowRight size={20} color={COLORS.subtext}/> RESULT
          </div>

          <p style={{ fontSize: '1.2rem', color: COLORS.subtext, maxWidth: '600px', margin: '0 auto 40px auto', lineHeight: 1.6 }}>
            "Programming is turning an idea into precise instructions a computer can execute."
          </p>

          <div style={{ fontSize: '1.2rem', fontWeight: 900, color: COLORS.blue, display: 'flex', justifyContent: 'center', alignItems: 'center', gap: '16px', flexWrap: 'wrap' }}>
            INPUT <ArrowRight size={20} color={COLORS.blue}/> PROCESS <ArrowRight size={20} color={COLORS.blue}/> OUTPUT
          </div>

          <div style={{ marginTop: '40px' }}>
            <InteractionBlock type="checkpoint" isCompleted={understood === true}>
              <button
                onClick={() => {
                  setUnderstood(true);
                  if (activeTaskId) recordEvidence(activeTaskId, 'req_wip_understand', true);
                }}
                disabled={understood === true}
                style={{
                  background: understood ? COLORS.green : COLORS.text,
                  color: understood ? '#fff' : '#000',
                  border: 'none',
                  padding: '12px 32px',
                  borderRadius: '30px',
                  fontSize: '1rem',
                  fontWeight: 800,
                  cursor: understood ? 'default' : 'pointer',
                  display: 'flex',
                  alignItems: 'center',
                  gap: '8px',
                  margin: '0 auto',
                  transition: 'all 0.3s'
                }}>
                {understood ? 'CONCEPT UNDERSTOOD' : 'I UNDERSTAND THIS CONCEPT'}
                {understood ? <CheckCircle2 size={18} /> : <ArrowRight size={18} />}
              </button>
            </InteractionBlock>
          </div>
        </div>
      </SectionContainer>

    </div>
  );
};
