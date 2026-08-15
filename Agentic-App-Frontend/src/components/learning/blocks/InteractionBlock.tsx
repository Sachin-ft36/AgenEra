import React from 'react';
import type { BlockType } from './BlockBadge';
import { BlockBadge } from './BlockBadge';

interface InteractionBlockProps {
  type: BlockType;
  children: React.ReactNode;
  isCompleted?: boolean;
  style?: React.CSSProperties;
}

export const InteractionBlock: React.FC<InteractionBlockProps> = ({ type, children, isCompleted = false, style }) => {
  const COLORS = {
    bg: '#18181b', // panel background
    border: '#27272a',
    completedBorder: 'rgba(16, 185, 129, 0.3)' // Greenish border when completed
  };

  const borderStyle = isCompleted ? `1px solid ${COLORS.completedBorder}` : `1px solid ${COLORS.border}`;

  return (
    <div style={{
      background: COLORS.bg,
      borderRadius: '16px',
      border: borderStyle,
      padding: '30px',
      marginBottom: '40px',
      transition: 'border 0.3s ease',
      ...style
    }}>
      <BlockBadge type={type} />
      <div style={{ position: 'relative' }}>
        {children}
      </div>
    </div>
  );
};
