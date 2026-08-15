import React, { useState } from 'react';
import { 
  Keyboard, FileCode, Cpu, Monitor,
  User, ArrowRight, CheckCircle2, ChevronDown, ListOrdered, Terminal
} from 'lucide-react';

export const MentalModelComputerProgram: React.FC = () => {
  const [hoveredStage, setHoveredStage] = useState<number | null>(null);

  const stages = [
    {
      id: 1,
      title: 'INPUT',
      subtitle: 'Information given to the program',
      color: '#3b82f6', // Blue
      bg: 'rgba(59, 130, 246, 0.05)',
      Icon: Keyboard,
      content: (isHovered: boolean) => (
        <div style={{ display: 'flex', alignItems: 'center', gap: '20px', fontFamily: 'monospace' }}>
          <div style={{ display: 'flex', flexDirection: 'column', alignItems: 'center', gap: '8px' }}>
            <User size={24} color="#a1a1aa" />
            <span style={{ fontSize: '0.65rem', color: '#71717a', textTransform: 'uppercase' }}>User gives data</span>
          </div>
          <ArrowRight size={20} color={isHovered ? '#3b82f6' : '#52525b'} style={{ transition: 'color 0.3s' }} />
          <div style={{
            background: isHovered ? 'rgba(59, 130, 246, 0.15)' : '#18181b',
            border: `1px solid ${isHovered ? '#3b82f6' : '#27272a'}`,
            padding: '12px 16px',
            borderRadius: '8px',
            color: isHovered ? '#eff6ff' : '#d4d4d8',
            transition: 'all 0.3s',
            boxShadow: isHovered ? '0 0 15px rgba(59, 130, 246, 0.2)' : 'none'
          }}>
            <div style={{ fontSize: '0.85rem' }}><span style={{ color: '#93c5fd' }}>Name:</span> "Sachin"</div>
            <div style={{ fontSize: '0.85rem', marginTop: '4px' }}><span style={{ color: '#93c5fd' }}>Age:</span> 22</div>
          </div>
        </div>
      )
    },
    {
      id: 2,
      title: 'INSTRUCTIONS',
      subtitle: 'Rules written by the programmer',
      color: '#8b5cf6', // Purple
      bg: 'rgba(139, 92, 246, 0.05)',
      Icon: ListOrdered,
      content: (isHovered: boolean) => (
        <div style={{ display: 'flex', flexDirection: 'column', gap: '12px' }}>
          <span style={{ fontSize: '0.65rem', color: '#71717a', textTransform: 'uppercase', letterSpacing: '0.5px' }}>Program rules</span>
          <div style={{
            background: '#09090b',
            border: `1px solid ${isHovered ? '#8b5cf6' : '#27272a'}`,
            padding: '16px',
            borderRadius: '8px',
            fontFamily: 'monospace',
            fontSize: '0.9rem',
            lineHeight: 1.6,
            color: '#a1a1aa',
            transition: 'border-color 0.3s',
            boxShadow: isHovered ? '0 0 15px rgba(139, 92, 246, 0.15)' : 'none'
          }}>
            <div><span style={{ color: '#c084fc' }}>if</span> age &gt;= <span style={{ color: '#f472b6' }}>18</span>:</div>
            <div style={{ paddingLeft: '20px' }}>status = <span style={{ color: '#a7f3d0' }}>"Adult"</span></div>
          </div>
        </div>
      )
    },
    {
      id: 3,
      title: 'PROCESSING',
      subtitle: 'The computer follows the instructions',
      color: '#14b8a6', // Teal
      bg: 'rgba(20, 184, 166, 0.05)',
      Icon: Cpu,
      content: (isHovered: boolean) => (
        <div style={{ 
          display: 'flex', flexDirection: 'column', alignItems: 'center', gap: '8px',
          fontFamily: 'monospace', fontSize: '0.85rem', color: '#d4d4d8',
          background: isHovered ? 'rgba(20, 184, 166, 0.05)' : 'transparent',
          padding: '16px', borderRadius: '12px', transition: 'background 0.3s'
        }}>
          <div style={{ display: 'flex', alignItems: 'center', gap: '12px' }}>
            <span style={{ color: '#71717a', fontSize: '0.7rem' }}>READ INPUT:</span>
            <span style={{ background: '#18181b', padding: '4px 8px', borderRadius: '4px', border: '1px solid #27272a' }}>Age = 22</span>
          </div>
          <ChevronDown size={16} color={isHovered ? '#14b8a6' : '#52525b'} />
          <div style={{ display: 'flex', alignItems: 'center', gap: '12px' }}>
            <span style={{ color: '#71717a', fontSize: '0.7rem' }}>CHECK RULE:</span>
            <span style={{ background: '#18181b', padding: '4px 8px', borderRadius: '4px', border: `1px solid ${isHovered ? '#14b8a6' : '#27272a'}` }}>22 &gt;= 18</span>
          </div>
          <ChevronDown size={16} color={isHovered ? '#14b8a6' : '#52525b'} />
          <div style={{ display: 'flex', alignItems: 'center', gap: '12px' }}>
            <span style={{ color: '#71717a', fontSize: '0.7rem' }}>DECIDE:</span>
            <span style={{ background: isHovered ? 'rgba(20, 184, 166, 0.2)' : '#18181b', color: isHovered ? '#5eead4' : '#d4d4d8', padding: '4px 8px', borderRadius: '4px', border: `1px solid ${isHovered ? '#14b8a6' : '#27272a'}`, fontWeight: isHovered ? 700 : 400 }}>TRUE</span>
          </div>
        </div>
      )
    },
    {
      id: 4,
      title: 'OUTPUT',
      subtitle: 'Result produced by the program',
      color: '#f97316', // Orange
      bg: 'rgba(249, 115, 22, 0.05)',
      Icon: Monitor,
      content: (isHovered: boolean) => (
        <div style={{ display: 'flex', alignItems: 'center', gap: '20px' }}>
          <div style={{
            background: '#000',
            border: `1px solid ${isHovered ? '#f97316' : '#27272a'}`,
            padding: '16px 24px',
            borderRadius: '8px',
            fontFamily: 'monospace',
            color: '#a1a1aa',
            display: 'flex',
            flexDirection: 'column',
            gap: '8px',
            boxShadow: isHovered ? '0 0 20px rgba(249, 115, 22, 0.15)' : 'none',
            transition: 'border-color 0.3s'
          }}>
            <div style={{ fontSize: '0.7rem', color: '#52525b', display: 'flex', alignItems: 'center', gap: '6px' }}>
              <Terminal size={12} /> TERMINAL
            </div>
            <div style={{ fontSize: '1.1rem', color: isHovered ? '#fdba74' : '#e4e4e7', fontWeight: 600 }}>
              &gt; "Adult"
            </div>
          </div>
          <div style={{ display: 'flex', flexDirection: 'column', alignItems: 'center', gap: '8px' }}>
            <CheckCircle2 size={24} color={isHovered ? '#f97316' : '#a1a1aa'} />
            <span style={{ fontSize: '0.65rem', color: '#71717a', textTransform: 'uppercase' }}>User sees result</span>
          </div>
        </div>
      )
    }
  ];

  return (
    <div 
      onMouseLeave={() => setHoveredStage(null)}
      style={{
        background: '#09090b', // Extremely dark background
        border: '1px solid #27272a', // Subtle thin border
        borderRadius: '16px',
        padding: '60px 40px',
        margin: '40px 0',
        display: 'flex',
        flexDirection: 'column',
        alignItems: 'center',
        fontFamily: 'system-ui, -apple-system, sans-serif',
      }}
    >
      <div style={{ width: '100%', maxWidth: '800px', display: 'flex', flexDirection: 'column' }}>
        
        {stages.map((stage, idx) => {
          const isHovered = hoveredStage === idx;
          const isBeforeHovered = hoveredStage !== null && idx < hoveredStage;
          const isAfterHovered = hoveredStage !== null && idx > hoveredStage;
          const isLast = idx === stages.length - 1;

          // Focus Opacity Logic
          const opacity = isAfterHovered ? 0.3 : (hoveredStage !== null && !isHovered && !isBeforeHovered ? 0.5 : 1);
          
          return (
            <div 
              key={stage.id} 
              onMouseEnter={() => setHoveredStage(idx)}
              style={{ display: 'flex', alignItems: 'stretch', width: '100%', opacity: opacity, transition: 'opacity 0.3s ease' }}
            >
              
              {/* TIMELINE COLUMN */}
              <div style={{ display: 'flex', flexDirection: 'column', alignItems: 'center', width: '60px', flexShrink: 0, marginRight: '32px' }}>
                <div style={{
                  width: '44px', height: '44px', borderRadius: '50%',
                  background: isHovered ? stage.bg : '#18181b',
                  border: `1px solid ${isHovered ? stage.color : '#3f3f46'}`,
                  display: 'flex', alignItems: 'center', justifyContent: 'center',
                  color: isHovered ? stage.color : '#a1a1aa',
                  zIndex: 2,
                  boxShadow: isHovered ? `0 0 15px ${stage.color}33` : 'none',
                  transition: 'all 0.3s'
                }}>
                  <stage.Icon size={20} strokeWidth={isHovered ? 2.5 : 2} />
                </div>
                
                {!isLast && (
                  <div style={{
                    width: '2px', flex: 1,
                    background: (hoveredStage !== null && idx < hoveredStage) ? stage.color : '#27272a',
                    margin: '8px 0',
                    transition: 'background 0.3s'
                  }} />
                )}
              </div>

              {/* CARD COLUMN */}
              <div style={{ flex: 1, paddingBottom: isLast ? '0' : '40px', display: 'flex', flexDirection: 'column' }}>
                <div style={{
                  width: '100%',
                  background: 'rgba(255,255,255,0.015)',
                  border: `1px solid ${isHovered ? stage.color : '#27272a'}`,
                  borderRadius: '12px',
                  padding: '24px 32px',
                  display: 'flex',
                  alignItems: 'center',
                  gap: '40px',
                  boxShadow: isHovered ? '0 8px 30px rgba(0,0,0,0.4)' : 'none',
                  transition: 'all 0.3s',
                  position: 'relative'
                }}>
                  
                  {/* Step Number Badge */}
                  <div style={{
                    position: 'absolute', top: '-12px', left: '-12px',
                    width: '24px', height: '24px', borderRadius: '6px',
                    background: '#09090b', border: `1px solid ${isHovered ? stage.color : '#3f3f46'}`,
                    display: 'flex', alignItems: 'center', justifyContent: 'center',
                    color: isHovered ? stage.color : '#71717a', fontSize: '0.7rem', fontWeight: 700,
                    fontFamily: 'monospace',
                    transition: 'all 0.3s'
                  }}>
                    0{stage.id}
                  </div>

                  {/* Left Side: Title & Subtitle */}
                  <div style={{ flex: '0 0 200px', display: 'flex', flexDirection: 'column', gap: '6px' }}>
                    <div style={{ fontSize: '1.1rem', color: isHovered ? '#f4f4f5' : '#e4e4e7', fontWeight: 600, letterSpacing: '0.5px' }}>
                      {stage.title}
                    </div>
                    <div style={{ fontSize: '0.85rem', color: '#71717a', lineHeight: 1.4 }}>
                      {stage.subtitle}
                    </div>
                  </div>

                  {/* Right Side: The Visual Story */}
                  <div style={{ flex: 1, display: 'flex', justifyContent: 'flex-start' }}>
                    {stage.content(isHovered)}
                  </div>
                  
                </div>
              </div>

            </div>
          );
        })}
      </div>
    </div>
  );
};
