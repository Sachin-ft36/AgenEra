import React, { useState } from 'react';
import { 
  Flame, Droplets, Coffee, Terminal, Code, Monitor, 
  Settings, Play, Database, CheckCircle2, User, Box,
  Bug, Eye, Brain, Search, FileCode, Server, List, Network, Shield, AlertTriangle, Lightbulb,
  Keyboard, LogIn, Cpu, ListOrdered, FileText
} from 'lucide-react';

const getSemanticProperties = (text: string) => {
  const lower = text.toLowerCase();
  
  // SEMANTIC COLOR MAPPING
  // Input / Reading = Blue
  // Process / Logic = Green
  // Decision / Warn = Amber
  // Output / Serve = Purple

  if (lower.includes('error') || lower.includes('bug') || lower.includes('fail') || lower.includes('exception')) return { Icon: Bug, color: '#f59e0b' }; // Amber
  if (lower.includes('look') || lower.includes('read') || lower.includes('see') || lower.includes('watch') || lower.includes('view') || lower.includes('observe')) return { Icon: Eye, color: '#3b82f6' }; // Blue
  if (lower.includes('decide') || lower.includes('think') || lower.includes('logic') || lower.includes('understand') || lower.includes('brain')) return { Icon: Brain, color: '#f59e0b' }; // Amber
  if (lower.includes('search') || lower.includes('find') || lower.includes('query')) return { Icon: Search, color: '#10b981' }; // Green
  if (lower.includes('value') || lower.includes('variable') || lower.includes('type')) return { Icon: FileCode, color: '#10b981' }; // Green
  if (lower.includes('server') || lower.includes('host') || lower.includes('deploy')) return { Icon: Server, color: '#8b5cf6' }; // Purple
  if (lower.includes('list') || lower.includes('array') || lower.includes('collection')) return { Icon: List, color: '#3b82f6' }; // Blue
  if (lower.includes('network') || lower.includes('internet') || lower.includes('api') || lower.includes('request')) return { Icon: Network, color: '#3b82f6' }; // Blue
  if (lower.includes('secure') || lower.includes('auth') || lower.includes('protect')) return { Icon: Shield, color: '#10b981' }; // Green
  if (lower.includes('warn') || lower.includes('alert') || lower.includes('caution')) return { Icon: AlertTriangle, color: '#f59e0b' }; // Amber
  if (lower.includes('idea') || lower.includes('solution') || lower.includes('hint') || lower.includes('tip')) return { Icon: Lightbulb, color: '#10b981' }; // Green
  
  if (lower === 'input' || lower.includes('enter') || lower.includes('keyboard')) return { Icon: Keyboard, color: '#3b82f6' }; // Blue
  if (lower.includes('instruction') || lower.includes('step') || lower.includes('order')) return { Icon: ListOrdered, color: '#3b82f6' }; // Blue
  if (lower === 'processing' || lower.includes('cpu')) return { Icon: Cpu, color: '#10b981' }; // Green
  if (lower.includes('heat') || lower.includes('hot') || lower.includes('boil') || lower.includes('fire')) return { Icon: Flame, color: '#10b981' }; // Green
  if (lower.includes('water') || lower.includes('liquid') || lower.includes('steam')) return { Icon: Droplets, color: '#3b82f6' }; // Blue
  if (lower.includes('tea') || lower.includes('coffee') || lower.includes('serve') || lower.includes('drink')) return { Icon: Coffee, color: '#8b5cf6' }; // Purple
  
  if (lower.includes('python') || lower.includes('program') || lower.includes('script')) return { Icon: Terminal, color: '#10b981' }; // Green
  if (lower.includes('code') || lower.includes('editor') || lower.includes('write')) return { Icon: Code, color: '#10b981' }; // Green
  if (lower.includes('display') || lower.includes('show') || lower.includes('result') || lower.includes('output') || lower.includes('print')) return { Icon: Monitor, color: '#8b5cf6' }; // Purple
  if (lower.includes('process') || lower.includes('compute') || lower.includes('calculate')) return { Icon: Settings, color: '#10b981' }; // Green
  if (lower.includes('run') || lower.includes('execute') || lower.includes('start')) return { Icon: Play, color: '#10b981' }; // Green
  if (lower.includes('user') || lower.includes('human')) return { Icon: User, color: '#3b82f6' }; // Blue
  if (lower.includes('data') || lower.includes('store') || lower.includes('database')) return { Icon: Database, color: '#3b82f6' }; // Blue
  if (lower.includes('done') || lower.includes('finish') || lower.includes('success')) return { Icon: CheckCircle2, color: '#10b981' }; // Green
  
  return { Icon: Box, color: '#64748b' }; // Slate (Default)
};

export const FlowDiagramBlock: React.FC<{ codeString: string }> = ({ codeString }) => {
  const [hoveredIndex, setHoveredIndex] = useState<number | null>(null);
  
  const normalizedStr = codeString.replace(/↓|▼|->|=>|→/g, 'DELIMITER');
  const nodes = normalizedStr.split('DELIMITER').map(n => n.trim()).filter(n => n !== '');

  return (
    <div 
      onMouseLeave={() => setHoveredIndex(null)}
      style={{
        background: 'linear-gradient(180deg, #09090b 0%, #18181b 100%)',
        border: '1px solid #27272a',
        borderRadius: '16px',
        padding: '48px 32px',
        margin: '32px 0',
        display: 'flex',
        flexDirection: 'column',
        fontFamily: 'system-ui, -apple-system, sans-serif',
        boxShadow: 'inset 0 1px 0 rgba(255,255,255,0.05), 0 20px 40px rgba(0,0,0,0.4)',
      }}
    >
      <div style={{ width: '100%', maxWidth: '640px', margin: '0 auto', display: 'flex', flexDirection: 'column' }}>
        
        {nodes.map((node, idx) => {
          const isLast = idx === nodes.length - 1;
          const { Icon, color } = getSemanticProperties(node);

          // Focus logic
          const isHovered = hoveredIndex === idx;
          const isBeforeHovered = hoveredIndex !== null && idx < hoveredIndex;
          const isAfterHovered = hoveredIndex !== null && idx > hoveredIndex;
          
          const isHighlightedPath = isHovered || isBeforeHovered;
          const lineIlluminated = hoveredIndex !== null && idx < hoveredIndex;

          const opacity = isAfterHovered ? 0.3 : (hoveredIndex !== null && !isHighlightedPath ? 0.6 : 1);
          
          // Card Styles based on interaction
          const cardBorder = isHovered ? color : `${color}30`;
          
          // Icon Styles based on interaction
          const iconBorder = isHovered ? color : `${color}50`;
          const iconColor = isHovered ? '#ffffff' : color;
          const iconBg = isHovered ? `${color}33` : `${color}15`;

          return (
            <div 
              key={idx} 
              onMouseEnter={() => setHoveredIndex(idx)}
              className="engineering-diagram-card"
              style={{ 
                display: 'flex', 
                alignItems: 'stretch', 
                width: '100%', 
                opacity: opacity
              }}
            >
              {/* LEFT TIMELINE COLUMN */}
              <div style={{ 
                display: 'flex', 
                flexDirection: 'column', 
                alignItems: 'center', 
                width: '44px', 
                flexShrink: 0, 
                marginRight: '24px'
              }}>
                {/* Node Icon */}
                <div 
                  className="engineering-diagram-card"
                  style={{
                    width: '44px', height: '44px', borderRadius: '50%',
                    background: iconBg,
                    border: `1px solid ${iconBorder}`,
                    display: 'flex', alignItems: 'center', justifyContent: 'center',
                    color: iconColor,
                    zIndex: 2,
                    boxShadow: isHovered ? `0 0 20px ${color}66, inset 0 0 10px ${color}33` : '0 4px 6px rgba(0,0,0,0.3)',
                    transition: 'all 0.4s cubic-bezier(0.16, 1, 0.3, 1)',
                    transform: isHovered ? 'scale(1.15)' : 'scale(1)'
                  }}
                >
                  <Icon size={16} strokeWidth={2.5} />
                </div>
                
                {/* Static/Progressive Vertical Line */}
                {!isLast && (
                  <div 
                    className="engineering-diagram-card"
                    style={{
                      width: '2px',
                      flex: 1,
                      background: lineIlluminated ? color : '#27272a',
                      margin: '8px 0',
                      borderRadius: '1px',
                      transition: 'background 0.4s ease',
                      boxShadow: lineIlluminated ? `0 0 10px ${color}80` : 'none'
                    }}
                  />
                )}
              </div>

              {/* RIGHT CONTENT CARD */}
              <div style={{ flex: 1, paddingBottom: isLast ? '0' : '24px', display: 'flex', flexDirection: 'column' }}>
                <div 
                  className="engineering-diagram-card"
                  style={{
                    width: '100%',
                    background: isHovered ? `linear-gradient(90deg, ${color}11, transparent)` : 'rgba(255,255,255,0.02)',
                    border: `1px solid ${cardBorder}`,
                    borderRadius: '12px',
                    padding: '20px 24px',
                    display: 'flex',
                    alignItems: 'center',
                    gap: '20px',
                    boxShadow: isHovered ? `0 8px 32px ${color}25, inset 0 1px 1px rgba(255,255,255,0.05)` : 'inset 0 1px 1px rgba(255,255,255,0.02)',
                    cursor: 'default',
                    transform: isHovered ? 'translateX(8px)' : 'translateX(0)',
                    transition: 'all 0.4s cubic-bezier(0.16, 1, 0.3, 1)'
                  }}
                >
                  {/* Subtle Step Index */}
                  <div style={{
                    color: '#52525b', // Zinc 600
                    fontSize: '0.75rem', 
                    fontWeight: 600,
                    fontFamily: 'monospace'
                  }}>
                    {String(idx + 1).padStart(2, '0')}
                  </div>

                  <div style={{ 
                    fontSize: '1.05rem', 
                    color: isHovered ? '#ffffff' : '#d4d4d8', 
                    fontWeight: isHovered ? 600 : 500, 
                    lineHeight: 1.5,
                    transition: 'all 0.3s ease',
                    textShadow: isHovered ? `0 0 10px ${color}40` : 'none'
                  }}>
                    {node}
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
