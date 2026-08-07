import React from 'react';
import { ChevronDown, ChevronRight, CheckCircle, Timer, Star, Play, BookOpen, Code, Database, BrainCircuit, GitBranch, Rocket, Layers } from 'lucide-react';
import { useLearningStore } from '../../store/useLearningStore';

export const Sidebar: React.FC = () => {
  const { 
    dayData, 
    openMissions, 
    setOpenMissions, 
    activeMissionId, 
    setActiveMissionId,
    activeTaskId,
    setActiveTaskId
  } = useLearningStore();

  return (
    <div style={{ width: '250px', flexShrink: 0, display: 'flex', flexDirection: 'column', gap: '15px' }}>
      
      {/* Missions List */}
      <div style={{ flex: 1, background: '#12121a', borderRadius: '12px', border: '1px solid rgba(255,255,255,0.03)', overflowY: 'auto', display: 'flex', flexDirection: 'column' }}>
        
        {dayData?.missions?.map((mission: any) => {
          const isOpen = openMissions[mission.id];
          return (
            <div key={mission.id} style={{ display: 'flex', flexDirection: 'column', borderBottom: '1px solid rgba(255,255,255,0.02)' }}>
              {/* Mission Header */}
              <div onClick={() => setOpenMissions({...openMissions, [mission.id]: !isOpen})} style={{ padding: '20px 20px 15px 20px', display: 'flex', alignItems: 'center', justifyContent: 'space-between', cursor: 'pointer' }}>
                <div style={{ display: 'flex', alignItems: 'center', gap: '10px' }}>
                  {mission.icon === 'python' && (
                    <svg xmlns="http://www.w3.org/2000/svg" viewBox="0 0 128 128" width="18" height="18">
                      <path fill="#3776AB" d="M63.76 6.36c-28.78 0-27.42 12.5-27.42 12.5l.02 12.82h28.16v4.02H32.22c-20.13 0-24.16 13.91-24.16 27.84s4.25 28.53 23.46 28.53h7.62v-13.4s-.12-15.65 15.42-15.65h28.24s13.43.08 13.43-13.06v-30.1C96.22 6.36 63.76 6.36 63.76 6.36zm-17.1 9.42c2.72 0 4.92 2.21 4.92 4.92 0 2.73-2.2 4.93-4.92 4.93s-4.92-2.2-4.92-4.93c0-2.71 2.2-4.92 4.92-4.92z"/>
                      <path fill="#FFD43B" d="M64.24 121.64c28.78 0 27.42-12.5 27.42-12.5l-.02-12.82H63.48v-4.02h32.3c20.13 0 24.16-13.91 24.16-27.84s-4.25-28.53-23.46-28.53h-7.62v13.4s.12 15.65-15.42 15.65H45.2s-13.43-.08-13.43 13.06v30.1c0 13.5 32.47 13.5 32.47 13.5zm17.1-9.42c-2.72 0-4.92-2.21-4.92-4.92 0-2.73 2.2-4.93 4.92-4.93s4.92 2.2 4.92 4.93c0 2.71-2.2 4.92-4.92 4.92z"/>
                    </svg>
                  )}
                  {mission.icon === 'dsa' && <Layers size={18} color="#a855f7" />}
                  {mission.icon === 'database' && <Database size={18} color="#0ea5e9" />}
                  {mission.icon === 'ai' && <BrainCircuit size={18} color="#10b981" />}
                  {mission.icon === 'git' && <GitBranch size={18} color="#f97316" />}
                  {mission.icon === 'project' && <Rocket size={18} color="#ec4899" />}
                  <span style={{ fontWeight: 600, fontSize: '0.9rem', color: '#fff' }}>{mission.title}</span>
                </div>
                {isOpen ? <ChevronDown size={16} color="#71717a" /> : <ChevronRight size={16} color="#71717a" />}
              </div>
              
              {/* Mission Tasks */}
              {isOpen && (
              <div style={{ display: 'flex', flexDirection: 'column' }}>
                {mission.tasks?.map((task: any) => {
                  const isActive = activeMissionId === mission.id && activeTaskId === task.id;
                  return (
                    <div key={task.id} 
                    onClick={() => {
                      setActiveMissionId(mission.id);
                      setActiveTaskId(task.id);
                    }}
                    style={{ 
                      display: 'flex', alignItems: 'center', gap: '15px', padding: '10px 20px', 
                      cursor: 'pointer', 
                      background: isActive ? 'rgba(168, 85, 247, 0.08)' : 'transparent', 
                      borderLeft: isActive ? '4px solid #a855f7' : '4px solid transparent',
                      transition: 'background 0.2s'
                    }}
                    onMouseEnter={(e) => { if (!isActive) e.currentTarget.style.background = 'rgba(255,255,255,0.02)' }}
                    onMouseLeave={(e) => { if (!isActive) e.currentTarget.style.background = 'transparent' }}
                    >
                      <div style={{ 
                          width: '36px', height: '36px', borderRadius: '50%', 
                          background: isActive ? '#a855f7' : 'rgba(255,255,255,0.03)', 
                          display: 'flex', alignItems: 'center', justifyContent: 'center', 
                          fontSize: '0.8rem', fontWeight: 600, color: isActive ? '#fff' : '#71717a', flexShrink: 0 
                      }}>
                          {task.type === 'video' ? <Play size={14} color={isActive ? '#fff' : '#71717a'} fill={isActive ? '#fff' : 'transparent'} /> : 
                          task.type === 'doc' ? <BookOpen size={14} color={isActive ? '#fff' : '#71717a'} /> :
                          task.type === 'practice' ? <Code size={14} color={isActive ? '#fff' : '#71717a'} /> : task.id}
                      </div>
                      
                      <div style={{ flex: 1, display: 'flex', flexDirection: 'column', gap: '2px' }}>
                          <span style={{ fontSize: '0.85rem', fontWeight: 600, color: isActive ? '#fff' : '#e4e4e7' }}>{task.title}</span>
                          <span style={{ fontSize: '0.75rem', color: '#71717a' }}>{task.time}</span>
                      </div>
                    </div>
                  )
                })}
              </div>
              )}
            </div>
          );
        })}
      </div>

      {/* Progress Card */}
      <div style={{ background: '#12121a', borderRadius: '12px', border: '1px solid rgba(255,255,255,0.03)', padding: '24px' }}>
        <div style={{ display: 'flex', justifyContent: 'space-between', alignItems: 'center', marginBottom: '25px' }}>
          <div style={{ display: 'flex', flexDirection: 'column', gap: '4px' }}>
            <span style={{ fontWeight: 600, fontSize: '0.9rem', color: '#fff' }}>Day 001 Progress</span>
            <span style={{ fontSize: '0.75rem', color: '#71717a' }}>Overall Progress</span>
          </div>
          
          {/* Radial Progress Circle */}
          <div style={{ position: 'relative', width: '56px', height: '56px', borderRadius: '50%', background: 'conic-gradient(#a855f7 24%, rgba(255,255,255,0.05) 0)', display: 'flex', alignItems: 'center', justifyContent: 'center' }}>
            <div style={{ width: '46px', height: '46px', borderRadius: '50%', background: '#12121a', display: 'flex', alignItems: 'center', justifyContent: 'center' }}>
              <span style={{ fontSize: '0.75rem', fontWeight: 600, color: '#fff' }}>24%</span>
            </div>
          </div>
        </div>

        <div style={{ display: 'flex', flexDirection: 'column', gap: '16px', fontSize: '0.75rem' }}>
          <div style={{ display: 'flex', justifyContent: 'space-between', alignItems: 'center' }}>
            <span style={{ color: '#a1a1aa', display: 'flex', alignItems: 'center', gap: '10px' }}><CheckCircle size={16} color="#10b981" /> Completed Tasks</span>
            <span style={{ color: '#fff', fontWeight: 600 }}>1/6</span>
          </div>
          <div style={{ display: 'flex', justifyContent: 'space-between', alignItems: 'center' }}>
            <span style={{ color: '#a1a1aa', display: 'flex', alignItems: 'center', gap: '10px' }}><Timer size={16} color="#a855f7" /> Time Spent</span>
            <span style={{ color: '#fff', fontWeight: 600 }}>1h 32m</span>
          </div>
          <div style={{ display: 'flex', justifyContent: 'space-between', alignItems: 'center' }}>
            <span style={{ color: '#a1a1aa', display: 'flex', alignItems: 'center', gap: '10px' }}><Star size={16} color="#eab308" fill="#eab308" /> XP Earned</span>
            <span style={{ color: '#fff', fontWeight: 600 }}>120 / 500 XP</span>
          </div>
        </div>

        <button style={{ width: '100%', marginTop: '30px', padding: '10px 16px', background: 'rgba(168, 85, 247, 0.05)', border: '1px solid rgba(168, 85, 247, 0.3)', borderRadius: '8px', color: '#d8b4fe', fontSize: '0.8rem', fontWeight: 600, display: 'flex', alignItems: 'center', justifyContent: 'center', gap: '6px', cursor: 'pointer', transition: 'all 0.2s' }} onMouseEnter={(e) => { e.currentTarget.style.background = 'rgba(168, 85, 247, 0.15)'; e.currentTarget.style.borderColor = 'rgba(168, 85, 247, 0.5)'; e.currentTarget.style.boxShadow = '0 0 15px rgba(168, 85, 247, 0.15)' }} onMouseLeave={(e) => { e.currentTarget.style.background = 'rgba(168, 85, 247, 0.05)'; e.currentTarget.style.borderColor = 'rgba(168, 85, 247, 0.3)'; e.currentTarget.style.boxShadow = 'none' }}>
          View Day Overview <ChevronRight size={14} />
        </button>
      </div>
    </div>
  );
};
