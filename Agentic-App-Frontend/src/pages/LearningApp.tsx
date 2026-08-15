import { useEffect } from 'react';
import { useSearchParams } from 'react-router-dom';
import { ChevronDown } from 'lucide-react';
import { resolveDay } from '../services/curriculumService';
import { useLearningStore } from '../store/useLearningStore';

// Components
import { Header } from '../components/learning/Header';
import { Sidebar } from '../components/learning/Sidebar';
import { ContentArea } from '../components/learning/ContentArea';
import { IDE } from '../components/learning/IDE';
import { SQLWorkspace } from '../components/learning/workspaces/SQLWorkspace';
import { ProjectSidebar } from '../components/learning/ProjectSidebar';
import { ProjectBriefView } from '../components/learning/ProjectBriefView';
import { WorkspaceSwitcher } from '../components/learning/workspaces/WorkspaceSwitcher';
import '../index.css';

const LearningApp = () => {
  const [searchParams] = useSearchParams();
  const monthId = searchParams.get('month') || 'month01';
  const weekId = searchParams.get('week') || 'week01';
  const dayId = searchParams.get('day') || 'day001';
  const subjectId = searchParams.get('subject') || 'python';

  const {
    loading, setLoading,
    dayData, setDayData,
    errorMsg, setErrorMsg,
    activeMissionId, setActiveMissionId, activeTaskId, setActiveTaskId, setOpenMissions,
    setFiles, setActiveFileIndex,
    isHeaderVisible, setIsHeaderVisible
  } = useLearningStore();

  const aiPanelOpen = true;

  useEffect(() => {
    localStorage.setItem('last_active_day', dayId);

    const fetchData = async () => {
      setLoading(true);
      setErrorMsg(null);
      try {
        const { dayData: newDayData, exercises: newExercises } = await resolveDay(monthId, weekId, dayId, subjectId);
        
        setDayData(newDayData);

        if (newDayData?.missions?.length > 0) {
          let targetMission = newDayData.missions.find((m: any) => 
            m.icon === subjectId || (subjectId === 'sql' && m.icon === 'database')
          );
          if (!targetMission) {
             targetMission = newDayData.missions[0];
          }
          const store = useLearningStore.getState();
          const savedMissionId = store.activeMissionId;
          const savedTaskId = store.activeTaskId;
          
          let foundMission = false;
          if (savedMissionId && savedTaskId) {
            const m = newDayData.missions.find((m: any) => m.id === savedMissionId);
            if (m && m.tasks?.some((t: any) => t.id === savedTaskId)) {
              foundMission = true;
            }
          }
          
          if (!foundMission) {
            setActiveMissionId(targetMission.id);
            setActiveTaskId(targetMission.tasks?.[0]?.id);
            setOpenMissions({ [targetMission.id]: true });
          } else {
            setOpenMissions({ [savedMissionId as string]: true });
          }
        }

        // Removed hard reset of setFiles so that previous day's files persist in the workspace.

      } catch (error: any) {
        console.error("Failed to load curriculum references", error);
        setErrorMsg(error.toString() + "\n" + (error.stack || ""));
        setDayData(null);
      } finally {
        setLoading(false);
      }
    };

    fetchData();
  }, [dayId, subjectId]);

  if (loading) {
    return <div style={{ display: 'flex', height: '100%', alignItems: 'center', justifyContent: 'center', color: '#fff', background: '#000000' }}>Resolving References...</div>;
  }
  
  if (errorMsg) {
    return <div style={{ display: 'flex', height: '100%', alignItems: 'center', justifyContent: 'center', color: '#ef4444', whiteSpace: 'pre-wrap', background: '#000000' }}>ERROR: {errorMsg}</div>;
  }

  if (!dayData || !dayData.missions?.length) {
    return <div style={{ display: 'flex', height: '100%', alignItems: 'center', justifyContent: 'center', color: '#fff', background: '#000000' }}>No content available for {subjectId.toUpperCase()} on {dayId.replace('day', 'Day ')}.</div>;
  }

  return (
    <div style={{ height: '100%', display: 'flex', flexDirection: 'column', background: '#000000', color: '#e4e4e7', fontFamily: 'Inter, sans-serif', overflow: 'hidden', position: 'relative' }}>

      {/* Top Header */}
      {isHeaderVisible ? (
        <Header />
      ) : (
        <div
          onClick={() => setIsHeaderVisible(true)}
          style={{ position: 'absolute', top: 10, left: 10, cursor: 'pointer', zIndex: 100, padding: '6px', display: 'flex', alignItems: 'center', justifyContent: 'center', background: 'rgba(255,255,255,0.1)', borderRadius: '8px', backdropFilter: 'blur(5px)' }}
        >
          <ChevronDown size={16} color="#fff" />
        </div>
      )}

        {/* Main Content Area */}
        <div style={{ display: 'flex', flex: 1, overflow: 'hidden', padding: '10px', gap: '10px', background: '#000000' }}>

          {/* LEFT COLUMN: MISSIONS SIDEBAR */}
          <Sidebar />

          {activeMissionId === 'project_mission' ? (
            activeTaskId === '01' ? (
              <ProjectBriefView />
            ) : (
              <>
                {/* MIDDLE COLUMN: PROJECT DETAILS */}
                <ProjectSidebar />

                {/* RIGHT COLUMN: CODE EDITOR OR SQL STUDIO */}
                {(() => {
                  const dayIdParam = dayData?.id || (typeof window !== 'undefined' ? new URLSearchParams(window.location.search).get('day') : '') || 'day003';
                  let activeDayKey = dayIdParam.toLowerCase().replace(/[^a-z0-9]/g, '');
                  const dayMatch = activeDayKey.match(/^day(\d+)$/);
                  if (dayMatch) {
                    activeDayKey = `day${dayMatch[1].padStart(3, '0')}`;
                  }
                  
                  if (activeDayKey === 'day006') {
                    // Render SQL Studio for SQL based projects
                    return <SQLWorkspace />;
                  }
                  
                  return <IDE />;
                })()}
              </>
            )
          ) : (
            <>
              {/* MIDDLE COLUMN: CONTENT AREA — full width when AI closed, shrinks when open */}
              <div style={{
                flex: aiPanelOpen ? '1 1 55%' : '1 1 100%',
                display: 'flex',
                flexDirection: 'column',
                minWidth: 0,
                height: '100%',
                maxHeight: '100%',
                minHeight: 0,
                overflow: 'hidden',
                transition: 'flex 0.3s ease',
              }}>
                <ContentArea />
              </div>

              {/* RIGHT COLUMN: AI Workspace — only when open */}
              {aiPanelOpen && (
                <div style={{
                  flex: '0 0 45%',
                  display: 'flex',
                  flexDirection: 'column',
                  minWidth: 0,
                  height: '100%',
                  maxHeight: '100%',
                  minHeight: 0,
                  overflow: 'hidden',
                }}>
                  <WorkspaceSwitcher />
                </div>
              )}
            </>
          )}

        </div>

    </div>
  );
};

export default LearningApp;
