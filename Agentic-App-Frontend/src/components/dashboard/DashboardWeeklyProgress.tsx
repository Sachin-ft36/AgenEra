import React from 'react';
import { useProgressStore } from '../../store/useProgressStore';
import { CheckCircle2, Circle, Clock } from 'lucide-react';

export const DashboardWeeklyProgress: React.FC = () => {
  const { learningTimeThisWeek } = useProgressStore();

  const days = [
    { name: 'Mon', status: 'completed' },
    { name: 'Tue', status: 'completed' },
    { name: 'Wed', status: 'completed' },
    { name: 'Thu', status: 'current' },
    { name: 'Fri', status: 'pending' },
    { name: 'Sat', status: 'pending' },
    { name: 'Sun', status: 'pending' },
  ];

  const activeDays = days.filter(d => d.status === 'completed' || d.status === 'current').length;
  const targetTime = 18 * 60; // 18 hours
  const percentage = Math.round((learningTimeThisWeek / targetTime) * 100);

  const formatTime = (mins: number) => {
    const h = Math.floor(mins / 60);
    const m = mins % 60;
    return `${h}h ${m.toString().padStart(2, '0')}m`;
  };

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
      <div style={{ display: 'flex', justifyContent: 'space-between', alignItems: 'center', marginBottom: '20px' }}>
        <h3 style={{ color: '#fff', fontSize: '1rem', fontWeight: 900, margin: 0, display: 'flex', alignItems: 'center', gap: '8px', textTransform: 'uppercase' }}>
          <Clock size={16} color="#3b82f6" /> THIS WEEK
        </h3>
        <span style={{ color: '#64748b', fontSize: '0.75rem', fontWeight: 700 }}>{activeDays} / 7 active days</span>
      </div>

      <div style={{ display: 'flex', justifyContent: 'space-between', marginBottom: '24px' }}>
        {days.map((day, idx) => (
          <div key={idx} style={{ display: 'flex', flexDirection: 'column', alignItems: 'center', gap: '8px' }}>
            <span style={{ color: day.status === 'pending' ? '#64748b' : '#cbd5e1', fontSize: '0.65rem', fontWeight: 700, textTransform: 'uppercase' }}>
              {day.name}
            </span>
            {day.status === 'completed' && <CheckCircle2 size={24} color="#10b981" />}
            {day.status === 'current' && (
              <div style={{ width: '24px', height: '24px', borderRadius: '50%', border: '2px solid #a855f7', display: 'flex', alignItems: 'center', justifyContent: 'center' }}>
                <div style={{ width: '8px', height: '8px', borderRadius: '50%', background: '#a855f7' }}></div>
              </div>
            )}
            {day.status === 'pending' && <Circle size={24} color="#334155" />}
          </div>
        ))}
      </div>

      <div style={{ display: 'flex', flexDirection: 'column', gap: '8px', background: 'rgba(0,0,0,0.2)', padding: '16px', borderRadius: '12px', border: '1px solid rgba(255,255,255,0.02)' }}>
        <div style={{ display: 'flex', justifyContent: 'space-between', alignItems: 'flex-end' }}>
          <div style={{ display: 'flex', flexDirection: 'column' }}>
            <span style={{ color: '#94a3b8', fontSize: '0.7rem', fontWeight: 600 }}>Weekly learning time</span>
            <span style={{ color: '#fff', fontSize: '1.2rem', fontWeight: 800 }}>{formatTime(learningTimeThisWeek)}</span>
          </div>
          <div style={{ display: 'flex', flexDirection: 'column', alignItems: 'flex-end' }}>
            <span style={{ color: '#94a3b8', fontSize: '0.7rem', fontWeight: 600 }}>Weekly goal: 18h</span>
            <span style={{ color: '#3b82f6', fontSize: '1rem', fontWeight: 800 }}>{percentage}%</span>
          </div>
        </div>
        <div style={{ width: '100%', height: '6px', background: 'rgba(255,255,255,0.1)', borderRadius: '3px', overflow: 'hidden', marginTop: '4px' }}>
          <div style={{ width: `${percentage}%`, height: '100%', background: '#3b82f6', borderRadius: '3px' }}></div>
        </div>
      </div>
    </div>
  );
};
