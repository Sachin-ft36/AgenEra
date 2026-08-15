import React from 'react';
import { ChevronRight } from 'lucide-react';

interface UpcomingPhaseCardProps {
  phaseNum: number;
  title: string;
  subtitle: string;
  desc: string;
  icon: React.ReactNode;
  iconColor: string;
  startsIn: string;
  focusAreas: string;
}

export const UpcomingPhaseCard: React.FC<UpcomingPhaseCardProps> = ({ 
  title, subtitle, desc, icon, iconColor, startsIn, focusAreas 
}) => {
  return (
    <div style={{ position: 'relative' }}>
      <div style={{ position: 'absolute', left: '-28px', top: '25px', width: '16px', height: '16px', borderRadius: '50%', background: '#0f172a', border: `2px solid rgba(255,255,255,0.1)`, display: 'flex', alignItems: 'center', justifyContent: 'center', zIndex: 2 }}>
        <div style={{ width: '6px', height: '6px', borderRadius: '50%', background: iconColor, boxShadow: `0 0 8px ${iconColor}` }}></div>
      </div>
      <div style={{ position: 'absolute', left: '-12px', top: '33px', width: '12px', height: '2px', background: 'rgba(255,255,255,0.1)', borderTop: '2px dashed rgba(255,255,255,0.1)' }}></div>

      <div style={{ background: 'linear-gradient(145deg, rgba(30, 27, 75, 0.3) 0%, rgba(11, 15, 25, 0.5) 100%)', border: '1px solid rgba(255,255,255,0.05)', borderRadius: '16px', padding: '20px', display: 'flex', alignItems: 'center', gap: '20px', opacity: 0.9, transition: 'all 0.3s cubic-bezier(0.4, 0, 0.2, 1)', cursor: 'default' }} onMouseEnter={(e) => { e.currentTarget.style.transform = 'translateY(-2px)'; e.currentTarget.style.background = `linear-gradient(145deg, rgba(30, 27, 75, 0.5) 0%, ${iconColor}10 100%)`; e.currentTarget.style.border = `1px solid ${iconColor}30`; e.currentTarget.style.boxShadow = `0 10px 30px ${iconColor}15`; }} onMouseLeave={(e) => { e.currentTarget.style.transform = 'translateY(0)'; e.currentTarget.style.background = 'linear-gradient(145deg, rgba(30, 27, 75, 0.3) 0%, rgba(11, 15, 25, 0.5) 100%)'; e.currentTarget.style.border = '1px solid rgba(255,255,255,0.05)'; e.currentTarget.style.boxShadow = '0 2px 5px rgba(0,0,0,0.2)'; }}>
        <div style={{ width: '56px', height: '56px', borderRadius: '14px', background: `linear-gradient(135deg, ${iconColor}20, ${iconColor}05)`, border: `1px solid ${iconColor}40`, display: 'flex', alignItems: 'center', justifyContent: 'center', flexShrink: 0, boxShadow: `0 0 15px ${iconColor}15` }}>
          {icon}
        </div>
        
        <div style={{ flex: 1 }}>
          <h2 style={{ fontSize: '1.1rem', color: '#fff', margin: '0 0 6px 0', fontWeight: 700 }}>{title}</h2>
          <div style={{ color: '#e4e4e7', fontSize: '0.85rem', marginBottom: '6px', fontWeight: 500 }}>{subtitle}</div>
          <p style={{ color: '#a1a1aa', fontSize: '0.75rem', margin: 0 }}>{desc}</p>
        </div>

        <div style={{ width: '130px' }}>
          <div style={{ fontSize: '0.7rem', color: '#71717a', marginBottom: '4px', textTransform: 'uppercase', letterSpacing: '1px', fontWeight: 600 }}>Status</div>
          <div style={{ fontSize: '0.85rem', color: iconColor, fontWeight: 'bold', marginBottom: '4px', textShadow: `0 0 10px ${iconColor}40` }}>Upcoming</div>
          <div style={{ fontSize: '0.75rem', color: '#a1a1aa' }}>Starts in {startsIn}</div>
        </div>

        <div style={{ width: '200px', borderLeft: '1px solid rgba(255,255,255,0.1)', paddingLeft: '20px', display: 'flex', justifyContent: 'space-between', alignItems: 'center' }}>
          <div>
            <div style={{ fontSize: '0.7rem', color: '#71717a', marginBottom: '6px', textTransform: 'uppercase', letterSpacing: '1px', fontWeight: 600 }}>Focus Areas</div>
            <div style={{ fontSize: '0.8rem', color: '#e4e4e7', whiteSpace: 'pre-line', lineHeight: '1.5' }}>
              {focusAreas}
            </div>
          </div>
          <ChevronRight size={20} color="#71717a" style={{ opacity: 0.5 }} />
        </div>
      </div>
    </div>
  );
};
