import React from 'react';
import { Settings, CheckCircle2 } from 'lucide-react';

const habits = [
  'Predict before running',
  'Read evidence',
  'Inspect values',
  'Inspect types',
  'Change one thing',
  'Retest',
  'Write clear code',
  'Test edge cases',
  'Explain your reasoning',
  'Use Git',
  'Read documentation',
  'Debug systematically',
  'Measure before optimizing',
  'Use AI as a reasoning partner'
];

export const EngineeringHabits: React.FC = () => {
  return (
    <div style={{
      background: 'rgba(30, 41, 59, 0.5)',
      borderRadius: '16px',
      border: '1px solid rgba(255, 255, 255, 0.05)',
      padding: '24px',
      marginBottom: '40px',
      display: 'flex',
      flexDirection: 'column'
    }}>
      <h3 style={{ color: '#fff', fontSize: '1.2rem', fontWeight: 800, marginBottom: '16px', display: 'flex', alignItems: 'center', gap: '8px' }}>
        <Settings color="#38bdf8" /> ENGINEERING HABITS
      </h3>
      <p style={{ color: '#94a3b8', fontSize: '0.85rem', marginBottom: '20px', fontStyle: 'italic' }}>
        These habits run across the entire 180 days. They are not a separate subject.
      </p>
      
      <div style={{ display: 'flex', flexWrap: 'wrap', gap: '12px' }}>
        {habits.map((habit, idx) => (
          <div key={idx} style={{ 
            display: 'flex', 
            alignItems: 'center', 
            gap: '8px', 
            background: 'rgba(255,255,255,0.05)', 
            padding: '8px 16px', 
            borderRadius: '20px',
            border: '1px solid rgba(255,255,255,0.02)'
          }}>
            <CheckCircle2 size={14} color="#38bdf8" />
            <span style={{ color: '#e2e8f0', fontSize: '0.8rem', fontWeight: 600 }}>{habit}</span>
          </div>
        ))}
      </div>
    </div>
  );
};
