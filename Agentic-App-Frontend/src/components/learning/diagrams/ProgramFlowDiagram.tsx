import React from 'react';
import { User, Settings, Monitor, ArrowRight, CornerDownLeft, CornerUpLeft } from 'lucide-react';

export const ProgramFlowDiagram: React.FC = () => {
  return (
    <div style={{
      background: '#090a0d',
      border: '1px solid var(--border-color)',
      borderRadius: '12px',
      padding: '32px 24px',
      margin: '24px 0',
      display: 'flex',
      flexDirection: 'column',
      alignItems: 'center',
      fontFamily: '"Inter", sans-serif'
    }}>
      <div style={{
        fontSize: '0.75rem',
        fontWeight: 700,
        color: '#c084fc',
        letterSpacing: '1px',
        textTransform: 'uppercase',
        marginBottom: '24px'
      }}>
        The Program Flow
      </div>

      <div style={{
        display: 'flex',
        alignItems: 'center',
        justifyContent: 'center',
        gap: '16px',
        width: '100%',
        maxWidth: '700px',
        position: 'relative'
      }}>
        {/* INPUT BOX */}
        <div style={{
          flex: 1,
          background: '#0a0d14',
          border: '1px solid rgba(59, 130, 246, 0.2)',
          borderRadius: '12px',
          padding: '20px',
          display: 'flex',
          gap: '16px',
          alignItems: 'center'
        }}>
          <div style={{
            width: '48px', height: '48px', borderRadius: '50%',
            background: 'rgba(59, 130, 246, 0.1)',
            border: '1px solid rgba(59, 130, 246, 0.4)',
            display: 'flex', alignItems: 'center', justifyContent: 'center',
            color: '#60a5fa', flexShrink: 0
          }}>
            <User size={24} />
          </div>
          <div style={{ display: 'flex', flexDirection: 'column', gap: '4px' }}>
            <div style={{ fontSize: '0.9rem', fontWeight: 700, color: '#60a5fa' }}>INPUT</div>
            <div style={{ fontSize: '0.75rem', color: '#94a3b8', lineHeight: 1.4 }}>User provides information</div>
            <div style={{ marginTop: '4px', fontSize: '0.65rem', background: 'rgba(59, 130, 246, 0.15)', color: '#93c5fd', padding: '2px 8px', borderRadius: '4px', alignSelf: 'flex-start' }}>e.g. name, number, text</div>
          </div>
        </div>

        {/* ARROW 1 */}
        <div style={{ display: 'flex', alignItems: 'center', gap: '4px', color: '#64748b' }}>
          <div style={{ width: '6px', height: '6px', borderRadius: '50%', background: '#60a5fa' }}></div>
          <div style={{ width: '20px', height: '1px', background: 'rgba(255,255,255,0.2)' }}></div>
          <ArrowRight size={14} />
        </div>

        {/* PROCESS BOX */}
        <div style={{
          flex: 1,
          background: '#0d0a14',
          border: '1px solid rgba(168, 85, 247, 0.2)',
          borderRadius: '12px',
          padding: '20px',
          display: 'flex',
          gap: '16px',
          alignItems: 'center'
        }}>
          <div style={{
            width: '48px', height: '48px', borderRadius: '50%',
            background: 'rgba(168, 85, 247, 0.1)',
            border: '1px solid rgba(168, 85, 247, 0.4)',
            display: 'flex', alignItems: 'center', justifyContent: 'center',
            color: '#c084fc', flexShrink: 0
          }}>
            <Settings size={24} />
          </div>
          <div style={{ display: 'flex', flexDirection: 'column', gap: '4px' }}>
            <div style={{ fontSize: '0.9rem', fontWeight: 700, color: '#c084fc' }}>PROCESS</div>
            <div style={{ fontSize: '0.75rem', color: '#94a3b8', lineHeight: 1.4 }}>Program processes the information</div>
            <div style={{ marginTop: '4px', fontSize: '0.65rem', background: 'rgba(168, 85, 247, 0.15)', color: '#d8b4fe', padding: '2px 8px', borderRadius: '4px', alignSelf: 'flex-start' }}>calculations, logic, rules</div>
          </div>
        </div>

        {/* ARROW 2 */}
        <div style={{ display: 'flex', alignItems: 'center', gap: '4px', color: '#64748b' }}>
          <div style={{ width: '6px', height: '6px', borderRadius: '50%', background: '#c084fc' }}></div>
          <div style={{ width: '20px', height: '1px', background: 'rgba(255,255,255,0.2)' }}></div>
          <ArrowRight size={14} />
        </div>

        {/* OUTPUT BOX */}
        <div style={{
          flex: 1,
          background: '#0a1410',
          border: '1px solid rgba(16, 185, 129, 0.2)',
          borderRadius: '12px',
          padding: '20px',
          display: 'flex',
          gap: '16px',
          alignItems: 'center'
        }}>
          <div style={{
            width: '48px', height: '48px', borderRadius: '50%',
            background: 'rgba(16, 185, 129, 0.1)',
            border: '1px solid rgba(16, 185, 129, 0.4)',
            display: 'flex', alignItems: 'center', justifyContent: 'center',
            color: '#34d399', flexShrink: 0
          }}>
            <Monitor size={24} />
          </div>
          <div style={{ display: 'flex', flexDirection: 'column', gap: '4px' }}>
            <div style={{ fontSize: '0.9rem', fontWeight: 700, color: '#34d399' }}>OUTPUT</div>
            <div style={{ fontSize: '0.75rem', color: '#94a3b8', lineHeight: 1.4 }}>Program shows the result</div>
            <div style={{ marginTop: '4px', fontSize: '0.65rem', background: 'rgba(16, 185, 129, 0.15)', color: '#6ee7b7', padding: '2px 8px', borderRadius: '4px', alignSelf: 'flex-start' }}>what the user sees</div>
          </div>
        </div>
      </div>

      {/* Return Loop */}
      <div style={{
        marginTop: '32px',
        width: '80%',
        maxWidth: '560px',
        borderTop: '1px dashed rgba(255,255,255,0.15)',
        borderLeft: '1px dashed rgba(255,255,255,0.15)',
        borderRight: '1px dashed rgba(255,255,255,0.15)',
        height: '16px',
        position: 'relative'
      }}>
        <div style={{ position: 'absolute', bottom: '-4px', left: '-4.5px', color: '#64748b' }}>
          <CornerUpLeft size={10} style={{ transform: 'rotate(-45deg)'}}/>
        </div>
        <div style={{ position: 'absolute', bottom: '-4px', right: '-4.5px', color: '#64748b' }}>
          <div style={{ width: '8px', height: '1px', background: 'rgba(255,255,255,0.15)' }}></div>
        </div>
        <div style={{ 
          position: 'absolute', 
          top: '20px', 
          width: '100%', 
          textAlign: 'center', 
          fontSize: '0.75rem', 
          color: '#64748b',
          fontWeight: 500
        }}>
          This cycle repeats every time you run your program.
        </div>
      </div>
    </div>
  );
};
