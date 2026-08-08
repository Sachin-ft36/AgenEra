import React from 'react';
import { useNavigate } from 'react-router-dom';
import { Target, PlayCircle, Clock } from 'lucide-react';
import { useDashboardStore } from '../../store/useDashboardStore';

export const ContinueLearning: React.FC = () => {
  const navigate = useNavigate();
  const { currentDay, isLoading } = useDashboardStore();

  const subject = currentDay?.subjects?.[0];
  const subjectTitle = subject?.name || "Python Variables and Data Types";
  const upNextVideos = subject?.videos?.slice(0, 3) || [];

  const completedTasksMap: Record<string, boolean> = JSON.parse(localStorage.getItem('completed_tasks') || '{}');
  const completedCount = Object.keys(completedTasksMap).filter(k => completedTasksMap[k]).length;
  const totalLessons = 6;
  const percent = Math.min(100, Math.round((completedCount / totalLessons) * 100)) || 33;

  return (
    <div style={{ background: 'linear-gradient(145deg, rgba(124, 58, 237, 0.1) 0%, rgba(11, 15, 25, 0.95) 100%)', border: '1px solid rgba(124, 58, 237, 0.2)', borderRadius: '16px', padding: '16px', display: 'flex', gap: '15px', boxShadow: '0 8px 30px rgba(0,0,0,0.2)' }}>
      
      {/* Left Col: Python Graphic */}
      <div style={{ flex: 1, display: 'flex', flexDirection: 'column', justifyContent: 'center', alignItems: 'center', position: 'relative' }}>
        <div style={{ position: 'absolute', top: '-5px', left: '-5px', color: '#fff', fontSize: '0.9rem', fontWeight: '800', display: 'flex', alignItems: 'center', gap: '8px', whiteSpace: 'nowrap', textShadow: '0 2px 4px rgba(0,0,0,0.5)' }}>
          <div style={{ background: 'rgba(124, 58, 237, 0.2)', width: '32px', height: '32px', borderRadius: '8px', display: 'flex', alignItems: 'center', justifyContent: 'center', color: '#c4b5fd', boxShadow: '0 4px 10px rgba(124, 58, 237, 0.2)' }}><Target size={16} /></div>
          Continue Learning
        </div>
        <div style={{ filter: 'drop-shadow(0 0 30px rgba(124, 58, 237, 0.5))', marginTop: '15px', transform: 'translateX(-5px)' }}>
          <img src="https://cdn.jsdelivr.net/gh/devicons/devicon@latest/icons/python/python-original.svg" width="120" height="120" alt="Python Logo" style={{ transition: 'transform 0.3s ease' }} onMouseEnter={(e) => e.currentTarget.style.transform = 'scale(1.05)'} onMouseLeave={(e) => e.currentTarget.style.transform = 'scale(1)'} />
        </div>
        <div style={{ position: 'absolute', bottom: '-5px', width: '100px', height: '6px', background: 'var(--accent-color)', filter: 'blur(6px)', borderRadius: '50%', transform: 'translateX(-5px)' }}></div>
      </div>

      {/* Middle Col: Title & Progress */}
      <div style={{ flex: 1.5, display: 'flex', flexDirection: 'column', justifyContent: 'center' }}>
        <div style={{ display: 'flex', alignItems: 'center', gap: '8px', marginBottom: '12px' }}>
          <span style={{ background: 'rgba(124, 58, 237, 0.25)', border: '1px solid rgba(124, 58, 237, 0.4)', color: '#e9d5ff', fontSize: '0.75rem', padding: '2px 8px', borderRadius: '6px', fontWeight: 'bold' }}>Day 001</span>
          <span style={{ color: '#94a3b8', fontSize: '0.75rem', fontWeight: '600' }}>• Python Foundation</span>
        </div>
        
        <h2 style={{ color: '#fff', fontSize: '1rem', margin: '0 0 12px 0', lineHeight: '1.4', fontWeight: '800' }}>
          {isLoading ? "Loading..." : subjectTitle}
        </h2>
        
        <div style={{ marginBottom: '20px' }}>
          <div style={{ display: 'flex', justifyContent: 'space-between', color: '#94a3b8', fontSize: '0.75rem', marginBottom: '8px', fontWeight: '600' }}>
            <span>{completedCount} / {totalLessons} Lessons Completed</span>
            <span style={{ color: '#fff', fontWeight: 'bold' }}>{percent}%</span>
          </div>
          <div style={{ height: '6px', background: 'rgba(255,255,255,0.05)', borderRadius: '3px', overflow: 'hidden', boxShadow: 'inset 0 1px 3px rgba(0,0,0,0.3)' }}>
            <div style={{ width: `${percent}%`, height: '100%', background: 'linear-gradient(90deg, #7c3aed 0%, #a78bfa 100%)', borderRadius: '3px', boxShadow: '0 0 8px rgba(124, 58, 237, 0.5)', transition: 'width 0.4s ease' }}></div>
          </div>
        </div>

        <button onClick={() => navigate('/learning?day=day001')} style={{ alignSelf: 'flex-start', background: 'var(--accent-color)', color: '#fff', border: 'none', padding: '8px 20px', borderRadius: '8px', fontWeight: 'bold', fontSize: '0.8rem', cursor: 'pointer', display: 'flex', alignItems: 'center', gap: '8px', boxShadow: '0 4px 10px rgba(124, 58, 237, 0.2)', transition: 'transform 0.2s, box-shadow 0.2s' }} onMouseEnter={(e) => { e.currentTarget.style.transform='translateY(-2px)'; e.currentTarget.style.boxShadow='0 6px 15px rgba(124, 58, 237, 0.3)'; }} onMouseLeave={(e) => { e.currentTarget.style.transform='translateY(0)'; e.currentTarget.style.boxShadow='0 4px 10px rgba(124, 58, 237, 0.2)'; }}>
          Continue Learning <PlayCircle size={14} />
        </button>
      </div>

      <div style={{ width: '1px', background: 'linear-gradient(180deg, transparent 0%, rgba(255,255,255,0.1) 50%, transparent 100%)', margin: '0 10px' }}></div>

      {/* Right Col: Up Next */}
      <div style={{ flex: 1, display: 'flex', flexDirection: 'column' }}>
        <h3 style={{ color: '#e2e8f0', fontSize: '0.85rem', fontWeight: '700', margin: '0 0 12px 0', display: 'flex', alignItems: 'center', gap: '6px' }}>
          <Clock size={14} color="#94a3b8" /> Up Next
        </h3>
        
        <div style={{ display: 'flex', flexDirection: 'column', gap: '8px', flex: 1 }}>
          {isLoading ? (
            <div style={{ color: 'var(--text-muted)', fontSize: '0.75rem' }}>Loading lessons...</div>
          ) : (
            upNextVideos.map((videoInfo: any, idx: number) => (
              <div key={idx} style={{ display: 'flex', alignItems: 'center', gap: '10px', cursor: 'pointer', background: 'rgba(255,255,255,0.03)', padding: '8px', borderRadius: '6px', border: '1px solid rgba(255,255,255,0.02)', transition: 'background 0.2s' }} onMouseEnter={(e) => e.currentTarget.style.background='rgba(255,255,255,0.08)'} onMouseLeave={(e) => e.currentTarget.style.background='rgba(255,255,255,0.03)'} onClick={() => navigate('/learning')}>
                <div style={{ color: '#c4b5fd', flexShrink: 0 }}>
                  <PlayCircle size={16} />
                </div>
                <div style={{ flex: 1, overflow: 'hidden' }}>
                  <div style={{ color: '#f8fafc', fontSize: '0.75rem', marginBottom: '2px', overflow: 'hidden', textOverflow: 'ellipsis', whiteSpace: 'nowrap', fontWeight: '600' }}>
                    {videoInfo.video.title}
                  </div>
                  <div style={{ color: '#64748b', fontSize: '0.65rem', fontWeight: '500' }}>
                    {Math.floor(Math.random() * 10 + 10)}:00 mins
                  </div>
                </div>
              </div>
            ))
          )}
        </div>

        <button style={{ background: 'rgba(255,255,255,0.05)', border: '1px solid rgba(255,255,255,0.1)', color: '#e2e8f0', padding: '6px', borderRadius: '6px', fontSize: '0.75rem', cursor: 'pointer', marginTop: '10px', fontWeight: '600', transition: 'background 0.2s' }} onMouseEnter={(e) => e.currentTarget.style.background='rgba(255,255,255,0.1)'} onMouseLeave={(e) => e.currentTarget.style.background='rgba(255,255,255,0.05)'} onClick={() => navigate('/learning')}>
          View Day Plan
        </button>
      </div>
    </div>
  );
};
