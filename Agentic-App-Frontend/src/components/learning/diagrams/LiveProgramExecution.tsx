import React, { useState, useEffect, useRef } from 'react';
import { 
  Play, Pause, RotateCcw, StepForward, StepBack, 
  Terminal as TerminalIcon, FileCode2, CheckCircle2, PlayCircle, X
} from 'lucide-react';

// Extremely basic code for absolute beginners (No if/else, no type conversion)
const CODE_LINES = [
  { id: 1, text: 'name = input("What is your name? ")', tokens: [
    { text: 'name', color: '#9cdcfe' }, { text: ' = ', color: '#d4d4d4' }, { text: 'input', color: '#dcdcaa' }, { text: '(', color: '#d4d4d4' }, { text: '"What is your name? "', color: '#ce9178' }, { text: ')', color: '#d4d4d4' }
  ]},
  { id: 2, text: '', tokens: [] },
  { id: 3, text: 'greeting = "Hello " + name', tokens: [
    { text: 'greeting', color: '#9cdcfe' }, { text: ' = ', color: '#d4d4d4' }, { text: '"Hello "', color: '#ce9178' }, { text: ' + ', color: '#d4d4d4' }, { text: 'name', color: '#9cdcfe' }
  ]},
  { id: 4, text: '', tokens: [] },
  { id: 5, text: 'print(greeting)', tokens: [
    { text: 'print', color: '#dcdcaa' }, { text: '(', color: '#d4d4d4' }, { text: 'greeting', color: '#9cdcfe' }, { text: ')', color: '#d4d4d4' }
  ]},
];

// Chronological steps for the simpler animation
const SCENES = [
  { step: 0, type: 'IDLE', activeLine: null, zoomTerminal: false, terminal: [] },
  { step: 1, type: 'CODE_READY', activeLine: null, zoomTerminal: false, terminal: [] },
  { step: 2, type: 'RUN_START', activeLine: 1, zoomTerminal: true, terminal: ['$ python main.py'] },
  { step: 3, type: 'PROMPT_NAME', activeLine: 1, zoomTerminal: true, terminal: ['$ python main.py', 'What is your name? '] },
  { step: 4, type: 'TYPE_NAME', activeLine: 1, zoomTerminal: true, terminal: ['$ python main.py', 'What is your name? Sachin'] },
  { step: 5, type: 'EVALUATING', activeLine: 3, zoomTerminal: false, terminal: ['$ python main.py', 'What is your name? Sachin'] },
  { step: 6, type: 'PRINTING', activeLine: 5, zoomTerminal: true, terminal: ['$ python main.py', 'What is your name? Sachin', 'Hello Sachin'] },
  { step: 7, type: 'FINISHED', activeLine: null, zoomTerminal: false, terminal: ['$ python main.py', 'What is your name? Sachin', 'Hello Sachin'] },
];

const FlowArrow = ({ active, color }: { active: boolean, color: string }) => (
  <div style={{ display: 'flex', alignItems: 'center', width: '40px', justifyContent: 'center' }}>
    <svg width="40" height="24" viewBox="0 0 40 24" fill="none" xmlns="http://www.w3.org/2000/svg">
      <path 
        d="M0 12H36" 
        stroke={active ? color : '#3f3f46'} 
        strokeWidth="2" 
        strokeDasharray="4 4" 
        style={{ animation: active ? 'flow-dash 0.5s linear infinite' : 'none' }}
      />
      <path 
        d="M30 6L36 12L30 18" 
        stroke={active ? color : '#3f3f46'} 
        strokeWidth="2" 
        strokeLinecap="round" 
        strokeLinejoin="round" 
      />
    </svg>
  </div>
);

export const LiveProgramExecution: React.FC = () => {
  const [isOpen, setIsOpen] = useState(false);
  const [currentStep, setCurrentStep] = useState(0);
  const [isPlaying, setIsPlaying] = useState(false);
  
  useEffect(() => {
    if (!isPlaying) return;
    if (currentStep >= SCENES.length - 1) {
      setIsPlaying(false);
      return;
    }

    const scene = SCENES[currentStep];
    let delay = 2000;
    
    if (scene.type === 'IDLE') delay = 500;
    if (scene.type === 'CODE_READY') delay = 1500;
    if (scene.type === 'RUN_START') delay = 1000;
    if (scene.type === 'PROMPT_NAME') delay = 800;
    if (scene.type === 'TYPE_NAME') delay = 1200;
    if (scene.type === 'EVALUATING') delay = 3500; // Extra time to read overlay
    if (scene.type === 'PRINTING') delay = 2000;

    const timer = setTimeout(() => {
      setCurrentStep(prev => prev + 1);
    }, delay);

    return () => clearTimeout(timer);
  }, [isPlaying, currentStep]);

  const handleOpen = () => {
    setIsOpen(true);
    setCurrentStep(0);
    setIsPlaying(true);
  };

  const handleClose = () => {
    setIsOpen(false);
    setIsPlaying(false);
  };

  const togglePlay = () => {
    if (currentStep >= SCENES.length - 1) {
      setCurrentStep(1); // Restart if finished
      setIsPlaying(true);
    } else {
      setIsPlaying(!isPlaying);
    }
  };
  
  const stepForward = () => {
    setIsPlaying(false);
    if (currentStep < SCENES.length - 1) setCurrentStep(c => c + 1);
  };
  
  const stepBackward = () => {
    setIsPlaying(false);
    if (currentStep > 0) setCurrentStep(c => c - 1);
  };

  const reset = () => {
    setIsPlaying(false);
    setCurrentStep(1);
  };

  if (!isOpen) {
    return (
      <div 
        onClick={handleOpen}
        style={{
          background: 'rgba(24, 24, 27, 0.3)',
          border: '1px solid rgba(255,255,255,0.05)',
          borderRadius: '16px',
          padding: '48px 24px',
          margin: '32px 0',
          display: 'flex',
          flexDirection: 'column',
          alignItems: 'center',
          justifyContent: 'center',
          cursor: 'pointer',
          transition: 'all 0.3s ease',
        }}
        onMouseOver={(e) => {
          e.currentTarget.style.transform = 'scale(1.02)';
          e.currentTarget.style.background = 'rgba(24, 24, 27, 0.6)';
          e.currentTarget.style.border = '1px solid rgba(59, 130, 246, 0.3)';
          e.currentTarget.style.boxShadow = '0 10px 40px rgba(0,0,0,0.3)';
        }}
        onMouseOut={(e) => {
          e.currentTarget.style.transform = 'scale(1)';
          e.currentTarget.style.background = 'rgba(24, 24, 27, 0.3)';
          e.currentTarget.style.border = '1px solid rgba(255,255,255,0.05)';
          e.currentTarget.style.boxShadow = 'none';
        }}
      >
        <div style={{ display: 'flex', alignItems: 'center', justifyContent: 'center', gap: '12px', flexWrap: 'wrap', marginBottom: '32px' }}>
          {/* INPUT NODE */}
          <div style={{ padding: '16px 32px', borderRadius: '12px', border: '1px solid rgba(59, 130, 246, 0.3)', background: 'rgba(59, 130, 246, 0.05)', display: 'flex', flexDirection: 'column', alignItems: 'center', minWidth: '160px' }}>
            <span style={{ fontWeight: 700, fontSize: '0.85rem', letterSpacing: '1px', color: '#93c5fd' }}>INPUT</span>
            <span style={{ fontSize: '0.8rem', color: '#60a5fa', marginTop: '8px', opacity: 0.8 }}>Raw Data</span>
          </div>
          
          <FlowArrow active={false} color="#3f3f46" />

          {/* PROCESSING NODE */}
          <div style={{ padding: '16px 32px', borderRadius: '12px', border: '1px solid rgba(20, 184, 166, 0.3)', background: 'rgba(20, 184, 166, 0.05)', display: 'flex', flexDirection: 'column', alignItems: 'center', minWidth: '160px' }}>
            <span style={{ fontWeight: 700, fontSize: '0.85rem', letterSpacing: '1px', color: '#5eead4' }}>PROCESSING</span>
            <span style={{ fontSize: '0.8rem', color: '#2dd4bf', marginTop: '8px', opacity: 0.8 }}>Instructions</span>
          </div>

          <FlowArrow active={false} color="#3f3f46" />

          {/* OUTPUT NODE */}
          <div style={{ padding: '16px 32px', borderRadius: '12px', border: '1px solid rgba(249, 115, 22, 0.3)', background: 'rgba(249, 115, 22, 0.05)', display: 'flex', flexDirection: 'column', alignItems: 'center', minWidth: '160px' }}>
            <span style={{ fontWeight: 700, fontSize: '0.85rem', letterSpacing: '1px', color: '#fdba74' }}>OUTPUT</span>
            <span style={{ fontSize: '0.8rem', color: '#fb923c', marginTop: '8px', opacity: 0.8 }}>Final Result</span>
          </div>
        </div>

        <div 
          style={{ 
            display: 'flex', alignItems: 'center', gap: '8px', 
            color: '#fff', fontSize: '0.95rem', fontWeight: 600, 
            background: 'linear-gradient(135deg, #2563eb 0%, #7c3aed 100%)', 
            padding: '12px 28px', borderRadius: '100px',
            boxShadow: '0 8px 25px rgba(37, 99, 235, 0.5), inset 0 1px 1px rgba(255, 255, 255, 0.2)',
            border: '1px solid rgba(255,255,255,0.1)',
            marginTop: '8px'
          }}
        >
          <Play size={16} fill="#fff" stroke="none" /> 
          <span>Watch Live Simulation</span>
        </div>
      </div>
    );
  }

  // -------------------------------------------------------------
  // MODAL UI
  // -------------------------------------------------------------
  const scene = SCENES[currentStep];

  const getMentalModelStage = () => {
    if (scene.type === 'PROMPT_NAME' || scene.type === 'TYPE_NAME') return 'INPUT';
    if (scene.type === 'EVALUATING') return 'PROCESSING';
    if (scene.type === 'PRINTING' || scene.type === 'FINISHED') return 'OUTPUT';
    return null;
  };
  const activeStage = getMentalModelStage();

  return (
    <div style={{
      position: 'fixed',
      top: 0, left: 0, right: 0, bottom: 0,
      background: 'rgba(0, 0, 0, 0.85)',
      backdropFilter: 'blur(8px)',
      zIndex: 9999,
      display: 'flex',
      flexDirection: 'column',
      alignItems: 'center',
      justifyContent: 'center',
      padding: '20px',
      fontFamily: 'system-ui, -apple-system, sans-serif'
    }}>
      
      {/* Close Button */}
      <button 
        onClick={handleClose}
        style={{ position: 'absolute', top: '30px', right: '30px', background: 'rgba(255,255,255,0.1)', border: 'none', borderRadius: '50%', width: '40px', height: '40px', display: 'flex', alignItems: 'center', justifyContent: 'center', cursor: 'pointer', color: '#fff' }}
      >
        <X size={20} />
      </button>

      {/* Main Container */}
      <div style={{ width: '100%', maxWidth: '850px', display: 'flex', flexDirection: 'column', gap: '24px' }}>
        
        {/* MENTAL MODEL TRACKER */}
        <div style={{ display: 'flex', alignItems: 'center', justifyContent: 'center', gap: '16px', marginBottom: '8px' }}>
          
          {/* INPUT NODE */}
          <div style={{ 
            padding: '12px 24px', borderRadius: '12px', 
            border: activeStage === 'INPUT' ? '1px solid #3b82f6' : (currentStep >= 4 ? '1px solid rgba(59, 130, 246, 0.4)' : '1px solid #27272a'), 
            background: activeStage === 'INPUT' ? 'rgba(59, 130, 246, 0.15)' : 'rgba(24,24,27,0.5)', 
            transition: 'all 0.4s ease', 
            boxShadow: activeStage === 'INPUT' ? '0 0 20px rgba(59, 130, 246, 0.2)' : 'none',
            display: 'flex', flexDirection: 'column', alignItems: 'center', justifyContent: 'center', minWidth: '160px', minHeight: '70px'
          }}>
            <span style={{ fontWeight: 700, fontSize: '0.75rem', letterSpacing: '1px', color: activeStage === 'INPUT' ? '#93c5fd' : '#52525b' }}>INPUT</span>
            <span style={{ fontSize: '1rem', color: '#fff', fontFamily: '"JetBrains Mono", monospace', opacity: currentStep >= 4 ? 1 : 0, transition: 'opacity 0.4s', marginTop: '6px', fontWeight: 600 }}>
              "Sachin"
            </span>
          </div>

          <FlowArrow active={currentStep >= 5} color="#14b8a6" />
          
          {/* PROCESSING NODE */}
          <div style={{ 
            padding: '12px 24px', borderRadius: '12px', 
            border: activeStage === 'PROCESSING' ? '1px solid #14b8a6' : (currentStep >= 5 ? '1px solid rgba(20, 184, 166, 0.4)' : '1px solid #27272a'), 
            background: activeStage === 'PROCESSING' ? 'rgba(20, 184, 166, 0.15)' : 'rgba(24,24,27,0.5)', 
            transition: 'all 0.4s ease', 
            boxShadow: activeStage === 'PROCESSING' ? '0 0 20px rgba(20, 184, 166, 0.2)' : 'none',
            display: 'flex', flexDirection: 'column', alignItems: 'center', justifyContent: 'center', minWidth: '160px', minHeight: '70px'
          }}>
            <span style={{ fontWeight: 700, fontSize: '0.75rem', letterSpacing: '1px', color: activeStage === 'PROCESSING' ? '#5eead4' : '#52525b' }}>PROCESSING</span>
            <span style={{ fontSize: '1rem', color: '#fff', fontFamily: '"JetBrains Mono", monospace', opacity: currentStep >= 5 ? 1 : 0, transition: 'opacity 0.4s', marginTop: '6px', fontWeight: 600 }}>
              "Hello " + name
            </span>
          </div>

          <FlowArrow active={currentStep >= 6} color="#f97316" />
          
          {/* OUTPUT NODE */}
          <div style={{ 
            padding: '12px 24px', borderRadius: '12px', 
            border: activeStage === 'OUTPUT' ? '1px solid #f97316' : (currentStep >= 6 ? '1px solid rgba(249, 115, 22, 0.4)' : '1px solid #27272a'), 
            background: activeStage === 'OUTPUT' ? 'rgba(249, 115, 22, 0.15)' : 'rgba(24,24,27,0.5)', 
            transition: 'all 0.4s ease', 
            boxShadow: activeStage === 'OUTPUT' ? '0 0 20px rgba(249, 115, 22, 0.2)' : 'none',
            display: 'flex', flexDirection: 'column', alignItems: 'center', justifyContent: 'center', minWidth: '160px', minHeight: '70px'
          }}>
            <span style={{ fontWeight: 700, fontSize: '0.75rem', letterSpacing: '1px', color: activeStage === 'OUTPUT' ? '#fdba74' : '#52525b' }}>OUTPUT</span>
            <span style={{ fontSize: '1rem', color: '#fff', fontFamily: '"JetBrains Mono", monospace', opacity: currentStep >= 6 ? 1 : 0, transition: 'opacity 0.4s', marginTop: '6px', fontWeight: 600 }}>
              "Hello Sachin"
            </span>
          </div>
        </div>

        {/* IDE WORKSPACE */}
        <div style={{
          background: '#1e1e1e', 
          borderRadius: '12px',
          border: '1px solid #333',
          boxShadow: '0 20px 50px rgba(0,0,0,0.8)',
          display: 'flex',
          flexDirection: 'column',
          position: 'relative',
          // removed overflow: 'hidden' to prevent zoom cropping
        }}>
          <div style={{ background: '#252526', display: 'flex', alignItems: 'center', padding: '8px 12px', borderBottom: '1px solid #333', borderRadius: '12px 12px 0 0' }}>
            <div style={{ display: 'flex', gap: '6px', marginRight: '16px' }}>
              <div style={{ width: '12px', height: '12px', borderRadius: '50%', background: '#ff5f56' }} />
              <div style={{ width: '12px', height: '12px', borderRadius: '50%', background: '#ffbd2e' }} />
              <div style={{ width: '12px', height: '12px', borderRadius: '50%', background: '#27c93f' }} />
            </div>
            <div style={{ display: 'flex', alignItems: 'center', gap: '6px', background: '#1e1e1e', padding: '4px 12px', borderRadius: '4px 4px 0 0', borderTop: '1px solid #333', borderRight: '1px solid #333', borderLeft: '1px solid #333' }}>
              <FileCode2 size={14} color="#519aba" />
              <span style={{ fontSize: '0.8rem', color: '#ccc' }}>main.py</span>
            </div>
          </div>

          <div style={{ padding: '24px 0', minHeight: '200px', background: '#1e1e1e', position: 'relative' }}>
            {scene.type === 'IDLE' ? null : CODE_LINES.map((line) => {
              const isActive = scene.activeLine === line.id;
              return (
                <div key={line.id} style={{ 
                  display: 'flex', 
                  fontSize: '1.05rem', 
                  fontFamily: '"JetBrains Mono", monospace',
                  background: isActive ? 'rgba(255, 255, 255, 0.08)' : 'transparent',
                  padding: '6px 0',
                  position: 'relative'
                }}>
                  {isActive && <div style={{ position: 'absolute', left: 0, top: 0, bottom: 0, width: '3px', background: '#3b82f6' }} />}
                  <div style={{ width: '40px', color: isActive ? '#a1a1aa' : '#6e7681', textAlign: 'right', paddingRight: '16px', userSelect: 'none' }}>{line.id}</div>
                  <div style={{ whiteSpace: 'pre' }}>
                    {line.tokens.length > 0 ? line.tokens.map((t, idx) => (
                      <span key={idx} style={{ color: t.color }}>{t.text}</span>
                    )) : <span> </span>}
                  </div>
                  
                  {isActive && (scene.type === 'PROMPT_NAME' || scene.type === 'TYPE_NAME') && line.id === 1 && (
                    <div style={{ position: 'absolute', right: '30px', top: '6px', background: 'rgba(59, 130, 246, 0.15)', border: '1px solid #3b82f6', color: '#93c5fd', padding: '4px 12px', borderRadius: '6px', fontSize: '0.8rem', display: 'flex', alignItems: 'center', gap: '8px' }}>
                      <span style={{ fontWeight: 700 }}>1. INPUT:</span> Program asks user for data
                    </div>
                  )}
                  {isActive && scene.type === 'EVALUATING' && line.id === 3 && (
                    <div style={{ position: 'absolute', right: '30px', top: '-10px', background: '#09090b', border: '1px solid #14b8a6', padding: '12px 20px', borderRadius: '8px', fontSize: '0.9rem', zIndex: 10, boxShadow: '0 8px 30px rgba(0,0,0,0.8)', display: 'flex', flexDirection: 'column', alignItems: 'center' }}>
                      <div style={{ color: '#5eead4', fontWeight: 600, marginBottom: '8px', fontSize: '0.75rem', letterSpacing: '0.5px' }}>2. PROCESSING</div>
                      <div style={{ color: '#a1a1aa', display: 'flex', alignItems: 'center', gap: '8px' }}>
                        <span>"Hello "</span> <span style={{ color: '#d4d4d4' }}>+</span> <span style={{ color: '#fff' }}>"Sachin"</span>
                      </div>
                      <div style={{ margin: '4px 0', color: '#52525b' }}>↓</div>
                      <div style={{ color: '#5eead4', fontWeight: 700, fontSize: '1rem' }}>"Hello Sachin"</div>
                    </div>
                  )}
                  {isActive && scene.type === 'PRINTING' && line.id === 5 && (
                    <div style={{ position: 'absolute', right: '30px', top: '6px', background: 'rgba(249, 115, 22, 0.15)', border: '1px solid #f97316', color: '#fdba74', padding: '4px 12px', borderRadius: '6px', fontSize: '0.8rem' }}>
                      <span style={{ fontWeight: 700 }}>3. OUTPUT:</span> Program delivers the result
                    </div>
                  )}
                </div>
              );
            })}
          </div>

          <div style={{ 
            background: '#18181b', 
            borderTop: '1px solid #27272a', 
            borderRadius: scene.zoomTerminal ? '12px' : '0 0 12px 12px',
            minHeight: '140px', 
            padding: '16px 24px', 
            display: 'flex', 
            flexDirection: 'column',
            transition: 'transform 0.5s cubic-bezier(0.16, 1, 0.3, 1), box-shadow 0.5s ease, border-radius 0.5s ease',
            transform: scene.zoomTerminal ? 'scale(1.04)' : 'scale(1)',
            transformOrigin: 'center center',
            boxShadow: scene.zoomTerminal ? '0 0 40px rgba(0,0,0,0.8), 0 0 0 1px rgba(255,255,255,0.1)' : 'none',
            zIndex: scene.zoomTerminal ? 10 : 1
          }}>
            <div style={{ display: 'flex', alignItems: 'center', gap: '8px', color: '#a1a1aa', fontSize: '0.75rem', textTransform: 'uppercase', letterSpacing: '0.5px', marginBottom: '12px' }}>
              <TerminalIcon size={14} /> TERMINAL
            </div>
            <div style={{ fontFamily: '"JetBrains Mono", monospace', fontSize: '1.05rem', color: '#e4e4e7', display: 'flex', flexDirection: 'column', gap: '8px' }}>
              {scene.terminal.map((line, idx) => {
                const isLast = idx === scene.terminal.length - 1;
                const showCursor = isLast && (scene.type === 'PROMPT_NAME' || scene.type === 'RUN_START');
                const isOutput = (scene.type === 'PRINTING' || scene.type === 'FINISHED') && line === 'Hello Sachin';
                
                return (
                  <div key={idx} style={{ 
                    color: line.startsWith('$') ? '#a1a1aa' : (isOutput ? '#fdba74' : '#fff'),
                    fontWeight: isOutput ? 700 : 400,
                    textShadow: isOutput ? '0 0 10px rgba(249, 115, 22, 0.3)' : 'none',
                    transition: 'all 0.4s ease'
                  }}>
                    {line}
                    {showCursor && <span style={{ display: 'inline-block', width: '8px', height: '18px', background: '#fff', marginLeft: '4px', verticalAlign: 'middle', animation: 'blink 1s step-end infinite' }} />}
                  </div>
                );
              })}
            </div>
          </div>
        </div>

        <div style={{ 
          background: 'rgba(255,255,255,0.05)', 
          border: '1px solid rgba(255,255,255,0.1)', 
          borderRadius: '12px', 
          padding: '16px 24px',
          display: 'flex', 
          alignItems: 'center', 
          justifyContent: 'space-between'
        }}>
          
          <div style={{ color: '#a1a1aa', fontSize: '0.9rem', display: 'flex', alignItems: 'center', gap: '8px' }}>
            {isPlaying ? (
              <><div style={{ width: '8px', height: '8px', borderRadius: '50%', background: '#27c93f', animation: 'pulse 1.5s infinite' }} /> Executing...</>
            ) : (
              <><div style={{ width: '8px', height: '8px', borderRadius: '50%', background: '#f59e0b' }} /> Paused</>
            )}
          </div>

          <div style={{ display: 'flex', alignItems: 'center', gap: '16px' }}>
            <button 
              onClick={stepBackward} 
              disabled={currentStep === 0}
              style={{ background: 'transparent', color: currentStep === 0 ? '#52525b' : '#fff', border: 'none', cursor: currentStep === 0 ? 'not-allowed' : 'pointer', display: 'flex', alignItems: 'center', gap: '6px', fontSize: '0.85rem' }}
            >
              <StepBack size={18} /> Step Back
            </button>

            <button 
              onClick={togglePlay}
              style={{ 
                background: isPlaying ? '#3f3f46' : '#fff', 
                color: isPlaying ? '#fff' : '#000', 
                border: 'none', width: '56px', height: '56px', borderRadius: '50%', 
                display: 'flex', alignItems: 'center', justifyContent: 'center', cursor: 'pointer',
                boxShadow: isPlaying ? 'none' : '0 4px 15px rgba(255,255,255,0.3)',
                transition: 'all 0.2s'
              }}
            >
              {isPlaying ? <Pause size={24} fill="#fff" /> : <Play size={24} fill="#000" />}
            </button>

            <button 
              onClick={stepForward} 
              disabled={currentStep === SCENES.length - 1}
              style={{ background: 'transparent', color: currentStep === SCENES.length - 1 ? '#52525b' : '#fff', border: 'none', cursor: currentStep === SCENES.length - 1 ? 'not-allowed' : 'pointer', display: 'flex', alignItems: 'center', gap: '6px', fontSize: '0.85rem' }}
            >
              Step Forward <StepForward size={18} />
            </button>
          </div>

          <button 
            onClick={reset}
            style={{ background: 'transparent', color: '#a1a1aa', border: '1px solid #3f3f46', padding: '6px 12px', borderRadius: '6px', fontSize: '0.8rem', cursor: 'pointer', display: 'flex', alignItems: 'center', gap: '6px' }}
          >
            <RotateCcw size={14} /> Restart
          </button>

        </div>

      </div>

      <style>{`
        @keyframes blink { 0% { opacity: 1; } 50% { opacity: 0; } 100% { opacity: 1; } }
        @keyframes pulse { 0% { opacity: 1; transform: scale(1); } 50% { opacity: 0.5; transform: scale(0.8); } 100% { opacity: 1; transform: scale(1); } }
        @keyframes flow-dash { to { stroke-dashoffset: -8; } }
      `}</style>
    </div>
  );
};
