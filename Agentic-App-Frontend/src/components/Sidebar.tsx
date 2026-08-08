import { useState, useEffect } from 'react';
import * as LucideIcons from 'lucide-react';
import { useNavigate, useLocation, useSearchParams } from 'react-router-dom';
import { useRoadmapStore } from '../store/useRoadmapStore';
import { useLearningStore } from '../store/useLearningStore';
const DynamicIcon = ({ name, color, size }: { name: string, color: string, size: number }) => {
  const IconComponent = (LucideIcons as any)[name];
  if (!IconComponent) return <LucideIcons.Circle size={size} color={color} />;
  return <IconComponent size={size} color={color} />;
};

interface SidebarProps {
  isSidebarOpen: boolean;
  setIsSidebarOpen?: (val: boolean) => void;
}

const Sidebar = ({ isSidebarOpen, setIsSidebarOpen }: SidebarProps) => {
  const navigate = useNavigate();
  const location = useLocation();
  const { startDate } = useRoadmapStore();

  useEffect(() => {
    useLearningStore.getState().setIsMainSidebarOpen(isSidebarOpen);
  }, [isSidebarOpen]);

  const handleItemSelect = () => {
    // Only close sidebar on mobile screens (< 768px) when an item is selected
    if (setIsSidebarOpen && window.innerWidth < 768) {
      setIsSidebarOpen(false);
    }
  };

  const [expandedNodes, setExpandedNodes] = useState<Record<string, boolean>>({
    'phase1': true,
    'month1': true,
    'week01': true,
    'day001': true
  });

  const [roadmap, setRoadmap] = useState<any>(null);
  const [tracks, setTracks] = useState<any>(null);
  const [monthsData, setMonthsData] = useState<Record<string, any>>({});
  const [loading, setLoading] = useState(true);
  const [searchParams] = useSearchParams();
  const activeDayParam = searchParams.get('day');

  const formatMonthYear = (date: Date) => {
    return date.toLocaleDateString('en-US', { month: 'long', year: 'numeric' });
  };

  const getMonthRealDateString = (monthNumber: number) => {
    if (!startDate) return `Month ${monthNumber}`;
    const parsed = new Date(startDate);
    let dayIndex = 1;
    if (monthNumber === 2) dayIndex = 32;
    if (monthNumber === 3) dayIndex = 60;
    if (monthNumber === 4) dayIndex = 88;
    if (monthNumber === 5) dayIndex = 116;
    if (monthNumber === 6) dayIndex = 144;
    
    const date = new Date(parsed);
    date.setDate(date.getDate() + (dayIndex - 1));
    return `Month ${monthNumber} (${formatMonthYear(date)})`;
  };

  useEffect(() => {
    if (activeDayParam && Object.keys(monthsData).length > 0) {
      let foundWeekId = '';
      let foundMonthId = '';
      
      Object.entries(monthsData).forEach(([monthId, monthData]: [string, any]) => {
         monthData.weeks?.forEach((week: any) => {
            if (week.days?.some((d: any) => d.id === activeDayParam)) {
               foundWeekId = week.id;
               foundMonthId = monthId;
            }
         });
      });

      if (foundWeekId) {
        setExpandedNodes(prev => {
          if (prev[activeDayParam]) return prev; // Already expanded correctly
          const newState = { ...prev };
          Object.keys(newState).forEach(key => {
            if (key.startsWith('day') && key !== activeDayParam) {
              newState[key] = false;
            }
          });
          newState['phase1'] = true;
          newState[foundMonthId] = true;
          newState[foundWeekId] = true;
          newState[activeDayParam] = true;
          return newState;
        });
      }
    }
  }, [activeDayParam, monthsData]);

  useEffect(() => {
    const fetchInitialData = async () => {
      try {
        const [roadmapRes, tracksRes] = await Promise.all([
          fetch('/roadmap.json'),
          fetch('/tracks.json')
        ]);
        const roadmapData = await roadmapRes.json();
        const tracksData = await tracksRes.json();
        setRoadmap(roadmapData);
        setTracks(tracksData);
        
        // Fetch Month 1 by default since it's expanded
        fetchMonthData('month1');
      } catch (error) {
        console.error("Failed to load curriculum data", error);
      } finally {
        setLoading(false);
      }
    };
    fetchInitialData();
  }, []);

  const fetchMonthData = async (monthId: string) => {
    if (monthsData[monthId]) return; // Already fetched
    try {
      const res = await fetch(`/curriculum/months/${monthId}.json`);
      if (res.ok) {
        const data = await res.json();
        setMonthsData(prev => ({ ...prev, [monthId]: data }));
      }
    } catch (error) {
      console.error(`Failed to load ${monthId} data`, error);
    }
  };

  const toggleNode = (id: string, type: 'phase' | 'month' | 'week' | 'day' = 'day') => {
    const isCurrentlyExpanded = expandedNodes[id];
    
    if (!isCurrentlyExpanded && type === 'month') {
      fetchMonthData(id); // Lazy load month data when expanded
    }
    
    setExpandedNodes(prev => {
      const newState = { ...prev };
      
      // Accordion logic for days: close all other days when opening a new one
      if (type === 'day' && !isCurrentlyExpanded) {
        Object.keys(newState).forEach(key => {
          if (key.startsWith('day') && key !== id) {
            newState[key] = false;
          }
        });
      }
      
      newState[id] = !isCurrentlyExpanded;
      return newState;
    });
  };

  useEffect(() => {
    if (isSidebarOpen) {
      document.body.classList.remove('sidebar-closed');
    } else {
      document.body.classList.add('sidebar-closed');
    }
  }, [isSidebarOpen]);

  const NavItem = ({ iconName, label, path, isActiveOverride = false }: any) => {
    const isActive = isActiveOverride || location.pathname === path;
    return (
      <div
        onClick={() => {
          navigate(path);
          handleItemSelect();
        }}
        style={{
          display: 'flex', alignItems: 'center', gap: '12px',
          padding: '12px 16px',
          marginBottom: '6px',
          borderRadius: '12px',
          cursor: 'pointer',
          fontSize: '0.75rem',
          fontWeight: isActive ? 700 : 500,
          background: isActive ? 'linear-gradient(90deg, rgba(124, 58, 237, 0.2) 0%, transparent 100%)' : 'transparent',
          borderLeft: isActive ? '3px solid #9d4edd' : '3px solid transparent',
          color: isActive ? '#fff' : '#a1a1aa',
          transition: 'all 0.2s ease',
        }}
        onMouseEnter={(e) => { if (!isActive) { e.currentTarget.style.background = 'rgba(255,255,255,0.03)'; e.currentTarget.style.color = '#e4e4e7'; } }}
        onMouseLeave={(e) => { if (!isActive) { e.currentTarget.style.background = 'transparent'; e.currentTarget.style.color = '#a1a1aa'; } }}
      >
        <DynamicIcon name={iconName} size={15} color={isActive ? '#d8b4fe' : '#a1a1aa'} />
        <span style={{ whiteSpace: 'nowrap' }}>{label}</span>
      </div>
    );
  };

  const Tag = ({ text, bg, color }: { text: string, bg: string, color: string }) => (
    <div style={{ background: bg, color: color, fontSize: '0.65rem', padding: '2px 8px', borderRadius: '12px', fontWeight: 600, whiteSpace: 'nowrap' }}>
      {text}
    </div>
  );

  const renderSubject = (subjectStr: string, idx: number, dayId: string, isDayLocked: boolean = false, monthDataId: string, weekId: string) => {
    if (!tracks) return null;
    
    // subjectStr is expected to be "TrackName • Topics..."
    const parts = subjectStr.split(' • ');
    const trackName = parts[0]?.trim();
    const items = parts[1]?.trim() || '';

    // Find the track metadata by matching title case-insensitively
    const trackArray = Object.values(tracks);
    const track: any = trackArray.find((t: any) => t.title.toLowerCase() === trackName.toLowerCase());

    // If track is not found, fallback to generic rendering
    const iconName = track?.iconName || 'Circle';
    const color = track?.color || '#a1a1aa';
    const title = track?.title || trackName;
    const isLocked = !items || isDayLocked;

    return (
      <div 
        key={idx} 
        style={{ display: 'flex', alignItems: 'center', justifyContent: 'space-between', cursor: isLocked ? 'default' : 'pointer' }}
        onClick={(e) => {
          if (!isLocked && track?.id) {
            e.stopPropagation();
            navigate(`/learning?month=${monthDataId}&week=${weekId}&day=${dayId}&subject=${track.id}`);
            if (setIsSidebarOpen) {
              setIsSidebarOpen(false); // Automatically hide sidebar when subject (e.g. Python, DSA) is clicked!
            }
          }
        }}
      >
        <div style={{ display: 'flex', alignItems: 'flex-start', gap: '10px', flex: 1, minWidth: 0 }}>
          <DynamicIcon name={iconName} size={15} color={color} />
          <div style={{ display: 'flex', flexDirection: 'column', gap: '2px', flex: 1, minWidth: 0 }}>
            <div style={{ fontSize: '0.7rem', fontWeight: 600, color: '#e4e4e7', transition: 'color 0.2s', whiteSpace: 'nowrap', overflow: 'hidden', textOverflow: 'ellipsis' }}
                 onMouseEnter={(e) => !isLocked && (e.currentTarget.style.color = color)}
                 onMouseLeave={(e) => !isLocked && (e.currentTarget.style.color = '#e4e4e7')}
            >
              {title}
            </div>
            <div style={{ fontSize: '0.6rem', color: '#71717a', whiteSpace: 'nowrap', overflow: 'hidden', textOverflow: 'ellipsis' }}>
              • {items ? items : 'Pending'}
            </div>
          </div>
        </div>
        
        {isLocked ? (
          <LucideIcons.Lock size={12} color="#71717a" style={{ flexShrink: 0 }} />
        ) : (
          <div style={{ display: 'flex', alignItems: 'center', gap: '5px', flexShrink: 0 }}>
             <LucideIcons.Circle size={12} color="#71717a" />
             <span style={{ fontSize: '0.65rem', color: '#a1a1aa', whiteSpace: 'nowrap' }}>
               0/1
             </span>
          </div>
        )}
      </div>
    );
  };

  const renderDay = (day: any, _idx: number, monthDataId: string, weekId: string) => {
    const isExpanded = expandedNodes[day.id];
    
    let formattedSubjects: string[] = [];
    if (day.subjects) {
      if (Array.isArray(day.subjects)) {
        formattedSubjects = day.subjects;
      } else {
        Object.entries(day.subjects).forEach(([trackId, topics]: [string, any]) => {
          if (Array.isArray(topics) && topics.length > 0) {
            const trackName = tracks?.[trackId]?.title || trackId.charAt(0).toUpperCase() + trackId.slice(1);
            formattedSubjects.push(`${trackName} • ${topics.join(', ')}`);
          }
        });
      }
    }
    
    const hasSubjects = formattedSubjects.length > 0;
    
    // Dynamic Date & Lock Calculation
    const dayLabel = `${day.id.replace('day', 'Day ')} : ${day.title}`;
    const isDayLocked = false;

    const handleDayClick = () => {
      toggleNode(day.id, 'day');
    };

    if (isExpanded) {
      return (
        <div key={day.id} style={{ marginTop: '8px', marginBottom: '8px', background: 'linear-gradient(160deg, rgba(30, 27, 75, 0.6) 0%, rgba(11, 15, 25, 0.8) 100%)', border: '1px solid rgba(168,85,247,0.3)', borderRadius: '10px', padding: '10px', position: 'relative', boxShadow: '0 4px 20px rgba(0,0,0,0.2)' }}>
          <div onClick={handleDayClick} style={{ display: 'flex', alignItems: 'center', justifyContent: 'space-between', marginBottom: hasSubjects ? '10px' : '0', cursor: 'pointer' }}>
            <div style={{ display: 'flex', alignItems: 'center', gap: '8px', flex: 1, minWidth: 0 }}>
              <div style={{ width: '16px', height: '16px', borderRadius: '50%', background: 'rgba(168,85,247,0.2)', display: 'flex', alignItems: 'center', justifyContent: 'center', flexShrink: 0 }}>
                <div style={{ width: '8px', height: '8px', borderRadius: '50%', background: '#a855f7', boxShadow: '0 0 5px #a855f7' }}></div>
              </div>
              <span style={{ fontSize: '0.65rem', fontWeight: 700, color: isDayLocked ? '#71717a' : '#fff', lineHeight: '1.2', whiteSpace: 'nowrap', overflow: 'hidden', textOverflow: 'ellipsis', flex: 1 }}>{dayLabel}</span>
            </div>
            <div style={{ display: 'flex', alignItems: 'center', gap: '4px', flexShrink: 0 }}>
              {isDayLocked ? (
                <LucideIcons.Lock size={10} color="#71717a" style={{ marginRight: '4px' }} />
              ) : (
                <Tag text="In Progress" bg="rgba(168, 85, 247, 0.2)" color="#d8b4fe" />
              )}
              <LucideIcons.ChevronDown size={12} color="#71717a" />
            </div>
          </div>

          {hasSubjects && (
            <div style={{ display: 'flex', flexDirection: 'column', gap: '10px', paddingLeft: '12px' }}>
              {formattedSubjects.map((sub: string) => 
                renderSubject(sub, formattedSubjects.indexOf(sub), day.id, isDayLocked, monthDataId, weekId)
              )}
            </div>
          )}
        </div>
      );
    }

    return (
      <div key={day.id} onClick={handleDayClick} style={{ display: 'flex', alignItems: 'center', justifyContent: 'space-between', position: 'relative', marginTop: '10px', cursor: 'pointer' }}>
        <div style={{ position: 'absolute', left: '3px', top: '-10px', bottom: '10px', width: '1px', borderLeft: '1px dashed #3f3f46' }}></div>
        <div style={{ display: 'flex', alignItems: 'center', gap: '8px', flex: 1, minWidth: 0 }}>
          <div style={{ width: '7px', height: '7px', borderRadius: '50%', border: '1px solid #71717a', background: '#0b0f19', zIndex: 1, flexShrink: 0 }}></div>
          <span style={{ fontSize: '0.65rem', color: isDayLocked ? '#52525b' : '#a1a1aa', whiteSpace: 'nowrap', overflow: 'hidden', textOverflow: 'ellipsis', flex: 1 }}>{dayLabel}</span>
        </div>
        {isDayLocked ? (
          <LucideIcons.Lock size={12} color="#52525b" style={{ flexShrink: 0 }} />
        ) : (
          <LucideIcons.ChevronRight size={12} color="#52525b" style={{ flexShrink: 0 }} />
        )}
      </div>
    );
  };

  const renderWeek = (week: any, isFirstWeek: boolean, monthDataId: string) => {
    const isExpanded = expandedNodes[week.id];
    const durationText = week.duration || "7 Days";
    
    return (
      <div key={week.id} style={{ position: 'relative', paddingLeft: isFirstWeek ? '14px' : '18px', marginTop: isFirstWeek ? '0' : '14px', marginBottom: '6px' }}>
        {isFirstWeek && <div style={{ position: 'absolute', left: '-4px', top: '6px', width: '8px', height: '8px', borderRadius: '50%', background: '#a855f7', border: '2px solid #0b0f19' }}></div>}
        {!isFirstWeek && <div style={{ position: 'absolute', left: '-4px', top: '50%', transform: 'translateY(-50%)', width: '8px', height: '8px', borderRadius: '50%', background: '#a855f7', border: '2px solid #0b0f19' }}></div>}
        
        <div onClick={() => toggleNode(week.id, 'week')} style={{ display: 'flex', alignItems: 'center', justifyContent: 'space-between', cursor: 'pointer' }}>
          <span style={{ fontSize: '0.65rem', fontWeight: isFirstWeek ? 600 : 400, color: isFirstWeek ? '#a855f7' : '#a1a1aa', whiteSpace: 'nowrap', overflow: 'hidden', textOverflow: 'ellipsis', flex: 1, marginRight: '6px' }}>
            {week.id.replace('week', 'Week ')} : {week.title}
          </span>
          <div style={{ display: 'flex', alignItems: 'center', gap: '6px', flexShrink: 0 }}>
            <Tag text={durationText} bg={isFirstWeek ? "rgba(168, 85, 247, 0.15)" : "rgba(168, 85, 247, 0.08)"} color={isFirstWeek ? "#d8b4fe" : "#a855f7"} />
            {isExpanded ? <LucideIcons.ChevronDown size={12} color="#71717a" /> : <LucideIcons.ChevronRight size={12} color="#71717a" />}
          </div>
        </div>

        {isExpanded && week.days && week.days.length > 0 && (
          <div style={{ display: 'flex', flexDirection: 'column' }}>
            <div style={{ paddingLeft: '6px' }}>
               {week.days.map((day: any, idx: number) => renderDay(day, idx, monthDataId, week.id))}
            </div>
          </div>
        )}
      </div>
    );
  };

  const renderMonth = (monthMeta: any, isFirstMonth: boolean = false) => {
    const isExpanded = expandedNodes[monthMeta.id];
    const monthData = monthsData[monthMeta.id];
    
    if (isFirstMonth) {
      return (
        <div key={monthMeta.id}>
          <div onClick={() => toggleNode(monthMeta.id, 'month')} style={{ display: 'flex', alignItems: 'center', justifyContent: 'space-between', background: 'linear-gradient(145deg, rgba(30, 27, 75, 0.4) 0%, rgba(11, 15, 25, 0.4) 100%)', border: '1px solid rgba(168, 85, 247, 0.2)', borderRadius: '8px', padding: '5px 8px', marginBottom: '6px', cursor: 'pointer', boxShadow: '0 4px 15px rgba(0,0,0,0.1)' }}>
            <div style={{ display: 'flex', alignItems: 'center', gap: '6px', flex: 1, minWidth: 0 }}>
              <div style={{ background: monthMeta.bgColor, padding: '3px', borderRadius: '5px', flexShrink: 0 }}>
                <DynamicIcon name={monthMeta.iconName} size={12} color={monthMeta.color} />
              </div>
              <span style={{ fontSize: '0.62rem', fontWeight: 700, color: '#fff', lineHeight: '1.2', whiteSpace: 'nowrap', overflow: 'hidden', textOverflow: 'ellipsis', flex: 1 }}>{getMonthRealDateString(monthMeta.monthNumber)} : {monthMeta.title}</span>
            </div>
            <div style={{ display: 'flex', alignItems: 'center', gap: '4px', flexShrink: 0 }}>
              <Tag text={monthMeta.duration} bg="rgba(168, 85, 247, 0.15)" color="#d8b4fe" />
              {isExpanded ? <LucideIcons.ChevronDown size={10} color="#71717a" /> : <LucideIcons.ChevronRight size={10} color="#71717a" />}
            </div>
          </div>

          {isExpanded && monthData && monthData.weeks && (
            <div style={{ position: 'relative', marginLeft: '8px', paddingBottom: '6px' }}>
              <div style={{ position: 'absolute', top: '8px', bottom: '0', left: '0', width: '1px', background: 'rgba(168, 85, 247, 0.3)' }}></div>
              {monthData.weeks.map((week: any, idx: number) => renderWeek(week, idx === 0, monthData.id))}
            </div>
          )}
          {isExpanded && !monthData && (
            <div style={{ marginLeft: '8px', paddingLeft: '10px', fontSize: '0.6rem', color: '#71717a' }}>Loading content...</div>
          )}
        </div>
      );
    }

    return (
      <div key={monthMeta.id} onClick={() => toggleNode(monthMeta.id, 'month')} style={{ display: 'flex', alignItems: 'center', justifyContent: 'space-between', background: 'rgba(255,255,255,0.02)', border: '1px solid rgba(255,255,255,0.05)', borderRadius: '8px', padding: '6px 8px', cursor: 'pointer', marginBottom: '6px', transition: 'all 0.2s' }} onMouseEnter={(e) => { e.currentTarget.style.background = 'rgba(255,255,255,0.04)'; e.currentTarget.style.transform = 'translateX(2px)'; }} onMouseLeave={(e) => { e.currentTarget.style.background = 'rgba(255,255,255,0.02)'; e.currentTarget.style.transform = 'translateX(0)'; }}>
        <div style={{ display: 'flex', alignItems: 'center', gap: '6px', flex: 1, minWidth: 0 }}>
          <div style={{ background: monthMeta.bgColor, padding: '3px', borderRadius: '5px', flexShrink: 0 }}>
            <DynamicIcon name={monthMeta.iconName} size={12} color={monthMeta.color} />
          </div>
          <span style={{ fontSize: '0.62rem', color: '#a1a1aa', fontWeight: 500, whiteSpace: 'nowrap', overflow: 'hidden', textOverflow: 'ellipsis', flex: 1 }}>Month {monthMeta.monthNumber} : {monthMeta.title}</span>
        </div>
        <div style={{ display: 'flex', alignItems: 'center', gap: '4px', flexShrink: 0 }}>
          <Tag text={monthMeta.duration} bg="rgba(255,255,255,0.05)" color="#71717a" />
          <LucideIcons.ChevronRight size={10} color="#52525b" />
        </div>
      </div>
    );
  };

  const renderPhase = (phase: any) => {
    return (
      <div key={phase.id} style={{ display: 'flex', flexDirection: 'column', gap: '6px' }}>
        {phase.months && (
          <>
            {phase.months.length > 0 && renderMonth(phase.months[0], true)}
            {phase.months.slice(1).map((month: any) => renderMonth(month, false))}
          </>
        )}
      </div>
    );
  };

  return (
    <>
      <div className="left-sidebar" style={{
        display: 'flex', flexDirection: 'column', height: '100%',
        width: isSidebarOpen ? '215px' : '0px',
        transition: 'width 0.3s ease', background: 'transparent',
        overflow: 'hidden', flexShrink: 0
      }}>

        <div style={{ flex: 1, display: 'flex', flexDirection: 'column', overflowY: 'auto', overflowX: 'hidden', borderRight: isSidebarOpen ? '1px solid rgba(255,255,255,0.05)' : 'none', background: '#0b0f19', width: '215px', opacity: isSidebarOpen ? 1 : 0, transition: 'opacity 0.2s ease' }}>
          
          <div style={{ padding: '8px' }}>
            <NavItem iconName="Home" label="Dashboard" path="/" />
            <NavItem iconName="Map" label="Roadmap" path="/roadmap" />
            <NavItem iconName="Edit3" label="Notes" path="/notes" />
            <NavItem iconName="Award" label="Achievements" path="/achievements" />
          </div>

          <div style={{ flex: 1, padding: '6px 8px' }}>
            <div style={{ fontSize: '0.6rem', fontWeight: 700, color: '#a855f7', letterSpacing: '0.05em', marginBottom: '8px', paddingLeft: '4px' }}>
              CURRENT CURRICULUM
            </div>

            {loading ? (
              <div style={{ color: '#a1a1aa', fontSize: '0.8rem', padding: '10px' }}>Loading curriculum...</div>
            ) : (
              roadmap?.phases?.map(renderPhase)
            )}
          </div>

          <div style={{ padding: '20px 15px', borderTop: '1px solid rgba(255,255,255,0.05)', background: 'linear-gradient(0deg, rgba(30, 27, 75, 0.3) 0%, rgba(11, 15, 25, 1) 100%)' }}>
            <div style={{
              background: 'linear-gradient(135deg, rgba(255,255,255,0.05) 0%, rgba(255,255,255,0.01) 100%)',
              border: '1px solid rgba(255,255,255,0.1)',
              borderRadius: '12px',
              padding: '15px',
              display: 'flex',
              alignItems: 'center',
              justifyContent: 'space-between',
              gap: '12px'
            }}>
              <div style={{ display: 'flex', alignItems: 'center', gap: '12px' }}>
                <div style={{
                  position: 'relative', width: '42px', height: '42px', borderRadius: '50%',
                  background: 'conic-gradient(#a855f7 12%, #27272a 0)',
                  display: 'flex', alignItems: 'center', justifyContent: 'center', flexShrink: 0
                }}>
                  <div style={{
                    width: '34px', height: '34px', borderRadius: '50%',
                    background: '#0b0f19', display: 'flex', alignItems: 'center', justifyContent: 'center'
                  }}>
                    <span style={{ fontSize: '0.7rem', fontWeight: 700, color: '#fff' }}>12%</span>
                  </div>
                </div>
                
                <div style={{ display: 'flex', flexDirection: 'column', gap: '4px' }}>
                  <span style={{ fontSize: '0.75rem', fontWeight: 700, color: '#fff' }}>Overall Progress</span>
                  <span style={{ fontSize: '0.65rem', color: '#a1a1aa' }}>18/150 Days Completed</span>
                </div>
              </div>
            </div>
            <button 
              onClick={() => {
                navigate('/roadmap');
                handleItemSelect();
              }}
              style={{
              width: '100%', marginTop: '15px', padding: '12px',
              background: 'linear-gradient(135deg, #a855f7 0%, #7e22ce 100%)', color: '#fff', border: 'none', borderRadius: '10px',
              fontSize: '0.85rem', fontWeight: 700, cursor: 'pointer',
              display: 'flex', alignItems: 'center', justifyContent: 'center', gap: '8px',
              transition: 'all 0.2s', boxShadow: '0 4px 15px rgba(168, 85, 247, 0.3)'
            }} onMouseEnter={(e) => { e.currentTarget.style.transform = 'translateY(-2px)'; e.currentTarget.style.boxShadow = '0 6px 20px rgba(168, 85, 247, 0.5)'; }} onMouseLeave={(e) => { e.currentTarget.style.transform = 'translateY(0)'; e.currentTarget.style.boxShadow = '0 4px 15px rgba(168, 85, 247, 0.3)'; }}>
              View Full Roadmap
            </button>
          </div>

        </div>
      </div>
    </>
  );
};

export default Sidebar;
