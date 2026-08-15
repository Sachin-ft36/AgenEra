import React from 'react';
import { Compass, Plus, Equal } from 'lucide-react';

export const NorthStar: React.FC = () => {
  return (
    <div style={{
      background: '#0D0F16',
      borderRadius: '12px',
      border: '1px solid rgba(168, 85, 247, 0.3)',
      padding: '24px',
      display: 'flex',
      flexDirection: 'column',
      alignItems: 'center',
      textAlign: 'center',
      position: 'relative'
    }}>
      <div style={{ 
        position: 'absolute', 
        top: '-12px', 
        background: '#a855f7', 
        color: '#fff', 
        padding: '4px 12px', 
        borderRadius: '20px',
        fontSize: '0.7rem',
        fontWeight: 800,
        letterSpacing: '1px',
        display: 'flex',
        alignItems: 'center',
        gap: '6px'
      }}>
        <Compass size={14} /> NORTH STAR
      </div>
      
      <p style={{ color: '#e2e8f0', fontSize: '1.1rem', fontWeight: 500, margin: '16px 0 24px 0' }}>
        “Become capable of designing, building, debugging, and explaining AI-powered software systems.”
      </p>

      <div style={{ 
        display: 'flex', 
        alignItems: 'center', 
        gap: '16px', 
        flexWrap: 'wrap',
        justifyContent: 'center',
        background: 'rgba(0,0,0,0.4)',
        padding: '16px 24px',
        borderRadius: '8px',
        border: '1px solid rgba(255,255,255,0.05)'
      }}>
        <div style={{ color: '#38bdf8', fontWeight: 800, letterSpacing: '1px' }}>CODE</div>
        <Plus size={16} color="#64748b" />
        <div style={{ color: '#10b981', fontWeight: 800, letterSpacing: '1px' }}>SYSTEMS</div>
        <Plus size={16} color="#64748b" />
        <div style={{ color: '#f59e0b', fontWeight: 800, letterSpacing: '1px' }}>AI</div>
        <Plus size={16} color="#64748b" />
        <div style={{ color: '#ec4899', fontWeight: 800, letterSpacing: '1px' }}>ENGINEERING</div>
        <Equal size={16} color="#a855f7" />
        <div style={{ color: '#a855f7', fontWeight: 900, letterSpacing: '1px', fontSize: '1.1rem', textShadow: '0 0 10px rgba(168,85,247,0.5)' }}>
          AGENTIC AI ENGINEER
        </div>
      </div>
    </div>
  );
};
