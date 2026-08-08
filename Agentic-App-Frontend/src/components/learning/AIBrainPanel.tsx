import React, { useState } from 'react';
import { 
  BrainCircuit, Zap, Clock, HardDrive, BookOpen, ExternalLink, 
  AlertTriangle, CheckCircle2, TrendingUp, RefreshCw, Layers, Sparkles, Play
} from 'lucide-react';
import { useLearningStore } from '../../store/useLearningStore';

interface AIBrainPanelProps {
  isOpen: boolean;
  onClose: () => void;
}

export const AIBrainPanel: React.FC<AIBrainPanelProps> = ({ isOpen, onClose }) => {
  const { dayData, activeMissionId, activeTaskId } = useLearningStore();
  const [activeTab, setActiveTab] = useState<'analysis' | 'dryrun' | 'leetcode' | 'revision'>('analysis');
  const [isAnalyzing, setIsAnalyzing] = useState(false);
  const [dryRunStep, setDryRunStep] = useState(0);

  if (!isOpen) return null;

  const activeMission = dayData?.missions?.find((m: any) => m.id === activeMissionId);
  const activeTask = activeMission?.tasks?.find((t: any) => t.id === activeTaskId || t.id === '01');

  // Dynamic analysis based on current task
  const conceptsUsed = activeTask?.projectDetails?.concepts || ["Variables", "Conditionals", "Loops", "Collections"];

  const dryRunSteps = [
    { step: 1, line: 2, desc: "Initialize empty task container `tasks = []` in memory.", vars: { tasks: "[]" } },
    { step: 2, line: 6, desc: "Prompt user for input and convert string using `.lower()`.", vars: { user_input: '"Python Homework"' } },
    { step: 3, line: 12, desc: "Scan keyword map `categories['Study']` for match.", vars: { match_found: "True", category: '"📖 Study"' } },
    { step: 4, line: 18, desc: "Append dict `{title: 'Python Homework', category: 'Study'}` to list.", vars: { tasks_length: "1" } }
  ];

  const handleReAnalyze = () => {
    setIsAnalyzing(true);
    setTimeout(() => {
      setIsAnalyzing(false);
    }, 600);
  };

  return (
    <div style={{
      position: 'fixed',
      top: 0,
      right: 0,
      bottom: 0,
      width: '420px',
      background: 'rgba(11, 15, 25, 0.95)',
      backdropFilter: 'blur(16px)',
      borderLeft: '1px solid rgba(168, 85, 247, 0.3)',
      boxShadow: '-10px 0 40px rgba(0, 0, 0, 0.7)',
      zIndex: 100,
      display: 'flex',
      flexDirection: 'column',
      color: '#e2e8f0',
      animation: 'slideLeft 0.3s cubic-bezier(0.16, 1, 0.3, 1)'
    }}>
      {/* Top Header */}
      <div style={{
        padding: '16px 20px',
        borderBottom: '1px solid rgba(255, 255, 255, 0.08)',
        display: 'flex',
        alignItems: 'center',
        justifyContent: 'space-between',
        background: 'linear-gradient(90deg, rgba(168, 85, 247, 0.15), rgba(59, 130, 246, 0.15))'
      }}>
        <div style={{ display: 'flex', alignItems: 'center', gap: '10px' }}>
          <div style={{
            width: '32px',
            height: '32px',
            borderRadius: '8px',
            background: 'linear-gradient(135deg, #a855f7, #3b82f6)',
            display: 'flex',
            alignItems: 'center',
            justifyContent: 'center',
            boxShadow: '0 0 15px rgba(168, 85, 247, 0.4)'
          }}>
            <BrainCircuit size={18} color="#fff" />
          </div>
          <div>
            <h3 style={{ margin: 0, fontSize: '0.95rem', fontWeight: 700, color: '#fff', display: 'flex', alignItems: 'center', gap: '6px' }}>
              🧠 AI Learning Brain
              <span style={{ fontSize: '0.65rem', background: 'rgba(168, 85, 247, 0.25)', color: '#d8b4fe', padding: '2px 6px', borderRadius: '4px', border: '1px solid rgba(168, 85, 247, 0.4)' }}>
                PRO
              </span>
            </h3>
            <p style={{ margin: 0, fontSize: '0.75rem', color: '#94a3b8' }}>
              Real-time Code Intelligence & Pedagogy
            </p>
          </div>
        </div>

        <div style={{ display: 'flex', alignItems: 'center', gap: '8px' }}>
          <button 
            onClick={handleReAnalyze} 
            title="Re-analyze Code"
            style={{ background: 'rgba(255,255,255,0.05)', border: '1px solid rgba(255,255,255,0.1)', color: '#94a3b8', padding: '6px', borderRadius: '6px', cursor: 'pointer' }}
          >
            <RefreshCw size={14} className={isAnalyzing ? 'animate-spin' : ''} />
          </button>
          <button 
            onClick={onClose}
            style={{ background: 'rgba(255,255,255,0.05)', border: '1px solid rgba(255,255,255,0.1)', color: '#94a3b8', padding: '6px 10px', borderRadius: '6px', cursor: 'pointer', fontSize: '0.8rem' }}
          >
            ✕
          </button>
        </div>
      </div>

      {/* Tabs */}
      <div style={{
        display: 'flex',
        padding: '8px 12px',
        gap: '6px',
        borderBottom: '1px solid rgba(255, 255, 255, 0.05)',
        background: '#0b0f19'
      }}>
        {[
          { id: 'analysis', label: '⚡ Analysis', icon: Zap },
          { id: 'dryrun', label: '🧪 Dry Run', icon: Play },
          { id: 'leetcode', label: '🧩 LeetCode', icon: BookOpen },
          { id: 'revision', label: '📚 Revision', icon: Layers }
        ].map(tab => (
          <button
            key={tab.id}
            onClick={() => setActiveTab(tab.id as any)}
            style={{
              flex: 1,
              padding: '6px 8px',
              borderRadius: '6px',
              border: activeTab === tab.id ? '1px solid rgba(168, 85, 247, 0.4)' : '1px solid transparent',
              background: activeTab === tab.id ? 'rgba(168, 85, 247, 0.15)' : 'transparent',
              color: activeTab === tab.id ? '#d8b4fe' : '#94a3b8',
              fontSize: '0.75rem',
              fontWeight: activeTab === tab.id ? 600 : 400,
              cursor: 'pointer',
              transition: 'all 0.2s'
            }}
          >
            {tab.label}
          </button>
        ))}
      </div>

      {/* Main Content Area */}
      <div style={{ flex: 1, overflowY: 'auto', padding: '20px', display: 'flex', flexDirection: 'column', gap: '20px' }}>
        
        {activeTab === 'analysis' && (
          <>
            {/* Concept Detection Card */}
            <div style={{
              background: 'rgba(255, 255, 255, 0.02)',
              border: '1px solid rgba(255, 255, 255, 0.08)',
              borderRadius: '12px',
              padding: '16px'
            }}>
              <div style={{ fontSize: '0.8rem', fontWeight: 600, color: '#a855f7', textTransform: 'uppercase', letterSpacing: '0.5px', marginBottom: '10px', display: 'flex', alignItems: 'center', gap: '6px' }}>
                <Sparkles size={14} /> Concepts Detected
              </div>
              <div style={{ display: 'flex', flexWrap: 'wrap', gap: '6px' }}>
                {conceptsUsed.map((concept: string, idx: number) => (
                  <span key={idx} style={{
                    fontSize: '0.75rem',
                    background: 'rgba(59, 130, 246, 0.15)',
                    color: '#93c5fd',
                    border: '1px solid rgba(59, 130, 246, 0.3)',
                    padding: '4px 10px',
                    borderRadius: '20px',
                    fontWeight: 500
                  }}>
                    {concept}
                  </span>
                ))}
              </div>
            </div>

            {/* Time & Space Complexity Card */}
            <div style={{
              display: 'grid',
              gridTemplateColumns: '1fr 1fr',
              gap: '12px'
            }}>
              <div style={{
                background: 'rgba(16, 185, 129, 0.05)',
                border: '1px solid rgba(16, 185, 129, 0.2)',
                borderRadius: '10px',
                padding: '12px'
              }}>
                <div style={{ display: 'flex', alignItems: 'center', gap: '6px', color: '#10b981', fontSize: '0.75rem', fontWeight: 600 }}>
                  <Clock size={14} /> Time Complexity
                </div>
                <div style={{ fontSize: '1.2rem', fontWeight: 700, color: '#fff', marginTop: '6px' }}>
                  O(N)
                </div>
                <div style={{ fontSize: '0.7rem', color: '#94a3b8', marginTop: '2px' }}>
                  Linear iteration through tasks
                </div>
              </div>

              <div style={{
                background: 'rgba(59, 130, 246, 0.05)',
                border: '1px solid rgba(59, 130, 246, 0.2)',
                borderRadius: '10px',
                padding: '12px'
              }}>
                <div style={{ display: 'flex', alignItems: 'center', gap: '6px', color: '#3b82f6', fontSize: '0.75rem', fontWeight: 600 }}>
                  <HardDrive size={14} /> Space Complexity
                </div>
                <div style={{ fontSize: '1.2rem', fontWeight: 700, color: '#fff', marginTop: '6px' }}>
                  O(N)
                </div>
                <div style={{ fontSize: '0.7rem', color: '#94a3b8', marginTop: '2px' }}>
                  Dynamic list allocation
                </div>
              </div>
            </div>

            {/* Mastery Progress */}
            <div style={{
              background: 'rgba(255, 255, 255, 0.02)',
              border: '1px solid rgba(255, 255, 255, 0.08)',
              borderRadius: '12px',
              padding: '16px'
            }}>
              <div style={{ display: 'flex', justifyContent: 'space-between', alignItems: 'center', marginBottom: '8px' }}>
                <span style={{ fontSize: '0.8rem', fontWeight: 600, color: '#e2e8f0', display: 'flex', alignItems: 'center', gap: '6px' }}>
                  <TrendingUp size={14} color="#a855f7" /> Concept Mastery
                </span>
                <span style={{ fontSize: '0.8rem', fontWeight: 700, color: '#a855f7' }}>78%</span>
              </div>
              <div style={{ width: '100%', height: '8px', background: 'rgba(255,255,255,0.08)', borderRadius: '4px', overflow: 'hidden' }}>
                <div style={{ width: '78%', height: '100%', background: 'linear-gradient(90deg, #a855f7, #3b82f6)', borderRadius: '4px' }} />
              </div>
            </div>

            {/* Optimal Approach Comparison */}
            <div style={{
              background: 'rgba(168, 85, 247, 0.05)',
              border: '1px solid rgba(168, 85, 247, 0.2)',
              borderRadius: '12px',
              padding: '16px'
            }}>
              <div style={{ fontSize: '0.8rem', fontWeight: 600, color: '#d8b4fe', marginBottom: '8px', display: 'flex', alignItems: 'center', gap: '6px' }}>
                <Zap size={14} /> Optimal Approach Suggestion
              </div>
              <p style={{ margin: 0, fontSize: '0.8rem', color: '#cbd5e1', lineHeight: '1.5' }}>
                Instead of searching keys using nested loops, use Python's <code>dict.get(key, fallback)</code> or keyword lookups in a <code>set()</code> for <strong>O(1) constant time</strong> performance!
              </p>
            </div>

            {/* Common Pitfall Warning */}
            <div style={{
              background: 'rgba(239, 68, 68, 0.05)',
              border: '1px solid rgba(239, 68, 68, 0.2)',
              borderRadius: '12px',
              padding: '14px',
              display: 'flex',
              gap: '12px',
              alignItems: 'flex-start'
            }}>
              <AlertTriangle size={18} color="#ef4444" style={{ flexShrink: 0, marginTop: '2px' }} />
              <div>
                <div style={{ fontSize: '0.8rem', fontWeight: 600, color: '#fca5a5' }}>Common Interview Pitfall</div>
                <div style={{ fontSize: '0.75rem', color: '#cbd5e1', marginTop: '4px', lineHeight: '1.4' }}>
                  Forgetting to normalize user input using <code>.lower()</code> will cause string comparison checks to fail when users enter uppercase words.
                </div>
              </div>
            </div>
          </>
        )}

        {activeTab === 'dryrun' && (
          <div style={{ display: 'flex', flexDirection: 'column', gap: '16px' }}>
            <div style={{ fontSize: '0.85rem', fontWeight: 600, color: '#fff', display: 'flex', justifyContent: 'space-between', alignItems: 'center' }}>
              <span>Step-by-Step Execution Trace</span>
              <span style={{ fontSize: '0.75rem', color: '#94a3b8' }}>Step {dryRunStep + 1} of {dryRunSteps.length}</span>
            </div>

            <div style={{
              background: '#070a12',
              border: '1px solid rgba(255, 255, 255, 0.1)',
              borderRadius: '10px',
              padding: '14px'
            }}>
              <div style={{ fontSize: '0.75rem', color: '#a855f7', fontWeight: 600, marginBottom: '6px' }}>
                Line {dryRunSteps[dryRunStep].line}
              </div>
              <div style={{ fontSize: '0.8rem', color: '#e2e8f0', lineHeight: '1.5' }}>
                {dryRunSteps[dryRunStep].desc}
              </div>
            </div>

            {/* State Inspector */}
            <div style={{
              background: 'rgba(255, 255, 255, 0.02)',
              border: '1px solid rgba(255, 255, 255, 0.08)',
              borderRadius: '10px',
              padding: '14px'
            }}>
              <div style={{ fontSize: '0.75rem', fontWeight: 600, color: '#94a3b8', textTransform: 'uppercase', marginBottom: '8px' }}>
                Variables State
              </div>
              {Object.entries(dryRunSteps[dryRunStep].vars).map(([k, v], i) => (
                <div key={i} style={{ display: 'flex', justifyContent: 'space-between', fontSize: '0.8rem', padding: '4px 0', borderBottom: '1px solid rgba(255,255,255,0.03)' }}>
                  <span style={{ color: '#38bdf8', fontFamily: 'monospace' }}>{k}</span>
                  <span style={{ color: '#a3e635', fontFamily: 'monospace' }}>{v}</span>
                </div>
              ))}
            </div>

            {/* Stepper Controls */}
            <div style={{ display: 'flex', gap: '10px' }}>
              <button 
                disabled={dryRunStep === 0}
                onClick={() => setDryRunStep(s => Math.max(0, s - 1))}
                style={{ flex: 1, padding: '8px', borderRadius: '6px', background: dryRunStep === 0 ? 'rgba(255,255,255,0.03)' : 'rgba(255,255,255,0.08)', color: dryRunStep === 0 ? '#475569' : '#fff', border: 'none', cursor: dryRunStep === 0 ? 'not-allowed' : 'pointer' }}
              >
                Previous Step
              </button>
              <button 
                disabled={dryRunStep === dryRunSteps.length - 1}
                onClick={() => setDryRunStep(s => Math.min(dryRunSteps.length - 1, s + 1))}
                style={{ flex: 1, padding: '8px', borderRadius: '6px', background: '#a855f7', color: '#fff', border: 'none', cursor: dryRunStep === dryRunSteps.length - 1 ? 'not-allowed' : 'pointer', fontWeight: 600 }}
              >
                Next Step
              </button>
            </div>
          </div>
        )}

        {activeTab === 'leetcode' && (
          <div style={{ display: 'flex', flexDirection: 'column', gap: '14px' }}>
            <div style={{ fontSize: '0.85rem', fontWeight: 600, color: '#fff' }}>
              Recommended LeetCode Practice
            </div>

            {[
              { id: 217, title: "Contains Duplicate", difficulty: "Easy", topic: "Arrays & Hash Sets" },
              { id: 242, title: "Valid Anagram", difficulty: "Easy", topic: "Strings & Dictionaries" },
              { id: 1, title: "Two Sum", difficulty: "Easy", topic: "Hash Maps & Complement" },
              { id: 49, title: "Group Anagrams", difficulty: "Medium", topic: "Categorization & Hashing" }
            ].map(item => (
              <div key={item.id} style={{
                background: 'rgba(255, 255, 255, 0.02)',
                border: '1px solid rgba(255, 255, 255, 0.08)',
                borderRadius: '10px',
                padding: '14px',
                display: 'flex',
                alignItems: 'center',
                justifyContent: 'space-between'
              }}>
                <div>
                  <div style={{ fontSize: '0.85rem', fontWeight: 600, color: '#e2e8f0', display: 'flex', alignItems: 'center', gap: '8px' }}>
                    #{item.id} {item.title}
                    <span style={{ fontSize: '0.65rem', background: item.difficulty === 'Easy' ? 'rgba(16,185,129,0.15)' : 'rgba(234,179,8,0.15)', color: item.difficulty === 'Easy' ? '#10b981' : '#eab308', padding: '2px 6px', borderRadius: '4px' }}>
                      {item.difficulty}
                    </span>
                  </div>
                  <div style={{ fontSize: '0.75rem', color: '#94a3b8', marginTop: '4px' }}>
                    Topic: {item.topic}
                  </div>
                </div>
                <a 
                  href={`https://leetcode.com/problems/${item.title.toLowerCase().replace(/\s+/g, '-')}/`} 
                  target="_blank" 
                  rel="noreferrer"
                  style={{ color: '#a855f7', padding: '6px', background: 'rgba(168,85,247,0.1)', borderRadius: '6px', display: 'flex', alignItems: 'center' }}
                >
                  <ExternalLink size={14} />
                </a>
              </div>
            ))}
          </div>
        )}

        {activeTab === 'revision' && (
          <div style={{ display: 'flex', flexDirection: 'column', gap: '14px' }}>
            <div style={{ fontSize: '0.85rem', fontWeight: 600, color: '#fff' }}>
              Curriculum & Topic Revision Map
            </div>

            <div style={{
              background: 'rgba(59, 130, 246, 0.05)',
              border: '1px solid rgba(59, 130, 246, 0.2)',
              borderRadius: '10px',
              padding: '14px'
            }}>
              <div style={{ fontSize: '0.8rem', fontWeight: 600, color: '#93c5fd', marginBottom: '6px' }}>
                Recommended Revision: Day 002 & Day 003
              </div>
              <p style={{ margin: 0, fontSize: '0.75rem', color: '#cbd5e1', lineHeight: '1.5' }}>
                Re-visit <strong>Day 002 (Python Collections)</strong> for list mutation techniques and <strong>Day 003 (Dictionaries & Loops)</strong> for fast key-value lookups.
              </p>
            </div>
          </div>
        )}
      </div>

      {/* Footer status */}
      <div style={{
        padding: '12px 20px',
        borderTop: '1px solid rgba(255, 255, 255, 0.08)',
        background: '#070a12',
        fontSize: '0.75rem',
        color: '#94a3b8',
        display: 'flex',
        alignItems: 'center',
        justifyContent: 'space-between'
      }}>
        <span>AI Mentor Model: DeepSeek V3</span>
        <span style={{ color: '#10b981', display: 'flex', alignItems: 'center', gap: '4px' }}>
          <CheckCircle2 size={12} /> Active
        </span>
      </div>
    </div>
  );
};
