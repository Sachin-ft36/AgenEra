import React from 'react';
import { useProgressStore } from '../../store/useProgressStore';
import { roadmapData } from '../../data/roadmapData';
import { CheckCircle2, ArrowRight } from 'lucide-react';

export const DashboardJourneySnapshot: React.FC = () => {
  const { currentPhaseId, completedDays } = useProgressStore();

  return (
    <div style={{
      background: '#0B0D13',
      border: '1px solid rgba(255, 255, 255, 0.08)',
      borderRadius: '16px',
      padding: '24px',
      display: 'flex',
      flexDirection: 'column',
      boxShadow: '0 4px 20px rgba(0,0,0,0.2)',
      marginBottom: '16px'
    }}>
      <h3 style={{ color: '#fff', fontSize: '1rem', fontWeight: 900, margin: '0 0 24px 0', letterSpacing: '0.5px' }}>
        YOUR 6-MONTH JOURNEY
      </h3>

      <div style={{ display: 'flex', alignItems: 'center', justifyContent: 'space-between', flexWrap: 'wrap', gap: '8px' }}>
        {roadmapData.map((phase, idx) => {
          const isCurrent = phase.id === currentPhaseId;
          const phaseIndex = roadmapData.findIndex(p => p.id === phase.id);
          const currentIndex = roadmapData.findIndex(p => p.id === currentPhaseId);
          const isCompleted = phaseIndex < currentIndex;

          // Calculate phase progress directly (in real app, use the store selector or a utility)
          const phaseDayIds: string[] = [];
          phase.weeks.forEach(w => w.days.forEach(d => phaseDayIds.push(d.id)));
          const completedInPhase = phaseDayIds.filter(id => completedDays.includes(id)).length;
          const totalInPhase = phaseDayIds.length || (phase.endDay - phase.startDay + 1);

          return (
            <React.Fragment key={phase.id}>
              <div style={{
                display: 'flex',
                flexDirection: 'column',
                gap: '8px',
                width: '120px',
                padding: '12px',
                borderRadius: '12px',
                background: isCurrent ? 'linear-gradient(145deg, rgba(168,85,247,0.15) 0%, transparent 100%)' : 'transparent',
                border: isCurrent ? '1px solid rgba(168,85,247,0.4)' : '1px solid transparent',
                opacity: isCompleted || isCurrent ? 1 : 0.4,
                boxShadow: isCurrent ? '0 0 20px rgba(168,85,247,0.1)' : 'none',
                position: 'relative'
              }}>
                <div style={{ display: 'flex', justifyContent: 'space-between', alignItems: 'flex-start' }}>
                  <span style={{ color: isCurrent ? '#d8b4fe' : '#94a3b8', fontSize: '0.65rem', fontWeight: 800 }}>PHASE 0{phase.phaseNum}</span>
                  {isCompleted && <CheckCircle2 size={14} color="#10b981" />}
                </div>
                
                <span style={{ color: '#fff', fontSize: '0.8rem', fontWeight: 800, lineHeight: 1.2 }}>
                  {phase.title.split(' ')[0]} {/* simplified title for space */}
                  {phase.title.split(' ')[1] ? ` ${phase.title.split(' ')[1]}` : ''}
                </span>

                <div style={{ display: 'flex', flexDirection: 'column', gap: '2px', marginTop: '4px' }}>
                  <span style={{ color: isCurrent ? '#a855f7' : '#64748b', fontSize: '0.6rem', fontWeight: 700 }}>
                    {isCompleted ? 'COMPLETED' : isCurrent ? 'IN PROGRESS' : 'UPCOMING'}
                  </span>
                  {(isCurrent || isCompleted) && (
                    <span style={{ color: '#94a3b8', fontSize: '0.65rem', fontWeight: 600 }}>
                      {completedInPhase} / {totalInPhase} Days
                    </span>
                  )}
                </div>
              </div>

              {idx < roadmapData.length - 1 && (
                <ArrowRight size={16} color="#334155" style={{ flexShrink: 0 }} />
              )}
            </React.Fragment>
          );
        })}
      </div>
    </div>
  );
};
