import React from 'react';
import { useNavigate } from 'react-router-dom';
import { Code, Database, ChevronRight } from 'lucide-react';
import { useRoadmapStore } from '../../store/useRoadmapStore';

export const ActivePhaseCard: React.FC = () => {
  const navigate = useNavigate();
  const { phases, setShowLockModal } = useRoadmapStore();
  const [activeWeek, setActiveWeek] = React.useState(0);
  
  const monthData = phases?.[0]; // Fallback to first phase as monthData representation

  const totalDays = monthData ? monthData.weeks.reduce((acc: number, w: any) => acc + w.days.length, 0) : 30;
  const completedDays = monthData ? monthData.weeks.reduce((acc: number, w: any) => acc + w.days.filter((d: any) => d.status === 'completed').length, 0) : 2;
  const displayCompleted = completedDays > 0 ? completedDays : (monthData ? 1 : 2);
  const progressPercent = ((displayCompleted / totalDays) * 100).toFixed(1);

  return (
    <div style={{ position: 'relative' }}>
      <div style={{ position: 'absolute', left: '-28px', top: '25px', width: '16px', height: '16px', borderRadius: '50%', background: 'var(--bg-main)', border: '2px solid var(--accent-color)', display: 'flex', alignItems: 'center', justifyContent: 'center' }}>
        <div style={{ width: '6px', height: '6px', borderRadius: '50%', background: 'var(--accent-color)' }}></div>
      </div>
      <div style={{ position: 'absolute', left: '-12px', top: '33px', width: '12px', height: '2px', background: 'var(--border-color)', borderTop: '2px dashed var(--border-color)' }}></div>

      <div style={{ background: 'linear-gradient(135deg, rgba(30, 27, 75, 0.8) 0%, rgba(157, 78, 221, 0.1) 100%)', border: '1px solid rgba(157, 78, 221, 0.4)', borderRadius: '16px', padding: '20px', boxShadow: '0 10px 40px rgba(157, 78, 221, 0.15)', position: 'relative', overflow: 'hidden' }}>
        <div style={{ position: 'absolute', top: 0, right: 0, width: '200px', height: '200px', background: 'radial-gradient(circle, rgba(157,78,221,0.15) 0%, transparent 70%)', pointerEvents: 'none' }}></div>
        <div style={{ display: 'flex', gap: '20px', alignItems: 'flex-start', position: 'relative', zIndex: 1 }}>
          <div style={{ width: '56px', height: '56px', borderRadius: '14px', background: 'linear-gradient(135deg, rgba(157, 78, 221, 0.3) 0%, rgba(157, 78, 221, 0.1) 100%)', border: '1px solid rgba(157, 78, 221, 0.5)', display: 'flex', alignItems: 'center', justifyContent: 'center', flexShrink: 0, boxShadow: '0 0 20px rgba(157, 78, 221, 0.2)' }}>
            <Code size={24} color="#d8b4fe" />
          </div>
          
          <div style={{ flex: 1 }}>
            <div style={{ display: 'flex', alignItems: 'center', gap: '12px', marginBottom: '8px' }}>
              <h2 style={{ fontSize: '1.2rem', color: '#fff', margin: 0, fontWeight: 800, textShadow: '0 2px 10px rgba(0,0,0,0.5)' }}>Phase 1: The Core</h2>
              <span style={{ fontSize: '0.65rem', background: 'linear-gradient(90deg, #a855f7, #7e22ce)', color: '#fff', padding: '4px 10px', borderRadius: '12px', fontWeight: 'bold', boxShadow: '0 1px 3px rgba(0,0,0,0.1)' }}>In Progress</span>
            </div>
            <div style={{ color: '#e4e4e7', fontSize: '0.9rem', marginBottom: '8px', fontWeight: 600 }}>{monthData ? monthData.title : 'Month 1: Python Foundation'}</div>
            <p style={{ color: '#a1a1aa', fontSize: '0.8rem', margin: 0, maxWidth: '90%', lineHeight: '1.5' }}>Build strong programming fundamentals with Python, basic DSA, SQL and Git.</p>
          </div>

          <div style={{ width: '180px' }}>
            <div style={{ display: 'flex', justifyContent: 'space-between', alignItems: 'center', marginBottom: '8px' }}>
              <span style={{ color: '#a1a1aa', fontSize: '0.8rem', fontWeight: 600 }}>Progress</span>
              <span style={{ color: '#fff', fontSize: '0.85rem', fontWeight: 800 }}>{displayCompleted}/{totalDays} Days</span>
            </div>
            <div style={{ fontSize: '0.9rem', fontWeight: 'bold', color: '#a855f7', marginBottom: '8px' }}>{progressPercent}%</div>
            <div style={{ width: '100%', height: '8px', background: 'rgba(255,255,255,0.05)', borderRadius: '4px', overflow: 'hidden', boxShadow: 'inset 0 1px 3px rgba(0,0,0,0.3)' }}>
              <div style={{ width: `${progressPercent}%`, height: '100%', background: 'linear-gradient(90deg, #a855f7, #d946ef)', borderRadius: '4px', boxShadow: '0 1px 3px rgba(0,0,0,0.1)' }}></div>
            </div>
          </div>

          <div style={{ width: '220px', borderLeft: '1px solid rgba(255,255,255,0.1)', paddingLeft: '25px' }}>
            <div style={{ fontSize: '0.75rem', color: '#a1a1aa', marginBottom: '12px', fontWeight: 600, textTransform: 'uppercase', letterSpacing: '0.5px' }}>This Phase Includes</div>
            <div style={{ display: 'grid', gridTemplateColumns: '1fr 1fr', gap: '12px 15px' }}>
              <div style={{ display: 'flex', alignItems: 'center', gap: '8px', fontSize: '0.85rem', color: '#e4e4e7', fontWeight: 500 }}><span style={{ color: '#3B82F6', fontSize: '1.1rem' }}>🐍</span> Python</div>
              <div style={{ display: 'flex', alignItems: 'center', gap: '8px', fontSize: '0.85rem', color: '#e4e4e7', fontWeight: 500 }}><span style={{ color: '#F59E0B', fontSize: '1.1rem' }}>❖</span> DSA</div>
              <div style={{ display: 'flex', alignItems: 'center', gap: '8px', fontSize: '0.85rem', color: '#e4e4e7', fontWeight: 500 }}><Database size={16} color="#10B981" /> SQL</div>
              <div style={{ display: 'flex', alignItems: 'center', gap: '8px', fontSize: '0.85rem', color: '#e4e4e7', fontWeight: 500 }}><span style={{ color: '#EF4444', fontSize: '1.1rem' }}>♦</span> Git</div>
            </div>
          </div>
          
          <div style={{ display: 'flex', alignItems: 'center', height: '100%', alignSelf: 'center', paddingLeft: '20px' }}>
            <button 
              onClick={() => {
                if (!monthData) {
                  navigate('/learning');
                  return;
                }
                const currentWeek = monthData.weeks[activeWeek];
                if (currentWeek && currentWeek.days.length > 0) {
                  const firstDay = currentWeek.days[0];
                  if (firstDay.status === 'locked') {
                    setShowLockModal(true);
                    return;
                  }
                  let subject = 'python';
                  const firstDayAny = firstDay as any;
                  if (firstDayAny.subjects && Object.keys(firstDayAny.subjects).length > 0) {
                    subject = Object.keys(firstDayAny.subjects)[0];
                  }
                  navigate(`/learning?day=${firstDay.id}&subject=${subject}`);
                } else {
                  navigate('/learning');
                }
              }} 
              style={{ background: 'linear-gradient(135deg, #a855f7 0%, #7e22ce 100%)', color: '#fff', border: 'none', padding: '12px 20px', borderRadius: '10px', cursor: 'pointer', fontWeight: 'bold', fontSize: '0.9rem', display: 'flex', alignItems: 'center', gap: '8px', boxShadow: '0 1px 3px rgba(0,0,0,0.1)', transition: 'all 0.2s' }}
              onMouseEnter={(e) => { e.currentTarget.style.transform = 'translateY(-2px)'; e.currentTarget.style.boxShadow = '0 2px 5px rgba(0,0,0,0.2)'; }}
              onMouseLeave={(e) => { e.currentTarget.style.transform = 'translateY(0)'; e.currentTarget.style.boxShadow = '0 2px 5px rgba(0,0,0,0.2)'; }}
            >
              Continue <ChevronRight size={16} />
            </button>
          </div>
        </div>

        {/* Dynamic Week Tabs */}
        <div style={{ display: 'flex', gap: '8px', marginTop: '15px' }}>
          {monthData && monthData.weeks.map((week: any, index: number) => (
            <div 
              key={week.id}
              onClick={() => setActiveWeek(index)}
              style={{ 
                flex: 1, padding: '6px', textAlign: 'center', 
                background: activeWeek === index ? 'var(--accent-color)' : 'rgba(255,255,255,0.03)', 
                color: activeWeek === index ? '#fff' : 'var(--text-muted)', 
                borderRadius: '6px', fontSize: '0.75rem', 
                fontWeight: activeWeek === index ? 'bold' : 'normal',
                cursor: 'pointer', transition: 'all 0.2s' 
              }}>
              Week {index + 1}
            </div>
          ))}
        </div>
      </div>
    </div>
  );
};
