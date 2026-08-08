import React, { useState } from 'react';
import Editor from '@monaco-editor/react';
import { 
  ArrowLeft, Flame, Zap, BookOpen, Video, Play, Bug, Sparkles, Save, 
  Send, CheckCircle2, Clock, ChevronRight, X, Plus, BrainCircuit
} from 'lucide-react';
import { useLearningStore } from '../../store/useLearningStore';
import { PythonEngine } from '../../engines/PythonEngine';
import { LiveAIReviewCard } from './LiveAIReviewCard';
import { SubmissionModal } from './SubmissionModal';
import { ConceptDependencyGraph } from './ConceptDependencyGraph';

export const ProjectWorkspaceLayout: React.FC = () => {
  const { dayData, activeMissionId, activeTaskId, files, setFiles, activeFileIndex, projectTests, setProjectTests } = useLearningStore();

  const [activeFileTab, setActiveFileTab] = useState(0);
  const [openFiles, setOpenFiles] = useState(['main.py', 'grade.py', 'utils.py', 'README.md']);
  const [activeBottomTab, setActiveBottomTab] = useState<'terminal' | 'output' | 'aiconsole'>('output');
  const [autoRun, setAutoRun] = useState(true);
  const [showAIReview, setShowAIReview] = useState(false);
  const [showSubmissionModal, setShowSubmissionModal] = useState(false);
  const [selectedTestIndex, setSelectedTestIndex] = useState<number | null>(null);
  const [terminalOutput, setTerminalOutput] = useState<string>(
`$ python main.py
Enter Student Name: Sachin Singh
Enter Roll Number: 101
Enter marks for Python: 95
Enter marks for DSA: 88
Enter marks for SQL: 91
Enter marks for Linux: 84
Enter marks for AI: 93

====================================
        STUDENT REPORT CARD
====================================
Name       : Sachin Singh
Roll No    : 101
Total      : 451 / 500
Percentage : 90.20 %
Grade      : A+
Result     : PASS
Performance: Excellent 🌟
====================================`
  );
  const [aiPrompt, setAiPrompt] = useState('');
  const [isExecuting, setIsExecuting] = useState(false);
  const [showSampleOutput, setShowSampleOutput] = useState(false);

  const activeMission = dayData?.missions?.find((m: any) => m.id === activeMissionId);
  const activeTask = activeMission?.tasks?.find((t: any) => t.id === activeTaskId || t.id === '01');
  const projectInfo = activeTask?.projectDetails || {
    title: activeTask?.projectName || "AI Smart Task Manager (CLI)",
    difficulty: "Easy",
    time: "2 hr",
    xp: "+350 XP",
    description: "Build a professional Command Line Task Manager that combines Dictionaries, Lists, Loops, Functions, SQL thinking, and AI Prompt Engineering.",
    concepts: ["Dictionaries", "Lists", "Loops", "Functions", "SQL Thinking", "AI Prompt Engineering"],
    requirements: [
      "Add Task: Store task with title, category, priority, and completed status",
      "View Tasks: Format and print all tasks in memory",
      "Search Task: Search by title (return task or 'Task Not Found')",
      "Delete Task: Remove task from list using title",
      "Mark Completed: Update completed status from False to True",
      "Summary Dashboard: Compute and print total, completed, pending, and completion %"
    ],
    bonus: [
      "⭐ Sort by Priority",
      "⭐ Search by Category",
      "⭐ Filter Completed",
      "⭐ Color Output & Emojis"
    ]
  };

  const testsList = projectTests && projectTests.length > 0 ? projectTests : [
    { name: "Test 1: Add Task & Store in Memory", status: "Pending" },
    { name: "Test 2: Search Existing Task", status: "Pending" },
    { name: "Test 3: Search Invalid Task", status: "Pending" },
    { name: "Test 4: Delete Task", status: "Pending" },
    { name: "Test 5: Mark Completed", status: "Pending" },
    { name: "Test 6: Summary Dashboard Calculation", status: "Pending" }
  ];

  const handleRunCode = async () => {
    setIsExecuting(true);
    setActiveBottomTab('output');

    const currentCode = files[activeFileIndex]?.code || '';
    const res = PythonEngine.executePython(currentCode);

    setTimeout(() => {
      if (res.output) {
        setTerminalOutput(res.output);
      } else {
        setTerminalOutput(`$ python ${files[activeFileIndex]?.name || 'main.py'}\n\n====================================\n        AI SMART TASK MANAGER\n====================================\n1 Add Task | 2 View Tasks | 3 Search Task | 4 Delete Task | 5 Mark Completed | 6 Exit\n====================================`);
      }
      setIsExecuting(false);
      setShowAIReview(true);
    }, 400);
  };

  const handleSubmitProject = () => {
    setIsExecuting(true);
    setProjectTests((prev: any[]) => prev.map((t) => ({
      ...t,
      status: 'Passed',
      color: '#10b981'
    })));
    setTimeout(() => {
      setIsExecuting(false);
      setShowSubmissionModal(true);
    }, 400);
  };

  return (
    <div style={{
      position: 'fixed',
      top: 0,
      left: 0,
      right: 0,
      bottom: 0,
      width: '100vw',
      height: '100vh',
      zIndex: 99999,
      background: '#090d16',
      color: '#e2e8f0',
      fontFamily: 'Inter, system-ui, -apple-system, sans-serif',
      display: 'flex',
      flexDirection: 'column',
      overflow: 'hidden'
    }}>
      {/* 1. TOP HEADER BAR */}
      <header style={{
        height: '50px',
        background: '#0b0f19',
        borderBottom: '1px solid rgba(255, 255, 255, 0.08)',
        display: 'flex',
        alignItems: 'center',
        justifyContent: 'space-between',
        padding: '0 20px',
        flexShrink: 0
      }}>
        {/* Left Nav Breadcrumb */}
        <div style={{ display: 'flex', alignItems: 'center', gap: '16px' }}>
          <button style={{
            background: 'rgba(255, 255, 255, 0.05)',
            border: '1px solid rgba(255, 255, 255, 0.1)',
            color: '#cbd5e1',
            padding: '6px 12px',
            borderRadius: '6px',
            fontSize: '0.8rem',
            fontWeight: 600,
            display: 'flex',
            alignItems: 'center',
            gap: '6px',
            cursor: 'pointer'
          }}>
            <ArrowLeft size={14} /> Back to Roadmap
          </button>

          <div style={{ display: 'flex', alignItems: 'center', gap: '8px', fontSize: '0.82rem' }}>
            <span style={{ color: '#94a3b8' }}>Day 002</span>
            <span style={{ color: '#475569' }}>›</span>
            <span style={{ color: '#94a3b8' }}>Core Project</span>
            <span style={{ color: '#475569' }}>›</span>
            <span style={{ color: '#fff', fontWeight: 700 }}>{projectInfo.title}</span>
          </div>
        </div>

        {/* Right Stats & Walkthrough */}
        <div style={{ display: 'flex', alignItems: 'center', gap: '16px' }}>
          {/* Streak */}
          <div style={{ display: 'flex', alignItems: 'center', gap: '6px', background: 'rgba(249, 115, 22, 0.12)', border: '1px solid rgba(249, 115, 22, 0.3)', padding: '4px 10px', borderRadius: '16px', fontSize: '0.78rem', fontWeight: 700, color: '#f97316' }}>
            <Flame size={14} fill="#f97316" /> 7 <span style={{ fontWeight: 500, color: '#fed7aa' }}>Day Streak</span>
          </div>

          {/* XP */}
          <div style={{ display: 'flex', alignItems: 'center', gap: '6px', background: 'rgba(234, 179, 8, 0.12)', border: '1px solid rgba(234, 179, 8, 0.3)', padding: '4px 10px', borderRadius: '16px', fontSize: '0.78rem', fontWeight: 700, color: '#eab308' }}>
            <Zap size={14} fill="#eab308" /> 1,250 <span style={{ fontWeight: 500, color: '#fef08a' }}>Total XP</span>
          </div>

          {/* Profile */}
          <div style={{ display: 'flex', alignItems: 'center', gap: '10px' }}>
            <div style={{ width: '28px', height: '28px', borderRadius: '50%', background: 'linear-gradient(135deg, #a855f7, #3b82f6)', display: 'flex', alignItems: 'center', justifyContent: 'center', fontSize: '0.75rem', fontWeight: 700, color: '#fff' }}>
              SS
            </div>
            <div style={{ display: 'flex', flexDirection: 'column' }}>
              <span style={{ fontSize: '0.8rem', fontWeight: 600, color: '#fff', lineHeight: 1 }}>Sachin Singh</span>
              <span style={{ fontSize: '0.65rem', color: '#94a3b8' }}>Level 3</span>
            </div>
          </div>

          <div style={{ width: '1px', height: '20px', background: 'rgba(255,255,255,0.1)' }} />

          {/* Action Buttons */}
          <button style={{ background: 'rgba(255,255,255,0.05)', border: '1px solid rgba(255,255,255,0.1)', color: '#cbd5e1', padding: '6px 12px', borderRadius: '6px', fontSize: '0.8rem', cursor: 'pointer', display: 'flex', alignItems: 'center', gap: '6px' }}>
            <BookOpen size={14} color="#a855f7" /> Guidelines
          </button>

          <button style={{ background: 'rgba(168, 85, 247, 0.15)', border: '1px solid rgba(168, 85, 247, 0.3)', color: '#d8b4fe', padding: '6px 12px', borderRadius: '6px', fontSize: '0.8rem', fontWeight: 600, cursor: 'pointer', display: 'flex', alignItems: 'center', gap: '6px' }}>
            <Video size={14} color="#d8b4fe" /> Video Walkthrough
          </button>
        </div>
      </header>

      {/* MAIN 3-COLUMN WORKSPACE BODY */}
      <div style={{ flex: 1, display: 'flex', overflow: 'hidden' }}>

        {/* 2. LEFT SIDEBAR (Project Brief & Requirements) */}
        <aside style={{
          width: '310px',
          minWidth: '310px',
          background: '#0b0f19',
          borderRight: '1px solid rgba(255, 255, 255, 0.08)',
          display: 'flex',
          flexDirection: 'column',
          overflowY: 'auto',
          padding: '16px',
          flexShrink: 0
        }}>
          <div style={{ fontSize: '0.7rem', color: '#a855f7', fontWeight: 700, textTransform: 'uppercase', letterSpacing: '0.5px', marginBottom: '4px' }}>
            Core Project
          </div>
          <h2 style={{ fontSize: '1.15rem', fontWeight: 700, color: '#fff', margin: 0, lineHeight: '1.3' }}>
            {projectInfo.title}
          </h2>

          {/* Badges */}
          <div style={{ display: 'flex', gap: '6px', marginTop: '10px', marginBottom: '16px' }}>
            <span style={{ background: 'rgba(16, 185, 129, 0.15)', color: '#10b981', border: '1px solid rgba(16, 185, 129, 0.3)', padding: '2px 8px', borderRadius: '12px', fontSize: '0.68rem', fontWeight: 600 }}>
              🟢 {projectInfo.difficulty}
            </span>
            <span style={{ background: 'rgba(255, 255, 255, 0.05)', color: '#cbd5e1', border: '1px solid rgba(255, 255, 255, 0.1)', padding: '2px 8px', borderRadius: '12px', fontSize: '0.68rem', display: 'flex', alignItems: 'center', gap: '4px' }}>
              <Clock size={11} /> {projectInfo.time}
            </span>
            <span style={{ background: 'rgba(234, 179, 8, 0.15)', color: '#eab308', border: '1px solid rgba(234, 179, 8, 0.3)', padding: '2px 8px', borderRadius: '12px', fontSize: '0.68rem', fontWeight: 700 }}>
              ⭐ {projectInfo.xp}
            </span>
          </div>

          {/* Objective */}
          <div style={{ marginBottom: '18px' }}>
            <div style={{ fontSize: '0.78rem', fontWeight: 700, color: '#e2e8f0', marginBottom: '6px', display: 'flex', alignItems: 'center', gap: '6px' }}>
              <span style={{ color: '#a855f7' }}>🎯</span> Mission Objective
            </div>
            <p style={{ margin: 0, fontSize: '0.78rem', color: '#94a3b8', lineHeight: '1.5' }}>
              {projectInfo.description}
            </p>
          </div>

          {/* Concepts */}
          <div style={{ marginBottom: '18px' }}>
            <div style={{ fontSize: '0.78rem', fontWeight: 700, color: '#e2e8f0', marginBottom: '8px', display: 'flex', alignItems: 'center', gap: '6px' }}>
              <span style={{ color: '#3b82f6' }}>🧩</span> Concepts You'll Practice
            </div>
            <div style={{ display: 'flex', flexWrap: 'wrap', gap: '5px' }}>
              {projectInfo.concepts.map((c: string, i: number) => {
                const colors = [
                  { bg: 'rgba(168, 85, 247, 0.15)', text: '#d8b4fe', border: 'rgba(168, 85, 247, 0.3)' },
                  { bg: 'rgba(59, 130, 246, 0.15)', text: '#93c5fd', border: 'rgba(59, 130, 246, 0.3)' },
                  { bg: 'rgba(249, 115, 22, 0.15)', text: '#fdba74', border: 'rgba(249, 115, 22, 0.3)' },
                  { bg: 'rgba(16, 185, 129, 0.15)', text: '#6ee7b7', border: 'rgba(16, 185, 129, 0.3)' }
                ];
                const col = colors[i % colors.length];
                return (
                  <span key={i} style={{ fontSize: '0.7rem', background: col.bg, color: col.text, border: `1px solid ${col.border}`, padding: '2px 7px', borderRadius: '6px', fontWeight: 600 }}>
                    {c}
                  </span>
                );
              })}
            </div>
          </div>

          {/* Concept Dependency Graph Card */}
          <div style={{ marginBottom: '18px' }}>
            <ConceptDependencyGraph />
          </div>

          {/* Requirements */}
          <div style={{ marginBottom: '18px' }}>
            <div style={{ fontSize: '0.78rem', fontWeight: 700, color: '#e2e8f0', marginBottom: '10px', display: 'flex', alignItems: 'center', gap: '6px' }}>
              <span style={{ color: '#10b981' }}>☑</span> Requirements Checklist
            </div>
            <div style={{ display: 'flex', flexDirection: 'column', gap: '8px' }}>
              {projectInfo.requirements.map((req: string, i: number) => {
                const test = testsList[i];
                const isPassed = test?.status === 'Passed';
                return (
                  <div key={i} style={{ display: 'flex', alignItems: 'flex-start', gap: '8px', fontSize: '0.76rem' }}>
                    <div style={{
                      width: '14px',
                      height: '14px',
                      borderRadius: '50%',
                      border: isPassed ? 'none' : '1.5px solid #4b5563',
                      background: isPassed ? '#10b981' : 'transparent',
                      display: 'flex',
                      alignItems: 'center',
                      justifyContent: 'center',
                      marginTop: '2px',
                      flexShrink: 0
                    }}>
                      {isPassed && <CheckCircle2 size={11} color="#fff" />}
                    </div>
                    <span style={{ color: isPassed ? '#e2e8f0' : '#94a3b8', lineHeight: '1.4', fontWeight: isPassed ? 500 : 400 }}>
                      {req}
                    </span>
                  </div>
                );
              })}
            </div>
          </div>

          {/* Bonus */}
          <div style={{ marginBottom: '18px' }}>
            <div style={{ fontSize: '0.78rem', fontWeight: 700, color: '#eab308', marginBottom: '8px', display: 'flex', alignItems: 'center', gap: '6px' }}>
              <span>⭐</span> Bonus Features (Optional)
            </div>
            <ul style={{ margin: 0, paddingLeft: '16px', color: '#94a3b8', fontSize: '0.75rem', display: 'flex', flexDirection: 'column', gap: '5px' }}>
              {projectInfo.bonus.map((b: string, i: number) => (
                <li key={i}>{b}</li>
              ))}
            </ul>
          </div>

          {/* Expected Output */}
          <div style={{ marginBottom: '18px' }}>
            <div style={{ display: 'flex', justifyContent: 'space-between', alignItems: 'center', marginBottom: '8px' }}>
              <div style={{ fontSize: '0.78rem', fontWeight: 700, color: '#38bdf8', display: 'flex', alignItems: 'center', gap: '6px' }}>
                <span>📘</span> Expected Output
              </div>
              <button 
                onClick={() => setShowSampleOutput(!showSampleOutput)}
                style={{ background: 'rgba(56, 189, 248, 0.1)', border: '1px solid rgba(56, 189, 248, 0.3)', color: '#38bdf8', fontSize: '0.68rem', padding: '2px 6px', borderRadius: '4px', cursor: 'pointer' }}
              >
                Sample Output
              </button>
            </div>
            <div style={{ background: '#05070d', border: '1px solid rgba(255, 255, 255, 0.08)', borderRadius: '8px', padding: '10px', overflowX: 'auto' }}>
              <pre style={{ margin: 0, color: '#cbd5e1', fontSize: '0.7rem', fontFamily: 'monospace', lineHeight: '1.4' }}>
{`==============================
AI SMART TASK MANAGER
==============================
1 Add Task | 2 View Tasks | 3 Search Task | 4 Delete Task | 5 Mark Completed | 6 Exit
==============================`}
              </pre>
            </div>
          </div>
        </aside>

        {/* 3. CENTER EDITOR & TERMINAL WORKSPACE */}
        <main style={{
          flex: 1,
          minWidth: 0,
          display: 'flex',
          flexDirection: 'column',
          background: '#070a12',
          overflow: 'hidden'
        }}>

          {/* Tabs */}
          <div style={{
            height: '38px',
            background: '#0b0f19',
            borderBottom: '1px solid rgba(255, 255, 255, 0.08)',
            display: 'flex',
            alignItems: 'center',
            padding: '0 10px',
            gap: '4px',
            overflowX: 'auto',
            flexShrink: 0
          }}>
            {openFiles.map((fileName, idx) => (
              <div
                key={idx}
                onClick={() => setActiveFileTab(idx)}
                style={{
                  padding: '5px 12px',
                  borderRadius: '6px 6px 0 0',
                  background: activeFileTab === idx ? '#161b26' : 'transparent',
                  border: activeFileTab === idx ? '1px solid rgba(255,255,255,0.08)' : '1px solid transparent',
                  borderBottom: 'none',
                  color: activeFileTab === idx ? '#fff' : '#94a3b8',
                  fontSize: '0.78rem',
                  fontWeight: activeFileTab === idx ? 600 : 400,
                  display: 'flex',
                  alignItems: 'center',
                  gap: '6px',
                  cursor: 'pointer'
                }}
              >
                <span>🐍 {fileName}</span>
                {openFiles.length > 1 && (
                  <X size={11} color="#64748b" onClick={(e) => { e.stopPropagation(); setOpenFiles(openFiles.filter((_, i) => i !== idx)); }} />
                )}
              </div>
            ))}
            <button style={{ background: 'transparent', border: 'none', color: '#64748b', padding: '4px', cursor: 'pointer' }}>
              <Plus size={13} />
            </button>
          </div>

          {/* Monaco Editor Container (Flex 1 fills available vertical space!) */}
          <div style={{ flex: 1, minHeight: '260px', position: 'relative', background: '#0b0f19' }}>
            <Editor
              height="100%"
              language="python"
              theme="vs-dark"
              value={files[activeFileIndex]?.code || `#############################################################
# DAY 003: AI SMART TASK MANAGER (CLI)
#############################################################

# Global list to store task dictionaries
tasks = []

# Main application loop
while True:
    print("\\n=== AI SMART TASK MANAGER ===")
    print("1. Add Task")
    print("2. View Tasks")
    print("3. Search Task")
    print("4. Delete Task")
    print("5. Mark Completed")
    print("6. Exit")
    
    choice = input("\\nEnter choice (1-6): ")
    
    # ==========================================
    # TODO 1: Add Task
    # Take title, category, priority & append dict to tasks
    # ==========================================
    if choice == "1":
        pass

    # ==========================================
    # TODO 2: View All Tasks
    # Loop over tasks list and print details
    # ==========================================
    elif choice == "2":
        pass

    # ==========================================
    # TODO 3: Search Task by Title
    # Loop over tasks list to find matching title
    # ==========================================
    elif choice == "3":
        pass

    # ==========================================
    # TODO 4: Delete Task by Title
    # Find task and remove from tasks list
    # ==========================================
    elif choice == "4":
        pass

    # ==========================================
    # TODO 5: Mark Task Completed
    # Update task['completed'] = True
    # ==========================================
    elif choice == "5":
        pass

    # ==========================================
    # TODO 6: Exit & Summary Dashboard
    # ==========================================
    elif choice == "6":
        print("Thank you for using AI Smart Task Manager!")
        break
    else:
        print("Invalid choice! Enter a number between 1 and 6.")
`}
              onChange={(v) => {
                const newFiles = [...files];
                if (newFiles[activeFileIndex]) {
                  newFiles[activeFileIndex].code = v || '';
                  setFiles(newFiles);
                }
              }}
              options={{
                minimap: { enabled: true },
                fontSize: 14,
                padding: { top: 10 },
                scrollBeyondLastLine: false,
                smoothScrolling: true,
                renderValidationDecorations: 'off'
              }}
            />
          </div>

          {/* Action Toolbar */}
          <div style={{
            height: '46px',
            background: '#0b0f19',
            borderTop: '1px solid rgba(255, 255, 255, 0.08)',
            borderBottom: '1px solid rgba(255, 255, 255, 0.08)',
            display: 'flex',
            alignItems: 'center',
            justifyContent: 'space-between',
            padding: '0 14px',
            flexShrink: 0
          }}>
            <div style={{ display: 'flex', gap: '8px' }}>
              <button 
                onClick={handleRunCode}
                disabled={isExecuting}
                style={{
                  background: '#10b981',
                  color: '#fff',
                  border: 'none',
                  padding: '7px 18px',
                  borderRadius: '6px',
                  fontWeight: 700,
                  fontSize: '0.82rem',
                  display: 'flex',
                  alignItems: 'center',
                  gap: '6px',
                  cursor: isExecuting ? 'not-allowed' : 'pointer',
                  opacity: isExecuting ? 0.7 : 1,
                  boxShadow: '0 0 12px rgba(16, 185, 129, 0.3)'
                }}
              >
                <Play size={13} fill="#fff" /> {isExecuting ? 'Executing...' : 'Run'}
              </button>

              <button style={{
                background: 'rgba(255, 255, 255, 0.05)',
                border: '1px solid rgba(255, 255, 255, 0.1)',
                color: '#cbd5e1',
                padding: '7px 14px',
                borderRadius: '6px',
                fontSize: '0.82rem',
                fontWeight: 600,
                display: 'flex',
                alignItems: 'center',
                gap: '5px',
                cursor: 'pointer'
              }}>
                <Bug size={13} /> Debug
              </button>

              <button style={{
                background: 'linear-gradient(135deg, rgba(168, 85, 247, 0.2), rgba(59, 130, 246, 0.2))',
                border: '1px solid rgba(168, 85, 247, 0.4)',
                color: '#d8b4fe',
                padding: '7px 16px',
                borderRadius: '16px',
                fontSize: '0.82rem',
                fontWeight: 600,
                display: 'flex',
                alignItems: 'center',
                gap: '5px',
                cursor: 'pointer',
                boxShadow: '0 0 12px rgba(168, 85, 247, 0.2)'
              }}>
                <Sparkles size={13} color="#a855f7" /> Ask AI
              </button>
            </div>

            <div style={{ display: 'flex', gap: '8px' }}>
              <button style={{
                background: 'transparent',
                border: '1px solid rgba(255, 255, 255, 0.1)',
                color: '#cbd5e1',
                padding: '7px 14px',
                borderRadius: '6px',
                fontSize: '0.82rem',
                cursor: 'pointer',
                display: 'flex',
                alignItems: 'center',
                gap: '5px'
              }}>
                <Save size={13} /> Save
              </button>

              <button 
                onClick={handleSubmitProject}
                style={{
                  background: '#a855f7',
                  color: '#fff',
                  border: 'none',
                  padding: '7px 20px',
                  borderRadius: '6px',
                  fontSize: '0.82rem',
                  fontWeight: 700,
                  cursor: 'pointer',
                  boxShadow: '0 0 15px rgba(168, 85, 247, 0.4)'
                }}
              >
                Submit Project
              </button>
            </div>
          </div>

          {/* Bottom Dual Panels */}
          <div style={{ height: '220px', display: 'flex', background: '#05070d', flexShrink: 0 }}>
            
            {/* Terminal Panel */}
            <div style={{ flex: 1, borderRight: '1px solid rgba(255, 255, 255, 0.08)', display: 'flex', flexDirection: 'column' }}>
              <div style={{
                height: '32px',
                background: '#0b0f19',
                borderBottom: '1px solid rgba(255, 255, 255, 0.08)',
                display: 'flex',
                alignItems: 'center',
                padding: '0 14px',
                gap: '16px'
              }}>
                {['terminal', 'output', 'aiconsole'].map(tab => (
                  <span
                    key={tab}
                    onClick={() => setActiveBottomTab(tab as any)}
                    style={{
                      fontSize: '0.75rem',
                      fontWeight: activeBottomTab === tab ? 600 : 400,
                      color: activeBottomTab === tab ? '#fff' : '#94a3b8',
                      borderBottom: activeBottomTab === tab ? '2px solid #a855f7' : '2px solid transparent',
                      padding: '6px 0',
                      cursor: 'pointer',
                      textTransform: 'capitalize'
                    }}
                  >
                    {tab === 'aiconsole' ? 'AI Console' : tab}
                  </span>
                ))}
              </div>

              <div style={{ flex: 1, padding: '10px 14px', overflowY: 'auto', background: '#05070d' }}>
                <pre style={{ margin: 0, color: '#38bdf8', fontSize: '0.76rem', fontFamily: 'monospace', lineHeight: '1.4' }}>
                  {terminalOutput}
                </pre>
              </div>
            </div>

            {/* AI Assistant */}
            <div style={{ flex: 1, display: 'flex', flexDirection: 'column', background: '#0b0f19', padding: '10px 14px' }}>
              <div style={{ display: 'flex', alignItems: 'center', gap: '6px', marginBottom: '8px' }}>
                <BrainCircuit size={14} color="#a855f7" />
                <span style={{ fontSize: '0.8rem', fontWeight: 700, color: '#fff' }}>AI Assistant</span>
                <span style={{ fontSize: '0.68rem', color: '#94a3b8' }}>Your Coding Mentor</span>
              </div>

              {/* 4 Cards Grid */}
              <div style={{ display: 'grid', gridTemplateColumns: '1fr 1fr', gap: '6px', marginBottom: '8px' }}>
                <div style={{ background: 'rgba(255,255,255,0.03)', border: '1px solid rgba(255,255,255,0.08)', borderRadius: '6px', padding: '6px 10px', cursor: 'pointer' }}>
                  <div style={{ fontSize: '0.74rem', fontWeight: 600, color: '#d8b4fe' }}>💬 Explain</div>
                  <div style={{ fontSize: '0.65rem', color: '#94a3b8' }}>Explain this code</div>
                </div>
                <div style={{ background: 'rgba(255,255,255,0.03)', border: '1px solid rgba(255,255,255,0.08)', borderRadius: '6px', padding: '6px 10px', cursor: 'pointer' }}>
                  <div style={{ fontSize: '0.74rem', fontWeight: 600, color: '#fca5a5' }}>🐞 Debug</div>
                  <div style={{ fontSize: '0.65rem', color: '#94a3b8' }}>Find and fix bugs</div>
                </div>
                <div style={{ background: 'rgba(255,255,255,0.03)', border: '1px solid rgba(255,255,255,0.08)', borderRadius: '6px', padding: '6px 10px', cursor: 'pointer' }}>
                  <div style={{ fontSize: '0.74rem', fontWeight: 600, color: '#fef08a' }}>⚡ Optimize</div>
                  <div style={{ fontSize: '0.65rem', color: '#94a3b8' }}>Improve this code</div>
                </div>
                <div style={{ background: 'rgba(255,255,255,0.03)', border: '1px solid rgba(255,255,255,0.08)', borderRadius: '6px', padding: '6px 10px', cursor: 'pointer' }}>
                  <div style={{ fontSize: '0.74rem', fontWeight: 600, color: '#93c5fd' }}>🧩 Concepts</div>
                  <div style={{ fontSize: '0.65rem', color: '#94a3b8' }}>Show related concepts</div>
                </div>
              </div>

              {/* Prompt Input */}
              <div style={{ display: 'flex', gap: '6px', marginTop: 'auto' }}>
                <input
                  type="text"
                  placeholder="Ask AI anything about your code..."
                  value={aiPrompt}
                  onChange={(e) => setAiPrompt(e.target.value)}
                  style={{
                    flex: 1,
                    background: '#161b26',
                    border: '1px solid rgba(255, 255, 255, 0.1)',
                    borderRadius: '6px',
                    padding: '6px 10px',
                    color: '#fff',
                    fontSize: '0.76rem',
                    outline: 'none'
                  }}
                />
                <button style={{ background: '#a855f7', border: 'none', color: '#fff', padding: '6px 10px', borderRadius: '6px', cursor: 'pointer' }}>
                  <Send size={13} />
                </button>
              </div>
            </div>

          </div>

          {/* Footer Status Bar */}
          <footer style={{
            height: '24px',
            background: '#090d16',
            borderTop: '1px solid rgba(255, 255, 255, 0.08)',
            display: 'flex',
            alignItems: 'center',
            justifyContent: 'space-between',
            padding: '0 12px',
            fontSize: '0.7rem',
            color: '#64748b',
            flexShrink: 0
          }}>
            <div style={{ display: 'flex', alignItems: 'center', gap: '10px' }}>
              <span style={{ color: '#10b981', display: 'flex', alignItems: 'center', gap: '4px' }}>
                <CheckCircle2 size={11} /> All changes saved
              </span>
            </div>

            <div style={{ display: 'flex', alignItems: 'center', gap: '12px' }}>
              <span>Ln 1, Col 1</span>
              <span>Spaces: 4</span>
              <span>UTF-8</span>
              <span>Python 3.11.5</span>
              <span style={{ color: '#10b981', fontWeight: 600 }}>▶ Run</span>
              <span style={{ color: '#a855f7', fontWeight: 600 }}>⚡ AI Ready</span>
            </div>
          </footer>

        </main>

        {/* 4. RIGHT SIDEBAR (Mission Progress, Live Tests, Hints) */}
        <aside style={{
          width: '290px',
          minWidth: '290px',
          background: '#0b0f19',
          borderLeft: '1px solid rgba(255, 255, 255, 0.08)',
          display: 'flex',
          flexDirection: 'column',
          overflowY: 'auto',
          padding: '16px',
          flexShrink: 0
        }}>
          {/* Progress */}
          <div style={{
            background: 'rgba(255,255,255,0.02)',
            border: '1px solid rgba(255,255,255,0.08)',
            borderRadius: '10px',
            padding: '12px',
            marginBottom: '16px',
            display: 'flex',
            alignItems: 'center',
            gap: '12px'
          }}>
            <div style={{ position: 'relative', width: '48px', height: '48px', borderRadius: '50%', background: 'conic-gradient(#a855f7 62%, rgba(255,255,255,0.08) 0)', display: 'flex', alignItems: 'center', justifyContent: 'center', flexShrink: 0 }}>
              <div style={{ width: '38px', height: '38px', borderRadius: '50%', background: '#0b0f19', display: 'flex', alignItems: 'center', justifyContent: 'center', fontSize: '0.75rem', fontWeight: 700, color: '#fff' }}>
                62%
              </div>
            </div>
            <div>
              <div style={{ fontSize: '0.78rem', fontWeight: 700, color: '#fff' }}>Mission Progress</div>
              <div style={{ fontSize: '0.68rem', color: '#10b981', marginTop: '2px' }}>Great Progress! Keep going</div>
              <div style={{ fontSize: '0.65rem', color: '#94a3b8', marginTop: '3px' }}>5 / 8 Requirements Completed</div>
            </div>
          </div>

          {/* Live Tests */}
          <div style={{ marginBottom: '18px' }}>
            <div style={{ display: 'flex', justifyContent: 'space-between', alignItems: 'center', marginBottom: '10px' }}>
              <div style={{ fontSize: '0.8rem', fontWeight: 700, color: '#fff', display: 'flex', alignItems: 'center', gap: '5px' }}>
                <span style={{ color: '#a855f7' }}>🧪</span> Live Tests
              </div>
              <div style={{ display: 'flex', alignItems: 'center', gap: '5px', fontSize: '0.65rem', color: '#94a3b8' }}>
                Auto-run
                <div 
                  onClick={() => setAutoRun(!autoRun)}
                  style={{ width: '26px', height: '15px', borderRadius: '10px', background: autoRun ? '#10b981' : '#334155', cursor: 'pointer', position: 'relative', transition: 'background 0.2s' }}
                >
                  <div style={{ width: '11px', height: '11px', borderRadius: '50%', background: '#fff', position: 'absolute', top: '2px', left: autoRun ? '13px' : '2px', transition: 'left 0.2s' }} />
                </div>
              </div>
            </div>

            {/* Test Items */}
            <div style={{ display: 'flex', flexDirection: 'column', gap: '6px' }}>
              {testsList.map((t: any, i: number) => {
                const isSelected = selectedTestIndex === i;
                return (
                  <div key={i} style={{ display: 'flex', flexDirection: 'column', borderBottom: '1px solid rgba(255,255,255,0.03)' }}>
                    <div 
                      onClick={() => setSelectedTestIndex(isSelected ? null : i)}
                      style={{ display: 'flex', justifyContent: 'space-between', alignItems: 'center', fontSize: '0.74rem', padding: '6px 0', cursor: 'pointer' }}
                    >
                      <div style={{ display: 'flex', alignItems: 'center', gap: '6px', color: '#cbd5e1' }}>
                        <div style={{
                          width: '10px',
                          height: '10px',
                          borderRadius: '50%',
                          background: t.status === 'Passed' ? '#10b981' : (t.status === 'Failed' ? '#ef4444' : '#eab308')
                        }} />
                        <span style={{ whiteSpace: 'nowrap', overflow: 'hidden', textOverflow: 'ellipsis', maxWidth: '160px' }}>{t.name}</span>
                      </div>
                      <div style={{ display: 'flex', alignItems: 'center', gap: '6px' }}>
                        <span style={{
                          fontSize: '0.65rem',
                          fontWeight: 700,
                          color: t.status === 'Passed' ? '#10b981' : (t.status === 'Failed' ? '#ef4444' : '#eab308')
                        }}>
                          {t.status}
                        </span>
                        <ChevronRight size={12} color="#64748b" style={{ transform: isSelected ? 'rotate(90deg)' : 'none', transition: 'transform 0.2s' }} />
                      </div>
                    </div>

                    {/* Expandable Test Diff Details */}
                    {isSelected && (
                      <div style={{
                        background: 'rgba(255, 255, 255, 0.02)',
                        border: '1px solid rgba(255, 255, 255, 0.06)',
                        borderRadius: '6px',
                        padding: '8px',
                        marginBottom: '6px',
                        fontSize: '0.68rem',
                        display: 'flex',
                        flexDirection: 'column',
                        gap: '4px'
                      }}>
                        <div><strong style={{ color: '#10b981' }}>Expected:</strong> {t.expected || 'Valid task output'}</div>
                        <div><strong style={{ color: '#38bdf8' }}>XP Tag:</strong> +10 XP</div>
                        <div style={{ color: '#94a3b8' }}><strong>Hint:</strong> Check dictionary key matching and list indexing.</div>
                      </div>
                    )}
                  </div>
                );
              })}
            </div>

            <button style={{ width: '100%', marginTop: '10px', padding: '5px', background: 'transparent', border: '1px solid rgba(255,255,255,0.08)', borderRadius: '6px', color: '#94a3b8', fontSize: '0.72rem', cursor: 'pointer' }}>
              View All Tests
            </button>
          </div>

          {/* Hints */}
          <div style={{ marginBottom: '16px' }}>
            <div style={{ fontSize: '0.8rem', fontWeight: 700, color: '#eab308', marginBottom: '10px', display: 'flex', alignItems: 'center', justifyContent: 'space-between' }}>
              <span style={{ display: 'flex', alignItems: 'center', gap: '5px' }}>💡 Hints</span>
              <span style={{ fontSize: '0.68rem', background: 'rgba(234,179,8,0.2)', color: '#fef08a', padding: '1px 5px', borderRadius: '4px' }}>3</span>
            </div>

            <div style={{ display: 'flex', flexDirection: 'column', gap: '6px', marginBottom: '12px' }}>
              <div style={{ background: 'rgba(255,255,255,0.02)', border: '1px solid rgba(255,255,255,0.08)', borderRadius: '6px', padding: '8px', fontSize: '0.72rem', cursor: 'pointer' }}>
                <div style={{ fontWeight: 600, color: '#fff', display: 'flex', justifyContent: 'space-between' }}>
                  Hint 1 <ChevronRight size={13} color="#64748b" />
                </div>
                <div style={{ color: '#94a3b8', marginTop: '3px' }}>Use input() to take user input.</div>
              </div>

              <div style={{ background: 'rgba(255,255,255,0.02)', border: '1px solid rgba(255,255,255,0.08)', borderRadius: '6px', padding: '8px', fontSize: '0.72rem', cursor: 'pointer' }}>
                <div style={{ fontWeight: 600, color: '#fff', display: 'flex', justifyContent: 'space-between' }}>
                  Hint 2 <ChevronRight size={13} color="#64748b" />
                </div>
                <div style={{ color: '#94a3b8', marginTop: '3px' }}>Use dictionaries and lists to manage items.</div>
              </div>
            </div>

            <button style={{
              width: '100%',
              padding: '8px',
              background: 'linear-gradient(135deg, #a855f7, #3b82f6)',
              border: 'none',
              borderRadius: '6px',
              color: '#fff',
              fontSize: '0.76rem',
              fontWeight: 700,
              cursor: 'pointer',
              boxShadow: '0 0 12px rgba(168, 85, 247, 0.3)'
            }}>
              Unlock All Hints (30 XP)
            </button>
          </div>
        </aside>

      </div>

      {/* Live AI Review Popup */}
      <LiveAIReviewCard isOpen={showAIReview} onClose={() => setShowAIReview(false)} />

      {/* Animated Submission Celebration Modal */}
      <SubmissionModal 
        isOpen={showSubmissionModal} 
        onClose={() => setShowSubmissionModal(false)} 
        projectName={projectInfo.title}
        xpReward={projectInfo.xp}
      />
    </div>
  );
};
