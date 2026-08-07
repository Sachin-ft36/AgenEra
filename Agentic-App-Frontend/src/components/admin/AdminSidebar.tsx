import React from 'react';
import { Save } from 'lucide-react';
import { useAdminStore } from '../../store/useAdminStore';

export const AdminSidebar: React.FC = () => {
  const { curriculum, activeDayIdx, setActiveIndices, handleExportJSON } = useAdminStore();

  return (
    <div style={{ width: '300px', background: 'var(--bg-panel)', borderRight: '1px solid var(--border-color)', display: 'flex', flexDirection: 'column' }}>
      <div style={{ padding: '20px', borderBottom: '1px solid var(--border-color)' }}>
        <h2 style={{ fontSize: '1.2rem', fontWeight: 'bold' }}>Curriculum Admin</h2>
      </div>
      
      <div style={{ flex: 1, overflowY: 'auto', padding: '15px' }}>
        {curriculum.months.map((month, mIdx) => (
          <div key={month.id} style={{ marginBottom: '10px' }}>
            <div style={{ fontWeight: 'bold', color: 'var(--accent-color)' }}>{month.title}</div>
            {month.weeks.map((week, wIdx) => (
              <div key={week.id} style={{ marginLeft: '10px', marginTop: '5px' }}>
                <div style={{ color: 'var(--text-main)', fontSize: '0.9rem' }}>{week.title}</div>
                {week.days.map((day, dIdx) => (
                  <div 
                    key={day.id} 
                    onClick={() => setActiveIndices(mIdx, wIdx, dIdx)}
                    style={{ 
                      marginLeft: '10px', 
                      padding: '6px 10px', 
                      marginTop: '4px',
                      borderRadius: '4px',
                      cursor: 'pointer',
                      background: activeDayIdx === dIdx ? 'rgba(124, 58, 237, 0.2)' : 'transparent',
                      borderLeft: activeDayIdx === dIdx ? '2px solid var(--accent-color)' : '2px solid transparent',
                      fontSize: '0.85rem'
                    }}
                  >
                    Day {day.dayNumber}: {day.mission}
                  </div>
                ))}
              </div>
            ))}
          </div>
        ))}
      </div>
      <div style={{ padding: '15px', borderTop: '1px solid var(--border-color)' }}>
        <button onClick={handleExportJSON} style={{ width: '100%', background: 'var(--accent-color)', color: '#fff', border: 'none', padding: '10px', borderRadius: '4px', cursor: 'pointer', display: 'flex', justifyContent: 'center', alignItems: 'center', gap: '8px', fontWeight: 'bold' }}>
          <Save size={16} /> Export JSON
        </button>
      </div>
    </div>
  );
};
