import React from 'react';
import { useProgressStore, selectOverallProgress, selectCurrentPhaseProgress } from '../../store/useProgressStore';
import { Map, Layers, Flame, Timer, Target } from 'lucide-react';

export const DashboardTopMetrics: React.FC = () => {
  const progress = useProgressStore();
  const overall = selectOverallProgress(progress);
  const phase = selectCurrentPhaseProgress(progress);

  const formatTime = (mins: number) => {
    const h = Math.floor(mins / 60);
    const m = mins % 60;
    return `${h}h ${m}m`;
  };

  return (
    <div style={{ display: 'grid', gridTemplateColumns: 'repeat(5, 1fr)', gap: '12px', marginBottom: '20px' }}>
      
      {/* CARD 01: OVERALL JOURNEY */}
      <div style={{ background: '#0B0D13', border: '1px solid rgba(255,255,255,0.08)', borderRadius: '12px', padding: '16px', display: 'flex', flexDirection: 'column', gap: '8px' }}>
        <div style={{ display: 'flex', alignItems: 'center', gap: '6px', color: '#94a3b8', fontSize: '0.65rem', fontWeight: 800, letterSpacing: '1px' }}>
          <Map size={14} color="#a855f7" /> OVERALL JOURNEY
        </div>
        <div style={{ display: 'flex', justifyContent: 'space-between', alignItems: 'flex-end' }}>
          <div style={{ color: '#fff', fontSize: '1.2rem', fontWeight: 900 }}>Day {progress.completedDays.length} / {overall.total}</div>
          <div style={{ color: '#d8b4fe', fontSize: '0.9rem', fontWeight: 800 }}>{overall.percentage}%</div>
        </div>
        <div style={{ width: '100%', height: '4px', background: 'rgba(255,255,255,0.1)', borderRadius: '2px', overflow: 'hidden' }}>
          <div style={{ width: `${overall.percentage}%`, height: '100%', background: '#a855f7' }}></div>
        </div>
        <div style={{ color: '#64748b', fontSize: '0.65rem', fontWeight: 700 }}>6-Month Journey Progress</div>
      </div>

      {/* CARD 02: CURRENT PHASE */}
      <div style={{ background: '#0B0D13', border: '1px solid rgba(255,255,255,0.08)', borderRadius: '12px', padding: '16px', display: 'flex', flexDirection: 'column', gap: '8px' }}>
        <div style={{ display: 'flex', alignItems: 'center', gap: '6px', color: '#94a3b8', fontSize: '0.65rem', fontWeight: 800, letterSpacing: '1px' }}>
          <Layers size={14} color="#3b82f6" /> CURRENT PHASE
        </div>
        <div style={{ display: 'flex', justifyContent: 'space-between', alignItems: 'flex-start' }}>
          <div style={{ display: 'flex', flexDirection: 'column' }}>
            <span style={{ color: '#93c5fd', fontSize: '0.7rem', fontWeight: 800 }}>Phase 0{phase.phase?.phaseNum}</span>
            <span style={{ color: '#fff', fontSize: '0.9rem', fontWeight: 800, whiteSpace: 'nowrap', overflow: 'hidden', textOverflow: 'ellipsis', maxWidth: '120px' }}>{phase.phase?.title}</span>
          </div>
          <div style={{ background: 'rgba(59, 130, 246, 0.2)', color: '#93c5fd', padding: '2px 6px', borderRadius: '4px', fontSize: '0.6rem', fontWeight: 800 }}>
            IN PROGRESS
          </div>
        </div>
        <div style={{ color: '#e2e8f0', fontSize: '0.8rem', fontWeight: 700, marginTop: 'auto' }}>
          {phase.completed} / {phase.total} Days
        </div>
      </div>

      {/* CARD 03: CURRENT STREAK */}
      <div style={{ background: '#0B0D13', border: '1px solid rgba(255,255,255,0.08)', borderRadius: '12px', padding: '16px', display: 'flex', flexDirection: 'column', gap: '8px' }}>
        <div style={{ display: 'flex', alignItems: 'center', gap: '6px', color: '#94a3b8', fontSize: '0.65rem', fontWeight: 800, letterSpacing: '1px' }}>
          <Flame size={14} color="#f97316" /> CURRENT STREAK
        </div>
        <div style={{ display: 'flex', alignItems: 'baseline', gap: '6px' }}>
          <div style={{ color: '#fff', fontSize: '1.6rem', fontWeight: 900 }}>{progress.streak}</div>
          <div style={{ color: '#fdba74', fontSize: '0.8rem', fontWeight: 800 }}>Days</div>
        </div>
        <div style={{ color: '#64748b', fontSize: '0.7rem', fontWeight: 600, marginTop: 'auto' }}>
          Longest: <strong style={{ color: '#94a3b8' }}>{progress.longestStreak} Days</strong>
        </div>
      </div>

      {/* CARD 04: LEARNING TIME */}
      <div style={{ background: '#0B0D13', border: '1px solid rgba(255,255,255,0.08)', borderRadius: '12px', padding: '16px', display: 'flex', flexDirection: 'column', gap: '8px' }}>
        <div style={{ display: 'flex', alignItems: 'center', gap: '6px', color: '#94a3b8', fontSize: '0.65rem', fontWeight: 800, letterSpacing: '1px' }}>
          <Timer size={14} color="#10b981" /> LEARNING TIME
        </div>
        <div style={{ display: 'flex', flexDirection: 'column', gap: '2px' }}>
          <div style={{ display: 'flex', justifyContent: 'space-between', alignItems: 'center' }}>
            <span style={{ color: '#94a3b8', fontSize: '0.75rem', fontWeight: 600 }}>This Week:</span>
            <span style={{ color: '#fff', fontSize: '0.9rem', fontWeight: 800 }}>{formatTime(progress.learningTimeThisWeek)}</span>
          </div>
          <div style={{ display: 'flex', justifyContent: 'space-between', alignItems: 'center' }}>
            <span style={{ color: '#94a3b8', fontSize: '0.75rem', fontWeight: 600 }}>This Month:</span>
            <span style={{ color: '#fff', fontSize: '0.9rem', fontWeight: 800 }}>{formatTime(progress.learningTimeThisMonth)}</span>
          </div>
        </div>
      </div>

      {/* CARD 05: CURRENT LEVEL */}
      <div style={{ background: '#0B0D13', border: '1px solid rgba(255,255,255,0.08)', borderRadius: '12px', padding: '16px', display: 'flex', flexDirection: 'column', gap: '8px' }}>
        <div style={{ display: 'flex', alignItems: 'center', gap: '6px', color: '#94a3b8', fontSize: '0.65rem', fontWeight: 800, letterSpacing: '1px' }}>
          <Target size={14} color="#f59e0b" /> CURRENT LEVEL
        </div>
        <div style={{ color: '#fff', fontSize: '1rem', fontWeight: 900, lineHeight: 1.2 }}>
          {phase.phase?.skills[0] || 'Python'} Foundation
        </div>
        <div style={{ display: 'flex', flexDirection: 'column', gap: '2px', marginTop: 'auto' }}>
          <span style={{ color: '#64748b', fontSize: '0.65rem', fontWeight: 700 }}>Next Milestone:</span>
          <span style={{ color: '#fcd34d', fontSize: '0.75rem', fontWeight: 800, whiteSpace: 'nowrap', overflow: 'hidden', textOverflow: 'ellipsis' }}>
            {phase.phase?.masteryGate || 'Mastery Gate'}
          </span>
        </div>
      </div>

    </div>
  );
};
