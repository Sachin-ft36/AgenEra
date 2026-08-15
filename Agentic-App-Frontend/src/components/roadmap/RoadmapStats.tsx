import React from 'react';
import { CalendarDays, Target, TrendingUp, Trophy, Clock, Zap } from 'lucide-react';
import { useRoadmapStore } from '../../store/useRoadmapStore';

export const RoadmapStats: React.FC = () => {
  const { getOverallProgress, getTotalDaysCompleted, phases } = useRoadmapStore();

  const totalDays = 180;
  const completedDays = getTotalDaysCompleted();
  const progressPercent = getOverallProgress();
  
  // Find current phase based on first in_progress or defaulting to first
  const currentPhase = phases.find(p => p.status === 'in_progress') || phases[0];

  return (
    <div style={{ display: 'flex', gap: '12px', width: '100%', flexWrap: 'wrap' }}>
      {[
        { icon: <CalendarDays size={18} color="#a855f7" />, label: 'TOTAL JOURNEY', value: '180 Days', sub: '6 Months', color: '#a855f7' },
        { icon: <Target size={18} color="#10B981" />, label: 'CURRENT PROGRESS', value: `Day ${String(completedDays).padStart(2, '0')} / 180`, sub: `${progressPercent}%`, color: '#10B981' },
        { icon: <TrendingUp size={18} color="#F59E0B" />, label: 'CURRENT STREAK', value: '5 Days', sub: 'Keep Going', color: '#F59E0B' },
        { icon: <Zap size={18} color="#3B82F6" />, label: 'CURRENT LEVEL', value: currentPhase.title, sub: `Phase 0${currentPhase.phaseNum}`, color: '#3B82F6' },
        { icon: <Trophy size={18} color="#eab308" />, label: 'TARGET', value: 'Agentic AI Engineer', sub: 'Destination', color: '#eab308' },
        { icon: <Clock size={18} color="#ec4899" />, label: 'DAILY TARGET', value: '~3 Hours', sub: 'Recommended', color: '#ec4899' }
      ].map((stat, i) => (
        <div key={i} style={{ 
          flex: '1 1 calc(16.666% - 12px)', 
          minWidth: '150px',
          background: '#0D0F16', 
          borderRadius: '12px', 
          border: '1px solid rgba(255,255,255,0.05)', 
          padding: '16px', 
          display: 'flex', 
          alignItems: 'center', 
          gap: '12px', 
          boxShadow: '0 4px 15px rgba(0,0,0,0.1)', 
          transition: 'all 0.3s cubic-bezier(0.4, 0, 0.2, 1)' 
        }} 
        onMouseEnter={(e) => { 
          e.currentTarget.style.transform = 'translateY(-2px)'; 
          e.currentTarget.style.border = `1px solid ${stat.color}40`; 
        }} 
        onMouseLeave={(e) => { 
          e.currentTarget.style.transform = 'translateY(0)'; 
          e.currentTarget.style.border = '1px solid rgba(255,255,255,0.05)'; 
        }}>
          <div style={{ width: '40px', height: '40px', borderRadius: '10px', background: `linear-gradient(135deg, ${stat.color}15, ${stat.color}05)`, display: 'flex', alignItems: 'center', justifyContent: 'center' }}>
            {stat.icon}
          </div>
          <div>
            <div style={{ fontSize: '0.65rem', color: '#64748b', fontWeight: 700, letterSpacing: '0.5px', marginBottom: '2px' }}>{stat.label}</div>
            <div style={{ fontSize: '1.05rem', fontWeight: '800', color: '#fff' }}>{stat.value}</div>
            <div style={{ fontSize: '0.7rem', color: stat.color, fontWeight: 600, marginTop: '2px' }}>{stat.sub}</div>
          </div>
        </div>
      ))}
    </div>
  );
};
