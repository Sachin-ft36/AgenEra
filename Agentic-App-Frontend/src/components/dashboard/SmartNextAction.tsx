import React from 'react';
import { Play, ArrowRight } from 'lucide-react';
import { useNavigate } from 'react-router-dom';

export const SmartNextAction: React.FC = () => {
  const navigate = useNavigate();

  return (
    <div style={{ display: 'flex', flexDirection: 'column', gap: '16px' }}>
      
      {/* SMART NEXT ACTION */}
      <div style={{
        background: 'linear-gradient(145deg, #a855f7 0%, #7e22ce 100%)',
        borderRadius: '16px',
        padding: '24px',
        display: 'flex',
        flexDirection: 'column',
        boxShadow: '0 10px 30px rgba(168,85,247,0.2)',
        position: 'relative',
        overflow: 'hidden'
      }}>
        {/* Glow effect */}
        <div style={{ position: 'absolute', right: '-20px', top: '-20px', width: '100px', height: '100px', background: 'radial-gradient(circle, rgba(255,255,255,0.3) 0%, transparent 70%)', pointerEvents: 'none' }}></div>

        <h3 style={{ color: 'rgba(255,255,255,0.9)', fontSize: '0.75rem', fontWeight: 800, margin: '0 0 16px 0', textTransform: 'uppercase', letterSpacing: '1px' }}>
          YOUR NEXT BEST ACTION
        </h3>

        <div style={{ display: 'flex', flexDirection: 'column', gap: '8px', marginBottom: '20px' }}>
          <span style={{ color: '#fff', fontSize: '0.9rem', fontWeight: 700 }}>Complete:</span>
          <span style={{ color: '#fff', fontSize: '1.4rem', fontWeight: 900, lineHeight: 1.2 }}>Predict Before You Run</span>
        </div>

        <div style={{ background: 'rgba(0,0,0,0.2)', borderRadius: '8px', padding: '12px', marginBottom: '20px' }}>
          <span style={{ color: '#d8b4fe', fontSize: '0.75rem', fontWeight: 800, display: 'block', marginBottom: '4px' }}>Why:</span>
          <span style={{ color: '#f8fafc', fontSize: '0.8rem', fontWeight: 500 }}>It's the next incomplete lesson in your current day.</span>
        </div>

        <button 
          onClick={() => navigate('/learning')}
          style={{
            background: '#fff',
            color: '#7e22ce',
            border: 'none',
            borderRadius: '8px',
            padding: '12px',
            fontWeight: 900,
            fontSize: '0.9rem',
            cursor: 'pointer',
            display: 'flex',
            alignItems: 'center',
            justifyContent: 'center',
            gap: '8px',
            transition: 'all 0.2s',
            boxShadow: '0 4px 10px rgba(0,0,0,0.2)'
          }}
          onMouseEnter={(e) => { e.currentTarget.style.transform = 'translateY(-2px)'; }}
          onMouseLeave={(e) => { e.currentTarget.style.transform = 'translateY(0)'; }}
        >
          CONTINUE <Play size={16} fill="#7e22ce" />
        </button>
      </div>

      {/* UP NEXT */}
      <div style={{
        background: '#0B0D13',
        border: '1px solid rgba(255, 255, 255, 0.08)',
        borderRadius: '16px',
        padding: '24px',
        display: 'flex',
        flexDirection: 'column',
        boxShadow: '0 4px 20px rgba(0,0,0,0.2)'
      }}>
        <h3 style={{ color: '#94a3b8', fontSize: '0.75rem', fontWeight: 800, margin: '0 0 16px 0', textTransform: 'uppercase', letterSpacing: '1px' }}>
          UP NEXT
        </h3>

        <div style={{ display: 'flex', flexDirection: 'column', gap: '4px', marginBottom: '16px' }}>
          <span style={{ color: '#a855f7', fontSize: '0.7rem', fontWeight: 800 }}>Day 02</span>
          <span style={{ color: '#fff', fontSize: '1rem', fontWeight: 800 }}>Engineering Thinking</span>
        </div>

        <div style={{ display: 'flex', flexDirection: 'column', gap: '4px', marginBottom: '20px' }}>
          <span style={{ color: '#64748b', fontSize: '0.7rem', fontWeight: 700 }}>Why it matters:</span>
          <span style={{ color: '#cbd5e1', fontSize: '0.8rem', fontWeight: 500, fontStyle: 'italic' }}>
            "Build the habit of predicting program behavior before executing code."
          </span>
        </div>

        <button 
          style={{
            background: 'transparent',
            color: '#a855f7',
            border: '1px solid rgba(168,85,247,0.5)',
            borderRadius: '8px',
            padding: '10px',
            fontWeight: 800,
            fontSize: '0.8rem',
            cursor: 'pointer',
            display: 'flex',
            alignItems: 'center',
            justifyContent: 'center',
            gap: '8px',
            transition: 'all 0.2s'
          }}
          onMouseEnter={(e) => { e.currentTarget.style.background = 'rgba(168,85,247,0.1)'; }}
          onMouseLeave={(e) => { e.currentTarget.style.background = 'transparent'; }}
        >
          START <ArrowRight size={14} />
        </button>
      </div>

    </div>
  );
};
