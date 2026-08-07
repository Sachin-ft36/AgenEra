import { useEffect } from 'react';
import { HeaderPortal } from '../components/HeaderPortal';
import { Search, Flame, Trophy } from 'lucide-react';
import { useDashboardStore } from '../store/useDashboardStore';
import { EventBus, AppEvents } from '../lib/EventBus';

// Components
import { TopStats } from '../components/dashboard/TopStats';
import { TodayPlan } from '../components/dashboard/TodayPlan';
import { ContinueLearning } from '../components/dashboard/ContinueLearning';
import { RecentActivity } from '../components/dashboard/RecentActivity';
import { LearningCalendar } from '../components/dashboard/LearningCalendar';
import { StreakWidget } from '../components/dashboard/StreakWidget';
import { Achievements } from '../components/dashboard/Achievements';

const DashboardPage = () => {
  const { loadDashboardData, stats } = useDashboardStore();

  useEffect(() => {
    loadDashboardData();

    // Listen for events to reload data reactively (EventBus Pub/Sub)
    const unsubProgress = EventBus.on(AppEvents.PROGRESS_UPDATED, loadDashboardData);
    const unsubTask = EventBus.on(AppEvents.TASK_COMPLETED, loadDashboardData);

    return () => {
      unsubProgress();
      unsubTask();
    };
  }, []);

  const getGreeting = () => {
    const hour = new Date().getHours();
    if (hour < 12) return 'Good morning';
    if (hour < 17) return 'Good afternoon';
    return 'Good evening';
  };

  return (
    <div style={{ display: 'flex', flexDirection: 'column', gap: '12px', padding: '0 20px 15px 20px' }}>
      
      <HeaderPortal>
        <div>
          <h1 style={{ fontSize: '1.15rem', margin: '0 0 4px 0', fontWeight: '800', letterSpacing: '0.5px', textShadow: '0 2px 10px rgba(0,0,0,0.3)' }}>
            <span style={{ background: 'linear-gradient(90deg, #c4b5fd 0%, #fff 100%)', WebkitBackgroundClip: 'text', WebkitTextFillColor: 'transparent' }}>{getGreeting()}, Sachin!</span> 👋
          </h1>
          <p style={{ color: 'var(--text-muted)', fontSize: '0.7rem', margin: 0, fontWeight: '500', letterSpacing: '0.3px' }}>Every day you code, you're one step closer to your dream.</p>
        </div>
        
        <div style={{ display: 'flex', gap: '12px', alignItems: 'center' }}>
          <div style={{ background: 'rgba(0,0,0,0.2)', border: '1px solid rgba(255,255,255,0.05)', borderRadius: '12px', padding: '6px 14px', display: 'flex', alignItems: 'center', gap: '8px', transition: 'all 0.3s' }} onFocusCapture={(e) => { e.currentTarget.style.border = '1px solid rgba(124, 58, 237, 0.5)'; e.currentTarget.style.boxShadow = '0 0 15px rgba(124, 58, 237, 0.2)'; }} onBlurCapture={(e) => { e.currentTarget.style.border = '1px solid rgba(255,255,255,0.05)'; e.currentTarget.style.boxShadow = 'none'; }}>
            <Search size={14} color="var(--text-muted)" />
            <input type="text" placeholder="Search anything..." style={{ background: 'transparent', border: 'none', color: '#fff', fontSize: '0.75rem', outline: 'none', width: '140px' }} />
            <div style={{ background: 'rgba(255,255,255,0.1)', color: 'var(--text-muted)', fontSize: '0.6rem', padding: '3px 6px', borderRadius: '4px', fontWeight: 'bold' }}>Ctrl K</div>
          </div>
          
          <div style={{ display: 'flex', alignItems: 'center', gap: '14px', background: 'rgba(0,0,0,0.2)', padding: '6px 14px', borderRadius: '12px', border: '1px solid rgba(255,255,255,0.05)', boxShadow: '0 4px 12px rgba(0,0,0,0.1)' }}>
            <div style={{ display: 'flex', alignItems: 'center', gap: '6px', color: '#fff', fontSize: '0.75rem', fontWeight: '700' }}>
              <Flame size={14} color="#f97316" fill="#f97316" style={{ filter: 'drop-shadow(0 0 5px rgba(249, 115, 22, 0.4))' }} /> Streak: <span style={{ color: '#cbd5e1', fontWeight: '600' }}>{stats.currentStreak} days</span>
            </div>
            <div style={{ width: '1px', height: '14px', background: 'rgba(255,255,255,0.1)' }}></div>
            <div style={{ display: 'flex', alignItems: 'center', gap: '6px', color: '#fff', fontSize: '0.75rem', fontWeight: '700' }}>
              <Trophy size={14} color="#FBBF24" fill="#FBBF24" style={{ filter: 'drop-shadow(0 0 5px rgba(251, 191, 36, 0.4))' }} /> XP: <span style={{ color: '#cbd5e1', fontWeight: '600' }}>{stats.xpEarned}</span>
            </div>
          </div>
          
          <div style={{ width: '34px', height: '34px', borderRadius: '10px', background: 'linear-gradient(135deg, #7c3aed 0%, #3b82f6 100%)', display: 'flex', alignItems: 'center', justifyContent: 'center', color: '#fff', fontWeight: '900', fontSize: '0.95rem', cursor: 'pointer', boxShadow: '0 4px 12px rgba(124, 58, 237, 0.3)', border: '1px solid rgba(255,255,255,0.1)', transition: 'transform 0.2s' }} onMouseEnter={(e) => e.currentTarget.style.transform = 'scale(1.05)'} onMouseLeave={(e) => e.currentTarget.style.transform = 'scale(1)'}>
            S
          </div>
        </div>
      </HeaderPortal>

      {/* Dashboard Content */}
      <div style={{ display: 'flex', flexDirection: 'column', gap: '12px' }}>

        <TopStats />

        {/* Middle Row */}
        <div style={{ display: 'grid', gridTemplateColumns: '1.2fr 2fr 1fr', gap: '12px', marginBottom: '12px' }}>
          <TodayPlan />
          <ContinueLearning />
          <RecentActivity />
        </div>

        {/* Calendar Row */}
        <div style={{ display: 'grid', gridTemplateColumns: '3fr 1.2fr', gap: '12px', marginBottom: '12px' }}>
          <div style={{ display: 'flex', flexDirection: 'column', gap: '12px' }}>
            <LearningCalendar />
          </div>
          <div style={{ display: 'flex', flexDirection: 'column', gap: '12px' }}>
            <StreakWidget />
          </div>
        </div>

        {/* Bottom Row */}
        <div style={{ display: 'grid', gridTemplateColumns: '1fr', gap: '12px' }}>
          <Achievements />
        </div>

      </div>
    </div>
  );
};

export default DashboardPage;
