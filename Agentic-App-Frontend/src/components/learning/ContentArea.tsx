import React from 'react';
import { ChevronLeft, ChevronRight } from 'lucide-react';
import { useLearningStore } from '../../store/useLearningStore';
import { VideoPlayer } from './VideoPlayer';
import { Documentation } from './Documentation';
import { Quiz } from './Quiz';
import { FlashcardWorkspace } from './workspaces/FlashcardWorkspace';

export const ContentArea: React.FC = () => {
  const { 
    dayData, activeMissionId, activeTaskId, 
    setActiveMissionId, setActiveTaskId, 
    completedTasks, toggleTaskCompleted 
  } = useLearningStore();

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

  // Find current task index in curriculum
  const currentTaskIndex = allTasksList.findIndex(
    (item) => item.missionId === activeMissionId && item.task.id === activeTaskId
  );

  const handleNextTopic = () => {
    if (currentTaskIndex >= 0 && currentTaskIndex < allTasksList.length - 1) {
      const nextItem = allTasksList[currentTaskIndex + 1];
      setActiveMissionId(nextItem.missionId);
      setActiveTaskId(nextItem.task.id);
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

  return (
    <div style={{ flex: 1, display: 'flex', flexDirection: 'column', gap: '15px', minWidth: 0, height: '100%', maxHeight: '100%', minHeight: 0, overflow: 'hidden' }}>
      <div style={{ flex: 1, display: 'flex', flexDirection: 'column', background: '#0a0d16', borderRadius: '14px', border: '1px solid rgba(255,255,255,0.07)', overflow: 'hidden', boxShadow: '0 8px 32px rgba(0,0,0,0.4)', height: '100%', maxHeight: '100%', minHeight: 0 }}>
        
        {/* Professional Header Bar */}
        <div style={{ padding: '12px 20px', display: 'flex', justifyContent: 'space-between', alignItems: 'center', borderBottom: '1px solid rgba(255,255,255,0.06)', background: 'linear-gradient(180deg, #121625 0%, #0d111c 100%)' }}>
          <div style={{ display: 'flex', alignItems: 'center', gap: '12px' }}>
            <span style={{ color: '#94a3b8', fontSize: '0.82rem', fontWeight: 600 }}>{activeMission?.title}</span>
            <span style={{ color: 'rgba(255,255,255,0.2)', fontSize: '0.9rem' }}>•</span>
            <span style={{ fontSize: '1.1rem', fontWeight: 800, color: '#f8fafc', letterSpacing: '-0.3px' }}>
              {activeTask.title ? activeTask.title.replace(/^[\s\.\-—:_0-9️⃣🔟1️⃣2️⃣3️⃣4️⃣5️⃣6️⃣7️⃣8️⃣9️⃣⭐🚀⚡🎯💡✨🔥🏆📌📚⚙️🛠️\u{1F300}-\u{1F9FF}\u{1F600}-\u{1F64F}\u{1F680}-\u{1F6FF}\u{2600}-\u{26FF}\u{2700}-\u{27BF}]+/gu, '').replace(/^.*?️⃣\s*/u, '').replace(/\s*⭐$/g, '').trim() : ''}
            </span>
            {activeTask.type && (
              <div style={{ padding: '3px 10px', background: 'rgba(168, 85, 247, 0.15)', color: '#c084fc', border: '1px solid rgba(168, 85, 247, 0.3)', borderRadius: '12px', fontSize: '0.68rem', fontWeight: 800, letterSpacing: '0.5px' }}>
                {activeTask.type.toUpperCase()}
              </div>
            )}
          </div>

          <button 
            onClick={() => {
              if (activeTaskId) {
                toggleTaskCompleted(activeTaskId, 50);
              }
            }}
            style={{ 
              background: isCompleted ? 'rgba(34, 197, 94, 0.25)' : 'rgba(16, 185, 129, 0.1)', 
              border: isCompleted ? '1px solid #22c55e' : '1px solid rgba(16, 185, 129, 0.35)', 
              color: isCompleted ? '#4ade80' : '#34d399', 
              padding: '6px 16px', 
              borderRadius: '8px', 
              fontSize: '0.8rem', 
              fontWeight: 800, 
              cursor: 'pointer', 
              transition: 'all 0.2s ease',
              display: 'flex',
              alignItems: 'center',
              gap: '6px'
            }} 
            onMouseEnter={(e) => { if (!isCompleted) e.currentTarget.style.background = 'rgba(16, 185, 129, 0.2)'; e.currentTarget.style.transform = 'translateY(-1px)'; }} 
            onMouseLeave={(e) => { if (!isCompleted) e.currentTarget.style.background = 'rgba(16, 185, 129, 0.1)'; e.currentTarget.style.transform = 'translateY(0)'; }}
          >
             {isCompleted ? '✓ Completed (+50 XP)' : '✓ Mark as Completed'}
          </button>
        </div>

        {/* Main Content Area Container with Scrollability */}
        <div style={{ flex: 1, display: 'flex', flexDirection: 'column', overflowY: 'auto', minHeight: 0 }}>
          {isFlashcardTask ? (
            <FlashcardWorkspace />
          ) : activeTask.type === 'video' ? (
            <VideoPlayer activeTask={activeTask} />
          ) : activeTask.type === 'practice' || activeTask.questions ? (
            <div style={{ padding: '24px 36px' }}>
              {activeTask.type !== 'quiz' && <Documentation activeTask={activeTask} />}
              {activeTask.questions && <Quiz questions={activeTask.questions} />}
            </div>
          ) : (
            <Documentation activeTask={activeTask} />
          )}
        </div>

        {/* Universal Fixed Bottom Navigation Footer Bar (Pin Fixed at Bottom of Card) */}
        <div style={{ 
          padding: '14px 24px', 
          borderTop: '1px solid rgba(255,255,255,0.08)', 
          background: '#0a0d16', 
          display: 'flex', 
          justifyContent: 'space-between', 
          alignItems: 'center',
          flexShrink: 0,
          position: 'sticky',
          bottom: 0,
          zIndex: 50
        }}>
          <button 
            onClick={handlePrevTopic} 
            disabled={currentTaskIndex <= 0}
            style={{ 
              background: 'rgba(255,255,255,0.06)', 
              border: '1px solid rgba(255,255,255,0.14)', 
              color: currentTaskIndex > 0 ? '#f1f5f9' : '#64748b', 
              display: 'flex', 
              alignItems: 'center', 
              gap: '8px', 
              cursor: currentTaskIndex > 0 ? 'pointer' : 'not-allowed', 
              fontSize: '0.92rem', 
              fontWeight: 700, 
              padding: '11px 24px', 
              borderRadius: '10px', 
              transition: 'all 0.2s ease',
              opacity: currentTaskIndex > 0 ? 1 : 0.4
            }} 
            onMouseEnter={(e) => { if (currentTaskIndex > 0) e.currentTarget.style.background = 'rgba(255,255,255,0.12)'; }}
            onMouseLeave={(e) => { if (currentTaskIndex > 0) e.currentTarget.style.background = 'rgba(255,255,255,0.06)'; }}
          >
            <ChevronLeft size={18} /> Previous Topic
          </button>

          <button 
            onClick={handleNextTopic} 
            disabled={currentTaskIndex >= allTasksList.length - 1}
            style={{ 
              background: 'linear-gradient(135deg, #a855f7 0%, #7e22ce 100%)', 
              border: 'none', 
              color: '#ffffff', 
              display: 'flex', 
              alignItems: 'center', 
              gap: '8px', 
              cursor: currentTaskIndex < allTasksList.length - 1 ? 'pointer' : 'not-allowed', 
              fontSize: '0.95rem', 
              fontWeight: 800, 
              padding: '11px 26px', 
              borderRadius: '10px', 
              boxShadow: '0 4px 18px rgba(168, 85, 247, 0.55)',
              transition: 'all 0.2s ease',
              opacity: currentTaskIndex < allTasksList.length - 1 ? 1 : 0.4
            }} 
            onMouseEnter={(e) => { if (currentTaskIndex < allTasksList.length - 1) { e.currentTarget.style.transform = 'translateY(-1px)'; e.currentTarget.style.boxShadow = '0 6px 22px rgba(168, 85, 247, 0.75)'; } }}
            onMouseLeave={(e) => { if (currentTaskIndex < allTasksList.length - 1) { e.currentTarget.style.transform = 'translateY(0)'; e.currentTarget.style.boxShadow = '0 4px 18px rgba(168, 85, 247, 0.55)'; } }}
          >
            Next Topic <ChevronRight size={18} />
          </button>
        </div>

      </div>
    </div>
  );
};
