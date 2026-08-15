import React from 'react';
import { Flag, ArrowRight } from 'lucide-react';

const stack = [
  'PYTHON', 'DSA', 'BACKEND', 'DATABASES', 'AI / ML', 'LLMs', 'RAG', 'TOOLS', 'MEMORY', 'AGENTS', 'SYSTEM DESIGN', 'PRODUCTION AI'
];

export const FinalDestination: React.FC = () => {
  return (
    <div style={{
      background: 'linear-gradient(to top, rgba(168, 85, 247, 0.15), rgba(15, 23, 42, 0))',
      borderRadius: '24px',
      border: '2px solid rgba(168, 85, 247, 0.4)',
      padding: '40px',
      marginTop: '40px',
      textAlign: 'center',
      boxShadow: '0 20px 50px rgba(168, 85, 247, 0.15)',
      position: 'relative',
      overflow: 'hidden'
    }}>
      <div style={{
        position: 'absolute',
        top: 0,
        left: '50%',
        transform: 'translateX(-50%)',
        width: '200px',
        height: '100px',
        background: 'radial-gradient(ellipse, rgba(168,85,247,0.3) 0%, transparent 70%)',
        pointerEvents: 'none'
      }}></div>

      <div style={{ color: '#d8b4fe', fontSize: '1rem', fontWeight: 800, letterSpacing: '2px', marginBottom: '8px' }}>
        180 DAYS • FINAL OUTCOME
      </div>
      
      <h2 style={{ fontSize: '3rem', color: '#fff', fontWeight: 900, margin: '0 0 30px 0', textShadow: '0 0 20px rgba(168,85,247,0.5)' }}>
        AGENTIC AI ENGINEER
      </h2>

      <div style={{ marginBottom: '40px' }}>
        <h4 style={{ color: '#94a3b8', fontSize: '0.9rem', fontWeight: 700, letterSpacing: '1px', marginBottom: '16px' }}>CAPABILITY STACK</h4>
        <div style={{ display: 'flex', flexWrap: 'wrap', justifyContent: 'center', gap: '10px', maxWidth: '800px', margin: '0 auto' }}>
          {stack.map((item, idx) => (
            <React.Fragment key={idx}>
              <div style={{ color: '#e2e8f0', fontWeight: 800, fontSize: '0.85rem', letterSpacing: '1px' }}>{item}</div>
              {idx < stack.length - 1 && <ArrowRight size={14} color="#64748b" style={{ margin: '0 4px' }} />}
            </React.Fragment>
          ))}
        </div>
      </div>

      <div style={{ 
        display: 'flex', 
        justifyContent: 'center', 
        gap: '24px', 
        flexWrap: 'wrap',
        borderTop: '1px solid rgba(255,255,255,0.1)',
        paddingTop: '30px'
      }}>
        {['BUILD', 'DEBUG', 'TEST', 'EXPLAIN', 'DEPLOY'].map(action => (
          <div key={action} style={{ color: '#a855f7', fontWeight: 900, fontSize: '1.2rem', letterSpacing: '2px' }}>
            {action}
          </div>
        ))}
      </div>
    </div>
  );
};
