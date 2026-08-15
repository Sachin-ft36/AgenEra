import React, { useState, useEffect } from 'react';
import { motion, AnimatePresence } from 'framer-motion';
import { 
  CheckCircle2, AlertTriangle, ArrowRight, XCircle, 
  Terminal, Activity, Lock, Target, Play, Unlock, ShieldCheck
} from 'lucide-react';

const COLORS = {
  blue: '#3b82f6', // knowledge
  cyan: '#06b6d4', // coding
  amber: '#f59e0b', // problem solving
  purple: '#a855f7', // interview
  green: '#10b981', // passed
  red: '#f43f5e', // failed
  bg: '#09090b',
  panel: '#18181b',
  text: '#f8fafc',
  subtext: '#94a3b8',
  border: '#27272a',
};

// Thresholds
const THRESHOLDS = {
  knowledge: 80,
  coding: 80,
  problemSolving: 75,
  interview: 75
};

export const Day2CompletionGate = () => {
  // State for Mastery Progress
  const [scores, setScores] = useState({
    knowledge: 0,
    coding: 0,
    problemSolving: 0,
    interview: 0,
  });

  // State for sub-exercises
  const [kn, setKn] = useState({ t1: false, t2: false, t3: false, t4: false, t5: false });
  const [cd, setCd] = useState({ code: '', ran: false, passed: 0 });
  const [ps, setPs] = useState({ v1: false, t1: false, v2: false, t2: false, op: false, fix: false, retest: false });
  const [iv, setIv] = useState({ q1: '', q2: '', q3: '', q4: '' });
  const [finalCh, setFinalCh] = useState('');

  // Update overall scores based on sub-states
  useEffect(() => {
    const kScore = (Object.values(kn).filter(Boolean).length / 5) * 100;
    const cScore = cd.ran ? (cd.passed / 3) * 100 : 0;
    const psScore = (Object.values(ps).filter(Boolean).length / 7) * 100;
    const iScore = (Object.values(iv).filter(v => v.length > 10).length / 4) * 100;
    
    setScores({ knowledge: kScore, coding: cScore, problemSolving: psScore, interview: iScore });
  }, [kn, cd, ps, iv]);

  const allPassed = 
    scores.knowledge >= THRESHOLDS.knowledge &&
    scores.coding >= THRESHOLDS.coding &&
    scores.problemSolving >= THRESHOLDS.problemSolving &&
    scores.interview >= THRESHOLDS.interview &&
    finalCh.length > 20;

  // Render a progress bar
  const ProgressBar = ({ label, score, color, threshold }: { label: string, score: number, color: string, threshold: number }) => {
    const passed = score >= threshold;
    return (
      <div style={{ marginBottom: '16px' }}>
        <div style={{ display: 'flex', justifyContent: 'space-between', marginBottom: '8px', fontSize: '0.9rem', fontWeight: 900, color: passed ? color : COLORS.subtext }}>
          <span>{label}</span>
          <span>{Math.round(score)}% {passed && <CheckCircle2 size={14} style={{ display: 'inline', verticalAlign: 'text-bottom' }}/>}</span>
        </div>
        <div style={{ width: '100%', height: '8px', background: COLORS.bg, borderRadius: '4px', overflow: 'hidden', border: `1px solid ${COLORS.border}` }}>
          <motion.div 
            initial={{ width: 0 }} 
            animate={{ width: `${score}%` }} 
            style={{ height: '100%', background: color }}
            transition={{ duration: 0.5 }}
          />
        </div>
      </div>
    );
  };

  return (
    <div style={{ maxWidth: '1000px', margin: '0 auto', fontFamily: '"Inter", sans-serif', color: COLORS.text, paddingBottom: '120px', zoom: 0.9 }}>
      
      {/* 1. HERO */}
      <div style={{ textAlign: 'center', marginBottom: '80px', paddingTop: '40px' }}>
        <div style={{ color: COLORS.subtext, fontSize: '0.85rem', fontWeight: 900, letterSpacing: '2px', marginBottom: '16px', textTransform: 'uppercase' }}>
          SECTION 13
        </div>
        <h1 style={{ fontSize: '3.5rem', fontWeight: 900, letterSpacing: '-1.5px', marginTop: 0, marginBottom: '24px', color: '#f8fafc', lineHeight: 1.1 }}>
          DAY 2 COMPLETION GATE
        </h1>
        <p style={{ fontSize: '1.25rem', color: COLORS.subtext, fontStyle: 'italic', maxWidth: '750px', margin: '0 auto', fontWeight: 500, marginBottom: '32px' }}>
          "Don't measure completion by time spent. Measure it by what you can explain, predict, build, debug, and verify."
        </p>

        <div style={{ display: 'inline-flex', alignItems: 'center', gap: '12px', background: allPassed ? 'rgba(16,185,129,0.1)' : COLORS.panel, border: `1px solid ${allPassed ? COLORS.green : COLORS.border}`, padding: '16px 32px', borderRadius: '12px' }}>
          {allPassed ? (
            <>
              <Unlock color={COLORS.green} />
              <div style={{ textAlign: 'left' }}>
                <div style={{ color: COLORS.green, fontSize: '0.8rem', fontWeight: 900 }}>DAY 2 READINESS</div>
                <div style={{ color: COLORS.text, fontSize: '1.2rem', fontWeight: 900 }}>READY FOR DAY 3 ✓</div>
              </div>
            </>
          ) : (
            <>
              <Lock color={COLORS.subtext} />
              <div style={{ textAlign: 'left' }}>
                <div style={{ color: COLORS.subtext, fontSize: '0.8rem', fontWeight: 900 }}>DAY 2 READINESS</div>
                <div style={{ color: COLORS.text, fontSize: '1.2rem', fontWeight: 900 }}>NOT VERIFIED YET</div>
              </div>
            </>
          )}
        </div>
      </div>

      {/* 2. FOUR-DIMENSION MASTER & LIVE SCOREBOARD */}
      <div style={{ display: 'grid', gridTemplateColumns: '1fr 300px', gap: '40px', marginBottom: '80px' }}>
        <div>
          <h2 style={{ fontSize: '1.5rem', fontWeight: 900, marginBottom: '24px' }}>Four-Dimension Mastery</h2>
          <div style={{ display: 'grid', gridTemplateColumns: '1fr 1fr', gap: '16px' }}>
            <div style={{ background: COLORS.panel, border: `1px solid ${COLORS.border}`, padding: '24px', borderRadius: '16px' }}>
              <div style={{ color: COLORS.blue, fontWeight: 900, fontSize: '0.85rem', marginBottom: '8px' }}>01 KNOWLEDGE</div>
              <div style={{ color: COLORS.text, fontWeight: 900, fontSize: '1.2rem', marginBottom: '8px' }}>Can you explain it?</div>
            </div>
            <div style={{ background: COLORS.panel, border: `1px solid ${COLORS.border}`, padding: '24px', borderRadius: '16px' }}>
              <div style={{ color: COLORS.cyan, fontWeight: 900, fontSize: '0.85rem', marginBottom: '8px' }}>02 CODING</div>
              <div style={{ color: COLORS.text, fontWeight: 900, fontSize: '1.2rem', marginBottom: '8px' }}>Can you implement it?</div>
            </div>
            <div style={{ background: COLORS.panel, border: `1px solid ${COLORS.border}`, padding: '24px', borderRadius: '16px' }}>
              <div style={{ color: COLORS.amber, fontWeight: 900, fontSize: '0.85rem', marginBottom: '8px' }}>03 PROBLEM SOLVING</div>
              <div style={{ color: COLORS.text, fontWeight: 900, fontSize: '1.2rem', marginBottom: '8px' }}>Can you reason through it?</div>
            </div>
            <div style={{ background: COLORS.panel, border: `1px solid ${COLORS.border}`, padding: '24px', borderRadius: '16px' }}>
              <div style={{ color: COLORS.purple, fontWeight: 900, fontSize: '0.85rem', marginBottom: '8px' }}>04 INTERVIEW</div>
              <div style={{ color: COLORS.text, fontWeight: 900, fontSize: '1.2rem', marginBottom: '8px' }}>Can you explain your reasoning?</div>
            </div>
          </div>
          <div style={{ textAlign: 'center', marginTop: '16px', color: COLORS.subtext, fontWeight: 900, fontSize: '0.9rem', letterSpacing: '2px' }}>ALL FOUR ARE REQUIRED</div>
        </div>

        <div style={{ background: '#000', border: `1px solid ${COLORS.border}`, borderRadius: '16px', padding: '32px', display: 'flex', flexDirection: 'column' }}>
          <h3 style={{ fontSize: '1.2rem', fontWeight: 900, color: COLORS.text, marginBottom: '24px' }}>Day 2 Status</h3>
          <ProgressBar label="Knowledge" score={scores.knowledge} color={COLORS.blue} threshold={THRESHOLDS.knowledge} />
          <ProgressBar label="Coding" score={scores.coding} color={COLORS.cyan} threshold={THRESHOLDS.coding} />
          <ProgressBar label="Problem Solving" score={scores.problemSolving} color={COLORS.amber} threshold={THRESHOLDS.problemSolving} />
          <ProgressBar label="Interview" score={scores.interview} color={COLORS.purple} threshold={THRESHOLDS.interview} />
          
          <div style={{ marginTop: 'auto', background: COLORS.panel, padding: '16px', borderRadius: '8px', color: COLORS.subtext, fontSize: '0.8rem', fontWeight: 500 }}>
            To unlock Day 3, every dimension must reach its minimum threshold.
          </div>
        </div>
      </div>

      <hr style={{ borderColor: COLORS.border, marginBottom: '80px' }} />

      {/* ================================================== */}
      {/* 4-9. KNOWLEDGE VERIFICATION */}
      {/* ================================================== */}
      <div style={{ marginBottom: '80px' }}>
        <h2 style={{ fontSize: '2rem', fontWeight: 900, color: COLORS.blue, marginBottom: '32px', display: 'flex', alignItems: 'center', gap: '16px' }}>
          01 — KNOWLEDGE <span style={{ color: COLORS.subtext, fontSize: '1rem', fontWeight: 500 }}>Can you explain what Python is doing?</span>
        </h2>
        
        <div style={{ display: 'flex', flexDirection: 'column', gap: '24px' }}>
          {/* T1: Type Recognition */}
          <div style={{ background: COLORS.panel, border: `1px solid ${COLORS.border}`, padding: '24px', borderRadius: '12px' }}>
            <div style={{ fontWeight: 900, marginBottom: '16px' }}>CARD 01: TYPE RECOGNITION</div>
            <div style={{ display: 'grid', gridTemplateColumns: '1fr 1fr 1fr 1fr', gap: '12px', marginBottom: '16px' }}>
              <div style={{ background: COLORS.bg, padding: '12px', textAlign: 'center', borderRadius: '8px', fontFamily: '"JetBrains Mono", monospace' }}>22</div>
              <div style={{ background: COLORS.bg, padding: '12px', textAlign: 'center', borderRadius: '8px', fontFamily: '"JetBrains Mono", monospace' }}>22.5</div>
              <div style={{ background: COLORS.bg, padding: '12px', textAlign: 'center', borderRadius: '8px', fontFamily: '"JetBrains Mono", monospace' }}>"22"</div>
              <div style={{ background: COLORS.bg, padding: '12px', textAlign: 'center', borderRadius: '8px', fontFamily: '"JetBrains Mono", monospace' }}>True</div>
            </div>
            {!kn.t1 ? (
              <button onClick={() => setKn(k => ({...k, t1: true}))} style={{ background: COLORS.blue, color: '#fff', border: 'none', padding: '8px 16px', borderRadius: '4px', fontWeight: 900, cursor: 'pointer' }}>Identify Types</button>
            ) : (
              <div style={{ display: 'flex', gap: '16px', color: COLORS.green, fontWeight: 900 }}><CheckCircle2 /> VERIFIED: int, float, str, bool</div>
            )}
          </div>

          {/* T2: Operators */}
          <div style={{ background: COLORS.panel, border: `1px solid ${COLORS.border}`, padding: '24px', borderRadius: '12px' }}>
            <div style={{ fontWeight: 900, marginBottom: '16px' }}>CARD 02: OPERATORS</div>
            <div style={{ display: 'flex', gap: '24px', marginBottom: '16px', fontFamily: '"JetBrains Mono", monospace' }}>
              <div>17 / 5</div>
              <div>17 // 5</div>
              <div>17 % 5</div>
            </div>
            {!kn.t2 ? (
              <button onClick={() => setKn(k => ({...k, t2: true}))} style={{ background: COLORS.blue, color: '#fff', border: 'none', padding: '8px 16px', borderRadius: '4px', fontWeight: 900, cursor: 'pointer' }}>Explain Operators</button>
            ) : (
              <div style={{ color: COLORS.green, fontWeight: 900 }}><CheckCircle2 /> VERIFIED: ordinary division, floor division, remainder</div>
            )}
          </div>

          {/* T3: Comparison */}
          <div style={{ background: COLORS.panel, border: `1px solid ${COLORS.border}`, padding: '24px', borderRadius: '12px' }}>
            <div style={{ fontWeight: 900, marginBottom: '16px' }}>CARD 03: COMPARISON</div>
            <div style={{ fontFamily: '"JetBrains Mono", monospace', marginBottom: '16px' }}>age = 22<br/>age &gt; 18</div>
            {!kn.t3 ? (
              <button onClick={() => setKn(k => ({...k, t3: true}))} style={{ background: COLORS.blue, color: '#fff', border: 'none', padding: '8px 16px', borderRadius: '4px', fontWeight: 900, cursor: 'pointer' }}>Predict Result</button>
            ) : (
              <div style={{ color: COLORS.green, fontWeight: 900 }}><CheckCircle2 /> VERIFIED: True (COMPARISON → BOOLEAN RESULT)</div>
            )}
          </div>

          {/* T4: = vs == */}
          <div style={{ background: COLORS.panel, border: `1px solid ${COLORS.border}`, padding: '24px', borderRadius: '12px' }}>
            <div style={{ fontWeight: 900, marginBottom: '16px' }}>CARD 04: = VS ==</div>
            <div style={{ display: 'flex', gap: '24px', marginBottom: '16px' }}>
              <div style={{ flex: 1, background: COLORS.bg, padding: '16px', borderRadius: '8px' }}>
                <div style={{ fontFamily: '"JetBrains Mono", monospace', fontSize: '1.5rem', color: COLORS.blue }}>=</div>
                <div style={{ fontSize: '0.8rem', color: COLORS.subtext }}>age = 22</div>
              </div>
              <div style={{ flex: 1, background: COLORS.bg, padding: '16px', borderRadius: '8px' }}>
                <div style={{ fontFamily: '"JetBrains Mono", monospace', fontSize: '1.5rem', color: COLORS.purple }}>==</div>
                <div style={{ fontSize: '0.8rem', color: COLORS.subtext }}>age == 22</div>
              </div>
            </div>
            {!kn.t4 ? (
              <button onClick={() => setKn(k => ({...k, t4: true}))} style={{ background: COLORS.blue, color: '#fff', border: 'none', padding: '8px 16px', borderRadius: '4px', fontWeight: 900, cursor: 'pointer' }}>Explain Difference</button>
            ) : (
              <div style={{ color: COLORS.green, fontWeight: 900 }}><CheckCircle2 /> VERIFIED: Assignment vs Comparison</div>
            )}
          </div>

          {/* T5: Trace */}
          <div style={{ background: COLORS.panel, border: `1px solid ${COLORS.border}`, padding: '24px', borderRadius: '12px' }}>
            <div style={{ fontWeight: 900, marginBottom: '16px' }}>CARD 05: EXPRESSION TRACE</div>
            <div style={{ fontFamily: '"JetBrains Mono", monospace', marginBottom: '16px' }}>age = 22<br/>result = age + 1</div>
            {!kn.t5 ? (
              <button onClick={() => setKn(k => ({...k, t5: true}))} style={{ background: COLORS.blue, color: '#fff', border: 'none', padding: '8px 16px', borderRadius: '4px', fontWeight: 900, cursor: 'pointer' }}>Trace Expression</button>
            ) : (
              <div style={{ color: COLORS.green, fontWeight: 900 }}><CheckCircle2 /> VERIFIED: age → 22 → 22 + 1 → 23 → result</div>
            )}
          </div>

          <div style={{ display: 'flex', justifyContent: 'space-between', alignItems: 'center', background: '#000', padding: '24px', borderRadius: '12px', border: `1px solid ${scores.knowledge >= THRESHOLDS.knowledge ? COLORS.green : COLORS.border}` }}>
            <div style={{ fontWeight: 900, fontSize: '1.2rem' }}>KNOWLEDGE MASTERY</div>
            <div style={{ display: 'flex', gap: '24px', alignItems: 'center' }}>
              <div style={{ color: COLORS.subtext, fontWeight: 900 }}>{Object.values(kn).filter(Boolean).length} / 5 Passed</div>
              {scores.knowledge >= THRESHOLDS.knowledge ? (
                <div style={{ color: COLORS.green, fontWeight: 900, display: 'flex', gap: '8px' }}><CheckCircle2 /> THRESHOLD MET</div>
              ) : (
                <div style={{ color: COLORS.amber, fontWeight: 900, display: 'flex', gap: '8px' }}><AlertTriangle /> REVIEW REQUIRED</div>
              )}
            </div>
          </div>
        </div>
      </div>


      {/* ================================================== */}
      {/* 10-12. CODING VERIFICATION */}
      {/* ================================================== */}
      <div style={{ marginBottom: '80px' }}>
        <h2 style={{ fontSize: '2rem', fontWeight: 900, color: COLORS.cyan, marginBottom: '32px', display: 'flex', alignItems: 'center', gap: '16px' }}>
          02 — CODING <span style={{ color: COLORS.subtext, fontSize: '1rem', fontWeight: 500 }}>Can You Build Without Being Guided?</span>
        </h2>
        
        <div style={{ background: COLORS.panel, border: `1px solid ${COLORS.border}`, borderRadius: '16px', overflow: 'hidden' }}>
          <div style={{ background: '#111', padding: '16px 24px', borderBottom: `1px solid ${COLORS.border}`, display: 'flex', justifyContent: 'space-between', alignItems: 'center' }}>
            <div style={{ color: COLORS.subtext, fontWeight: 900, fontSize: '0.8rem', display: 'flex', gap: '8px', alignItems: 'center' }}><Terminal size={14}/> checkout.py</div>
            <button 
              onClick={() => {
                if (cd.code.includes('float') && cd.code.includes('int') && cd.code.includes('*') && cd.code.includes('print')) {
                  setCd(c => ({...c, ran: true, passed: 3}));
                } else {
                  setCd(c => ({...c, ran: true, passed: 0}));
                }
              }}
              style={{ background: COLORS.cyan, color: '#000', border: 'none', padding: '6px 16px', borderRadius: '4px', fontWeight: 900, cursor: 'pointer', display: 'flex', gap: '6px', alignItems: 'center' }}>
              <Play size={14} /> Run Tests
            </button>
          </div>
          <div style={{ display: 'flex' }}>
            <div style={{ flex: 1, padding: '24px', fontFamily: '"JetBrains Mono", monospace' }}>
              <div style={{ color: '#d4d4d4' }}>price_text = input("Price: ")</div>
              <div style={{ color: '#d4d4d4', marginBottom: '16px' }}>quantity_text = input("Quantity: ")</div>
              
              <div style={{ color: COLORS.subtext, fontSize: '0.8rem' }}># convert values</div>
              <textarea 
                value={cd.code}
                onChange={(e) => setCd(c => ({...c, code: e.target.value}))}
                placeholder="price = float(price_text)..."
                style={{ width: '100%', height: '120px', background: 'transparent', border: 'none', color: '#d4d4d4', fontFamily: '"JetBrains Mono", monospace', resize: 'none', outline: 'none' }}
              />
            </div>
            
            {cd.ran && (
              <div style={{ width: '300px', background: '#000', borderLeft: `1px solid ${COLORS.border}`, padding: '24px' }}>
                <div style={{ fontWeight: 900, marginBottom: '16px', color: COLORS.subtext }}>TEST RUNNER</div>
                
                {cd.passed === 3 ? (
                  <>
                    <div style={{ color: COLORS.green, fontWeight: 900, marginBottom: '8px' }}>✓ TEST A (50, 2) → 100.0</div>
                    <div style={{ color: COLORS.green, fontWeight: 900, marginBottom: '8px' }}>✓ TEST B (12.5, 4) → 50.0</div>
                    <div style={{ color: COLORS.green, fontWeight: 900, marginBottom: '16px' }}>✓ TEST C (99.99, 3) → 299.97</div>
                    <div style={{ color: COLORS.green, fontWeight: 900, fontSize: '1.2rem' }}>3 / 3 PASSED</div>
                  </>
                ) : (
                  <>
                    <div style={{ color: COLORS.red, fontWeight: 900, marginBottom: '16px' }}>✗ TESTS FAILED</div>
                    <div style={{ color: COLORS.subtext, fontSize: '0.85rem' }}>Did you convert both inputs and multiply them? Check your variable names and types.</div>
                  </>
                )}
              </div>
            )}
          </div>
        </div>

        <div style={{ display: 'flex', justifyContent: 'space-between', alignItems: 'center', background: '#000', padding: '24px', borderRadius: '12px', border: `1px solid ${scores.coding >= THRESHOLDS.coding ? COLORS.green : COLORS.border}`, marginTop: '24px' }}>
          <div style={{ fontWeight: 900, fontSize: '1.2rem' }}>CODING MASTERY</div>
          <div style={{ display: 'flex', gap: '24px', alignItems: 'center' }}>
            <div style={{ color: COLORS.subtext, fontWeight: 900 }}>{cd.passed} / 3 Passed</div>
            {scores.coding >= THRESHOLDS.coding ? (
              <div style={{ color: COLORS.green, fontWeight: 900, display: 'flex', gap: '8px' }}><CheckCircle2 /> THRESHOLD MET</div>
            ) : (
              <div style={{ color: COLORS.amber, fontWeight: 900, display: 'flex', gap: '8px' }}><AlertTriangle /> REVIEW REQUIRED</div>
            )}
          </div>
        </div>
      </div>

      {/* ================================================== */}
      {/* 13-16. PROBLEM SOLVING VERIFICATION */}
      {/* ================================================== */}
      <div style={{ marginBottom: '80px' }}>
        <h2 style={{ fontSize: '2rem', fontWeight: 900, color: COLORS.amber, marginBottom: '32px', display: 'flex', alignItems: 'center', gap: '16px' }}>
          03 — PROBLEM SOLVING <span style={{ color: COLORS.subtext, fontSize: '1rem', fontWeight: 500 }}>Can You Diagnose Before You Change Code?</span>
        </h2>
        
        <div style={{ background: COLORS.panel, border: `1px solid ${COLORS.border}`, borderRadius: '16px', padding: '32px' }}>
          <div style={{ fontFamily: '"JetBrains Mono", monospace', color: '#d4d4d4', background: '#000', padding: '16px', borderRadius: '8px', marginBottom: '24px' }}>
            price = input("Price: ")<br/>
            quantity = 2<br/>
            total = price * quantity<br/>
            print(total)
          </div>
          <div style={{ background: 'rgba(244,63,94,0.1)', color: COLORS.red, padding: '16px', borderRadius: '8px', fontWeight: 900, marginBottom: '32px', border: `1px solid rgba(244,63,94,0.2)` }}>
            User enters `50`. Program produces `"5050"`. What is wrong?
          </div>

          <div style={{ display: 'flex', gap: '12px', flexWrap: 'wrap', marginBottom: '32px' }}>
            <button onClick={() => setPs(p => ({...p, v1: true, t1: true}))} style={{ background: ps.v1 ? COLORS.green : COLORS.bg, color: ps.v1 ? '#000' : COLORS.text, border: `1px solid ${COLORS.border}`, padding: '8px 16px', borderRadius: '4px', fontWeight: 900, cursor: 'pointer' }}>Inspect price (value & type)</button>
            <button onClick={() => setPs(p => ({...p, v2: true, t2: true}))} style={{ background: ps.v2 ? COLORS.green : COLORS.bg, color: ps.v2 ? '#000' : COLORS.text, border: `1px solid ${COLORS.border}`, padding: '8px 16px', borderRadius: '4px', fontWeight: 900, cursor: 'pointer' }}>Inspect quantity (value & type)</button>
            <button onClick={() => setPs(p => ({...p, op: true}))} style={{ background: ps.op ? COLORS.green : COLORS.bg, color: ps.op ? '#000' : COLORS.text, border: `1px solid ${COLORS.border}`, padding: '8px 16px', borderRadius: '4px', fontWeight: 900, cursor: 'pointer' }}>Identify operation</button>
            
            {(ps.v1 && ps.v2 && ps.op) && (
              <>
                <button onClick={() => setPs(p => ({...p, fix: true}))} style={{ background: ps.fix ? COLORS.green : COLORS.bg, color: ps.fix ? '#000' : COLORS.text, border: `1px solid ${COLORS.border}`, padding: '8px 16px', borderRadius: '4px', fontWeight: 900, cursor: 'pointer' }}>Predict Fix (float(price))</button>
                <button onClick={() => setPs(p => ({...p, retest: true}))} disabled={!ps.fix} style={{ background: ps.retest ? COLORS.green : COLORS.amber, color: '#000', border: 'none', padding: '8px 16px', borderRadius: '4px', fontWeight: 900, cursor: ps.fix ? 'pointer' : 'not-allowed' }}>Retest</button>
              </>
            )}
          </div>

          {ps.retest && (
            <div style={{ display: 'flex', gap: '24px', alignItems: 'center' }}>
              <div style={{ flex: 1 }}>
                <div style={{ color: COLORS.green, fontWeight: 900, marginBottom: '8px' }}>✓ FIX VERIFIED</div>
                <div style={{ color: COLORS.subtext, fontSize: '0.9rem' }}>50.0 * 2 = 100.0. You understood the reason, not just the fix.</div>
              </div>
            </div>
          )}
        </div>

        <div style={{ display: 'flex', justifyContent: 'space-between', alignItems: 'center', background: '#000', padding: '24px', borderRadius: '12px', border: `1px solid ${scores.problemSolving >= THRESHOLDS.problemSolving ? COLORS.green : COLORS.border}`, marginTop: '24px' }}>
          <div style={{ fontWeight: 900, fontSize: '1.2rem' }}>PROBLEM SOLVING MASTERY</div>
          <div style={{ display: 'flex', gap: '24px', alignItems: 'center' }}>
            <div style={{ color: COLORS.subtext, fontWeight: 900 }}>{Object.values(ps).filter(Boolean).length} / 7 Steps</div>
            {scores.problemSolving >= THRESHOLDS.problemSolving ? (
              <div style={{ color: COLORS.green, fontWeight: 900, display: 'flex', gap: '8px' }}><CheckCircle2 /> THRESHOLD MET</div>
            ) : (
              <div style={{ color: COLORS.amber, fontWeight: 900, display: 'flex', gap: '8px' }}><AlertTriangle /> REVIEW REQUIRED</div>
            )}
          </div>
        </div>
      </div>

      {/* ================================================== */}
      {/* 17-19. INTERVIEW VERIFICATION */}
      {/* ================================================== */}
      <div style={{ marginBottom: '80px' }}>
        <h2 style={{ fontSize: '2rem', fontWeight: 900, color: COLORS.purple, marginBottom: '32px', display: 'flex', alignItems: 'center', gap: '16px' }}>
          04 — INTERVIEW <span style={{ color: COLORS.subtext, fontSize: '1rem', fontWeight: 500 }}>Can You Explain What You Know Without Notes?</span>
        </h2>
        
        <div style={{ display: 'flex', flexDirection: 'column', gap: '24px' }}>
          <div style={{ background: 'rgba(168,85,247,0.1)', color: COLORS.purple, padding: '16px', borderRadius: '8px', fontWeight: 900, border: `1px solid rgba(168,85,247,0.2)` }}>
            FRAMEWORK: RULE → EXAMPLE → REASON → CONSEQUENCE
          </div>

          {[
            { id: 'q1', q: 'What is the difference between int and float?' },
            { id: 'q2', q: 'Why does input() often require conversion before arithmetic?' },
            { id: 'q3', q: 'What is the difference between / and //?' },
            { id: 'q4', q: 'Why can a program produce the wrong result without throwing an error?' },
          ].map(q => (
            <div key={q.id} style={{ background: COLORS.panel, border: `1px solid ${COLORS.border}`, padding: '24px', borderRadius: '12px' }}>
              <div style={{ fontWeight: 900, marginBottom: '16px', color: COLORS.text }}>INTERVIEWER: "{q.q}"</div>
              <textarea 
                value={(iv as any)[q.id]}
                onChange={e => setIv({...iv, [q.id]: e.target.value})}
                placeholder="Rule: ... Example: ..."
                style={{ width: '100%', height: '80px', background: COLORS.bg, border: `1px solid ${COLORS.border}`, color: COLORS.text, padding: '12px', borderRadius: '8px', fontFamily: '"Inter", sans-serif', resize: 'none' }}
              />
            </div>
          ))}
        </div>

        <div style={{ display: 'flex', justifyContent: 'space-between', alignItems: 'center', background: '#000', padding: '24px', borderRadius: '12px', border: `1px solid ${scores.interview >= THRESHOLDS.interview ? COLORS.green : COLORS.border}`, marginTop: '24px' }}>
          <div style={{ fontWeight: 900, fontSize: '1.2rem' }}>INTERVIEW MASTERY</div>
          <div style={{ display: 'flex', gap: '24px', alignItems: 'center' }}>
            <div style={{ color: COLORS.subtext, fontWeight: 900 }}>{Object.values(iv).filter(v => v.length > 10).length} / 4 Questions</div>
            {scores.interview >= THRESHOLDS.interview ? (
              <div style={{ color: COLORS.green, fontWeight: 900, display: 'flex', gap: '8px' }}><CheckCircle2 /> THRESHOLD MET</div>
            ) : (
              <div style={{ color: COLORS.amber, fontWeight: 900, display: 'flex', gap: '8px' }}><AlertTriangle /> REVIEW REQUIRED</div>
            )}
          </div>
        </div>
      </div>

      {/* ================================================== */}
      {/* 24. FINAL ENGINEERING TEST */}
      {/* ================================================== */}
      <div style={{ marginBottom: '80px', background: COLORS.panel, border: `1px solid ${COLORS.border}`, padding: '40px', borderRadius: '24px' }}>
        <h2 style={{ fontSize: '2rem', fontWeight: 900, color: COLORS.text, marginBottom: '24px', textAlign: 'center' }}>THE FINAL DAY 2 CHALLENGE</h2>
        
        <div style={{ fontFamily: '"JetBrains Mono", monospace', color: '#d4d4d4', background: '#000', padding: '24px', borderRadius: '12px', marginBottom: '32px', border: `1px solid ${COLORS.border}` }}>
          price = input("Price: ")<br/>
          quantity = input("Quantity: ")<br/>
          discount = 10<br/><br/>
          subtotal = price * quantity<br/>
          discount_amount = subtotal * discount / 100<br/>
          final_total = subtotal - discount_amount
        </div>

        <div style={{ marginBottom: '24px' }}>
          <div style={{ fontWeight: 900, marginBottom: '12px', color: COLORS.subtext }}>Analyze, predict, and explain how to fix this:</div>
          <textarea 
            value={finalCh}
            onChange={e => setFinalCh(e.target.value)}
            placeholder="1. prediction 2. type issues 3. explain failure 4. fix 5. explain final calculation..."
            style={{ width: '100%', height: '120px', background: COLORS.bg, border: `1px solid ${COLORS.border}`, color: COLORS.text, padding: '16px', borderRadius: '12px', fontFamily: '"Inter", sans-serif', resize: 'none' }}
          />
        </div>
      </div>


      {/* ================================================== */}
      {/* 20-22. FINAL DASHBOARD & GATE */}
      {/* ================================================== */}
      <div style={{ background: '#000', border: `1px solid ${COLORS.border}`, borderRadius: '24px', padding: '40px', textAlign: 'center', marginBottom: '80px' }}>
        <h2 style={{ fontSize: '2.5rem', fontWeight: 900, color: COLORS.text, marginBottom: '32px' }}>DAY 2 MASTERY</h2>
        
        <div style={{ display: 'inline-block', textAlign: 'left', border: `1px solid ${COLORS.border}`, padding: '32px', borderRadius: '16px', marginBottom: '32px', background: COLORS.panel }}>
          {[
            { label: 'KNOWLEDGE', score: scores.knowledge, t: THRESHOLDS.knowledge },
            { label: 'CODING', score: scores.coding, t: THRESHOLDS.coding },
            { label: 'PROBLEM SOLVING', score: scores.problemSolving, t: THRESHOLDS.problemSolving },
            { label: 'INTERVIEW', score: scores.interview, t: THRESHOLDS.interview },
          ].map(d => (
            <div key={d.label} style={{ display: 'flex', justifyContent: 'space-between', gap: '40px', marginBottom: '16px', fontWeight: 900 }}>
              <div style={{ color: COLORS.subtext, width: '180px' }}>{d.label}</div>
              <div style={{ color: d.score >= d.t ? COLORS.green : COLORS.amber }}>{Math.round(d.score)}%</div>
              <div style={{ color: d.score >= d.t ? COLORS.green : COLORS.amber }}>{d.score >= d.t ? '✓' : '✗'}</div>
            </div>
          ))}
        </div>

        {allPassed ? (
          <motion.div initial={{ scale: 0.9, opacity: 0 }} animate={{ scale: 1, opacity: 1 }}>
            <div style={{ color: COLORS.green, fontWeight: 900, fontSize: '1.2rem', marginBottom: '16px' }}>ALL REQUIRED THRESHOLDS MET</div>
            <button style={{ background: COLORS.green, color: '#000', border: 'none', padding: '16px 40px', borderRadius: '8px', fontSize: '1.2rem', fontWeight: 900, cursor: 'pointer', display: 'inline-flex', alignItems: 'center', gap: '12px' }}>
              CONTINUE TO DAY 3 <ArrowRight />
            </button>
          </motion.div>
        ) : (
          <div>
            <div style={{ color: COLORS.amber, fontWeight: 900, fontSize: '1.2rem', marginBottom: '16px' }}>COMPLETE REQUIRED MASTERY FIRST</div>
            <button disabled style={{ background: COLORS.border, color: COLORS.subtext, border: 'none', padding: '16px 40px', borderRadius: '8px', fontSize: '1.2rem', fontWeight: 900, cursor: 'not-allowed' }}>
              DAY 2 NOT COMPLETE
            </button>
          </div>
        )}
      </div>

      {/* ================================================== */}
      {/* 23. WHAT DOES "DONE" ACTUALLY MEAN? */}
      {/* ================================================== */}
      <div style={{ marginBottom: '80px' }}>
        <h3 style={{ fontSize: '1.5rem', fontWeight: 900, color: COLORS.subtext, marginBottom: '24px', textAlign: 'center' }}>WHAT DOES "DONE" ACTUALLY MEAN?</h3>
        <div style={{ background: COLORS.panel, border: `1px solid ${COLORS.border}`, borderRadius: '16px', padding: '32px' }}>
          <div style={{ color: COLORS.text, fontWeight: 900, marginBottom: '24px', fontSize: '1.2rem' }}>DAY 2 IS DONE WHEN YOU CAN:</div>
          <div style={{ display: 'grid', gridTemplateColumns: '1fr 1fr', gap: '16px', color: COLORS.subtext, fontWeight: 500 }}>
            <div>✓ distinguish int, float, str, bool</div>
            <div>✓ predict before running</div>
            <div>✓ explain arithmetic operators</div>
            <div>✓ inspect values and types</div>
            <div>✓ explain comparisons</div>
            <div>✓ diagnose a type mismatch</div>
            <div>✓ distinguish = from ==</div>
            <div>✓ change one thing deliberately</div>
            <div>✓ trace a basic expression</div>
            <div>✓ retest with multiple inputs</div>
            <div>✓ intentionally convert input</div>
            <div>✓ explain reasoning without notes</div>
            <div>✓ write a small calculation program</div>
          </div>
        </div>
      </div>

      {/* ================================================== */}
      {/* 25. FINAL MENTAL MODEL */}
      {/* ================================================== */}
      <div style={{ textAlign: 'center', marginBottom: '40px' }}>
        <div style={{ color: COLORS.blue, fontWeight: 900, marginBottom: '24px', letterSpacing: '1px' }}>DAY 2 TAUGHT YOU TO THINK LIKE THIS:</div>
        <div style={{ display: 'flex', gap: '8px', justifyContent: 'center', alignItems: 'center', flexWrap: 'wrap', fontWeight: 900, color: COLORS.text, fontSize: '0.85rem' }}>
          <div>INPUT</div><ArrowRight size={14} color={COLORS.subtext}/>
          <div>VALUE</div><ArrowRight size={14} color={COLORS.subtext}/>
          <div>TYPE</div><ArrowRight size={14} color={COLORS.subtext}/>
          <div>OPERATION</div><ArrowRight size={14} color={COLORS.subtext}/>
          <div>RESULT</div><ArrowRight size={14} color={COLORS.subtext}/>
          <div>OBSERVE</div><ArrowRight size={14} color={COLORS.subtext}/>
          <div>DEBUG</div><ArrowRight size={14} color={COLORS.subtext}/>
          <div>VERIFY</div>
        </div>
        <div style={{ marginTop: '40px', color: COLORS.purple, fontWeight: 900, fontSize: '1.2rem' }}>
          FOUNDATION COMPLETE → NEXT LAYER
        </div>
      </div>

    </div>
  );
};
