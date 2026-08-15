import React, { useState, useEffect } from 'react';
import { 
  CheckCircle2, Terminal, ChevronRight, Lightbulb, Code, ArrowRight
} from 'lucide-react';
import { useLearningStore } from '../../store/useLearningStore';

const COLORS = {
  blue: '#3b82f6',
  cyan: '#06b6d4',
  amber: '#f59e0b',
  purple: '#a855f7',
  green: '#10b981',
  red: '#f43f5e',
  bg: '#09090b',
  panel: '#18181b',
  text: '#f8fafc',
  subtext: '#94a3b8',
  border: '#27272a',
};

export const EngineeringPracticeLab = ({ taskConfig }: { taskConfig: any }) => {
  const [activeTaskId, setActiveTaskId] = useState(taskConfig.tasks[0].id);
  const activeTask = taskConfig.tasks.find((t: any) => t.id === activeTaskId);
  
  const { updateFileContent, addFile, setActiveFileIndex, setActivePracticeTask, files } = useLearningStore();

  // Update IDE when task changes
  useEffect(() => {
    if (activeTask && activeTask.starter_code) {
      const fileName = `practice_lab/practice_${activeTaskId}.py`;
      // Check if file exists, if not add it
      if (!files.find(f => f.name === fileName)) {
        addFile(fileName, activeTask.starter_code);
      } else {
        updateFileContent(fileName, activeTask.starter_code);
      }
      
      // Let the Layout know this is the active practice task
      setActivePracticeTask(activeTask);
    }
    return () => {
      setActivePracticeTask(null);
    };
  }, [activeTaskId, activeTask, files.length]);

  // Hint System
  const [hintIndex, setHintIndex] = useState(-1);

  return (
    <div style={{ maxWidth: '1200px', margin: '0 auto', fontFamily: '"Inter", sans-serif', color: COLORS.text, paddingBottom: '120px', zoom: 0.85 }}>
      
      {/* SECTION HERO */}
      <div style={{ textAlign: 'center', marginBottom: '60px', paddingTop: '40px' }}>
        <div style={{ color: COLORS.subtext, fontSize: '0.85rem', fontWeight: 900, letterSpacing: '2px', marginBottom: '16px', textTransform: 'uppercase' }}>
          ENGINEERING PRACTICE LAB
        </div>
        <h1 style={{ fontSize: '3.5rem', fontWeight: 900, letterSpacing: '-1.5px', marginTop: 0, marginBottom: '24px', color: '#f8fafc', lineHeight: 1.1 }}>
          Practice What You Learned
        </h1>
        <p style={{ fontSize: '1.25rem', color: COLORS.subtext, fontStyle: 'italic', maxWidth: '750px', margin: '0 auto', fontWeight: 500, marginBottom: '40px' }}>
          "Don't just remember the concepts. Write the code yourself."
        </p>

        {/* MENTAL MODEL MAP */}
        <div style={{ display: 'flex', justifyContent: 'center', gap: '32px', alignItems: 'center', marginBottom: '40px' }}>
          <div style={{ background: COLORS.panel, border: `1px solid ${COLORS.border}`, padding: '24px', borderRadius: '16px', textAlign: 'left', width: '220px' }}>
            <div style={{ color: COLORS.blue, fontWeight: 900, marginBottom: '16px' }}>DAY 1</div>
            <div style={{ fontSize: '0.85rem', color: COLORS.subtext, display: 'flex', flexDirection: 'column', gap: '8px' }}>
              <div>✓ Values & Names</div>
              <div>✓ Types</div>
              <div>✓ Input</div>
              <div>✓ Program Mental Model</div>
            </div>
          </div>
          <ArrowRight color={COLORS.subtext} />
          <div style={{ background: COLORS.panel, border: `1px solid ${COLORS.border}`, padding: '24px', borderRadius: '16px', textAlign: 'left', width: '220px' }}>
            <div style={{ color: COLORS.cyan, fontWeight: 900, marginBottom: '16px' }}>DAY 2</div>
            <div style={{ fontSize: '0.85rem', color: COLORS.subtext, display: 'flex', flexDirection: 'column', gap: '8px' }}>
              <div>✓ Expressions</div>
              <div>✓ Operators & Conversion</div>
              <div>✓ Comparisons</div>
              <div>✓ Debugging</div>
            </div>
          </div>
          <ArrowRight color={COLORS.subtext} />
          <div style={{ background: 'rgba(168,85,247,0.1)', border: `1px solid rgba(168,85,247,0.3)`, padding: '24px', borderRadius: '16px', textAlign: 'center', width: '220px' }}>
            <Terminal size={32} color={COLORS.purple} style={{ marginBottom: '16px' }} />
            <div style={{ color: COLORS.purple, fontWeight: 900, fontSize: '1.1rem' }}>PRACTICE LAB</div>
          </div>
        </div>
      </div>

      <hr style={{ borderColor: COLORS.border, marginBottom: '40px' }} />

      {/* LAB WORKSPACE */}
      <div style={{ display: 'flex', gap: '32px', height: '600px' }}>
        
        {/* COL 1: TASK SELECTOR (300px) */}
        <div style={{ width: '300px', display: 'flex', flexDirection: 'column', gap: '12px', overflowY: 'auto' }}>
          <div style={{ color: COLORS.subtext, fontWeight: 900, fontSize: '0.9rem', letterSpacing: '1px', marginBottom: '8px' }}>PRACTICE TASKS</div>
          {taskConfig.tasks.map((t: any) => (
            <button 
              key={t.id}
              onClick={() => {
                setActiveTaskId(t.id);
                setHintIndex(-1);
              }}
              style={{ 
                background: activeTaskId === t.id ? COLORS.panel : 'transparent',
                border: `1px solid ${activeTaskId === t.id ? COLORS.blue : COLORS.border}`,
                padding: '16px 20px',
                borderRadius: '8px',
                color: activeTaskId === t.id ? COLORS.blue : COLORS.text,
                fontWeight: 900,
                textAlign: 'left',
                cursor: 'pointer',
                display: 'flex',
                justifyContent: 'space-between',
                alignItems: 'center',
                transition: 'all 0.2s'
              }}
            >
              <span style={{ fontSize: '0.9rem' }}>{t.title}</span>
              {activeTaskId === t.id && <ChevronRight size={16} color={COLORS.blue} />}
            </button>
          ))}
        </div>

        {/* COL 2: CURRENT TASK INFO (Flex 1) */}
        <div style={{ flex: 1, display: 'flex', flexDirection: 'column', gap: '24px' }}>
          
          {/* INSTRUCTION BANNER */}
          <div style={{ background: 'rgba(59,130,246,0.1)', border: `1px solid rgba(59,130,246,0.3)`, padding: '24px', borderRadius: '12px', display: 'flex', alignItems: 'center', gap: '16px' }}>
            <div style={{ background: COLORS.blue, padding: '12px', borderRadius: '50%' }}>
              <Code size={24} color="#fff" />
            </div>
            <div>
              <div style={{ color: COLORS.blue, fontWeight: 900, fontSize: '1.1rem', marginBottom: '4px' }}>CODE IN WORKSPACE</div>
              <div style={{ color: COLORS.text, fontSize: '0.9rem' }}>Write and run your code for this task in the VS Code editor on the right 👉</div>
            </div>
          </div>

          {/* TASK DETAILS */}
          <div style={{ background: COLORS.panel, border: `1px solid ${COLORS.border}`, borderRadius: '12px', padding: '32px', flex: 1, overflowY: 'auto' }}>
            <div style={{ color: COLORS.subtext, fontSize: '0.85rem', fontWeight: 900, marginBottom: '8px', textTransform: 'uppercase' }}>CURRENT TASK</div>
            <h3 style={{ fontSize: '1.8rem', fontWeight: 900, color: COLORS.text, marginTop: 0, marginBottom: '24px' }}>{activeTask.title}</h3>

            <div style={{ color: COLORS.cyan, fontWeight: 900, fontSize: '0.95rem', marginBottom: '12px' }}>GOAL</div>
            <p style={{ fontSize: '1.05rem', color: COLORS.text, marginBottom: '32px', lineHeight: 1.6 }}>{activeTask.goal}</p>

            <div style={{ color: COLORS.purple, fontWeight: 900, fontSize: '0.95rem', marginBottom: '12px' }}>REQUIREMENTS</div>
            <div style={{ whiteSpace: 'pre-line', fontSize: '1rem', color: COLORS.subtext, marginBottom: '32px', lineHeight: 1.6 }}>
              {activeTask.instructions}
            </div>

            {/* HINTS */}
            {activeTask.hints && (
              <div style={{ marginBottom: '32px' }}>
                <div style={{ display: 'flex', gap: '8px', alignItems: 'center', color: COLORS.amber, fontWeight: 900, fontSize: '0.95rem', marginBottom: '12px' }}>
                  <Lightbulb size={16}/> HINTS
                </div>
                {activeTask.hints.map((hint: string, i: number) => (
                  <div key={i} style={{ marginBottom: '8px' }}>
                    {hintIndex >= i ? (
                      <div style={{ background: 'rgba(245,158,11,0.1)', border: '1px solid rgba(245,158,11,0.2)', padding: '16px', borderRadius: '8px', color: COLORS.text, fontSize: '0.95rem' }}>
                        {hint}
                      </div>
                    ) : (
                      hintIndex === i - 1 ? (
                        <button onClick={() => setHintIndex(i)} style={{ background: COLORS.bg, border: `1px solid ${COLORS.border}`, color: COLORS.subtext, padding: '8px 16px', borderRadius: '6px', fontSize: '0.85rem', cursor: 'pointer', fontWeight: 600 }}>Reveal Hint {i + 1}</button>
                      ) : null
                    )}
                  </div>
                ))}
              </div>
            )}

            {/* PRACTICES CHIPS */}
            <div style={{ marginTop: '40px' }}>
              <div style={{ color: COLORS.subtext, fontSize: '0.85rem', fontWeight: 900, marginBottom: '12px' }}>SKILLS PRACTICED</div>
              <div style={{ display: 'flex', flexWrap: 'wrap', gap: '8px' }}>
                {activeTask.practices?.day1.map((p: string) => <span key={p} style={{ background: 'rgba(59,130,246,0.1)', color: COLORS.blue, padding: '6px 12px', borderRadius: '6px', fontSize: '0.8rem', fontWeight: 900 }}>D1: {p}</span>)}
                {activeTask.practices?.day2.map((p: string) => <span key={p} style={{ background: 'rgba(6,182,212,0.1)', color: COLORS.cyan, padding: '6px 12px', borderRadius: '6px', fontSize: '0.8rem', fontWeight: 900 }}>D2: {p}</span>)}
              </div>
            </div>
          </div>
        </div>
      </div>
    </div>
  );
};
