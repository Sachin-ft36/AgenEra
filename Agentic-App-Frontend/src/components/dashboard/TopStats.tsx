import React from 'react';
import { Target, Clock, CheckCircle2, Code2, Trophy } from 'lucide-react';
import { useDashboardStore } from '../../store/useDashboardStore';

export const TopStats: React.FC = () => {
  const { stats } = useDashboardStore();

  return (
    <div style={{ display: 'grid', gridTemplateColumns: 'repeat(5, 1fr)', gap: '12px' }}>
      
      {/* Card 1: Overall Progress */}
      <div style={{ background: 'linear-gradient(160deg, rgba(124, 58, 237, 0.15) 0%, var(--bg-panel) 100%)', border: '1px solid rgba(124, 58, 237, 0.3)', borderRadius: '16px', padding: '12px 10px', display: 'flex', flexDirection: 'column', transition: 'all 0.3s cubic-bezier(0.4, 0, 0.2, 1)', cursor: 'pointer', boxShadow: '0 4px 15px rgba(0,0,0,0.15)' }} onMouseEnter={(e) => { e.currentTarget.style.transform = 'translateY(-2px)'; e.currentTarget.style.boxShadow = '0 6px 20px rgba(124, 58, 237, 0.2)'; }} onMouseLeave={(e) => { e.currentTarget.style.transform = 'translateY(0)'; e.currentTarget.style.boxShadow = '0 4px 15px rgba(0,0,0,0.15)'; }}>
        <div style={{ display: 'flex', alignItems: 'center', gap: '8px' }}>
          <div style={{ background: 'rgba(124, 58, 237, 0.2)', width: '28px', height: '28px', borderRadius: '8px', display: 'flex', alignItems: 'center', justifyContent: 'center', color: '#c4b5fd' }}><Target size={14} /></div>
          <span style={{ color: '#e2e8f0', fontSize: '0.85rem', fontWeight: '700' }}>Overall Progress</span>
        </div>
        
        {/* SVG Arc Gauge */}
        <div style={{ flex: 1, display: 'flex', flexDirection: 'column', alignItems: 'center', justifyContent: 'center', marginTop: '12px' }}>
          <div style={{ position: 'relative', width: '80px', height: '40px' }}>
            <svg viewBox="0 0 100 50" style={{ overflow: 'visible', width: '100%', height: '100%' }}>
              <path d="M 4 50 A 46 46 0 0 1 96 50" fill="none" stroke="rgba(255,255,255,0.05)" strokeWidth="6" strokeLinecap="round" />
              <path d="M 4 50 A 46 46 0 0 1 96 50" fill="none" stroke="var(--accent-color)" strokeWidth="6" strokeLinecap="round" strokeDasharray={`${144.513 * (stats.completionRate / 100)} 144.513`} strokeDashoffset={0} style={{ filter: 'drop-shadow(0 0 4px var(--accent-color))', transition: 'stroke-dasharray 0.8s ease-in-out' }} />
            </svg>
            <div style={{ position: 'absolute', bottom: '0px', left: 0, right: 0, textAlign: 'center', color: '#fff', fontSize: '1.15rem', fontWeight: '900', lineHeight: 1, textShadow: '0 2px 10px rgba(124, 58, 237, 0.5)' }}>{stats.completionRate}%</div>
          </div>
          <div style={{ color: '#c4b5fd', fontSize: '0.65rem', marginTop: '10px', fontWeight: '600', letterSpacing: '0.3px' }}>{stats.daysActive} / 180 Days Active</div>
        </div>
      </div>

      {/* Card 2: Time Learned */}
      <div style={{ background: 'linear-gradient(160deg, rgba(59, 130, 246, 0.15) 0%, var(--bg-panel) 100%)', border: '1px solid rgba(59, 130, 246, 0.3)', borderRadius: '16px', padding: '12px 10px', display: 'flex', flexDirection: 'column', transition: 'all 0.3s cubic-bezier(0.4, 0, 0.2, 1)', cursor: 'pointer', boxShadow: '0 4px 15px rgba(0,0,0,0.15)' }} onMouseEnter={(e) => { e.currentTarget.style.transform = 'translateY(-2px)'; e.currentTarget.style.boxShadow = '0 6px 20px rgba(59, 130, 246, 0.2)'; }} onMouseLeave={(e) => { e.currentTarget.style.transform = 'translateY(0)'; e.currentTarget.style.boxShadow = '0 4px 15px rgba(0,0,0,0.15)'; }}>
        <div style={{ display: 'flex', alignItems: 'center', gap: '8px' }}>
          <div style={{ background: 'rgba(59, 130, 246, 0.2)', width: '28px', height: '28px', borderRadius: '8px', display: 'flex', alignItems: 'center', justifyContent: 'center', color: '#93c5fd' }}><Clock size={14} /></div>
          <span style={{ color: '#e2e8f0', fontSize: '0.85rem', fontWeight: '700' }}>Time Learned</span>
        </div>
        <div style={{ flex: 1, display: 'flex', flexDirection: 'column', alignItems: 'center', justifyContent: 'center', marginTop: '12px' }}>
          <div style={{ fontSize: '1.25rem', color: '#fff', fontWeight: '900', textShadow: '0 2px 10px rgba(59, 130, 246, 0.5)' }}>
            {Math.floor(stats.totalStudyMinutes / 60)}<span style={{ fontSize: '0.85rem', color: '#93c5fd' }}>h</span> {stats.totalStudyMinutes % 60}<span style={{ fontSize: '0.85rem', color: '#93c5fd' }}>m</span>
          </div>
          <div style={{ display: 'flex', alignItems: 'center', gap: '6px', marginTop: '8px' }}>
            <span style={{ color: '#94a3b8', fontSize: '0.65rem', fontWeight: '500' }}>This week</span>
            <span style={{ background: 'rgba(16, 185, 129, 0.2)', color: '#34d399', fontSize: '0.65rem', fontWeight: 'bold', padding: '2px 6px', borderRadius: '4px' }}>↑ 12%</span>
          </div>
        </div>
      </div>

      {/* Card 3: Topics Completed */}
      <div style={{ background: 'linear-gradient(160deg, rgba(16, 185, 129, 0.15) 0%, var(--bg-panel) 100%)', border: '1px solid rgba(16, 185, 129, 0.3)', borderRadius: '16px', padding: '12px 10px', display: 'flex', flexDirection: 'column', transition: 'all 0.3s cubic-bezier(0.4, 0, 0.2, 1)', cursor: 'pointer', boxShadow: '0 4px 15px rgba(0,0,0,0.15)' }} onMouseEnter={(e) => { e.currentTarget.style.transform = 'translateY(-2px)'; e.currentTarget.style.boxShadow = '0 6px 20px rgba(16, 185, 129, 0.2)'; }} onMouseLeave={(e) => { e.currentTarget.style.transform = 'translateY(0)'; e.currentTarget.style.boxShadow = '0 4px 15px rgba(0,0,0,0.15)'; }}>
        <div style={{ display: 'flex', alignItems: 'center', gap: '8px' }}>
          <div style={{ background: 'rgba(16, 185, 129, 0.2)', width: '28px', height: '28px', borderRadius: '8px', display: 'flex', alignItems: 'center', justifyContent: 'center', color: '#6ee7b7' }}><CheckCircle2 size={14} /></div>
          <span style={{ color: '#e2e8f0', fontSize: '0.85rem', fontWeight: '700' }}>Topics Completed</span>
        </div>
        <div style={{ flex: 1, display: 'flex', flexDirection: 'column', alignItems: 'center', justifyContent: 'center', marginTop: '12px' }}>
          <div style={{ fontSize: '1.4rem', color: '#fff', fontWeight: '900', lineHeight: 1, textShadow: '0 2px 10px rgba(16, 185, 129, 0.5)' }}>{stats.videosCompleted}</div>
          <div style={{ display: 'flex', alignItems: 'center', gap: '6px', marginTop: '8px' }}>
            <span style={{ color: '#94a3b8', fontSize: '0.65rem', fontWeight: '500' }}>This month</span>
            <span style={{ background: 'rgba(16, 185, 129, 0.2)', color: '#34d399', fontSize: '0.65rem', fontWeight: 'bold', padding: '2px 6px', borderRadius: '4px' }}>↑ 8%</span>
          </div>
        </div>
      </div>

      {/* Card 4: Problems Solved */}
      <div style={{ background: 'linear-gradient(160deg, rgba(245, 158, 11, 0.15) 0%, var(--bg-panel) 100%)', border: '1px solid rgba(245, 158, 11, 0.3)', borderRadius: '16px', padding: '12px 10px', display: 'flex', flexDirection: 'column', transition: 'all 0.3s cubic-bezier(0.4, 0, 0.2, 1)', cursor: 'pointer', boxShadow: '0 4px 15px rgba(0,0,0,0.15)' }} onMouseEnter={(e) => { e.currentTarget.style.transform = 'translateY(-2px)'; e.currentTarget.style.boxShadow = '0 6px 20px rgba(245, 158, 11, 0.2)'; }} onMouseLeave={(e) => { e.currentTarget.style.transform = 'translateY(0)'; e.currentTarget.style.boxShadow = '0 4px 15px rgba(0,0,0,0.15)'; }}>
        <div style={{ display: 'flex', alignItems: 'center', gap: '8px' }}>
          <div style={{ background: 'rgba(245, 158, 11, 0.2)', width: '28px', height: '28px', borderRadius: '8px', display: 'flex', alignItems: 'center', justifyContent: 'center', color: '#fcd34d' }}><Code2 size={14} /></div>
          <span style={{ color: '#e2e8f0', fontSize: '0.85rem', fontWeight: '700' }}>Problems Solved</span>
        </div>
        <div style={{ flex: 1, display: 'flex', flexDirection: 'column', alignItems: 'center', justifyContent: 'center', marginTop: '12px' }}>
          <div style={{ fontSize: '1.4rem', color: '#fff', fontWeight: '900', lineHeight: 1, textShadow: '0 2px 10px rgba(245, 158, 11, 0.5)' }}>{stats.problemsSolved}</div>
          <div style={{ display: 'flex', alignItems: 'center', gap: '6px', marginTop: '8px' }}>
            <span style={{ color: '#94a3b8', fontSize: '0.65rem', fontWeight: '500' }}>This month</span>
            <span style={{ background: 'rgba(16, 185, 129, 0.2)', color: '#34d399', fontSize: '0.65rem', fontWeight: 'bold', padding: '2px 6px', borderRadius: '4px' }}>↑ 15%</span>
          </div>
        </div>
      </div>

      {/* Card 5: Current Level */}
      <div style={{ background: 'linear-gradient(160deg, rgba(6, 182, 212, 0.2) 0%, rgba(30, 58, 138, 0.5) 100%)', border: '1px solid rgba(6, 182, 212, 0.4)', borderRadius: '16px', padding: '12px 10px', display: 'flex', flexDirection: 'column', position: 'relative', overflow: 'hidden', transition: 'all 0.3s cubic-bezier(0.4, 0, 0.2, 1)', cursor: 'pointer', boxShadow: '0 4px 15px rgba(0,0,0,0.2)' }} onMouseEnter={(e) => { e.currentTarget.style.transform = 'translateY(-2px)'; e.currentTarget.style.boxShadow = '0 6px 20px rgba(6, 182, 212, 0.25)'; }} onMouseLeave={(e) => { e.currentTarget.style.transform = 'translateY(0)'; e.currentTarget.style.boxShadow = '0 4px 15px rgba(0,0,0,0.2)'; }}>
        <div style={{ display: 'flex', alignItems: 'center', gap: '8px', zIndex: 2 }}>
          <div style={{ background: 'rgba(6, 182, 212, 0.3)', width: '28px', height: '28px', borderRadius: '8px', display: 'flex', alignItems: 'center', justifyContent: 'center', color: '#a5f3fc' }}><Trophy size={14} /></div>
          <span style={{ color: '#fff', fontSize: '0.85rem', fontWeight: '800', letterSpacing: '0.3px' }}>Current Level</span>
        </div>
        <div style={{ flex: 1, display: 'flex', flexDirection: 'column', alignItems: 'center', justifyContent: 'center', marginTop: '12px', zIndex: 2 }}>
          <div style={{ fontSize: '1.25rem', color: '#fff', fontWeight: '900', marginBottom: '2px', textShadow: '0 2px 10px rgba(6, 182, 212, 0.6)' }}>
            {stats.xpEarned >= 5000 ? 'Architect 💎' : stats.xpEarned >= 2500 ? 'Code Master 🟡' : stats.xpEarned >= 1000 ? 'Developer 🟣' : stats.xpEarned >= 300 ? 'Apprentice 🔵' : 'Novice 🟢'}
          </div>
          <div style={{ color: '#a5f3fc', fontSize: '0.65rem', textAlign: 'center', fontWeight: '600' }}>
            {stats.xpEarned >= 5000 ? 'Top rank achieved!' : `Next rank at ${stats.xpEarned >= 2500 ? 5000 : stats.xpEarned >= 1000 ? 2500 : stats.xpEarned >= 300 ? 1000 : 300} XP`}
          </div>
        </div>
        <div style={{ position: 'absolute', right: '-10px', bottom: '-10px', width: '80px', height: '80px', background: 'radial-gradient(circle, rgba(6,182,212,0.3) 0%, transparent 70%)', zIndex: 1, borderRadius: '50%' }}></div>
        <Trophy size={35} color="rgba(255, 255, 255, 0.15)" style={{ position: 'absolute', right: '-5px', bottom: '-5px', zIndex: 1, transform: 'rotate(-15deg)' }} />
      </div>

    </div>
  );
};
