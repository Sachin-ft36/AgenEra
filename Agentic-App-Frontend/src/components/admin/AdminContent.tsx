import React from 'react';
import { Plus } from 'lucide-react';
import { useAdminStore } from '../../store/useAdminStore';
import { SubjectEditor } from './SubjectEditor';

export const AdminContent: React.FC = () => {
  const { curriculum, activeMonthIdx, activeWeekIdx, activeDayIdx, activeSubjectIdx, setActiveSubjectIdx, addSubject } = useAdminStore();

  const activeDay = curriculum.months[activeMonthIdx]?.weeks[activeWeekIdx]?.days[activeDayIdx];
  const activeSubject = activeSubjectIdx !== null ? activeDay?.subjects[activeSubjectIdx] : null;

  if (!activeDay) {
    return (
      <div style={{ flex: 1, padding: '30px', display: 'flex', alignItems: 'center', justifyContent: 'center', color: 'var(--text-muted)' }}>
        Select a Day from the left sidebar to edit its curriculum.
      </div>
    );
  }

  return (
    <div style={{ flex: 1, padding: '30px', overflowY: 'auto' }}>
      <h1 style={{ fontSize: '1.8rem', marginBottom: '5px' }}>Day {activeDay.dayNumber}: {activeDay.mission}</h1>
      <p style={{ color: 'var(--text-muted)', marginBottom: '30px' }}>Select a subject below to edit its curriculum data.</p>
      
      <div style={{ display: 'flex', gap: '15px', marginBottom: '20px', overflowX: 'auto', paddingBottom: '10px' }}>
        {activeDay.subjects.map((subj, idx) => (
          <div 
            key={subj.id}
            onClick={() => setActiveSubjectIdx(idx)}
            style={{
              padding: '10px 20px',
              background: activeSubjectIdx === idx ? 'var(--accent-color)' : 'var(--bg-card)',
              border: '1px solid var(--border-color)',
              borderRadius: '8px',
              cursor: 'pointer',
              display: 'flex',
              alignItems: 'center',
              gap: '8px',
              minWidth: '120px',
              justifyContent: 'center'
            }}
          >
            <span>{subj.icon}</span> <span style={{ fontWeight: 'bold' }}>{subj.title}</span>
          </div>
        ))}
        <div 
          onClick={addSubject}
          style={{
            padding: '10px 20px',
            background: 'transparent',
            border: '1px dashed var(--text-muted)',
            color: 'var(--text-muted)',
            borderRadius: '8px',
            cursor: 'pointer',
            display: 'flex',
            alignItems: 'center',
            gap: '8px',
            minWidth: '120px',
            justifyContent: 'center'
          }}
        >
          <Plus size={16} /> Add Subject
        </div>
      </div>

      {activeSubject && (
        <SubjectEditor activeSubject={activeSubject} />
      )}
    </div>
  );
};
