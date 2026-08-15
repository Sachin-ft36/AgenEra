import React, { useEffect, useState } from 'react';
import { useProgressStore, selectCurrentPhaseProgress } from '../../store/useProgressStore';
import { HeaderPortal } from '../HeaderPortal';
import { Flame, PlayCircle } from 'lucide-react';
import { useNavigate } from 'react-router-dom';

export const DashboardHeader: React.FC = () => {
  const navigate = useNavigate();
  const progress = useProgressStore();
  const phaseProgress = selectCurrentPhaseProgress(progress);
  const [greeting, setGreeting] = useState('Good morning');

  useEffect(() => {
    const hour = new Date().getHours();
    if (hour < 12) setGreeting('Good morning');
    else if (hour < 17) setGreeting('Good afternoon');
    else setGreeting('Good evening');
  }, []);

  const dayNumber = progress.currentDayId.replace('day_', '');
  
  return (
    <HeaderPortal>
      <React.Fragment>
        <div style={{ display: 'flex', flexDirection: 'column', justifyContent: 'center' }}>
          <h1 style={{ fontSize: '1rem', margin: '0 0 2px 0', fontWeight: '900', letterSpacing: '0.3px' }}>
            <span style={{ color: '#fff' }}>{greeting}, Sachin.</span>
          </h1>
          <div style={{ display: 'flex', alignItems: 'center', gap: '6px' }}>
            <span style={{ color: '#a855f7', fontWeight: 800, fontSize: '0.75rem' }}>Day {dayNumber} of 180</span>
            <span style={{ color: '#475569', fontSize: '0.75rem' }}>|</span>
            <span style={{ color: '#e2e8f0', fontWeight: 700, fontSize: '0.75rem', textTransform: 'uppercase' }}>
              {phaseProgress.phase?.title || 'Loading...'}
            </span>
          </div>
        </div>

        <div style={{ display: 'flex', gap: '16px', alignItems: 'center' }}>
          <div style={{ display: 'flex', flexDirection: 'column', alignItems: 'flex-end', justifyContent: 'center' }}>
            <span style={{ color: '#94a3b8', fontSize: '0.6rem', fontWeight: 700, textTransform: 'uppercase', letterSpacing: '1px' }}>Current Streak</span>
            <div style={{ display: 'flex', alignItems: 'center', gap: '6px', color: '#fff', fontSize: '0.9rem', fontWeight: 900 }}>
              <Flame size={14} color="#f97316" fill="#f97316" /> {progress.streak} Days
            </div>
          </div>
        
        <button 
          onClick={() => navigate('/learning')}
          style={{
            background: 'linear-gradient(135deg, #a855f7 0%, #7e22ce 100%)',
            color: '#fff',
            border: 'none',
            borderRadius: '12px',
            padding: '10px 20px',
            fontWeight: 800,
            fontSize: '0.85rem',
            cursor: 'pointer',
            display: 'flex',
            alignItems: 'center',
            gap: '8px',
            boxShadow: '0 4px 15px rgba(168, 85, 247, 0.4)',
            transition: 'all 0.2s'
          }}
          onMouseEnter={(e) => { e.currentTarget.style.transform = 'translateY(-2px)'; }}
          onMouseLeave={(e) => { e.currentTarget.style.transform = 'translateY(0)'; }}
        >
          Continue Learning <PlayCircle size={16} />
        </button>
        </div>
      </React.Fragment>
    </HeaderPortal>
  );
};
