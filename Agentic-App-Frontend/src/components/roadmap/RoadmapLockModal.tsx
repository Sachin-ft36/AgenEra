import React from 'react';
import { Lock, X, Lightbulb, Sparkles, Star } from 'lucide-react';
import { useRoadmapStore } from '../../store/useRoadmapStore';

export const RoadmapLockModal: React.FC = () => {
  const { showLockModal, setShowLockModal } = useRoadmapStore();

  if (!showLockModal) return null;

  return (
    <div style={{ position: 'fixed', top: 0, left: 0, right: 0, bottom: 0, background: 'rgba(0,0,0,0.6)', backdropFilter: 'blur(8px)', display: 'flex', alignItems: 'center', justifyContent: 'center', zIndex: 1000 }}>
      <div style={{ background: '#0a0a0f', border: '1px solid rgba(168, 85, 247, 0.2)', borderRadius: '16px', padding: '0', width: '380px', maxWidth: '90%', textAlign: 'center', boxShadow: '0 20px 40px rgba(0,0,0,0.6), 0 0 40px rgba(168, 85, 247, 0.1) inset', position: 'relative', overflow: 'hidden' }}>
        
        {/* Close Button */}
        <div 
          onClick={() => setShowLockModal(false)}
          style={{ position: 'absolute', top: '15px', right: '15px', width: '28px', height: '28px', borderRadius: '50%', background: 'rgba(255,255,255,0.05)', display: 'flex', alignItems: 'center', justifyContent: 'center', cursor: 'pointer', zIndex: 10, transition: 'background 0.2s' }}
          onMouseOver={(e) => e.currentTarget.style.background = 'rgba(255,255,255,0.1)'}
          onMouseOut={(e) => e.currentTarget.style.background = 'rgba(255,255,255,0.05)'}
        >
          <X size={14} color="#a1a1aa" />
        </div>

        {/* Purple Glow Top */}
        <div style={{ position: 'absolute', top: 0, left: '50%', transform: 'translateX(-50%)', width: '200px', height: '100px', background: 'radial-gradient(ellipse at top, rgba(168,85,247,0.3) 0%, transparent 70%)', pointerEvents: 'none' }}></div>

        <div style={{ padding: '35px 25px 25px 25px', position: 'relative', zIndex: 1 }}>
          
          {/* Glowing Lock Icon */}
          <div style={{ position: 'relative', width: '90px', height: '90px', margin: '0 auto 20px auto', display: 'flex', alignItems: 'center', justifyContent: 'center' }}>
            {/* Outer Dashed Ring */}
            <div style={{ position: 'absolute', width: '100%', height: '100%', border: '1px dashed rgba(168,85,247,0.3)', borderRadius: '50%', animation: 'spin 10s linear infinite' }}></div>
            {/* Solid Purple Circle */}
            <div style={{ width: '70px', height: '70px', borderRadius: '50%', background: 'linear-gradient(135deg, #d8b4fe 0%, #a855f7 100%)', display: 'flex', alignItems: 'center', justifyContent: 'center', boxShadow: '0 0 20px rgba(168,85,247,0.4)' }}>
              <Lock size={32} color="#fff" strokeWidth={2.5} />
            </div>
            {/* Decorative Sparkles */}
            <div style={{ position: 'absolute', top: '10px', left: '0px' }}><Sparkles size={10} color="#d8b4fe" /></div>
            <div style={{ position: 'absolute', bottom: '15px', right: '-5px' }}><Sparkles size={14} color="#a855f7" /></div>
          </div>

          <h3 style={{ margin: '0 0 10px 0', color: '#fff', fontSize: '1.4rem', fontWeight: 700 }}>Week Locked</h3>
          
          {/* Diamond Separator */}
          <div style={{ display: 'flex', alignItems: 'center', justifyContent: 'center', gap: '15px', margin: '15px 0' }}>
            <div style={{ height: '1px', background: 'linear-gradient(90deg, transparent, rgba(168,85,247,0.3))', width: '40px' }}></div>
            <Star size={10} color="#a855f7" fill="#a855f7" style={{ transform: 'rotate(45deg)' }} />
            <div style={{ height: '1px', background: 'linear-gradient(90deg, rgba(168,85,247,0.3), transparent)', width: '40px' }}></div>
          </div>

          <p style={{ margin: '0 0 25px 0', color: '#a1a1aa', fontSize: '0.85rem', lineHeight: '1.5', padding: '0 10px' }}>
            Please complete all previous assessments and projects to unlock this week's content.
          </p>

          {/* Info Box */}
          <div style={{ background: 'rgba(168,85,247,0.05)', border: '1px solid rgba(168,85,247,0.15)', borderRadius: '12px', padding: '15px', display: 'flex', gap: '12px', textAlign: 'left', marginBottom: '25px' }}>
            <div style={{ width: '32px', height: '32px', borderRadius: '50%', background: 'rgba(168,85,247,0.15)', display: 'flex', alignItems: 'center', justifyContent: 'center', flexShrink: 0 }}>
              <Lightbulb size={16} color="#d8b4fe" />
            </div>
            <div>
              <div style={{ color: '#d8b4fe', fontSize: '0.8rem', fontWeight: 600, marginBottom: '4px' }}>Why is this important?</div>
              <div style={{ color: '#a1a1aa', fontSize: '0.75rem', lineHeight: '1.5' }}>
                Consistency is the key to mastering any skill. Complete previous weeks to build a strong foundation.
              </div>
            </div>
          </div>

          <button 
            onClick={() => setShowLockModal(false)}
            style={{ background: 'linear-gradient(90deg, #8b5cf6 0%, #d946ef 100%)', color: '#fff', border: 'none', padding: '12px 30px', borderRadius: '8px', cursor: 'pointer', fontSize: '0.9rem', fontWeight: 600, width: '100%', display: 'flex', alignItems: 'center', justifyContent: 'center', gap: '8px', transition: 'opacity 0.2s, transform 0.2s', boxShadow: '0 4px 15px rgba(217, 70, 239, 0.3)' }}
            onMouseOver={(e) => { e.currentTarget.style.opacity = '0.9'; e.currentTarget.style.transform = 'translateY(-1px)'; }}
            onMouseOut={(e) => { e.currentTarget.style.opacity = '1'; e.currentTarget.style.transform = 'none'; }}
          >
            <Lock size={16} color="#fff" /> Got it
          </button>
        </div>

        {/* Bottom wavy lines decoration */}
        <div style={{ height: '30px', background: 'url("data:image/svg+xml,%3Csvg xmlns=\'http://www.w3.org/2000/svg\' viewBox=\'0 0 1440 320\'%3E%3Cpath fill=\'none\' stroke=\'rgba(168,85,247,0.2)\' stroke-width=\'2\' d=\'M0,160L48,170.7C96,181,192,203,288,197.3C384,192,480,160,576,144C672,128,768,128,864,149.3C960,171,1056,213,1152,213.3C1248,213,1344,171,1392,149.3L1440,128\'/%3E%3Cpath fill=\'none\' stroke=\'rgba(217,70,239,0.15)\' stroke-width=\'2\' d=\'M0,224L48,202.7C96,181,192,139,288,138.7C384,139,480,181,576,197.3C672,213,768,203,864,181.3C960,160,1056,128,1152,128C1248,128,1344,160,1392,176L1440,192\'/%3E%3C/svg%3E") bottom/cover no-repeat', position: 'absolute', bottom: 0, left: 0, right: 0, opacity: 0.5, pointerEvents: 'none' }}></div>
      </div>
    </div>
  );
};
