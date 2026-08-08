import React from 'react';
import { Activity, CheckCircle2, Code2, Edit3, Trophy } from 'lucide-react';
import { useNavigate } from 'react-router-dom';

export const RecentActivity: React.FC = () => {
  const navigate = useNavigate();
  const completedTasksMap: Record<string, boolean> = JSON.parse(localStorage.getItem('completed_tasks') || '{}');
  const completedKeys = Object.keys(completedTasksMap).filter(k => completedTasksMap[k]);

  const activities = [
    {
      type: 'lesson',
      title: completedKeys.length > 0 ? `Task: ${completedKeys[completedKeys.length - 1].replace(/_/g, ' ').toUpperCase()}` : 'Python Variables & Types',
      subtitle: 'Completed lesson',
      time: 'Just now',
      icon: CheckCircle2,
      color: '#34d399',
      bg: 'rgba(16, 185, 129, 0.15)',
      border: 'rgba(16, 185, 129, 0.2)'
    },
    {
      type: 'problem',
      title: 'Contains Duplicate (LC 217)',
      subtitle: 'Solved problem',
      time: '2h ago',
      icon: Code2,
      color: '#fcd34d',
      bg: 'rgba(245, 158, 11, 0.15)',
      border: 'rgba(245, 158, 11, 0.2)'
    },
    {
      type: 'note',
      title: 'Python Foundation Notes',
      subtitle: 'Added note',
      time: 'Yesterday',
      icon: Edit3,
      color: '#c4b5fd',
      bg: 'rgba(124, 58, 237, 0.15)',
      border: 'rgba(124, 58, 237, 0.2)'
    },
    {
      type: 'achievement',
      title: 'Consistent Learner',
      subtitle: 'Earned achievement',
      time: '2 days ago',
      icon: Trophy,
      color: '#67e8f9',
      bg: 'rgba(6, 182, 212, 0.15)',
      border: 'rgba(6, 182, 212, 0.2)'
    }
  ];

  return (
    <div style={{ background: 'linear-gradient(180deg, var(--bg-panel) 0%, rgba(30, 27, 75, 0.3) 100%)', border: '1px solid rgba(255,255,255,0.05)', borderRadius: '16px', padding: '12px', display: 'flex', flexDirection: 'column', boxShadow: '0 4px 20px rgba(0,0,0,0.1)' }}>
      <div style={{ display: 'flex', justifyContent: 'space-between', alignItems: 'center', marginBottom: '15px' }}>
        <div style={{ display: 'flex', alignItems: 'center', gap: '8px' }}>
          <div style={{ background: 'rgba(124, 58, 237, 0.2)', width: '28px', height: '28px', borderRadius: '8px', display: 'flex', alignItems: 'center', justifyContent: 'center', color: '#c4b5fd' }}><Activity size={14} /></div>
          <span style={{ color: '#e2e8f0', fontSize: '0.85rem', fontWeight: '700' }}>Recent Activity</span>
        </div>
        <span onClick={() => navigate('/notes')} style={{ color: '#c4b5fd', fontSize: '0.75rem', cursor: 'pointer', fontWeight: '600' }}>View all</span>
      </div>

      <div style={{ display: 'flex', flexDirection: 'column', gap: '10px', flex: 1, marginTop: '0px' }}>
        {activities.map((act, idx) => {
          const Icon = act.icon;
          return (
            <div key={idx} style={{ display: 'flex', alignItems: 'center', gap: '10px' }}>
              <div style={{ width: '28px', height: '28px', borderRadius: '8px', background: act.bg, display: 'flex', alignItems: 'center', justifyContent: 'center', color: act.color, border: `1px solid ${act.border}` }}>
                <Icon size={14} />
              </div>
              <div style={{ flex: 1, overflow: 'hidden' }}>
                <div style={{ color: '#94a3b8', fontSize: '0.65rem', fontWeight: '500' }}>{act.subtitle}</div>
                <div style={{ color: '#f8fafc', fontSize: '0.75rem', fontWeight: '700', marginTop: '1px', whiteSpace: 'nowrap', overflow: 'hidden', textOverflow: 'ellipsis' }}>{act.title}</div>
              </div>
              <div style={{ color: '#64748b', fontSize: '0.65rem', fontWeight: '500', flexShrink: 0 }}>{act.time}</div>
            </div>
          );
        })}
      </div>
    </div>
  );
};
