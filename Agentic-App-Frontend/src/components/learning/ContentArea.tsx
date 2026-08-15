import React from 'react';
import { useNavigate, useLocation } from 'react-router-dom';
import { ChevronLeft, ChevronRight, Maximize, Minimize, ChevronDown } from 'lucide-react';
import { useLearningStore } from '../../store/useLearningStore';
import { EvidenceEngine } from '../../utils/EvidenceEngine';
import { VideoPlayer } from './VideoPlayer';
import { Documentation } from './Documentation';
import { Quiz } from './Quiz';
import { FlashcardWorkspace } from './workspaces/FlashcardWorkspace';
import { DayCompleteScreen } from './completion/DayCompleteScreen';
import { WeekCompleteScreen } from './completion/WeekCompleteScreen';
import { ValueTypeOperationResult } from './diagrams/ValueTypeOperationResult';
import { BaselinePredictionLab } from './diagrams/BaselinePredictionLab';
import { WhatIsAnExpressionFull } from './diagrams/WhatIsAnExpression';
import { CheckoutMiniProjectLab } from './CheckoutMiniProjectLab';
import { CheckoutTestMatrixLab } from './CheckoutTestMatrixLab';
import { CheckoutDataTraceLab } from './CheckoutDataTraceLab';
import { CheckoutDefinitionOfDoneLab } from './CheckoutDefinitionOfDoneLab';
import { Day2InterviewLab } from './Day2InterviewLab';
import { Day2MasteryLab } from './Day2MasteryLab';
import { Day2DebuggingLab } from './Day2DebuggingLab';
import { Day2AIEngineerBridge } from './Day2AIEngineerBridge';
import { Day2CompletionGate } from './Day2CompletionGate';
import { EngineeringPracticeLab } from './EngineeringPracticeLab';

export const ContentArea: React.FC = () => {
  const navigate = useNavigate();
  const location = useLocation();
  const scrollRef = React.useRef<HTMLDivElement>(null);

  const [isFullscreen, setIsFullscreen] = React.useState(false);
  const containerRef = React.useRef<HTMLDivElement>(null);
  const [showScrollHint, setShowScrollHint] = React.useState(false);

  const handleScroll = (e: React.UIEvent<HTMLDivElement>) => {
    if (e.currentTarget.scrollTop > 30) {
      setShowScrollHint(false);
    } else {
      checkScrollable();
    }
  };

  const checkScrollable = React.useCallback(() => {
    if (scrollRef.current) {
      if (scrollRef.current.scrollHeight > scrollRef.current.clientHeight + 20 && scrollRef.current.scrollTop <= 30) {
        setShowScrollHint(true);
      } else {
        setShowScrollHint(false);
      }
    }
  }, []);

  const toggleFullscreen = () => {

    if (!document.fullscreenElement) {
      containerRef.current?.requestFullscreen().catch(err => {
        console.error(`Error attempting to enable fullscreen: ${err.message}`);
      });
    } else {
      document.exitFullscreen();
    }
  };

  React.useEffect(() => {
    const handleFullscreenChange = () => {
      setIsFullscreen(!!document.fullscreenElement);
    };
    document.addEventListener('fullscreenchange', handleFullscreenChange);
    return () => document.removeEventListener('fullscreenchange', handleFullscreenChange);
  }, []);


  const {
    dayData, activeMissionId, activeTaskId,
    setActiveMissionId, setActiveTaskId,
    completedTasks, toggleTaskCompleted, evidence
  } = useLearningStore();

  React.useEffect(() => {
    checkScrollable();
    const timeout = setTimeout(checkScrollable, 1000); // Check after render/animations
    window.addEventListener('resize', checkScrollable);
    return () => {
      clearTimeout(timeout);
      window.removeEventListener('resize', checkScrollable);
    };
  }, [activeTaskId, dayData, checkScrollable]);

  const activeMission = dayData?.missions?.find((m: any) => m.id === activeMissionId);
  const activeTask = activeMission?.tasks?.find((t: any) => t.id === activeTaskId);

  const taskKey = activeTaskId ? `${activeMissionId}_${activeTaskId}` : '';
  const isCompleted = activeTaskId ? (completedTasks[activeTaskId] || completedTasks[taskKey]) : false;

  // Flatten all tasks in order across all missions in dayData for universal bottom navigation
  const allTasksList = React.useMemo(() => {
    if (!dayData?.missions) return [];
    const list: { missionId: string; task: any }[] = [];
    dayData.missions.forEach((mission: any) => {
      mission.tasks?.forEach((task: any) => {
        list.push({ missionId: mission.id, task });
      });
    });
    return list;
  }, [dayData]);

  React.useEffect(() => {
    if (scrollRef.current) {
      scrollRef.current.scrollTop = 0;
    }
  }, [activeTaskId]);

  const validationResult = React.useMemo(() => {
    if (!activeTask) return { success: false, missing: [] };
    const taskKeyInner = activeTaskId ? `${activeMissionId}_${activeTaskId}` : '';
    const isComp = activeTaskId ? (completedTasks[activeTaskId] || completedTasks[taskKeyInner]) : false;
    if (isComp) return { success: true, missing: [] };
    return EvidenceEngine.validateTask(activeTask, evidence);
  }, [activeTask, evidence, completedTasks, activeTaskId, activeMissionId]);

  const isRequirementsMet = validationResult.success;

  // Find current task index in curriculum
  if (!dayData) return <div style={{ padding: '20px', color: '#fff' }}>Loading curriculum...</div>;
  const currentTaskIndex = allTasksList.findIndex(
    (item) => item.missionId === activeMissionId && item.task.id === activeTaskId
  );

  const handleNextTopic = () => {
    // Only require evidence if we're completing a new task
    if (!isCompleted && activeTask) {
      toggleTaskCompleted(activeTaskId || taskKey, 20); // Give 20 XP
    }

    if (currentTaskIndex >= 0 && currentTaskIndex < allTasksList.length - 1) {
      const nextItem = allTasksList[currentTaskIndex + 1];
      setActiveMissionId(nextItem.missionId);
      setActiveTaskId(nextItem.task.id);
    } else if (currentTaskIndex === allTasksList.length - 1) {
      const searchParams = new URLSearchParams(location.search);
      const currentDay = searchParams.get('day') || 'day001';
      useLearningStore.getState().markDayCompleted(currentDay);
      
      const dayMatch = currentDay.match(/\d+/);
      const dayNum = dayMatch ? parseInt(dayMatch[0], 10) : NaN;
      if (!isNaN(dayNum)) {
        const nextDay = `day${String(dayNum + 1).padStart(3, '0')}`;
        searchParams.set('day', nextDay);
        // Force navigation to ensure the app state resets completely for the new day
        window.location.href = `${location.pathname}?${searchParams.toString()}`;
      }
    }
  };

  const handlePrevTopic = () => {
    if (currentTaskIndex > 0) {
      const prevItem = allTasksList[currentTaskIndex - 1];
      setActiveMissionId(prevItem.missionId);
      setActiveTaskId(prevItem.task.id);
    }
  };

  if (!activeTask) {
    return (
      <div style={{ flex: 1, display: 'flex', flexDirection: 'column', gap: '15px', minWidth: 0 }}>
        <div style={{ flex: 1, display: 'flex', alignItems: 'center', justifyContent: 'center', background: '#12121a', borderRadius: '12px', border: '1px solid rgba(255,255,255,0.05)', color: '#71717a' }}>
          Select a task from the sidebar to begin
        </div>
      </div>
    );
  }

  const isFlashcardTask = activeTask.type === 'flashcard' ||
    (activeTask.title || '').toLowerCase().includes('spaced repetition') ||
    (activeTask.title || '').toLowerCase().includes('flashcard') ||
    (activeTask.id || '').toLowerCase().includes('flashcard');

  const titleLower = (activeTask.title || activeTask.id || '').toLowerCase();
  const isDayComplete = titleLower.includes('mission complete') && dayData?.id !== 'day_007';
  const isWeekComplete = titleLower.includes('mission complete') && dayData?.id === 'day_007';

  const currentDay = new URLSearchParams(location.search).get('day') || 'day001';
  const dayNum = parseInt(currentDay.replace('day', ''));
  const nextDayNum = !isNaN(dayNum) ? dayNum + 1 : 2;
  const isLastTask = currentTaskIndex === allTasksList.length - 1;
  const isNonCodeTask = activeTask && activeTask.type !== 'code';

  const getButtonText = () => {
    if (isLastTask) {
      return (!isCompleted && isNonCodeTask) ? `Complete & Start Day ${nextDayNum}` : `Start Day ${nextDayNum}`;
    }
    return (!isCompleted && isNonCodeTask) ? 'Complete & Continue' : 'Next Topic';
  };

  return (
    <div style={{ flex: 1, display: 'flex', flexDirection: 'column', gap: '15px', minWidth: 0, height: '100%', maxHeight: '100%', minHeight: 0, overflow: 'hidden' }}>
      <div ref={containerRef} style={{ 
        flex: 1, 
        display: 'flex', 
        flexDirection: 'column', 
        background: 'linear-gradient(180deg, #0A0D18 0%, #070912 30%, #070912 70%, #05060B 100%)', 
        borderRadius: '14px', 
        border: '1px solid rgba(255,255,255,0.07)', 
        overflow: 'hidden', 
        boxShadow: '0 8px 32px rgba(0,0,0,0.4)', 
        height: '100%', 
        maxHeight: '100%', 
        minHeight: 0, 
        position: 'relative' 
      }}>
        {/* Subtle Ambient Light (TOP CENTER) */}
        <div style={{
          position: 'absolute',
          top: 0,
          left: '50%',
          transform: 'translateX(-50%)',
          width: '100%',
          maxWidth: '1000px',
          height: '600px',
          background: 'radial-gradient(ellipse at 50% 0%, rgba(124, 58, 237, 0.10), transparent 55%)',
          pointerEvents: 'none',
          zIndex: 0
        }} />
        <button
          onClick={toggleFullscreen}
          style={{
            position: 'absolute',
            top: '20px',
            right: '20px',
            zIndex: 1000,
            background: 'rgba(0,0,0,0.5)',
            border: '1px solid rgba(255,255,255,0.1)',
            borderRadius: '8px',
            padding: '8px',
            color: '#94a3b8',
            cursor: 'pointer',
            display: 'flex',
            alignItems: 'center',
            justifyContent: 'center',
            transition: 'all 0.2s'
          }}
          onMouseEnter={(e) => { e.currentTarget.style.color = '#fff'; e.currentTarget.style.background = 'rgba(255,255,255,0.1)'; }}
          onMouseLeave={(e) => { e.currentTarget.style.color = '#94a3b8'; e.currentTarget.style.background = 'rgba(0,0,0,0.5)'; }}
          title={isFullscreen ? "Exit Fullscreen" : "Enter Fullscreen"}
        >
          {isFullscreen ? <Minimize size={18} /> : <Maximize size={18} />}
        </button>




        {/* Main Content Area Container with Scrollability */}
        <div className="content-scroll-container" onScroll={handleScroll} ref={scrollRef} style={{ flex: 1, display: 'flex', flexDirection: 'column', overflowY: 'auto', minHeight: 0, background: 'transparent', paddingBottom: '80px' }}>
          <div style={{ zoom: 0.8, flex: 1, display: 'flex', flexDirection: 'column' }}>
          {isWeekComplete ? (
            <WeekCompleteScreen />
          ) : isDayComplete ? (
            <DayCompleteScreen />
          ) : isFlashcardTask ? (
            <FlashcardWorkspace />
          ) : activeTask.type === 'video' ? (
            <VideoPlayer activeTask={activeTask} />
          ) : activeTask.id === '08_1' ? (
            <CheckoutMiniProjectLab />
          ) : activeTask.id === '08_2' ? (
            <CheckoutTestMatrixLab />
          ) : activeTask.id === '08_3' ? (
            <CheckoutDataTraceLab />
          ) : activeTask.id === '08_4' ? (
            <CheckoutDefinitionOfDoneLab />
          ) : activeTask.id === '09_2' ? (
            <Day2InterviewLab />
          ) : activeTask.id === '09_3' ? (
            <Day2MasteryLab />
          ) : activeTask.id === '09_4' ? (
            <Day2DebuggingLab />
          ) : activeTask.id === '09_5' ? (
            <Day2AIEngineerBridge />
          ) : activeTask.id === '09_6' ? (
            <Day2CompletionGate />
          ) : activeTask.type === 'practice_lab' ? (
            <EngineeringPracticeLab taskConfig={activeTask.practice_config} />
          ) : activeTask.type === 'practice' || activeTask.questions ? (
            <div style={{ padding: '24px 36px' }}>
              {activeTask.type !== 'quiz' && <Documentation activeTask={activeTask} />}
              {/* <Quiz questions={activeTask.questions} /> */}
            </div>
          ) : (
            <Documentation activeTask={activeTask} />
          )}
          </div>
        </div>



        {/* Universal Fixed Bottom Navigation Footer Bar (Pin Fixed at Bottom of Card) */}
        <div style={{
          padding: '8px 24px',
          borderTop: 'none',
          background: 'transparent',
          display: 'flex',
          justifyContent: 'space-between',
          alignItems: 'center',
          position: 'absolute',
          bottom: '10px',
          left: 0,
          right: 0,
          zIndex: 50,
          pointerEvents: 'none'
        }}>
          <button
            onClick={handlePrevTopic}
            disabled={currentTaskIndex <= 0}
            style={{
              pointerEvents: 'auto',
              background: 'rgba(255,255,255,0.06)',
              border: '1px solid rgba(255,255,255,0.14)',
              color: currentTaskIndex > 0 ? '#f1f5f9' : '#64748b',
              display: 'flex',
              alignItems: 'center',
              gap: '6px',
              cursor: currentTaskIndex > 0 ? 'pointer' : 'not-allowed',
              fontSize: '0.75rem',
              fontWeight: 700,
              padding: '6px 12px',
              borderRadius: '8px',
              transition: 'all 0.2s ease',
              opacity: currentTaskIndex > 0 ? 1 : 0.4
            }}
            onMouseEnter={(e) => { if (currentTaskIndex > 0) e.currentTarget.style.background = 'rgba(255,255,255,0.12)'; }}
            onMouseLeave={(e) => { if (currentTaskIndex > 0) e.currentTarget.style.background = 'rgba(255,255,255,0.06)'; }}
          >
            <ChevronLeft size={14} /> Previous Topic
          </button>

          <button
            onClick={handleNextTopic}
            style={{
              pointerEvents: 'auto',
              background: 'linear-gradient(135deg, #a855f7 0%, #7e22ce 100%)',
              border: 'none',
              color: '#ffffff',
              display: 'flex',
              alignItems: 'center',
              gap: '6px',
              cursor: 'pointer',
              fontSize: '0.75rem',
              fontWeight: 800,
              padding: '6px 14px',
              borderRadius: '8px',
              boxShadow: '0 1px 3px rgba(0,0,0,0.1)',
              transition: 'all 0.2s ease',
              opacity: 1
            }}
            onMouseEnter={(e) => { e.currentTarget.style.transform = 'translateY(-1px)'; e.currentTarget.style.boxShadow = '0 2px 5px rgba(0,0,0,0.2)'; }}
            onMouseLeave={(e) => { e.currentTarget.style.transform = 'translateY(0)'; e.currentTarget.style.boxShadow = '0 2px 5px rgba(0,0,0,0.2)'; }}
          >
            {getButtonText()} <ChevronRight size={14} />
          </button>
        </div>
      </div>
    </div>
  );
};
