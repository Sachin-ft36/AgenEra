import React from 'react';
import { useRoadmapStore } from '../../store/useRoadmapStore';
import { PhaseCard } from './PhaseCard';
import { RoadmapFilters } from './RoadmapFilters';

export const RoadmapTimeline: React.FC = () => {
  const { phases, activeFilter } = useRoadmapStore();

  const filteredPhases = phases.filter(phase => {
    if (activeFilter === 'ALL') return true;
    if (activeFilter === 'CURRENT' && phase.status === 'in_progress') return true;
    if (activeFilter === 'COMPLETED' && phase.status === 'completed') return true;
    if (activeFilter === 'UPCOMING' && phase.status === 'locked') return true;
    if (activeFilter === 'PROJECTS' && phase.projects.length > 0) return true;
    if (activeFilter === 'MASTERY GATES' && phase.masteryGate) return true;
    
    // Check if interview track is present in any day
    if (activeFilter === 'INTERVIEW') {
      return phase.weeks.some(w => w.days.some(d => d.interview));
    }
    
    return false;
  });

  return (
    <div style={{ position: 'relative', display: 'flex', flexDirection: 'column' }}>
      <div style={{ marginTop: '30px', marginBottom: '20px' }}>
        <RoadmapFilters />
      </div>

      {/* Main Timeline Line */}
      <div style={{ position: 'absolute', left: '25px', top: '380px', bottom: '0', width: '2px', background: 'rgba(255,255,255,0.05)' }}></div>

      <div style={{ paddingLeft: '56px' }}>
        {filteredPhases.length === 0 ? (
          <div style={{ color: '#94a3b8', fontStyle: 'italic', padding: '20px' }}>No phases match the current filter.</div>
        ) : (
          filteredPhases.map(phase => (
            <PhaseCard key={phase.id} phase={phase} />
          ))
        )}
      </div>
    </div>
  );
};
