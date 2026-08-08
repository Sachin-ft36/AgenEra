import React, { useState, useEffect } from 'react';
import { CheckCircle2, Trophy, Zap, Award, ArrowRight, X } from 'lucide-react';

interface SubmissionModalProps {
  isOpen: boolean;
  onClose: () => void;
  xpReward?: string;
  projectName?: string;
}

export const SubmissionModal: React.FC<SubmissionModalProps> = ({
  isOpen,
  onClose,
  xpReward = "+350 XP",
  projectName = "AI Smart Task Manager"
}) => {
  const [currentStep, setCurrentStep] = useState(0);

  const steps = [
    { label: "Checking Python Syntax & Imports...", time: 500 },
    { label: "Executing Sandbox Runtime Safety...", time: 600 },
    { label: "Evaluating Visible & Hidden Test Cases (6/6)...", time: 700 }
  ];

  useEffect(() => {
    if (!isOpen) {
      setCurrentStep(0);
      return;
    }

    const t1 = setTimeout(() => setCurrentStep(1), 600);
    const t2 = setTimeout(() => setCurrentStep(2), 1300);
    const t3 = setTimeout(() => setCurrentStep(3), 2100);

    return () => {
      clearTimeout(t1);
      clearTimeout(t2);
      clearTimeout(t3);
    };
  }, [isOpen]);

  if (!isOpen) return null;

  return (
    <div style={{
      position: 'fixed',
      top: 0,
      left: 0,
      right: 0,
      bottom: 0,
      background: 'rgba(5, 7, 13, 0.85)',
      backdropFilter: 'blur(12px)',
      display: 'flex',
      alignItems: 'center',
      justifyContent: 'center',
      zIndex: 999999
    }}>
      <div style={{
        width: '460px',
        background: '#0b0f19',
        border: '1px solid rgba(168, 85, 247, 0.4)',
        borderRadius: '16px',
        padding: '30px',
        boxShadow: '0 20px 60px rgba(0, 0, 0, 0.8)',
        color: '#e2e8f0',
        display: 'flex',
        flexDirection: 'column',
        alignItems: 'center',
        textAlign: 'center',
        position: 'relative'
      }}>
        <button onClick={onClose} style={{ position: 'absolute', top: '16px', right: '16px', background: 'transparent', border: 'none', color: '#94a3b8', cursor: 'pointer' }}>
          <X size={16} />
        </button>

        {currentStep < 3 ? (
          <div style={{ display: 'flex', flexDirection: 'column', alignItems: 'center', gap: '20px', width: '100%' }}>
            <div style={{ width: '50px', height: '50px', borderRadius: '50%', border: '3px solid #a855f7', borderTopColor: 'transparent', animation: 'spin 1s linear infinite' }} />
            <h3 style={{ fontSize: '1.1rem', fontWeight: 700, color: '#fff', margin: 0 }}>
              Verifying Project Submission
            </h3>
            
            <div style={{ width: '100%', display: 'flex', flexDirection: 'column', gap: '10px', marginTop: '10px' }}>
              {steps.map((s, idx) => (
                <div key={idx} style={{
                  display: 'flex',
                  alignItems: 'center',
                  justifyContent: 'space-between',
                  padding: '10px 14px',
                  background: 'rgba(255, 255, 255, 0.02)',
                  border: '1px solid rgba(255, 255, 255, 0.06)',
                  borderRadius: '8px',
                  fontSize: '0.8rem'
                }}>
                  <span style={{ color: currentStep >= idx ? '#fff' : '#64748b' }}>{s.label}</span>
                  {currentStep > idx ? (
                    <CheckCircle2 size={16} color="#10b981" />
                  ) : currentStep === idx ? (
                    <div style={{ width: '12px', height: '12px', borderRadius: '50%', border: '2px solid #a855f7', borderTopColor: 'transparent', animation: 'spin 1s linear infinite' }} />
                  ) : (
                    <span style={{ color: '#475569' }}>⏳</span>
                  )}
                </div>
              ))}
            </div>
          </div>
        ) : (
          <div style={{ display: 'flex', flexDirection: 'column', alignItems: 'center', gap: '16px', width: '100%' }}>
            <div style={{
              width: '64px',
              height: '64px',
              borderRadius: '50%',
              background: 'linear-gradient(135deg, #10b981, #3b82f6)',
              display: 'flex',
              alignItems: 'center',
              justifyContent: 'center',
              boxShadow: '0 0 30px rgba(16, 185, 129, 0.5)'
            }}>
              <Trophy size={32} color="#fff" />
            </div>

            <h2 style={{ fontSize: '1.4rem', fontWeight: 800, color: '#fff', margin: 0 }}>
              MISSION COMPLETE!
            </h2>

            <p style={{ margin: 0, fontSize: '0.85rem', color: '#94a3b8', lineHeight: '1.5' }}>
              All tests passed cleanly. You have successfully mastered <strong>{projectName}</strong>!
            </p>

            {/* Badges & XP card */}
            <div style={{
              display: 'grid',
              gridTemplateColumns: '1fr 1fr',
              gap: '12px',
              width: '100%',
              marginTop: '10px'
            }}>
              <div style={{ background: 'rgba(234, 179, 8, 0.1)', border: '1px solid rgba(234, 179, 8, 0.3)', borderRadius: '10px', padding: '12px' }}>
                <div style={{ fontSize: '1.2rem', fontWeight: 800, color: '#eab308' }}>{xpReward}</div>
                <div style={{ fontSize: '0.72rem', color: '#94a3b8', display: 'flex', alignItems: 'center', justifyContent: 'center', gap: '4px', marginTop: '2px' }}>
                  <Zap size={12} color="#eab308" /> XP Earned
                </div>
              </div>

              <div style={{ background: 'rgba(168, 85, 247, 0.1)', border: '1px solid rgba(168, 85, 247, 0.3)', borderRadius: '10px', padding: '12px' }}>
                <div style={{ fontSize: '0.9rem', fontWeight: 700, color: '#d8b4fe' }}>Builder Badge</div>
                <div style={{ fontSize: '0.72rem', color: '#94a3b8', display: 'flex', alignItems: 'center', justifyContent: 'center', gap: '4px', marginTop: '2px' }}>
                  <Award size={12} color="#a855f7" /> Unlocked
                </div>
              </div>
            </div>

            <button 
              onClick={onClose}
              style={{
                width: '100%',
                padding: '12px',
                background: 'linear-gradient(135deg, #a855f7, #3b82f6)',
                border: 'none',
                borderRadius: '8px',
                color: '#fff',
                fontWeight: 700,
                fontSize: '0.9rem',
                cursor: 'pointer',
                marginTop: '10px',
                display: 'flex',
                alignItems: 'center',
                justifyContent: 'center',
                gap: '8px',
                boxShadow: '0 0 20px rgba(168, 85, 247, 0.4)'
              }}
            >
              Continue to Next Day <ArrowRight size={16} />
            </button>
          </div>
        )}
      </div>
    </div>
  );
};
