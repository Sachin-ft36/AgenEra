import React from 'react';
import { useLearningStore } from '../../../store/useLearningStore';
import { 
  Trophy, ChevronRight, Zap, Target, BookOpen, Clock, Activity, Medal
} from 'lucide-react';

export const WeekCompleteScreen: React.FC = () => {
  const { dayData } = useLearningStore();

  const weekNumber = dayData?.id?.replace('day_00', '') || '1';
  
  // Dummy aggregated stats for week
  const subjects = [
    { name: 'Python', percent: 100, color: '#3776AB' },
    { name: 'DSA', percent: 96, color: '#a855f7' },
    { name: 'SQL', percent: 94, color: '#0ea5e9' },
    { name: 'Linux', percent: 97, color: '#facc15' },
    { name: 'AI', percent: 100, color: '#10b981' }
  ];

  const skills = [
    'Variables', 'Lists', 'Dictionary', 'Functions', 
    'Big O', 'Arrays', 'Sliding Window', 'JOIN', 
    'Indexes', 'grep', 'Git', 'Prompt Engineering'
  ];

  return (
    <div style={{ flex: 1, display: 'flex', flexDirection: 'column', overflowY: 'auto', background: '#0a0a0a', color: '#fff', alignItems: 'center' }}>
      
      {/* Banner / Header */}
      <div style={{ 
        width: '100%', 
        padding: '60px 40px', 
        background: 'linear-gradient(135deg, rgba(168, 85, 247, 0.15) 0%, rgba(0,0,0,0) 100%)', 
        borderBottom: '1px solid rgba(168, 85, 247, 0.2)',
        display: 'flex',
        flexDirection: 'column',
        alignItems: 'center',
        textAlign: 'center'
      }}>
        <div style={{ position: 'relative', display: 'inline-block', marginBottom: '24px' }}>
          <div style={{ position: 'absolute', inset: -10, background: 'rgba(250, 204, 21, 0.2)', filter: 'blur(20px)', borderRadius: '50%' }} />
          <Trophy size={64} color="#facc15" style={{ position: 'relative', zIndex: 1 }} />
        </div>
        
        <div style={{ fontSize: '0.9rem', letterSpacing: '4px', textTransform: 'uppercase', color: '#facc15', fontWeight: 800, marginBottom: '12px' }}>
          Week {weekNumber} Completed
        </div>
        
        <h1 style={{ margin: '0 0 16px 0', fontSize: '3rem', fontWeight: 900, background: 'linear-gradient(135deg, #fff 0%, #cbd5e1 100%)', WebkitBackgroundClip: 'text', WebkitTextFillColor: 'transparent', letterSpacing: '-1px' }}>
          Programming Foundation
        </h1>
        
        <p style={{ margin: 0, fontSize: '1.1rem', color: '#94a3b8', maxWidth: '600px' }}>
          You have successfully mastered the fundamentals. Your dedication is building a rock-solid foundation for advanced engineering.
        </p>
      </div>

      <div style={{ width: '100%', maxWidth: '900px', padding: '40px', display: 'flex', flexDirection: 'column', gap: '40px' }}>
        
        {/* Top Stats Row */}
        <div style={{ display: 'grid', gridTemplateColumns: 'repeat(auto-fit, minmax(200px, 1fr))', gap: '20px' }}>
          <WeekStat icon={<Zap size={24} color="#facc15" />} title="XP Earned" value="6400" />
          <WeekStat icon={<Target size={24} color="#34d399" />} title="Problems Solved" value="132" />
          <WeekStat icon={<Activity size={24} color="#60a5fa" />} title="Quiz Accuracy" value="91%" />
          <WeekStat icon={<Clock size={24} color="#a855f7" />} title="Study Time" value="46 Hours" />
        </div>

        <div style={{ display: 'grid', gridTemplateColumns: '1fr 1fr', gap: '40px' }}>
          
          {/* Left: Mastery Progress */}
          <div style={{ display: 'flex', flexDirection: 'column', gap: '24px' }}>
            <h3 style={{ margin: 0, fontSize: '1.3rem', color: '#fff', display: 'flex', alignItems: 'center', gap: '8px' }}>
              <Medal size={20} color="#facc15" /> Subject Mastery
            </h3>
            
            <div style={{ display: 'flex', flexDirection: 'column', gap: '20px', background: '#12121a', padding: '24px', borderRadius: '16px', border: '1px solid #27272a' }}>
              {subjects.map((sub, idx) => (
                <div key={idx} style={{ display: 'flex', flexDirection: 'column', gap: '8px' }}>
                  <div style={{ display: 'flex', justifyContent: 'space-between', alignItems: 'center' }}>
                    <span style={{ fontSize: '0.95rem', fontWeight: 700, color: '#e2e8f0' }}>{sub.name}</span>
                    <span style={{ fontSize: '0.9rem', fontWeight: 800, color: sub.color }}>{sub.percent}%</span>
                  </div>
                  <div style={{ width: '100%', height: '8px', background: 'rgba(255,255,255,0.05)', borderRadius: '4px', overflow: 'hidden' }}>
                    <div style={{ width: `${sub.percent}%`, height: '100%', background: sub.color, borderRadius: '4px' }} />
                  </div>
                </div>
              ))}
            </div>
          </div>

          {/* Right: Skills & Next */}
          <div style={{ display: 'flex', flexDirection: 'column', gap: '24px' }}>
            <h3 style={{ margin: 0, fontSize: '1.3rem', color: '#fff', display: 'flex', alignItems: 'center', gap: '8px' }}>
              <BookOpen size={20} color="#a855f7" /> New Skills Acquired
            </h3>
            
            <div style={{ display: 'flex', flexWrap: 'wrap', gap: '10px', background: '#12121a', padding: '24px', borderRadius: '16px', border: '1px solid #27272a' }}>
              {skills.map((s, i) => (
                <div key={i} style={{ padding: '6px 14px', background: 'rgba(255,255,255,0.04)', borderRadius: '8px', border: '1px solid rgba(255,255,255,0.1)', fontSize: '0.85rem', color: '#cbd5e1', fontWeight: 600 }}>
                  {s}
                </div>
              ))}
            </div>

            <div style={{ marginTop: 'auto', background: 'linear-gradient(145deg, rgba(168, 85, 247, 0.15) 0%, rgba(0,0,0,0) 100%)', borderRadius: '16px', border: '1px solid rgba(168, 85, 247, 0.4)', padding: '24px', display: 'flex', flexDirection: 'column', gap: '16px' }}>
              <div>
                <div style={{ fontSize: '0.8rem', color: '#d8b4fe', textTransform: 'uppercase', letterSpacing: '1px', fontWeight: 700, marginBottom: '4px' }}>Up Next</div>
                <h4 style={{ margin: 0, fontSize: '1.1rem', color: '#fff' }}>Week 2: Data Structures & Algorithms</h4>
              </div>
              <button style={{ width: '100%', padding: '14px', background: '#a855f7', color: '#fff', border: 'none', borderRadius: '10px', fontSize: '1rem', fontWeight: 800, cursor: 'pointer', display: 'flex', alignItems: 'center', justifyContent: 'center', gap: '8px' }}>
                Begin Week 2 <ChevronRight size={18} />
              </button>
            </div>
          </div>

        </div>

      </div>
    </div>
  );
};

const WeekStat = ({ icon, title, value }: { icon: React.ReactNode, title: string, value: string }) => (
  <div style={{ display: 'flex', flexDirection: 'column', gap: '12px', background: '#12121a', padding: '24px', borderRadius: '16px', border: '1px solid #27272a', alignItems: 'center', textAlign: 'center' }}>
    <div style={{ width: '56px', height: '56px', borderRadius: '14px', background: 'rgba(255,255,255,0.03)', display: 'flex', alignItems: 'center', justifyContent: 'center', border: '1px solid rgba(255,255,255,0.05)' }}>
      {icon}
    </div>
    <div style={{ display: 'flex', flexDirection: 'column', gap: '4px' }}>
      <span style={{ fontSize: '1.8rem', fontWeight: 900, color: '#fff', lineHeight: 1 }}>{value}</span>
      <span style={{ fontSize: '0.8rem', color: '#94a3b8', fontWeight: 600, textTransform: 'uppercase', letterSpacing: '0.5px' }}>{title}</span>
    </div>
  </div>
);
