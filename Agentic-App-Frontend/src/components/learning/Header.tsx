import React from 'react';
import { useNavigate, useSearchParams } from 'react-router-dom';
import { Menu, PanelLeftClose } from 'lucide-react';
import { useLearningStore } from '../../store/useLearningStore';

export const Header: React.FC = () => {
  const navigate = useNavigate();
  const [searchParams] = useSearchParams();
  const dayId = searchParams.get('day') || 'day001';
  const { isSidebarOpen, setIsSidebarOpen } = useLearningStore();

  // Format dayId "day001" to "Day 001"
  const formattedDayId = dayId.replace('day', 'Day ');

  return (
    <div style={{ height: '60px', borderBottom: '1px solid rgba(255,255,255,0.05)', display: 'flex', alignItems: 'center', padding: '0 20px', justifyContent: 'space-between', background: '#12121a' }}>
      <div style={{ display: 'flex', alignItems: 'center', gap: '15px' }}>
        <div onClick={() => navigate('/')} style={{ cursor: 'pointer', width: '32px', height: '32px', display: 'flex', alignItems: 'center', justifyContent: 'center', background: 'rgba(255,255,255,0.05)', borderRadius: '8px', transition: 'background 0.2s', border: '1px solid rgba(255,255,255,0.05)' }} title="Back to Dashboard">
          <span style={{ fontSize: '1.1rem', color: '#a1a1aa' }}>&larr;</span>
        </div>

        {/* Sidebar Toggle Button */}
        <div
          onClick={() => setIsSidebarOpen(!isSidebarOpen)}
          style={{
            cursor: 'pointer',
            width: '32px',
            height: '32px',
            display: 'flex',
            alignItems: 'center',
            justifyContent: 'center',
            background: isSidebarOpen ? 'rgba(168, 85, 247, 0.2)' : 'rgba(255,255,255,0.05)',
            borderRadius: '8px',
            transition: 'all 0.2s',
            border: isSidebarOpen ? '1px solid rgba(168, 85, 247, 0.4)' : '1px solid rgba(255,255,255,0.05)'
          }}
          title={isSidebarOpen ? "Hide Curriculum Sidebar" : "Show Curriculum Sidebar"}
        >
          {isSidebarOpen ? <PanelLeftClose size={17} color="#d8b4fe" /> : <Menu size={17} color="#a1a1aa" />}
        </div>

        <div style={{ display: 'flex', flexDirection: 'column', justifyContent: 'center' }}>
          <div style={{ display: 'flex', alignItems: 'center', gap: '10px' }}>
            <span style={{ fontWeight: 700, fontSize: '1rem', color: '#fff', lineHeight: 1.2 }}>{formattedDayId}</span>
            <div style={{ padding: '2px 8px', background: 'rgba(168, 85, 247, 0.15)', color: '#d8b4fe', borderRadius: '10px', fontSize: '0.65rem', fontWeight: 600 }}>In Progress</div>
          </div>
          <span style={{ fontSize: '0.75rem', color: '#a1a1aa', fontWeight: 500 }}>Programming Foundation</span>
        </div>
      </div>

      <div style={{ display: 'flex', alignItems: 'center', gap: '30px' }}>
        {[
          { num: 1, title: 'Learn', sub: '', active: true },
          { num: 2, title: 'Practice', sub: 'Code & Experiment', active: false },
          { num: 3, title: 'Apply', sub: 'Solve & Build', active: false },
          { num: 4, title: 'Finish', sub: 'Review & Complete', active: false }
        ].map((stage, idx, arr) => (
          <React.Fragment key={stage.title}>
            <div style={{ display: 'flex', alignItems: 'center', gap: '12px', opacity: stage.active ? 1 : 0.4 }}>
              <div style={{ width: '32px', height: '32px', borderRadius: '50%', background: stage.active ? '#a855f7' : 'rgba(255,255,255,0.05)', display: 'flex', alignItems: 'center', justifyContent: 'center', fontSize: '0.85rem', fontWeight: 700, color: stage.active ? '#fff' : '#a1a1aa' }}>
                {stage.num}
              </div>
              <div style={{ display: 'flex', flexDirection: 'column' }}>
                <span style={{ fontSize: '0.85rem', fontWeight: 600, color: stage.active ? '#fff' : '#a1a1aa' }}>{stage.title}</span>
                {stage.sub && <span style={{ fontSize: '0.65rem', color: '#71717a' }}>{stage.sub}</span>}
              </div>
            </div>
            {idx < arr.length - 1 && <div style={{ width: '40px', height: '2px', background: 'rgba(255,255,255,0.05)', borderRadius: '2px' }}></div>}
          </React.Fragment>
        ))}
      </div>
    </div>
  );
};
