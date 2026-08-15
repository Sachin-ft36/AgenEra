import React, { useState } from 'react';
import { Terminal, Brain, ChevronRight, Eye, Play, Sparkles } from 'lucide-react';

export const PredictCalculatorLab: React.FC = () => {
  const [activeStep, setActiveStep] = useState(0);
  const [prediction, setPrediction] = useState('');
  const [revealed, setRevealed] = useState(false);
  const [analyzed, setAnalyzed] = useState(false);

  const steps = [
    { expr: '17 % 5', ans: '2', explanation: '17 divided by 5 is 3, with a remainder of 2. Modulo gives the remainder.' },
    { expr: '17 // 5', ans: '3', explanation: 'Floor division chops off the decimal, leaving how many whole 5s fit into 17.' },
    { expr: '2 ** 4', ans: '16', explanation: '2 raised to the power of 4 (2 * 2 * 2 * 2) is 16.' },
    { expr: '10 / 4', ans: '2.5', explanation: 'Standard division in Python 3 always returns a float, even if it divides evenly.' }
  ];

  const current = steps[activeStep];

  const handlePredict = (e: React.FormEvent) => {
    e.preventDefault();
    if (!prediction.trim()) return;
    setRevealed(true);
    setTimeout(() => setAnalyzed(true), 800);
  };

  const nextStep = () => {
    if (activeStep < steps.length - 1) {
      setActiveStep(activeStep + 1);
      setPrediction('');
      setRevealed(false);
      setAnalyzed(false);
    }
  };

  return (
    <div style={{
      width: '100%', fontFamily: 'system-ui, -apple-system, sans-serif',
      display: 'flex', flexDirection: 'column', gap: '32px', margin: '40px 0'
    }}>
      <div style={{ textAlign: 'center', marginBottom: '10px', fontFamily: '"Inter", sans-serif' }}>
        <div className="text-[#94a3b8] text-sm font-extrabold tracking-widest mb-4 uppercase">
          SECTION 02
        </div>
        <div style={{ display: 'flex', alignItems: 'center', justifyContent: 'center', gap: '12px', marginBottom: '16px' }}>
          <Brain size={36} color="#facc15" />
          <h1 style={{ fontSize: '2.25rem', fontWeight: 900, letterSpacing: '-1.5px', marginTop: 0, marginBottom: 0, color: '#f8fafc', textTransform: 'uppercase' }}>
            Predict The Calculator
          </h1>
        </div>
        <p style={{ fontSize: '1.1rem', color: '#a1a1aa', margin: 0, fontWeight: 500 }}>
          Expression {activeStep + 1} of {steps.length}
        </p>
      </div>

      <div style={{ display: 'flex', gap: '24px', flexWrap: 'wrap' }}>
        
        {/* Left: Prediction Panel */}
        <div style={{ flex: '1 1 300px', background: '#18181b', borderRadius: '16px', border: '1px solid #27272a', overflow: 'hidden', display: 'flex', flexDirection: 'column' }}>
          <div style={{ background: '#27272a', padding: '12px 20px', display: 'flex', alignItems: 'center', gap: '8px', borderBottom: '1px solid #3f3f46' }}>
            <Brain size={16} color="#facc15" />
            <span style={{ color: '#facc15', fontSize: '0.85rem', fontWeight: 700, letterSpacing: '0.5px' }}>HUMAN PREDICTION</span>
          </div>
          
          <div style={{ padding: '32px 24px', flex: 1, display: 'flex', flexDirection: 'column', justifyContent: 'center', alignItems: 'center', gap: '24px' }}>
            <div style={{ fontFamily: '"JetBrains Mono", monospace', fontSize: '2.5rem', color: '#f8fafc', fontWeight: 800 }}>
              {current.expr}
            </div>
            
            <form onSubmit={handlePredict} style={{ width: '100%', display: 'flex', flexDirection: 'column', gap: '16px' }}>
              <div style={{ position: 'relative' }}>
                <input 
                  type="text" 
                  placeholder="What is the result?" 
                  value={prediction}
                  onChange={(e) => setPrediction(e.target.value)}
                  disabled={revealed}
                  style={{
                    width: '100%', background: '#09090b', 
                    border: revealed ? (prediction.trim() === current.ans ? '2px solid #10b981' : '2px solid #ef4444') : '2px solid #3f3f46', 
                    borderRadius: '12px',
                    padding: '16px 20px', 
                    color: revealed ? (prediction.trim() === current.ans ? '#10b981' : '#ef4444') : '#fff', 
                    fontSize: '1.1rem', fontFamily: '"JetBrains Mono", monospace',
                    textAlign: 'center', outline: 'none', transition: 'all 0.3s',
                    opacity: revealed ? 0.9 : 1
                  }}
                  autoFocus
                />
                
                {revealed && (
                  <div style={{ color: prediction.trim() === current.ans ? '#10b981' : '#ef4444', fontSize: '0.9rem', textAlign: 'center', fontWeight: 700 }}>
                    {prediction.trim() === current.ans ? '✓ Correct Prediction' : '✗ Incorrect Prediction'}
                  </div>
                )}
              </div>
              
              {!revealed && (
                <button 
                  type="submit"
                  disabled={!prediction.trim()}
                  style={{
                    background: prediction.trim() ? '#facc15' : '#3f3f46',
                    color: prediction.trim() ? '#000' : '#a1a1aa',
                    border: 'none', borderRadius: '12px', padding: '14px',
                    fontSize: '1rem', fontWeight: 800, cursor: prediction.trim() ? 'pointer' : 'not-allowed',
                    display: 'flex', alignItems: 'center', justifyContent: 'center', gap: '8px',
                    transition: 'all 0.3s'
                  }}
                >
                  <Eye size={18} /> Reveal Reality
                </button>
              )}
            </form>
          </div>
        </div>

        {/* Right: Python Panel */}
        <div style={{ flex: '1 1 300px', background: '#0f172a', borderRadius: '16px', border: '1px solid #1e293b', overflow: 'hidden', display: 'flex', flexDirection: 'column', position: 'relative' }}>
          <div style={{ background: '#1e293b', padding: '12px 20px', display: 'flex', alignItems: 'center', gap: '8px', borderBottom: '1px solid #334155' }}>
            <Terminal size={16} color="#38bdf8" />
            <span style={{ color: '#38bdf8', fontSize: '0.85rem', fontWeight: 700, letterSpacing: '0.5px' }}>PYTHON KERNEL</span>
          </div>

          {!revealed ? (
            <div style={{ padding: '32px 24px', flex: 1, display: 'flex', flexDirection: 'column', justifyContent: 'center', alignItems: 'center', gap: '16px', opacity: 0.5 }}>
              <div style={{ width: '48px', height: '48px', borderRadius: '50%', background: 'rgba(56, 189, 248, 0.1)', display: 'flex', alignItems: 'center', justifyContent: 'center' }}>
                <Terminal size={24} color="#38bdf8" />
              </div>
              <div style={{ color: '#94a3b8', fontSize: '0.9rem', textAlign: 'center' }}>
                Awaiting your prediction...
              </div>
            </div>
          ) : (
            <div style={{ padding: '32px 24px', flex: 1, display: 'flex', flexDirection: 'column', gap: '24px', animation: 'fadeIn 0.5s ease-out' }}>
              <div style={{ display: 'flex', flexDirection: 'column', gap: '12px' }}>
                <div style={{ display: 'flex', alignItems: 'center', gap: '12px', color: '#94a3b8', fontFamily: '"JetBrains Mono", monospace', fontSize: '1rem' }}>
                  <ChevronRight size={16} color="#10b981" /> print({current.expr})
                </div>
                <div style={{ fontFamily: '"JetBrains Mono", monospace', fontSize: '2.5rem', color: '#38bdf8', fontWeight: 800, paddingLeft: '28px' }}>
                  {current.ans}
                </div>
              </div>

              {analyzed && (
                <div style={{ marginTop: 'auto', background: 'rgba(56, 189, 248, 0.1)', border: '1px solid rgba(56, 189, 248, 0.3)', borderRadius: '12px', padding: '16px', animation: 'fadeIn 0.5s ease-out' }}>
                  <div style={{ display: 'flex', alignItems: 'center', gap: '8px', marginBottom: '8px' }}>
                    <Sparkles size={16} color="#38bdf8" />
                    <span style={{ color: '#38bdf8', fontSize: '0.85rem', fontWeight: 700 }}>
                      {prediction.trim() === current.ans ? 'EXPLANATION' : 'WHY YOUR PREDICTION WAS INCORRECT'}
                    </span>
                  </div>
                  <div style={{ color: '#e2e8f0', fontSize: '0.9rem', lineHeight: 1.6 }}>
                    {current.explanation}
                  </div>
                </div>
              )}
            </div>
          )}

          {analyzed && activeStep < steps.length - 1 && (
            <button 
              onClick={nextStep}
              style={{
                margin: '0 24px 24px 24px', background: '#38bdf8', color: '#0f172a',
                border: 'none', borderRadius: '12px', padding: '12px',
                fontSize: '0.95rem', fontWeight: 800, cursor: 'pointer',
                display: 'flex', alignItems: 'center', justifyContent: 'center', gap: '8px',
                transition: 'all 0.3s'
              }}
            >
              Next Expression <ChevronRight size={18} />
            </button>
          )}
        </div>
      </div>
      <style dangerouslySetInnerHTML={{ __html: `
        @keyframes fadeIn {
          from { opacity: 0; transform: translateY(10px); }
          to { opacity: 1; transform: translateY(0); }
        }
      ` }} />
    </div>
  );
};
