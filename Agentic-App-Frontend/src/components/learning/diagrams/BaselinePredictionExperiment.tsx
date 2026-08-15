import React, { useState } from 'react';
import { Terminal, Beaker, Play, CheckCircle2, FlaskConical, ArrowRight, XCircle } from 'lucide-react';

export const BaselinePredictionExperiment: React.FC = () => {
  const [predictions, setPredictions] = useState<Record<string, string>>({});
  const [hasRun, setHasRun] = useState(false);

  const experiments = [
    { id: 'v1', label: 'age', expected: '22' },
    { id: 't1', label: 'type(age)', expected: 'int' },
    { id: 'v2', label: 'next_age', expected: '23' },
    { id: 't2', label: 'type(next_age)', expected: 'int' }
  ];

  const handlePredict = (id: string, value: string) => {
    setPredictions(prev => ({ ...prev, [id]: value }));
  };

  const allPredicted = experiments.every(exp => (predictions[exp.id] || '').trim().length > 0);

  return (
    <div style={{
      width: '100%',
      fontFamily: 'system-ui, -apple-system, sans-serif',
      margin: '0 0 40px 0',
      display: 'flex',
      flexDirection: 'column',
      gap: '24px'
    }}>
      
      {/* 2. SECTION HERO */}
      <div style={{ textAlign: 'center', marginBottom: 0, fontFamily: '"Inter", sans-serif' }}>
        <div className="text-[#94a3b8] text-sm font-extrabold tracking-widest mb-4 uppercase">
          SECTION 02
        </div>
        <h1 style={{ fontSize: '2.25rem', fontWeight: 900, letterSpacing: '-1.5px', marginTop: 0, marginBottom: '16px', color: '#f8fafc' }}>
          Baseline Prediction Lab
        </h1>
      </div>

      <div style={{ display: 'grid', gridTemplateColumns: '1fr 1fr', gap: '24px' }}>
        
        {/* LEFT: CODE */}
        <div style={{ 
          background: '#18181b', borderRadius: '16px', border: '1px solid #27272a',
          overflow: 'hidden', display: 'flex', flexDirection: 'column'
        }}>
          <div style={{ background: '#27272a', padding: '12px 20px', display: 'flex', alignItems: 'center', gap: '8px', borderBottom: '1px solid #3f3f46' }}>
            <Terminal size={14} color="#a1a1aa" />
            <span style={{ color: '#a1a1aa', fontSize: '0.85rem', fontWeight: 600, letterSpacing: '0.5px' }}>EXPERIMENT.PY</span>
          </div>
          <div style={{ padding: '24px', flex: 1, fontFamily: '"JetBrains Mono", monospace', fontSize: '1.1rem', lineHeight: 1.8, color: '#e2e8f0' }}>
            <div><span style={{ color: '#94a3b8' }}>age</span> <span style={{ color: '#f43f5e' }}>=</span> <span style={{ color: '#facc15' }}>22</span></div>
            <div><span style={{ color: '#94a3b8' }}>next_age</span> <span style={{ color: '#f43f5e' }}>=</span> <span style={{ color: '#94a3b8' }}>age</span> <span style={{ color: '#f43f5e' }}>+</span> <span style={{ color: '#facc15' }}>1</span></div>
          </div>
        </div>

        {/* RIGHT: PREDICT */}
        <div style={{ 
          background: 'rgba(245, 158, 11, 0.05)', borderRadius: '16px', border: '1px solid rgba(245, 158, 11, 0.2)',
          padding: '24px', position: 'relative'
        }}>
          <div style={{ fontSize: '0.85rem', color: '#f59e0b', fontWeight: 700, letterSpacing: '1px', marginBottom: '20px', display: 'flex', alignItems: 'center', gap: '8px' }}>
            <FlaskConical size={16} /> YOUR PREDICTIONS
          </div>

          <div style={{ display: 'flex', flexDirection: 'column', gap: '16px' }}>
            {experiments.map(exp => {
              const isMatch = hasRun && predictions[exp.id]?.trim().toLowerCase() === exp.expected.toLowerCase();
              const isWrong = hasRun && !isMatch;

              return (
                <div key={exp.id} style={{ display: 'flex', alignItems: 'center', gap: '12px' }}>
                  <div style={{ width: '120px', fontFamily: '"JetBrains Mono", monospace', color: '#cbd5e1', fontSize: '0.95rem' }}>
                    {exp.label}
                  </div>
                  <ArrowRight size={16} color="#475569" />
                  
                  <div style={{ flex: 1, position: 'relative' }}>
                    <input 
                      type="text"
                      disabled={hasRun}
                      placeholder="?"
                      value={predictions[exp.id] || ''}
                      onChange={(e) => handlePredict(exp.id, e.target.value)}
                      style={{
                        width: '100%',
                        background: hasRun ? (isMatch ? 'rgba(16, 185, 129, 0.1)' : 'rgba(239, 68, 68, 0.1)') : '#000',
                        border: `1px solid ${hasRun ? (isMatch ? '#10b981' : '#ef4444') : '#3f3f46'}`,
                        borderRadius: '8px',
                        padding: '10px 16px',
                        color: hasRun ? (isMatch ? '#10b981' : '#ef4444') : '#f59e0b',
                        fontFamily: '"JetBrains Mono", monospace',
                        fontSize: '1rem',
                        outline: 'none',
                        transition: 'all 0.3s'
                      }}
                    />
                    {hasRun && (
                      <div style={{ position: 'absolute', right: '12px', top: '50%', transform: 'translateY(-50%)' }}>
                        {isMatch ? <CheckCircle2 size={18} color="#10b981" /> : <XCircle size={18} color="#ef4444" />}
                      </div>
                    )}
                  </div>
                  
                  {isWrong && (
                    <div style={{
                      padding: '8px 12px', background: 'rgba(255,255,255,0.05)', borderRadius: '6px',
                      fontFamily: '"JetBrains Mono", monospace', fontSize: '0.85rem', color: '#a1a1aa',
                      animation: 'fadeIn 0.3s'
                    }}>
                      Python: <span style={{ color: '#e2e8f0' }}>{exp.expected}</span>
                    </div>
                  )}
                </div>
              );
            })}
          </div>

          <div style={{ marginTop: '32px', display: 'flex', justifyContent: 'flex-end' }}>
            <button
              onClick={() => setHasRun(true)}
              disabled={!allPredicted || hasRun}
              style={{
                background: hasRun ? '#27272a' : (allPredicted ? '#f59e0b' : '#3f3f46'),
                color: hasRun ? '#a1a1aa' : (allPredicted ? '#000' : '#a1a1aa'),
                border: 'none',
                borderRadius: '8px',
                padding: '12px 24px',
                fontSize: '1rem',
                fontWeight: 700,
                display: 'flex',
                alignItems: 'center',
                gap: '8px',
                cursor: (allPredicted && !hasRun) ? 'pointer' : 'not-allowed',
                transition: 'all 0.3s'
              }}
            >
              <Play size={18} /> RUN & COMPARE
            </button>
          </div>
        </div>
      </div>
      
      {hasRun && (
        <div style={{
          padding: '20px', background: 'rgba(59, 130, 246, 0.05)', border: '1px solid rgba(59, 130, 246, 0.2)',
          borderRadius: '12px', color: '#60a5fa', fontSize: '0.95rem',
          display: 'flex', alignItems: 'center', gap: '12px', animation: 'fadeIn 0.5s'
        }}>
          <FlaskConical size={20} />
          <span><strong>Experiment Complete:</strong> Did your predictions match what Python actually evaluated?</span>
        </div>
      )}

      <style>
        {`
          @keyframes fadeIn {
            from { opacity: 0; transform: translateY(10px); }
            to { opacity: 1; transform: translateY(0); }
          }
        `}
      </style>
    </div>
  );
};
