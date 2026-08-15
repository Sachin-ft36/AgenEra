import React, { useEffect, useState } from 'react';
import { Target, Lightbulb, Play, Search, MessageSquareText, RefreshCcw } from 'lucide-react';

interface PredictionLoopProps {
  title?: string;
  nodes: string[];
}

export const PredictionLoopBlock: React.FC<PredictionLoopProps> = ({ title, nodes }) => {
  const [activeNode, setActiveNode] = useState(0);

  useEffect(() => {
    const interval = setInterval(() => {
      setActiveNode((prev) => (prev + 1) % nodes.length);
    }, 2000);
    return () => clearInterval(interval);
  }, [nodes.length]);

  const defaultIcons = [
    <Target size={24} color="#f43f5e" />,        // Value
    <Lightbulb size={24} color="#facc15" />,     // Predict
    <Play size={24} color="#10b981" />,          // Run
    <Search size={24} color="#3b82f6" />,        // Inspect
    <MessageSquareText size={24} color="#a855f7" /> // Explain
  ];
  
  const defaultColors = ['#f43f5e', '#facc15', '#10b981', '#3b82f6', '#a855f7'];

  return (
    <div style={{
      background: 'linear-gradient(180deg, #18181b 0%, #0f0f11 100%)',
      borderRadius: '20px',
      border: '1px solid #27272a',
      padding: '32px',
      margin: '40px 0',
      boxShadow: '0 20px 40px rgba(0,0,0,0.6), inset 0 1px 0 rgba(255,255,255,0.05)',
      position: 'relative',
      overflow: 'hidden'
    }}>
      {/* Background Grid */}
      <div style={{
        position: 'absolute', top: 0, left: 0, right: 0, bottom: 0,
        backgroundImage: 'radial-gradient(circle at center, rgba(255,255,255,0.03) 1px, transparent 1px)',
        backgroundSize: '24px 24px',
        opacity: 0.5,
        pointerEvents: 'none'
      }}></div>

      <div style={{ position: 'relative', zIndex: 1 }}>
        <div style={{ display: 'flex', alignItems: 'center', gap: '12px', marginBottom: '32px' }}>
          <div style={{ background: 'rgba(192, 132, 252, 0.1)', padding: '8px', borderRadius: '10px' }}>
            <RefreshCcw size={20} color="#c084fc" />
          </div>
          <h3 style={{ fontSize: '1.1rem', fontWeight: 700, color: '#f8fafc', margin: 0, letterSpacing: '0.5px' }}>
            {title || 'PREDICTION LOOP'}
          </h3>
        </div>

        <div style={{ display: 'flex', justifyContent: 'space-between', alignItems: 'center', position: 'relative', padding: '0 20px' }}>
          
          {/* Connection Line */}
          <div style={{ 
            position: 'absolute', top: '50%', left: '60px', right: '60px', 
            height: '2px', background: 'rgba(255,255,255,0.1)', transform: 'translateY(-50%)',
            zIndex: 0
          }}>
            {/* Animated Progress Bar */}
            <div style={{
               position: 'absolute', top: 0, left: 0, bottom: 0,
               width: `${(activeNode / (nodes.length - 1)) * 100}%`,
               background: 'linear-gradient(90deg, transparent, rgba(192, 132, 252, 0.8), #c084fc)',
               boxShadow: '0 0 10px #c084fc, 0 0 20px #c084fc',
               transition: 'width 0.5s cubic-bezier(0.4, 0, 0.2, 1)',
               borderRadius: '2px'
            }}></div>
          </div>

          {nodes.map((node, index) => {
            const isActive = index === activeNode;
            const isPassed = index < activeNode;
            const color = defaultColors[index % defaultColors.length];
            const Icon = defaultIcons[index % defaultIcons.length];

            return (
              <div key={index} style={{ 
                display: 'flex', flexDirection: 'column', alignItems: 'center', gap: '16px',
                position: 'relative', zIndex: 1,
                width: '100px'
              }}>
                <div style={{
                  width: '64px', height: '64px',
                  borderRadius: '16px',
                  background: isActive || isPassed ? `${color}15` : '#18181b',
                  border: `2px solid ${isActive || isPassed ? color : '#333'}`,
                  display: 'flex', alignItems: 'center', justifyContent: 'center',
                  boxShadow: isActive ? `0 0 30px ${color}40, inset 0 0 20px ${color}20` : '0 10px 20px rgba(0,0,0,0.5)',
                  transition: 'all 0.4s cubic-bezier(0.4, 0, 0.2, 1)',
                  transform: isActive ? 'scale(1.15) translateY(-5px)' : 'scale(1) translateY(0)'
                }}>
                  <div style={{ 
                    transform: isActive ? 'scale(1.1)' : 'scale(1)', 
                    transition: 'transform 0.4s ease',
                    opacity: isActive || isPassed ? 1 : 0.4,
                    filter: isActive ? `drop-shadow(0 0 8px ${color})` : 'none'
                  }}>
                    {Icon}
                  </div>
                </div>
                
                <div style={{
                  fontSize: '0.95rem',
                  fontWeight: isActive ? 700 : 500,
                  color: isActive ? '#f8fafc' : isPassed ? '#cbd5e1' : '#64748b',
                  textTransform: 'uppercase',
                  letterSpacing: '0.5px',
                  transition: 'all 0.3s ease',
                  textAlign: 'center'
                }}>
                  {node}
                </div>
              </div>
            );
          })}
        </div>
      </div>
    </div>
  );
};
