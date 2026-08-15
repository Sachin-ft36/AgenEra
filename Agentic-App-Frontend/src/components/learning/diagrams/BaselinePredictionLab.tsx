import React, { useState } from 'react';
import { ArrowRight, Terminal as TerminalIcon, Play, CheckCircle2, XCircle, Beaker } from 'lucide-react';
import { useLearningStore } from '../../../store/useLearningStore';

const EngineeringHabit = ({ activeStage }: { activeStage: string }) => {
  const stages = [
    { id: 'predict', label: 'Predict' },
    { id: 'run', label: 'Run' },
    { id: 'compare', label: 'Compare' }
  ];

  return (
    <div style={{ background: '#18181b', borderRadius: '12px', border: '1px solid #27272a', padding: '16px 24px', display: 'flex', alignItems: 'center', justifyContent: 'center', gap: '16px', marginBottom: '32px' }}>
      <div style={{ color: '#a1a1aa', fontSize: '0.8rem', fontWeight: 600, letterSpacing: '1px', marginRight: '16px' }}>ENGINEERING HABIT</div>
      
      {stages.map((stage, i) => (
        <React.Fragment key={stage.id}>
          <div style={{
            display: 'flex', alignItems: 'center', gap: '6px',
            color: activeStage === stage.id ? '#a855f7' : '#52525b',
            fontWeight: activeStage === stage.id ? 700 : 500,
            transition: 'all 0.3s'
          }}>
            {activeStage === stage.id && <div style={{ width: '6px', height: '6px', borderRadius: '50%', background: '#a855f7', animation: 'pulse 1.5s infinite' }} />}
            {stage.label}
          </div>
          {i < stages.length - 1 && <ArrowRight size={14} color="#3f3f46" />}
        </React.Fragment>
      ))}
    </div>
  );
};

export const BaselinePredictionLab: React.FC = () => {
  const { toggleTaskCompleted } = useLearningStore();

  const [ageTypePred, setAgeTypePred] = useState('');
  const [nextAgeValuePred, setNextAgeValuePred] = useState('');
  const [nextAgeTypePred, setNextAgeTypePred] = useState('');
  
  const [stage, setStage] = useState('predict'); // predict -> ready -> running -> compare
  const [termState, setTermState] = useState(0);
  const [error, setError] = useState('');

  const handlePredict = () => {
    if (!ageTypePred || !nextAgeValuePred || !nextAgeTypePred) return;

    if (ageTypePred !== 'int' || nextAgeValuePred !== '23' || nextAgeTypePred !== 'int') {
      setError('Incorrect prediction! Think carefully. What is age? What is 22 + 1? What is the type of a whole number?');
      return;
    }
    
    setError('');
    setStage('running');
    setTermState(1);
    
    setTimeout(() => setTermState(2), 800); // >>> age
    setTimeout(() => setTermState(3), 1600); // 22
    setTimeout(() => setTermState(4), 2400); // >>> type(age)
    setTimeout(() => setTermState(5), 3200); // <class 'int'>
    setTimeout(() => setTermState(6), 4000); // >>> next_age
    setTimeout(() => setTermState(7), 4800); // 23
    setTimeout(() => setTermState(8), 5600); // >>> type(next_age)
    setTimeout(() => setTermState(9), 6400); // <class 'int'>
    setTimeout(() => {
      setTermState(10);
      setStage('compare');
    }, 7200);
  };

  const isLocked = stage === 'predict';

  return (
    <div style={{
      width: '100%',
      color: '#f8fafc',
      fontFamily: 'system-ui, -apple-system, sans-serif',
      margin: '-15px 0 40px 0',
      display: 'flex',
      flexDirection: 'column',
      alignItems: 'center'
    }}>
      <style>{`
        @keyframes pulse { 0%, 100% { opacity: 1; } 50% { opacity: 0.3; } }
        @keyframes fadeIn { from { opacity: 0; transform: translateY(5px); } to { opacity: 1; transform: translateY(0); } }
      `}</style>
      
      <div style={{ textAlign: 'center', marginBottom: '32px' }}>
        <h2 style={{ fontSize: '0.85rem', textTransform: 'uppercase', letterSpacing: '1.5px', color: '#a1a1aa', margin: '0 0 8px 0' }}>Baseline Prediction</h2>
        <p style={{ fontSize: '1.3rem', color: '#38bdf8', margin: 0, fontWeight: 500 }}>Predict Before Running</p>
      </div>

      <div style={{ width: '100%', maxWidth: '900px' }}>
        <EngineeringHabit activeStage={stage === 'ready' || stage === 'predict' ? 'predict' : stage === 'running' ? 'run' : 'compare'} />
        
        <div style={{ display: 'flex', gap: '24px', flexWrap: 'wrap' }}>
          {/* Editor and Prediction Area */}
          <div style={{ flex: '1 1 400px', display: 'flex', flexDirection: 'column', gap: '24px' }}>
            <div style={{ background: '#18181b', borderRadius: '12px', border: '1px solid #27272a', overflow: 'hidden' }}>
              <div style={{ background: '#27272a', padding: '12px 16px', display: 'flex', justifyContent: 'space-between', alignItems: 'center', borderBottom: '1px solid #3f3f46' }}>
                <div style={{ color: '#a1a1aa', fontSize: '0.85rem', display: 'flex', alignItems: 'center', gap: '8px' }}>
                  <Beaker size={14} color="#10b981" /> experiment.py
                </div>
              </div>
              
              <div style={{ padding: '24px', fontFamily: '"JetBrains Mono", monospace', fontSize: '1rem', lineHeight: 1.7, color: '#e2e8f0' }}>
                <div><span style={{ color: '#52525b', marginRight: '16px', userSelect: 'none' }}>01</span><span style={{ color: '#e2e8f0' }}>age</span> <span style={{ color: '#a855f7' }}>=</span> <span style={{ color: '#f97316' }}>22</span></div>
                <div><span style={{ color: '#52525b', marginRight: '16px', userSelect: 'none' }}>02</span><span style={{ color: '#e2e8f0' }}>next_age</span> <span style={{ color: '#a855f7' }}>=</span> <span style={{ color: '#e2e8f0' }}>age</span> <span style={{ color: '#f43f5e' }}>+</span> <span style={{ color: '#f97316' }}>1</span></div>
              </div>
            </div>

            {/* Prediction Form */}
            <div style={{ background: 'rgba(24, 24, 27, 0.4)', borderRadius: '12px', border: '1px solid rgba(255,255,255,0.05)', padding: '24px' }}>
              <h3 style={{ margin: '0 0 20px 0', fontSize: '1rem', color: '#a855f7', display: 'flex', alignItems: 'center', gap: '8px' }}>
                Your Predictions
              </h3>
              
              <div style={{ display: 'flex', flexDirection: 'column', gap: '16px' }}>
                <div style={{ display: 'flex', alignItems: 'center', justifyContent: 'space-between', gap: '16px' }}>
                  <div style={{ flex: 1, fontFamily: '"JetBrains Mono", monospace', color: '#a1a1aa' }}>age</div>
                  <div style={{ flex: 1, color: '#f97316', fontFamily: '"JetBrains Mono", monospace' }}>22</div>
                </div>
                
                <div style={{ display: 'flex', alignItems: 'center', justifyContent: 'space-between', gap: '16px' }}>
                  <div style={{ flex: 1, fontFamily: '"JetBrains Mono", monospace', color: '#a1a1aa' }}>type(age)</div>
                  <div style={{ flex: 1 }}>
                    <select 
                      disabled={stage !== 'predict'}
                      value={ageTypePred} onChange={e => setAgeTypePred(e.target.value)}
                      style={{ width: '100%', background: '#000', border: '1px solid #3f3f46', color: '#fff', padding: '8px', borderRadius: '6px', outline: 'none' }}
                    >
                      <option value="" disabled>Select type...</option>
                      <option value="int">int</option>
                      <option value="str">str</option>
                      <option value="float">float</option>
                    </select>
                  </div>
                </div>
                
                <div style={{ height: '1px', background: '#27272a', margin: '8px 0' }} />
                
                <div style={{ display: 'flex', alignItems: 'center', justifyContent: 'space-between', gap: '16px' }}>
                  <div style={{ flex: 1, fontFamily: '"JetBrains Mono", monospace', color: '#a1a1aa' }}>next_age</div>
                  <div style={{ flex: 1 }}>
                    <input 
                      type="text"
                      disabled={stage !== 'predict'}
                      value={nextAgeValuePred} onChange={e => setNextAgeValuePred(e.target.value)}
                      placeholder="Value"
                      style={{ width: '100%', background: '#000', border: '1px solid #3f3f46', color: '#fff', padding: '8px', borderRadius: '6px', outline: 'none', fontFamily: '"JetBrains Mono", monospace' }}
                    />
                  </div>
                </div>

                <div style={{ display: 'flex', alignItems: 'center', justifyContent: 'space-between', gap: '16px' }}>
                  <div style={{ flex: 1, fontFamily: '"JetBrains Mono", monospace', color: '#a1a1aa' }}>type(next_age)</div>
                  <div style={{ flex: 1 }}>
                    <select 
                      disabled={stage !== 'predict'}
                      value={nextAgeTypePred} onChange={e => setNextAgeTypePred(e.target.value)}
                      style={{ width: '100%', background: '#000', border: '1px solid #3f3f46', color: '#fff', padding: '8px', borderRadius: '6px', outline: 'none' }}
                    >
                      <option value="" disabled>Select type...</option>
                      <option value="int">int</option>
                      <option value="str">str</option>
                      <option value="float">float</option>
                    </select>
                  </div>
                </div>
              </div>
              
              {error && (
                <div style={{ marginTop: '16px', padding: '10px', background: 'rgba(239, 68, 68, 0.1)', border: '1px solid rgba(239, 68, 68, 0.3)', borderRadius: '6px', color: '#fca5a5', fontSize: '0.85rem' }}>
                  {error}
                </div>
              )}
              
              {stage === 'predict' && (
                <button 
                  onClick={handlePredict}
                  disabled={!ageTypePred || !nextAgeValuePred || !nextAgeTypePred}
                  style={{ 
                    marginTop: '24px', width: '100%', 
                    background: (ageTypePred && nextAgeValuePred && nextAgeTypePred) ? 'linear-gradient(135deg, #3b82f6, #2563eb)' : '#27272a', 
                    color: (ageTypePred && nextAgeValuePred && nextAgeTypePred) ? '#fff' : '#71717a', 
                    border: 'none', padding: '12px', borderRadius: '8px', fontWeight: 600, 
                    cursor: (ageTypePred && nextAgeValuePred && nextAgeTypePred) ? 'pointer' : 'not-allowed', 
                    transition: 'all 0.2s',
                    display: 'flex', alignItems: 'center', justifyContent: 'center', gap: '8px'
                  }}
                >
                  <Play size={16} /> Run Predictions
                </button>
              )}
              

            </div>
          </div>

          {/* Terminal Display */}
          <div style={{ flex: '1 1 350px', background: '#000', borderRadius: '12px', border: '1px solid #27272a', display: 'flex', flexDirection: 'column', overflow: 'hidden' }}>
            <div style={{ background: '#18181b', padding: '12px 16px', borderBottom: '1px solid #27272a', display: 'flex', alignItems: 'center', gap: '8px', color: '#a1a1aa', fontSize: '0.85rem' }}>
              <TerminalIcon size={14} /> TERMINAL
            </div>
            
            <div style={{ padding: '24px', fontFamily: '"JetBrains Mono", monospace', fontSize: '0.95rem', color: '#a1a1aa', flex: 1, position: 'relative' }}>
              <div style={{ color: '#52525b', marginBottom: '16px' }}>$ python experiment.py</div>
              
              {termState >= 1 && (
                <div style={{ animation: 'fadeIn 0.2s', marginBottom: '8px' }}>
                  <span style={{ color: '#3b82f6' }}>&gt;&gt;&gt;</span> age
                </div>
              )}
              {termState >= 3 && (
                <div style={{ animation: 'fadeIn 0.2s', marginBottom: '16px', color: '#fff' }}>
                  22
                </div>
              )}
              
              {termState >= 4 && (
                <div style={{ animation: 'fadeIn 0.2s', marginBottom: '8px' }}>
                  <span style={{ color: '#3b82f6' }}>&gt;&gt;&gt;</span> type(age)
                </div>
              )}
              {termState >= 5 && (
                <div style={{ animation: 'fadeIn 0.2s', marginBottom: '16px', color: '#fff' }}>
                  &lt;class '<span style={{ color: '#38bdf8' }}>int</span>'&gt;
                </div>
              )}

              {termState >= 6 && (
                <div style={{ animation: 'fadeIn 0.2s', marginBottom: '8px' }}>
                  <span style={{ color: '#3b82f6' }}>&gt;&gt;&gt;</span> next_age
                </div>
              )}
              {termState >= 7 && (
                <div style={{ animation: 'fadeIn 0.2s', marginBottom: '16px', color: '#fff' }}>
                  23
                </div>
              )}
              
              {termState >= 8 && (
                <div style={{ animation: 'fadeIn 0.2s', marginBottom: '8px' }}>
                  <span style={{ color: '#3b82f6' }}>&gt;&gt;&gt;</span> type(next_age)
                </div>
              )}
              {termState >= 9 && (
                <div style={{ animation: 'fadeIn 0.2s', marginBottom: '16px', color: '#fff' }}>
                  &lt;class '<span style={{ color: '#38bdf8' }}>int</span>'&gt;
                </div>
              )}
              
              {termState >= 10 && (
                <div style={{ animation: 'pulse 1.5s infinite', color: '#a1a1aa' }}>█</div>
              )}
            </div>
          </div>
        </div>

        {stage === 'compare' && (
          <div style={{ marginTop: '32px', animation: 'fadeIn 0.5s', display: 'flex', flexDirection: 'column', alignItems: 'center' }}>
            <div style={{ background: 'rgba(16, 185, 129, 0.1)', border: '1px solid rgba(16, 185, 129, 0.3)', padding: '24px', borderRadius: '12px', width: '100%', textAlign: 'center', marginBottom: '24px' }}>
              <div style={{ display: 'flex', alignItems: 'center', justifyContent: 'center', gap: '12px', color: '#34d399', fontSize: '1.1rem', fontWeight: 600, marginBottom: '8px' }}>
                <CheckCircle2 size={24} /> Predictions Validated
              </div>
              <p style={{ color: '#a1a1aa', margin: 0 }}>An integer plus an integer produces a new integer.</p>
            </div>
            
            <button 
              onClick={() => toggleTaskCompleted('01_2', 50)}
              style={{ 
                background: 'rgba(255,255,255,0.05)', 
                color: '#fff', 
                border: '1px solid rgba(255,255,255,0.1)', 
                padding: '12px 32px', 
                borderRadius: '8px', 
                fontSize: '0.95rem', 
                fontWeight: 600, 
                cursor: 'pointer',
                transition: 'all 0.2s'
              }}
              onMouseEnter={e => e.currentTarget.style.background = 'rgba(255,255,255,0.1)'}
              onMouseLeave={e => e.currentTarget.style.background = 'rgba(255,255,255,0.05)'}
            >
              Mark Completed & Continue
            </button>
          </div>
        )}
      </div>
    </div>
  );
};
