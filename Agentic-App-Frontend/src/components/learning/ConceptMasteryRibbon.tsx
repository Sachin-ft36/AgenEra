import React from 'react';
import { Sparkles } from 'lucide-react';

interface ConceptMasteryRibbonProps {
  concepts?: { name: string; mastery: number; color: string }[];
}

export const ConceptMasteryRibbon: React.FC<ConceptMasteryRibbonProps> = ({ concepts }) => {
  const defaultConcepts = [
    { name: 'Variables & Input', mastery: 100, color: '#10b981' },
    { name: 'Conditionals & Logic', mastery: 80, color: '#3b82f6' },
    { name: 'Dictionaries & Collections', mastery: 60, color: '#a855f7' },
    { name: 'Loops & Iteration', mastery: 45, color: '#f59e0b' }
  ];

  const activeConcepts = concepts && concepts.length > 0 ? concepts : defaultConcepts;

  return (
    <div style={{
      background: 'linear-gradient(90deg, rgba(168, 85, 247, 0.08), rgba(59, 130, 246, 0.08))',
      borderBottom: '1px solid rgba(255, 255, 255, 0.06)',
      padding: '8px 16px',
      display: 'flex',
      alignItems: 'center',
      justifyContent: 'space-between',
      gap: '12px',
      fontSize: '0.75rem',
      flexShrink: 0
    }}>
      <div style={{ display: 'flex', alignItems: 'center', gap: '6px', color: '#d8b4fe', fontWeight: 600 }}>
        <Sparkles size={13} color="#a855f7" />
        <span>Live Concept Mastery</span>
      </div>

      <div style={{ display: 'flex', alignItems: 'center', gap: '16px', flex: 1, justifyContent: 'flex-end' }}>
        {activeConcepts.map((c, i) => (
          <div key={i} style={{ display: 'flex', alignItems: 'center', gap: '8px' }}>
            <span style={{ color: '#94a3b8', fontSize: '0.72rem' }}>{c.name}</span>
            <div style={{
              width: '54px',
              height: '5px',
              background: 'rgba(255, 255, 255, 0.08)',
              borderRadius: '3px',
              overflow: 'hidden'
            }}>
              <div style={{
                width: `${c.mastery}%`,
                height: '100%',
                background: c.color,
                borderRadius: '3px',
                transition: 'width 0.4s ease'
              }} />
            </div>
            <span style={{ color: c.color, fontWeight: 700, fontSize: '0.7rem' }}>
              {c.mastery}%
            </span>
          </div>
        ))}
      </div>
    </div>
  );
};
