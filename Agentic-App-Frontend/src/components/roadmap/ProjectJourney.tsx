import React from 'react';
import { Rocket, ArrowDown } from 'lucide-react';

const projects = [
  { id: 1, name: 'Mini Python Programs', status: 'in_progress' },
  { id: 2, name: 'Mini Checkout System', status: 'planned' },
  { id: 3, name: 'DSA Problem Set', status: 'planned' },
  { id: 4, name: 'Backend API', status: 'planned' },
  { id: 5, name: 'Database Application', status: 'planned' },
  { id: 6, name: 'ML Project', status: 'planned' },
  { id: 7, name: 'LLM Application', status: 'planned' },
  { id: 8, name: 'RAG Application', status: 'planned' },
  { id: 9, name: 'Tool-Using Agent', status: 'planned' },
  { id: 10, name: 'Multi-Step Agent', status: 'planned' },
  { id: 11, name: 'Production-Ready Agentic AI System', status: 'planned', isCapstone: true }
];

export const ProjectJourney: React.FC = () => {
  return (
    <div style={{
      background: 'linear-gradient(145deg, #0D0F16, #1e1b4b)',
      borderRadius: '16px',
      border: '1px solid rgba(168, 85, 247, 0.2)',
      padding: '32px',
      marginBottom: '40px',
      display: 'flex',
      flexDirection: 'column',
      alignItems: 'center'
    }}>
      <h3 style={{ color: '#fff', fontSize: '1.4rem', fontWeight: 800, marginBottom: '30px', display: 'flex', alignItems: 'center', gap: '8px' }}>
        <Rocket color="#a855f7" /> PROJECT JOURNEY
      </h3>
      
      <div style={{ display: 'flex', flexDirection: 'column', alignItems: 'center', width: '100%', maxWidth: '600px' }}>
        {projects.map((proj, idx) => (
          <React.Fragment key={proj.id}>
            <div style={{
              background: proj.isCapstone ? 'rgba(168,85,247,0.2)' : 'rgba(255,255,255,0.03)',
              padding: proj.isCapstone ? '20px 40px' : '12px 24px',
              borderRadius: proj.isCapstone ? '12px' : '30px',
              border: proj.isCapstone ? '2px solid #a855f7' : '1px solid rgba(255,255,255,0.1)',
              textAlign: 'center',
              width: '100%',
              boxShadow: proj.isCapstone ? '0 0 20px rgba(168,85,247,0.3)' : 'none'
            }}>
              {proj.isCapstone && <div style={{ color: '#d8b4fe', fontSize: '0.75rem', fontWeight: 800, letterSpacing: '2px', marginBottom: '8px' }}>FINAL CAPSTONE</div>}
              <div style={{
                color: proj.status === 'completed' ? '#10b981' : (proj.status === 'in_progress' ? '#a855f7' : '#e2e8f0'),
                fontWeight: proj.isCapstone ? 900 : 700,
                fontSize: proj.isCapstone ? '1.2rem' : '1rem'
              }}>
                {proj.isCapstone ? proj.name : `Project ${String(proj.id).padStart(2, '0')}: ${proj.name}`}
              </div>
              {proj.status === 'planned' && !proj.isCapstone && (
                <div style={{ color: '#64748b', fontSize: '0.65rem', fontWeight: 800, marginTop: '4px', letterSpacing: '1px' }}>PLANNED PROJECT</div>
              )}
            </div>
            
            {idx < projects.length - 1 && (
              <ArrowDown size={20} color="#475569" style={{ margin: '8px 0' }} />
            )}
          </React.Fragment>
        ))}
      </div>
    </div>
  );
};
