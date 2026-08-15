import React from 'react';
import { ArrowDown } from 'lucide-react';

const steps = [
  { label: 'TODAY', desc: 'Write a Python program.' },
  { label: 'NEXT', desc: 'Solve programming problems.' },
  { label: 'THEN', desc: 'Build APIs.' },
  { label: 'THEN', desc: 'Build AI applications.' },
  { label: 'THEN', desc: 'Build RAG systems.' },
  { label: 'THEN', desc: 'Build agents.' },
  { label: 'FINALLY', desc: 'Design production AI systems.' }
];

export const CapabilityProgression: React.FC = () => {
  return (
    <div style={{
      background: 'linear-gradient(to bottom, #0D0F16, #111827)',
      borderRadius: '16px',
      padding: '40px',
      border: '1px solid rgba(255, 255, 255, 0.05)',
      display: 'flex',
      flexDirection: 'column',
      alignItems: 'center',
      marginBottom: '40px'
    }}>
      <h3 style={{ color: '#fff', fontSize: '1.4rem', fontWeight: 800, marginBottom: '30px' }}>CAPABILITY PROGRESSION</h3>
      
      {steps.map((step, idx) => (
        <React.Fragment key={idx}>
          <div style={{
            display: 'flex',
            alignItems: 'center',
            gap: '16px',
            background: idx === steps.length - 1 ? 'rgba(168, 85, 247, 0.15)' : 'rgba(255,255,255,0.03)',
            padding: '12px 24px',
            borderRadius: '30px',
            border: idx === steps.length - 1 ? '1px solid rgba(168, 85, 247, 0.5)' : '1px solid rgba(255,255,255,0.1)',
            minWidth: '350px',
            boxShadow: idx === steps.length - 1 ? '0 0 20px rgba(168,85,247,0.2)' : 'none'
          }}>
            <div style={{
              color: idx === 0 ? '#38bdf8' : idx === steps.length - 1 ? '#a855f7' : '#94a3b8',
              fontWeight: 900,
              fontSize: '0.85rem',
              letterSpacing: '1px',
              width: '80px',
              textAlign: 'right'
            }}>
              {step.label}
            </div>
            <div style={{ width: '2px', height: '20px', background: 'rgba(255,255,255,0.1)' }}></div>
            <div style={{ color: idx === steps.length - 1 ? '#fff' : '#e2e8f0', fontWeight: 600, fontSize: '1rem' }}>
              {step.desc}
            </div>
          </div>
          
          {idx < steps.length - 1 && (
            <ArrowDown size={24} color="#475569" style={{ margin: '8px 0' }} />
          )}
        </React.Fragment>
      ))}
    </div>
  );
};
