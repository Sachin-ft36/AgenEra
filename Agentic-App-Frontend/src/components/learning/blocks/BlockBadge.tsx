import React from 'react';
import { Eye, Zap, CheckCircle2, BookOpen } from 'lucide-react';

export type BlockType = 'read' | 'visual' | 'interactive' | 'checkpoint';

interface BlockBadgeProps {
  type: BlockType;
}

const COLORS = {
  blue: '#3b82f6',
  cyan: '#06b6d4',
  amber: '#f59e0b',
  yellow: '#eab308',
  purple: '#a855f7',
  green: '#10b981',
  subtext: '#94a3b8'
};

export const BlockBadge: React.FC<BlockBadgeProps> = ({ type }) => {
  if (type === 'read') return null; // No badge for read

  let icon = <Eye size={14} />;
  let text = 'VISUAL EXAMPLE';
  let subtext = 'Watch what happens';
  let color = COLORS.cyan;
  let bg = `rgba(6, 182, 212, 0.1)`;

  if (type === 'interactive') {
    icon = <Zap size={14} />;
    text = 'TRY IT YOURSELF';
    subtext = 'Your task: Take action';
    color = COLORS.amber;
    bg = `rgba(245, 158, 11, 0.1)`;
  } else if (type === 'checkpoint') {
    icon = <CheckCircle2 size={14} />;
    text = 'CHECKPOINT';
    subtext = 'Prove your understanding';
    color = COLORS.purple;
    bg = `rgba(168, 85, 247, 0.1)`;
  }

  return (
    <div style={{ display: 'flex', alignItems: 'center', gap: '12px', marginBottom: '20px' }}>
      <div style={{
        display: 'flex', alignItems: 'center', gap: '6px',
        background: bg, color: color,
        padding: '6px 12px', borderRadius: '6px',
        fontSize: '0.75rem', fontWeight: 900, letterSpacing: '1px'
      }}>
        {icon}
        {text}
      </div>
      <div style={{ color: COLORS.subtext, fontSize: '0.85rem', fontWeight: 500, fontStyle: 'italic' }}>
        {subtext}
      </div>
    </div>
  );
};
