import React from 'react';
import { Sparkles, CheckCircle2, XCircle, TrendingUp, X } from 'lucide-react';

interface LiveAIReviewCardProps {
  isOpen: boolean;
  onClose: () => void;
}

export const LiveAIReviewCard: React.FC<LiveAIReviewCardProps> = ({ isOpen, onClose }) => {
  if (!isOpen) return null;

  return (
    <div style={{
      position: 'absolute',
      bottom: '30px',
      right: '30px',
      width: '340px',
      background: 'rgba(11, 15, 25, 0.95)',
      backdropFilter: 'blur(16px)',
      border: '1px solid rgba(168, 85, 247, 0.4)',
      borderRadius: '12px',
      padding: '16px',
      boxShadow: '0 10px 40px rgba(0, 0, 0, 0.7)',
      zIndex: 200,
      color: '#e2e8f0',
      display: 'flex',
      flexDirection: 'column',
      gap: '12px',
      animation: 'slideUp 0.3s cubic-bezier(0.16, 1, 0.3, 1)'
    }}>
      <div style={{ display: 'flex', alignItems: 'center', justifyContent: 'space-between' }}>
        <div style={{ display: 'flex', alignItems: 'center', gap: '8px' }}>
          <div style={{ width: '24px', height: '24px', borderRadius: '6px', background: 'linear-gradient(135deg, #a855f7, #3b82f6)', display: 'flex', alignItems: 'center', justifyContent: 'center' }}>
            <Sparkles size={13} color="#fff" />
          </div>
          <span style={{ fontSize: '0.85rem', fontWeight: 700, color: '#fff' }}>Live AI Review</span>
        </div>
        <button onClick={onClose} style={{ background: 'transparent', border: 'none', color: '#94a3b8', cursor: 'pointer', padding: '4px' }}>
          <X size={14} />
        </button>
      </div>

      <div style={{ fontSize: '0.78rem', color: '#94a3b8' }}>
        Code analysis for <strong style={{ color: '#fff' }}>main.py</strong>:
      </div>

      {/* Concepts checklist */}
      <div style={{ display: 'flex', flexDirection: 'column', gap: '6px', fontSize: '0.75rem' }}>
        <div style={{ display: 'flex', justifyContent: 'space-between', alignItems: 'center', padding: '4px 0' }}>
          <span style={{ color: '#cbd5e1' }}>• Loops & Iterations</span>
          <span style={{ color: '#10b981', display: 'flex', alignItems: 'center', gap: '4px', fontWeight: 600 }}>
            <CheckCircle2 size={13} /> Used
          </span>
        </div>
        <div style={{ display: 'flex', justifyContent: 'space-between', alignItems: 'center', padding: '4px 0' }}>
          <span style={{ color: '#cbd5e1' }}>• Functions & Signatures</span>
          <span style={{ color: '#10b981', display: 'flex', alignItems: 'center', gap: '4px', fontWeight: 600 }}>
            <CheckCircle2 size={13} /> Used
          </span>
        </div>
        <div style={{ display: 'flex', justifyContent: 'space-between', alignItems: 'center', padding: '4px 0' }}>
          <span style={{ color: '#cbd5e1' }}>• Dictionaries for Tasks</span>
          <span style={{ color: '#ef4444', display: 'flex', alignItems: 'center', gap: '4px', fontWeight: 600 }}>
            <XCircle size={13} /> Missing
          </span>
        </div>
      </div>

      {/* Suggestion box */}
      <div style={{
        background: 'rgba(168, 85, 247, 0.08)',
        border: '1px solid rgba(168, 85, 247, 0.25)',
        borderRadius: '8px',
        padding: '10px',
        fontSize: '0.75rem',
        color: '#d8b4fe',
        lineHeight: '1.4'
      }}>
        <strong>Suggestion:</strong> Store every task inside a dictionary <code>{`{title, category, priority, completed}`}</code> for $O(1)$ property access.
      </div>

      <div style={{ display: 'flex', alignItems: 'center', justifyContent: 'space-between', fontSize: '0.72rem', color: '#10b981', fontWeight: 600 }}>
        <span style={{ display: 'flex', alignItems: 'center', gap: '4px' }}>
          <TrendingUp size={13} /> Estimated Improvement
        </span>
        <span style={{ background: 'rgba(16, 185, 129, 0.15)', color: '#10b981', padding: '2px 6px', borderRadius: '4px' }}>
          +15 XP
        </span>
      </div>
    </div>
  );
};
