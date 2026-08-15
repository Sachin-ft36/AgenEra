import React, { useState, useEffect } from 'react';
import { useLearningStore } from '../../store/useLearningStore';
import { getGroqApiKey, callGroqAI } from '../../services/groqService';
import ReactMarkdown from 'react-markdown';
import remarkGfm from 'remark-gfm';
import rehypeRaw from 'rehype-raw';
import {
  CheckCircle, X as XIcon, ExternalLink, Target,
  Sparkles, Trophy, CheckCircle2,
  Eye, EyeOff, Zap, Copy, Check,
  Bookmark, FileText, SquareTerminal, HelpCircle, Timer
} from 'lucide-react';
import { ProgramFlowDiagram } from './diagrams/ProgramFlowDiagram';
import { ProgramExampleDiagram } from './diagrams/ProgramExampleDiagram';
import { MentalModelCallout } from './diagrams/MentalModelCallout';
import { TreeDiagramBlock } from './diagrams/TreeDiagramBlock';
import { FlowDiagramBlock } from './diagrams/FlowDiagramBlock';
import { MentalModelComputerProgram } from './diagrams/MentalModelComputerProgram';
import { LiveProgramExecution } from './diagrams/LiveProgramExecution';
import { StepByStepInstructions } from './diagrams/StepByStepInstructions';
import { ValuesNamesTypes } from './diagrams/ValuesNamesTypes';
import { GivingValueName, GivingValueNameTakeaway } from './diagrams/GivingValueName';
import { UserTypesSomething } from './diagrams/UserTypesSomething';
import { FirstProgramBuildLab } from './FirstProgramBuildLab';
import { InputBoundaryLab } from './diagrams/InputBoundaryLab';
import { PredictionBeforeRunLab } from './diagrams/PredictionBeforeRunLab';
import { BreakItReadErrorLab } from './BreakItReadErrorLab';
import { DebuggingHabitFlow } from './diagrams/DebuggingHabitFlow';
import { EngineeringLoopSortLab } from './diagrams/EngineeringLoopSortLab';
import { TechnicalAnswerFramework } from './diagrams/TechnicalAnswerFramework';
import { DayMasteryGate } from './DayMasteryGate';
import { WorkspaceSetupLab } from './diagrams/WorkspaceSetupLab';
import { DayOneOrientationLab } from './diagrams/DayOneOrientationLab';
import { WhatIsProgrammingLab } from './diagrams/WhatIsProgrammingLab';
import { ValuesNamesTypesLab } from './diagrams/ValuesNamesTypesLab';
import { DynamicDiagramRenderer } from './diagrams/DynamicDiagramRenderer';
import { ExpressionAnatomyRow, ExpressionEvaluationRow, WhatIsAnExpressionFull } from './diagrams/WhatIsAnExpression';
import { FourCoreTypesBlock } from './diagrams/FourCoreTypesBlock';
import { ExpressionAnatomyBlock } from './diagrams/ExpressionAnatomyBlock';
import { TypeInspectorLab } from './diagrams/TypeInspectorLab';
import { TypeDetectiveLab } from './diagrams/TypeDetectiveLab';
import { ValueTypeOperationResultBlock } from './diagrams/ValueTypeOperationResultBlock';
import { BaselinePredictionExperiment } from './diagrams/BaselinePredictionExperiment';
import { ArithmeticToolkit } from './diagrams/ArithmeticToolkit';
import { PredictCalculatorLab } from './diagrams/PredictCalculatorLab';
import ArithmeticLaboratory from './ArithmeticLaboratory';
import OperatorMeaningLab from './OperatorMeaningLab';
import ExpressionAnatomyLab from './ExpressionAnatomyLab';
import ParenthesesEvaluationLab from './ParenthesesEvaluationLab';
import PredictExpressionLab from './PredictExpressionLab';
import TraceEvaluationLab from './TraceEvaluationLab';
import ComparisonBooleansLab from './ComparisonBooleansLab';
import ComparisonPredictionLab from './ComparisonPredictionLab';
import BreakItEqualsLab from './BreakItEqualsLab';
import BooleanDataLab from './BooleanDataLab';
import TypeConversionLab from './TypeConversionLab';
import ConversionPredictionLab from './ConversionPredictionLab';
import ConversionFailureLab from './ConversionFailureLab';
import SafeNumericInputExperiment from './SafeNumericInputExperiment';
import DiagnoseBeforeChangingCode from './DiagnoseBeforeChangingCode';
import DebugStringNumberBoundary from './DebugStringNumberBoundary';
import DebuggingChecklistMission from './DebuggingChecklistMission';
import FixRetestChangeOneThing from './FixRetestChangeOneThing';

interface DocumentationProps {
  activeTask: any;
}

const InteractiveTerminalBlock: React.FC<{ codeString: string; langLabel: string }> = ({ codeString, langLabel }) => {
  const [copied, setCopied] = useState(false);

  const handleCopy = () => {
    navigator.clipboard.writeText(codeString);
    setCopied(true);
    setTimeout(() => setCopied(false), 1600);
  };

  const handleLoadInStudio = () => {
    window.dispatchEvent(new CustomEvent('LOAD_SQL_QUERY', { detail: { query: codeString } }));
    window.dispatchEvent(new CustomEvent('LOAD_IDE_CODE', { detail: { code: codeString } }));
  };

  return (
    <div style={{ margin: '18px 0', borderRadius: '12px', overflow: 'hidden', border: '1px solid var(--border-color)', boxShadow: '0 1px 3px rgba(0,0,0,0.1)' }}>
      {/* Terminal Header Bar */}
      <div style={{ background: 'var(--bg-card)', padding: '8px 12px', borderBottom: '1px solid var(--border-color)', display: 'flex', alignItems: 'center', justifyContent: 'space-between' }}>
        <div style={{ display: 'flex', alignItems: 'center', gap: '10px' }}>
          <span style={{ fontSize: '0.78rem', fontWeight: 800, color: '#e9d5ff', fontFamily: 'monospace', letterSpacing: '0.8px', display: 'flex', alignItems: 'center', gap: '8px' }}>
            <SquareTerminal size={14} color="#a855f7" /> {langLabel} TERMINAL
          </span>
        </div>

        <div style={{ display: 'flex', alignItems: 'center', gap: '12px' }}>
          <button
            onClick={handleLoadInStudio}
            style={{
              background: 'var(--bg-card)',
              border: 'none',
              color: '#ffffff',
              padding: '6px 16px',
              borderRadius: '8px',
              fontSize: '0.78rem',
              fontWeight: 700,
              cursor: 'pointer',
              display: 'flex',
              alignItems: 'center',
              gap: '6px',
              boxShadow: '0 2px 5px rgba(0,0,0,0.2)',
              transition: 'all 0.2s',
            }}
            onMouseEnter={(e) => {
              e.currentTarget.style.transform = 'translateY(-1px)';
              e.currentTarget.style.boxShadow = '0 2px 5px rgba(0,0,0,0.2)';
            }}
            onMouseLeave={(e) => {
              e.currentTarget.style.transform = 'translateY(0)';
              e.currentTarget.style.boxShadow = '0 2px 5px rgba(0,0,0,0.2)';
            }}
            title="Load code snippet in separate demo tab and auto-run in IDE Studio"
          >
            <Zap size={14} fill="#fff" /> Run in Studio
          </button>

          <button
            onClick={handleCopy}
            style={{
              background: copied ? 'rgba(52, 211, 153, 0.2)' : 'rgba(255,255,255,0.08)',
              border: copied ? '1px solid rgba(52, 211, 153, 0.4)' : '1px solid rgba(255,255,255,0.15)',
              color: copied ? '#34d399' : '#e2e8f0',
              padding: '6px 12px',
              borderRadius: '8px',
              fontSize: '0.75rem',
              fontWeight: 700,
              cursor: 'pointer',
              display: 'flex',
              alignItems: 'center',
              gap: '6px',
              transition: 'all 0.2s ease'
            }}
            onMouseEnter={(e) => {
              if (!copied) e.currentTarget.style.background = 'rgba(255,255,255,0.12)';
            }}
            onMouseLeave={(e) => {
              if (!copied) e.currentTarget.style.background = 'rgba(255,255,255,0.08)';
            }}
          >
            {copied ? <Check size={13} /> : <Copy size={13} />}
            {copied ? 'Copied!' : 'Copy Code'}
          </button>
        </div>
      </div>

      {/* Code Content */}
      <div style={{ background: 'var(--bg-panel)', padding: '20px 24px', overflowX: 'auto' }}>
        <pre style={{ margin: 0, fontFamily: "'Fira Code', Consolas, Monaco, monospace", fontSize: '0.98rem', lineHeight: '1.7', color: '#e2e8f0', fontWeight: 600 }}>
          <code>{codeString}</code>
        </pre>
      </div>
    </div>
  );
};

export const InteractiveQuestionInput: React.FC<{
  taskId?: string;
  questionNode: React.ReactNode;
  questionText: string;
  fullContext?: string;
  isLocked?: boolean;
  onCorrect?: () => void;
}> = ({ taskId, questionNode, questionText, fullContext, isLocked, onCorrect }) => {
  const storageKey = `qState_${taskId}_${encodeURIComponent(questionText).substring(0, 50)}`;

  const [val, setVal] = useState('');
  const [status, setStatus] = useState<'idle' | 'loading' | 'correct' | 'incorrect'>('idle');
  const [feedback, setFeedback] = useState<string | null>(null);
  const [isFocused, setIsFocused] = useState(false);
  const [isCollapsed, setIsCollapsed] = useState(false);
  const [attempts, setAttempts] = useState(0);
  const [isRevealed, setIsRevealed] = useState(false);
  const id = React.useId();

  // Load saved state on mount
  React.useEffect(() => {
    try {
      if (typeof window !== 'undefined' && taskId) {
        const s = localStorage.getItem(storageKey);
        if (s) {
          const parsed = JSON.parse(s);
          if (parsed.val !== undefined) setVal(parsed.val);
          if (parsed.status !== undefined) {
            setStatus(parsed.status);
            if (parsed.status === 'correct') setIsCollapsed(true);
          }
          if (parsed.feedback !== undefined) setFeedback(parsed.feedback);
          if (parsed.attempts !== undefined) setAttempts(parsed.attempts);
          if (parsed.isRevealed !== undefined) setIsRevealed(parsed.isRevealed);
        }
      }
    } catch (e) { }
  }, [taskId, storageKey]);

  React.useEffect(() => {
    try {
      if (taskId) {
        localStorage.setItem(storageKey, JSON.stringify({ val, status, feedback, attempts, isRevealed }));
      }
    } catch (e) { }
  }, [taskId, storageKey, val, status, feedback, attempts, isRevealed]);

  React.useEffect(() => {
    const handleFocus = (e: any) => {
      if (e.detail.id !== id && status === 'correct') {
        setIsCollapsed(true);
      }
    };
    window.addEventListener('QUESTION_FOCUSED', handleFocus);
    return () => window.removeEventListener('QUESTION_FOCUSED', handleFocus);
  }, [id, status]);

  const handleReveal = async () => {
    setStatus('loading');
    const apiKey = getGroqApiKey();
    if (!apiKey) return;
    try {
      const systemPrompt = `You are a helpful tutor. The student has failed to answer the question multiple times and requested the answer. Provide the EXACT, clear, and correct answer to this question so they can read it and type it in. Keep it very concise (1-2 sentences max). Do NOT explain why, just give the exact answer they should type. Start your response exactly with "REVEAL:"`;
      const userPrompt = `Context Snippets:\n"""\n${(fullContext || '').substring(0, 3000)}\n"""\n\nQuestion: "${questionText}"`;
      const res = await callGroqAI(userPrompt, undefined, systemPrompt);
      if (res.trim().toUpperCase().startsWith('REVEAL')) {
        setStatus('incorrect');
        setIsRevealed(true);
        setFeedback(res.replace(/^REVEAL:?\s*/i, ''));
      } else {
        setStatus('incorrect');
        setIsRevealed(true);
        setFeedback(res.trim());
      }
    } catch (e) {
      console.error(e);
      setStatus('incorrect');
    }
  };

  const handleCheck = async () => {
    if (!val.trim()) return;
    setStatus('loading');
    const apiKey = getGroqApiKey();
    if (!apiKey) {
      alert("Please enter a valid Groq API Key first.");
      setStatus('idle');
      return;
    }
    try {
      const systemPrompt = `You are a friendly, encouraging tutor for kids. Evaluate the student's answer based on the provided lesson context. 
CRITICAL RULE: If the student's answer is completely meaningless gibberish, true keyboard smashing (e.g., "asdfgh"), or random characters, start your response exactly with "SPAM:" followed by a firm but friendly warning. Do NOT evaluate it as a real answer. NOTE: A misspelled word, a slightly wrong guess (like "sachinnn" instead of "Sachin"), or a short phrase is NOT spam. Treat those as genuine attempts.
CRITICAL RULE: Be forgiving of typos/grammar. HOWEVER, you MUST BE STRICT about factual correctness. If the student provides a factually WRONG answer (e.g., predicting "rahul" when the actual output is "Sachin"), you MUST mark it as INCORRECT. If the question asks to predict an exact output, they must provide the correct output. If the question asks "why", they must provide the core technical reason.
If the answer is right, start your response exactly with "CORRECT:" followed by brief encouraging praise. THEN, provide a polished, professional way to phrase their answer so they can learn the proper technical terminology. Use **bolding** to highlight the professional terminology.
If the answer is incorrect or incomplete, start your response exactly with "INCORRECT:" followed by a very brief explanation of WHY their logic is flawed. CRITICAL: DO NOT GIVE THEM THE DIRECT ANSWER OR AN EASY HINT. Force them to think and try again. Keep it short. DO NOT include practice challenges or other sections.`;

      const userPrompt = `Context Snippets:\n"""\n${(fullContext || '').substring(0, 3000)}\n"""\n\nQuestion: "${questionText}"\nStudent Answer: "${val}"`;

      const res = await callGroqAI(userPrompt, undefined, systemPrompt);
      if (res.trim().toUpperCase().startsWith('SPAM:')) {
        setStatus('incorrect');
        setFeedback(res.replace(/^SPAM:?\s*/i, ''));
        // Do NOT increment attempts! Prevents spam-to-unlock.
      } else if (res.trim().toUpperCase().startsWith('CORRECT')) {
        setStatus('correct');
        setFeedback(res.replace(/^CORRECT:?\s*/i, ''));
        if (onCorrect) onCorrect();
        if (taskId && taskId.startsWith('md_')) {
          // Record question evidence
          const match = taskId.match(/md_[a-z]+_([a-zA-Z0-9_-]+)_/);
          if (match && match[1]) {
             useLearningStore.getState().recordEvidence(match[1], `q_${taskId}`, true);
          }
        }
      } else {
        setStatus('incorrect');
        setFeedback(res.replace(/^INCORRECT:?\s*/i, ''));
        setAttempts(prev => prev + 1);
      }
    } catch (e) {
      console.error(e);
      setStatus('idle');
    }
  };

  return (
    <div className={`interactive-question ${status !== 'correct' ? 'interactive-question-unanswered' : 'interactive-question-answered'}`} style={{ marginBottom: '24px' }}>
      <div style={{
        display: 'flex',
        flexDirection: 'column',
        gap: '12px'
      }}>
        {questionNode && (
          <div style={{ display: 'flex', alignItems: 'flex-start', gap: '4px' }}>
            <span style={{ color: '#a855f7', marginTop: '2px', fontSize: '1.1rem', lineHeight: '1.2' }}>•</span>
            <div style={{ fontSize: '1.02rem', color: '#cbd5e1', fontWeight: 400, lineHeight: '1.6', marginTop: '1px' }}>
              {questionNode}
            </div>
          </div>
        )}

        <div style={{ paddingLeft: '4px', display: 'flex', flexDirection: 'column', gap: '10px' }}>
          <div style={{ 
            display: 'flex', 
            flexDirection: 'column', 
            gap: '12px',
            background: status === 'correct' ? 'rgba(16, 185, 129, 0.04)' : isFocused ? 'rgba(168, 85, 247, 0.04)' : 'rgba(255, 255, 255, 0.02)',
            border: status === 'correct' ? '1px solid rgba(16, 185, 129, 0.4)' : status === 'incorrect' ? '1px solid rgba(239, 68, 68, 0.4)' : isFocused ? '1px solid rgba(168, 85, 247, 0.5)' : '1px solid rgba(255, 255, 255, 0.08)',
            borderRadius: '12px',
            padding: '12px',
            boxShadow: isFocused ? '0 0 20px rgba(168, 85, 247, 0.1)' : 'none',
            transition: 'all 0.3s ease'
          }}>
            <textarea
              placeholder={isLocked ? "Complete previous questions to unlock..." : "Type your detailed reasoning..."}
              value={val}
              disabled={isLocked}
              onChange={(e) => { setVal(e.target.value); setStatus('idle'); setFeedback(null); }}
              onInput={(e) => { e.currentTarget.style.height = 'auto'; e.currentTarget.style.height = (e.currentTarget.scrollHeight) + 'px'; }}
              onFocus={() => {
                setIsFocused(true);
                window.dispatchEvent(new CustomEvent('QUESTION_FOCUSED', { detail: { id } }));
                if (status === 'correct') setIsCollapsed(false);
              }}
              onBlur={() => setIsFocused(false)}
              rows={2}
              style={{
                opacity: isLocked ? 0.5 : 1,
                cursor: isLocked ? 'not-allowed' : 'text',
                background: 'transparent',
                border: 'none',
                color: '#f8fafc',
                fontSize: '0.95rem',
                fontFamily: "'Inter', sans-serif",
                outline: 'none',
                width: '100%',
                minHeight: '48px',
                resize: 'none',
                overflow: 'hidden',
                lineHeight: '1.6',
              }}
            />
            <div style={{ display: 'flex', justifyContent: 'flex-end', borderTop: '1px solid rgba(255,255,255,0.05)', paddingTop: '12px' }}>
              <button
                onClick={handleCheck}
                disabled={status === 'loading' || isLocked}
                style={{
                  opacity: isLocked ? 0.5 : 1,
                  background: status === 'loading' ? 'rgba(255,255,255,0.1)' : status === 'correct' ? 'linear-gradient(135deg, #10b981, #059669)' : 'linear-gradient(135deg, #a855f7, #7e22ce)',
                  border: 'none',
                  color: '#fff',
                  padding: '0 24px',
                  height: '38px',
                  borderRadius: '8px',
                  fontSize: '0.85rem',
                  fontWeight: 700,
                  cursor: isLocked ? 'not-allowed' : status === 'loading' ? 'wait' : 'pointer',
                  transition: 'all 0.2s ease',
                  display: 'flex', alignItems: 'center', justifyContent: 'center', gap: '8px',
                  boxShadow: status === 'loading' || isLocked || status === 'correct' ? 'none' : '0 4px 15px rgba(168, 85, 247, 0.4)'
                }}
                onMouseEnter={(e) => { if (status !== 'loading') { e.currentTarget.style.transform = 'translateY(-1px)'; e.currentTarget.style.boxShadow = '0 6px 20px rgba(168, 85, 247, 0.6)'; } }}
                onMouseLeave={(e) => { if (status !== 'loading') { e.currentTarget.style.transform = 'translateY(0)'; e.currentTarget.style.boxShadow = status === 'correct' ? 'none' : '0 4px 15px rgba(168, 85, 247, 0.4)'; } }}
              >
                {status === 'loading' ? (
                  <><Timer size={14} /> Evaluating...</>
                ) : status === 'correct' ? (
                  <><CheckCircle2 size={16} /> Perfect</>
                ) : (
                  <><Sparkles size={14} /> Evaluate Logic</>
                )}
              </button>
            </div>
          </div>

          {feedback && !isCollapsed && (
            <div style={{
              marginTop: '12px',
              background: '#0d0d12',
              borderLeft: status === 'correct' ? '4px solid #10b981' : isRevealed ? '4px solid #3b82f6' : '4px solid #ef4444',
              borderRadius: '0 8px 8px 0',
              padding: '16px 20px',
              boxShadow: '0 4px 20px rgba(0,0,0,0.3)'
            }}>
              <div style={{ display: 'flex', alignItems: 'center', justifyContent: 'space-between', marginBottom: '10px' }}>
                <div style={{ display: 'flex', alignItems: 'center', gap: '8px' }}>
                  {status === 'correct' ? <CheckCircle2 size={18} color="#10b981" /> : <Sparkles size={18} color="#ef4444" />}
                  <strong style={{ color: status === 'correct' ? '#10b981' : '#ef4444', fontSize: '0.85rem', textTransform: 'uppercase', letterSpacing: '1px' }}>
                    {status === 'correct' ? 'Great job!' : 'Incorrect'}
                  </strong>
                </div>
              </div>
              <div style={{ color: '#cbd5e1', fontSize: '0.95rem', lineHeight: '1.6' }}>
                <ReactMarkdown rehypePlugins={[rehypeRaw]} components={{
                  p: ({ node, children, ...props }: any) => <p style={{ margin: 0 }} {...props}>{children}</p>,
                  strong: ({ node, children, ...props }: any) => <strong style={{ color: '#fff', fontWeight: 700, background: 'rgba(255,255,255,0.06)', padding: '2px 4px', borderRadius: '4px' }} {...props}>{children}</strong>,
                  code: ({ node, inline, children, ...props }: any) => <code style={{ color: '#e9d5ff', background: 'rgba(168,85,247,0.15)', padding: '2px 6px', borderRadius: '4px', fontSize: '0.9em', fontFamily: "'Fira Code', monospace" }} {...props}>{children}</code>
                }}>
                  {feedback}
                </ReactMarkdown>
              </div>
            </div>
          )}
        </div>
      </div>
    </div>
  );
};

const InteractiveWriteInput: React.FC<{ promptText: string }> = ({ promptText }) => {
  const [userAnswer, setUserAnswer] = useState('');
  const [status, setStatus] = useState<'idle' | 'correct' | 'incorrect'>('idle');
  const { setIsAIBrainOpen, setPendingAiQuery } = useLearningStore();

  const normalize = (str: string) => str.trim().toUpperCase().replace(/\s+/g, '');

  const handleCheck = () => {
    if (!userAnswer.trim()) return;
    const norm = normalize(userAnswer);
    const textLower = promptText.toLowerCase();

    let isCorrect = false;

    if (textLower.includes('complexity')) {
      if (norm.includes('O(1)')) isCorrect = true;
      else if (norm.includes('O(N^2)') || norm.includes('O(N*N)')) isCorrect = true;
      else if (norm.includes('O(N)') || norm.includes('O(NLOGN)')) isCorrect = true;
      else isCorrect = norm.startsWith('O(');
    } else {
      isCorrect = norm.length > 0;
    }

    setStatus(isCorrect ? 'correct' : 'incorrect');
  };

  const handleAskAI = () => {
    const query = `I am attempting the practice question: "${promptText}". My submitted answer is "${userAnswer}" which was evaluated as ${status === 'correct' ? 'CORRECT ✅' : 'INCORRECT ❌'}. Please:
1. Explain step-by-step WHY my answer is ${status === 'correct' ? 'correct' : 'incorrect'}.
2. Break down the underlying concept clearly.
3. Give me 2-3 key insights to master this topic.
4. Provide one follow-up question to solidify my understanding.`;
    setPendingAiQuery(query);
    setIsAIBrainOpen(true);
  };

  return (
    <div style={{
      margin: '12px 0 18px 0',
      padding: '14px 18px',
      background: 'var(--bg-panel)',
      border: status === 'correct' ? '1.5px solid rgba(34, 197, 94, 0.4)' : status === 'incorrect' ? '1.5px solid rgba(239, 68, 68, 0.4)' : '1px solid rgba(168, 85, 247, 0.25)',
      borderRadius: '12px',
      boxShadow: '0 8px 25px rgba(0,0,0,0.5)',
      transition: 'all 0.2s ease'
    }}>
      <div style={{ fontSize: '0.92rem', fontWeight: 700, color: '#f8fafc', marginBottom: '10px', display: 'flex', alignItems: 'center', gap: '8px' }}>
        <FileText size={15} color="#c084fc" />
        {promptText}
      </div>

      <div style={{ display: 'flex', alignItems: 'center', gap: '10px', flexWrap: 'wrap' }}>
        <input
          type="text"
          placeholder="Type your answer here (e.g. O(1), O(N)...)"
          value={userAnswer}
          onChange={(e) => { setUserAnswer(e.target.value); setStatus('idle'); }}
          onKeyDown={(e) => { if (e.key === 'Enter') handleCheck(); }}
          style={{
            flex: 1,
            minWidth: '200px',
            background: '#04060e',
            border: '1px solid var(--border-color)',
            borderRadius: '8px',
            padding: '9px 14px',
            color: '#fff',
            fontSize: '0.88rem',
            fontFamily: "'Fira Code', monospace",
            outline: 'none'
          }}
        />

        <button
          onClick={handleCheck}
          style={{
            background: '#4f46e5',
            border: 'none',
            color: '#fff',
            padding: '9px 18px',
            borderRadius: '8px',
            fontSize: '0.82rem',
            fontWeight: 700,
            cursor: 'pointer',
            boxShadow: '0 2px 10px rgba(79, 70, 229, 0.3)'
          }}
        >
          Submit Answer
        </button>

        {status === 'correct' && (
          <span style={{ color: '#4ade80', fontWeight: 700, fontSize: '0.85rem', display: 'flex', alignItems: 'center', gap: '5px', background: 'rgba(34, 197, 94, 0.12)', padding: '5px 10px', borderRadius: '6px', border: '1px solid rgba(34, 197, 94, 0.3)' }}>
            <CheckCircle2 size={16} /> Correct
          </span>
        )}

        {status === 'incorrect' && (
          <span style={{ color: '#f87171', fontWeight: 700, fontSize: '0.85rem', display: 'flex', alignItems: 'center', gap: '5px', background: 'rgba(239, 68, 68, 0.12)', padding: '5px 10px', borderRadius: '6px', border: '1px solid rgba(239, 68, 68, 0.3)' }}>
            <XIcon size={16} /> Incorrect
          </span>
        )}

      </div>
    </div>
  );
};

// Inline blank fill component for bullet items like "a is a ______"
const InlineFillInput: React.FC<{ beforeBlank: string }> = ({ beforeBlank }) => {
  const [val, setVal] = useState('');
  const [status, setStatus] = useState<'idle' | 'submitted'>('idle');
  const [isFocused, setIsFocused] = useState(false);
  const { setIsAIBrainOpen, setPendingAiQuery } = useLearningStore();

  const handleSubmit = () => {
    if (!val.trim()) return;
    setStatus('submitted');
  };

  const handleAskAI = () => {
    const query = `The question is: "${beforeBlank} ______". My answer is: "${val}". Please explain step-by-step what the correct answer is and why, with a beginner-friendly explanation of the underlying concept.`;
    setPendingAiQuery(query);
    setIsAIBrainOpen(true);
  };

  return (
    <li style={{ fontSize: '1.02rem', lineHeight: '1.7', color: '#cbd5e1', marginBottom: '12px', listStyle: 'disc' }}>
      <span style={{ display: 'flex', alignItems: 'center', gap: '8px', flexWrap: 'wrap' }}>
        <span style={{ color: '#e2e8f0', fontWeight: 500 }}>{beforeBlank}</span>
        <span style={{ color: '#94a3b8' }}>is a</span>
        <input
          type="text"
          placeholder="type here..."
          value={val}
          onChange={(e) => { setVal(e.target.value); setStatus('idle'); }}
          onKeyDown={(e) => { if (e.key === 'Enter') handleSubmit(); }}
          onFocus={() => setIsFocused(true)}
          onBlur={() => setIsFocused(false)}
          style={{
            background: '#0a0a0a',
            border: status === 'submitted' ? '1px solid #10b981' : isFocused ? '1px solid var(--border-light)' : '1px solid var(--border-color)',
            borderRadius: '6px',
            padding: '4px 12px',
            color: status === 'submitted' ? '#34d399' : '#fff',
            fontSize: '0.9rem',
            fontFamily: "'Fira Code', monospace",
            outline: 'none',
            minWidth: '140px',
            boxShadow: isFocused ? '0 0 0 2px rgba(168, 85, 247, 0.15)' : 'inset 0 1px 2px rgba(0,0,0,0.5)',
            transition: 'all 0.2s ease'
          }}
        />
        {status === 'idle' && val && (
          <button onClick={handleSubmit} style={{ background: '#4f46e5', border: 'none', color: '#fff', padding: '4px 12px', borderRadius: '6px', fontSize: '0.8rem', fontWeight: 600, cursor: 'pointer', transition: 'background 0.2s' }} onMouseEnter={(e) => e.currentTarget.style.background = '#4338ca'} onMouseLeave={(e) => e.currentTarget.style.background = '#4f46e5'}>
            ✓

          </button>
        )}
      </span>
    </li>
  );
};

// Reflection textarea for "Answer in your own words" sections
const ReflectionTextarea: React.FC<{ questionText: string }> = ({ questionText }) => {
  const [val, setVal] = useState('');
  const [submitted, setSubmitted] = useState(false);
  const { setIsAIBrainOpen, setPendingAiQuery } = useLearningStore();

  const handleSubmit = () => {
    if (!val.trim()) return;
    setSubmitted(true);
  };

  const handleAskAI = () => {
    const query = `The reflection question is: "${questionText}". My answer is: "${val}". Please evaluate my understanding, explain the correct concept in depth, and give me 2-3 follow-up questions to deepen my understanding.`;
    setPendingAiQuery(query);
    setIsAIBrainOpen(true);
  };

  return (
    <div style={{ margin: '10px 0 16px 0' }}>
      <textarea
        placeholder="Write your answer here..."
        value={val}
        onChange={(e) => { setVal(e.target.value); setSubmitted(false); }}
        rows={4}
        style={{
          width: '100%',
          background: '#04060e',
          border: submitted ? '1px solid rgba(168, 85, 247, 0.5)' : '1px solid rgba(255,255,255,0.12)',
          borderRadius: '10px',
          padding: '12px 14px',
          color: '#e2e8f0',
          fontSize: '0.9rem',
          fontFamily: "'Inter', sans-serif",
          outline: 'none',
          resize: 'vertical',
          lineHeight: '1.6',
          boxSizing: 'border-box',
          transition: 'border 0.2s ease'
        }}
      />
      <div style={{ display: 'flex', gap: '10px', marginTop: '8px', flexWrap: 'wrap' }}>
        <button
          onClick={handleSubmit}
          style={{ background: '#4f46e5', border: 'none', color: '#fff', padding: '8px 20px', borderRadius: '8px', fontSize: '0.82rem', fontWeight: 700, cursor: 'pointer', boxShadow: '0 2px 10px rgba(79,70,229,0.3)' }}
        >
          Submit Answer
        </button>
      </div>
    </div>
  );
};

const INTERACTIVE_TRIGGER_REGEX = /<!--\s*\[AI_INPUT_BOX_TRIGGER\][\s\S]*?-->\s*/gi;

export const Documentation: React.FC<DocumentationProps> = ({ activeTask }) => {

  const [iframeUrl, setIframeUrl] = useState<string | null>(null);
  const [maxUnlockedQuestionIndex, setMaxUnlockedQuestionIndex] = useState(0);
  const [totalQuestions, setTotalQuestions] = useState(0);
  const [docFeedback, setDocFeedback] = useState<{type: 'success' | 'error', message: string} | null>(null);
  const questionOrderMap = React.useRef<Map<string, number>>(new Map());

  React.useEffect(() => {
    if (docFeedback) {
      const timer = setTimeout(() => setDocFeedback(null), 4000);
      return () => clearTimeout(timer);
    }
  }, [docFeedback]);

  // Reset when task changes
  React.useEffect(() => {
    try {
      const saved = localStorage.getItem(`maxUnlocked_${activeTask?.id}`);
      setMaxUnlockedQuestionIndex(saved ? parseInt(saved, 10) : 0);
    } catch (e) {
      setMaxUnlockedQuestionIndex(0);
    }
    setTotalQuestions(0);
    questionOrderMap.current.clear();
    
    // Evidence tracking
    if (activeTask?.id) {
      const timer = setTimeout(() => {
        useLearningStore.getState().recordEvidence(activeTask.id, 'time_spent_gte_3s', true);
      }, 3000);
      return () => clearTimeout(timer);
    }
  }, [activeTask?.id]);

  React.useEffect(() => {
    try {
      if (activeTask?.id) {
        localStorage.setItem(`maxUnlocked_${activeTask.id}`, maxUnlockedQuestionIndex.toString());
      }
    } catch (e) { }
  }, [maxUnlockedQuestionIndex, activeTask?.id]);

  React.useEffect(() => {
    if (questionOrderMap.current.size > totalQuestions) {
      setTotalQuestions(questionOrderMap.current.size);
    }
  });

  React.useEffect(() => {
    if (activeTask?.id && totalQuestions > 0) {
      useLearningStore.getState().recordEvidence(activeTask.id, 'total_questions', totalQuestions);
    }
  }, [totalQuestions, activeTask?.id]);
  const [useProxy, setUseProxy] = useState(false);
  const [proxyHtml, setProxyHtml] = useState<string | null>(null);
  const [proxyLoading, setProxyLoading] = useState(false);

  const { dayData, activeMissionId, setIsAIBrainOpen, setPendingAiQuery } = useLearningStore();
  const [isDoubtPromptOpen, setIsDoubtPromptOpen] = useState(false);
  const [doubtText, setDoubtText] = useState('');
  const [localAiExplanation, setLocalAiExplanation] = useState<string | null>(null);
  const [isLocalAiLoading, setIsLocalAiLoading] = useState(false);

  // Gamification & Quest State
  const [solvedTaskIndices, setSolvedTaskIndices] = useState<number[]>([]);
  const [revealedSolutionIndices, setRevealedSolutionIndices] = useState<number[]>([]);

  // AI-Generated Extra Practice Questions
  const [aiGeneratedTasks, setAiGeneratedTasks] = useState<any[]>([]);
  const [isGeneratingMore, setIsGeneratingMore] = useState(false);
  const [generateMoreError, setGenerateMoreError] = useState<string | null>(null);
  const [aiSolvedIndices, setAiSolvedIndices] = useState<number[]>([]);

  // Inline AI Responses State
  const [inlineAiResponses, setInlineAiResponses] = useState<{ [key: string]: { type: 'hint' | 'answer', text: string } }>({});
  const [inlineAiLoading, setInlineAiLoading] = useState<{ [key: string]: boolean }>({});

  const handleInlineAiAction = async (key: string, question: string, actionType: 'hint' | 'answer') => {
    const apiKey = getGroqApiKey();
    if (!apiKey) {
      setDocFeedback({ type: 'error', message: 'Please enter a valid Groq API Key in the AI Brain first.' });
      return;
    }
    setInlineAiLoading(prev => ({ ...prev, [key]: true }));
    try {
      const systemPrompt = actionType === 'hint'
        ? `You are an expert programming tutor providing a subtle hint. Give me a very short, subtle hint (max 2 sentences) for this problem without giving the exact answer. DO NOT include any practice questions, challenges, or extra conversational text. ONLY provide the hint.`
        : `You are an expert programming tutor. Solve this problem and explain the answer step-by-step in a beginner friendly way. DO NOT include any practice questions, challenges, or extra conversational text. ONLY provide the explanation and solution.`;

      const res = await callGroqAI(`Problem:\n${question}`, undefined, systemPrompt);
      setInlineAiResponses(prev => ({ ...prev, [key]: { type: actionType, text: res } }));
    } catch (e) {
      console.error(e);
      setInlineAiResponses(prev => ({ ...prev, [key]: { type: actionType, text: "Error: Failed to fetch response." } }));
    } finally {
      setInlineAiLoading(prev => ({ ...prev, [key]: false }));
    }
  };

  const toggleSolved = (index: number) => {
    setSolvedTaskIndices(prev =>
      prev.includes(index) ? prev.filter(i => i !== index) : [...prev, index]
    );
  };

  const toggleSolution = (index: number) => {
    setRevealedSolutionIndices(prev =>
      prev.includes(index) ? prev.filter(i => i !== index) : [...prev, index]
    );
  };

  const handleLocalAiExplanation = async (query: string) => {
    const apiKey = getGroqApiKey();
    if (!apiKey) {
      setDocFeedback({ type: 'error', message: 'Please enter a Groq API key in the AI Brain first.' });
      return;
    }
    setIsLocalAiLoading(true);
    try {
      const fullPrompt = `I am reading the official documentation for "${activeTask.title || 'this topic'}".\n\nMy doubt/question: "${query}"\n\nPlease act as a very patient senior teacher. Analyze the topic and explain my doubt as if you are teaching a beginner or a child. \n\nCRITICAL REQUIREMENTS:\n1. Use extremely relatable, real-world examples that a child could understand.\n2. Break it down step-by-step.\n3. Include a simple ASCII diagram or visual representation to make it crystal clear.\n4. Start with an encouraging tone.`;

      const response = await callGroqAI(fullPrompt, activeTask.content || '', "You are a World-Class Socratic Computer Science Tutor for beginners. Focus on highly relatable examples.");
      setLocalAiExplanation(response);
    } catch (e) {
      console.error(e);
      setLocalAiExplanation("Sorry, I encountered an error explaining this. Please try again.");
    } finally {
      setIsLocalAiLoading(false);
    }
  };

  const handleMoreQuestions = async () => {
    const apiKey = getGroqApiKey();
    if (!apiKey || isGeneratingMore) return;
    setIsGeneratingMore(true);
    setGenerateMoreError(null);

    // ── Extract FULL context from dayData for the active mission ──
    const dayTitle = dayData?.title || 'Python Programming';
    const activeMission = dayData?.missions?.find((m: any) => m.id === activeMissionId)
      || dayData?.missions?.[0];
    const missionTitle = activeMission?.title || '';
    const allMissionTasks: any[] = activeMission?.tasks || [];

    // Reading/Doc content → extract headings (## lines)
    const docTask = allMissionTasks.find((t: any) => t.type === 'doc');
    const readingHeadings: string[] = [];
    if (docTask?.content) {
      const lines: string[] = docTask.content.split('\n');
      lines.forEach((line: string) => {
        const m = line.match(/^#{1,3}\s+(.+)/);
        if (m) readingHeadings.push(m[1].trim().replace(/[^\x20-\x7E]/g, '').trim());
      });
    }

    // Flashcard fronts (what concepts were studied)
    const flashTask = allMissionTasks.find((t: any) => t.type === 'flashcard');
    const flashFronts: string[] = [];
    if (flashTask?.content) {
      const fronts = [...flashTask.content.matchAll(/\*\*Front:\*\*\s*(.+)/g)];
      fronts.forEach(m => flashFronts.push(m[1].trim()));
    }

    // All existing practice question names from ALL question-type tasks
    const questionTasks = allMissionTasks.filter((t: any) => t.type === 'questions');
    const existingQNames: string[] = [];
    questionTasks.forEach((qt: any) => {
      (qt.tasks || []).forEach((task: any) => {
        if (task.name) existingQNames.push(task.name.replace(/[^\x20-\x7E]/g, '').trim());
      });
    });
    // Add any AI-generated ones already shown
    aiGeneratedTasks.forEach((t: any) => { if (t.name) existingQNames.push(t.name); });

    // Project title (for context)
    const projectTask = allMissionTasks.find((t: any) => t.type === 'project');
    const projectTitle = projectTask?.title?.replace(/[^\x20-\x7E]/g, '').trim() || '';

    // Build concise topic list for AI
    const coveredTopics = [
      ...readingHeadings.slice(0, 10),
      ...flashFronts.slice(0, 8)
    ].filter(Boolean).join(', ') || missionTitle || dayTitle;

    const systemMsg = `You are a JSON data generator for a coding education platform.
OUTPUT RULES (STRICT):
1. Output ONLY a valid JSON object. No markdown, no explanation.
2. You MUST escape all newlines in strings as \\n
3. You MUST escape all double quotes inside strings as \\"`;

    const userMsg = `Day: "${dayTitle}" | Mission: "${missionTitle}"
Topics covered in this lesson (ONLY generate questions about these): ${coveredTopics}
Project context: ${projectTitle}
DO NOT generate questions about: loops, functions, classes, decorators, or anything NOT in the topics list above.
ALREADY SHOWN questions (DO NOT repeat): ${existingQNames.slice(0, 12).join(' | ') || 'none'}

Generate EXACTLY 3 NEW practice questions strictly about the topics listed above.
Each question: short Python code (2-4 lines), 2 bullet questions asking the student to analyze it.
Progress difficulty: easy → medium → hard.

You MUST return a JSON object with a "questions" key containing the array:
{"questions": [{"name":"CHALLENGE 1 — Title","code":"x = 5\\nprint(x)","content":"Look at the code.\\n\\n- What is x?\\n- What prints?"}]}
`;

    try {
      const response = await fetch('https://api.groq.com/openai/v1/chat/completions', {
        method: 'POST',
        headers: {
          'Content-Type': 'application/json',
          'Authorization': `Bearer ${apiKey}`
        },
        body: JSON.stringify({
          model: 'llama-3.3-70b-versatile',
          response_format: { type: 'json_object' },
          messages: [
            { role: 'system', content: systemMsg },
            { role: 'user', content: userMsg }
          ],
          temperature: 0.35,
          max_tokens: 1600
        })
      });

      if (!response.ok) {
        const errData = await response.json().catch(() => ({}));
        throw new Error(errData?.error?.message || `API Error ${response.status}`);
      }

      const data = await response.json();
      const raw = data?.choices?.[0]?.message?.content || '';

      // Multi-strategy JSON extraction
      let parsed: any[] | null = null;

      // Helper: try to fix common JSON issues and extract array
      const extractQuestionsArray = (s: string): any[] | null => {
        try {
          const p = JSON.parse(s);
          if (p && Array.isArray(p.questions)) return p.questions;
          if (Array.isArray(p)) return p;
          return null;
        } catch { return null; }
      };

      // Strategy 1: direct parse of trimmed raw
      parsed = extractQuestionsArray(raw.trim());

      // Strategy 2: strip markdown fences then parse
      if (!parsed) {
        const stripped = raw.replace(/```json\s*/gi, '').replace(/```\s*/g, '').trim();
        parsed = extractQuestionsArray(stripped);
      }

      // Strategy 3: try to find the "questions": [...] array directly
      if (!parsed) {
        const m = raw.match(/"questions"\s*:\s*(\[[\s\S]*\])/);
        if (m) {
          try {
            const p = JSON.parse(m[1]);
            if (Array.isArray(p)) parsed = p;
          } catch { }
        }
      }

      // Strategy 4: fallback to regex find each { } block that has name, code, content
      if (!parsed) {
        const objMatches = [...raw.matchAll(/\{[^{}]*"name"[^{}]*"code"[^{}]*"content"[^{}]*\}/gs)];
        if (objMatches.length > 0) {
          const arr = objMatches.map(m => {
            try { return JSON.parse(m[0]); } catch { return null; }
          }).filter(Boolean);
          if (arr.length > 0) parsed = arr;
        }
      }

      if (parsed && parsed.length > 0) {
        setAiGeneratedTasks(prev => [...prev, ...parsed!]);
      } else {
        // Show partial raw response to help diagnose
        const preview = raw ? raw.slice(0, 120).replace(/\n/g, ' ') : '(empty)';
        setGenerateMoreError(`Parse failed. AI said: "${preview}..." — Try again.`);
        console.error('Full AI response:', raw);
      }
    } catch (e: any) {
      setGenerateMoreError(e?.message || 'Failed to generate questions. Check your Groq API key.');
    } finally {
      setIsGeneratingMore(false);
    }
  };

  const getRightPosition = () => {
    const zoomFactor = 0.68;
    const effectiveWidth = window.innerWidth / zoomFactor;
    return {
      x: Math.max(20, Math.floor(effectiveWidth - 1150)),
      y: 220
    };
  };

  const [position, setPosition] = useState(getRightPosition());
  const [isDragging, setIsDragging] = useState(false);
  const [dragOffset, setDragOffset] = useState({ x: 0, y: 0 });

  const handlePointerDown = (e: React.PointerEvent<HTMLDivElement>) => {
    const target = e.target as HTMLElement;
    if (target && target.closest('button, a, input, [role="button"]')) {
      return;
    }
    setIsDragging(true);
    e.currentTarget.setPointerCapture(e.pointerId);
    setDragOffset({
      x: e.clientX - position.x,
      y: e.clientY - position.y
    });
  };

  const handlePointerMove = (e: React.PointerEvent<HTMLDivElement>) => {
    if (!isDragging) return;
    const zoomFactor = 0.6;
    const effectiveWidth = window.innerWidth / zoomFactor;
    const effectiveHeight = window.innerHeight / zoomFactor;
    setPosition({
      x: Math.max(10, Math.min(effectiveWidth - 150, e.clientX - dragOffset.x)),
      y: Math.max(10, Math.min(effectiveHeight - 100, e.clientY - dragOffset.y))
    });
  };

  const handlePointerUp = (e: React.PointerEvent<HTMLDivElement>) => {
    setIsDragging(false);
    try {
      e.currentTarget.releasePointerCapture(e.pointerId);
    } catch { }
  };

  const handleLinkClick = (e: any, url?: string) => {
    if (e && e.preventDefault) e.preventDefault();
    if (url) {
      setPosition(getRightPosition());
      setIframeUrl(url);
      setUseProxy(true);
    }
  };

  React.useEffect(() => {
    const handleMessage = (event: MessageEvent) => {
      if (event.data?.type === 'NAVIGATE' && event.data?.url) {
        setIframeUrl(event.data.url);
      }
    };
    window.addEventListener('message', handleMessage);
    return () => window.removeEventListener('message', handleMessage);
  }, []);

  React.useEffect(() => {
    let isMounted = true;
    if (useProxy && iframeUrl) {
      setProxyLoading(true);

      const fetchWithProxy = async (targetUrl: string) => {
        const proxyApis = [
          (u: string) => `https://corsproxy.io/?url=${encodeURIComponent(u)}`,
          (u: string) => `https://api.allorigins.win/raw?url=${encodeURIComponent(u)}`
        ];

        for (const getProxyUrl of proxyApis) {
          try {
            const res = await fetch(getProxyUrl(targetUrl));
            if (res.ok) {
              const html = await res.text();
              if (html && html.length > 50) return html;
            }
          } catch (e) { }
        }
        throw new Error('All proxies failed');
      };

      fetchWithProxy(iframeUrl)
        .then(html => {
          if (!isMounted) return;
          try {
            const origin = new URL(iframeUrl).origin;
            const injected = html.replace(/(<head[^>]*>)/i, `$1<base href="${origin}/">
              <script>
                document.addEventListener('click', function(e) {
                  const a = e.target.closest('a');
                  if (a && a.href && !a.href.startsWith('javascript:')) {
                    e.preventDefault();
                    window.parent.postMessage({ type: 'NAVIGATE', url: a.href }, '*');
                  }
                });
              </script>
            `);
            setProxyHtml(injected);
          } catch (e) {
            setProxyHtml(html);
          }
          setProxyLoading(false);
        })
        .catch(err => {
          if (!isMounted) return;
          console.error(err);
          setProxyHtml(`
            <div style="padding: 40px 20px; font-family: system-ui, sans-serif; text-align: center; color: #3f3f46;">
              <h3 style="margin-bottom: 12px; color: #18181b;">Protected Security Policy</h3>
              <p style="margin-bottom: 20px; font-size: 0.95rem; color: #52525b;">This website blocks external embedding into frames.</p>
              <a href="${iframeUrl}" target="_blank" rel="noreferrer" style="display: inline-block; padding: 10px 20px; background: #9333ea; color: #fff; text-decoration: none; border-radius: 8px; font-weight: 600;">
                Open Website in New Tab ↗
              </a>
            </div>
          `);
          setProxyLoading(false);
        });
    } else {
      setProxyHtml(null);
      setProxyLoading(false);
    }

    return () => {
      isMounted = false;
    };
  }, [useProxy, iframeUrl]);

  const extractTextContent = (node: any): string => {
    if (!node) return '';
    if (typeof node === 'string') return node;
    if (typeof node === 'number') return String(node);
    if (Array.isArray(node)) return node.map(extractTextContent).join('');
    if (node?.props?.children) return extractTextContent(node.props.children);
    return '';
  };

  // Mockup Design Custom Markdown Components
  const customMarkdownComponents = React.useMemo(() => ({
    'program-flow-diagram': () => <ProgramFlowDiagram />,
    'program-example-diagram': () => <ProgramExampleDiagram />,
    'mental-model-callout': () => <MentalModelCallout />,
    'values-names-types': () => <ValuesNamesTypes />,
    'giving-value-name': () => <GivingValueName />,
    'giving-value-name-takeaway': () => <GivingValueNameTakeaway />,
    'user-types-something': () => <UserTypesSomething />,
    'first-program-build-lab': () => <FirstProgramBuildLab />,
    'input-boundary-lab': () => <InputBoundaryLab />,
    'prediction-before-run-lab': () => <PredictionBeforeRunLab />,
    'break-it-read-error': () => <BreakItReadErrorLab />,
    'debugging-habit-flow': () => <DebuggingHabitFlow />,
    'engineering-loop-sort-lab': () => <EngineeringLoopSortLab />,
    'technical-answer-framework': () => <TechnicalAnswerFramework />,
    'day-mastery-gate': () => <DayMasteryGate />,
    'workspace-setup-lab': () => <WorkspaceSetupLab />,
    'day-one-orientation-lab': () => <DayOneOrientationLab />,
    'what-is-programming-lab': () => <WhatIsProgrammingLab />,
    'values-names-types-lab': () => <ValuesNamesTypesLab />,
    img: ({ node, src, alt, ...props }: any) => (
      <div style={{ display: 'flex', justifyContent: 'center', margin: '30px 25px' }}>
        <img
          src={src}
          alt={alt}
          {...props}
          style={{
            width: '100%',
            height: 'auto',
            borderRadius: '12px',
            border: '1px solid rgba(255,255,255,0.1)'
          }}
        />
      </div>
    ),
    h1: ({ node, children, ...props }: any) => (
      <h1 {...props} style={{ fontSize: '1.75rem', fontWeight: 800, color: '#ffffff', margin: '24px 0 12px 0', letterSpacing: '-0.3px', borderBottom: '1px solid rgba(255,255,255,0.08)', paddingBottom: '10px' }}>
        {children}
      </h1>
    ),
    h2: ({ node, children, ...props }: any) => (
      <h2 {...props} style={{
        fontSize: '1.45rem',
        fontWeight: 700,
        color: '#ffffff',
        textAlign: 'left',
        margin: '35px 0 15px 0',
        lineHeight: 1.3,
        letterSpacing: '0px'
      }}>
        {children}
      </h2>
    ),
    h3: ({ node, children, ...props }: any) => (
      <h3 {...props} style={{
        fontSize: '1.15rem',
        fontWeight: 600,
        color: '#c084fc',
        textAlign: 'left',
        margin: '25px 0 10px 0',
        lineHeight: 1.3
      }}>
        {children}
      </h3>
    ),
    p: ({ node, children, ...props }: any) => {
      const text = extractTextContent(children);
      const lower = text.toLowerCase().trim();

      if (lower.startsWith('write the time complexity') || lower.startsWith('write the output') || lower.startsWith('write your answer') || (lower.startsWith('write ') && lower.length < 60)) {
        return (
          <div style={{ order: 99, marginTop: '16px' }}>
            <p style={{ fontSize: '1.02rem', lineHeight: '1.7', color: '#e2e8f0', margin: '6px 0 8px 0', fontWeight: 600 }}>{children}</p>
            <InteractiveQuestionInput questionNode={null} questionText={text} taskId={`md_write_${activeTask?.id}_${text.substring(0, 20)}`} fullContext={activeTask?.content} />
          </div>
        );
      }

      if (lower.startsWith('answer in your own words') || lower.startsWith('answer in your own words:') || lower.startsWith('explain it in your own words') || lower.startsWith('explain it in your own words.')) {
        return (
          <div style={{ order: 99, marginTop: '16px' }}>
            <p style={{ fontSize: '1.02rem', lineHeight: '1.7', color: '#e2e8f0', margin: '6px 0 8px 0', fontWeight: 600 }}>{children}</p>
            <InteractiveQuestionInput questionNode={null} questionText={text} taskId={`md_explain_${activeTask?.id}_${text.substring(0, 20)}`} fullContext={activeTask?.content} />
          </div>
        );
      }

      return (
        <div {...props} className="markdown-p" style={{
          fontSize: '1.08rem',
          lineHeight: '1.75',
          color: '#e2e8f0',
          margin: '12px 0 18px 0',
          fontWeight: 400,
          fontFamily: '"Inter", -apple-system, BlinkMacSystemFont, "Segoe UI", Roboto, sans-serif',
          letterSpacing: '0.2px'
        }}>
          {children}
        </div>
      );
    },
    ul: ({ node, children, ...props }: any) => (
      <ul {...props} style={{
        paddingLeft: '24px',
        margin: '12px 0 20px 0',
        listStylePosition: 'outside',
        fontFamily: '"Inter", -apple-system, BlinkMacSystemFont, "Segoe UI", Roboto, sans-serif'
      }}>{children}</ul>
    ),
    ol: ({ node, children, ...props }: any) => (
      <ol {...props} style={{
        paddingLeft: '24px',
        margin: '12px 0 20px 0',
        listStylePosition: 'outside',
        fontFamily: '"Inter", -apple-system, BlinkMacSystemFont, "Segoe UI", Roboto, sans-serif'
      }}>{children}</ol>
    ),
    li: ({ node, children, ...props }: any) => {
      const text = extractTextContent(children);
      // Detect blank fill pattern: "X is a ______" or "X is ______"
      const blankMatch = text.match(/^(.+?)\s+is\s+a?\s*_{3,}/);
      if (blankMatch) {
        return (
          <div style={{ order: 99, marginTop: '16px' }}>
            <p style={{ fontSize: '1.02rem', lineHeight: '1.7', color: '#e2e8f0', margin: '6px 0 8px 0', fontWeight: 600 }}>{children}</p>
            <InteractiveQuestionInput questionNode={null} questionText={text} taskId={`md_blank_${activeTask?.id}_${text.substring(0, 20)}`} fullContext={activeTask?.content} />
          </div>
        );
      }

      // Skip rendering empty list items
      if (!text.trim()) return null;

      return <li {...props} style={{
        fontSize: '1.08rem',
        lineHeight: '1.75',
        color: '#cbd5e1',
        marginBottom: '8px',
        letterSpacing: '0.2px'
      }}>{children}</li>;
    },
    strong: ({ node, children, ...props }: any) => {
      const text = extractTextContent(children);
      const lower = text.toLowerCase().trim();

      if (lower.startsWith('problem statement') || lower.startsWith('problem:')) {
        return (
          <span style={{ display: 'inline-flex', alignItems: 'center', gap: '6px', color: '#c084fc', fontSize: '0.85rem', fontWeight: 800, margin: '8px 0 4px 0', letterSpacing: '0.8px', textTransform: 'uppercase' }}>
            <FileText size={15} color="#c084fc" /> PROBLEM STATEMENT
          </span>
        );
      }
      if (lower.startsWith('task:')) {
        return (
          <span style={{ display: 'inline-flex', alignItems: 'center', gap: '6px', color: '#38bdf8', fontSize: '0.85rem', fontWeight: 800, margin: '8px 0 4px 0', letterSpacing: '0.8px', textTransform: 'uppercase' }}>
            <Target size={15} color="#38bdf8" /> TASK
          </span>
        );
      }
      if (lower.startsWith('expected query:') || lower.startsWith('expected output:') || lower.startsWith('solution:')) {
        return (
          <span style={{ display: 'inline-flex', alignItems: 'center', gap: '6px', color: '#34d399', fontSize: '0.85rem', fontWeight: 800, margin: '12px 0 4px 0', letterSpacing: '0.8px', textTransform: 'uppercase' }}>
            <CheckCircle2 size={16} color="#34d399" /> {text}
          </span>
        );
      }
      if (lower.startsWith('pro tip:') || lower.startsWith('tip:')) {
        return (
          <span style={{ display: 'inline-flex', alignItems: 'center', gap: '6px', color: '#fbbf24', fontSize: '0.85rem', fontWeight: 800, margin: '8px 0 4px 0', letterSpacing: '0.8px', textTransform: 'uppercase' }}>
            <Sparkles size={15} color="#fbbf24" /> PRO TIP
          </span>
        );
      }
      return <strong {...props} style={{ color: '#f8fafc', fontWeight: 700 }}>{children}</strong>;
    },
    pre: ({ children }: any) => <>{children}</>,
    code: ({ node, inline, className, children, ...props }: any) => {
      const codeString = String(children).replace(/\n$/, '');
      const isMultiLine = codeString.includes('\n');
      const isBlock = Boolean(className) || isMultiLine;

      if (isBlock && (className === 'language-text' || className === 'language-flow' || className === 'language-diagram')) {
        if (codeString.includes('├──') || codeString.includes('└──')) {
          return <TreeDiagramBlock codeString={codeString} />;
        }
        if (codeString.includes('INPUT') && codeString.includes('INSTRUCTIONS') && codeString.includes('PROCESSING') && codeString.includes('OUTPUT')) {
          return <LiveProgramExecution />;
        }
        if (codeString.includes('Get water') && codeString.includes('Heat water') && codeString.includes('Serve')) {
          return <StepByStepInstructions />;
        }
        if (codeString.includes('Values, Names and Types') || codeString.includes('ValuesNamesTypes')) {
          return <ValuesNamesTypes />;
        }
        if (codeString.includes('operand → operator → operand')) {
          return <ExpressionAnatomyRow />;
        }
        if (codeString.includes('22 + 1') && codeString.includes('23')) {
          return <ExpressionEvaluationRow />;
        }

        if (codeString.includes('name') && codeString.includes('total') && codeString.includes('expression')) {
          return <ExpressionAnatomyBlock />;
        }

        const lines = codeString.split('\n');
        const horizontalArrows = lines.filter(l => l.includes('->') || l.includes('=>') || l.includes('→'));
        const isMappingList = horizontalArrows.length > 1;
        const isHorizontalFlow = horizontalArrows.length > 0 && !isMappingList && !codeString.includes('↓');
        const isVerticalFlow = codeString.includes('↓') && !codeString.includes('\n\n');

        if (className === 'language-flow' || isHorizontalFlow || isVerticalFlow) {
          return <FlowDiagramBlock codeString={codeString} />;
        }
      }

      if (!isBlock) {
        return (
          <code
            {...props}
            style={{
              background: 'rgba(255,255,255,0.08)',
              color: '#e2e8f0',
              border: '1px solid rgba(255,255,255,0.1)',
              padding: '2px 6px',
              borderRadius: '4px',
              fontSize: '0.85em',
              fontFamily: "'Fira Code', Consolas, Monaco, monospace",
              fontWeight: 600,
              whiteSpace: 'nowrap',
              display: 'inline-block'
            }}
          >
            {codeString}
          </code>
        );
      }

      const rawLang = className ? className.replace('language-', '').toLowerCase() : '';
      const executableLangs = ['python', 'py', 'sql', 'js', 'javascript', 'bash', 'sh', 'cpp', 'c', 'java', 'html', 'css'];
      const isExecutable = executableLangs.includes(rawLang);

      if (!isExecutable) {
        return (
          <pre style={{
            background: 'rgba(0, 0, 0, 0.45)',
            border: '1px solid rgba(255, 255, 255, 0.08)',
            borderRadius: '12px',
            padding: '16px 20px',
            margin: '16px 0 24px 0',
            fontSize: '0.92rem',
            color: '#e2e8f0',
            fontFamily: "'Fira Code', Consolas, Monaco, monospace",
            lineHeight: 1.65,
            overflowX: 'auto',
            boxShadow: 'inset 0 2px 10px rgba(0,0,0,0.5)'
          }}>
            <code>{codeString}</code>
          </pre>
        );
      }
      const langLabel = rawLang.toUpperCase();
      return <InteractiveTerminalBlock codeString={codeString} langLabel={langLabel} />;
    },
    table: ({ node, ...props }: any) => (
      <div style={{ overflowX: 'auto', margin: '18px 0', borderRadius: '12px', border: '1px solid rgba(255, 255, 255, 0.1)', boxShadow: '0 8px 25px rgba(0, 0, 0, 0.4)' }}>
        <table {...props} style={{ width: '100%', borderCollapse: 'collapse', fontSize: '0.95rem' }} />
      </div>
    ),
    thead: ({ node, ...props }: any) => (
      <thead {...props} style={{ background: 'rgba(168, 85, 247, 0.15)', color: '#e9d5ff', fontWeight: 800, borderBottom: '2px solid rgba(168, 85, 247, 0.3)' }} />
    ),
    tbody: ({ node, ...props }: any) => (
      <tbody {...props} style={{ background: 'rgba(15, 23, 42, 0.6)' }} />
    ),
    th: ({ node, ...props }: any) => (
      <th {...props} style={{ padding: '12px 18px', textAlign: 'left', fontWeight: 700, letterSpacing: '0.5px' }} />
    ),
    td: ({ node, ...props }: any) => (
      <td {...props} style={{ padding: '10px 18px', borderBottom: '1px solid rgba(255, 255, 255, 0.05)', color: '#cbd5e1' }} />
    ),
    blockquote: ({ node, ...props }: any) => (
      <div style={{
        background: 'var(--bg-card)',
        borderLeft: '4px solid #a855f7',
        border: '1px solid rgba(168, 85, 247, 0.25)',
        borderRadius: '0 12px 12px 0',
        padding: '14px 20px',
        margin: '16px 0',
        color: '#e2e8f0',
        fontSize: '1.05rem',
        fontWeight: 500,
        boxShadow: '0 4px 20px rgba(0, 0, 0, 0.2)'
      }} {...props} />
    ),
    a: ({ node, ...props }: any) => (
      <a
        {...props}
        onClick={(e) => handleLinkClick(e, props.href)}
        style={{ cursor: 'pointer', color: '#a855f7', textDecoration: 'underline' }}
      />
    )
  }), [activeTask, dayData]);

  if (!activeTask) {
    return (
      <div style={{ padding: '40px', color: '#94a3b8', textAlign: 'center' }}>
        Select a task from the sidebar to start learning.
      </div>
    );
  }

  return (
    <div style={{ width: '100%', maxWidth: '1300px', margin: '0 auto', padding: '16px 30px 40px 30px', color: '#f8fafc', animation: 'fadeIn 0.3s cubic-bezier(0.16, 1, 0.3, 1)', position: 'relative' }}>
      {docFeedback && (
        <div style={{
          position: 'fixed',
          top: '20px',
          left: '50%',
          transform: 'translateX(-50%)',
          background: docFeedback.type === 'success' ? 'rgba(16, 185, 129, 0.95)' : 'rgba(239, 68, 68, 0.95)',
          color: '#fff',
          padding: '12px 24px',
          borderRadius: '8px',
          zIndex: 9999,
          fontSize: '0.95rem',
          fontWeight: 600,
          boxShadow: '0 4px 12px rgba(0,0,0,0.3)'
        }}>
          {docFeedback.message}
        </div>
      )}



      {/* Topics Section */}
      {activeTask.topics && (
        <div style={{ background: 'rgba(168, 85, 247, 0.03)', border: '1px solid rgba(168, 85, 247, 0.15)', borderRadius: '12px', padding: '25px', marginBottom: '35px' }}>
          <h3 style={{ fontSize: '0.85rem', color: '#d8b4fe', marginBottom: '15px', fontWeight: 700, textTransform: 'uppercase', letterSpacing: '1px' }}>Topics Covered</h3>
          <div style={{ display: 'flex', flexWrap: 'wrap', gap: '20px' }}>
            {activeTask.topics.map((topic: string, i: number) => (
              <div key={i} style={{ display: 'flex', alignItems: 'center', gap: '8px', color: '#e4e4e7', fontSize: '0.95rem', fontWeight: 500 }}>
                <CheckCircle size={16} color="#10b981" /> {topic}
              </div>
            ))}
          </div>
        </div>
      )}

      {/* Dynamic Diagram */}
      {activeTask.diagram && !(dayData?.id === 'Day-001' && ['01_1', '02_5', '02_7'].includes(activeTask.id)) && !(dayData?.id === 'Day-002' && ['01_1', '01_2', '01_3', '02_2', '02_3', '02_4', '03_1', '03_2', '03_3', '03_4', '04_1', '04_2', '04_3', '04_4', '05_1', '05_2', '05_3', '05_4', '06_1', '06_2', '06_3', '06_4', '07_1', '07_3', '07_4'].includes(activeTask.id)) && (
        <DynamicDiagramRenderer diagram={activeTask.diagram} />
      )}

      {/* Markdown Content */}
      {activeTask.content && (
        dayData?.id === 'Day-002' && activeTask.id === '03_3' ? (
          <ArithmeticLaboratory />
        ) : dayData?.id === 'Day-002' && activeTask.id === '03_4' ? (
          <OperatorMeaningLab />
        ) : dayData?.id === 'Day-002' && activeTask.id === '04_1' ? (
          <ExpressionAnatomyLab />
        ) : dayData?.id === 'Day-002' && activeTask.id === '04_2' ? (
          <ParenthesesEvaluationLab />
        ) : dayData?.id === 'Day-002' && activeTask.id === '04_3' ? (
          <PredictExpressionLab />
        ) : dayData?.id === 'Day-002' && activeTask.id === '04_4' ? (
          <TraceEvaluationLab />
        ) : dayData?.id === 'Day-002' && activeTask.id === '05_1' ? (
          <ComparisonBooleansLab />
        ) : dayData?.id === 'Day-002' && activeTask.id === '05_2' ? (
          <ComparisonPredictionLab />
        ) : dayData?.id === 'Day-002' && activeTask.id === '05_3' ? (
          <BreakItEqualsLab />
        ) : dayData?.id === 'Day-002' && activeTask.id === '05_4' ? (
          <BooleanDataLab />
        ) : dayData?.id === 'Day-002' && activeTask.id === '06_1' ? (
          <TypeConversionLab />
        ) : dayData?.id === 'Day-002' && activeTask.id === '06_2' ? (
          <ConversionPredictionLab />
        ) : dayData?.id === 'Day-002' && activeTask.id === '06_3' ? (
          <ConversionFailureLab />
        ) : dayData?.id === 'Day-002' && activeTask.id === '06_4' ? (
          <SafeNumericInputExperiment />
        ) : dayData?.id === 'Day-002' && activeTask.id === '07_1' ? (
          <DiagnoseBeforeChangingCode />
        ) : dayData?.id === 'Day-002' && activeTask.id === '07_2' ? (
          <DebugStringNumberBoundary />
        ) : dayData?.id === 'Day-002' && activeTask.id === '07_3' ? (
          <FixRetestChangeOneThing />
        ) : dayData?.id === 'Day-002' && activeTask.id === '07_4' ? (
          <DebuggingChecklistMission />
        ) : (
          <div className="markdown-content">
            {dayData?.id === 'Day-002' && activeTask.id === '01_1' ? (
              <ValueTypeOperationResultBlock />
            ) : dayData?.id === 'Day-002' && activeTask.id === '01_2' ? (
              <BaselinePredictionExperiment />
            ) : dayData?.id === 'Day-002' && activeTask.id === '01_3' ? (
              <WhatIsAnExpressionFull />
            ) : dayData?.id === 'Day-002' && activeTask.id === '02_2' ? (
              <FourCoreTypesBlock />
            ) : dayData?.id === 'Day-002' && activeTask.id === '02_3' ? (
              <TypeInspectorLab />
            ) : dayData?.id === 'Day-002' && activeTask.id === '02_4' ? (
              <TypeDetectiveLab />
            ) : dayData?.id === 'Day-002' && activeTask.id === '03_1' ? (
              <ArithmeticToolkit />
            ) : dayData?.id === 'Day-002' && activeTask.id === '03_2' ? (
              <PredictCalculatorLab />
            ) : (
              <ReactMarkdown rehypePlugins={[rehypeRaw]}
                remarkPlugins={[remarkGfm]}
                components={customMarkdownComponents}
              >
                {activeTask.content.replace(/[\u23F1\u23F0\u231A\u231B]️?/g, '').replace(INTERACTIVE_TRIGGER_REGEX, '')}
              </ReactMarkdown>
            )}
          </div>
        )
      )}

      {/* Understand / Not Understand Buttons for Docs */}
      {activeTask.type === 'doc' && activeTask.content && (
        <div style={{ marginTop: '60px', textAlign: 'center', width: '100%', marginBottom: '40px' }}>
          <div style={{ fontSize: '1.2rem', fontWeight: 700, color: '#f8fafc', marginBottom: '24px' }}>Did you understand this concept?</div>

          {!isDoubtPromptOpen ? (
            <div style={{ display: 'flex', gap: '16px', justifyContent: 'center' }}>
              <button
                onClick={() => { setDocFeedback({ type: 'success', message: 'Great! Keep going to the next task.' }); }}
                style={{ background: 'transparent', border: '1px solid #10b981', color: '#10b981', padding: '12px 24px', borderRadius: '8px', fontSize: '1rem', fontWeight: 700, cursor: 'pointer', display: 'flex', alignItems: 'center', gap: '8px', transition: 'all 0.2s' }}
                onMouseEnter={(e) => { e.currentTarget.style.background = 'rgba(16, 185, 129, 0.1)'; }}
                onMouseLeave={(e) => { e.currentTarget.style.background = 'transparent'; }}
              >
                <CheckCircle2 size={18} /> I Understand
              </button>
              <button
                onClick={() => setIsDoubtPromptOpen(true)}
                style={{ background: 'transparent', border: '1px solid #27272a', color: '#94a3b8', padding: '12px 24px', borderRadius: '8px', fontSize: '1rem', fontWeight: 700, cursor: 'pointer', display: 'flex', alignItems: 'center', gap: '8px', transition: 'all 0.2s' }}
                onMouseEnter={(e) => { e.currentTarget.style.borderColor = '#ef4444'; e.currentTarget.style.color = '#ef4444'; }}
                onMouseLeave={(e) => { e.currentTarget.style.borderColor = '#27272a'; e.currentTarget.style.color = '#94a3b8'; }}
              >
                <XIcon size={18} /> I Don't Understand
              </button>
            </div>
          ) : (
            <div style={{ display: 'flex', flexDirection: 'column', gap: '16px' }}>

              {isLocalAiLoading ? (
                <div style={{ padding: '40px', background: '#0a0a0a', borderRadius: '12px', display: 'flex', flexDirection: 'column', alignItems: 'center', gap: '16px', border: '1px solid #222' }}>
                  <Timer className="animate-spin" size={28} color="#888" />
                  <span style={{ color: '#a1a1aa', fontWeight: 500, fontSize: '0.95rem', letterSpacing: '-0.3px' }}>Analyzing documentation and preparing explanation...</span>
                </div>
              ) : localAiExplanation ? (
                <div style={{ padding: '30px', background: '#0a0a0a', borderRadius: '16px', border: '1px solid #222', boxShadow: '0 20px 40px rgba(0,0,0,0.4)' }}>
                  <div style={{ display: 'flex', alignItems: 'center', gap: '10px', marginBottom: '24px', paddingBottom: '16px', borderBottom: '1px solid #222' }}>
                    <div style={{ width: '8px', height: '8px', borderRadius: '50%', background: '#3b82f6' }}></div>
                    <h4 style={{ margin: 0, fontSize: '1.15rem', color: '#f8fafc', fontWeight: 600, letterSpacing: '-0.3px' }}>Concept Breakdown</h4>
                  </div>

                  <div className="markdown-content" style={{ fontSize: '0.95rem', lineHeight: '1.7', color: '#cbd5e1' }}>
                    <ReactMarkdown rehypePlugins={[rehypeRaw]} remarkPlugins={[remarkGfm]} components={customMarkdownComponents}>
                      {localAiExplanation}
                    </ReactMarkdown>
                  </div>

                  <div style={{ marginTop: '32px', paddingTop: '24px', borderTop: '1px solid #222' }}>
                    <p style={{ margin: '0 0 12px 0', fontSize: '0.9rem', color: '#94a3b8', fontWeight: 500 }}>Still unclear? Ask a follow-up question:</p>
                    <div style={{ display: 'flex', gap: '12px', alignItems: 'flex-start' }}>
                      <textarea
                        value={doubtText}
                        onChange={(e) => setDoubtText(e.target.value)}
                        placeholder="e.g., Can you explain the library analogy again?"
                        style={{ flex: 1, minHeight: '60px', background: '#111', border: '1px solid #333', borderRadius: '8px', padding: '14px 16px', color: '#fff', fontSize: '0.9rem', fontFamily: 'inherit', resize: 'vertical', outline: 'none', transition: 'border-color 0.2s' }}
                        onFocus={(e) => e.target.style.borderColor = '#666'}
                        onBlur={(e) => e.target.style.borderColor = '#333'}
                      />
                      <button
                        onClick={() => {
                          if (!doubtText.trim()) return;
                          handleLocalAiExplanation(doubtText);
                          setDoubtText('');
                        }}
                        style={{ background: '#6366f1', color: '#fff', border: 'none', padding: '12px 24px', borderRadius: '8px', fontWeight: 600, cursor: 'pointer', display: 'flex', alignItems: 'center', gap: '8px', whiteSpace: 'nowrap', transition: 'background 0.2s', boxShadow: '0 2px 5px rgba(0,0,0,0.2)' }}
                        onMouseEnter={(e) => e.currentTarget.style.background = '#4f46e5'}
                        onMouseLeave={(e) => e.currentTarget.style.background = '#6366f1'}
                      >
                        Ask Follow-up
                      </button>
                    </div>
                  </div>

                  <button
                    onClick={() => { setIsDoubtPromptOpen(false); setLocalAiExplanation(null); }}
                    style={{ marginTop: '24px', background: 'transparent', color: '#64748b', border: 'none', fontSize: '0.85rem', fontWeight: 500, cursor: 'pointer', textDecoration: 'none', padding: 0 }}
                    onMouseEnter={(e) => e.currentTarget.style.color = '#fff'}
                    onMouseLeave={(e) => e.currentTarget.style.color = '#64748b'}
                  >
                    Close Explanation
                  </button>
                </div>
              ) : (
                <div style={{ padding: '24px', background: '#0a0a0a', borderRadius: '12px', border: '1px solid #222' }}>
                  <p style={{ margin: '0 0 16px 0', fontSize: '0.95rem', color: '#e2e8f0', fontWeight: 500 }}>What specific part is confusing?</p>
                  <textarea
                    value={doubtText}
                    onChange={(e) => setDoubtText(e.target.value)}
                    placeholder="e.g., I didn't get how Time Complexity works for nested loops..."
                    style={{ width: '100%', minHeight: '120px', background: '#111', border: '1px solid #333', borderRadius: '8px', padding: '16px', color: '#fff', fontSize: '0.95rem', fontFamily: 'inherit', resize: 'vertical', outline: 'none', transition: 'border-color 0.2s' }}
                    onFocus={(e) => e.target.style.borderColor = '#666'}
                    onBlur={(e) => e.target.style.borderColor = '#333'}
                  />
                  <div style={{ display: 'flex', gap: '12px', marginTop: '20px' }}>
                    <button
                      onClick={() => {
                        if (!doubtText.trim()) return;
                        handleLocalAiExplanation(doubtText);
                        setDoubtText('');
                      }}
                      style={{ background: '#7c3aed', color: '#fff', border: 'none', padding: '12px 28px', borderRadius: '8px', fontSize: '0.95rem', fontWeight: 600, cursor: 'pointer', transition: 'background 0.2s', boxShadow: '0 1px 3px rgba(0,0,0,0.1)' }}
                      onMouseEnter={(e) => e.currentTarget.style.background = '#6d28d9'}
                      onMouseLeave={(e) => e.currentTarget.style.background = '#7c3aed'}
                    >
                      Explain Concept
                    </button>
                    <button
                      onClick={() => setIsDoubtPromptOpen(false)}
                      style={{ background: '#1a1a1a', color: '#a1a1aa', border: '1px solid #333', padding: '12px 24px', borderRadius: '8px', fontSize: '0.95rem', fontWeight: 500, cursor: 'pointer', transition: 'all 0.2s' }}
                      onMouseEnter={(e) => { e.currentTarget.style.background = '#222'; e.currentTarget.style.color = '#e2e8f0'; }}
                      onMouseLeave={(e) => { e.currentTarget.style.background = '#1a1a1a'; e.currentTarget.style.color = '#a1a1aa'; }}
                    >
                      Cancel
                    </button>
                  </div>
                </div>
              )}
            </div>
          )}
        </div>
      )}

      {/* Fallback for tasks/questions missing content */}
      {!activeTask.content && activeTask.resource && !activeTask.link && (
        <h2 style={{ fontSize: '1.6rem', marginBottom: '20px', color: '#fff' }}>{activeTask.resource}</h2>
      )}

      {/* GAMIFIED PRACTICE QUEST SECTION - MOCKUP PERFECT DESIGN */}
      {activeTask.tasks && (
        <div style={{ marginTop: '30px' }}>

          {/* Interactive Problem Cards Matching User Mockup Design */}
          <div style={{ display: 'flex', flexDirection: 'column', gap: '22px' }}>
            {activeTask.tasks.filter((t: any) => {
              const contentLower = (t.content || '').toLowerCase();
              return !(contentLower.includes('explain it in your own words') || contentLower.includes('answer in your own words'));
            }).map((t: any, idx: number) => {
              // use a persistent index for state to not break if array length changes, or use the original index
              const i = activeTask.tasks.indexOf(t);
              const nameParts = (t.name || '').split(/—|:/);
              let badgeText = nameParts.length > 1 ? nameParts[0].trim() : `PROBLEM ${i + 1}`;
              if (nameParts.length === 1 && activeTask?.title?.toLowerCase().includes('challenge')) {
                badgeText = 'STEP';
              }
              let titleText = nameParts.length > 1 ? nameParts.slice(1).join(':').trim() : (t.name || '');
              titleText = titleText.replace(/^(\d+)(?!\.)\s/, '$1. ');

              const isSolved = solvedTaskIndices.includes(i);
              const isRevealed = revealedSolutionIndices.includes(i);

              const diffPills = [
                { label: 'EASY • 2 MINS', color: '#34d399', bg: 'rgba(52, 211, 153, 0.12)', border: 'rgba(52, 211, 153, 0.4)' },
                { label: 'MEDIUM • 5 MINS', color: '#fbbf24', bg: 'rgba(251, 191, 36, 0.12)', border: 'rgba(251, 191, 36, 0.4)' },
                { label: 'HARD • 8 MINS', color: '#f87171', bg: 'rgba(248, 113, 113, 0.12)', border: 'rgba(248, 113, 113, 0.4)' }
              ];
              let currentDiff = diffPills[i % diffPills.length];
              if (t.difficulty) {
                const diffUpper = t.difficulty.toUpperCase();
                const matchingTheme = diffPills.find(p => p.label.startsWith(diffUpper)) || diffPills[1];
                currentDiff = {
                  ...matchingTheme,
                  label: `${diffUpper} • ${t.timeHint || matchingTheme.label.split(' • ')[1]}`
                };
              }

              return (
                <div
                  key={i}
                  style={{
                    padding: '24px 28px',
                    background: isSolved ? '#0a0a0a' : '#111111',
                    borderRadius: '16px',
                    border: isSolved ? '1px solid rgba(16, 185, 129, 0.3)' : '1px solid #222',
                    display: 'flex',
                    flexDirection: 'column',
                    gap: '18px',
                    boxShadow: '0 10px 40px rgba(0, 0, 0, 0.5)',
                    transition: 'all 0.3s cubic-bezier(0.4, 0, 0.2, 1)'
                  }}
                >
                  {/* Top Header Row Matching Mockup */}
                  <div style={{ display: 'flex', justifyContent: 'space-between', alignItems: 'center', flexWrap: 'wrap', gap: '12px' }}>
                    <div style={{ display: 'flex', alignItems: 'center', gap: '12px', flexWrap: 'wrap' }}>
                      <span style={{
                        background: '#111',
                        color: '#e2e8f0',
                        border: '1px solid #333',
                        padding: '4px 12px',
                        borderRadius: '6px',
                        fontSize: '0.75rem',
                        fontWeight: 600,
                        letterSpacing: '0.3px',
                        textTransform: 'uppercase',
                        display: 'flex',
                        alignItems: 'center',
                        gap: '6px'
                      }}>
                        {badgeText}
                      </span>

                      {/* Title */}
                      <h4 style={{ color: '#ffffff', fontSize: '1.1rem', fontWeight: 700, margin: 0 }}>
                        {titleText}
                      </h4>
                    </div>

                    {/* Action Buttons / Badges */}
                    <div style={{ display: 'flex', alignItems: 'center', gap: '10px' }}>
                      <span style={{
                        background: '#111',
                        color: currentDiff.color,
                        border: '1px solid #333',
                        padding: '4px 12px',
                        borderRadius: '6px',
                        fontSize: '0.75rem',
                        fontWeight: 600,
                        letterSpacing: '0.3px',
                        display: 'flex',
                        alignItems: 'center',
                        gap: '6px'
                      }}>
                        {currentDiff.label}
                      </span>
                      {t.link && (
                        <a
                          href={t.link}
                          onClick={(e) => handleLinkClick(e, t.link)}
                          style={{
                            cursor: 'pointer',
                            padding: '6px 14px',
                            background: 'var(--bg-card)',
                            border: '1px solid rgba(168, 85, 247, 0.4)',
                            color: '#e9d5ff',
                            fontSize: '0.8rem',
                            textDecoration: 'none',
                            borderRadius: '9999px',
                            fontWeight: 700,
                            display: 'flex',
                            alignItems: 'center',
                            gap: '6px',
                            boxShadow: '0 2px 5px rgba(0,0,0,0.2)',
                            transition: 'all 0.2s'
                          }}
                          onMouseEnter={(e) => { e.currentTarget.style.transform = 'scale(1.03)'; }}
                          onMouseLeave={(e) => { e.currentTarget.style.transform = 'scale(1)'; }}
                        >
                          Solve on Platform ↗
                        </a>
                      )}
                    </div>
                  </div>

                  {/* Body Content Split into Problem Statement & Task */}
                  {t.content && (() => {
                    const taskParts = t.content.split(/(?=\*\*Expected Query:\*\*|\*\*Expected Output:\*\*|\*\*Solution:\*\*|\*\*Answer:\*\*)/i);
                    let questionText = taskParts[0] || t.content;
                    const solutionText = taskParts.slice(1).join('\n\n');

                    // Pre-process markdown to ensure interactive prompts always appear at the very bottom
                    const interactiveRegex = /(answer in your own words:?|write the time complexity:?|write the output:?|write your answer:?)/i;
                    const match = questionText.match(interactiveRegex);
                    if (match) {
                      const matchedText = match[0];
                      // Escape the matched text for regex replacement
                      const escapedMatch = matchedText.replace(/[.*+?^${}()|[\]\\]/g, '\\$&');
                      questionText = questionText.replace(new RegExp(escapedMatch + '\\s*\\n*', 'i'), '');
                      questionText = questionText.trim() + '\n\n' + matchedText;
                    }

                    return (
                      <div style={{ paddingTop: '8px' }}>
                        {/* Task Container Matching Mockup Glass Styling */}
                        <div className="markdown-content" style={{
                          fontSize: '0.98rem',
                          lineHeight: '1.7',
                          color: '#cbd5e1',
                          marginBottom: '20px',
                          padding: '0'
                        }}>
                          <ReactMarkdown rehypePlugins={[rehypeRaw]}
                            remarkPlugins={[remarkGfm]}
                            components={customMarkdownComponents}
                          >
                            {questionText.replace(INTERACTIVE_TRIGGER_REGEX, '')}
                          </ReactMarkdown>
                        </div>

                        {/* Interactive Solution Section */}
                        {solutionText && (
                          <div style={{ marginTop: '4px' }}>
                            <button
                              onClick={() => toggleSolution(i)}
                              style={{
                                background: isRevealed ? '#111' : 'transparent',
                                border: '1px solid #333',
                                color: isRevealed ? '#fff' : '#a1a1aa',
                                padding: '8px 18px',
                                borderRadius: '8px',
                                fontSize: '0.82rem',
                                fontWeight: 600,
                                cursor: 'pointer',
                                display: 'flex',
                                alignItems: 'center',
                                gap: '8px',
                                transition: 'all 0.2s ease',
                                boxShadow: isRevealed ? '0 4px 15px rgba(168, 85, 247, 0.25)' : 'none'
                              }}
                              onMouseEnter={(e) => { e.currentTarget.style.transform = 'translateY(-1px)'; }}
                              onMouseLeave={(e) => { e.currentTarget.style.transform = 'translateY(0)'; }}
                            >
                              {isRevealed ? <EyeOff size={15} color="#c084fc" /> : <Eye size={15} color="#c084fc" />}
                              {isRevealed ? 'Hide Solution Code' : 'Reveal Solution & Query 💡'}
                            </button>

                            {/* Revealed Solution Box Matching Mockup Green Accent Styling */}
                            {isRevealed && (
                              <div style={{
                                marginTop: '14px',
                                borderLeft: '4px solid #10b981',
                                background: 'linear-gradient(135deg, rgba(16, 185, 129, 0.12) 0%, rgba(6, 78, 59, 0.25) 100%)',
                                border: '1px solid rgba(16, 185, 129, 0.3)',
                                borderRadius: '14px',
                                padding: '18px 22px',
                                animation: 'fadeIn 0.3s cubic-bezier(0.16, 1, 0.3, 1)'
                              }}>
                                <ReactMarkdown rehypePlugins={[rehypeRaw]}
                                  remarkPlugins={[remarkGfm]}
                                  components={customMarkdownComponents}
                                >
                                  {solutionText.replace(INTERACTIVE_TRIGGER_REGEX, '')}
                                </ReactMarkdown>
                              </div>
                            )}
                          </div>
                        )}
                      </div>
                    );
                  })()}
                </div>
              );
            })}
          </div>

          {/* AI-Generated Extra Questions */}
          {aiGeneratedTasks.length > 0 && (
            <div style={{ display: 'flex', flexDirection: 'column', gap: '22px', marginTop: '8px' }}>
              {aiGeneratedTasks.map((t: any, i: number) => {
                const isAiSolved = aiSolvedIndices.includes(i);
                const diffPills = [
                  { label: 'EASY • 2 MINS', color: '#34d399', bg: 'rgba(52, 211, 153, 0.12)', border: 'rgba(52, 211, 153, 0.4)' },
                  { label: 'MEDIUM • 5 MINS', color: '#fbbf24', bg: 'rgba(251, 191, 36, 0.12)', border: 'rgba(251, 191, 36, 0.4)' },
                  { label: 'HARD • 8 MINS', color: '#f87171', bg: 'rgba(248, 113, 113, 0.12)', border: 'rgba(248, 113, 113, 0.4)' },
                ];
                let currentDiff = diffPills[i % diffPills.length];
                if (t.difficulty) {
                  const diffUpper = t.difficulty.toUpperCase();
                  const matchingTheme = diffPills.find(p => p.label.startsWith(diffUpper)) || diffPills[1];
                  currentDiff = {
                    ...matchingTheme,
                    label: `${diffUpper} • ${t.timeHint || matchingTheme.label.split(' • ')[1]}`
                  };
                }
                const nameParts = (t.name || '').split('—');
                const badgeText = nameParts.length > 1 ? nameParts[0].trim() : `AI CHALLENGE ${i + 1}`;
                const titleText = nameParts.length > 1 ? nameParts.slice(1).join('—').trim() : t.name;
                return (
                  <div key={`ai-${i}`} style={{
                    padding: '24px 28px',
                    background: isAiSolved ? 'linear-gradient(145deg, #062e26 0%, #080d1e 100%)' : 'linear-gradient(145deg, #09100a 0%, #0a0d1e 100%)',
                    borderRadius: '20px',
                    border: isAiSolved ? '1.5px solid rgba(52, 211, 153, 0.5)' : '1px solid rgba(52, 211, 153, 0.25)',
                    display: 'flex', flexDirection: 'column', gap: '18px',
                    boxShadow: '0 0 35px rgba(52, 211, 153, 0.08), 0 10px 40px rgba(0,0,0,0.5)',
                  }}>
                    <div style={{ display: 'flex', justifyContent: 'space-between', alignItems: 'center', flexWrap: 'wrap', gap: '12px' }}>
                      <div style={{ display: 'flex', alignItems: 'center', gap: '12px', flexWrap: 'wrap' }}>
                        <span style={{ background: 'rgba(52, 211, 153, 0.15)', color: '#6ee7b7', border: '1px solid rgba(52, 211, 153, 0.4)', padding: '5px 14px', borderRadius: '9999px', fontSize: '0.78rem', fontWeight: 800, letterSpacing: '0.6px', textTransform: 'uppercase' as const, display: 'flex', alignItems: 'center', gap: '6px' }}>
                          <Sparkles size={13} color="#34d399" /> {badgeText}
                        </span>
                        <h4 style={{ color: '#ffffff', fontSize: '1.4rem', fontWeight: 800, margin: 0 }}>{titleText}</h4>
                      </div>
                      <div style={{ display: 'flex', alignItems: 'center', gap: '10px' }}>
                        <span style={{ background: currentDiff.bg, color: currentDiff.color, border: `1px solid ${currentDiff.border}`, padding: '5px 14px', borderRadius: '9999px', fontSize: '0.75rem', fontWeight: 800 }}>
                          {currentDiff.label}
                        </span>
                        <button onClick={() => setAiSolvedIndices(prev => prev.includes(i) ? prev.filter(x => x !== i) : [...prev, i])}
                          style={{ background: isAiSolved ? 'linear-gradient(135deg, #10b981, #059669)' : 'rgba(52, 211, 153, 0.12)', border: isAiSolved ? 'none' : '1px solid rgba(52, 211, 153, 0.35)', color: isAiSolved ? '#fff' : '#6ee7b7', padding: '6px 16px', borderRadius: '9999px', fontSize: '0.8rem', fontWeight: 800, cursor: 'pointer', display: 'flex', alignItems: 'center', gap: '6px' }}>
                          {isAiSolved ? <CheckCircle2 size={15} color="#fff" /> : <Bookmark size={15} color="#34d399" />}
                          {isAiSolved ? 'Solved (+50 XP)' : 'Mark Solved'}
                        </button>
                      </div>
                    </div>
                    <div style={{ background: 'rgba(10, 25, 15, 0.5)', border: '1px solid rgba(52, 211, 153, 0.2)', borderRadius: '14px', padding: '18px 22px' }}>
                      {t.code && <InteractiveTerminalBlock codeString={t.code} langLabel="PYTHON" />}
                      <ReactMarkdown rehypePlugins={[rehypeRaw]} remarkPlugins={[remarkGfm]} components={customMarkdownComponents}>{(t.content || '').replace(INTERACTIVE_TRIGGER_REGEX, '')}</ReactMarkdown>


                    </div>
                  </div>
                );
              })}
            </div>
          )}

          {/* More Practice Questions Button */}
          <div style={{ display: 'flex', flexDirection: 'column', alignItems: 'center', gap: '10px', marginTop: '28px', marginBottom: '10px' }}>
            <style>{`@keyframes spin { from { transform: rotate(0deg); } to { transform: rotate(360deg); } }`}</style>
            <button
              onClick={handleMoreQuestions}
              disabled={isGeneratingMore}
              style={{
                background: isGeneratingMore
                  ? 'rgba(168, 85, 247, 0.05)'
                  : 'rgba(168, 85, 247, 0.1)',
                border: '1px solid var(--border-color)',
                color: isGeneratingMore ? '#64748b' : '#c084fc',
                padding: '14px 36px',
                borderRadius: '10px',
                fontSize: '0.95rem',
                fontWeight: 700,
                cursor: isGeneratingMore ? 'not-allowed' : 'pointer',
                display: 'flex',
                alignItems: 'center',
                gap: '8px',
                letterSpacing: '0.3px',
                boxShadow: isGeneratingMore ? 'none' : '0 4px 15px rgba(168, 85, 247, 0.15)',
                transition: 'all 0.2s',
              }}
              onMouseEnter={(e) => { if (!isGeneratingMore) { e.currentTarget.style.background = 'rgba(168, 85, 247, 0.2)'; } }}
              onMouseLeave={(e) => { e.currentTarget.style.background = isGeneratingMore ? 'rgba(168, 85, 247, 0.05)' : 'rgba(168, 85, 247, 0.1)'; }}
            >
              {isGeneratingMore ? (
                <>
                  <span style={{ display: 'inline-block', animation: 'spin 1s linear infinite' }}>⟳</span>
                  Preparing questions...
                </>
              ) : (
                <>
                  + More Practice Questions
                </>
              )}
            </button>
            {generateMoreError && (
              <div style={{ color: '#f87171', fontSize: '0.82rem', fontWeight: 600, background: 'rgba(239, 68, 68, 0.1)', border: '1px solid rgba(239, 68, 68, 0.3)', padding: '8px 16px', borderRadius: '8px', maxWidth: '420px', textAlign: 'center' }}>
                ⚠️ {generateMoreError}
              </div>
            )}
          </div>
        </div>
      )}

      {/* Draggable In-App Browser Floating Window */}
      {iframeUrl && (
        <div
          onPointerDown={handlePointerDown}
          onPointerMove={handlePointerMove}
          onPointerUp={handlePointerUp}
          style={{
            position: 'fixed',
            top: position.y,
            left: position.x,
            width: '640px',
            maxWidth: '90vw',
            height: '850px',
            maxHeight: '92vh',
            background: '#fff',
            borderRadius: '14px',
            overflow: 'hidden',
            display: 'flex',
            flexDirection: 'column',
            boxShadow: '0 25px 80px rgba(0, 0, 0, 0.85), 0 0 0 1px rgba(255,255,255,0.2)',
            zIndex: 9999999,
            resize: 'both',
            minWidth: '400px',
            minHeight: '320px',
            cursor: isDragging ? 'grabbing' : 'default'
          }}
        >
          {/* Header */}
          <div
            style={{
              background: '#181825',
              height: '48px',
              display: 'flex',
              alignItems: 'center',
              justifyContent: 'space-between',
              padding: '0 15px',
              borderBottom: '1px solid rgba(255,255,255,0.1)',
              cursor: isDragging ? 'grabbing' : 'grab',
              userSelect: 'none'
            }}
          >
            <div style={{ display: 'flex', alignItems: 'center', gap: '12px', overflow: 'hidden' }}>
              <div style={{ display: 'flex', gap: '8px', minWidth: '40px' }}>
                <div style={{ width: '12px', height: '12px', borderRadius: '50%', background: '#ef4444', cursor: 'pointer' }} onClick={() => setIframeUrl(null)}></div>
                <div style={{ width: '12px', height: '12px', borderRadius: '50%', background: '#eab308' }}></div>
                <div style={{ width: '12px', height: '12px', borderRadius: '50%', background: '#10b981' }}></div>
              </div>
              <span style={{ fontSize: '0.8rem', color: '#a1a1aa', fontFamily: 'monospace', whiteSpace: 'nowrap', overflow: 'hidden', textOverflow: 'ellipsis' }}>
                {iframeUrl}
              </span>
            </div>

            <div style={{ display: 'flex', alignItems: 'center', gap: '10px' }}>
              <a href={iframeUrl} target="_blank" rel="noreferrer" style={{ color: '#a1a1aa', textDecoration: 'none', display: 'flex', alignItems: 'center', gap: '4px', fontSize: '0.75rem' }}>
                <ExternalLink size={12} /> External
              </a>
              <button onClick={() => setIframeUrl(null)} style={{ background: 'transparent', border: 'none', color: '#a1a1aa', cursor: 'pointer' }}>
                <XIcon size={16} />
              </button>
            </div>
          </div>

          {/* Iframe Content */}
          <div style={{ flex: 1, position: 'relative', background: '#fff' }}>
            {proxyLoading ? (
              <div style={{ display: 'flex', height: '100%', alignItems: 'center', justifyContent: 'center', flexDirection: 'column', gap: '12px', color: '#64748b' }}>
                <Timer className="animate-spin" size={24} color="#9333ea" />
                <span style={{ fontSize: '0.85rem' }}>Bypassing frame security policy...</span>
              </div>
            ) : proxyHtml ? (
              <iframe
                srcDoc={proxyHtml}
                title="Proxy Website Content"
                style={{ width: '100%', height: '100%', border: 'none' }}
                sandbox="allow-scripts allow-same-origin allow-forms"
              />
            ) : (
              <iframe
                src={iframeUrl}
                title="Official Website Documentation"
                style={{ width: '100%', height: '100%', border: 'none' }}
              />
            )}
          </div>
        </div>
      )}

      {/* Invisible element to detect when user has scrolled to the bottom of the documentation */}
      <div 
        ref={(el) => {
          if (el && activeTask?.id) {
            const observer = new IntersectionObserver((entries) => {
              if (entries[0].isIntersecting) {
                useLearningStore.getState().recordEvidence(activeTask.id, 'scrolled_to_bottom', true);
                observer.disconnect();
              }
            }, { threshold: 0.1 });
            observer.observe(el);
          }
        }} 
        style={{ height: '50px', width: '100%', marginTop: '40px' }} 
      />
    </div>
  );
};
