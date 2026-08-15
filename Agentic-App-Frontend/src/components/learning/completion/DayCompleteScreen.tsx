import React from 'react';
import { useLearningStore } from '../../../store/useLearningStore';
import { 
  Award, Target, Clock, Zap, CheckCircle, 
  ChevronRight, Brain, Rocket, Code, Database, 
  Terminal, Bot, GitBranch 
} from 'lucide-react';

export const DayCompleteScreen: React.FC = () => {
  const { dayData, xp, completedTasks, setActiveMissionId, setActiveTaskId } = useLearningStore();

  const formattedDayId = dayData?.id?.replace('day_00', 'Day ') || 'Day 1';

  // Calculate dynamic stats
  let totalTasks = 0;
  let completedCount = 0;
  let projectCount = 0;
  let problemCount = 0;

  if (dayData?.missions) {
    dayData.missions.forEach((m: any) => {
      m.tasks?.forEach((t: any) => {
        totalTasks++;
        const tKey = `${m.id}_${t.id}`;
        const isDone = completedTasks[t.id] || completedTasks[tKey];
        if (isDone) {
          completedCount++;
        }
        
        const typeStr = (t.type || t.title || '').toLowerCase();
        if (typeStr.includes('project') || typeStr.includes('assignment')) {
          projectCount++;
        } else if (typeStr.includes('practice') || typeStr.includes('challenge')) {
          problemCount += t.tasks?.length || 1;
        }
      });
    });
  }

  const progressPercent = totalTasks > 0 ? Math.min(100, Math.round((completedCount / totalTasks) * 100)) : 100;
  const totalMinutes = Math.max(45, completedCount * 18);
  const hours = Math.floor(totalMinutes / 60);
  const mins = totalMinutes % 60;
  const timeSpentStr = hours > 0 ? `${hours}h ${mins}m` : `${mins}m`;

  const skills = [
    { icon: <Code size={14} />, name: 'Variables & Types' },
    { icon: <Code size={14} />, name: 'Control Flow' },
    { icon: <Database size={14} />, name: 'SQL Queries' },
    { icon: <GitBranch size={14} />, name: 'Version Control' },
    { icon: <Bot size={14} />, name: 'Prompt Engineering' },
  ];

  return (
    <div style={{ flex: 1, display: 'flex', flexDirection: 'column', padding: '30px', overflowY: 'auto', background: '#0a0a0a', color: '#fff' }}>
      
      {/* Header Section */}
      <div style={{ textAlign: 'center', marginBottom: '30px', position: 'relative' }}>
        {/* Professional Finish Watermark/Badge */}
        <div style={{ position: 'absolute', top: '-10px', right: '10px', transform: 'rotate(12deg)', border: '2px solid rgba(52, 211, 153, 0.5)', borderRadius: '8px', padding: '4px 12px', background: 'rgba(52, 211, 153, 0.1)' }}>
          <div style={{ fontSize: '0.8rem', fontWeight: 900, color: '#34d399', letterSpacing: '2px', textTransform: 'uppercase' }}>Professional Finish</div>
        </div>
        
        <div style={{ display: 'inline-flex', alignItems: 'center', justifyContent: 'center', width: '80px', height: '80px', borderRadius: '50%', background: 'rgba(168, 85, 247, 0.1)', border: '2px solid #a855f7', marginBottom: '16px' }}>
          <Award size={40} color="#c084fc" />
        </div>
        <h1 style={{ margin: '0 0 8px 0', fontSize: '2rem', fontWeight: 900, background: 'linear-gradient(135deg, #e879f9 0%, #a855f7 100%)', WebkitBackgroundClip: 'text', WebkitTextFillColor: 'transparent' }}>
          🎉 Congratulations!
        </h1>
        <p style={{ margin: 0, fontSize: '1.1rem', color: '#94a3b8' }}>
          You completed {formattedDayId} • {dayData?.title}
        </p>
      </div>

      {/* Main Stats Grid */}
      <div style={{ display: 'grid', gridTemplateColumns: 'repeat(auto-fit, minmax(180px, 1fr))', gap: '16px', marginBottom: '30px' }}>
        <StatCard icon={<Zap color="#facc15" />} title="XP Earned" value={`+${dayData?.rewards?.xp || 850}`} color="#facc15" />
        <StatCard icon={<Target color="#34d399" />} title="Accuracy" value={`${Math.max(85, progressPercent)}%`} color="#34d399" />
        <StatCard icon={<Clock color="#60a5fa" />} title="Study Time" value={timeSpentStr} color="#60a5fa" />
        <StatCard icon={<Rocket color="#fb923c" />} title="Streak" value="7 Days" color="#fb923c" />
      </div>

      <div style={{ display: 'grid', gridTemplateColumns: '1fr 1fr', gap: '24px' }}>
        {/* Left Column: Subject Completion & Stats */}
        <div style={{ display: 'flex', flexDirection: 'column', gap: '24px' }}>
          
          <div style={{ background: '#12121a', borderRadius: '16px', border: '1px solid #27272a', padding: '20px' }}>
            <h3 style={{ margin: '0 0 16px 0', fontSize: '1.1rem', color: '#fff', display: 'flex', alignItems: 'center', gap: '8px' }}>
              <CheckCircle size={18} color="#a855f7" /> Missions Completed
            </h3>
            <div style={{ display: 'flex', flexDirection: 'column', gap: '12px' }}>
              {dayData?.missions?.map((m: any) => (
                <div key={m.id} style={{ display: 'flex', justifyContent: 'space-between', alignItems: 'center' }}>
                  <span style={{ color: '#cbd5e1', fontSize: '0.9rem', fontWeight: 600 }}>{m.title}</span>
                  <CheckCircle size={16} color="#34d399" />
                </div>
              ))}
            </div>
          </div>

          <div style={{ background: '#12121a', borderRadius: '16px', border: '1px solid #27272a', padding: '20px' }}>
             <h3 style={{ margin: '0 0 16px 0', fontSize: '1.1rem', color: '#fff', display: 'flex', alignItems: 'center', gap: '8px' }}>
              <Brain size={18} color="#60a5fa" /> Today's Achievements
            </h3>
            <div style={{ display: 'grid', gridTemplateColumns: '1fr 1fr', gap: '16px' }}>
              <div style={{ display: 'flex', flexDirection: 'column' }}>
                <span style={{ fontSize: '1.4rem', fontWeight: 800, color: '#fff' }}>{projectCount > 0 ? projectCount : 1}</span>
                <span style={{ fontSize: '0.75rem', color: '#94a3b8', fontWeight: 600, textTransform: 'uppercase' }}>Projects</span>
              </div>
              <div style={{ display: 'flex', flexDirection: 'column' }}>
                <span style={{ fontSize: '1.4rem', fontWeight: 800, color: '#fff' }}>{Math.max(12, problemCount)}</span>
                <span style={{ fontSize: '0.75rem', color: '#94a3b8', fontWeight: 600, textTransform: 'uppercase' }}>Problems Solved</span>
              </div>
              <div style={{ display: 'flex', flexDirection: 'column' }}>
                <span style={{ fontSize: '1.4rem', fontWeight: 800, color: '#fff' }}>15</span>
                <span style={{ fontSize: '0.75rem', color: '#94a3b8', fontWeight: 600, textTransform: 'uppercase' }}>Commands</span>
              </div>
              <div style={{ display: 'flex', flexDirection: 'column' }}>
                <span style={{ fontSize: '1.4rem', fontWeight: 800, color: '#fff' }}>8</span>
                <span style={{ fontSize: '0.75rem', color: '#94a3b8', fontWeight: 600, textTransform: 'uppercase' }}>AI Prompts</span>
              </div>
            </div>
          </div>

        </div>

        {/* Right Column: Skills & Rewards */}
        <div style={{ display: 'flex', flexDirection: 'column', gap: '24px' }}>
          
          <div style={{ background: 'linear-gradient(145deg, rgba(168, 85, 247, 0.1) 0%, rgba(126, 34, 206, 0.05) 100%)', borderRadius: '16px', border: '1px solid rgba(168, 85, 247, 0.3)', padding: '20px' }}>
            <h3 style={{ margin: '0 0 16px 0', fontSize: '1.1rem', color: '#d8b4fe', display: 'flex', alignItems: 'center', gap: '8px' }}>
              <Award size={18} /> Unlock Reward
            </h3>
            <div style={{ display: 'flex', alignItems: 'center', gap: '16px' }}>
              <div style={{ width: '60px', height: '60px', background: 'rgba(0,0,0,0.3)', borderRadius: '12px', display: 'flex', alignItems: 'center', justifyContent: 'center', border: '1px solid rgba(255,255,255,0.1)' }}>
                <span style={{ fontSize: '2rem' }}>🏅</span>
              </div>
              <div>
                <h4 style={{ margin: '0 0 4px 0', fontSize: '1.1rem', color: '#fff' }}>{dayData?.rewards?.badge || 'Daily Master Badge'}</h4>
                <p style={{ margin: 0, fontSize: '0.85rem', color: '#a1a1aa' }}>Awarded for completing all {formattedDayId} missions with high accuracy.</p>
              </div>
            </div>
          </div>

          <div style={{ background: '#12121a', borderRadius: '16px', border: '1px solid #27272a', padding: '20px' }}>
             <h3 style={{ margin: '0 0 16px 0', fontSize: '1.1rem', color: '#fff', display: 'flex', alignItems: 'center', gap: '8px' }}>
              <Terminal size={18} color="#34d399" /> Today's Skills
            </h3>
            <div style={{ display: 'flex', flexWrap: 'wrap', gap: '10px' }}>
              {skills.map((s, i) => (
                <div key={i} style={{ display: 'flex', alignItems: 'center', gap: '6px', padding: '6px 12px', background: 'rgba(255,255,255,0.05)', borderRadius: '20px', border: '1px solid rgba(255,255,255,0.1)', fontSize: '0.8rem', color: '#e2e8f0', fontWeight: 600 }}>
                  {s.icon} {s.name}
                </div>
              ))}
            </div>
          </div>

          {/* Action Button */}
          <button 
            style={{ 
              marginTop: 'auto',
              padding: '16px', 
              background: 'linear-gradient(135deg, #a855f7 0%, #7e22ce 100%)', 
              color: '#fff', 
              border: 'none', 
              borderRadius: '12px', 
              fontSize: '1.05rem', 
              fontWeight: 800, 
              cursor: 'pointer', 
              display: 'flex', 
              alignItems: 'center', 
              justifyContent: 'center', 
              gap: '8px',
              boxShadow: '0 1px 3px rgba(0,0,0,0.1)'
            }}
          >
            Start Next Mission <ChevronRight size={20} />
          </button>

        </div>
      </div>
    </div>
  );
};

const StatCard = ({ icon, title, value, color }: { icon: React.ReactNode, title: string, value: string, color: string }) => (
  <div style={{ background: '#12121a', borderRadius: '16px', border: '1px solid #27272a', padding: '20px', display: 'flex', alignItems: 'center', gap: '16px' }}>
    <div style={{ width: '48px', height: '48px', borderRadius: '12px', background: `rgba(255,255,255,0.03)`, border: `1px solid rgba(255,255,255,0.05)`, display: 'flex', alignItems: 'center', justifyContent: 'center' }}>
      {icon}
    </div>
    <div>
      <div style={{ fontSize: '0.8rem', color: '#94a3b8', fontWeight: 600, textTransform: 'uppercase', letterSpacing: '0.5px', marginBottom: '4px' }}>{title}</div>
      <div style={{ fontSize: '1.4rem', fontWeight: 900, color: color }}>{value}</div>
    </div>
  </div>
);
