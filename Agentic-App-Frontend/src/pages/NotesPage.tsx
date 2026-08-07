import { Calendar, Search, Filter, Plus } from 'lucide-react';
import { HeaderPortal } from '../components/HeaderPortal';
import { NotesSidebar } from '../components/notes/NotesSidebar';
import { NoteEditor } from '../components/notes/NoteEditor';
import { useNotesStore } from '../store/useNotesStore';
import '../index.css';

const NotesPage = () => {
  const { searchQuery, setSearchQuery, handleAddNote } = useNotesStore();

  return (
    <div style={{ flex: 1, display: 'flex', flexDirection: 'column', padding: '0 15px 15px 15px' }}>
      <HeaderPortal>
        <div style={{ display: 'flex', gap: '8px', alignItems: 'center' }}>
          <div style={{ width: '26px', height: '26px', borderRadius: '6px', background: 'rgba(255, 255, 255, 0.1)', display: 'flex', alignItems: 'center', justifyContent: 'center' }}>
            <Calendar size={14} color="#fff" />
          </div>
          <div>
            <h1 style={{ fontSize: '1rem', color: '#fff', margin: '0 0 2px 0', fontWeight: 'bold' }}>Notes</h1>
            <p style={{ color: 'rgba(255, 255, 255, 0.8)', fontSize: '0.6rem', margin: 0 }}>All your notes in one place. Learn, capture, and grow.</p>
          </div>
        </div>

        <div style={{ display: 'flex', gap: '15px', alignItems: 'center' }}>
          <div style={{ display: 'flex', gap: '10px', alignItems: 'center' }}>
            <div style={{ display: 'flex', alignItems: 'center', gap: '8px', background: '#ffffff', border: '1px solid rgba(0, 0, 0, 0.1)', borderRadius: '25px', padding: '0 12px', height: '32px', width: '220px', boxShadow: '0 2px 10px rgba(0,0,0,0.1)' }}>
              <Search size={14} color="#64748b" />
              <input
                className="header-search-input"
                type="text"
                placeholder="Search notes..."
                value={searchQuery}
                onChange={(e) => setSearchQuery(e.target.value)}
                style={{ background: 'transparent', border: 'none', color: '#0f172a', fontSize: '0.75rem', outline: 'none', width: '100%' }}
              />
              <div style={{ background: '#f1f5f9', color: '#475569', fontSize: '0.65rem', padding: '2px 6px', borderRadius: '4px', fontWeight: 'bold', whiteSpace: 'nowrap', border: '1px solid rgba(0,0,0,0.05)' }}>Ctrl K</div>
            </div>

            <button style={{ display: 'flex', alignItems: 'center', gap: '6px', background: '#ffffff', color: '#0f172a', border: '1px solid rgba(0, 0, 0, 0.1)', borderRadius: '25px', padding: '0 14px', height: '32px', fontSize: '0.75rem', fontWeight: 700, cursor: 'pointer', boxShadow: '0 2px 10px rgba(0,0,0,0.1)', transition: 'all 0.2s' }}>
              <Filter size={14} color="#64748b" /> Filter
            </button>

            <button onClick={handleAddNote} style={{ display: 'flex', alignItems: 'center', gap: '6px', background: 'var(--accent-color)', color: '#fff', border: 'none', borderRadius: '25px', padding: '0 16px', height: '32px', fontSize: '0.8rem', fontWeight: 'bold', cursor: 'pointer', boxShadow: '0 4px 12px rgba(124, 58, 237, 0.3)', transition: 'all 0.2s' }}>
              <Plus size={16} /> New Note
            </button>
          </div>
        </div>
      </HeaderPortal>

      {/* Main 2-Column Split */}
      <div style={{ flex: 1, display: 'flex', gap: '10px', minHeight: 0 }}>
        <NotesSidebar />
        <NoteEditor />
      </div>
    </div>
  );
};

export default NotesPage;
