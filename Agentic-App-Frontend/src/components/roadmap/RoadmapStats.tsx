import React from 'react';
import { BookOpen, Target, TrendingUp, Trophy, Clock } from 'lucide-react';
import { useRoadmapStore } from '../../store/useRoadmapStore';

export const RoadmapStats: React.FC = () => {
  const { monthData } = useRoadmapStore();

  const totalDays = monthData ? monthData.weeks.reduce((acc: number, w: any) => acc + w.days.length, 0) : 30;
  const completedDays = monthData ? monthData.weeks.reduce((acc: number, w: any) => acc + w.days.filter((d: any) => d.status === 'completed').length, 0) : 2;
  const displayCompleted = completedDays > 0 ? completedDays : (monthData ? 1 : 2);
  const progressPercent = ((displayCompleted / totalDays) * 100).toFixed(1);

  return (
    <div style={{ display: 'flex', gap: '12px', width: '100%' }}>
      {[
        { icon: <BookOpen size={18} color="#a855f7" />, label: 'Total Duration', value: '180 Days', sub: '6 Months', color: '#a855f7' },
        { icon: <Target size={18} color="#10B981" />, label: 'Completed', value: `${displayCompleted} Days`, sub: `${progressPercent}%`, color: '#10B981' },
        { icon: <TrendingUp size={18} color="#F59E0B" />, label: 'Current Streak', value: '5 Days', sub: 'Keep it up! 🔥', color: '#F59E0B' },
        { icon: <Trophy size={18} color="#3B82F6" />, label: 'Goal', value: 'AI Engineer', sub: 'Agentic Level', color: '#3B82F6' },
        { icon: <Clock size={18} color="#a855f7" />, label: 'Daily Target', value: '~ 3 Hours', sub: 'Recommended', color: '#a855f7' }
      ].map((stat, i) => (
        <div key={i} style={{ flex: 1, background: `linear-gradient(145deg, rgba(30, 27, 75, 0.4) 0%, rgba(11, 15, 25, 0.6) 100%)`, borderRadius: '14px', border: `1px solid rgba(255,255,255,0.05)`, padding: '16px', display: 'flex', alignItems: 'center', gap: '12px', boxShadow: '0 4px 15px rgba(0,0,0,0.1)', transition: 'all 0.3s cubic-bezier(0.4, 0, 0.2, 1)', cursor: 'default' }} onMouseEnter={(e) => { e.currentTarget.style.transform = 'translateY(-4px)'; e.currentTarget.style.boxShadow = `0 10px 25px ${stat.color}20`; e.currentTarget.style.border = `1px solid ${stat.color}40`; }} onMouseLeave={(e) => { e.currentTarget.style.transform = 'translateY(0)'; e.currentTarget.style.boxShadow = '0 4px 15px rgba(0,0,0,0.1)'; e.currentTarget.style.border = '1px solid rgba(255,255,255,0.05)'; }}>
          <div style={{ width: '40px', height: '40px', borderRadius: '10px', background: `linear-gradient(135deg, ${stat.color}15, ${stat.color}05)`, border: `1px solid ${stat.color}30`, display: 'flex', alignItems: 'center', justifyContent: 'center', boxShadow: `0 0 10px ${stat.color}10` }}>
            {stat.icon}
          </div>
          <div>
            <div style={{ fontSize: '0.7rem', color: '#a1a1aa', fontWeight: 500, marginBottom: '2px' }}>{stat.label}</div>
            <div style={{ fontSize: '1.1rem', fontWeight: '800', color: '#fff', letterSpacing: '0.5px' }}>{stat.value}</div>
            <div style={{ fontSize: '0.65rem', color: stat.color, fontWeight: 600, marginTop: '2px' }}>{stat.sub}</div>
          </div>
        </div>
      ))}
    </div>
  );
};
