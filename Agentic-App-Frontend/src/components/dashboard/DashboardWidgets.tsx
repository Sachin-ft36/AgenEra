import React from 'react';
import { useProgressStore, selectCurrentPhaseProgress } from '../../store/useProgressStore';
import { Terminal, BrainCircuit, Mic2, Compass, CheckCircle2, Circle } from 'lucide-react';
import { useNavigate } from 'react-router-dom';
import { roadmapData } from '../../data/roadmapData';

export const DashboardProjectProgress: React.FC = () => {
  const navigate = useNavigate();
  const phaseInfo = selectCurrentPhaseProgress(useProgressStore());
  const project = phaseInfo.phase?.projects[0] || 'Mini Checkout System';

  return (
    <div style={{ background: '#0B0D13', border: '1px solid rgba(255, 255, 255, 0.08)', borderRadius: '16px', padding: '24px', display: 'flex', flexDirection: 'column', boxShadow: '0 4px 20px rgba(0,0,0,0.2)' }}>
      <h3 style={{ color: '#fff', fontSize: '1rem', fontWeight: 900, margin: '0 0 16px 0', display: 'flex', alignItems: 'center', gap: '8px' }}>
        <Terminal size={16} color="#3b82f6" /> PROJECTS
      </h3>
      <span style={{ color: '#94a3b8', fontSize: '0.65rem', fontWeight: 700, textTransform: 'uppercase', letterSpacing: '1px' }}>Current Project</span>
      <span style={{ color: '#fff', fontSize: '1.1rem', fontWeight: 800, margin: '4px 0 16px 0' }}>{project}</span>

      <div style={{ display: 'flex', flexDirection: 'column', gap: '8px', marginBottom: '20px' }}>
        {['Build', 'Run', 'Test', 'Debug', 'Explain'].map((step, idx) => {
          let status = idx < 2 ? 'completed' : idx === 2 ? 'current' : 'pending';
          return (
            <div key={idx} style={{ display: 'flex', justifyContent: 'space-between', alignItems: 'center', background: 'rgba(255,255,255,0.02)', padding: '6px 12px', borderRadius: '6px' }}>
              <span style={{ color: status === 'pending' ? '#64748b' : '#cbd5e1', fontSize: '0.8rem', fontWeight: 600 }}>{step}</span>
              {status === 'completed' && <CheckCircle2 size={14} color="#10b981" />}
              {status === 'current' && <div style={{ width: '14px', height: '14px', borderRadius: '50%', border: '2px solid #3b82f6', display: 'flex', alignItems: 'center', justifyContent: 'center' }}><div style={{ width: '4px', height: '4px', borderRadius: '50%', background: '#3b82f6' }}></div></div>}
              {status === 'pending' && <Circle size={14} color="#334155" />}
            </div>
          );
        })}
      </div>

      <button onClick={() => navigate('/learning')} style={{ background: 'transparent', color: '#3b82f6', border: '1px solid rgba(59, 130, 246, 0.5)', borderRadius: '8px', padding: '10px', fontWeight: 800, fontSize: '0.8rem', cursor: 'pointer', display: 'flex', alignItems: 'center', justifyContent: 'center', transition: 'all 0.2s' }} onMouseEnter={(e) => { e.currentTarget.style.background = 'rgba(59, 130, 246, 0.1)'; }} onMouseLeave={(e) => { e.currentTarget.style.background = 'transparent'; }}>
        CONTINUE PROJECT
      </button>
    </div>
  );
};

export const DashboardEngineeringHabits: React.FC = () => {
  return (
    <div style={{ background: '#0B0D13', border: '1px solid rgba(255, 255, 255, 0.08)', borderRadius: '16px', padding: '24px', display: 'flex', flexDirection: 'column', boxShadow: '0 4px 20px rgba(0,0,0,0.2)' }}>
      <h3 style={{ color: '#fff', fontSize: '1rem', fontWeight: 900, margin: '0 0 16px 0', display: 'flex', alignItems: 'center', gap: '8px' }}>
        <BrainCircuit size={16} color="#a855f7" /> ENGINEERING HABITS
      </h3>
      <span style={{ color: '#94a3b8', fontSize: '0.65rem', fontWeight: 700, textTransform: 'uppercase', letterSpacing: '1px' }}>Today's Habit</span>
      <span style={{ color: '#d8b4fe', fontSize: '1.1rem', fontWeight: 800, margin: '4px 0 16px 0' }}>Predict Before Running</span>

      <div style={{ display: 'flex', flexDirection: 'column', gap: '8px' }}>
        <div style={{ display: 'flex', justifyContent: 'space-between', fontSize: '0.75rem', fontWeight: 700, color: '#94a3b8' }}>
          <span>Progress</span>
          <span style={{ color: '#a855f7' }}>5 / 7 days practiced</span>
        </div>
        <div style={{ width: '100%', height: '6px', background: 'rgba(255,255,255,0.1)', borderRadius: '3px', overflow: 'hidden' }}>
          <div style={{ width: `71%`, height: '100%', background: '#a855f7', borderRadius: '3px' }}></div>
        </div>
      </div>

      <div style={{ marginTop: '20px', display: 'flex', flexDirection: 'column', gap: '8px' }}>
        <span style={{ color: '#64748b', fontSize: '0.7rem', fontWeight: 700 }}>Other Habits (Locked)</span>
        {['Read evidence', 'Inspect values', 'Change one thing', 'Retest'].map((habit, idx) => (
          <div key={idx} style={{ color: '#475569', fontSize: '0.75rem', fontWeight: 600, display: 'flex', alignItems: 'center', gap: '8px' }}>
            <Circle size={10} color="#334155" /> {habit}
          </div>
        ))}
      </div>
    </div>
  );
};

export const DashboardInterviewTrack: React.FC = () => {
  const navigate = useNavigate();
  return (
    <div style={{ background: '#0B0D13', border: '1px solid rgba(255, 255, 255, 0.08)', borderRadius: '16px', padding: '24px', display: 'flex', flexDirection: 'column', boxShadow: '0 4px 20px rgba(0,0,0,0.2)' }}>
      <h3 style={{ color: '#fff', fontSize: '1rem', fontWeight: 900, margin: '0 0 16px 0', display: 'flex', alignItems: 'center', gap: '8px' }}>
        <Mic2 size={16} color="#f59e0b" /> INTERVIEW READINESS
      </h3>
      <div style={{ display: 'flex', justifyContent: 'space-between', alignItems: 'center' }}>
        <div style={{ display: 'flex', flexDirection: 'column' }}>
          <span style={{ color: '#94a3b8', fontSize: '0.65rem', fontWeight: 700, textTransform: 'uppercase', letterSpacing: '1px' }}>Current Track</span>
          <span style={{ color: '#fff', fontSize: '1.1rem', fontWeight: 800, margin: '4px 0 16px 0' }}>Foundation</span>
        </div>
        <div style={{ background: 'rgba(245, 158, 11, 0.1)', color: '#fcd34d', padding: '4px 10px', borderRadius: '6px', fontSize: '0.8rem', fontWeight: 800 }}>
          3 / 10
        </div>
      </div>

      <div style={{ background: 'rgba(255,255,255,0.03)', padding: '16px', borderRadius: '8px', marginBottom: '20px', borderLeft: '2px solid #f59e0b' }}>
        <span style={{ color: '#94a3b8', fontSize: '0.7rem', fontWeight: 700, display: 'block', marginBottom: '4px' }}>Next Question:</span>
        <span style={{ color: '#e2e8f0', fontSize: '0.9rem', fontWeight: 600, fontStyle: 'italic' }}>"What does input() return?"</span>
      </div>

      <button onClick={() => navigate('/learning')} style={{ background: '#f59e0b', color: '#78350f', border: 'none', borderRadius: '8px', padding: '10px', fontWeight: 900, fontSize: '0.8rem', cursor: 'pointer', display: 'flex', alignItems: 'center', justifyContent: 'center', transition: 'all 0.2s', marginTop: 'auto' }} onMouseEnter={(e) => { e.currentTarget.style.transform = 'translateY(-2px)'; }} onMouseLeave={(e) => { e.currentTarget.style.transform = 'translateY(0)'; }}>
        PRACTICE
      </button>
    </div>
  );
};

export const DashboardDestination: React.FC = () => {
  return (
    <div style={{
      background: 'linear-gradient(145deg, #0B0D13 0%, #1a0b2e 100%)',
      border: '1px solid rgba(168, 85, 247, 0.3)',
      borderRadius: '16px',
      padding: '30px',
      display: 'flex',
      flexDirection: 'column',
      alignItems: 'center',
      justifyContent: 'center',
      textAlign: 'center',
      boxShadow: '0 4px 30px rgba(168, 85, 247, 0.15)',
      marginTop: '16px'
    }}>
      <Compass size={32} color="#d8b4fe" style={{ marginBottom: '16px' }} />
      <h3 style={{ color: '#94a3b8', fontSize: '0.8rem', fontWeight: 800, margin: '0 0 8px 0', textTransform: 'uppercase', letterSpacing: '2px' }}>
        YOUR DESTINATION
      </h3>
      <h2 style={{ color: '#fff', fontSize: '2rem', fontWeight: 900, margin: '0 0 24px 0', textShadow: '0 2px 10px rgba(0,0,0,0.5)' }}>
        AGENTIC AI ENGINEER
      </h2>

      <div style={{ display: 'flex', alignItems: 'center', flexWrap: 'wrap', justifyContent: 'center', gap: '8px', color: '#cbd5e1', fontSize: '0.8rem', fontWeight: 600 }}>
        {['Python', 'Problem Solving', 'Backend', 'AI/ML', 'LLMs', 'RAG', 'Tools', 'Memory', 'Agents', 'Production AI'].map((step, idx, arr) => (
          <React.Fragment key={idx}>
            <span style={{ background: 'rgba(255,255,255,0.05)', padding: '6px 12px', borderRadius: '16px', border: '1px solid rgba(255,255,255,0.1)' }}>{step}</span>
            {idx < arr.length - 1 && <span style={{ color: '#475569' }}>→</span>}
          </React.Fragment>
        ))}
      </div>

      <div style={{ marginTop: '24px', color: '#94a3b8', fontSize: '0.9rem', fontStyle: 'italic', maxWidth: '600px', lineHeight: 1.5 }}>
        "You are not learning random technologies. Each phase meticulously prepares you for the next, culminating in the ability to build production-grade AI agents."
      </div>
    </div>
  );
};
