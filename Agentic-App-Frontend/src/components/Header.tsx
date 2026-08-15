import { useState, useRef, useEffect } from 'react';
import { Menu, Hexagon, Calendar, ChevronDown, Zap, Award, CheckCircle2, Sparkles } from 'lucide-react';
import { useLocation, useNavigate, useSearchParams } from 'react-router-dom';
import { useLearningStore } from '../store/useLearningStore';

interface HeaderProps {
  isSidebarOpen: boolean;
  setIsSidebarOpen: (val: boolean) => void;
}

const ALL_DAYS_LIST = [
  { id: 'day001', label: 'Day 001', title: 'Variables & Numeric Data', week: 'Week 1' },
  { id: 'day002', label: 'Day 002', title: 'Collections (Lists, Tuples, Sets)', week: 'Week 1' },
  { id: 'day003', label: 'Day 003', title: 'Dictionaries & Loops', week: 'Week 1' },
  { id: 'day004', label: 'Day 004', title: 'If-Else, Arrays & AI Prompts', week: 'Week 1' },
  { id: 'day005', label: 'Day 005', title: 'Loops & Contains Duplicate', week: 'Week 1' },
  { id: 'day006', label: 'Day 006', title: 'Functions & Database Indexes', week: 'Week 1' },
  { id: 'day007', label: 'Day 007 🏆', title: 'Weekly Mastery Day (Review & Build)', week: 'Week 1', isSpecial: true },
  { id: 'day008', label: 'Day 008', title: 'Scope, Hash Maps & GROUP BY', week: 'Week 2' },
  { id: 'day009', label: 'Day 009', title: 'LC Two Sum & Role Prompting', week: 'Week 2' },
  { id: 'day010', label: 'Day 010', title: 'Modules & INNER JOIN', week: 'Week 2' },
  { id: 'day011', label: 'Day 011', title: 'File Handling & LEFT JOIN', week: 'Week 2' },
  { id: 'day012', label: 'Day 012', title: 'JSON, Two Pointers & RIGHT JOIN', week: 'Week 2' },
  { id: 'day013', label: 'Day 013', title: 'Exceptions & Valid Palindrome', week: 'Week 2' },
  { id: 'day014', label: 'Day 014 🏆', title: 'Week 2 Review & Assessment', week: 'Week 2', isSpecial: true },
  { id: 'day015', label: 'Day 015', title: 'OOP & SQL Subqueries', week: 'Week 3' },
  { id: 'day021', label: 'Day 021 🏆', title: 'Week 3 Review & Assessment', week: 'Week 3', isSpecial: true },
  { id: 'day028', label: 'Day 028 🏆', title: 'Month 1 Grand Capstone', week: 'Week 4', isSpecial: true },
];

const Header = ({ isSidebarOpen, setIsSidebarOpen }: HeaderProps) => {
  const location = useLocation();
  const navigate = useNavigate();
  const [searchParams, setSearchParams] = useSearchParams();
  const dayParam = searchParams.get('day') || 'day001';

  const [isDayDropdownOpen, setIsDayDropdownOpen] = useState(false);
  const [isProfileDropdownOpen, setIsProfileDropdownOpen] = useState(false);
  const dropdownRef = useRef<HTMLDivElement>(null);
  const profileDropdownRef = useRef<HTMLDivElement>(null);

  const { dayData, activeMissionId, xp, streak, completedTasks } = useLearningStore();

  // Close dropdown on click outside
  useEffect(() => {
    const handleClickOutside = (e: MouseEvent) => {
      if (dropdownRef.current && !dropdownRef.current.contains(e.target as Node)) {
        setIsDayDropdownOpen(false);
      }
      if (profileDropdownRef.current && !profileDropdownRef.current.contains(e.target as Node)) {
        setIsProfileDropdownOpen(false);
      }
    };
    document.addEventListener('mousedown', handleClickOutside);
    return () => document.removeEventListener('mousedown', handleClickOutside);
  }, []);

  // Get Active Mission Title
  const activeMission = dayData?.missions?.find((m: any) => m.id === activeMissionId) || dayData?.missions?.[0];
  const activeSubjectTitle = activeMission?.title || 'Programming Foundation';

  // Calculate Real Dynamic Progress %
  let totalTasks = 0;
  let finishedTasks = 0;

  if (dayData?.missions) {
    dayData.missions.forEach((m: any) => {
      if (m.tasks) {
        m.tasks.forEach((t: any) => {
          totalTasks++;
          const tKey = t.id ? `${m.id}_${t.id}` : t.id;
          if (completedTasks[t.id] || completedTasks[tKey]) {
            finishedTasks++;
          }
        });
      }
    });
  }

  const progressPercent = totalTasks > 0 
    ? Math.min(100, Math.round((finishedTasks / totalTasks) * 100))
    : 0;

  const currentDayMeta = ALL_DAYS_LIST.find(d => d.id === dayParam) || {
    id: dayParam,
    label: dayParam.replace('day', 'Day '),
    title: dayData?.title || 'Programming Foundation'
  };

  const handleSelectDay = (dayId: string) => {
    setIsDayDropdownOpen(false);
    if (location.pathname !== '/learning') {
      navigate(`/learning?day=${dayId}`);
    } else {
      setSearchParams(prev => {
        const next = new URLSearchParams(prev);
        next.set('day', dayId);
        return next;
      });
    }
  };

  return (
    <div style={{
      display: 'flex',
      alignItems: 'center',
      height: '60px',
      width: '100%',
      background: 'rgba(15, 23, 42, 0.95)',
      backdropFilter: 'blur(12px)',
      borderBottom: '1px solid rgba(255, 255, 255, 0.06)',
      flexShrink: 0,
      zIndex: 200,
      boxSizing: 'border-box',
      position: 'relative'
    }}>
      {/* Left section: Logo & Hamburger */}
      <div style={{ 
        display: 'flex', alignItems: 'center', gap: '14px', padding: '0 18px', 
        width: '280px',
        flexShrink: 0,
        boxSizing: 'border-box'
      }}>
        <div 
          onClick={() => setIsSidebarOpen(!isSidebarOpen)} 
          style={{ cursor: 'pointer', display: 'flex', alignItems: 'center', justifyContent: 'center', width: '32px', height: '32px', borderRadius: '8px', background: isSidebarOpen ? 'rgba(168, 85, 247, 0.2)' : 'rgba(255,255,255,0.05)', transition: 'all 0.2s', border: isSidebarOpen ? '1px solid rgba(168, 85, 247, 0.4)' : '1px solid rgba(255,255,255,0.06)' }}
        >
          <Menu size={18} color="#fff" />
        </div>
        
        <div 
          onClick={() => navigate('/')}
          style={{ 
            display: 'flex', alignItems: 'center', gap: '8px', fontSize: '1.15rem', fontWeight: '900', cursor: 'pointer', userSelect: 'none'
          }}
        >
          <div style={{ position: 'relative', display: 'flex', alignItems: 'center', justifyContent: 'center' }}>
            <Hexagon size={20} color="#a855f7" fill="rgba(168, 85, 247, 0.2)" strokeWidth={2.5} />
            <div style={{ position: 'absolute', width: '2px', height: '8px', background: '#a855f7', transform: 'rotate(20deg)', boxShadow: '0 0 8px #a855f7' }}></div>
          </div>
          <span style={{ background: 'linear-gradient(90deg, #fff 0%, #cbd5e1 100%)', WebkitBackgroundClip: 'text', WebkitTextFillColor: 'transparent', letterSpacing: '-0.3px' }}>
            AgenEra
          </span>
        </div>
      </div>

      {/* Right section: Navigation Bar */}
      <div id="global-header-right-slot" style={{
        flex: 1,
        display: 'flex',
        justifyContent: 'space-between',
        alignItems: 'center',
        paddingLeft: '16px',
        paddingRight: '16px',
        height: '100%'
      }}>
        {location.pathname === '/learning' && (
          <div className="top-header-section" style={{ height: '100%', boxSizing: 'border-box', display: 'flex', alignItems: 'center', width: '100%', position: 'relative' }}>
            
            {/* Left Col: Day Selector & Active Mission */}
            <div style={{ display: 'flex', alignItems: 'center', gap: '10px', minWidth: '290px', position: 'relative' }} ref={dropdownRef}>
              
              {/* Day Dropdown Trigger Button */}
              <button
                onClick={() => setIsDayDropdownOpen(!isDayDropdownOpen)}
                style={{ 
                  background: isDayDropdownOpen ? 'rgba(168, 85, 247, 0.2)' : 'rgba(255,255,255,0.06)', 
                  padding: '6px 12px', 
                  borderRadius: '8px', 
                  display: 'flex', 
                  alignItems: 'center', 
                  gap: '6px', 
                  fontSize: '0.82rem', 
                  border: isDayDropdownOpen ? '1px solid #a855f7' : '1px solid rgba(255,255,255,0.12)', 
                  cursor: 'pointer', 
                  color: '#fff', 
                  fontWeight: 800,
                  transition: 'all 0.15s ease' 
                }}
              >
                <Calendar size={13} color="#a855f7" />
                <span style={{ letterSpacing: '0.3px' }}>{currentDayMeta.label}</span>
                <ChevronDown size={13} color="#94a3b8" style={{ transform: isDayDropdownOpen ? 'rotate(180deg)' : 'rotate(0deg)', transition: 'transform 0.2s' }} />
              </button>

              {/* Day Selector Popover Dropdown Menu */}
              {isDayDropdownOpen && (
                <div style={{
                  position: 'absolute',
                  top: '42px',
                  left: '0',
                  width: '310px',
                  maxHeight: '360px',
                  background: '#0d111c',
                  border: '1px solid rgba(168, 85, 247, 0.3)',
                  borderRadius: '12px',
                  boxShadow: '0 12px 36px rgba(0, 0, 0, 0.6)',
                  overflowY: 'auto',
                  zIndex: 9999,
                  padding: '6px'
                }}>
                  <div style={{ padding: '8px 10px 6px 10px', fontSize: '0.68rem', fontWeight: 800, color: '#94a3b8', textTransform: 'uppercase', letterSpacing: '0.5px', borderBottom: '1px solid rgba(255,255,255,0.06)', marginBottom: '4px', display: 'flex', justifyContent: 'space-between', alignItems: 'center' }}>
                    <span>Select Day Curriculum</span>
                    <Sparkles size={12} color="#a855f7" />
                  </div>

                  {ALL_DAYS_LIST.map((d) => {
                    const isSelected = d.id === dayParam;
                    return (
                      <div
                        key={d.id}
                        onClick={() => handleSelectDay(d.id)}
                        style={{
                          padding: '8px 10px',
                          borderRadius: '8px',
                          cursor: 'pointer',
                          background: isSelected ? 'rgba(168, 85, 247, 0.18)' : d.isSpecial ? 'rgba(234, 179, 8, 0.08)' : 'transparent',
                          border: isSelected ? '1px solid rgba(168, 85, 247, 0.4)' : '1px solid transparent',
                          display: 'flex',
                          alignItems: 'center',
                          justifyContent: 'space-between',
                          marginBottom: '2px',
                          transition: 'all 0.15s ease'
                        }}
                        onMouseEnter={(e) => {
                          if (!isSelected) e.currentTarget.style.background = 'rgba(255,255,255,0.05)';
                        }}
                        onMouseLeave={(e) => {
                          if (!isSelected) e.currentTarget.style.background = d.isSpecial ? 'rgba(234, 179, 8, 0.08)' : 'transparent';
                        }}
                      >
                        <div style={{ display: 'flex', flexDirection: 'column', gap: '2px' }}>
                          <div style={{ display: 'flex', alignItems: 'center', gap: '6px' }}>
                            <span style={{ fontSize: '0.78rem', fontWeight: 800, color: isSelected ? '#d8b4fe' : d.isSpecial ? '#facc15' : '#ffffff' }}>
                              {d.label}
                            </span>
                            <span style={{ fontSize: '0.62rem', color: '#64748b', background: 'rgba(255,255,255,0.05)', padding: '1px 5px', borderRadius: '4px' }}>
                              {d.week}
                            </span>
                          </div>
                          <span style={{ fontSize: '0.7rem', color: '#94a3b8', whiteSpace: 'nowrap', overflow: 'hidden', textOverflow: 'ellipsis', maxWidth: '220px' }}>
                            {d.title}
                          </span>
                        </div>
                        {isSelected && <CheckCircle2 size={14} color="#c084fc" />}
                      </div>
                    );
                  })}
                </div>
              )}

              <div style={{ width: '1px', height: '16px', background: 'rgba(255,255,255,0.1)' }}></div>
              <span style={{ color: '#e2e8f0', fontSize: '0.9rem', fontWeight: 800, letterSpacing: '0.2px', whiteSpace: 'nowrap', overflow: 'hidden', textOverflow: 'ellipsis', maxWidth: '200px' }}>
                {activeSubjectTitle}
              </span>
            </div>

            {/* Middle Col: Real Dynamic Progress Bar */}
            <div style={{ display: 'flex', alignItems: 'center', justifyContent: 'center', gap: '12px', flex: 1, color: '#fff', padding: '0 16px' }}>
              <span style={{ fontSize: '0.7rem', color: '#94a3b8', fontWeight: 800, textTransform: 'uppercase', letterSpacing: '0.5px' }}>Overall Progress</span>
              <div style={{ flex: 1, maxWidth: '320px', height: '8px', background: 'rgba(255,255,255,0.06)', borderRadius: '4px', overflow: 'hidden', boxShadow: 'inset 0 1px 3px rgba(0,0,0,0.5)' }}>
                <div style={{ width: `${progressPercent}%`, height: '100%', background: 'linear-gradient(90deg, #a855f7, #3b82f6)', borderRadius: '4px', boxShadow: '0 1px 3px rgba(0,0,0,0.1)', transition: 'width 0.4s ease' }}></div>
              </div>
              <span style={{ fontSize: '0.85rem', fontWeight: '900', color: '#fff', minWidth: '36px' }}>{progressPercent}%</span>
            </div>

            {/* Right Col: Live Streak, XP, Avatar */}
            <div style={{ display: 'flex', alignItems: 'center', justifyContent: 'flex-end', gap: '12px', flexShrink: 0 }}>
              <div style={{ display: 'flex', alignItems: 'center', gap: '10px', background: 'rgba(0,0,0,0.3)', padding: '5px 12px', borderRadius: '10px', border: '1px solid rgba(255,255,255,0.08)' }}>
                <div style={{ display: 'flex', alignItems: 'center', gap: '6px', color: '#fff', fontSize: '0.78rem', fontWeight: '800' }}>
                  <Zap size={14} color="#f97316" fill="#f97316" style={{ filter: 'drop-shadow(0 0 5px rgba(249, 115, 22, 0.4))' }} /> Streak: <span style={{ color: '#fed7aa', fontWeight: '800' }}>{streak} days</span>
                </div>
                <div style={{ width: '1px', height: '14px', background: 'rgba(255,255,255,0.1)' }}></div>
                <div style={{ display: 'flex', alignItems: 'center', gap: '6px', color: '#fff', fontSize: '0.78rem', fontWeight: '800' }}>
                  <Award size={14} color="#FBBF24" style={{ filter: 'drop-shadow(0 0 5px rgba(251, 191, 36, 0.4))' }} /> XP: <span style={{ color: '#fef08a', fontWeight: '800' }}>{xp}</span>
                </div>
              </div>
              
              <div style={{ position: 'relative' }} ref={profileDropdownRef}>
                <div 
                  title="User Profile"
                  onClick={() => setIsProfileDropdownOpen(!isProfileDropdownOpen)}
                  style={{ width: '32px', height: '32px', borderRadius: '8px', background: 'linear-gradient(135deg, #7c3aed 0%, #3b82f6 100%)', display: 'flex', alignItems: 'center', justifyContent: 'center', color: '#fff', fontWeight: '900', fontSize: '0.82rem', cursor: 'pointer', boxShadow: '0 1px 3px rgba(0,0,0,0.1)', border: '1px solid rgba(255,255,255,0.15)', transition: 'transform 0.2s' }} 
                  onMouseEnter={(e) => e.currentTarget.style.transform = 'scale(1.06)'} 
                  onMouseLeave={(e) => e.currentTarget.style.transform = 'scale(1)'}
                >
                  S
                </div>
                
                {isProfileDropdownOpen && (
                  <div style={{
                    position: 'absolute',
                    top: '42px',
                    right: '0',
                    width: '160px',
                    background: '#0d111c',
                    border: '1px solid rgba(168, 85, 247, 0.3)',
                    borderRadius: '12px',
                    boxShadow: '0 12px 36px rgba(0, 0, 0, 0.6)',
                    zIndex: 9999,
                    padding: '6px'
                  }}>
                    <div 
                      onClick={() => {
                        useLearningStore.getState().setIsAuthenticated(false);
                        useLearningStore.getState().setSubscriptionStatus('FREE');
                        navigate('/login');
                      }}
                      style={{ padding: '8px 12px', cursor: 'pointer', color: '#ef4444', fontSize: '0.8rem', fontWeight: '600', borderRadius: '8px', display: 'flex', alignItems: 'center', gap: '8px' }}
                      onMouseEnter={(e) => e.currentTarget.style.background = 'rgba(239, 68, 68, 0.1)'}
                      onMouseLeave={(e) => e.currentTarget.style.background = 'transparent'}
                    >
                      Log Out
                    </div>
                  </div>
                )}
              </div>
            </div>

          </div>
        )}
      </div>
    </div>
  );
};

export default Header;
