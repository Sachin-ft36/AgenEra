import React from 'react';
import { ArrowRight } from 'lucide-react';

const steps = [
  'BEGINNER',
  'PROGRAMMER',
  'PROBLEM SOLVER',
  'BACKEND ENGINEER',
  'AI ENGINEER',
  'AGENTIC AI ENGINEER'
];

export const RoadmapHero: React.FC = () => {
  return (
    <div style={{
      background: 'linear-gradient(to right, #0F172A, #1E1B4B)',
      borderRadius: '16px',
      padding: '40px',
      border: '1px solid rgba(168, 85, 247, 0.2)',
      boxShadow: '0 10px 40px rgba(0, 0, 0, 0.5)',
      position: 'relative',
      overflow: 'hidden'
    }}>
      <div style={{
        position: 'absolute',
        top: '-50%',
        right: '-10%',
        width: '500px',
        height: '500px',
        background: 'radial-gradient(circle, rgba(168,85,247,0.15) 0%, transparent 70%)',
        borderRadius: '50%',
        pointerEvents: 'none'
      }}></div>

      <div style={{ display: 'flex', flexWrap: 'wrap', justifyContent: 'space-between', alignItems: 'center', gap: '40px' }}>
        
        {/* Left Side: Text Content */}
        <div style={{ flex: '1 1 500px' }}>
          <div style={{ color: '#d8b4fe', fontSize: '1rem', fontWeight: 800, letterSpacing: '1.5px', marginBottom: '16px' }}>
            YOUR 6-MONTH JOURNEY
          </div>
          
          <h1 style={{ 
            fontSize: '4.5rem', 
            color: '#fff', 
            margin: '0 0 24px 0', 
            fontWeight: 900,
            lineHeight: 1.1,
            letterSpacing: '-1.5px'
          }}>
            FROM PYTHON BASICS<br/>
            <span style={{ color: '#a855f7' }}>TO AGENTIC AI ENGINEER</span>
          </h1>
          
          <p style={{ color: '#e2e8f0', fontSize: '1.4rem', fontStyle: 'italic', marginBottom: '24px' }}>
            “180 days of deliberate engineering practice.”
          </p>
          
          <p style={{ color: '#94a3b8', fontSize: '1.2rem', maxWidth: '600px', lineHeight: 1.6, margin: 0 }}>
            “Learn the fundamentals.<br/>
            Build systems.<br/>
            Debug them.<br/>
            Understand why they work.<br/>
            Then use those foundations to build intelligent agents.”
          </p>
        </div>

        {/* Right Side: Progression Graphic */}
        <div style={{ 
          flex: '0 1 300px',
          display: 'flex',
          flexDirection: 'column',
          gap: '8px', 
          background: 'rgba(0,0,0,0.3)',
          padding: '24px',
          borderRadius: '16px',
          border: '1px solid rgba(255,255,255,0.05)',
          boxShadow: 'inset 0 0 20px rgba(0,0,0,0.5)'
        }}>
          {steps.map((step, idx) => (
            <React.Fragment key={step}>
              <div style={{
                background: idx === steps.length - 1 ? '#a855f7' : 'rgba(255,255,255,0.05)',
                color: idx === steps.length - 1 ? '#fff' : '#cbd5e1',
                padding: '10px 20px',
                borderRadius: '14px',
                fontSize: '1.25rem',
                fontWeight: 900,
                letterSpacing: '0.5px',
                textAlign: 'center',
                border: idx === steps.length - 1 ? 'none' : '1px solid rgba(255,255,255,0.1)',
                boxShadow: idx === steps.length - 1 ? '0 0 15px rgba(168,85,247,0.5)' : 'none'
              }}>
                {step}
              </div>
              {idx < steps.length - 1 && (
                <div style={{ display: 'flex', justifyContent: 'center' }}>
                  <ArrowRight size={24} color="#64748b" style={{ transform: 'rotate(90deg)' }} />
                </div>
              )}
            </React.Fragment>
          ))}
        </div>
        
      </div>
    </div>
  );
};
