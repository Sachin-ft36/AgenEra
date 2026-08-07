import React, { useRef } from 'react';
import ReactMarkdown from 'react-markdown';
import remarkGfm from 'remark-gfm';
import { FileText, ChevronRight, Check, MoreVertical, Trash, Save } from 'lucide-react';
import { useNotesStore } from '../../store/useNotesStore';
import { NoteToolbar } from './NoteToolbar';

export const NoteEditor: React.FC = () => {
  const { notes, activeNoteId, isPreviewMode, handleUpdateNote, handleDeleteNote } = useNotesStore();
  const textareaRef = useRef<HTMLTextAreaElement>(null);
  
  const activeNote = notes.find(n => n.id === activeNoteId);

  const insertMarkdown = (prefix: string, suffix: string = '') => {
    if (!textareaRef.current || !activeNote) return;
    const textarea = textareaRef.current;
    const start = textarea.selectionStart;
    const end = textarea.selectionEnd;
    const text = activeNote.content || '';
    const selectedText = text.substring(start, end);

    const newContent = text.substring(0, start) + prefix + selectedText + suffix + text.substring(end);

    handleUpdateNote(activeNote.id, { content: newContent });

    setTimeout(() => {
      textarea.focus();
      textarea.setSelectionRange(start + prefix.length, end + prefix.length);
    }, 0);
  };

  if (!activeNote) {
    return (
      <div style={{ flex: 1, display: 'flex', alignItems: 'center', justifyContent: 'center', background: 'linear-gradient(145deg, rgba(30,27,75,0.1) 0%, rgba(15,23,42,0.2) 100%)', backdropFilter: 'blur(12px)', borderRadius: '16px', border: '1px solid rgba(255,255,255,0.05)', color: 'var(--text-muted)', fontSize: '1rem', fontWeight: 600 }}>
        Select a note or create a new one.
      </div>
    );
  }

  return (
    <div style={{ flex: 1, background: 'linear-gradient(145deg, rgba(30,27,75,0.1) 0%, rgba(15,23,42,0.2) 100%)', backdropFilter: 'blur(12px)', borderRadius: '16px', border: '1px solid rgba(255,255,255,0.05)', display: 'flex', flexDirection: 'column', overflow: 'hidden', boxShadow: '0 8px 32px rgba(0,0,0,0.2)' }}>
      
      {/* Editor Header / Breadcrumbs */}
      <div style={{ padding: '10px 14px', borderBottom: '1px solid rgba(255,255,255,0.05)', display: 'flex', justifyContent: 'space-between', alignItems: 'center', background: 'rgba(0,0,0,0.1)' }}>
        <div style={{ display: 'flex', alignItems: 'center', gap: '6px', color: 'var(--text-muted)', fontSize: '0.75rem', width: '100%' }}>
          <div style={{ background: 'rgba(124, 58, 237, 0.2)', padding: '3px', borderRadius: '4px' }}>
            <FileText size={12} color="#c4b5fd" />
          </div>
          Day 001 <ChevronRight size={12} />
          <input
            type="text"
            value={activeNote.title}
            onChange={(e) => handleUpdateNote(activeNote.id, { title: e.target.value })}
            style={{ background: 'transparent', border: 'none', color: '#fff', fontWeight: 600, fontSize: '0.85rem', outline: 'none', flex: 1, padding: '2px 6px', borderRadius: '4px', transition: 'background 0.2s' }}
            placeholder="Note Title..."
            onFocus={(e) => e.target.style.background = 'rgba(255,255,255,0.05)'}
            onBlur={(e) => e.target.style.background = 'transparent'}
          />
        </div>
        <div style={{ display: 'flex', alignItems: 'center', gap: '12px' }}>
          <span style={{ display: 'flex', alignItems: 'center', gap: '4px', color: 'var(--success-color)', fontSize: '0.65rem', fontWeight: 600 }}>
            <Check size={12} /> Auto-Saved
          </span>
          <div style={{ padding: '3px', cursor: 'pointer', borderRadius: '4px', transition: 'background 0.2s' }} onMouseEnter={(e) => e.currentTarget.style.background='rgba(255,255,255,0.1)'} onMouseLeave={(e) => e.currentTarget.style.background='transparent'}>
            <MoreVertical size={14} color="var(--text-muted)" />
          </div>
        </div>
      </div>

      <NoteToolbar insertMarkdown={insertMarkdown} />

      {/* Editor Content Area */}
      <div style={{ flex: 1, position: 'relative' }}>
        {isPreviewMode ? (
          <div className="custom-scrollbar markdown-preview" style={{ position: 'absolute', top: 0, left: 0, right: 0, bottom: 0, padding: '24px 32px', overflowY: 'auto' }}>
            <ReactMarkdown remarkPlugins={[remarkGfm]}>
              {activeNote.content || '*Nothing written yet...*'}
            </ReactMarkdown>
          </div>
        ) : (
          <textarea
            ref={textareaRef}
            className="custom-scrollbar"
            value={activeNote.content || ''}
            onChange={(e) => handleUpdateNote(activeNote.id, { content: e.target.value })}
            placeholder="Write your note in Markdown here..."
            style={{
              position: 'absolute', top: 0, left: 0, right: 0, bottom: 0,
              padding: '24px 32px',
              background: 'transparent',
              border: 'none',
              color: '#f8fafc',
              fontSize: '0.75rem',
              lineHeight: '1.6',
              outline: 'none',
              resize: 'none',
              fontFamily: "'JetBrains Mono', 'Fira Code', monospace"
            }}
          />
        )}
      </div>

      {/* Sticky Footer */}
      <div style={{ padding: '10px 14px', borderTop: '1px solid rgba(255,255,255,0.05)', display: 'flex', justifyContent: 'space-between', alignItems: 'center', background: 'rgba(0,0,0,0.1)' }}>
        <span style={{ fontSize: '0.65rem', color: 'var(--text-muted)', fontWeight: 500 }}>Last edited: {activeNote.time}</span>
        <div style={{ display: 'flex', gap: '10px' }}>
          <button onClick={handleDeleteNote} style={{ display: 'flex', alignItems: 'center', gap: '4px', background: 'rgba(239, 68, 68, 0.1)', border: '1px solid rgba(239, 68, 68, 0.2)', color: '#fca5a5', padding: '6px 12px', borderRadius: '6px', fontSize: '0.7rem', fontWeight: 600, cursor: 'pointer', transition: 'all 0.2s' }} onMouseEnter={(e) => { e.currentTarget.style.background = 'rgba(239, 68, 68, 0.2)'; }} onMouseLeave={(e) => { e.currentTarget.style.background = 'rgba(239, 68, 68, 0.1)'; }}>
            <Trash size={12} /> Delete
          </button>
          <button onClick={() => alert('Note explicitly saved (already auto-saving)!')} style={{ display: 'flex', alignItems: 'center', gap: '6px', background: 'linear-gradient(135deg, #7c3aed 0%, #a78bfa 100%)', border: 'none', color: '#fff', padding: '6px 16px', borderRadius: '6px', fontSize: '0.7rem', fontWeight: 'bold', cursor: 'pointer', transition: 'all 0.3s', boxShadow: '0 4px 10px rgba(124, 58, 237, 0.4)' }} onMouseEnter={(e) => { e.currentTarget.style.transform = 'translateY(-2px)'; e.currentTarget.style.boxShadow = '0 6px 15px rgba(124, 58, 237, 0.6)'; }} onMouseLeave={(e) => { e.currentTarget.style.transform = 'translateY(0)'; e.currentTarget.style.boxShadow = '0 4px 10px rgba(124, 58, 237, 0.4)'; }}>
            <Save size={14} /> Save Note
          </button>
        </div>
      </div>
    </div>
  );
};
