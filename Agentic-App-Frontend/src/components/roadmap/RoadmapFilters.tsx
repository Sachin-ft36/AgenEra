import React from 'react';
import { useRoadmapStore } from '../../store/useRoadmapStore';
import type { RoadmapFilter } from '../../store/useRoadmapStore';

const filters: RoadmapFilter[] = [
  'ALL', 'CURRENT', 'COMPLETED', 'UPCOMING', 'PROJECTS', 'MASTERY GATES', 'INTERVIEW'
];

export const RoadmapFilters: React.FC = () => {
  const { activeFilter, setActiveFilter } = useRoadmapStore();

  return (
    <div style={{ display: 'flex', gap: '10px', flexWrap: 'wrap', marginBottom: '16px', justifyContent: 'center' }}>
      {filters.map(filter => {
        const isActive = activeFilter === filter;
        return (
          <button
            key={filter}
            onClick={() => setActiveFilter(filter)}
            style={{
              background: isActive ? '#a855f7' : '#1e293b',
              color: isActive ? '#fff' : '#94a3b8',
              border: isActive ? '1px solid #c084fc' : '1px solid #334155',
              padding: '8px 20px',
              borderRadius: '24px',
              fontSize: '0.85rem',
              fontWeight: 700,
              cursor: 'pointer',
              transition: 'all 0.2s'
            }}
          >
            {filter}
          </button>
        );
      })}
    </div>
  );
};
