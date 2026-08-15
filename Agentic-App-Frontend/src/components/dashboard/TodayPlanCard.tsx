import React from 'react';
import { useProgressStore } from '../../store/useProgressStore';
import { CheckCircle2, Circle, Lock, Clock, Code, Target, Bug, Mic2, Search } from 'lucide-react';

export const TodayPlanCard: React.FC = () => {
  const { currentDayId } = useProgressStore();
  const dayNumber = currentDayId.replace('day_', '');

  return (
    <div style={{ display: 'flex', flexDirection: 'column', gap: '16px' }}>
      
      {/* TODAY'S PLAN CARD */}
      <div style={{
        background: '#0B0D13',
        border: '1px solid rgba(255, 255, 255, 0.08)',
        borderRadius: '16px',
        padding: '24px',
        display: 'flex',
        flexDirection: 'column',
        boxShadow: '0 4px 20px rgba(0,0,0,0.2)'
      }}>
        <div style={{ display: 'flex', justifyContent: 'space-between', alignItems: 'center', marginBottom: '8px' }}>
          <h3 style={{ color: '#fff', fontSize: '1.1rem', fontWeight: 900, margin: 0, display: 'flex', alignItems: 'center', gap: '8px' }}>
            TODAY'S PLAN
          </h3>
          <span style={{ background: 'rgba(255,255,255,0.05)', color: '#94a3b8', padding: '2px 8px', borderRadius: '4px', fontSize: '0.65rem', fontWeight: 700 }}>
            Day {dayNumber}
          </span>
        </div>
        <div style={{ color: '#64748b', fontSize: '0.75rem', fontWeight: 600, marginBottom: '24px' }}>
          Engineering Foundation
        </div>

        <div style={{ position: 'relative', display: 'flex', flexDirection: 'column', gap: '16px' }}>
          {/* Vertical Timeline Line */}
          <div style={{ position: 'absolute', left: '11px', top: '10px', bottom: '20px', width: '2px', background: 'rgba(255,255,255,0.05)', zIndex: 0 }}></div>

          {/* Item 1: Completed */}
          <div style={{ display: 'flex', alignItems: 'flex-start', gap: '16px', position: 'relative', zIndex: 1 }}>
            <div style={{ background: '#0B0D13', padding: '2px 0' }}><CheckCircle2 size={24} color="#10b981" /></div>
            <div style={{ display: 'flex', flexDirection: 'column', marginTop: '2px' }}>
              <span style={{ color: '#cbd5e1', fontSize: '0.85rem', fontWeight: 600, textDecoration: 'line-through' }}>Morning Review</span>
              <span style={{ color: '#10b981', fontSize: '0.65rem', fontWeight: 800, marginTop: '2px' }}>COMPLETED</span>
            </div>
          </div>

          {/* Item 2: Current */}
          <div style={{ display: 'flex', alignItems: 'flex-start', gap: '16px', position: 'relative', zIndex: 1 }}>
            <div style={{ background: '#0B0D13', padding: '2px 0' }}>
              <div style={{ width: '24px', height: '24px', borderRadius: '50%', border: '2px solid #a855f7', display: 'flex', alignItems: 'center', justifyContent: 'center', background: 'rgba(168,85,247,0.1)' }}>
                <div style={{ width: '8px', height: '8px', borderRadius: '50%', background: '#a855f7', boxShadow: '0 0 8px #a855f7' }}></div>
              </div>
            </div>
            <div style={{ display: 'flex', flexDirection: 'column', width: '100%', marginTop: '2px' }}>
              <span style={{ color: '#a855f7', fontSize: '0.65rem', fontWeight: 800, marginBottom: '4px', textTransform: 'uppercase', letterSpacing: '1px' }}>Current Lesson</span>
              <div style={{ background: 'rgba(255,255,255,0.03)', border: '1px solid rgba(168,85,247,0.3)', borderRadius: '8px', padding: '12px', display: 'flex', justifyContent: 'space-between', alignItems: 'center' }}>
                <span style={{ color: '#fff', fontSize: '0.85rem', fontWeight: 700 }}>Values, Names & Types</span>
                <button style={{ background: 'rgba(168,85,247,0.2)', color: '#d8b4fe', border: '1px solid rgba(168,85,247,0.5)', borderRadius: '4px', padding: '4px 8px', fontSize: '0.65rem', fontWeight: 800, cursor: 'pointer' }}>Continue</button>
              </div>
            </div>
          </div>

          {/* Item 3: Next */}
          <div style={{ display: 'flex', alignItems: 'flex-start', gap: '16px', position: 'relative', zIndex: 1 }}>
            <div style={{ background: '#0B0D13', padding: '2px 0' }}><Circle size={24} color="#475569" /></div>
            <div style={{ display: 'flex', flexDirection: 'column', marginTop: '2px' }}>
              <span style={{ color: '#94a3b8', fontSize: '0.65rem', fontWeight: 800, marginBottom: '4px', textTransform: 'uppercase', letterSpacing: '1px' }}>Next</span>
              <span style={{ color: '#e2e8f0', fontSize: '0.85rem', fontWeight: 600 }}>Predict Before You Run</span>
            </div>
          </div>

          {/* Item 4: Locked */}
          <div style={{ display: 'flex', alignItems: 'flex-start', gap: '16px', position: 'relative', zIndex: 1, opacity: 0.5 }}>
            <div style={{ background: '#0B0D13', padding: '2px 0' }}><Lock size={20} color="#475569" style={{ margin: '2px' }} /></div>
            <div style={{ display: 'flex', flexDirection: 'column', marginTop: '2px' }}>
              <span style={{ color: '#e2e8f0', fontSize: '0.85rem', fontWeight: 600 }}>Evening Review</span>
              <span style={{ color: '#64748b', fontSize: '0.65rem', fontWeight: 600, marginTop: '2px' }}>Locked until previous tasks are completed</span>
            </div>
          </div>
        </div>
      </div>

      {/* TODAY'S ENGINEERING BLOCK */}
      <div style={{
        background: '#0B0D13',
        border: '1px solid rgba(255, 255, 255, 0.08)',
        borderRadius: '16px',
        padding: '24px',
        display: 'flex',
        flexDirection: 'column',
        boxShadow: '0 4px 20px rgba(0,0,0,0.2)'
      }}>
        <h3 style={{ color: '#fff', fontSize: '1rem', fontWeight: 800, margin: '0 0 20px 0', display: 'flex', alignItems: 'center', gap: '8px' }}>
          <Clock size={16} color="#3b82f6" /> TODAY'S ENGINEERING BLOCK
        </h3>

        <div style={{ display: 'flex', flexDirection: 'column', gap: '12px' }}>
          {[
            { name: 'Concept', time: '30–45 min', status: 'completed', icon: Search, color: '#10b981' },
            { name: 'Coding', time: '45–60 min', status: 'current', icon: Code, color: '#a855f7' },
            { name: 'Problem Solving', time: '30–45 min', status: 'pending', icon: Target, color: '#475569' },
            { name: 'Debugging', time: '20–30 min', status: 'pending', icon: Bug, color: '#475569' },
            { name: 'Interview', time: '15–20 min', status: 'pending', icon: Mic2, color: '#475569' },
          ].map((block, idx) => (
            <div key={idx} style={{ display: 'flex', alignItems: 'center', justifyContent: 'space-between', padding: '8px 12px', background: 'rgba(255,255,255,0.02)', borderRadius: '8px', border: block.status === 'current' ? '1px solid rgba(168,85,247,0.3)' : '1px solid transparent' }}>
              <div style={{ display: 'flex', alignItems: 'center', gap: '12px' }}>
                <block.icon size={14} color={block.color} />
                <span style={{ color: block.status === 'pending' ? '#94a3b8' : '#e2e8f0', fontSize: '0.85rem', fontWeight: 600 }}>{block.name}</span>
              </div>
              <div style={{ display: 'flex', alignItems: 'center', gap: '12px' }}>
                <span style={{ color: '#64748b', fontSize: '0.7rem', fontWeight: 600 }}>{block.time}</span>
                {block.status === 'completed' && <CheckCircle2 size={16} color="#10b981" />}
                {block.status === 'current' && <div style={{ width: '16px', height: '16px', borderRadius: '50%', border: '2px solid #a855f7', display: 'flex', alignItems: 'center', justifyContent: 'center' }}><div style={{ width: '6px', height: '6px', borderRadius: '50%', background: '#a855f7' }}></div></div>}
                {block.status === 'pending' && <Circle size={16} color="#475569" />}
              </div>
            </div>
          ))}
        </div>
      </div>

    </div>
  );
};
