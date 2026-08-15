import React from 'react';
import { useProgressStore, selectCurrentPhaseProgress } from '../../store/useProgressStore';
import { Target, Layers, ArrowRight } from 'lucide-react';
import { useNavigate } from 'react-router-dom';

export const CurrentPhaseDetails: React.FC = () => {
  const navigate = useNavigate();
  const progress = useProgressStore();
  const phaseInfo = selectCurrentPhaseProgress(progress);
  const phase = phaseInfo.phase;

  if (!phase) return null;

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
      <div style={{ display: 'flex', justifyContent: 'space-between', alignItems: 'flex-start', marginBottom: '20px' }}>
        <div style={{ display: 'flex', flexDirection: 'column', gap: '4px' }}>
          <h3 style={{ color: '#fff', fontSize: '1rem', fontWeight: 900, margin: 0, display: 'flex', alignItems: 'center', gap: '8px', textTransform: 'uppercase' }}>
            <Layers size={16} color="#3b82f6" /> CURRENT PHASE
          </h3>
          <span style={{ color: '#93c5fd', fontSize: '1.2rem', fontWeight: 800 }}>{phase.title}</span>
        </div>
        <button 
          onClick={() => navigate('/roadmap')}
          style={{
            background: 'transparent',
            color: '#cbd5e1',
            border: '1px solid rgba(255,255,255,0.1)',
            borderRadius: '8px',
            padding: '8px 16px',
            fontWeight: 700,
            fontSize: '0.75rem',
            cursor: 'pointer',
            transition: 'all 0.2s'
          }}
          onMouseEnter={(e) => { e.currentTarget.style.background = 'rgba(255,255,255,0.05)'; e.currentTarget.style.color = '#fff'; }}
          onMouseLeave={(e) => { e.currentTarget.style.background = 'transparent'; e.currentTarget.style.color = '#cbd5e1'; }}
        >
          OPEN PHASE
        </button>
      </div>

      <div style={{ background: 'rgba(59, 130, 246, 0.05)', borderLeft: '3px solid #3b82f6', padding: '12px 16px', borderRadius: '4px', marginBottom: '24px' }}>
        <span style={{ color: '#64748b', fontSize: '0.7rem', fontWeight: 800, textTransform: 'uppercase', letterSpacing: '1px', display: 'block', marginBottom: '4px' }}>Goal</span>
        <span style={{ color: '#e2e8f0', fontSize: '0.9rem', fontWeight: 500, fontStyle: 'italic' }}>
          "{phase.subtitle}"
        </span>
      </div>

      <div style={{ display: 'grid', gridTemplateColumns: '1fr 1fr', gap: '24px', marginBottom: '24px' }}>
        <div style={{ display: 'flex', flexDirection: 'column', gap: '12px' }}>
          <span style={{ color: '#94a3b8', fontSize: '0.75rem', fontWeight: 700, textTransform: 'uppercase', letterSpacing: '1px' }}>Current Capability</span>
          <span style={{ color: '#fff', fontSize: '1.1rem', fontWeight: 800 }}>{phase.skills[0] || 'Fundamentals'}</span>
          
          <div style={{ display: 'flex', flexDirection: 'column', gap: '8px', marginTop: '8px' }}>
            <span style={{ color: '#64748b', fontSize: '0.7rem', fontWeight: 700 }}>Skills being developed:</span>
            <div style={{ display: 'flex', flexWrap: 'wrap', gap: '6px' }}>
              {phase.focusAreas.slice(0, 5).map((area, idx) => (
                <span key={idx} style={{ background: 'rgba(255,255,255,0.05)', color: '#cbd5e1', padding: '4px 10px', borderRadius: '12px', fontSize: '0.7rem', fontWeight: 600 }}>
                  {area}
                </span>
              ))}
            </div>
          </div>
        </div>

        <div style={{ display: 'flex', flexDirection: 'column', gap: '16px', background: 'rgba(0,0,0,0.2)', padding: '16px', borderRadius: '12px', border: '1px solid rgba(255,255,255,0.02)' }}>
          <div style={{ display: 'flex', flexDirection: 'column', gap: '8px' }}>
            <div style={{ display: 'flex', justifyContent: 'space-between', alignItems: 'center' }}>
              <span style={{ color: '#94a3b8', fontSize: '0.75rem', fontWeight: 700 }}>Progress</span>
              <span style={{ color: '#fff', fontSize: '0.85rem', fontWeight: 800 }}>{phaseInfo.completed} / {phaseInfo.total} days</span>
            </div>
            <div style={{ width: '100%', height: '6px', background: 'rgba(255,255,255,0.1)', borderRadius: '3px', overflow: 'hidden' }}>
              <div style={{ width: `${phaseInfo.percentage}%`, height: '100%', background: '#3b82f6', borderRadius: '3px' }}></div>
            </div>
          </div>
          
          <div style={{ display: 'flex', flexDirection: 'column', gap: '8px' }}>
            <div style={{ display: 'flex', justifyContent: 'space-between', alignItems: 'center' }}>
              <span style={{ color: '#94a3b8', fontSize: '0.75rem', fontWeight: 700 }}>Mastery</span>
              <span style={{ color: '#fff', fontSize: '0.85rem', fontWeight: 800 }}>0 / 1 gates</span>
            </div>
            <div style={{ width: '100%', height: '6px', background: 'rgba(255,255,255,0.1)', borderRadius: '3px', overflow: 'hidden' }}>
              <div style={{ width: `0%`, height: '100%', background: '#f59e0b', borderRadius: '3px' }}></div>
            </div>
          </div>
        </div>
      </div>

      <div style={{ background: 'linear-gradient(90deg, rgba(245, 158, 11, 0.1) 0%, transparent 100%)', border: '1px solid rgba(245, 158, 11, 0.3)', borderRadius: '12px', padding: '16px', display: 'flex', justifyContent: 'space-between', alignItems: 'center' }}>
        <div style={{ display: 'flex', flexDirection: 'column', gap: '4px' }}>
          <span style={{ color: '#fcd34d', fontSize: '0.7rem', fontWeight: 800, textTransform: 'uppercase', letterSpacing: '1px' }}>Next Milestone</span>
          <span style={{ color: '#fff', fontSize: '1rem', fontWeight: 800 }}>{phase.masteryGate}</span>
        </div>
        <button style={{ background: '#f59e0b', color: '#78350f', border: 'none', borderRadius: '6px', padding: '8px 16px', fontWeight: 800, fontSize: '0.75rem', cursor: 'pointer', display: 'flex', alignItems: 'center', gap: '6px' }}>
          VIEW MASTERY GATE <ArrowRight size={14} />
        </button>
      </div>

    </div>
  );
};
