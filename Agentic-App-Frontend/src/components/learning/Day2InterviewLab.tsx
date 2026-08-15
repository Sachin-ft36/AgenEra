import React, { useState, useEffect } from 'react';
import { motion, AnimatePresence } from 'framer-motion';
import {
  CheckCircle2, AlertTriangle, ArrowRight, ArrowDown, XCircle, ChevronDown, ChevronRight,
  Terminal, ShieldCheck, Activity, Search, Brain, Zap, Clock, User, UserCircle, Play
} from 'lucide-react';

const COLORS = {
  blue: '#3b82f6', // question / info
  cyan: '#06b6d4', // evidence / code
  green: '#10b981', // success / strong answer
  amber: '#f59e0b', // thinking
  purple: '#a855f7', // framework
  red: '#f43f5e', // gap / weak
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
    <h2 style={{ fontSize: '2rem', fontWeight: 900, margin: 0, color: COLORS.text, letterSpacing: '-0.5px' }}>
      {children}
    </h2>
  </div>
);

type Question = {
  id: string;
  title: string;
  question: string;
  difficulty: 'EASY' | 'MEDIUM' | 'HARD';
  time: number;
  concept: string;
  followUp: string;
  followUpCode?: string;
  ideal: { rule: string, example: string, reason: string, consequence: string };
};

const QUESTIONS: Question[] = [
  {
    id: 'Q01', title: 'int vs float', question: 'What is the difference between an `int` and a `float` in Python?', difficulty: 'EASY', time: 30, concept: 'Numeric Types',
    followUp: 'What type would `22.0` be, and why?',
    followUpCode: '>>> type(22.0)\n<class \'float\'>',
    ideal: { rule: 'int is for whole numbers, float is for numbers with a decimal fraction.', example: '22 is an int, 22.5 is a float.', reason: 'Python stores whole and fractional numbers differently in memory.', consequence: 'Operations mixing int and float will produce a float result.' }
  },
  {
    id: 'Q02', title: '/ vs //', question: 'Explain the difference between `/` and `//`.', difficulty: 'EASY', time: 45, concept: 'Arithmetic Operators',
    followUp: 'What is the result of `17 // 5` and why?',
    followUpCode: '>>> 17 / 5\n3.4\n>>> 17 // 5\n3',
    ideal: { rule: '/ is standard division and returns a float. // is floor division and rounds down to the nearest integer.', example: '5 / 2 gives 2.5, but 5 // 2 gives 2.', reason: 'Different use cases require exact fractional results vs whole number bounds.', consequence: 'Using // guarantees an integer-like numeric value, stripping the remainder.' }
  },
  {
    id: 'Q03', title: 'input() types', question: 'Why does input() usually require conversion for arithmetic?', difficulty: 'MEDIUM', time: 45, concept: 'Type Conversion',
    followUp: 'What happens if you run `"299" * 2`?',
    followUpCode: '>>> "299" * 2\n"299299"',
    ideal: { rule: 'input() always returns text (str), regardless of what the user types.', example: 'If a user types 5, input() returns "5", not 5.', reason: 'The terminal reads keystrokes as characters, not mathematical values.', consequence: 'Without conversion (like int() or float()), arithmetic operators will perform string operations (like repetition) instead of math.' }
  }
];

export const Day2InterviewLab = () => {

  // Dashboard / Routing state
  const [activeQ, setActiveQ] = useState<Question | null>(null);

  // Interview Engine State
  const [intStage, setIntStage] = useState<'IDLE' | 'THINK' | 'ANSWER' | 'REVEAL' | 'FOLLOWUP' | 'DONE'>('IDLE');
  const [timeLeft, setTimeLeft] = useState(20);

  const [ansRule, setAnsRule] = useState('');
  const [ansEx, setAnsEx] = useState('');
  const [ansRea, setAnsRea] = useState('');
  const [ansCon, setAnsCon] = useState('');

  // Rapid Fire State
  const [rfIndex, setRfIndex] = useState(0);
  const [rfActive, setRfActive] = useState(false);
  const [rfFinished, setRfFinished] = useState(false);

  useEffect(() => {
    let timer: ReturnType<typeof setTimeout>;
    if (intStage === 'THINK' && timeLeft > 0) {
      timer = setTimeout(() => setTimeLeft(prev => prev - 1), 1000);
    } else if (intStage === 'THINK' && timeLeft === 0) {
      setIntStage('ANSWER');
    }
    return () => clearTimeout(timer);
  }, [intStage, timeLeft]);

  const startInterview = (q: Question) => {
    setActiveQ(q);
    setIntStage('THINK');
    setTimeLeft(20);
    setAnsRule(''); setAnsEx(''); setAnsRea(''); setAnsCon('');
  };

  const getReadinessScore = () => {
    let score = 0;
    if (ansRule.length > 10) score += 25;
    if (ansEx.length > 5) score += 25;
    if (ansRea.length > 10) score += 25;
    if (ansCon.length > 10) score += 25;
    return score;
  };

  const renderInterviewEngine = () => {
    if (!activeQ) return null;

    return (
      <div style={{ background: COLORS.panel, borderRadius: '24px', border: `1px solid ${COLORS.border}`, overflow: 'hidden' }}>

        {/* INTERVIEW HEADER */}
        <div style={{ display: 'flex', justifyContent: 'space-between', alignItems: 'center', padding: '16px 24px', background: '#111', borderBottom: `1px solid ${COLORS.border}` }}>
          <div style={{ color: COLORS.subtext, fontWeight: 900, letterSpacing: '1px' }}>INTERVIEW IN PROGRESS</div>
          <button onClick={() => setActiveQ(null)} style={{ background: 'transparent', border: 'none', color: COLORS.subtext, cursor: 'pointer', display: 'flex', alignItems: 'center', gap: '8px', fontWeight: 800 }}>
            <XCircle size={18} /> EXIT
          </button>
        </div>

        {/* CHAT AREA */}
        <div style={{ padding: '40px' }}>

          {/* Interviewer Asks */}
          <div style={{ display: 'flex', gap: '16px', marginBottom: '40px' }}>
            <div style={{ width: '48px', height: '48px', borderRadius: '50%', background: 'rgba(59,130,246,0.1)', display: 'flex', alignItems: 'center', justifyContent: 'center', color: COLORS.blue }}>
              <UserCircle size={32} />
            </div>
            <div style={{ flex: 1 }}>
              <div style={{ color: COLORS.subtext, fontSize: '0.8rem', fontWeight: 900, marginBottom: '8px', letterSpacing: '1px' }}>INTERVIEWER</div>
              <div style={{ background: COLORS.bg, padding: '20px', borderRadius: '0 16px 16px 16px', border: `1px solid ${COLORS.border}`, color: COLORS.text, fontSize: '1.2rem', lineHeight: 1.6 }}>
                "{activeQ.question}"
              </div>
            </div>
          </div>

          {/* THINK PHASE */}
          {intStage === 'THINK' && (
            <motion.div initial={{ opacity: 0, y: 20 }} animate={{ opacity: 1, y: 0 }} style={{ display: 'flex', flexDirection: 'column', alignItems: 'flex-end', gap: '16px' }}>
              <div style={{ display: 'flex', alignItems: 'center', gap: '12px', color: COLORS.amber, fontWeight: 900, fontSize: '1.2rem' }}>
                <Clock /> THINK: {timeLeft}s
              </div>
              <div style={{ display: 'flex', gap: '12px' }}>
                <button onClick={() => setIntStage('ANSWER')} style={{ background: COLORS.bg, color: COLORS.text, border: `1px solid ${COLORS.border}`, padding: '12px 24px', borderRadius: '8px', fontWeight: 900, cursor: 'pointer' }}>
                  START ANSWERING
                </button>
              </div>
            </motion.div>
          )}

          {/* ANSWER PHASE */}
          {intStage === 'ANSWER' && (
            <motion.div initial={{ opacity: 0, y: 20 }} animate={{ opacity: 1, y: 0 }} style={{ display: 'flex', gap: '16px', justifyContent: 'flex-end' }}>
              <div style={{ width: '80%', display: 'flex', flexDirection: 'column', gap: '8px' }}>
                <div style={{ textAlign: 'right', color: COLORS.subtext, fontSize: '0.8rem', fontWeight: 900, letterSpacing: '1px' }}>YOU</div>
                <div style={{ background: 'rgba(168,85,247,0.05)', padding: '24px', borderRadius: '16px 0 16px 16px', border: `1px solid rgba(168,85,247,0.2)` }}>

                  <div style={{ marginBottom: '20px' }}>
                    <div style={{ fontSize: '0.8rem', fontWeight: 900, color: COLORS.purple, marginBottom: '8px' }}>01 RULE (What is it?)</div>
                    <textarea value={ansRule} onChange={e => setAnsRule(e.target.value)} placeholder="State the core rule clearly..." style={{ width: '100%', height: '60px', background: COLORS.bg, border: `1px solid ${COLORS.border}`, color: COLORS.text, padding: '12px', borderRadius: '8px', fontFamily: '"Inter", sans-serif', resize: 'none' }} />
                  </div>

                  <div style={{ marginBottom: '20px' }}>
                    <div style={{ fontSize: '0.8rem', fontWeight: 900, color: COLORS.purple, marginBottom: '8px' }}>02 EXAMPLE (What does it look like?)</div>
                    <textarea value={ansEx} onChange={e => setAnsEx(e.target.value)} placeholder="For example..." style={{ width: '100%', height: '60px', background: COLORS.bg, border: `1px solid ${COLORS.border}`, color: COLORS.text, padding: '12px', borderRadius: '8px', fontFamily: '"Inter", sans-serif', resize: 'none' }} />
                  </div>

                  <div style={{ marginBottom: '20px' }}>
                    <div style={{ fontSize: '0.8rem', fontWeight: 900, color: COLORS.purple, marginBottom: '8px' }}>03 REASON (Why does Python behave this way?)</div>
                    <textarea value={ansRea} onChange={e => setAnsRea(e.target.value)} placeholder="Because Python..." style={{ width: '100%', height: '60px', background: COLORS.bg, border: `1px solid ${COLORS.border}`, color: COLORS.text, padding: '12px', borderRadius: '8px', fontFamily: '"Inter", sans-serif', resize: 'none' }} />
                  </div>

                  <div style={{ marginBottom: '20px' }}>
                    <div style={{ fontSize: '0.8rem', fontWeight: 900, color: COLORS.purple, marginBottom: '8px' }}>04 CONSEQUENCE (What happens because of it?)</div>
                    <textarea value={ansCon} onChange={e => setAnsCon(e.target.value)} placeholder="As a result..." style={{ width: '100%', height: '60px', background: COLORS.bg, border: `1px solid ${COLORS.border}`, color: COLORS.text, padding: '12px', borderRadius: '8px', fontFamily: '"Inter", sans-serif', resize: 'none' }} />
                  </div>

                  <button onClick={() => setIntStage('REVEAL')} style={{ width: '100%', background: COLORS.purple, color: '#fff', padding: '16px', border: 'none', borderRadius: '8px', fontWeight: 900, fontSize: '1.1rem', cursor: 'pointer' }}>
                    SUBMIT ANSWER
                  </button>
                </div>
              </div>
              <div style={{ width: '48px', height: '48px', borderRadius: '50%', background: 'rgba(168,85,247,0.1)', display: 'flex', alignItems: 'center', justifyContent: 'center', color: COLORS.purple }}>
                <User size={32} />
              </div>
            </motion.div>
          )}

          {/* REVEAL & SCORE PHASE */}
          {(intStage === 'REVEAL' || intStage === 'FOLLOWUP' || intStage === 'DONE') && (
            <motion.div initial={{ opacity: 0, y: 20 }} animate={{ opacity: 1, y: 0 }}>

              <div style={{ display: 'flex', gap: '24px', flexWrap: 'wrap', marginBottom: '40px' }}>
                <div style={{ flex: 1, background: COLORS.bg, borderRadius: '16px', border: `1px solid ${COLORS.border}`, padding: '24px' }}>
                  <div style={{ color: COLORS.subtext, fontWeight: 900, marginBottom: '16px' }}>YOUR ANSWER</div>
                  <div style={{ fontSize: '0.9rem', color: COLORS.subtext, marginBottom: '4px' }}>Rule:</div>
                  <div style={{ color: COLORS.text, marginBottom: '12px' }}>{ansRule || '—'}</div>
                  <div style={{ fontSize: '0.9rem', color: COLORS.subtext, marginBottom: '4px' }}>Example:</div>
                  <div style={{ color: COLORS.text, marginBottom: '12px' }}>{ansEx || '—'}</div>
                  <div style={{ fontSize: '0.9rem', color: COLORS.subtext, marginBottom: '4px' }}>Reason:</div>
                  <div style={{ color: COLORS.text, marginBottom: '12px' }}>{ansRea || '—'}</div>
                  <div style={{ fontSize: '0.9rem', color: COLORS.subtext, marginBottom: '4px' }}>Consequence:</div>
                  <div style={{ color: COLORS.text }}>{ansCon || '—'}</div>
                </div>

                <div style={{ flex: 1, background: 'rgba(16,185,129,0.05)', borderRadius: '16px', border: `1px solid rgba(16,185,129,0.2)`, padding: '24px' }}>
                  <div style={{ color: COLORS.green, fontWeight: 900, marginBottom: '16px' }}>STRONG INTERVIEW ANSWER</div>
                  <div style={{ fontSize: '0.9rem', color: COLORS.green, marginBottom: '4px' }}>Rule:</div>
                  <div style={{ color: COLORS.text, marginBottom: '12px' }}>{activeQ.ideal.rule}</div>
                  <div style={{ fontSize: '0.9rem', color: COLORS.green, marginBottom: '4px' }}>Example:</div>
                  <div style={{ color: COLORS.text, marginBottom: '12px' }}>{activeQ.ideal.example}</div>
                  <div style={{ fontSize: '0.9rem', color: COLORS.green, marginBottom: '4px' }}>Reason:</div>
                  <div style={{ color: COLORS.text, marginBottom: '12px' }}>{activeQ.ideal.reason}</div>
                  <div style={{ fontSize: '0.9rem', color: COLORS.green, marginBottom: '4px' }}>Consequence:</div>
                  <div style={{ color: COLORS.text }}>{activeQ.ideal.consequence}</div>
                </div>
              </div>

              <div style={{ background: COLORS.bg, padding: '24px', borderRadius: '16px', border: `1px solid ${COLORS.border}`, display: 'flex', alignItems: 'center', justifyContent: 'space-between', marginBottom: '40px' }}>
                <div>
                  <div style={{ color: COLORS.subtext, fontWeight: 900, letterSpacing: '1px', marginBottom: '8px' }}>ANSWER READINESS SCORE</div>
                  <div style={{ fontSize: '2rem', fontWeight: 900, color: getReadinessScore() > 70 ? COLORS.green : COLORS.amber }}>{getReadinessScore()}%</div>
                </div>
                {intStage === 'REVEAL' && (
                  <button onClick={() => setIntStage('FOLLOWUP')} style={{ background: COLORS.blue, color: '#fff', padding: '12px 24px', border: 'none', borderRadius: '8px', fontWeight: 900, cursor: 'pointer', display: 'flex', alignItems: 'center', gap: '8px' }}>
                    CONTINUE TO FOLLOW-UP <ArrowRight />
                  </button>
                )}
              </div>

            </motion.div>
          )}

          {/* FOLLOW-UP PHASE */}
          {(intStage === 'FOLLOWUP' || intStage === 'DONE') && (
            <motion.div initial={{ opacity: 0, y: 20 }} animate={{ opacity: 1, y: 0 }}>
              <div style={{ display: 'flex', gap: '16px', marginBottom: '40px' }}>
                <div style={{ width: '48px', height: '48px', borderRadius: '50%', background: 'rgba(59,130,246,0.1)', display: 'flex', alignItems: 'center', justifyContent: 'center', color: COLORS.blue }}>
                  <UserCircle size={32} />
                </div>
                <div style={{ flex: 1 }}>
                  <div style={{ color: COLORS.subtext, fontSize: '0.8rem', fontWeight: 900, marginBottom: '8px', letterSpacing: '1px' }}>INTERVIEWER FOLLOW-UP</div>
                  <div style={{ background: COLORS.bg, padding: '20px', borderRadius: '0 16px 16px 16px', border: `1px solid ${COLORS.border}`, color: COLORS.text, fontSize: '1.2rem', lineHeight: 1.6, marginBottom: '16px' }}>
                    "{activeQ.followUp}"
                  </div>
                  {activeQ.followUpCode && (
                    <div style={{ background: '#000', padding: '16px', borderRadius: '12px', border: `1px solid ${COLORS.border}`, fontFamily: '"JetBrains Mono", monospace', fontSize: '0.9rem', color: '#e2e8f0', whiteSpace: 'pre-wrap' }}>
                      {activeQ.followUpCode}
                    </div>
                  )}
                </div>
              </div>

              {intStage === 'FOLLOWUP' && (
                <div style={{ display: 'flex', justifyContent: 'flex-end' }}>
                  <button onClick={() => setIntStage('DONE')} style={{ background: COLORS.green, color: '#000', padding: '12px 24px', border: 'none', borderRadius: '8px', fontWeight: 900, cursor: 'pointer', display: 'flex', alignItems: 'center', gap: '8px' }}>
                    <CheckCircle2 /> COMPLETE QUESTION
                  </button>
                </div>
              )}

              {intStage === 'DONE' && (
                <div style={{ display: 'flex', justifyContent: 'center', marginTop: '40px' }}>
                  <button onClick={() => setActiveQ(null)} style={{ background: COLORS.panel, color: COLORS.text, padding: '16px 32px', border: `1px solid ${COLORS.border}`, borderRadius: '8px', fontWeight: 900, cursor: 'pointer', display: 'flex', alignItems: 'center', gap: '8px' }}>
                    RETURN TO DASHBOARD
                  </button>
                </div>
              )}
            </motion.div>
          )}

        </div>
      </div>
    );
  };

  const renderRapidFire = () => {
    const rfq = [
      { q: 'Type of `22`?', a: 'int' },
      { q: 'Type of `22.5`?', a: 'float' },
      { q: 'Type of `"22"`?', a: 'str' },
      { q: 'Result of `17 // 5`?', a: '3' },
      { q: 'What does `==` produce?', a: 'bool (True/False)' },
    ];

    if (rfFinished) {
      return (
        <div style={{ background: 'rgba(16,185,129,0.05)', padding: '40px', borderRadius: '24px', border: `1px solid rgba(16,185,129,0.2)`, textAlign: 'center' }}>
          <Zap size={48} color={COLORS.green} style={{ marginBottom: '24px' }} />
          <h2 style={{ fontSize: '2rem', color: COLORS.green, fontWeight: 900, margin: 0, marginBottom: '16px' }}>RAPID FIRE COMPLETE</h2>
          <p style={{ color: COLORS.text, fontSize: '1.2rem' }}>You have demonstrated quick recall of Day 2 concepts.</p>
          <button onClick={() => setRfActive(false)} style={{ marginTop: '24px', background: COLORS.bg, color: COLORS.text, border: `1px solid ${COLORS.border}`, padding: '12px 24px', borderRadius: '8px', fontWeight: 900, cursor: 'pointer' }}>
            CLOSE
          </button>
        </div>
      );
    }

    return (
      <div style={{ background: COLORS.panel, padding: '40px', borderRadius: '24px', border: `1px solid ${COLORS.border}`, textAlign: 'center' }}>
        <div style={{ color: COLORS.amber, fontWeight: 900, letterSpacing: '2px', marginBottom: '8px' }}><Zap size={20} style={{ display: 'inline', verticalAlign: 'middle' }} /> RAPID FIRE ROUND</div>
        <div style={{ color: COLORS.subtext, marginBottom: '40px' }}>Question {rfIndex + 1} of 5</div>

        <div style={{ fontSize: '2rem', fontFamily: '"JetBrains Mono", monospace', fontWeight: 900, color: COLORS.text, marginBottom: '40px' }}>
          {rfq[rfIndex].q}
        </div>

        <button onClick={() => {
          if (rfIndex < 4) setRfIndex(prev => prev + 1);
          else setRfFinished(true);
        }} style={{ background: COLORS.amber, color: '#000', padding: '16px 40px', border: 'none', borderRadius: '30px', fontWeight: 900, fontSize: '1.2rem', cursor: 'pointer' }}>
          REVEAL & NEXT
        </button>
      </div>
    );
  };


  return (
    <div style={{ maxWidth: '1000px', margin: '0 auto', fontFamily: '"Inter", sans-serif', color: COLORS.text, paddingBottom: '120px', zoom: 0.9 }}>

      {/* 1. SECTION HERO */}
      <div style={{ textAlign: 'center', marginBottom: '40px', paddingTop: '20px' }}>
        <div style={{ color: COLORS.subtext, fontSize: '0.85rem', fontWeight: 900, letterSpacing: '2px', marginBottom: '16px', textTransform: 'uppercase' }}>
          SECTION 09
        </div>
        <h1 style={{ fontSize: '3rem', fontWeight: 900, letterSpacing: '-1.5px', marginTop: 0, marginBottom: '24px', color: '#f8fafc', lineHeight: 1.1 }}>
          Explain Python Like an <span style={{ color: COLORS.purple }}>Engineer</span>
        </h1>
        <p style={{ fontSize: '1.25rem', color: COLORS.subtext, fontStyle: 'italic', maxWidth: '650px', margin: '0 auto', fontWeight: 500, marginBottom: '24px' }}>
          "An interviewer is not only checking whether you know the answer. They are checking whether you understand why."
        </p>
        <p style={{ fontSize: '1.1rem', color: COLORS.text, maxWidth: '700px', margin: '0 auto', lineHeight: 1.6, marginBottom: '40px' }}>
          Today you will practice turning Python concepts into short, structured interview answers.
        </p>

        {/* Hero Pipeline */}
        <div style={{ display: 'flex', justifyContent: 'center', gap: '8px', flexWrap: 'wrap', opacity: 0.8 }}>
          {["QUESTION", "THINK", "ANSWER", "EXAMPLE", "WHY?", "FOLLOW-UP", "CONFIDENCE"].map((st, i, arr) => (
            <React.Fragment key={st}>
              <div style={{ background: COLORS.panel, padding: '8px 16px', borderRadius: '8px', border: `1px solid ${COLORS.border}`, fontSize: '0.8rem', fontWeight: 900, letterSpacing: '1px', color: st === 'CONFIDENCE' ? COLORS.green : COLORS.subtext }}>
                {st}
              </div>
              {i < arr.length - 1 && <ArrowRight size={16} color={COLORS.subtext} style={{ alignSelf: 'center' }} />}
            </React.Fragment>
          ))}
        </div>
      </div>

      {!activeQ && !rfActive && (
        <>
          {/* 13. COACHING PANELS */}
          <div style={{ display: 'flex', gap: '40px', flexWrap: 'wrap', marginBottom: '80px' }}>
            <div style={{ flex: 1, background: 'rgba(244,63,94,0.05)', borderRadius: '16px', border: `1px solid rgba(244,63,94,0.2)`, padding: '30px' }}>
              <div style={{ color: COLORS.red, fontWeight: 900, letterSpacing: '1px', marginBottom: '24px' }}>AVOID WEAK ANSWERS</div>
              <div style={{ display: 'flex', flexDirection: 'column', gap: '16px' }}>
                <div style={{ display: 'flex', gap: '12px', color: COLORS.subtext }}>❌ "Because that's how Python works."</div>
                <div style={{ display: 'flex', gap: '12px', color: COLORS.subtext }}>❌ "I just remember it."</div>
                <div style={{ display: 'flex', gap: '12px', color: COLORS.subtext }}>❌ "// means division."</div>
              </div>
            </div>

            <div style={{ flex: 1.5, background: 'rgba(16,185,129,0.05)', borderRadius: '16px', border: `1px solid rgba(16,185,129,0.2)`, padding: '30px' }}>
              <div style={{ color: COLORS.green, fontWeight: 900, letterSpacing: '1px', marginBottom: '24px' }}>SAY THIS INSTEAD (TRANSFORMATIONS)</div>

              <div style={{ display: 'flex', flexDirection: 'column', gap: '12px' }}>
                <div style={{ display: 'flex', alignItems: 'center', gap: '12px', fontSize: '0.9rem' }}>
                  <div style={{ color: COLORS.red, width: '60px' }}>WEAK:</div>
                  <div style={{ color: COLORS.subtext, fontStyle: 'italic' }}>"int is a number."</div>
                </div>
                <div style={{ display: 'flex', alignItems: 'center', gap: '12px', fontSize: '0.9rem' }}>
                  <div style={{ color: COLORS.amber, width: '60px' }}>BETTER:</div>
                  <div style={{ color: COLORS.text }}>"An int represents whole-number values such as 22."</div>
                </div>
                <div style={{ display: 'flex', alignItems: 'center', gap: '12px', fontSize: '0.9rem' }}>
                  <div style={{ color: COLORS.green, width: '60px', fontWeight: 900 }}>STRONG:</div>
                  <div style={{ color: COLORS.text, fontWeight: 800 }}>"An int represents whole numbers without a fractional component. For example, 22 is an int, while 22.5 is a float."</div>
                </div>
              </div>
            </div>
          </div>

          {/* 7. INTERVIEW FRAMEWORK */}
          <SectionTitle badge="QUICK FRAMEWORK">Structure Your Answer</SectionTitle>
          <div style={{ background: COLORS.panel, borderRadius: '24px', border: `1px solid ${COLORS.border}`, padding: '40px', marginBottom: '80px', display: 'flex', gap: '16px', flexWrap: 'wrap' }}>
            <div style={{ flex: 1, minWidth: '200px', background: COLORS.bg, padding: '24px', borderRadius: '12px', border: `1px solid ${COLORS.purple}` }}>
              <div style={{ color: COLORS.purple, fontWeight: 900, marginBottom: '8px' }}>01 RULE</div>
              <div style={{ color: COLORS.subtext, fontStyle: 'italic', marginBottom: '16px' }}>"What is it?"</div>
              <div style={{ color: COLORS.text, fontSize: '0.9rem' }}>e.g., input() returns text.</div>
            </div>
            <div style={{ flex: 1, minWidth: '200px', background: COLORS.bg, padding: '24px', borderRadius: '12px', border: `1px solid ${COLORS.border}` }}>
              <div style={{ color: COLORS.text, fontWeight: 900, marginBottom: '8px' }}>02 EXAMPLE</div>
              <div style={{ color: COLORS.subtext, fontStyle: 'italic', marginBottom: '16px' }}>"What does it look like?"</div>
              <div style={{ color: COLORS.text, fontSize: '0.9rem' }}>e.g., input("Age:") → "22"</div>
            </div>
            <div style={{ flex: 1, minWidth: '200px', background: COLORS.bg, padding: '24px', borderRadius: '12px', border: `1px solid ${COLORS.border}` }}>
              <div style={{ color: COLORS.text, fontWeight: 900, marginBottom: '8px' }}>03 REASON</div>
              <div style={{ color: COLORS.subtext, fontStyle: 'italic', marginBottom: '16px' }}>"Why does Python behave this way?"</div>
              <div style={{ color: COLORS.text, fontSize: '0.9rem' }}>e.g., User input arrives via terminal as string characters.</div>
            </div>
            <div style={{ flex: 1, minWidth: '200px', background: COLORS.bg, padding: '24px', borderRadius: '12px', border: `1px solid ${COLORS.border}` }}>
              <div style={{ color: COLORS.text, fontWeight: 900, marginBottom: '8px' }}>04 CONSEQUENCE</div>
              <div style={{ color: COLORS.subtext, fontStyle: 'italic', marginBottom: '16px' }}>"What happens because of it?"</div>
              <div style={{ color: COLORS.text, fontSize: '0.9rem' }}>e.g., You must convert it before doing numeric arithmetic.</div>
            </div>
          </div>

          {/* 8. QUESTION SET */}
          <div style={{ display: 'flex', justifyContent: 'space-between', alignItems: 'flex-end', marginBottom: '30px' }}>
            <SectionTitle badge="PRACTICE">Mock Interview Setup</SectionTitle>
            <button onClick={() => setRfActive(true)} style={{ background: 'transparent', border: `2px solid ${COLORS.amber}`, color: COLORS.amber, padding: '12px 24px', borderRadius: '8px', fontWeight: 900, cursor: 'pointer', display: 'flex', alignItems: 'center', gap: '8px' }}>
              <Zap size={18} /> RAPID FIRE
            </button>
          </div>

          <div style={{ display: 'grid', gridTemplateColumns: 'repeat(auto-fit, minmax(300px, 1fr))', gap: '24px', marginBottom: '80px' }}>
            {QUESTIONS.map((q, i) => (
              <div key={q.id} style={{ background: COLORS.panel, borderRadius: '16px', border: `1px solid ${COLORS.border}`, padding: '24px', display: 'flex', flexDirection: 'column' }}>
                <div style={{ display: 'flex', justifyContent: 'space-between', marginBottom: '16px' }}>
                  <div style={{ color: COLORS.subtext, fontSize: '0.8rem', fontWeight: 900 }}>QUESTION {String(i + 1).padStart(2, '0')}</div>
                  <div style={{ color: COLORS.blue, fontSize: '0.8rem', fontWeight: 900 }}>{q.difficulty}</div>
                </div>
                <div style={{ fontFamily: '"JetBrains Mono", monospace', fontSize: '1.2rem', fontWeight: 900, color: COLORS.text, marginBottom: '16px' }}>
                  {q.title}
                </div>
                <div style={{ display: 'flex', gap: '16px', color: COLORS.subtext, fontSize: '0.8rem', marginBottom: '24px' }}>
                  <span style={{ display: 'flex', alignItems: 'center', gap: '4px' }}><Clock size={14} /> {q.time}s</span>
                  <span style={{ display: 'flex', alignItems: 'center', gap: '4px' }}><Brain size={14} /> {q.concept}</span>
                </div>
                <div style={{ marginTop: 'auto' }}>
                  <button onClick={() => startInterview(q)} style={{ width: '100%', background: COLORS.bg, border: `1px solid ${COLORS.border}`, color: COLORS.text, padding: '12px', borderRadius: '8px', fontWeight: 900, cursor: 'pointer', display: 'flex', alignItems: 'center', justifyContent: 'center', gap: '8px' }}>
                    <Play size={16} fill={COLORS.text} /> START MOCK
                  </button>
                </div>
              </div>
            ))}

            {/* Locked placehloders for visual layout */}
            {[4, 5, 6].map(i => (
              <div key={i} style={{ background: COLORS.bg, borderRadius: '16px', border: `1px dashed ${COLORS.border}`, padding: '24px', display: 'flex', alignItems: 'center', justifyContent: 'center', opacity: 0.5 }}>
                <div style={{ color: COLORS.subtext, fontWeight: 900 }}>MORE UNLOCKED LATER</div>
              </div>
            ))}
          </div>

          {/* 21. INTERVIEW SCORECARD */}
          <SectionTitle badge="CHECKPOINT">Day 2 Interview Scorecard</SectionTitle>
          <div style={{ background: 'linear-gradient(135deg, rgba(16,185,129,0.05) 0%, rgba(6,182,212,0.05) 100%)', borderRadius: '24px', border: `1px solid ${COLORS.green}`, padding: '40px', textAlign: 'center', marginBottom: '80px' }}>
            <ShieldCheck size={48} color={COLORS.green} style={{ marginBottom: '24px' }} />
            <h3 style={{ fontSize: '1.5rem', fontWeight: 900, color: COLORS.text, marginBottom: '32px' }}>INTERVIEW READY FOR DAY 2 CONCEPTS</h3>
            <div style={{ display: 'flex', justifyContent: 'center', gap: '40px', flexWrap: 'wrap', maxWidth: '600px', margin: '0 auto' }}>
              <div style={{ display: 'flex', gap: '12px', color: COLORS.text, fontWeight: 800 }}><CheckCircle2 color={COLORS.green} /> Concept Understanding</div>
              <div style={{ display: 'flex', gap: '12px', color: COLORS.text, fontWeight: 800 }}><CheckCircle2 color={COLORS.green} /> Technical Accuracy</div>
              <div style={{ display: 'flex', gap: '12px', color: COLORS.text, fontWeight: 800 }}><CheckCircle2 color={COLORS.green} /> Example Quality</div>
              <div style={{ display: 'flex', gap: '12px', color: COLORS.text, fontWeight: 800 }}><CheckCircle2 color={COLORS.green} /> Reasoning</div>
            </div>
          </div>

          <div style={{ textAlign: 'center', color: COLORS.subtext, fontSize: '1.2rem', fontWeight: 900 }}>
            DON'T MEMORIZE THE ANSWER. <span style={{ color: COLORS.text }}>UNDERSTAND THE BEHAVIOR.</span>
          </div>

        </>
      )}

      {activeQ && renderInterviewEngine()}
      {rfActive && renderRapidFire()}

    </div>
  );
};
