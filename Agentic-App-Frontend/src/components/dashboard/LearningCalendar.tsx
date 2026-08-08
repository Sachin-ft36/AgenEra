import React from 'react';
import { CalendarDays, ChevronLeft, ChevronRight, ChevronDown, CheckCircle2, Activity } from 'lucide-react';
import { useDashboardStore } from '../../store/useDashboardStore';
import { ActivityEngine } from '../../engines/ActivityEngine';
import type { DayHistory } from '../../services/HistoryService';

export const LearningCalendar: React.FC = () => {
  const { 
    heatmapHistory, 
    hoveredDay, 
    setHoveredDay, 
    selectedDay, 
    setSelectedDay 
  } = useDashboardStore();

  const heatmapCols = 53;
  const todayDate = new Date();
  
  // Calculate grid data based on actual history map
  const renderHeatmap = () => {
    const grid: { dateStr: string, score: number, data: DayHistory | null, monthLabel?: string }[][] = Array.from({ length: 7 }, () => Array(heatmapCols).fill(null));
    
    // We walk backwards from today to fill 53 weeks
    let currentDate = new Date();
    currentDate.setDate(currentDate.getDate() - currentDate.getDay() + 6); // Set to Saturday of current week

    let lastMonth = -1;

    for (let col = heatmapCols - 1; col >= 0; col--) {
      for (let row = 6; row >= 0; row--) {
        const dateStr = currentDate.toISOString().split('T')[0];
        const dayData = heatmapHistory[dateStr] || null;
        let score = 0;
        
        // Only calculate score for past/current dates
        if (currentDate <= todayDate && dayData) {
          score = ActivityEngine.calculateScore(dayData);
        }
        
        let monthLabel = undefined;
        // If it's the first day of the week (Sunday) and month changed
        if (row === 0) {
           const month = currentDate.getMonth();
           if (month !== lastMonth) {
             monthLabel = currentDate.toLocaleString('default', { month: 'short' });
             lastMonth = month;
           }
        }
        
        grid[row][col] = { dateStr, score, data: dayData, monthLabel };
        
        // Move back one day
        currentDate.setDate(currentDate.getDate() - 1);
      }
    }
    return grid;
  };

  const heatmapGrid = renderHeatmap();

  return (
    <>
      <div style={{ background: 'linear-gradient(145deg, rgba(11, 15, 25, 0.95) 0%, rgba(45, 27, 105, 0.15) 100%)', border: '1px solid rgba(157, 78, 221, 0.2)', borderRadius: '16px', padding: '16px', display: 'flex', flexDirection: 'column', justifyContent: 'space-between', boxShadow: '0 8px 30px rgba(0,0,0,0.3)', transition: 'all 0.3s', height: '100%', boxSizing: 'border-box' }} onMouseEnter={(e) => { e.currentTarget.style.boxShadow = '0 12px 40px rgba(157, 78, 221, 0.15)'; }} onMouseLeave={(e) => { e.currentTarget.style.boxShadow = '0 8px 30px rgba(0,0,0,0.3)'; }}>
        
        {/* Header Row */}
        <div style={{ display: 'flex', justifyContent: 'space-between', alignItems: 'flex-start', borderBottom: '1px solid rgba(157, 78, 221, 0.1)', paddingBottom: '10px', marginBottom: '10px' }}>
          <div style={{ display: 'flex', gap: '8px' }}>
            <div style={{ background: 'linear-gradient(135deg, rgba(157, 78, 221, 0.2), rgba(157, 78, 221, 0.4))', border: '1px solid rgba(157, 78, 221, 0.5)', width: '24px', height: '24px', borderRadius: '50%', display: 'flex', alignItems: 'center', justifyContent: 'center', color: '#d8b4fe', flexShrink: 0, boxShadow: '0 0 15px rgba(157, 78, 221, 0.2)' }}>
              <CalendarDays size={12} />
            </div>
            <div>
              <h2 style={{ color: '#fff', fontSize: '0.75rem', fontWeight: '700', margin: '0 0 2px 0' }}>Learning Calendar</h2>
              <p style={{ color: '#a1a1aa', fontSize: '0.65rem', margin: 0 }}>Keep learning. Keep growing.</p>
            </div>
          </div>
          
          <div style={{ display: 'none', alignItems: 'center', gap: '8px', background: '#191924', border: '1px solid rgba(255,255,255,0.05)', padding: '4px 10px', borderRadius: '6px', cursor: 'pointer' }}>
            <CalendarDays size={12} color="#a1a1aa" />
            <span style={{ color: '#fff', fontSize: '0.65rem', fontWeight: '500' }}>August 2026</span>
            <ChevronDown size={12} color="#a1a1aa" />
          </div>
        </div>

        {/* Navigation Row */}
        <div style={{ display: 'flex', justifyContent: 'space-between', alignItems: 'center', marginBottom: '10px' }}>
          <h3 style={{ color: '#fff', fontSize: '0.75rem', fontWeight: '800', margin: 0 }}>Activity Graph</h3>
          <div style={{ display: 'flex', alignItems: 'center', gap: '6px' }}>
            <div style={{ background: '#191924', border: '1px solid rgba(255,255,255,0.05)', padding: '4px 6px', borderRadius: '4px', cursor: 'pointer', display: 'flex', alignItems: 'center', justifyContent: 'center' }}>
              <ChevronLeft size={12} color="#a1a1aa" />
            </div>
            <div style={{ background: '#191924', border: '1px solid rgba(255,255,255,0.05)', padding: '4px 8px', borderRadius: '4px', cursor: 'pointer', color: '#a1a1aa', fontSize: '0.65rem' }}>
              Today
            </div>
            <div style={{ background: '#191924', border: '1px solid rgba(255,255,255,0.05)', padding: '4px 6px', borderRadius: '4px', cursor: 'pointer', display: 'flex', alignItems: 'center', justifyContent: 'center' }}>
              <ChevronRight size={12} color="#a1a1aa" />
            </div>
          </div>
        </div>

        {/* Heatmap Grid (Inner Design) */}
        <div style={{ display: 'flex', gap: '8px', justifyContent: 'flex-start' }}>
          <div style={{ display: 'flex', flexDirection: 'column', gap: '3px', justifyContent: 'space-between', color: '#a1a1aa', fontSize: '0.65rem', fontWeight: '500', paddingTop: '15px', paddingBottom: '3px' }}>
            <span style={{ visibility: 'hidden', height: '10px' }}>Sun</span>
            <span style={{ height: '10px', lineHeight: '10px' }}>Mon</span>
            <span style={{ visibility: 'hidden', height: '10px' }}>Tue</span>
            <span style={{ height: '10px', lineHeight: '10px' }}>Wed</span>
            <span style={{ visibility: 'hidden', height: '10px' }}>Thu</span>
            <span style={{ height: '10px', lineHeight: '10px' }}>Fri</span>
            <span style={{ visibility: 'hidden', height: '10px' }}>Sat</span>
          </div>
          
          <div style={{ overflowX: 'auto', paddingBottom: '3px', display: 'flex', justifyContent: 'flex-start' }}>
            <div style={{ display: 'flex', gap: '3px', minWidth: 'min-content' }}>
              {heatmapGrid[0].map((_, colIndex) => (
                <div key={colIndex} style={{ display: 'flex', flexDirection: 'column', gap: '3px' }}>
                  {/* Month Label Row */}
                  <div style={{ color: '#a1a1aa', fontSize: '0.6rem', fontWeight: '500', marginBottom: '2px', height: '10px', position: 'relative', left: '-4px' }}>
                    {heatmapGrid[0][colIndex].monthLabel || ''}
                  </div>
                  
                  {/* Grid Cells */}
                  {heatmapGrid.map((row, rowIndex) => {
                    const cell = row[colIndex];
                    let bg = 'rgba(255,255,255,0.03)';
                    if (cell.score === 1) bg = '#3b1c6d';
                    if (cell.score === 2) bg = '#5b28a2';
                    if (cell.score === 3) bg = '#8438db';
                    if (cell.score === 4) bg = '#a855f7';
                    
                    return (
                      <div key={rowIndex} 
                        style={{
                          width: '10px', height: '10px', borderRadius: '2px', background: bg, cursor: 'pointer', transition: 'all 0.2s cubic-bezier(0.4, 0, 0.2, 1)',
                          boxShadow: cell.score > 0 ? `0 0 4px ${bg}60` : 'none', border: cell.score === 0 ? '1px solid rgba(255,255,255,0.02)' : 'none'
                        }} 
                        onMouseEnter={(e) => { 
                          e.currentTarget.style.transform='scale(1.25)'; 
                          if (cell.score > 0) e.currentTarget.style.boxShadow = `0 0 10px ${bg}AA`; 
                          else e.currentTarget.style.background = 'rgba(255,255,255,0.1)';
                          setHoveredDay({ dateStr: cell.dateStr, data: cell.data, x: e.clientX, y: e.clientY });
                        }} 
                        onMouseLeave={(e) => { 
                          e.currentTarget.style.transform='scale(1)'; 
                          e.currentTarget.style.boxShadow = cell.score > 0 ? `0 0 4px ${bg}60` : 'none';
                          if (cell.score === 0) e.currentTarget.style.background = 'rgba(255,255,255,0.03)';
                          setHoveredDay(null);
                        }}
                        onClick={() => {
                          setSelectedDay({ dateStr: cell.dateStr, data: cell.data });
                        }}
                      ></div>
                    );
                  })}
                </div>
              ))}
            </div>
          </div>
        </div>
        
        <div style={{ display: 'flex', justifyContent: 'flex-end', alignItems: 'center', gap: '4px', marginTop: '10px', fontSize: '0.65rem', color: '#a1a1aa' }}>
          <span>Less</span>
          <div style={{ width: '8px', height: '8px', borderRadius: '1px', background: 'rgba(255,255,255,0.03)', border: '1px solid rgba(255,255,255,0.05)' }}></div>
          <div style={{ width: '8px', height: '8px', borderRadius: '1px', background: '#3b1c6d' }}></div>
          <div style={{ width: '8px', height: '8px', borderRadius: '1px', background: '#5b28a2' }}></div>
          <div style={{ width: '8px', height: '8px', borderRadius: '1px', background: '#8438db' }}></div>
          <div style={{ width: '8px', height: '8px', borderRadius: '1px', background: '#a855f7' }}></div>
          <span>More</span>
        </div>
      </div>

      {/* RICH HOVER TOOLTIP */}
      {hoveredDay && (
        <div style={{
          position: 'fixed',
          top: hoveredDay.y - 10,
          left: hoveredDay.x + 15,
          background: '#0b0f19',
          border: '1px solid #3b1f5c',
          borderRadius: '8px',
          padding: '12px',
          boxShadow: '0 10px 25px rgba(0,0,0,0.5)',
          zIndex: 100,
          pointerEvents: 'none',
          minWidth: '200px',
          transform: 'translateY(-50%)'
        }}>
          <div style={{ color: '#fff', fontSize: '0.85rem', fontWeight: 'bold', marginBottom: '8px', borderBottom: '1px solid rgba(255,255,255,0.1)', paddingBottom: '6px' }}>
            {new Date(hoveredDay.dateStr).toLocaleDateString('en-US', { month: 'long', day: 'numeric', year: 'numeric' })}
          </div>
          
          <div style={{ display: 'flex', justifyContent: 'space-between', marginBottom: '10px' }}>
            <span style={{ color: '#a1a1aa', fontSize: '0.75rem' }}>Study Time</span>
            <span style={{ color: '#fff', fontSize: '0.75rem', fontWeight: 'bold' }}>
              {hoveredDay.data ? Math.floor(hoveredDay.data.studyTime / 60) + 'h ' + (hoveredDay.data.studyTime % 60) + 'm' : '0m'}
            </span>
          </div>

          {hoveredDay.data && Object.entries(hoveredDay.data.subjects).map(([subject, topics]) => {
            if (topics.length === 0) return null;
            return (
              <div key={subject} style={{ marginBottom: '8px' }}>
                <div style={{ color: '#9d4edd', fontSize: '0.7rem', fontWeight: 'bold', textTransform: 'uppercase', marginBottom: '2px' }}>{subject}</div>
                {topics.map(topic => (
                  <div key={topic} style={{ display: 'flex', alignItems: 'center', gap: '4px', color: '#e2e8f0', fontSize: '0.75rem' }}>
                    <CheckCircle2 size={12} color="#10b981" /> {topic}
                  </div>
                ))}
              </div>
            );
          })}
          
          {!hoveredDay.data && (
            <div style={{ color: '#64748b', fontSize: '0.75rem', fontStyle: 'italic' }}>No activity</div>
          )}
        </div>
      )}

      {/* LEETCODE STYLE SIDE DRAWER */}
      {selectedDay && (
        <>
          {/* Backdrop */}
          <div 
            style={{ position: 'fixed', top: 0, left: 0, right: 0, bottom: 0, background: 'rgba(0,0,0,0.5)', zIndex: 999 }}
            onClick={() => setSelectedDay(null)}
          ></div>
          
          {/* Drawer */}
          <div style={{
            position: 'fixed', top: 0, right: 0, bottom: 0, width: '350px', background: '#0b0f19', borderLeft: '1px solid #1e1b4b',
            boxShadow: '-10px 0 30px rgba(0,0,0,0.5)', zIndex: 1000, padding: '24px', overflowY: 'auto',
            transform: 'translateX(0)', transition: 'transform 0.3s cubic-bezier(0.4, 0, 0.2, 1)'
          }}>
            <div style={{ display: 'flex', justifyContent: 'space-between', alignItems: 'center', marginBottom: '20px' }}>
              <h2 style={{ color: '#fff', margin: 0, fontSize: '1.25rem', fontWeight: '800' }}>Activity Detail</h2>
              <div style={{ cursor: 'pointer', color: '#a1a1aa' }} onClick={() => setSelectedDay(null)}>✕</div>
            </div>

            <div style={{ color: '#9d4edd', fontSize: '1rem', fontWeight: 'bold', marginBottom: '20px' }}>
              {new Date(selectedDay.dateStr).toLocaleDateString('en-US', { month: 'long', day: 'numeric', year: 'numeric' })}
            </div>

            {selectedDay.data && ActivityEngine.calculateScore(selectedDay.data) > 0 ? (
              <div>
                <div style={{ display: 'grid', gridTemplateColumns: '1fr 1fr', gap: '12px', marginBottom: '20px' }}>
                  <div style={{ background: 'rgba(255,255,255,0.03)', border: '1px solid rgba(255,255,255,0.05)', borderRadius: '10px', padding: '12px' }}>
                    <div style={{ color: '#a1a1aa', fontSize: '0.75rem', marginBottom: '4px' }}>Study Time</div>
                    <div style={{ color: '#fff', fontSize: '1.2rem', fontWeight: 'bold' }}>{selectedDay.data.studyTime} mins</div>
                  </div>
                  <div style={{ background: 'rgba(255,255,255,0.03)', border: '1px solid rgba(255,255,255,0.05)', borderRadius: '10px', padding: '12px' }}>
                    <div style={{ color: '#a1a1aa', fontSize: '0.75rem', marginBottom: '4px' }}>Completed Tasks</div>
                    <div style={{ color: '#fff', fontSize: '1.2rem', fontWeight: 'bold' }}>{(selectedDay.data as any).completedTasks?.length || 0}</div>
                  </div>
                  <div style={{ background: 'rgba(255,255,255,0.03)', border: '1px solid rgba(255,255,255,0.05)', borderRadius: '10px', padding: '12px' }}>
                    <div style={{ color: '#a1a1aa', fontSize: '0.75rem', marginBottom: '4px' }}>Activity Score</div>
                    <div style={{ color: '#9d4edd', fontSize: '1.2rem', fontWeight: 'bold' }}>{ActivityEngine.calculateScore(selectedDay.data)} pts</div>
                  </div>
                  <div style={{ background: 'rgba(255,255,255,0.03)', border: '1px solid rgba(255,255,255,0.05)', borderRadius: '10px', padding: '12px' }}>
                    <div style={{ color: '#a1a1aa', fontSize: '0.75rem', marginBottom: '4px' }}>XP Earned</div>
                    <div style={{ color: '#FBBF24', fontSize: '1.1rem', fontWeight: 'bold' }}>+{selectedDay.data.studyTime > 0 ? 150 : 0} XP</div>
                  </div>
                </div>

                {/* Topics Detail */}
                <h3 style={{ color: '#fff', fontSize: '0.9rem', marginBottom: '12px' }}>Completed Topics</h3>
                {Object.entries(selectedDay.data.subjects || {}).map(([subject, topics]) => {
                  if (!Array.isArray(topics) || topics.length === 0) return null;
                  return (
                    <div key={subject} style={{ marginBottom: '16px' }}>
                      <div style={{ display: 'flex', alignItems: 'center', gap: '8px', marginBottom: '8px' }}>
                        <div style={{ width: '8px', height: '8px', borderRadius: '50%', background: '#9d4edd' }}></div>
                        <span style={{ color: '#e2e8f0', fontSize: '0.85rem', fontWeight: 'bold', textTransform: 'capitalize' }}>{subject}</span>
                      </div>
                      <div style={{ paddingLeft: '16px', display: 'flex', flexDirection: 'column', gap: '6px' }}>
                        {topics.map(topic => (
                          <div key={topic} style={{ display: 'flex', alignItems: 'center', gap: '8px', color: '#a1a1aa', fontSize: '0.8rem' }}>
                            <CheckCircle2 size={14} color="#10b981" /> {topic}
                          </div>
                        ))}
                      </div>
                    </div>
                  );
                })}

                <div style={{ height: '1px', background: 'rgba(255,255,255,0.1)', margin: '20px 0' }}></div>

                {/* Resources Used */}
                <h3 style={{ color: '#fff', fontSize: '0.9rem', marginBottom: '12px' }}>Resources Used</h3>
                <div style={{ display: 'flex', flexWrap: 'wrap', gap: '8px' }}>
                  <span style={{ background: 'rgba(255,255,255,0.05)', border: '1px solid rgba(255,255,255,0.1)', padding: '4px 10px', borderRadius: '15px', color: '#a1a1aa', fontSize: '0.75rem' }}>Official Docs</span>
                  <span style={{ background: 'rgba(255,255,255,0.05)', border: '1px solid rgba(255,255,255,0.1)', padding: '4px 10px', borderRadius: '15px', color: '#a1a1aa', fontSize: '0.75rem' }}>Corey Schafer (YouTube)</span>
                  <span style={{ background: 'rgba(255,255,255,0.05)', border: '1px solid rgba(255,255,255,0.1)', padding: '4px 10px', borderRadius: '15px', color: '#a1a1aa', fontSize: '0.75rem' }}>Leetcode</span>
                </div>
              </div>
            ) : (
              <div style={{ color: '#a1a1aa', fontSize: '0.9rem', textAlign: 'center', marginTop: '50px' }}>
                <Activity size={32} color="#3b1f5c" style={{ margin: '0 auto 10px auto' }} />
                No activity recorded on this day.
              </div>
            )}
          </div>
        </>
      )}
    </>
  );
};
