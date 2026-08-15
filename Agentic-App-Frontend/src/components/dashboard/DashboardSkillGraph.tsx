import React from 'react';
import { useProgressStore, selectCurrentPhaseProgress } from '../../store/useProgressStore';
import { Activity } from 'lucide-react';

export const DashboardSkillGraph: React.FC = () => {
  const progress = useProgressStore();
  const currentPhaseInfo = selectCurrentPhaseProgress(progress);
  const currentPhaseNum = currentPhaseInfo.phase?.phaseNum || 1;

  const skills = [
    { name: 'Python', level: currentPhaseNum >= 1 ? (currentPhaseNum > 1 ? 100 : currentPhaseInfo.percentage) : 0 },
    { name: 'Problem Solving', level: currentPhaseNum >= 2 ? (currentPhaseNum > 2 ? 100 : currentPhaseInfo.percentage) : 0 },
    { name: 'DSA', level: currentPhaseNum >= 3 ? (currentPhaseNum > 3 ? 100 : currentPhaseInfo.percentage) : 0 },
    { name: 'Backend', level: currentPhaseNum >= 4 ? (currentPhaseNum > 4 ? 100 : currentPhaseInfo.percentage) : 0 },
    { name: 'AI / ML', level: currentPhaseNum >= 5 ? (currentPhaseNum > 5 ? 100 : currentPhaseInfo.percentage) : 0 },
    { name: 'LLM Engineering', level: currentPhaseNum >= 6 ? (currentPhaseNum > 6 ? 100 : currentPhaseInfo.percentage) : 0 },
    { name: 'Agentic AI', level: currentPhaseNum >= 7 ? (currentPhaseNum > 7 ? 100 : currentPhaseInfo.percentage) : 0 },
    { name: 'Production AI', level: currentPhaseNum >= 8 ? (currentPhaseNum > 8 ? 100 : currentPhaseInfo.percentage) : 0 },
  ];

  return (
    <div style={{
      background: '#0B0D13',
      border: '1px solid rgba(255, 255, 255, 0.08)',
      borderRadius: '16px',
      padding: '24px',
      display: 'flex',
      flexDirection: 'column',
      boxShadow: '0 4px 20px rgba(0,0,0,0.2)'
    }}>
      <h3 style={{ color: '#fff', fontSize: '1rem', fontWeight: 900, margin: '0 0 20px 0', display: 'flex', alignItems: 'center', gap: '8px' }}>
        <Activity size={16} color="#8b5cf6" /> YOUR ENGINEERING SKILLS
      </h3>

      <div style={{ display: 'flex', flexDirection: 'column', gap: '16px' }}>
        {skills.map((skill, idx) => (
          <div key={idx} style={{ display: 'flex', alignItems: 'center', gap: '16px' }}>
            <span style={{ width: '120px', color: skill.level > 0 ? '#e2e8f0' : '#64748b', fontSize: '0.8rem', fontWeight: 700 }}>
              {skill.name}
            </span>
            <div style={{ flex: 1, display: 'flex', gap: '4px' }}>
              {/* Generate blocks */}
              {Array.from({ length: 10 }).map((_, blockIdx) => {
                const blockThreshold = (blockIdx + 1) * 10;
                let isFilled = skill.level >= blockThreshold;
                // If it's the current skill, show partial progress
                if (!isFilled && skill.level > (blockIdx * 10)) {
                  isFilled = true; // For simplicity in block visual, fill if it has any progress in this block
                }

                return (
                  <div key={blockIdx} style={{
                    height: '8px',
                    flex: 1,
                    background: isFilled ? '#8b5cf6' : 'rgba(255,255,255,0.05)',
                    borderRadius: '2px',
                    boxShadow: isFilled ? '0 0 5px rgba(139,92,246,0.3)' : 'none',
                    opacity: skill.level === 0 ? 0.3 : 1
                  }}></div>
                );
              })}
            </div>
          </div>
        ))}
      </div>
    </div>
  );
};
