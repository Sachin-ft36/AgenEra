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
    setActiveMissionId, setActiveTaskId, setOpenMissions,
    setFiles, setActiveFileIndex,
    isHeaderVisible, setIsHeaderVisible
  } = useLearningStore();

  useEffect(() => {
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
          setActiveMissionId(targetMission.id);
          setActiveTaskId(targetMission.tasks?.[0]?.id);
          setOpenMissions({ [targetMission.id]: true });
        }

        if (newExercises && (newExercises as any).starterCode) {
          setFiles([{ name: 'main.py', code: (newExercises as any).starterCode }]);
        } else {
          setFiles([{ name: 'main.py', code: "# Write your code here" }]);
        }
        setActiveFileIndex(0);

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
    return <div style={{ display: 'flex', height: '100%', alignItems: 'center', justifyContent: 'center', color: '#fff', background: '#0b0f19' }}>Resolving References...</div>;
  }
  
  if (errorMsg) {
    return <div style={{ display: 'flex', height: '100%', alignItems: 'center', justifyContent: 'center', color: '#ef4444', whiteSpace: 'pre-wrap', background: '#0b0f19' }}>ERROR: {errorMsg}</div>;
  }

  if (!dayData || !dayData.missions?.length) {
    return <div style={{ display: 'flex', height: '100%', alignItems: 'center', justifyContent: 'center', color: '#fff', background: '#0b0f19' }}>No content available for {subjectId.toUpperCase()} on {dayId.replace('day', 'Day ')}.</div>;
  }

  return (
    <div style={{ position: 'absolute', top: 0, left: 0, right: 0, bottom: 0, display: 'flex', flexDirection: 'column', background: '#0b0f19', color: '#e4e4e7', zIndex: 10, fontFamily: 'Inter, sans-serif' }}>
      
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

      {/* Main 3-Column Content */}
      <div style={{ display: 'flex', flex: 1, overflow: 'hidden', padding: '15px', gap: '15px', background: '#0b0f19' }}>
         
         {/* LEFT COLUMN: MISSIONS */}
         <Sidebar />

         {/* MIDDLE COLUMN: CONTENT AREA */}
         <ContentArea />

         {/* RIGHT COLUMN: CODE EDITOR */}
         <IDE />

      </div>
    </div>
  );
};

export default LearningApp;
