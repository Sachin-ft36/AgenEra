import React from 'react';
import { Target } from 'lucide-react';

const skills = [
  { name: 'Python', level: 'Intermediate', progress: 40, phase: 'Phase 01' },
  { name: 'Problem Solving', level: 'Beginner', progress: 20, phase: 'Phase 02' },
  { name: 'DSA', level: 'Novice', progress: 0, phase: 'Phase 03' },
  { name: 'Backend', level: 'Novice', progress: 0, phase: 'Phase 04' },
  { name: 'Databases', level: 'Novice', progress: 0, phase: 'Phase 04' },
  { name: 'AI/ML', level: 'Novice', progress: 0, phase: 'Phase 05' },
  { name: 'LLMs', level: 'Novice', progress: 0, phase: 'Phase 06' },
  { name: 'Agents', level: 'Novice', progress: 0, phase: 'Phase 07' },
  { name: 'System Design', level: 'Novice', progress: 0, phase: 'Phase 08' },
  { name: 'Debugging', level: 'Intermediate', progress: 50, phase: 'All Phases' },
  { name: 'Interview', level: 'Beginner', progress: 10, phase: 'All Phases' }
];

export const SkillGraph: React.FC = () => {
  return (
    <div style={{
      background: '#0D0F16',
      borderRadius: '16px',
      border: '1px solid rgba(255, 255, 255, 0.05)',
      padding: '32px',
      marginBottom: '40px'
    }}>
      <h3 style={{ color: '#fff', fontSize: '1.4rem', fontWeight: 800, marginBottom: '24px', display: 'flex', alignItems: 'center', gap: '8px' }}>
        <Target color="#a855f7" /> YOUR ENGINEERING SKILL GRAPH
      </h3>
      
      <div style={{ display: 'grid', gridTemplateColumns: 'repeat(auto-fill, minmax(250px, 1fr))', gap: '20px' }}>
        {skills.map((skill, idx) => (
          <div key={idx} style={{ background: 'rgba(255,255,255,0.03)', padding: '16px', borderRadius: '12px', border: '1px solid rgba(255,255,255,0.05)' }}>
            <div style={{ display: 'flex', justifyContent: 'space-between', alignItems: 'center', marginBottom: '8px' }}>
              <span style={{ color: '#fff', fontWeight: 700 }}>{skill.name}</span>
              <span style={{ color: '#a855f7', fontSize: '0.75rem', fontWeight: 800 }}>{skill.progress}%</span>
            </div>
            
            <div style={{ width: '100%', height: '6px', background: 'rgba(255,255,255,0.1)', borderRadius: '3px', overflow: 'hidden', marginBottom: '8px' }}>
              <div style={{ width: `${skill.progress}%`, height: '100%', background: '#a855f7' }}></div>
            </div>
            
            <div style={{ display: 'flex', justifyContent: 'space-between', fontSize: '0.7rem', color: '#94a3b8' }}>
              <span>Level: <strong style={{ color: '#cbd5e1' }}>{skill.level}</strong></span>
              <span>Origin: <strong style={{ color: '#cbd5e1' }}>{skill.phase}</strong></span>
            </div>
          </div>
        ))}
      </div>
    </div>
  );
};
