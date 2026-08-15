import React from 'react';
import { Calendar } from 'lucide-react';

export const DashboardHeatmap: React.FC = () => {
  // Generate a mock heatmap for visual representation
  const weeks = 20;
  const days = 7;
  const grid = [];

  for (let w = 0; w < weeks; w++) {
    const week = [];
    for (let d = 0; d < days; d++) {
      // Create some random intensity for recent weeks, sparse for older
      let intensity = 0;
      if (w > 15) {
        intensity = Math.random() > 0.3 ? Math.floor(Math.random() * 4) : 0;
      } else if (w > 10) {
        intensity = Math.random() > 0.7 ? Math.floor(Math.random() * 3) : 0;
      }
      
      let color = 'rgba(255,255,255,0.03)';
      if (intensity === 1) color = 'rgba(168, 85, 247, 0.4)';
      if (intensity === 2) color = 'rgba(168, 85, 247, 0.7)';
      if (intensity === 3) color = '#a855f7';

      week.push(<div key={`${w}-${d}`} style={{ width: '12px', height: '12px', background: color, borderRadius: '3px' }}></div>);
    }
    grid.push(<div key={w} style={{ display: 'flex', flexDirection: 'column', gap: '4px' }}>{week}</div>);
  }

  return (
    <div style={{
      background: '#0B0D13',
      border: '1px solid rgba(255, 255, 255, 0.08)',
      borderRadius: '16px',
      padding: '24px',
      display: 'flex',
      flexDirection: 'column',
      boxShadow: '0 4px 20px rgba(0,0,0,0.2)'
    }}>
      <div style={{ display: 'flex', justifyContent: 'space-between', alignItems: 'center', marginBottom: '20px' }}>
        <h3 style={{ color: '#fff', fontSize: '1rem', fontWeight: 900, margin: 0, display: 'flex', alignItems: 'center', gap: '8px' }}>
          <Calendar size={16} color="#10b981" /> LEARNING ACTIVITY
        </h3>
        <span style={{ color: '#64748b', fontSize: '0.75rem', fontWeight: 600 }}>Last 140 days</span>
      </div>

      <div style={{ display: 'flex', gap: '4px', overflowX: 'auto', paddingBottom: '8px' }}>
        {grid}
      </div>

      <div style={{ display: 'flex', justifyContent: 'flex-end', alignItems: 'center', gap: '8px', marginTop: '12px', fontSize: '0.65rem', color: '#64748b', fontWeight: 600 }}>
        <span>Less</span>
        <div style={{ display: 'flex', gap: '4px' }}>
          <div style={{ width: '10px', height: '10px', background: 'rgba(255,255,255,0.03)', borderRadius: '2px' }}></div>
          <div style={{ width: '10px', height: '10px', background: 'rgba(168, 85, 247, 0.4)', borderRadius: '2px' }}></div>
          <div style={{ width: '10px', height: '10px', background: 'rgba(168, 85, 247, 0.7)', borderRadius: '2px' }}></div>
          <div style={{ width: '10px', height: '10px', background: '#a855f7', borderRadius: '2px' }}></div>
        </div>
        <span>More</span>
      </div>
    </div>
  );
};
