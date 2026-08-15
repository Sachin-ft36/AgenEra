import React from 'react';
import { Mic2, ArrowDown } from 'lucide-react';

const interviewSteps = [
  { phase: 'FOUNDATION', desc: 'Explain Python concepts' },
  { phase: 'PROBLEM SOLVING', desc: 'Explain your approach' },
  { phase: 'DSA', desc: 'Solve and explain' },
  { phase: 'BACKEND', desc: 'API/system questions' },
  { phase: 'AI', desc: 'ML/LLM concepts' },
  { phase: 'AGENTS', desc: 'Architecture questions' },
  { phase: 'FINAL', desc: 'Mock interviews' }
];

export const InterviewTrack: React.FC = () => {
  return (
    <div style={{
      background: '#0D0F16',
      borderRadius: '16px',
      border: '1px solid rgba(255, 255, 255, 0.05)',
      padding: '32px',
      marginBottom: '40px'
    }}>
      <h3 style={{ color: '#fff', fontSize: '1.4rem', fontWeight: 800, marginBottom: '24px', display: 'flex', alignItems: 'center', gap: '8px' }}>
        <Mic2 color="#f59e0b" /> INTERVIEW READINESS
      </h3>
      <p style={{ color: '#94a3b8', fontSize: '0.9rem', marginBottom: '30px' }}>
        Interview readiness grows alongside technical learning, not at the very end.
      </p>

      <div style={{ display: 'flex', flexDirection: 'column', gap: '8px' }}>
        {interviewSteps.map((step, idx) => (
          <React.Fragment key={idx}>
            <div style={{ display: 'flex', alignItems: 'center', gap: '16px' }}>
              <div style={{
                color: '#f59e0b',
                fontWeight: 900,
                fontSize: '0.8rem',
                letterSpacing: '1px',
                width: '140px',
                textAlign: 'right'
              }}>
                {step.phase}:
              </div>
              <div style={{ color: '#e2e8f0', fontWeight: 600, fontSize: '0.95rem' }}>
                {step.desc}
              </div>
            </div>
            {idx < interviewSteps.length - 1 && (
              <div style={{ display: 'flex', alignItems: 'center', gap: '16px' }}>
                <div style={{ width: '140px' }}></div>
                <ArrowDown size={16} color="#475569" style={{ margin: '4px 0' }} />
              </div>
            )}
          </React.Fragment>
        ))}
      </div>
    </div>
  );
};
