import React from 'react';
import { Activity, CheckCircle2, Code2, Edit3, Trophy } from 'lucide-react';

export const RecentActivity: React.FC = () => {
  return (
    <div style={{ background: 'linear-gradient(180deg, var(--bg-panel) 0%, rgba(30, 27, 75, 0.3) 100%)', border: '1px solid rgba(255,255,255,0.05)', borderRadius: '16px', padding: '12px', display: 'flex', flexDirection: 'column', boxShadow: '0 4px 20px rgba(0,0,0,0.1)' }}>
      <div style={{ display: 'flex', justifyContent: 'space-between', alignItems: 'center', marginBottom: '15px' }}>
        <div style={{ display: 'flex', alignItems: 'center', gap: '8px' }}>
          <div style={{ background: 'rgba(124, 58, 237, 0.2)', width: '28px', height: '28px', borderRadius: '8px', display: 'flex', alignItems: 'center', justifyContent: 'center', color: '#c4b5fd' }}><Activity size={14} /></div>
          <span style={{ color: '#e2e8f0', fontSize: '0.85rem', fontWeight: '700' }}>Recent Activity</span>
        </div>
        <span style={{ color: '#c4b5fd', fontSize: '0.75rem', cursor: 'pointer', fontWeight: '600' }}>View all</span>
      </div>

      <div style={{ display: 'flex', flexDirection: 'column', gap: '10px', flex: 1, marginTop: '0px' }}>
        
        <div style={{ display: 'flex', alignItems: 'center', gap: '10px' }}>
          <div style={{ width: '28px', height: '28px', borderRadius: '8px', background: 'rgba(16, 185, 129, 0.15)', display: 'flex', alignItems: 'center', justifyContent: 'center', color: '#34d399', border: '1px solid rgba(16, 185, 129, 0.2)' }}>
            <CheckCircle2 size={14} />
          </div>
          <div style={{ flex: 1 }}>
            <div style={{ color: '#94a3b8', fontSize: '0.65rem', fontWeight: '500' }}>Completed lesson</div>
            <div style={{ color: '#f8fafc', fontSize: '0.75rem', fontWeight: '700', marginTop: '1px' }}>Install and Setup</div>
          </div>
          <div style={{ color: '#64748b', fontSize: '0.65rem', fontWeight: '500' }}>2h ago</div>
        </div>
        
        <div style={{ display: 'flex', alignItems: 'center', gap: '10px' }}>
          <div style={{ width: '28px', height: '28px', borderRadius: '8px', background: 'rgba(245, 158, 11, 0.15)', display: 'flex', alignItems: 'center', justifyContent: 'center', color: '#fcd34d', border: '1px solid rgba(245, 158, 11, 0.2)' }}>
            <Code2 size={14} />
          </div>
          <div style={{ flex: 1 }}>
            <div style={{ color: '#94a3b8', fontSize: '0.65rem', fontWeight: '500' }}>Solved problem</div>
            <div style={{ color: '#f8fafc', fontSize: '0.75rem', fontWeight: '700', marginTop: '1px' }}>Two Sum (Easy)</div>
          </div>
          <div style={{ color: '#64748b', fontSize: '0.65rem', fontWeight: '500' }}>Yesterday</div>
        </div>

        <div style={{ display: 'flex', alignItems: 'center', gap: '10px' }}>
          <div style={{ width: '28px', height: '28px', borderRadius: '8px', background: 'rgba(124, 58, 237, 0.15)', display: 'flex', alignItems: 'center', justifyContent: 'center', color: '#c4b5fd', border: '1px solid rgba(124, 58, 237, 0.2)' }}>
            <Edit3 size={14} />
          </div>
          <div style={{ flex: 1 }}>
            <div style={{ color: '#94a3b8', fontSize: '0.65rem', fontWeight: '500' }}>Added note</div>
            <div style={{ color: '#f8fafc', fontSize: '0.75rem', fontWeight: '700', marginTop: '1px' }}>Python Basics Notes</div>
          </div>
          <div style={{ color: '#64748b', fontSize: '0.65rem', fontWeight: '500' }}>Yesterday</div>
        </div>
        
        <div style={{ display: 'flex', alignItems: 'center', gap: '10px' }}>
          <div style={{ width: '28px', height: '28px', borderRadius: '8px', background: 'rgba(6, 182, 212, 0.15)', display: 'flex', alignItems: 'center', justifyContent: 'center', color: '#67e8f9', border: '1px solid rgba(6, 182, 212, 0.2)' }}>
            <Trophy size={14} />
          </div>
          <div style={{ flex: 1 }}>
            <div style={{ color: '#94a3b8', fontSize: '0.65rem', fontWeight: '500' }}>Earned achievement</div>
            <div style={{ color: '#f8fafc', fontSize: '0.85rem', fontWeight: '700', marginTop: '2px' }}>Consistent Learner</div>
          </div>
          <div style={{ color: '#64748b', fontSize: '0.7rem', fontWeight: '500' }}>2 days ago</div>
        </div>

      </div>
    </div>
  );
};
