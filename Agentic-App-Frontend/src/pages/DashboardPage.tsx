import { useEffect } from 'react';
import { useProgressStore } from '../store/useProgressStore';
import { DashboardHeader } from '../components/dashboard/DashboardHeader';
import { DashboardTopMetrics } from '../components/dashboard/DashboardTopMetrics';
import { ContinueLearningHero } from '../components/dashboard/ContinueLearningHero';
import { TodayPlanCard } from '../components/dashboard/TodayPlanCard';
import { SmartNextAction } from '../components/dashboard/SmartNextAction';
import { DashboardJourneySnapshot } from '../components/dashboard/DashboardJourneySnapshot';
import { CurrentPhaseDetails } from '../components/dashboard/CurrentPhaseDetails';
import { DashboardSkillGraph } from '../components/dashboard/DashboardSkillGraph';
import { DashboardHeatmap } from '../components/dashboard/DashboardHeatmap';
import { DashboardWeeklyProgress } from '../components/dashboard/DashboardWeeklyProgress';
import { DashboardProjectProgress, DashboardEngineeringHabits, DashboardInterviewTrack, DashboardDestination } from '../components/dashboard/DashboardWidgets';

const DashboardPage = () => {
  const setMockData = useProgressStore((state) => state.setMockData);

  useEffect(() => {
    // Initialize mock data for the demo
    setMockData();
  }, [setMockData]);

  return (
    <div style={{ display: 'flex', flexDirection: 'column', gap: '12px', padding: '0 20px 15px 20px', height: '100%', overflowY: 'auto', boxSizing: 'border-box' }}>
      <DashboardHeader />
      
      {/* Dashboard Content */}
      <div style={{ display: 'flex', flexDirection: 'column', gap: '12px' }}>
        <DashboardTopMetrics />
        
        {/* Core Action Area (Middle Row) */}
        <div style={{ display: 'grid', gridTemplateColumns: '1fr 2fr 1fr', gap: '16px', marginBottom: '16px', alignItems: 'stretch' }}>
          <TodayPlanCard />
          <ContinueLearningHero />
          <SmartNextAction />
        </div>

        <DashboardJourneySnapshot />

        {/* Phase Details and Weekly Progress */}
        <div style={{ display: 'grid', gridTemplateColumns: '2fr 1fr', gap: '16px', marginBottom: '16px', alignItems: 'stretch' }}>
          <CurrentPhaseDetails />
          <DashboardWeeklyProgress />
        </div>

        {/* Analytics Row */}
        <div style={{ display: 'grid', gridTemplateColumns: '1fr 2fr', gap: '16px', marginBottom: '16px', alignItems: 'stretch' }}>
          <DashboardSkillGraph />
          <DashboardHeatmap />
        </div>

        {/* Widgets Row */}
        <div style={{ display: 'grid', gridTemplateColumns: '1fr 1fr 1fr', gap: '16px', marginBottom: '16px', alignItems: 'stretch' }}>
          <DashboardProjectProgress />
          <DashboardEngineeringHabits />
          <DashboardInterviewTrack />
        </div>

        <DashboardDestination />
      </div>
    </div>
  );
};

export default DashboardPage;
