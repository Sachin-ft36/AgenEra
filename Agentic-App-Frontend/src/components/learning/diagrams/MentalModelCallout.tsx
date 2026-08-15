import React from 'react';
import { Star } from 'lucide-react';

export const MentalModelCallout: React.FC = () => {
  return (
    <div style={{
      background: '#0a0a0c',
      border: '1px solid rgba(168, 85, 247, 0.3)',
      borderRadius: '12px',
      padding: '24px',
      margin: '24px 0',
      display: 'flex',
      alignItems: 'center',
      gap: '24px',
      fontFamily: '"Inter", sans-serif'
    }}>
      {/* Icon Badge */}
      <div style={{
        width: '64px',
        height: '64px',
        borderRadius: '50%',
        border: '1px solid rgba(168, 85, 247, 0.4)',
        background: 'rgba(168, 85, 247, 0.1)',
        display: 'flex',
        alignItems: 'center',
        justifyContent: 'center',
        flexShrink: 0
      }}>
        <Star size={32} color="#c084fc" fill="rgba(168, 85, 247, 0.2)" />
      </div>

      {/* Vertical Divider */}
      <div style={{ width: '1px', height: '80px', background: 'rgba(255,255,255,0.1)' }}></div>

      {/* Content */}
      <div style={{ display: 'flex', flexDirection: 'column', gap: '12px' }}>
        <div style={{ fontSize: '1.05rem', fontWeight: 700, color: '#c084fc' }}>
          Keep This Mental Model in Mind
        </div>
        <div style={{ fontSize: '0.85rem', color: '#cbd5e1' }}>
          No matter how big or small your program is, it will always follow this pattern:
        </div>
        <div style={{ 
          fontSize: '0.9rem', 
          fontWeight: 700, 
          display: 'flex', 
          alignItems: 'center', 
          gap: '12px',
          fontFamily: '"Fira Code", monospace'
        }}>
          <span style={{ color: '#60a5fa' }}>INPUT</span>
          <span style={{ color: '#64748b' }}>⟶</span>
          <span style={{ color: '#c084fc' }}>PROCESS</span>
          <span style={{ color: '#64748b' }}>⟶</span>
          <span style={{ color: '#34d399' }}>OUTPUT</span>
        </div>
        <div style={{ fontSize: '0.85rem', color: '#cbd5e1', marginTop: '4px' }}>
          Everything you learn from today will build on top of this.
        </div>
      </div>
    </div>
  );
};
