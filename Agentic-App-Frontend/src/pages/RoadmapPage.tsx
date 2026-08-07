import { useEffect } from 'react';
import { HeaderPortal } from '../components/HeaderPortal';
import { Database, BrainCircuit, Bot, Rocket } from 'lucide-react';

import { useRoadmapStore } from '../store/useRoadmapStore';
import { RoadmapStats } from '../components/roadmap/RoadmapStats';
import { ActivePhaseCard } from '../components/roadmap/ActivePhaseCard';
import { UpcomingPhaseCard } from '../components/roadmap/UpcomingPhaseCard';
import { RoadmapLockModal } from '../components/roadmap/RoadmapLockModal';

const RoadmapPage = () => {
  const { loadRoadmapData } = useRoadmapStore();

  useEffect(() => {
    loadRoadmapData();
  }, [loadRoadmapData]);

  return (
    <div style={{ display: 'flex', flexDirection: 'column', gap: '20px', padding: '0 20px 20px 20px' }}>
      <HeaderPortal>
        <div>
          <h1 style={{ fontSize: '1.25rem', color: '#ffffff', margin: '0 0 4px 0', fontWeight: '800', letterSpacing: '0.5px', textShadow: '0 2px 10px rgba(0,0,0,0.3)' }}>
            Roadmap
          </h1>
          <p style={{ color: '#94a3b8', fontSize: '0.75rem', margin: 0, fontWeight: '600', letterSpacing: '0.3px' }}>Follow a structured path, track progress, and master skills.</p>
        </div>
        <div style={{ display: 'flex', alignItems: 'center', gap: '15px', background: 'rgba(0,0,0,0.2)', padding: '6px 16px', borderRadius: '25px', border: '1px solid rgba(255, 255, 255, 0.05)', boxShadow: '0 4px 15px rgba(0,0,0,0.2)', transition: 'transform 0.2s', cursor: 'pointer' }} onMouseEnter={(e) => e.currentTarget.style.transform = 'translateY(-2px)'} onMouseLeave={(e) => e.currentTarget.style.transform = 'translateY(0)'}>
          <div style={{ display: 'flex', flexDirection: 'column' }}>
            <span style={{ fontSize: '0.8rem', fontWeight: '800', display: 'flex', alignItems: 'center', gap: '6px', color: '#fff' }}>
              <span style={{ color: '#F59E0B', filter: 'drop-shadow(0 0 5px rgba(245,158,11,0.6))' }}>🔥</span> Keep going, Sachin!
            </span>
            <span style={{ fontSize: '0.65rem', color: '#94a3b8', fontWeight: 600 }}>Consistency is the key to mastery.</span>
          </div>
          <div style={{
            width: '28px', height: '28px',
            borderRadius: '50%',
            background: 'conic-gradient(#10B981 75%, rgba(255,255,255,0.1) 0)',
            display: 'flex', alignItems: 'center', justifyContent: 'center',
            boxShadow: '0 0 10px rgba(16, 185, 129, 0.3)'
          }}>
            <div style={{ width: '20px', height: '20px', background: '#0F172A', borderRadius: '50%' }}></div>
          </div>
        </div>
      </HeaderPortal>

      <RoadmapStats />

      <h3 style={{ fontSize: '0.9rem', color: '#fff', margin: '5px 0' }}>Your Roadmap</h3>

      <div style={{ position: 'relative', display: 'flex', flexDirection: 'column', gap: '15px', paddingLeft: '30px' }}>
        <div style={{ position: 'absolute', left: '10px', top: '15px', bottom: '0', width: '2px', background: 'var(--border-color)' }}></div>
        <div style={{ position: 'absolute', left: '10px', top: '15px', height: '30px', width: '2px', background: 'var(--accent-color)' }}></div>

        <ActivePhaseCard />

        <UpcomingPhaseCard
          phaseNum={2}
          title="Phase 2: DSA"
          subtitle="Month 2: Data Structures & Algorithms"
          desc="Master DSA concepts and problem solving using Python."
          icon={<div style={{display: 'flex', gap: '2px'}}><div style={{width: 5, height: 5, borderRadius: '50%', background: '#3B82F6'}}></div><div style={{width: 5, height: 5, borderRadius: '50%', background: '#3B82F6'}}></div></div>}
          iconColor="#3B82F6"
          startsIn="30 days"
          focusAreas={"Arrays, Linked Lists, Stacks\nTrees, Graphs, DP & more"}
        />

        <UpcomingPhaseCard
          phaseNum={3}
          title="Phase 3: Backend"
          subtitle="Month 3: Backend Development"
          desc="Learn backend development with FastAPI, databases and APIs."
          icon={<Database size={18} color="#10B981" />}
          iconColor="#10B981"
          startsIn="60 days"
          focusAreas={"FastAPI, Database, REST API\nAuthentication, Docker"}
        />

        <UpcomingPhaseCard
          phaseNum={4}
          title="Phase 4: AI & Machine Learning"
          subtitle="Month 4: AI & ML"
          desc="Dive into Machine Learning, Deep Learning and AI tools."
          icon={<BrainCircuit size={18} color="#F59E0B" />}
          iconColor="#F59E0B"
          startsIn="90 days"
          focusAreas={"ML Basics, Deep Learning\nNLP, Computer Vision"}
        />

        <UpcomingPhaseCard
          phaseNum={5}
          title="Phase 5: Agentic AI"
          subtitle="Month 5: Agentic AI Development"
          desc="Build intelligent agents with LLMs, LangChain, Autogen and more."
          icon={<Bot size={18} color="#EC4899" />}
          iconColor="#EC4899"
          startsIn="120 days"
          focusAreas={"LLMs, Agents, LangChain\nRAG, Tools & Memory"}
        />

        <UpcomingPhaseCard
          phaseNum={6}
          title="Phase 6: Interview & Projects"
          subtitle="Month 6: Projects & Interview Prep"
          desc="Work on end-to-end projects and prepare for FAANG interviews."
          icon={<Rocket size={18} color="#0EA5E9" />}
          iconColor="#0EA5E9"
          startsIn="150 days"
          focusAreas={"Projects, System Design\nMock Interviews, DSA"}
        />
      </div>

      <RoadmapLockModal />
    </div>
  );
};

export default RoadmapPage;
