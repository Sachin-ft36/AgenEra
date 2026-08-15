import { useEffect } from 'react';
import { HeaderPortal } from '../components/HeaderPortal';
import { useRoadmapStore } from '../store/useRoadmapStore';
import { RoadmapStats } from '../components/roadmap/RoadmapStats';
import { RoadmapHero } from '../components/roadmap/RoadmapHero';
import { NorthStar } from '../components/roadmap/NorthStar';
import { RoadmapTimeline } from '../components/roadmap/RoadmapTimeline';
import { SkillGraph } from '../components/roadmap/SkillGraph';
import { ProjectJourney } from '../components/roadmap/ProjectJourney';
import { EngineeringHabits } from '../components/roadmap/EngineeringHabits';
import { InterviewTrack } from '../components/roadmap/InterviewTrack';
import { FinalDestination } from '../components/roadmap/FinalDestination';
import { RoadmapLockModal } from '../components/roadmap/RoadmapLockModal';

const RoadmapPage = () => {
  const { loadRoadmapData } = useRoadmapStore();

  useEffect(() => {
    loadRoadmapData();
  }, [loadRoadmapData]);

  return (
    <div style={{ width: '100%', height: '100%', overflowY: 'auto', boxSizing: 'border-box' }}>
      <div style={{ display: 'flex', flexDirection: 'column', gap: '20px', padding: '20px 30px 40px 30px', minHeight: 'max-content' }}>
        <HeaderPortal>
        <div>
          <h1 style={{ fontSize: '1.25rem', color: '#ffffff', margin: '0 0 4px 0', fontWeight: '800', letterSpacing: '0.5px' }}>
            Roadmap
          </h1>
          <p style={{ color: '#94a3b8', fontSize: '0.75rem', margin: 0, fontWeight: '600' }}>Follow a structured path, track progress, and master skills.</p>
        </div>
      </HeaderPortal>

      {/* 1. PAGE HERO */}
      <RoadmapHero />

      {/* 2. TOP STATISTICS */}
      <RoadmapStats />
      {/* TIMELINE */}
      <RoadmapTimeline />

      <div style={{ marginTop: '60px', display: 'flex', flexDirection: 'column', gap: '20px' }}>
        <SkillGraph />
        <div style={{ display: 'grid', gridTemplateColumns: 'repeat(auto-fit, minmax(300px, 1fr))', gap: '20px' }}>
          <ProjectJourney />
          <div style={{ display: 'flex', flexDirection: 'column', gap: '20px' }}>
            <EngineeringHabits />
            <InterviewTrack />
          </div>
        </div>
      </div>

      <RoadmapLockModal />
      </div>
    </div>
  );
};

export default RoadmapPage;
