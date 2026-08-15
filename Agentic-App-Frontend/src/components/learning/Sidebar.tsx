import React, { useState, useEffect } from 'react';
import { useSearchParams } from 'react-router-dom';
import { 
  ChevronDown, ChevronRight, CheckCircle, Timer, Star, Play, BookOpen, 
  Database, BrainCircuit, GitBranch, Rocket, Layers, ClipboardList, Target, 
  SquareTerminal, HelpCircle, FileText, Trophy, X, Award, Code, Bug, MessageSquare 
} from 'lucide-react';
import { useLearningStore } from '../../store/useLearningStore';

export const Sidebar: React.FC = () => {
  const [searchParams] = useSearchParams();
  const dayParam = searchParams.get('day') || 'day001';
  const formattedDayId = dayParam.replace('day', 'Day ');

  const [showOverviewModal, setShowOverviewModal] = useState(false);

  const { 
    dayData, 
    openMissions, 
    setOpenMissions, 
    activeMissionId, 
    setActiveMissionId,
    activeTaskId,
    setActiveTaskId,
    isSidebarOpen,
    completedTasks,
    xp,
    markDayCompleted
  } = useLearningStore();

  // Automatically expand the active mission and close others when it changes
  useEffect(() => {
    if (activeMissionId) {
      setOpenMissions({ [activeMissionId]: true });
    }
  }, [activeMissionId, setOpenMissions]);

  // Dynamic Real Metrics Calculation
  let totalTasks = 0;
  let completedCount = 0;

  if (dayData?.missions) {
    dayData.missions.forEach((m: any) => {
      m.tasks?.forEach((t: any) => {
        totalTasks++;
        const tKey = `${m.id}_${t.id}`;
        if (completedTasks[t.id] || completedTasks[tKey]) {
          completedCount++;
        }
      });
    });
  }

  const progressPercent = totalTasks > 0 ? Math.min(100, Math.round((completedCount / totalTasks) * 100)) : 0;
  const totalDayXp = dayData?.rewards?.xp || (totalTasks * 50) || 500;
  
  // Auto-complete day when progress is 100%
  useEffect(() => {
    if (progressPercent === 100 && dayData?.id) {
      markDayCompleted(dayData.id);
    }
  }, [progressPercent, dayData?.id, markDayCompleted]);

  // Calculate dynamic time spent string
  const totalMinutes = Math.max(25, completedCount * 24);
  const hours = Math.floor(totalMinutes / 60);
  const mins = totalMinutes % 60;
  const timeSpentStr = hours > 0 ? `${hours}h ${mins}m` : `${mins}m`;

  return (
    <>
      <div 
        style={{ 
          width: isSidebarOpen ? '305px' : '0px', 
          opacity: isSidebarOpen ? 1 : 0,
          pointerEvents: isSidebarOpen ? 'auto' : 'none',
          flexShrink: 0, 
          display: 'flex', 
          flexDirection: 'column', 
          gap: '10px',
          overflow: 'hidden',
          transition: 'width 0.05s cubic-bezier(0.4, 0, 0.2, 1), opacity 0.05s ease' 
        }}
      >
        {/* Missions List */}
        <div style={{ flex: 1, background: '#000000', borderRadius: '12px', border: '1px solid #333', overflowY: 'auto', display: 'flex', flexDirection: 'column', width: '305px' }}>
        
        {dayData?.missions?.map((mission: any) => {
          const isOpen = openMissions[mission.id];
          const isMissionComplete = mission.tasks?.length > 0 && mission.tasks.every((t: any) => {
            const tKey = `${mission.id}_${t.id}`;
            return completedTasks[t.id] || completedTasks[tKey];
          });
          
          const iconColor = isMissionComplete ? "#34d399" : (isOpen ? "#d8b4fe" : "#a1a1aa");

          return (
            <div key={mission.id} style={{ display: 'flex', flexDirection: 'column', borderBottom: '1px solid #222' }}>
              {/* Mission Header */}
              <div 
                onClick={() => {
                  if (isOpen) {
                    setOpenMissions({});
                  } else {
                    setOpenMissions({ [mission.id]: true });
                    setActiveMissionId(mission.id);
                    if (mission.tasks?.[0]?.id) {
                      setActiveTaskId(mission.tasks[0].id);
                    }
                  }
                }} 
                style={{ 
                  padding: '16px 18px', 
                  display: 'flex', 
                  alignItems: 'center', 
                  justifyContent: 'space-between', 
                  cursor: 'pointer',
                  background: isMissionComplete ? 'linear-gradient(90deg, rgba(52, 211, 153, 0.08) 0%, transparent 100%)' : (isOpen ? 'linear-gradient(90deg, rgba(168, 85, 247, 0.08) 0%, transparent 100%)' : 'transparent'),
                  borderLeft: isMissionComplete ? '3px solid #34d399' : (isOpen ? '3px solid #a855f7' : '3px solid transparent'),
                  transition: 'all 0.2s ease',
                  borderBottom: isOpen ? (isMissionComplete ? '1px solid rgba(52, 211, 153, 0.1)' : '1px solid rgba(168, 85, 247, 0.1)') : 'none'
                }}
                onMouseEnter={(e) => {
                  if (!isOpen) {
                    e.currentTarget.style.background = 'rgba(255, 255, 255, 0.02)';
                    e.currentTarget.style.borderLeft = '3px solid rgba(255, 255, 255, 0.1)';
                  }
                }}
                onMouseLeave={(e) => {
                  if (!isOpen) {
                    e.currentTarget.style.background = 'transparent';
                    e.currentTarget.style.borderLeft = '3px solid transparent';
                  }
                }}
              >
                <div style={{ display: 'flex', alignItems: 'center', gap: '12px' }}>
                  <div style={{ 
                    width: '32px', height: '32px', borderRadius: '10px', 
                    background: isMissionComplete ? 'rgba(52, 211, 153, 0.15)' : (isOpen ? 'rgba(168, 85, 247, 0.15)' : 'rgba(255, 255, 255, 0.05)'), 
                    display: 'flex', alignItems: 'center', justifyContent: 'center',
                    border: isMissionComplete ? '1px solid rgba(52, 211, 153, 0.3)' : (isOpen ? '1px solid rgba(168, 85, 247, 0.3)' : '1px solid rgba(255, 255, 255, 0.05)'),
                    transition: 'all 0.3s ease',
                    boxShadow: isMissionComplete ? '0 0 15px rgba(52, 211, 153, 0.2)' : (isOpen ? '0 0 15px rgba(168, 85, 247, 0.2)' : 'none')
                  }}>
                    {isMissionComplete ? (
                      <CheckCircle size={16} color="#34d399" />
                    ) : (
                      <>
                        {mission.icon === 'python' && (
                          <svg xmlns="http://www.w3.org/2000/svg" viewBox="0 0 128 128" width="16" height="16">
                            <path fill="#3776AB" d="M63.76 6.36c-28.78 0-27.42 12.5-27.42 12.5l.02 12.82h28.16v4.02H32.22c-20.13 0-24.16 13.91-24.16 27.84s4.25 28.53 23.46 28.53h7.62v-13.4s-.12-15.65 15.42-15.65h28.24s13.43.08 13.43-13.06v-30.1C96.22 6.36 63.76 6.36 63.76 6.36zm-17.1 9.42c2.72 0 4.92 2.21 4.92 4.92 0 2.73-2.2 4.93-4.92 4.93s-4.92-2.2-4.92-4.93c0-2.71 2.2-4.92 4.92-4.92z"/>
                            <path fill="#FFD43B" d="M64.24 121.64c28.78 0 27.42-12.5 27.42-12.5l-.02-12.82H63.48v-4.02h32.3c20.13 0 24.16-13.91 24.16-27.84s-4.25-28.53-23.46-28.53h-7.62v13.4s.12 15.65-15.42 15.65H45.2s-13.43-.08-13.43 13.06v30.1c0 13.5 32.47 13.5 32.47 13.5zm17.1-9.42c-2.72 0-4.92-2.21-4.92-4.92 0-2.73 2.2-4.93 4.92-4.93s4.92 2.2 4.92 4.93c0 2.71-2.2 4.92-4.92 4.92z"/>
                          </svg>
                        )}
                        {mission.icon === 'dsa' && <Layers size={16} color={iconColor} />}
                        {mission.icon === 'database' && <Database size={16} color={iconColor} />}
                        {mission.icon === 'ai' && <BrainCircuit size={16} color={iconColor} />}
                        {mission.icon === 'git' && <GitBranch size={16} color={iconColor} />}
                        {mission.icon === 'project' && <Rocket size={16} color={iconColor} />}
                        {mission.icon === 'shield' && <Target size={16} color={iconColor} />}
                        {mission.icon === 'book' && <BookOpen size={16} color={iconColor} />}
                        {mission.icon === 'code' && <Code size={16} color={iconColor} />}
                        {mission.icon === 'bug' && <Bug size={16} color={iconColor} />}
                        {(mission.icon === 'message' || mission.icon === 'message-square') && <MessageSquare size={16} color={iconColor} />}
                        {!['python', 'dsa', 'database', 'ai', 'git', 'project', 'shield', 'book', 'code', 'bug', 'message', 'message-square'].includes(mission.icon) && <BookOpen size={16} color={iconColor} />}
                      </>
                    )}
                  </div>
                  <div style={{ display: 'flex', flexDirection: 'column' }}>
                    <span style={{ 
                      fontWeight: 800, 
                      fontSize: '0.92rem', 
                      color: isMissionComplete ? '#34d399' : (isOpen ? '#f8fafc' : '#e2e8f0'),
                      letterSpacing: '-0.3px',
                      transition: 'color 0.2s'
                    }}>
                      {mission.title.replace(/^[\s\.\-—:_0-9️⃣🔟1️⃣2️⃣3️⃣4️⃣5️⃣6️⃣7️⃣8️⃣9️⃣⭐🚀⚡🎯💡✨🔥🏆📌📚⚙️🛠️\u{1F300}-\u{1F9FF}\u{1F600}-\u{1F64F}\u{1F680}-\u{1F6FF}\u{2600}-\u{26FF}\u{2700}-\u{27BF}]+/gu, '').trim()}
                    </span>
                    <span style={{ fontSize: '0.7rem', color: isOpen ? '#a855f7' : '#64748b', fontWeight: 600, marginTop: '2px', textTransform: 'uppercase', letterSpacing: '0.5px' }}>
                      {mission.title.match(/^(\d+)/) ? `Module ${mission.title.match(/^(\d+)/)[0].padStart(2, '0')}` : 'Module'}
                    </span>
                  </div>
                </div>
                <div style={{ 
                  width: '24px', height: '24px', borderRadius: '50%', 
                  background: isOpen ? 'rgba(168, 85, 247, 0.1)' : 'transparent',
                  display: 'flex', alignItems: 'center', justifyContent: 'center',
                  transition: 'all 0.3s'
                }}>
                  {isOpen ? <ChevronDown size={14} color="#d8b4fe" /> : <ChevronRight size={14} color="#52525b" />}
                </div>
              </div>
              
              {/* Mission Tasks */}
              {isOpen && (
              <div style={{ position: 'relative', display: 'flex', flexDirection: 'column', gap: '6px', padding: '6px 12px 12px 26px' }}>
                {/* Vertical Dashed Timeline Line */}
                <div style={{ position: 'absolute', top: '18px', bottom: '18px', left: '13px', width: '2px', borderLeft: '2px dashed rgba(168, 85, 247, 0.4)', zIndex: 0 }} />

                {mission.tasks?.filter((task: any) => {
                  const titleLower = (task.title || task.id || '').toLowerCase();
                  return !titleLower.includes('ai review') && 
                         !titleLower.includes('session summary') && 
                         !titleLower.includes('mission complete');
                }).map((task: any, idx: number) => {
                  const isActive = activeMissionId === mission.id && activeTaskId === task.id;
                  const taskNumber = idx + 1;
                  
                  const stepConfig = [
                    { color: '#a855f7', bg: 'rgba(168, 85, 247, 0.25)', icon: Play },
                    { color: '#3b82f6', bg: 'rgba(59, 130, 246, 0.25)', icon: BookOpen },
                    { color: '#10b981', bg: 'rgba(16, 185, 129, 0.2)', icon: ClipboardList },
                    { color: '#f59e0b', bg: 'rgba(245, 158, 11, 0.2)', icon: Target },
                    { color: '#d946ef', bg: 'rgba(217, 70, 239, 0.25)', icon: SquareTerminal },
                    { color: '#14b8a6', bg: 'rgba(20, 184, 166, 0.2)', icon: BrainCircuit },
                    { color: '#e11d48', bg: 'rgba(225, 29, 72, 0.2)', icon: HelpCircle },
                    { color: '#eab308', bg: 'rgba(234, 179, 8, 0.2)', icon: Layers },
                    { color: '#38bdf8', bg: 'rgba(56, 189, 248, 0.2)', icon: FileText },
                    { color: '#22c55e', bg: 'rgba(34, 197, 94, 0.2)', icon: Trophy },
                  ];
                  const step = stepConfig[(taskNumber - 1) % stepConfig.length];
                  const Icon = step.icon;
                  const cleanTitle = task.title 
                    ? task.title.replace(/^[\s\.\-—:_0-9️⃣🔟1️⃣2️⃣3️⃣4️⃣5️⃣6️⃣7️⃣8️⃣9️⃣⭐🚀⚡🎯💡✨🔥🏆📌📚⚙️🛠️\u{1F300}-\u{1F9FF}\u{1F600}-\u{1F64F}\u{1F680}-\u{1F6FF}\u{2600}-\u{26FF}\u{2700}-\u{27BF}]+/gu, '').replace(/^.*?️⃣\s*/u, '').replace(/\s*⭐$/g, '').trim() 
                    : task.id;

                  const isTaskDone = completedTasks[task.id] || completedTasks[`${mission.id}_${task.id}`];

                  return (
                    <div key={task.id} style={{ position: 'relative', zIndex: 1, display: 'flex', alignItems: 'center', width: '100%' }}>
                      {/* Timeline Circle Node */}
                      <div style={{
                        position: 'absolute',
                        left: '-13px',
                        top: '50%',
                        transform: 'translate(-50%, -50%)',
                        width: isActive ? '14px' : '10px',
                        height: isActive ? '14px' : '10px',
                        borderRadius: '50%',
                        background: '#0c0c14',
                        border: isActive ? '2px solid #a855f7' : isTaskDone ? '2px solid #34d399' : '2px solid #4b5563',
                        boxShadow: isActive ? '0 0 8px rgba(168, 85, 247, 0.6)' : 'none',
                        display: 'flex',
                        alignItems: 'center',
                        justifyContent: 'center',
                        zIndex: 2
                      }}>
                        {isActive && <div style={{ width: '5px', height: '5px', borderRadius: '50%', background: '#a855f7' }} />}
                      </div>

                      {/* Task Card Box */}
                      <div 
                        onClick={() => {
                          setActiveMissionId(mission.id);
                          setActiveTaskId(task.id);
                        }}
                        style={{
                          flex: 1,
                          minHeight: '38px',
                          background: isActive 
                            ? '#111111' 
                            : '#0a0a0a',
                          border: isActive ? '1px solid #a855f7' : '1px solid transparent',
                          borderRadius: '8px',
                          padding: '6px 10px',
                          display: 'flex',
                          alignItems: 'center',
                          gap: '8px',
                          cursor: 'pointer',
                          transition: 'all 0.15s ease',
                          minWidth: 0,
                          position: 'relative'
                        }}
                        onMouseEnter={(e) => { if (!isActive) e.currentTarget.style.background = '#111111'; }}
                        onMouseLeave={(e) => { if (!isActive) e.currentTarget.style.background = '#0a0a0a'; }}
                      >
                        {/* Icon Box */}
                        <div style={{
                          width: '28px',
                          height: '28px',
                          borderRadius: '6px',
                          background: step.bg,
                          display: 'flex',
                          alignItems: 'center',
                          justifyContent: 'center',
                          flexShrink: 0
                        }}>
                          <Icon size={14} color={step.color} />
                        </div>

                        {/* Content */}
                        <div style={{ flex: 1, display: 'flex', alignItems: 'center', justifyContent: 'space-between', minWidth: 0 }}>
                          <span style={{ fontSize: '0.78rem', fontWeight: 700, color: '#ffffff', lineHeight: '1.2', whiteSpace: 'nowrap', overflow: 'hidden', textOverflow: 'ellipsis' }}>
                            {cleanTitle}
                          </span>
                          {isTaskDone ? (
                            <CheckCircle size={14} color="#34d399" style={{ flexShrink: 0, marginLeft: '4px' }} />
                          ) : isActive ? (
                            <span style={{ fontSize: '0.6rem', background: '#a855f7', color: '#fff', padding: '1px 5px', borderRadius: '4px', fontWeight: 800, flexShrink: 0, marginLeft: '4px' }}>
                              Active
                            </span>
                          ) : null}
                        </div>
                      </div>
                    </div>
                  );
                })}
              </div>
              )}
            </div>
          );
        })}
      </div>

      {/* Compact Sleek Progress Card */}
      <div style={{ 
        background: '#000000', 
        borderRadius: '12px', 
        border: '1px solid #333', 
        padding: '12px 14px',
        boxShadow: '0 8px 24px rgba(0,0,0,0.3)',
        display: 'flex',
        flexDirection: 'column',
        gap: '10px',
        width: '305px',
        boxSizing: 'border-box'
      }}>
        {/* Header Row */}
        <div style={{ display: 'flex', justifyContent: 'space-between', alignItems: 'center' }}>
          <div style={{ display: 'flex', flexDirection: 'column', gap: '2px' }}>
            <span style={{ fontWeight: 800, fontSize: '0.84rem', color: '#fff', letterSpacing: '-0.2px' }}>
              {formattedDayId} Progress
            </span>
            <span style={{ fontSize: '0.68rem', color: '#94a3b8', fontWeight: 600 }}>Overall Day Completion</span>
          </div>
          
          <div style={{ 
            position: 'relative', 
            width: '42px', 
            height: '42px', 
            borderRadius: '50%', 
            background: `conic-gradient(#a855f7 ${progressPercent}%, rgba(255,255,255,0.06) 0)`, 
            display: 'flex', 
            alignItems: 'center', 
            justifyContent: 'center',
            boxShadow: 'none'
          }}>
            <div style={{ width: '34px', height: '34px', borderRadius: '50%', background: '#000000', display: 'flex', alignItems: 'center', justifyContent: 'center' }}>
              <span style={{ fontSize: '0.68rem', fontWeight: 800, color: '#fff' }}>{progressPercent}%</span>
            </div>
          </div>
        </div>

        {/* Metrics Grid */}
        <div style={{ display: 'flex', flexDirection: 'column', gap: '6px', fontSize: '0.72rem' }}>
          <div style={{ display: 'flex', justifyContent: 'space-between', alignItems: 'center' }}>
            <span style={{ color: '#94a3b8', display: 'flex', alignItems: 'center', gap: '6px', fontWeight: 600 }}>
              <CheckCircle size={13} color="#34d399" /> Completed Tasks
            </span>
            <span style={{ color: '#fff', fontWeight: 800 }}>{completedCount}/{totalTasks}</span>
          </div>
          <div style={{ display: 'flex', justifyContent: 'space-between', alignItems: 'center' }}>
            <span style={{ color: '#94a3b8', display: 'flex', alignItems: 'center', gap: '6px', fontWeight: 600 }}>
              <Timer size={13} color="#c084fc" /> Time Spent
            </span>
            <span style={{ color: '#fff', fontWeight: 800 }}>{timeSpentStr}</span>
          </div>
          <div style={{ display: 'flex', justifyContent: 'space-between', alignItems: 'center' }}>
            <span style={{ color: '#94a3b8', display: 'flex', alignItems: 'center', gap: '6px', fontWeight: 600 }}>
              <Star size={13} color="#facc15" fill="#facc15" /> XP Earned
            </span>
            <span style={{ color: '#fff', fontWeight: 800 }}>{xp} / {totalDayXp} XP</span>
          </div>
        </div>

        {/* Compact Action Button */}
        <button 
          onClick={() => setShowOverviewModal(true)}
          style={{ 
            width: '100%', 
            marginTop: '2px', 
            padding: '7px 12px', 
            background: 'rgba(168, 85, 247, 0.1)', 
            border: '1px solid rgba(168, 85, 247, 0.35)', 
            borderRadius: '8px', 
            color: '#d8b4fe', 
            fontSize: '0.75rem', 
            fontWeight: 800, 
            display: 'flex', 
            alignItems: 'center', 
            justifyContent: 'center', 
            gap: '5px', 
            cursor: 'pointer', 
            transition: 'all 0.2s ease' 
          }} 
          onMouseEnter={(e) => { e.currentTarget.style.background = 'rgba(168, 85, 247, 0.2)'; e.currentTarget.style.borderColor = '#a855f7'; }} 
          onMouseLeave={(e) => { e.currentTarget.style.background = 'rgba(168, 85, 247, 0.1)'; e.currentTarget.style.borderColor = 'rgba(168, 85, 247, 0.35)'; }}
        >
          View Day Overview <ChevronRight size={13} />
        </button>
      </div>
    </div>

    {/* Day Overview Modal */}
    {showOverviewModal && (
      <div style={{
        position: 'fixed',
        top: 0,
        left: 0,
        right: 0,
        bottom: 0,
        background: 'rgba(0, 0, 0, 0.75)',
        backdropFilter: 'blur(8px)',
        zIndex: 99999,
        display: 'flex',
        alignItems: 'center',
        justifyContent: 'center',
        padding: '20px'
      }}>
        <div style={{
          width: '100%',
          maxWidth: '520px',
          background: '#0d111c',
          border: '1px solid rgba(168, 85, 247, 0.4)',
          borderRadius: '16px',
          boxShadow: '0 20px 50px rgba(0, 0, 0, 0.8)',
          padding: '24px',
          display: 'flex',
          flexDirection: 'column',
          gap: '18px',
          position: 'relative'
        }}>
          {/* Close X Button */}
          <div 
            onClick={() => setShowOverviewModal(false)}
            style={{ position: 'absolute', top: '16px', right: '16px', cursor: 'pointer', padding: '6px', borderRadius: '8px', background: 'rgba(255,255,255,0.05)', color: '#94a3b8' }}
          >
            <X size={18} />
          </div>

          <div style={{ display: 'flex', alignItems: 'center', gap: '12px' }}>
            <div style={{ width: '42px', height: '42px', borderRadius: '12px', background: 'rgba(168, 85, 247, 0.2)', border: '1px solid rgba(168, 85, 247, 0.5)', display: 'flex', alignItems: 'center', justifyContent: 'center' }}>
              <Trophy size={22} color="#c084fc" />
            </div>
            <div>
              <h2 style={{ margin: 0, fontSize: '1.15rem', color: '#fff', fontWeight: 800 }}>{dayData?.title || `${formattedDayId} Overview`}</h2>
              <span style={{ fontSize: '0.75rem', color: '#94a3b8' }}>{dayData?.description || 'Complete all missions to unlock rewards.'}</span>
            </div>
          </div>

          {/* Metrics summary boxes */}
          <div style={{ display: 'grid', gridTemplateColumns: '1fr 1fr 1fr', gap: '10px' }}>
            <div style={{ background: 'rgba(255,255,255,0.04)', padding: '12px', borderRadius: '10px', border: '1px solid rgba(255,255,255,0.06)', display: 'flex', flexDirection: 'column', gap: '4px' }}>
              <span style={{ fontSize: '0.68rem', color: '#94a3b8', fontWeight: 700 }}>COMPLETION</span>
              <span style={{ fontSize: '1.1rem', color: '#34d399', fontWeight: 900 }}>{progressPercent}%</span>
            </div>
            <div style={{ background: 'rgba(255,255,255,0.04)', padding: '12px', borderRadius: '10px', border: '1px solid rgba(255,255,255,0.06)', display: 'flex', flexDirection: 'column', gap: '4px' }}>
              <span style={{ fontSize: '0.68rem', color: '#94a3b8', fontWeight: 700 }}>TASKS DONE</span>
              <span style={{ fontSize: '1.1rem', color: '#3b82f6', fontWeight: 900 }}>{completedCount}/{totalTasks}</span>
            </div>
            <div style={{ background: 'rgba(255,255,255,0.04)', padding: '12px', borderRadius: '10px', border: '1px solid rgba(255,255,255,0.06)', display: 'flex', flexDirection: 'column', gap: '4px' }}>
              <span style={{ fontSize: '0.68rem', color: '#94a3b8', fontWeight: 700 }}>XP EARNED</span>
              <span style={{ fontSize: '1.1rem', color: '#facc15', fontWeight: 900 }}>{xp} XP</span>
            </div>
          </div>

          {/* Rewards preview */}
          {dayData?.rewards && (
            <div style={{ background: 'rgba(168, 85, 247, 0.1)', padding: '14px', borderRadius: '10px', border: '1px solid rgba(168, 85, 247, 0.3)', display: 'flex', flexDirection: 'column', gap: '8px' }}>
              <span style={{ fontSize: '0.78rem', color: '#d8b4fe', fontWeight: 800, display: 'flex', alignItems: 'center', gap: '6px' }}>
                <Award size={16} /> Day Unlock Rewards
              </span>
              <div style={{ fontSize: '0.75rem', color: '#cbd5e1', display: 'flex', flexDirection: 'column', gap: '4px' }}>
                <div>🏆 <b>XP:</b> +{dayData.rewards.xp} XP</div>
                {dayData.rewards.badge && <div>🥇 <b>Badge:</b> {dayData.rewards.badge}</div>}
                {dayData.rewards.unlock && <div>🔓 <b>Unlocks:</b> {dayData.rewards.unlock}</div>}
              </div>
            </div>
          )}

          <button 
            onClick={() => setShowOverviewModal(false)}
            style={{ width: '100%', padding: '10px', background: 'linear-gradient(135deg, #a855f7 0%, #7e22ce 100%)', color: '#fff', border: 'none', borderRadius: '10px', fontWeight: 800, fontSize: '0.85rem', cursor: 'pointer' }}
          >
            Close Overview
          </button>
        </div>
      </div>
    )}
    </>
  );
};
