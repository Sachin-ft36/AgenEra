import React from 'react';
import { Flame, Trophy } from 'lucide-react';
import { useDashboardStore } from '../../store/useDashboardStore';

export const StreakWidget: React.FC = () => {
  const { stats } = useDashboardStore();

  return (
    <div style={{ background: 'linear-gradient(145deg, rgba(239, 68, 68, 0.05) 0%, rgba(11, 15, 25, 0.95) 100%)', border: '1px solid rgba(239, 68, 68, 0.2)', borderRadius: '16px', padding: '16px', display: 'flex', flexDirection: 'column', justifyContent: 'space-between', boxShadow: '0 8px 30px rgba(0,0,0,0.2)', height: '100%', boxSizing: 'border-box', position: 'relative', overflow: 'hidden' }}>
      
      {/* Background glow */}
      <div style={{ position: 'absolute', top: '-20px', right: '-20px', width: '100px', height: '100px', background: 'radial-gradient(circle, rgba(239, 68, 68, 0.2) 0%, transparent 70%)', borderRadius: '50%' }}></div>

      <div style={{ display: 'flex', alignItems: 'center', gap: '12px', alignSelf: 'flex-start', marginBottom: '15px', zIndex: 1 }}>
        <div style={{ background: 'rgba(239, 68, 68, 0.15)', width: '36px', height: '36px', borderRadius: '50%', display: 'flex', alignItems: 'center', justifyContent: 'center', color: 'var(--danger-color)', boxShadow: '0 0 15px rgba(239, 68, 68, 0.3)' }}>
          <Flame size={18} fill="var(--danger-color)" />
        </div>
        <span style={{ color: '#fff', fontSize: '1rem', fontWeight: '800', letterSpacing: '0.5px' }}>Current Streak</span>
      </div>

      <div style={{ flex: 1, display: 'flex', flexDirection: 'column', alignItems: 'center', justifyContent: 'center', zIndex: 1, width: '100%' }}>
        <div style={{ display: 'flex', alignItems: 'baseline', gap: '8px' }}>
          <span style={{ fontSize: '3.5rem', color: '#fff', fontWeight: '900', lineHeight: 1, textShadow: '0 4px 20px rgba(239, 68, 68, 0.6)' }}>
            {stats.currentStreak}
          </span>
          <span style={{ color: '#fca5a5', fontSize: '1rem', fontWeight: 'bold' }}>Days</span>
        </div>
        
        {/* Mini Timeline */}
        <div style={{ display: 'flex', alignItems: 'center', gap: '8px', marginTop: '20px', background: 'rgba(0,0,0,0.3)', padding: '10px 14px', borderRadius: '14px', border: '1px solid rgba(255,255,255,0.05)', width: '100%', justifyContent: 'space-between', boxShadow: 'inset 0 2px 10px rgba(0,0,0,0.5)' }}>
          {['M','T','W','T','F','S','S'].map((d, i) => (
            <div key={i} style={{ display: 'flex', flexDirection: 'column', alignItems: 'center', gap: '6px' }}>
              <div style={{ width: '22px', height: '22px', borderRadius: '50%', background: i < stats.currentStreak ? 'linear-gradient(135deg, #ef4444, #b91c1c)' : 'rgba(255,255,255,0.05)', display: 'flex', alignItems: 'center', justifyContent: 'center', boxShadow: i < stats.currentStreak ? '0 0 10px rgba(239, 68, 68, 0.6)' : 'none', border: i < stats.currentStreak ? 'none' : '1px solid rgba(255,255,255,0.1)' }}>
                {i < stats.currentStreak && <Flame size={12} color="#fff" fill="#fff" />}
              </div>
              <span style={{ fontSize: '0.65rem', color: i < stats.currentStreak ? '#fca5a5' : '#64748b', fontWeight: 'bold' }}>{d}</span>
            </div>
          ))}
        </div>
      </div>

      <div style={{ width: '100%', height: '1px', background: 'rgba(255,255,255,0.1)', margin: '15px 0' }}></div>

      <div style={{ display: 'flex', justifyContent: 'space-between', alignItems: 'center', width: '100%', zIndex: 1 }}>
        <div style={{ display: 'flex', alignItems: 'center', gap: '8px' }}>
          <Trophy size={14} color="#FBBF24" />
          <span style={{ color: '#94a3b8', fontSize: '0.75rem', fontWeight: '600' }}>Longest Streak</span>
        </div>
        <span style={{ color: '#fff', fontSize: '0.85rem', fontWeight: '800' }}>{stats.longestStreak} Days</span>
      </div>

    </div>
  );
};
