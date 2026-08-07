import React from 'react';
import { useLearningStore } from '../../store/useLearningStore';
import { VideoPlayer } from './VideoPlayer';
import { Documentation } from './Documentation';
import { Quiz } from './Quiz';

export const ContentArea: React.FC = () => {
  const { dayData, activeMissionId, activeTaskId } = useLearningStore();

  const activeMission = dayData?.missions?.find((m: any) => m.id === activeMissionId);
  const activeTask = activeMission?.tasks?.find((t: any) => t.id === activeTaskId);

  if (!activeTask) {
    return (
      <div style={{ flex: 1, display: 'flex', flexDirection: 'column', gap: '15px', minWidth: '400px' }}>
        <div style={{ flex: 1, display: 'flex', alignItems: 'center', justifyContent: 'center', background: '#12121a', borderRadius: '12px', border: '1px solid rgba(255,255,255,0.05)', color: '#71717a' }}>
          Select a task from the sidebar to begin
        </div>
      </div>
    );
  }

  return (
    <div style={{ flex: 1, display: 'flex', flexDirection: 'column', gap: '15px', minWidth: '400px' }}>
      <div style={{ flex: 1, display: 'flex', flexDirection: 'column', background: '#12121a', borderRadius: '12px', border: '1px solid rgba(255,255,255,0.05)', overflow: 'hidden' }}>
        
        <div style={{ padding: '20px', display: 'flex', justifyContent: 'space-between', alignItems: 'flex-start', borderBottom: '1px solid rgba(255,255,255,0.05)' }}>
          <div style={{ display: 'flex', flexDirection: 'column', gap: '8px' }}>
            <span style={{ color: '#a1a1aa', fontSize: '0.75rem', fontWeight: 500 }}>{activeMission?.title}</span>
            <div style={{ display: 'flex', alignItems: 'center', gap: '12px' }}>
              <span style={{ fontSize: '1.2rem', fontWeight: 700, color: '#fff' }}>{activeTask.title}</span>
              {activeTask.type && (
                <div style={{ padding: '2px 8px', background: 'rgba(168, 85, 247, 0.15)', color: '#d8b4fe', borderRadius: '10px', fontSize: '0.65rem', fontWeight: 600 }}>
                  {activeTask.type.toUpperCase()}
                </div>
              )}
            </div>
          </div>
          <button style={{ background: 'transparent', border: '1px solid rgba(16, 185, 129, 0.5)', color: '#10b981', padding: '8px 16px', borderRadius: '8px', fontSize: '0.8rem', fontWeight: 600, cursor: 'pointer', transition: 'background 0.2s' }} onMouseEnter={(e) => e.currentTarget.style.background = 'rgba(16, 185, 129, 0.1)'} onMouseLeave={(e) => e.currentTarget.style.background = 'transparent'}>
             Mark as Completed
          </button>
        </div>

        <div style={{ flex: 1, display: 'flex', flexDirection: 'column', overflow: 'hidden' }}>
          {activeTask.type === 'video' ? (
            <VideoPlayer activeTask={activeTask} />
          ) : activeTask.type === 'practice' || activeTask.questions ? (
            <div style={{ flex: 1, overflowY: 'auto', padding: '40px' }}>
              {activeTask.type !== 'quiz' && <Documentation activeTask={activeTask} />}
              {activeTask.questions && <Quiz questions={activeTask.questions} />}
            </div>
          ) : (
            <Documentation activeTask={activeTask} />
          )}
        </div>

      </div>
    </div>
  );
};
