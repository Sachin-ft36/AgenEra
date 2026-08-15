import React from 'react';
import { useRoadmapStore } from '../../store/useRoadmapStore';
import type { RoadmapPhase } from '../../data/roadmapData';
import { CheckCircle2, Circle, ChevronRight, ChevronDown, Lock, Unlock, Play } from 'lucide-react';

export const PhaseCard: React.FC<{ phase: RoadmapPhase }> = ({ phase }) => {
  const { expandedPhases, togglePhaseExpansion } = useRoadmapStore();
  const isExpanded = !!expandedPhases[phase.id];
  const isActive = phase.status === 'in_progress';
  const isCompleted = phase.status === 'completed';

  const totalDays = phase.endDay - phase.startDay + 1;
  const completedDays = phase.weeks.reduce((acc, w) => acc + w.days.filter(d => d.status === 'completed').length, 0);
  const masteryTotal = phase.weeks.reduce((acc, w) => acc + w.days.filter(d => d.mastery !== undefined).length, 0); // simplification
  const masteryEarned = phase.weeks.reduce((acc, w) => acc + w.days.filter(d => d.mastery === true).length, 0);

  return (
    <div style={{
      background: '#0D0F16',
      borderRadius: '16px',
      border: isActive ? '1px solid rgba(168, 85, 247, 0.5)' : (isCompleted ? '1px solid rgba(16, 185, 129, 0.3)' : '1px solid rgba(255,255,255,0.05)'),
      boxShadow: isActive ? '0 0 30px rgba(168, 85, 247, 0.15)' : 'none',
      padding: '24px',
      marginBottom: '20px',
      position: 'relative',
      opacity: phase.status === 'locked' ? 0.7 : 1,
      transition: 'all 0.3s ease'
    }}>
      {/* Node on the timeline */}
      <div style={{
        position: 'absolute',
        left: '-31px',
        top: '30px',
        width: '12px',
        height: '12px',
        borderRadius: '50%',
        background: isActive ? '#a855f7' : (isCompleted ? '#10b981' : '#334155'),
        border: '3px solid #06070B',
        boxShadow: isActive ? '0 0 10px #a855f7' : 'none'
      }}></div>

      <div style={{ display: 'flex', justifyContent: 'space-between', alignItems: 'flex-start', flexWrap: 'wrap', gap: '20px' }}>
        {/* Left Side: Info */}
        <div style={{ flex: '1 1 400px' }}>
          <div style={{ display: 'flex', alignItems: 'center', gap: '12px', marginBottom: '8px' }}>
            <span style={{ color: '#94a3b8', fontWeight: 800, fontSize: '0.75rem', letterSpacing: '1px' }}>PHASE 0{phase.phaseNum}</span>
            {isActive && (
              <span style={{ background: 'rgba(168,85,247,0.2)', color: '#d8b4fe', padding: '2px 8px', borderRadius: '12px', fontSize: '0.65rem', fontWeight: 800 }}>IN PROGRESS</span>
            )}
            {isCompleted && (
              <span style={{ background: 'rgba(16,185,129,0.2)', color: '#6ee7b7', padding: '2px 8px', borderRadius: '12px', fontSize: '0.65rem', fontWeight: 800 }}>COMPLETED</span>
            )}
            {phase.status === 'locked' && (
              <span style={{ background: 'rgba(255,255,255,0.1)', color: '#94a3b8', padding: '2px 8px', borderRadius: '12px', fontSize: '0.65rem', fontWeight: 800 }}>UPCOMING</span>
            )}
          </div>
          
          <h2 style={{ color: '#fff', fontSize: '1.4rem', fontWeight: 900, margin: '0 0 8px 0', letterSpacing: '0.5px' }}>
            {phase.title}
          </h2>
          <p style={{ color: '#cbd5e1', fontSize: '0.9rem', lineHeight: 1.5, margin: 0, maxWidth: '90%' }}>
            "{phase.subtitle}"
          </p>
        </div>

        {/* Right Side: Stats & Actions */}
        <div style={{ display: 'flex', flexDirection: 'column', gap: '16px', minWidth: '250px' }}>
          {/* Progress Bar */}
          <div>
            <div style={{ display: 'flex', justifyContent: 'space-between', marginBottom: '4px', fontSize: '0.75rem', fontWeight: 700, color: '#94a3b8' }}>
              <span>{completedDays} / {totalDays} DAYS</span>
              <span style={{ color: isActive ? '#a855f7' : '#fff' }}>{phase.progress}%</span>
            </div>
            <div style={{ width: '100%', height: '6px', background: 'rgba(255,255,255,0.1)', borderRadius: '3px', overflow: 'hidden' }}>
              <div style={{ width: `${phase.progress}%`, height: '100%', background: isActive ? '#a855f7' : (isCompleted ? '#10b981' : '#475569') }}></div>
            </div>
          </div>
          
          {/* Detailed Stats */}
          <div style={{ display: 'grid', gridTemplateColumns: '1fr 1fr', gap: '8px', fontSize: '0.75rem', color: '#cbd5e1' }}>
            <div>
              <span style={{ color: '#64748b', fontWeight: 700 }}>Mastery: </span>
              <span style={{ fontWeight: 600 }}>{masteryEarned} / {masteryTotal} gates</span>
            </div>
            <div>
              <span style={{ color: '#64748b', fontWeight: 700 }}>Project: </span>
              <span style={{ fontWeight: 600 }}>{phase.projects.length > 0 ? phase.projects[0] : 'None'}</span>
            </div>
            <div style={{ gridColumn: '1 / -1' }}>
              <span style={{ color: '#64748b', fontWeight: 700 }}>Milestone: </span>
              <span style={{ fontWeight: 600, color: '#fcd34d' }}>{phase.milestone}</span>
            </div>
          </div>
          
          <button 
            onClick={() => togglePhaseExpansion(phase.id)}
            style={{
              background: isActive ? '#a855f7' : 'rgba(255,255,255,0.1)',
              color: '#fff',
              border: 'none',
              padding: '10px 0',
              borderRadius: '8px',
              fontWeight: 800,
              fontSize: '0.8rem',
              cursor: 'pointer',
              display: 'flex',
              alignItems: 'center',
              justifyContent: 'center',
              gap: '8px',
              transition: 'all 0.2s'
            }}
          >
            {isActive ? <Play size={16} /> : (phase.status === 'locked' ? <Lock size={16} /> : <Unlock size={16} />)}
            {isExpanded ? 'CLOSE PHASE' : (isActive ? 'CONTINUE' : 'VIEW PHASE')}
          </button>
        </div>
      </div>

      {/* Expanded View */}
      {isExpanded && (
        <div style={{ marginTop: '24px', paddingTop: '24px', borderTop: '1px solid rgba(255,255,255,0.05)' }}>
          <div style={{ marginBottom: '20px' }}>
            <div style={{ fontSize: '0.8rem', fontWeight: 800, color: '#94a3b8', marginBottom: '8px' }}>FOCUS AREAS</div>
            <div style={{ display: 'flex', flexWrap: 'wrap', gap: '8px' }}>
              {phase.focusAreas.map(area => (
                <div key={area} style={{ background: 'rgba(255,255,255,0.05)', color: '#e2e8f0', padding: '4px 10px', borderRadius: '4px', fontSize: '0.7rem', fontWeight: 600 }}>
                  {area}
                </div>
              ))}
            </div>
          </div>

          <div style={{ display: 'flex', flexDirection: 'column', gap: '16px' }}>
            {phase.weeks.length > 0 ? phase.weeks.map((week, wIdx) => (
              <div key={week.id} style={{ background: 'rgba(0,0,0,0.2)', borderRadius: '12px', padding: '16px', border: '1px solid rgba(255,255,255,0.03)' }}>
                <div style={{ display: 'flex', justifyContent: 'space-between', alignItems: 'center', marginBottom: '12px' }}>
                  <div>
                    <h4 style={{ color: '#fff', margin: '0 0 4px 0', fontSize: '1rem', fontWeight: 800 }}>Week {wIdx + 1}: {week.title}</h4>
                    <p style={{ color: '#94a3b8', margin: 0, fontSize: '0.8rem' }}>{week.goal}</p>
                  </div>
                </div>
                
                <div style={{ display: 'flex', flexDirection: 'column', gap: '8px' }}>
                  {week.days.map((day, dIdx) => (
                    <div key={day.id} style={{ display: 'flex', alignItems: 'center', justifyContent: 'space-between', padding: '10px 16px', background: 'rgba(255,255,255,0.03)', borderRadius: '8px' }}>
                      <div style={{ display: 'flex', alignItems: 'center', gap: '12px' }}>
                        {day.status === 'completed' ? <CheckCircle2 size={16} color="#10b981" /> : (day.status === 'in_progress' ? <Play size={16} color="#a855f7" /> : <Circle size={16} color="#475569" />)}
                        <div>
                          <div style={{ color: day.status === 'locked' ? '#94a3b8' : '#fff', fontWeight: 700, fontSize: '0.85rem' }}>
                            Day {phase.startDay + (wIdx * 7) + dIdx}: {day.title}
                          </div>
                        </div>
                      </div>
                      <div style={{ display: 'flex', gap: '8px' }}>
                        {day.mastery && <span style={{ fontSize: '0.65rem', background: 'rgba(245,158,11,0.15)', color: '#fcd34d', padding: '2px 6px', borderRadius: '4px', fontWeight: 700 }}>Mastery Gate</span>}
                        {day.project && <span style={{ fontSize: '0.65rem', background: 'rgba(56,189,248,0.15)', color: '#7dd3fc', padding: '2px 6px', borderRadius: '4px', fontWeight: 700 }}>Project</span>}
                        {day.interview && <span style={{ fontSize: '0.65rem', background: 'rgba(168,85,247,0.15)', color: '#d8b4fe', padding: '2px 6px', borderRadius: '4px', fontWeight: 700 }}>Interview Prep</span>}
                      </div>
                    </div>
                  ))}
                </div>
              </div>
            )) : (
              <div style={{ color: '#64748b', fontSize: '0.85rem', fontStyle: 'italic', padding: '20px', textAlign: 'center', background: 'rgba(255,255,255,0.02)', borderRadius: '8px' }}>
                Curriculum details coming as the phase is unlocked.
              </div>
            )}
          </div>
        </div>
      )}
    </div>
  );
};
