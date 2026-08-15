import React from 'react';
import { useProgressStore, selectCurrentPhaseProgress } from '../../store/useProgressStore';
import { ArrowRight, Play, BookOpen, ChevronRight } from 'lucide-react';
import { useNavigate } from 'react-router-dom';

export const ContinueLearningHero: React.FC = () => {
  const navigate = useNavigate();
  const progress = useProgressStore();
  const phase = selectCurrentPhaseProgress(progress);

  // Derived mock lesson info for the hero (In a real app, read from roadmapData day's lesson array)
  const currentLessonName = "Values, Names & Types";
  const completedInDay = 3;
  const totalInDay = 6;
  const dayPercentage = Math.round((completedInDay / totalInDay) * 100);

  return (
    <div style={{
      background: 'linear-gradient(145deg, #100f1c 0%, #05060A 100%)',
      border: '1px solid rgba(168, 85, 247, 0.3)',
      borderRadius: '16px',
      padding: '30px',
      position: 'relative',
      overflow: 'hidden',
      display: 'flex',
      flexDirection: 'column',
      gap: '24px',
      boxShadow: '0 10px 40px rgba(168,85,247,0.1)'
    }}>
      {/* Background visual flair */}
      <div style={{ position: 'absolute', right: '-50px', top: '-50px', width: '250px', height: '250px', background: 'radial-gradient(circle, rgba(168,85,247,0.15) 0%, transparent 70%)', pointerEvents: 'none' }}></div>

      {/* Breadcrumb Context */}
      <div style={{ display: 'flex', alignItems: 'center', gap: '8px', fontSize: '0.65rem', fontWeight: 800, color: '#94a3b8', letterSpacing: '0.5px' }}>
        <span>180-Day Journey</span>
        <ChevronRight size={12} />
        <span style={{ color: '#cbd5e1' }}>Phase 0{phase.phase?.phaseNum}</span>
        <ChevronRight size={12} />
        <span style={{ color: '#cbd5e1' }}>{phase.phase?.title}</span>
        <ChevronRight size={12} />
        <span style={{ color: '#d8b4fe' }}>Day {progress.currentDayId.replace('day_', '')}</span>
      </div>

      <div style={{ display: 'flex', flexDirection: 'column', gap: '8px', zIndex: 1 }}>
        <h2 style={{ color: '#fff', fontSize: '1.8rem', fontWeight: 900, margin: 0, textShadow: '0 2px 10px rgba(0,0,0,0.5)' }}>
          CONTINUE LEARNING
        </h2>
        <div style={{ color: '#94a3b8', fontSize: '0.9rem', fontWeight: 600 }}>
          Day {progress.currentDayId.replace('day_', '')} &mdash; <strong style={{ color: '#e2e8f0' }}>Python Foundation</strong>
        </div>
      </div>

      <div style={{ background: 'rgba(0,0,0,0.4)', border: '1px solid rgba(255,255,255,0.05)', borderRadius: '12px', padding: '20px', zIndex: 1, display: 'flex', flexDirection: 'column', gap: '16px' }}>
        <div>
          <div style={{ color: '#64748b', fontSize: '0.65rem', fontWeight: 800, letterSpacing: '1px', marginBottom: '4px' }}>CURRENT LESSON</div>
          <div style={{ color: '#fff', fontSize: '1.2rem', fontWeight: 800 }}>{currentLessonName}</div>
        </div>

        <div>
          <div style={{ display: 'flex', justifyContent: 'space-between', fontSize: '0.75rem', fontWeight: 700, marginBottom: '6px' }}>
            <span style={{ color: '#94a3b8' }}>{completedInDay} / {totalInDay} Lessons Completed</span>
            <span style={{ color: '#a855f7' }}>{dayPercentage}%</span>
          </div>
          <div style={{ width: '100%', height: '6px', background: 'rgba(255,255,255,0.1)', borderRadius: '3px', overflow: 'hidden' }}>
            <div style={{ width: `${dayPercentage}%`, height: '100%', background: '#a855f7', borderRadius: '3px', boxShadow: '0 0 10px #a855f7' }}></div>
          </div>
        </div>

        <div style={{ display: 'flex', gap: '8px', background: 'rgba(59, 130, 246, 0.1)', borderLeft: '3px solid #3b82f6', padding: '12px', borderRadius: '4px' }}>
          <BookOpen size={16} color="#60a5fa" style={{ flexShrink: 0, marginTop: '2px' }} />
          <div style={{ color: '#bfdbfe', fontSize: '0.8rem', fontWeight: 500, lineHeight: 1.4 }}>
            <strong style={{ color: '#fff' }}>What you're learning:</strong> Understand how Python represents values, names and types before moving into operations.
          </div>
        </div>
      </div>

      <div style={{ display: 'flex', gap: '12px', zIndex: 1, marginTop: '10px' }}>
        <button 
          onClick={() => navigate('/learning')}
          style={{
            background: 'linear-gradient(135deg, #a855f7 0%, #7e22ce 100%)',
            color: '#fff',
            border: 'none',
            borderRadius: '8px',
            padding: '12px 24px',
            fontWeight: 900,
            fontSize: '0.9rem',
            cursor: 'pointer',
            display: 'flex',
            alignItems: 'center',
            gap: '8px',
            boxShadow: '0 4px 15px rgba(168, 85, 247, 0.3)',
            transition: 'all 0.2s'
          }}
          onMouseEnter={(e) => { e.currentTarget.style.transform = 'translateY(-2px)'; e.currentTarget.style.boxShadow = '0 6px 20px rgba(168, 85, 247, 0.5)'; }}
          onMouseLeave={(e) => { e.currentTarget.style.transform = 'translateY(0)'; e.currentTarget.style.boxShadow = '0 4px 15px rgba(168, 85, 247, 0.3)'; }}
        >
          CONTINUE LEARNING <ArrowRight size={16} />
        </button>

        <button 
          style={{
            background: 'transparent',
            color: '#cbd5e1',
            border: '1px solid rgba(255,255,255,0.1)',
            borderRadius: '8px',
            padding: '12px 24px',
            fontWeight: 700,
            fontSize: '0.8rem',
            cursor: 'pointer',
            transition: 'all 0.2s'
          }}
          onMouseEnter={(e) => { e.currentTarget.style.background = 'rgba(255,255,255,0.05)'; e.currentTarget.style.color = '#fff'; }}
          onMouseLeave={(e) => { e.currentTarget.style.background = 'transparent'; e.currentTarget.style.color = '#cbd5e1'; }}
        >
          VIEW DAY PLAN
        </button>
      </div>

    </div>
  );
};
