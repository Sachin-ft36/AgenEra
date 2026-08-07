import React from 'react';
import { LayoutGrid, User, Bookmark, Trash2, ChevronDown, FileText, Star } from 'lucide-react';
import { useNotesStore } from '../../store/useNotesStore';

export const NotesSidebar: React.FC = () => {
  const { notes, activeNoteId, setActiveNoteId, activeTab, setActiveTab, searchQuery, handleUpdateNote } = useNotesStore();

  const filteredNotes = notes.filter(note =>
    note.title.toLowerCase().includes(searchQuery.toLowerCase()) ||
    note.content.toLowerCase().includes(searchQuery.toLowerCase())
  );

  return (
    <div style={{ width: '280px', display: 'flex', flexDirection: 'column', gap: '8px', flexShrink: 0 }}>
      {/* Tabs */}
      <div style={{ display: 'flex', background: 'rgba(0,0,0,0.2)', borderRadius: '8px', padding: '4px', gap: '4px', border: '1px solid rgba(255,255,255,0.05)' }}>
        <TabButton icon={<LayoutGrid size={12} />} label="All Notes" isActive={activeTab === 'All Notes'} onClick={() => setActiveTab('All Notes')} />
        <TabButton icon={<User size={12} />} label="My Notes" isActive={activeTab === 'My Notes'} onClick={() => setActiveTab('My Notes')} />
        <TabButton icon={<Bookmark size={12} />} label="Bookmarked" isActive={activeTab === 'Bookmarked'} onClick={() => setActiveTab('Bookmarked')} />
        <TabButton icon={<Trash2 size={12} />} label="Trash" isActive={activeTab === 'Trash'} onClick={() => setActiveTab('Trash')} />
      </div>

      {/* List Container */}
      <div style={{ flex: 1, background: 'linear-gradient(145deg, rgba(30,27,75,0.2) 0%, rgba(15,23,42,0.4) 100%)', backdropFilter: 'blur(12px)', borderRadius: '16px', border: '1px solid rgba(255,255,255,0.05)', display: 'flex', flexDirection: 'column', overflow: 'hidden', boxShadow: '0 8px 32px rgba(0,0,0,0.2)' }}>
        
        {/* List Header */}
        <div style={{ padding: '8px 12px', borderBottom: '1px solid rgba(255,255,255,0.05)', display: 'flex', justifyContent: 'space-between', alignItems: 'center', background: 'rgba(0,0,0,0.1)' }}>
          <span style={{ color: '#fff', fontSize: '0.75rem', fontWeight: 'bold' }}>{activeTab} ({filteredNotes.length})</span>
          <div style={{ display: 'flex', alignItems: 'center', gap: '4px', color: 'var(--text-muted)', fontSize: '0.65rem', cursor: 'pointer', background: 'rgba(255,255,255,0.05)', padding: '3px 6px', borderRadius: '4px', border: '1px solid rgba(255,255,255,0.05)', transition: 'background 0.2s' }} onMouseEnter={(e) => e.currentTarget.style.background='rgba(255,255,255,0.1)'} onMouseLeave={(e) => e.currentTarget.style.background='rgba(255,255,255,0.05)'}>
            Newest First <ChevronDown size={10} />
          </div>
        </div>

        {/* List Scroll Area */}
        <div style={{ flex: 1, overflowY: 'auto', padding: '8px 0', display: 'flex', flexDirection: 'column', gap: '2px' }}>
          {filteredNotes.length === 0 ? (
            <div style={{ padding: '20px', textAlign: 'center', color: 'var(--text-muted)', fontSize: '0.8rem' }}>No notes found.</div>
          ) : filteredNotes.map((note) => (
            <div
              key={note.id}
              onClick={() => setActiveNoteId(note.id)}
              style={{
                padding: '8px 10px',
                margin: '0 6px',
                borderRadius: '6px',
                background: activeNoteId === note.id ? 'linear-gradient(90deg, rgba(124, 58, 237, 0.15) 0%, transparent 100%)' : 'transparent',
                borderLeft: activeNoteId === note.id ? '3px solid var(--accent-color)' : '3px solid transparent',
                cursor: 'pointer',
                display: 'flex',
                gap: '10px',
                alignItems: 'center',
                transition: 'all 0.3s cubic-bezier(0.4, 0, 0.2, 1)'
              }}
              onMouseEnter={(e) => {
                if (activeNoteId !== note.id) e.currentTarget.style.background = 'rgba(255,255,255,0.03)';
              }}
              onMouseLeave={(e) => {
                if (activeNoteId !== note.id) e.currentTarget.style.background = 'transparent';
              }}
            >
              <div style={{ width: '28px', height: '28px', borderRadius: '6px', background: note.iconBg, display: 'flex', alignItems: 'center', justifyContent: 'center', flexShrink: 0, boxShadow: activeNoteId === note.id ? '0 0 10px rgba(124, 58, 237, 0.3)' : 'none' }}>
                <FileText size={14} color={activeNoteId === note.id ? "var(--accent-color)" : "var(--text-muted)"} />
              </div>
              <div style={{ flex: 1, minWidth: 0, display: 'flex', flexDirection: 'column', justifyContent: 'center', gap: '2px' }}>
                <div style={{ color: activeNoteId === note.id ? '#fff' : '#E5E7EB', fontWeight: 600, fontSize: '0.75rem', lineHeight: '1.2', whiteSpace: 'nowrap', overflow: 'hidden', textOverflow: 'ellipsis' }}>{note.title || 'Untitled'}</div>
                <div style={{ color: 'var(--text-muted)', fontSize: '0.65rem', lineHeight: '1' }}>{note.subtitle}</div>
              </div>
              <div style={{ display: 'flex', flexDirection: 'column', alignItems: 'flex-end', justifyContent: 'space-between', flexShrink: 0, height: '26px' }}>
                <div onClick={(e) => { e.stopPropagation(); handleUpdateNote(note.id, { isStarred: !note.isStarred }); }} style={{ cursor: 'pointer', transition: 'transform 0.2s' }} onMouseEnter={(e) => e.currentTarget.style.transform='scale(1.2)'} onMouseLeave={(e) => e.currentTarget.style.transform='scale(1)'}>
                  {note.isStarred ? <Star size={12} color="#F59E0B" fill="#F59E0B" style={{ filter: 'drop-shadow(0 0 4px rgba(245, 158, 11, 0.5))' }} /> : <Star size={12} color="var(--text-muted)" />}
                </div>
                <span style={{ fontSize: '0.6rem', color: 'var(--text-muted)', lineHeight: '1', fontWeight: 500 }}>{note.time}</span>
              </div>
            </div>
          ))}
        </div>
      </div>
    </div>
  );
};

function TabButton({ icon, label, isActive, onClick }: any) {
  return (
    <div
      onClick={onClick}
      style={{
        flex: 1, display: 'flex', alignItems: 'center', justifyContent: 'center', gap: '4px',
        padding: '5px 0', borderRadius: '6px',
        background: isActive ? 'rgba(255, 255, 255, 0.1)' : 'transparent',
        color: isActive ? '#fff' : 'var(--text-muted)',
        fontSize: '0.65rem', fontWeight: isActive ? 'bold' : '500',
        cursor: 'pointer', transition: 'all 0.3s cubic-bezier(0.4, 0, 0.2, 1)',
        boxShadow: isActive ? '0 2px 8px rgba(0,0,0,0.2)' : 'none'
      }}
      onMouseEnter={(e) => {
        if (!isActive) { e.currentTarget.style.background = 'rgba(255,255,255,0.05)'; e.currentTarget.style.color = '#e2e8f0'; }
      }}
      onMouseLeave={(e) => {
        if (!isActive) { e.currentTarget.style.background = 'transparent'; e.currentTarget.style.color = 'var(--text-muted)'; }
      }}
    >
      {icon} {label}
    </div>
  );
}
