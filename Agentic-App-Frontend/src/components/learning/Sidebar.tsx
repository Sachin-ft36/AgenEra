import React from 'react';
import { ChevronDown, ChevronRight, CheckCircle, Timer, Star, Play, BookOpen, Code, Database, BrainCircuit, GitBranch, Rocket, Layers, ClipboardList, Target, SquareTerminal, HelpCircle, FileText, Trophy, Clock } from 'lucide-react';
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
    <div style={{ width: '340px', flexShrink: 0, display: 'flex', flexDirection: 'column', gap: '15px' }}>
      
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
              <div style={{ position: 'relative', display: 'flex', flexDirection: 'column', gap: '12px', padding: '10px 15px 15px 45px' }}>
                {/* Vertical Timeline Line */}
                <div style={{ position: 'absolute', top: '25px', bottom: '25px', left: '21px', width: '2px', borderLeft: '2px dashed rgba(255,255,255,0.1)', zIndex: 0 }} />
                
                {mission.tasks?.map((task: any, idx: number) => {
                  const isActive = activeMissionId === mission.id && activeTaskId === task.id;
                  const taskNumber = idx + 1;
                  
                  const stepConfig = [
                    { color: '#a855f7', icon: Play, subtitle: 'Learn core concepts with clear examples' },
                    { color: '#3b82f6', icon: BookOpen, subtitle: 'Read official docs and deep dive' },
                    { color: '#14b8a6', icon: ClipboardList, subtitle: 'Solve and analyze practice problems' },
                    { color: '#f59e0b', icon: Target, subtitle: 'Apply concepts in a hands-on challenge' },
                    { color: '#d946ef', icon: SquareTerminal, subtitle: 'Build a project to solidify learning' },
                    { color: '#10b981', icon: BrainCircuit, subtitle: 'Get AI feedback and smart hints' },
                    { color: '#e11d48', icon: HelpCircle, subtitle: 'Test your understanding' },
                    { color: '#eab308', icon: Layers, subtitle: 'Reinforce important concepts' },
                    { color: '#38bdf8', icon: FileText, subtitle: "AI-powered summary of today's learning" },
                    { color: '#22c55e', icon: Trophy, subtitle: 'Complete all tasks and earn XP' },
                  ];
                  const step = stepConfig[(taskNumber - 1) % stepConfig.length];
                  const Icon = step.icon;
                  const cleanTitle = task.title ? task.title.replace(/^.*?️⃣\s*/, '').replace(/ ⭐$/, '').trim() : task.id;

                  return (
                    <div key={task.id} style={{ position: 'relative', zIndex: 1, display: 'flex', alignItems: 'center', width: '100%' }}>
                      {/* Timeline Circle */}
                      <div style={{ position: 'absolute', left: '-23px', top: '50%', transform: 'translate(-50%, -50%)', width: isActive ? '14px' : '10px', height: isActive ? '14px' : '10px', borderRadius: '50%', background: isActive ? 'transparent' : '#12121a', border: isActive ? `2px solid ${step.color}` : '2px solid #3f3f46', boxShadow: isActive ? `0 0 10px ${step.color}` : 'none', display: 'flex', alignItems: 'center', justifyContent: 'center', zIndex: 2 }}>
                         {isActive && <div style={{ width: '5px', height: '5px', borderRadius: '50%', background: step.color }} />}
                      </div>

                      {/* Task Card */}
                      <div 
                        onClick={() => {
                          setActiveMissionId(mission.id);
                          setActiveTaskId(task.id);
                        }}
                        style={{ marginLeft: '0px', flex: 1, background: isActive ? 'rgba(168, 85, 247, 0.04)' : '#16161f', border: isActive ? '1px solid rgba(168, 85, 247, 0.2)' : '1px solid transparent', borderRadius: '10px', padding: '8px 12px', display: 'flex', alignItems: 'center', gap: '12px', cursor: 'pointer', transition: 'all 0.2s' }}
                        onMouseEnter={(e) => { if (!isActive) e.currentTarget.style.background = '#1c1c24' }}
                        onMouseLeave={(e) => { if (!isActive) e.currentTarget.style.background = '#16161f' }}
                      >
                        {/* Icon Box */}
                        <div style={{ width: '32px', height: '32px', borderRadius: '8px', background: `${step.color}15`, display: 'flex', alignItems: 'center', justifyContent: 'center', flexShrink: 0 }}>
                           <Icon size={14} color={step.color} fill={taskNumber === 1 && isActive ? step.color : 'none'} />
                        </div>

                        {/* Content */}
                        <div style={{ flex: 1, display: 'flex', flexDirection: 'column', gap: '2px', minWidth: 0, overflow: 'hidden' }}>
                          <div style={{ display: 'flex', alignItems: 'center', gap: '6px', width: '100%', minWidth: 0 }}>
                            <div style={{ background: step.color, color: '#fff', fontSize: '0.6rem', fontWeight: 800, padding: '2px 5px', borderRadius: '4px', display: 'flex', alignItems: 'center', justifyContent: 'center', flexShrink: 0 }}>{taskNumber}</div>
                            <span style={{ fontSize: '0.75rem', fontWeight: 700, color: '#fff', lineHeight: '1.2', whiteSpace: 'nowrap', overflow: 'hidden', textOverflow: 'ellipsis', flex: 1 }}>{cleanTitle}</span>
                          </div>
                          <span style={{ fontSize: '0.65rem', color: '#a1a1aa', lineHeight: '1.2', marginTop: '2px', whiteSpace: 'nowrap', overflow: 'hidden', textOverflow: 'ellipsis', width: '100%' }}>{step.subtitle}</span>
                        </div>

                        {/* Time */}
                        <div style={{ display: 'flex', alignItems: 'center', gap: '4px', color: '#71717a', flexShrink: 0 }}>
                          <Clock size={10} />
                          <span style={{ fontSize: '0.65rem' }}>{task.time || '10:00'}</span>
                        </div>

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
