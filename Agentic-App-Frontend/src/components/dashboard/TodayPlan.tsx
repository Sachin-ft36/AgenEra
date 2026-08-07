import React from 'react';
import { useNavigate } from 'react-router-dom';
import { Edit3, CheckCircle2, Lock } from 'lucide-react';
import { useDashboardStore } from '../../store/useDashboardStore';

export const TodayPlan: React.FC = () => {
  const navigate = useNavigate();
  const { currentDay, isLoading } = useDashboardStore();

  const subject = currentDay?.subjects?.[0];
  const subjectTitle = subject?.name || "Python Variables and Data Types";
  const upNextVideos = subject?.videos?.slice(0, 3) || [];

  return (
    <div style={{ background: 'linear-gradient(180deg, var(--bg-panel) 0%, rgba(124, 58, 237, 0.05) 100%)', border: '1px solid rgba(124, 58, 237, 0.1)', borderRadius: '16px', padding: '12px', display: 'flex', flexDirection: 'column', boxShadow: '0 4px 20px rgba(0,0,0,0.1)' }}>
      <div style={{ display: 'flex', justifyContent: 'space-between', alignItems: 'center', marginBottom: '15px' }}>
        <div style={{ display: 'flex', alignItems: 'center', gap: '10px' }}>
          <div style={{ background: 'rgba(124, 58, 237, 0.2)', width: '28px', height: '28px', borderRadius: '8px', display: 'flex', alignItems: 'center', justifyContent: 'center', color: '#c4b5fd' }}><Edit3 size={14} /></div>
          <span style={{ color: '#e2e8f0', fontSize: '0.85rem', fontWeight: '700' }}>Today's Plan</span>
        </div>
        <span style={{ color: '#a1a1aa', fontSize: '0.75rem', fontWeight: '500' }}>{isLoading ? "..." : (upNextVideos.length + 1)} Tasks</span>
      </div>

      <div style={{ display: 'flex', flexDirection: 'column', gap: '0', flex: 1, paddingLeft: '4px' }}>
        
        {/* Task 1: Completed */}
        <div style={{ display: 'flex', gap: '10px' }}>
          <div style={{ display: 'flex', flexDirection: 'column', alignItems: 'center' }}>
            <div style={{ width: '16px', height: '16px', borderRadius: '50%', background: 'var(--success-color)', display: 'flex', alignItems: 'center', justifyContent: 'center', color: '#fff', boxShadow: '0 0 8px var(--success-color)' }}>
              <CheckCircle2 size={10} />
            </div>
            <div style={{ width: '2px', flex: 1, background: 'var(--success-color)', margin: '4px 0', opacity: 0.5 }}></div>
          </div>
          <div style={{ paddingBottom: '12px', flex: 1, display: 'flex', justifyContent: 'space-between' }}>
            <div>
              <div style={{ color: '#94a3b8', fontSize: '0.65rem', marginBottom: '2px', fontWeight: '500' }}>09:00 AM</div>
              <div style={{ color: '#fff', fontSize: '0.75rem', fontWeight: 'bold', marginBottom: '4px' }}>Morning Check-in</div>
              <span style={{ background: 'rgba(255,255,255,0.05)', color: '#94a3b8', fontSize: '0.6rem', padding: '3px 8px', borderRadius: '6px' }}>Routine</span>
            </div>
            <div style={{ color: 'var(--success-color)', fontSize: '0.65rem', display: 'flex', alignItems: 'flex-start', gap: '4px', fontWeight: '600' }}>
              Completed <CheckCircle2 size={10} />
            </div>
          </div>
        </div>

        {/* Task 2: Active (from curriculum) */}
        <div style={{ display: 'flex', gap: '10px' }}>
          <div style={{ display: 'flex', flexDirection: 'column', alignItems: 'center' }}>
            <div style={{ width: '16px', height: '16px', borderRadius: '50%', border: '2px solid var(--accent-color)', background: 'var(--bg-main)', boxShadow: '0 0 10px rgba(124, 58, 237, 0.5)' }}></div>
            <div style={{ width: '2px', flex: 1, background: 'rgba(255,255,255,0.1)', margin: '4px 0' }}></div>
          </div>
          <div style={{ paddingBottom: '12px', flex: 1, display: 'flex', justifyContent: 'space-between', alignItems: 'center' }}>
            <div>
              <div style={{ color: '#c4b5fd', fontSize: '0.65rem', marginBottom: '2px', fontWeight: '700' }}>Current Task</div>
              <div style={{ color: '#fff', fontSize: '0.75rem', fontWeight: 'bold', marginBottom: '6px', maxWidth: '140px', overflow: 'hidden', textOverflow: 'ellipsis', whiteSpace: 'nowrap' }}>
                {isLoading ? "Loading..." : (upNextVideos[0]?.video?.title || subjectTitle)}
              </div>
              <span style={{ background: 'rgba(124, 58, 237, 0.15)', color: '#c4b5fd', fontSize: '0.6rem', padding: '3px 8px', borderRadius: '6px', fontWeight: '600' }}>Video Lesson</span>
            </div>
            <button onClick={() => navigate('/learning')} style={{ background: 'var(--accent-color)', color: '#fff', border: 'none', padding: '6px 12px', borderRadius: '8px', fontSize: '0.7rem', cursor: 'pointer', fontWeight: 'bold', boxShadow: '0 4px 12px rgba(124, 58, 237, 0.3)', transition: 'transform 0.2s' }} onMouseEnter={(e) => e.currentTarget.style.transform='scale(1.05)'} onMouseLeave={(e) => e.currentTarget.style.transform='scale(1)'}>Start</button>
          </div>
        </div>

        {/* Task 3: Locked */}
        <div style={{ display: 'flex', gap: '10px' }}>
          <div style={{ display: 'flex', flexDirection: 'column', alignItems: 'center' }}>
            <div style={{ width: '16px', height: '16px', borderRadius: '50%', border: '2px solid rgba(255,255,255,0.1)', background: 'var(--bg-main)' }}></div>
            <div style={{ width: '2px', flex: 1, background: 'rgba(255,255,255,0.1)', margin: '4px 0' }}></div>
          </div>
          <div style={{ paddingBottom: '12px', flex: 1, display: 'flex', justifyContent: 'space-between', alignItems: 'center' }}>
            <div>
              <div style={{ color: '#64748b', fontSize: '0.65rem', marginBottom: '2px' }}>Next</div>
              <div style={{ color: '#94a3b8', fontSize: '0.75rem', marginBottom: '6px' }}>Solve 2 Problems</div>
              <span style={{ background: 'rgba(255,255,255,0.03)', color: '#64748b', fontSize: '0.6rem', padding: '3px 8px', borderRadius: '6px' }}>Practice</span>
            </div>
            <Lock size={14} color="#64748b" />
          </div>
        </div>

        {/* Task 4: Locked */}
        <div style={{ display: 'flex', gap: '10px' }}>
          <div style={{ display: 'flex', flexDirection: 'column', alignItems: 'center' }}>
            <div style={{ width: '16px', height: '16px', borderRadius: '50%', border: '2px solid rgba(255,255,255,0.1)', background: 'var(--bg-main)' }}></div>
          </div>
          <div style={{ flex: 1, display: 'flex', justifyContent: 'space-between', alignItems: 'center' }}>
            <div>
              <div style={{ color: '#64748b', fontSize: '0.65rem', marginBottom: '2px' }}>Evening</div>
              <div style={{ color: '#94a3b8', fontSize: '0.75rem', marginBottom: '6px' }}>Revision</div>
              <span style={{ background: 'rgba(255,255,255,0.03)', color: '#64748b', fontSize: '0.6rem', padding: '3px 8px', borderRadius: '6px' }}>Notes</span>
            </div>
            <Lock size={14} color="#64748b" />
          </div>
        </div>

      </div>
      
      <div style={{ textAlign: 'center', marginTop: '15px' }}>
        <span onClick={() => navigate('/roadmap')} style={{ color: '#c4b5fd', fontSize: '0.75rem', cursor: 'pointer', fontWeight: '700', padding: '6px 12px', background: 'rgba(124, 58, 237, 0.1)', borderRadius: '6px', transition: 'background 0.2s' }} onMouseEnter={(e) => e.currentTarget.style.background='rgba(124, 58, 237, 0.2)'} onMouseLeave={(e) => e.currentTarget.style.background='rgba(124, 58, 237, 0.1)'}>View Full Day Plan →</span>
      </div>
    </div>
  );
};
