import React from 'react';
import { Video, FileText, Plus, Trash } from 'lucide-react';
import { useAdminStore } from '../../store/useAdminStore';
import type { Subject } from '../../types';

interface SubjectEditorProps {
  activeSubject: Subject;
}

export const SubjectEditor: React.FC<SubjectEditorProps> = ({ activeSubject }) => {
  const { updateActiveSubject } = useAdminStore();

  return (
    <div style={{ background: 'var(--bg-card)', padding: '25px', borderRadius: '12px', border: '1px solid var(--border-color)' }}>
      <div style={{ display: 'flex', gap: '20px', marginBottom: '25px' }}>
        <div style={{ flex: 1 }}>
          <label style={{ display: 'block', fontSize: '0.8rem', color: 'var(--text-muted)', marginBottom: '5px' }}>Subject Title</label>
          <input 
            type="text" 
            value={activeSubject.title} 
            onChange={e => updateActiveSubject({ title: e.target.value })}
            style={{ width: '100%', background: 'var(--bg-main)', border: '1px solid var(--border-color)', color: '#fff', padding: '10px', borderRadius: '6px', outline: 'none' }}
          />
        </div>
        <div style={{ width: '100px' }}>
          <label style={{ display: 'block', fontSize: '0.8rem', color: 'var(--text-muted)', marginBottom: '5px' }}>Icon</label>
          <input 
            type="text" 
            value={activeSubject.icon} 
            onChange={e => updateActiveSubject({ icon: e.target.value })}
            style={{ width: '100%', background: 'var(--bg-main)', border: '1px solid var(--border-color)', color: '#fff', padding: '10px', borderRadius: '6px', outline: 'none', textAlign: 'center' }}
          />
        </div>
        <div style={{ width: '120px' }}>
          <label style={{ display: 'block', fontSize: '0.8rem', color: 'var(--text-muted)', marginBottom: '5px' }}>Duration (min)</label>
          <input 
            type="number" 
            value={activeSubject.durationMins} 
            onChange={e => updateActiveSubject({ durationMins: parseInt(e.target.value) || 0 })}
            style={{ width: '100%', background: 'var(--bg-main)', border: '1px solid var(--border-color)', color: '#fff', padding: '10px', borderRadius: '6px', outline: 'none' }}
          />
        </div>
      </div>

      {/* Videos Section */}
      <div style={{ marginBottom: '25px' }}>
        <h3 style={{ display: 'flex', alignItems: 'center', gap: '8px', fontSize: '1rem', borderBottom: '1px solid var(--border-color)', paddingBottom: '10px', marginBottom: '15px' }}><Video size={16}/> YouTube Videos</h3>
        {activeSubject.videos.map((vid, vIdx) => (
          <div key={vid.id} style={{ display: 'flex', gap: '10px', marginBottom: '10px', alignItems: 'center' }}>
            <input 
              type="text" 
              placeholder="Video Title"
              value={vid.title}
              onChange={e => {
                const newVids = [...activeSubject.videos];
                newVids[vIdx].title = e.target.value;
                updateActiveSubject({ videos: newVids });
              }}
              style={{ flex: 1, background: 'var(--bg-main)', border: '1px solid var(--border-color)', color: '#fff', padding: '8px', borderRadius: '6px', outline: 'none' }}
            />
            <input 
              type="text" 
              placeholder="YouTube ID (e.g. YYXdXT2l-Gg)"
              value={vid.youtubeId}
              onChange={e => {
                const newVids = [...activeSubject.videos];
                newVids[vIdx].youtubeId = e.target.value;
                updateActiveSubject({ videos: newVids });
              }}
              style={{ width: '200px', background: 'var(--bg-main)', border: '1px solid var(--border-color)', color: '#fff', padding: '8px', borderRadius: '6px', outline: 'none' }}
            />
            <button 
              onClick={() => {
                const newVids = activeSubject.videos.filter((_, i) => i !== vIdx);
                updateActiveSubject({ videos: newVids });
              }}
              style={{ background: 'rgba(239, 68, 68, 0.1)', color: '#EF4444', border: 'none', padding: '8px', borderRadius: '6px', cursor: 'pointer' }}
            >
              <Trash size={16} />
            </button>
          </div>
        ))}
        <button 
          onClick={() => {
            const newVids = [...activeSubject.videos, { id: `vid-${Date.now()}`, title: '', youtubeId: '' }];
            updateActiveSubject({ videos: newVids });
          }}
          style={{ fontSize: '0.8rem', background: 'transparent', color: 'var(--accent-color)', border: 'none', cursor: 'pointer', display: 'flex', alignItems: 'center', gap: '5px', marginTop: '10px' }}
        >
          <Plus size={14}/> Add Video
        </button>
      </div>

      {/* Docs Section */}
      <div style={{ marginBottom: '25px' }}>
        <h3 style={{ display: 'flex', alignItems: 'center', gap: '8px', fontSize: '1rem', borderBottom: '1px solid var(--border-color)', paddingBottom: '10px', marginBottom: '15px' }}><FileText size={16}/> Documentation Links</h3>
        {activeSubject.docs.map((doc, dIdx) => (
          <div key={doc.id} style={{ display: 'flex', gap: '10px', marginBottom: '10px', alignItems: 'center' }}>
            <input 
              type="text" 
              placeholder="Doc Title"
              value={doc.title}
              onChange={e => {
                const newDocs = [...activeSubject.docs];
                newDocs[dIdx].title = e.target.value;
                updateActiveSubject({ docs: newDocs });
              }}
              style={{ flex: 1, background: 'var(--bg-main)', border: '1px solid var(--border-color)', color: '#fff', padding: '8px', borderRadius: '6px', outline: 'none' }}
            />
            <input 
              type="text" 
              placeholder="URL"
              value={doc.url}
              onChange={e => {
                const newDocs = [...activeSubject.docs];
                newDocs[dIdx].url = e.target.value;
                updateActiveSubject({ docs: newDocs });
              }}
              style={{ flex: 2, background: 'var(--bg-main)', border: '1px solid var(--border-color)', color: '#fff', padding: '8px', borderRadius: '6px', outline: 'none' }}
            />
            <button 
              onClick={() => {
                const newDocs = activeSubject.docs.filter((_, i) => i !== dIdx);
                updateActiveSubject({ docs: newDocs });
              }}
              style={{ background: 'rgba(239, 68, 68, 0.1)', color: '#EF4444', border: 'none', padding: '8px', borderRadius: '6px', cursor: 'pointer' }}
            >
              <Trash size={16} />
            </button>
          </div>
        ))}
        <button 
          onClick={() => {
            const newDocs = [...activeSubject.docs, { id: `doc-${Date.now()}`, title: '', url: '' }];
            updateActiveSubject({ docs: newDocs });
          }}
          style={{ fontSize: '0.8rem', background: 'transparent', color: 'var(--accent-color)', border: 'none', cursor: 'pointer', display: 'flex', alignItems: 'center', gap: '5px', marginTop: '10px' }}
        >
          <Plus size={14}/> Add Document
        </button>
      </div>
      
      {/* AI Mentor Prompt */}
      <div>
        <h3 style={{ display: 'flex', alignItems: 'center', gap: '8px', fontSize: '1rem', borderBottom: '1px solid var(--border-color)', paddingBottom: '10px', marginBottom: '15px' }}>🤖 AI Mentor System Prompt</h3>
        <textarea 
          value={activeSubject.mentorPrompt}
          onChange={e => updateActiveSubject({ mentorPrompt: e.target.value })}
          style={{ width: '100%', height: '100px', background: 'var(--bg-main)', border: '1px solid var(--border-color)', color: '#fff', padding: '10px', borderRadius: '6px', outline: 'none', resize: 'vertical' }}
          placeholder="Enter system prompt for AI Mentor for this specific subject..."
        ></textarea>
      </div>
    </div>
  );
};
