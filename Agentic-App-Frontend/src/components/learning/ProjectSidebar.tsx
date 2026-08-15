import { CheckCircle2 } from 'lucide-react';
import { useSearchParams } from 'react-router-dom';
import { useLearningStore } from '../../store/useLearningStore';
import { DAY_PROJECT_SPECS } from './ProjectBriefView';

export const ProjectSidebar: React.FC = () => {
  const { dayData, activeMissionId, projectTests, files, setActiveFileIndex } = useLearningStore();
  const [searchParams] = useSearchParams();

  const activeMission = dayData?.missions?.find((m: any) => m.id === activeMissionId);
  const activeTask = activeMission?.tasks?.[0]; 

  if (!activeTask) return null;
  
  // Resolve activeDayKey based on current context
  const dayIdParam = dayData?.id || searchParams.get('day') || 'day003';
  let activeDayKey = dayIdParam.toLowerCase().replace(/[^a-z0-9]/g, '');
  const dayMatch = activeDayKey.match(/^day(\d+)$/);
  if (dayMatch) {
    activeDayKey = `day${dayMatch[1].padStart(3, '0')}`;
  }

  // Fallback to DAY_PROJECT_SPECS if the task itself doesn't have projectDetails
  const spec = DAY_PROJECT_SPECS[activeDayKey];
  
  // Prioritize DAY_PROJECT_SPECS if available, then fallback to activeTask.projectDetails
  const p = spec ? {
    title: spec.title,
    difficulty: spec.difficulty,
    description: spec.description,
    time: spec.time,
    xp: spec.xp,
    concepts: spec.skillsUnlocked || [],
    requirements: spec.requirements || [],
    bonus: spec.bonusChallenges?.map((b: any) => b.title) || [],
    expectedOutput: typeof spec.exampleDashboard === 'string' ? spec.exampleDashboard : ''
  } : (activeTask.projectDetails || {
    title: activeTask.projectName || "CLI Number Analyzer",
    difficulty: 'Beginner+',
    description: 'Build an interactive command-line analytics application in Python that analyzes numbers entered by the user using loops, lists, conditionals, and dictionaries.',
    time: activeTask.time || '2 hr',
    xp: '+300 XP',
    concepts: ['Variables', 'Lists', 'Dictionaries', 'if-else', 'for Loop', 'while Loop', 'Input'],
    requirements: [
      "Menu System: Display 10 interactive menu options (1-10)",
      "Input Parsing: Accept space-separated numbers (e.g. 10 25 18 25 42 7)",
      "Display Numbers: Print formatted list of all entered numbers",
      "Max & Min: Find largest (42) and smallest (7) values",
      "Calculate Average: Compute sum / length formatted to 2 decimals",
      "Filter Even & Odd: Separate even (10, 18, 42) and odd (25, 25, 7) numbers",
      "Search Feature: Return matching positions (e.g. 2, 4) or 'Not Found'",
      "Check Duplicates: Detect repeated numbers (e.g. 25) or 'No Duplicates'",
      "Graceful Exit: Exit loop with a clean thank-you message"
    ],
    bonus: [
      "Count total Even & Odd numbers",
      "Remove duplicates & sort ascending/descending",
      "Sum of all numbers, Median & Frequency Counter"
    ],
    expectedOutput: `========= Number Analyzer =========\n1. Enter Numbers\n2. Display All Numbers\n3. Find Maximum\n4. Find Minimum\n5. Calculate Average\n6. Show Even Numbers\n7. Show Odd Numbers\n8. Search Number\n9. Check Duplicate Numbers\n10. Exit`
  });

  return (
    <div style={{
      width: '320px',
      minWidth: '320px',
      background: '#0b0f19',
      borderRight: '1px solid rgba(255,255,255,0.05)',
      display: 'flex',
      flexDirection: 'column',
      height: '100%',
      overflowY: 'auto'
    }}>
      <div style={{ padding: '20px', display: 'flex', flexDirection: 'column', gap: '16px' }}>
        
        {/* Header Title Card */}
        <div style={{
          background: 'rgba(255, 255, 255, 0.02)',
          border: '1px solid rgba(255, 255, 255, 0.08)',
          borderRadius: '12px',
          padding: '16px'
        }}>
          <div style={{ display: 'flex', alignItems: 'center', justifyContent: 'space-between', marginBottom: '8px' }}>
            <span style={{ background: 'rgba(16, 185, 129, 0.15)', color: '#10b981', padding: '3px 10px', borderRadius: '10px', fontSize: '0.7rem', fontWeight: 700 }}>
              {p.difficulty}
            </span>
            <div style={{ fontSize: '0.74rem', color: '#94a3b8' }}>
              {p.time} • <span style={{ color: '#eab308', fontWeight: 700 }}>{p.xp}</span>
            </div>
          </div>
          <h2 style={{ fontSize: '1.1rem', fontWeight: 800, color: '#ffffff', margin: 0, lineHeight: '1.35' }}>
            {p.title}
          </h2>
        </div>

        {/* Objective / Question Card */}
        <div style={{
          background: 'rgba(255, 255, 255, 0.02)',
          border: '1px solid rgba(255, 255, 255, 0.08)',
          borderRadius: '12px',
          padding: '16px'
        }}>
          <div style={{ fontSize: '0.82rem', fontWeight: 800, color: '#ffffff', marginBottom: '8px', display: 'flex', alignItems: 'center', gap: '6px' }}>
            <span style={{ color: '#a855f7' }}>📌</span> Mission Objective
          </div>
          <p style={{ margin: 0, color: '#cbd5e1', fontSize: '0.85rem', lineHeight: '1.55', fontWeight: 500 }}>
            {p.description}
          </p>
        </div>

        {/* Requirements / Tasks Checklist Card */}
        <div style={{
          background: 'rgba(255, 255, 255, 0.02)',
          border: '1px solid rgba(255, 255, 255, 0.08)',
          borderRadius: '12px',
          padding: '16px'
        }}>
          <h3 style={{ fontSize: '0.82rem', fontWeight: 800, color: '#ffffff', marginBottom: '12px', display: 'flex', alignItems: 'center', gap: '6px', margin: 0 }}>
            <span style={{ color: '#10b981' }}>🎯</span> Requirements Checklist
          </h3>
          <div style={{ display: 'flex', flexDirection: 'column', gap: '10px', marginTop: '10px' }}>
            {p.requirements.map((req: string, i: number) => {
              const test = projectTests[i];
              const isPassed = test?.status === 'Passed';
              const isRunning = test?.status === 'Running';
              const isFailed = test?.status === 'Failed';

              return (
                <div key={i} style={{ display: 'flex', alignItems: 'flex-start', gap: '8px' }}>
                  {isPassed && (
                    <CheckCircle2 size={15} color="#10b981" style={{ marginTop: '2px', flexShrink: 0 }} />
                  )}
                  {isRunning && (
                    <div style={{ width: '13px', height: '13px', borderRadius: '50%', border: '2px solid #3b82f6', borderTopColor: 'transparent', animation: 'spin 1s linear infinite', marginTop: '3px', flexShrink: 0 }} />
                  )}
                  {isFailed && (
                    <div style={{ width: '14px', height: '14px', borderRadius: '50%', border: '1px solid #ef4444', display: 'flex', alignItems: 'center', justifyContent: 'center', marginTop: '2px', flexShrink: 0, color: '#ef4444', fontSize: '9px', fontWeight: 700 }}>✕</div>
                  )}
                  {!isPassed && !isRunning && !isFailed && (
                    <div style={{ width: '14px', height: '14px', borderRadius: '50%', border: '1.5px solid #4b5563', marginTop: '2px', flexShrink: 0 }} />
                  )}
                  <span style={{ color: isPassed ? '#e2e8f0' : '#a1a1aa', fontSize: '0.8rem', lineHeight: '1.4', fontWeight: isPassed ? 600 : 400, transition: 'color 0.2s' }}>{req}</span>
                </div>
              );
            })}
          </div>
        </div>

        {p.bonus && p.bonus.length > 0 && (
          <div style={{ paddingTop: '25px', paddingBottom: p.expectedOutput ? '25px' : '0', borderBottom: p.expectedOutput ? '1px solid rgba(255,255,255,0.05)' : 'none' }}>
            <h3 style={{ fontSize: '0.9rem', fontWeight: 600, color: '#eab308', marginBottom: '15px', display: 'flex', alignItems: 'center', gap: '8px' }}>
              <span style={{ color: '#eab308' }}>⭐</span> Bonus Features (Optional)
            </h3>
            <ul style={{ color: '#a1a1aa', fontSize: '0.85rem', paddingLeft: '20px', margin: 0, display: 'flex', flexDirection: 'column', gap: '10px' }}>
              {p.bonus.map((b: string, i: number) => {
                let targetExt = '';
                if (b.toLowerCase().includes('sql')) targetExt = '.sql';
                else if (b.toLowerCase().includes('api') || b.toLowerCase().includes('curl')) targetExt = '.sh';
                
                return (
                  <li 
                    key={i}
                    onClick={() => {
                      if (targetExt) {
                        const fileIdx = files.findIndex(f => f.name.endsWith(targetExt));
                        if (fileIdx !== -1) setActiveFileIndex(fileIdx);
                      }
                    }}
                    style={{ 
                      cursor: targetExt ? 'pointer' : 'default',
                      textDecoration: targetExt ? 'underline' : 'none',
                      color: targetExt ? '#38bdf8' : '#a1a1aa',
                      transition: 'color 0.2s'
                    }}
                    onMouseEnter={(e) => {
                      if (targetExt) e.currentTarget.style.color = '#7dd3fc';
                    }}
                    onMouseLeave={(e) => {
                      if (targetExt) e.currentTarget.style.color = '#38bdf8';
                    }}
                    title={targetExt ? `Click to open the ${targetExt} bonus file` : ''}
                  >
                    {b}
                  </li>
                );
              })}
            </ul>
          </div>
        )}

        {p.expectedOutput && (
          <div style={{ paddingTop: '25px', paddingBottom: '10px' }}>
            <h3 style={{ fontSize: '0.9rem', fontWeight: 600, color: '#38bdf8', marginBottom: '15px', display: 'flex', alignItems: 'center', gap: '8px' }}>
              <span style={{ color: '#38bdf8' }}>💻</span> Expected Output
            </h3>
            <div style={{ background: '#1e1e2e', padding: '15px', borderRadius: '8px', border: '1px solid rgba(255,255,255,0.05)', overflowX: 'auto' }}>
              <pre style={{ margin: 0, color: '#a1a1aa', fontSize: '0.75rem', fontFamily: 'monospace', lineHeight: '1.5' }}>
                {typeof p.expectedOutput === 'string' ? p.expectedOutput.replace(/\\n/g, '\n') : p.expectedOutput}
              </pre>
            </div>
          </div>
        )}
        
      </div>
    </div>
  );
};
