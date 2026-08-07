import React from 'react';
import { Eye, Bold, Italic, Underline, Strikethrough, Code, Image, Link } from 'lucide-react';
import { useNotesStore } from '../../store/useNotesStore';

interface NoteToolbarProps {
  insertMarkdown: (prefix: string, suffix?: string) => void;
}

export const NoteToolbar: React.FC<NoteToolbarProps> = ({ insertMarkdown }) => {
  const { isPreviewMode, setIsPreviewMode } = useNotesStore();

  return (
    <div style={{ padding: '8px 14px', borderBottom: '1px solid rgba(255,255,255,0.05)', display: 'flex', alignItems: 'center', justifyContent: 'space-between', background: 'rgba(255,255,255,0.01)' }}>
      <div style={{ display: 'flex', alignItems: 'center', gap: '12px' }}>
        <div style={{ display: 'flex', gap: '4px', color: 'var(--text-muted)', fontSize: '0.75rem', fontWeight: 'bold' }}>
          {['H1', 'H2', 'H3'].map((h, i) => (
            <div key={h} onClick={() => insertMarkdown('#'.repeat(i+1) + ' ')} style={{ padding: '3px 6px', borderRadius: '4px', cursor: 'pointer', transition: 'all 0.2s' }} onMouseEnter={(e) => { e.currentTarget.style.color = '#fff'; e.currentTarget.style.background = 'rgba(255,255,255,0.1)'; }} onMouseLeave={(e) => { e.currentTarget.style.color = 'var(--text-muted)'; e.currentTarget.style.background = 'transparent'; }}>{h}</div>
          ))}
        </div>
        <div style={{ width: '1px', height: '16px', background: 'rgba(255,255,255,0.1)' }}></div>
        <div style={{ display: 'flex', gap: '2px', color: 'var(--text-muted)' }}>
          {[ { icon: <Bold size={14} />, prefix: '**', suffix: '**' }, { icon: <Italic size={14} />, prefix: '*', suffix: '*' }, { icon: <Underline size={14} />, prefix: '<u>', suffix: '</u>' }, { icon: <Strikethrough size={14} />, prefix: '~~', suffix: '~~' } ].map((btn, i) => (
            <div key={i} onClick={() => insertMarkdown(btn.prefix, btn.suffix)} style={{ padding: '4px', borderRadius: '4px', cursor: 'pointer', transition: 'all 0.2s' }} onMouseEnter={(e) => { e.currentTarget.style.color = '#fff'; e.currentTarget.style.background = 'rgba(255,255,255,0.1)'; }} onMouseLeave={(e) => { e.currentTarget.style.color = 'var(--text-muted)'; e.currentTarget.style.background = 'transparent'; }}>
              {btn.icon}
            </div>
          ))}
        </div>
        <div style={{ width: '1px', height: '16px', background: 'rgba(255,255,255,0.1)' }}></div>
        <div style={{ display: 'flex', gap: '2px', color: 'var(--text-muted)' }}>
          {[ { icon: <Code size={14} />, prefix: '`', suffix: '`' }, { icon: <Image size={14} />, prefix: '![alt text](', suffix: ')' }, { icon: <Link size={14} />, prefix: '[link text](', suffix: ')' } ].map((btn, i) => (
            <div key={i} onClick={() => insertMarkdown(btn.prefix, btn.suffix)} style={{ padding: '4px', borderRadius: '4px', cursor: 'pointer', transition: 'all 0.2s' }} onMouseEnter={(e) => { e.currentTarget.style.color = '#fff'; e.currentTarget.style.background = 'rgba(255,255,255,0.1)'; }} onMouseLeave={(e) => { e.currentTarget.style.color = 'var(--text-muted)'; e.currentTarget.style.background = 'transparent'; }}>
              {btn.icon}
            </div>
          ))}
        </div>
      </div>

      <button
        onClick={() => setIsPreviewMode(!isPreviewMode)}
        style={{ display: 'flex', alignItems: 'center', gap: '6px', background: isPreviewMode ? 'linear-gradient(135deg, #7c3aed 0%, #a78bfa 100%)' : 'rgba(124, 58, 237, 0.1)', color: isPreviewMode ? '#fff' : '#c4b5fd', border: isPreviewMode ? 'none' : '1px solid rgba(124, 58, 237, 0.3)', borderRadius: '6px', padding: '4px 10px', fontSize: '0.7rem', cursor: 'pointer', fontWeight: 'bold', transition: 'all 0.3s', boxShadow: isPreviewMode ? '0 4px 10px rgba(124, 58, 237, 0.4)' : 'none' }}>
        <Eye size={14} /> {isPreviewMode ? 'Edit Mode' : 'Preview'}
      </button>
    </div>
  );
};
