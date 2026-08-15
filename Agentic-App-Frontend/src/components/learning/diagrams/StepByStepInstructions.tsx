import React, { useState, useEffect, useRef } from 'react';
import { 
  Play, Square, RotateCcw, FastForward, StepForward, 
  X, CheckCircle2, AlertTriangle, Droplets, Flame, Package, Cpu
} from 'lucide-react';

const STEPS = [
  { id: 0, title: "IDLE", label: "Start", description: "Empty workspace." },
  { id: 1, title: "GET_WATER", label: "Get water", description: "First instruction: obtain the input we need." },
  { id: 2, title: "HEAT_WATER", label: "Heat water", description: "The second instruction happens after the first." },
  { id: 3, title: "ADD_TEA", label: "Add tea", description: "The program now performs the next instruction." },
  { id: 4, title: "ADD_MILK_SUGAR", label: "Add milk/sugar", description: "Result -> Instruction -> New State." },
  { id: 5, title: "SERVE", label: "Serve", description: "Instructions transform a starting state into a final result." }
];

export const StepByStepInstructions: React.FC = () => {
  const [isOpen, setIsOpen] = useState(false);
  const [currentStep, setCurrentStep] = useState(0);
  const [isPlaying, setIsPlaying] = useState(false);
  const [isBroken, setIsBroken] = useState(false);
  const [showPython, setShowPython] = useState(false);

  const timerRef = useRef<ReturnType<typeof setTimeout> | null>(null);

  const handleOpen = () => {
    setIsOpen(true);
    setCurrentStep(1);
    setIsPlaying(true);
    setIsBroken(false);
    setShowPython(false);
  };

  const handleClose = () => {
    setIsOpen(false);
    setIsPlaying(false);
    if (timerRef.current) clearTimeout(timerRef.current);
  };

  useEffect(() => {
    if (isPlaying && !isBroken) {
      if (currentStep < 5) {
        timerRef.current = setTimeout(() => {
          setCurrentStep(s => s + 1);
        }, 2000); // 2 second pause per step
      } else {
        setIsPlaying(false);
        setTimeout(() => setShowPython(true), 1500);
      }
    }
    return () => {
      if (timerRef.current) clearTimeout(timerRef.current);
    };
  }, [isPlaying, currentStep, isBroken]);

  const togglePlay = () => {
    if (isBroken) {
      setIsBroken(false);
      setCurrentStep(0);
    }
    if (currentStep >= 5) {
      setCurrentStep(1);
      setIsPlaying(true);
      setShowPython(false);
    } else {
      setIsPlaying(!isPlaying);
    }
  };

  const stepForward = () => {
    setIsPlaying(false);
    if (isBroken) setIsBroken(false);
    if (currentStep < 5) setCurrentStep(s => s + 1);
    if (currentStep === 4) setTimeout(() => setShowPython(true), 1500);
  };

  const reset = () => {
    setCurrentStep(1);
    setIsPlaying(true);
    setIsBroken(false);
    setShowPython(false);
  };

  const breakSequence = () => {
    setIsPlaying(false);
    setIsBroken(true);
    setShowPython(false);
  };

  // --- TRIGGER CARD ---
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
          e.currentTarget.style.border = '1px solid rgba(168, 85, 247, 0.3)';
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
          
          <div style={{ padding: '16px 24px', borderRadius: '12px', border: '1px solid rgba(255, 255, 255, 0.1)', background: 'rgba(255, 255, 255, 0.05)', display: 'flex', flexDirection: 'column', alignItems: 'center', minWidth: '130px' }}>
            <span style={{ fontSize: '0.8rem', color: '#a855f7', marginBottom: '4px', opacity: 0.8 }}>STEP 01</span>
            <span style={{ fontWeight: 700, fontSize: '0.9rem', color: '#e9d5ff' }}>Get Water</span>
          </div>
          <div style={{ color: '#52525b' }}>→</div>
          
          <div style={{ padding: '16px 24px', borderRadius: '12px', border: '1px solid rgba(255, 255, 255, 0.1)', background: 'rgba(255, 255, 255, 0.05)', display: 'flex', flexDirection: 'column', alignItems: 'center', minWidth: '130px' }}>
            <span style={{ fontSize: '0.8rem', color: '#a855f7', marginBottom: '4px', opacity: 0.8 }}>STEP 02</span>
            <span style={{ fontWeight: 700, fontSize: '0.9rem', color: '#e9d5ff' }}>Heat Water</span>
          </div>
          <div style={{ color: '#52525b' }}>→</div>

          <div style={{ padding: '16px 24px', borderRadius: '12px', border: '1px solid rgba(255, 255, 255, 0.1)', background: 'rgba(255, 255, 255, 0.05)', display: 'flex', flexDirection: 'column', alignItems: 'center', minWidth: '130px' }}>
            <span style={{ fontSize: '0.8rem', color: '#a855f7', marginBottom: '4px', opacity: 0.8 }}>STEP 03...</span>
            <span style={{ fontWeight: 700, fontSize: '0.9rem', color: '#e9d5ff' }}>Add Ingredients</span>
          </div>
          
        </div>

        <div 
          style={{ 
            display: 'flex', alignItems: 'center', gap: '8px', 
            color: '#fff', fontSize: '0.95rem', fontWeight: 600, 
            background: 'linear-gradient(135deg, #a855f7 0%, #ec4899 100%)', 
            padding: '12px 28px', borderRadius: '100px',
            boxShadow: '0 8px 25px rgba(168, 85, 247, 0.4), inset 0 1px 1px rgba(255, 255, 255, 0.2)',
            border: '1px solid rgba(255,255,255,0.1)',
            marginTop: '8px'
          }}
        >
          <Play size={16} fill="#fff" stroke="none" /> 
          <span>Watch Sequence Lab</span>
        </div>
      </div>
    );
  }

  // --- LIQUID COLOR LOGIC ---
  let liquidColor = 'transparent';
  if (currentStep >= 1) liquidColor = 'rgba(96, 165, 250, 0.4)'; // water
  if (currentStep >= 3) liquidColor = 'rgba(120, 53, 15, 0.9)'; // dark tea
  if (currentStep >= 4) liquidColor = 'rgba(205, 140, 90, 0.95)'; // creamy milky tea

  // --- MODAL ---
  return (
    <div style={{
      position: 'fixed',
      top: 0, left: 0, right: 0, bottom: 0,
      background: 'rgba(0,0,0,0.9)',
      backdropFilter: 'blur(10px)',
      zIndex: 9999,
      display: 'flex',
      alignItems: 'center',
      justifyContent: 'center',
      padding: '24px',
      fontFamily: 'system-ui, -apple-system, sans-serif'
    }}>
      
      <button 
        onClick={handleClose}
        style={{ position: 'absolute', top: '30px', right: '30px', background: 'rgba(255,255,255,0.1)', border: 'none', borderRadius: '50%', width: '40px', height: '40px', display: 'flex', alignItems: 'center', justifyContent: 'center', cursor: 'pointer', color: '#fff' }}
      >
        <X size={20} />
      </button>

      <div style={{ width: '100%', maxWidth: '1000px', display: 'flex', flexDirection: 'column', gap: '24px' }}>
        
        {/* HEADER / EXPLANATION */}
        <div style={{ textAlign: 'center', color: '#fff', marginBottom: '8px' }}>
          <h2 style={{ margin: '0 0 8px 0', fontSize: '1.8rem', fontWeight: 700 }}>Instructions in Sequence</h2>
          <p style={{ margin: 0, color: '#a1a1aa', fontSize: '1rem', height: '24px' }}>
            {isBroken ? '⚠ Some instructions depend on earlier steps to exist first.' : STEPS[currentStep]?.description}
          </p>
        </div>

        <div style={{ display: 'flex', gap: '24px', height: '480px' }}>
          
          {/* LEFT: SEQUENCE TRACKER */}
          <div style={{ 
            width: '280px', 
            background: '#18181b', 
            borderRadius: '16px', 
            border: '1px solid #27272a',
            padding: '24px',
            display: 'flex',
            flexDirection: 'column',
            gap: '12px'
          }}>
            <h3 style={{ margin: '0 0 16px 0', color: '#fff', fontSize: '0.9rem', textTransform: 'uppercase', letterSpacing: '1px' }}>
              {showPython ? 'PROGRAM' : 'CURRENT SEQUENCE'}
            </h3>
            
            {[1, 2, 3, 4, 5].map((step) => {
              const isActive = currentStep === step && !isBroken;
              const isCompleted = currentStep > step && !isBroken;
              
              return (
                <div key={step} style={{
                  display: 'flex', alignItems: 'center', gap: '12px',
                  padding: '12px', borderRadius: '8px',
                  background: isActive ? 'rgba(168, 85, 247, 0.15)' : (isBroken ? 'rgba(239, 68, 68, 0.05)' : 'transparent'),
                  border: isActive ? '1px solid rgba(168, 85, 247, 0.4)' : '1px solid transparent',
                  opacity: (isCompleted || isActive) ? 1 : 0.4,
                  transition: 'all 0.3s ease'
                }}>
                  <div style={{ 
                    width: '24px', height: '24px', borderRadius: '50%', 
                    background: isCompleted ? '#22c55e' : (isActive ? '#a855f7' : '#27272a'),
                    display: 'flex', alignItems: 'center', justifyContent: 'center',
                    color: '#fff', fontSize: '0.75rem', fontWeight: 'bold'
                  }}>
                    {isCompleted ? <CheckCircle2 size={14} /> : step}
                  </div>
                  <div style={{ flex: 1, fontFamily: showPython ? '"JetBrains Mono", monospace' : 'inherit', fontSize: showPython ? '0.85rem' : '0.95rem', color: isActive ? '#e9d5ff' : '#a1a1aa' }}>
                    {showPython ? `print("${STEPS[step].label}")` : STEPS[step].label}
                  </div>
                </div>
              );
            })}

            {isBroken && (
              <div style={{ marginTop: 'auto', padding: '12px', background: 'rgba(239, 68, 68, 0.1)', border: '1px solid rgba(239, 68, 68, 0.4)', borderRadius: '8px', color: '#f87171', fontSize: '0.85rem', display: 'flex', alignItems: 'flex-start', gap: '8px' }}>
                <AlertTriangle size={16} style={{ flexShrink: 0, marginTop: '2px' }} />
                <span>Wrong order! You cannot serve tea before making it. Sequence matters.</span>
              </div>
            )}
          </div>

          {/* RIGHT: THE LABORATORY */}
          <div style={{ 
            flex: 1, 
            background: 'radial-gradient(circle at center, #1e293b 0%, #0f172a 100%)', 
            borderRadius: '16px', 
            border: '1px solid #27272a',
            position: 'relative',
            overflow: 'hidden',
            display: 'flex',
            flexDirection: 'column',
            boxShadow: 'inset 0 0 50px rgba(0,0,0,0.5)'
          }}>

            {/* INPUT -> PROCESS -> OUTPUT CONCEPT MAP */}
            <div style={{
              position: 'absolute', top: '30px', left: '50%', transform: 'translateX(-50%)',
              display: 'flex', alignItems: 'center', gap: '16px',
              zIndex: 5,
              opacity: isBroken ? 0.3 : (currentStep === 0 ? 0.5 : 1),
              transition: 'opacity 0.3s'
            }}>
              {/* INPUT NODE */}
              <div style={{
                padding: '14px 28px', borderRadius: '14px',
                background: [1, 3, 4].includes(currentStep) ? 'rgba(56, 189, 248, 0.15)' : 'rgba(30, 41, 59, 0.4)',
                border: [1, 3, 4].includes(currentStep) ? '1px solid rgba(56, 189, 248, 0.5)' : '1px solid rgba(255,255,255,0.05)',
                boxShadow: [1, 3, 4].includes(currentStep) ? '0 0 30px rgba(56, 189, 248, 0.2)' : 'none',
                display: 'flex', flexDirection: 'column', alignItems: 'center', gap: '6px',
                minWidth: '150px', transition: 'all 0.4s ease',
                transform: [1, 3, 4].includes(currentStep) ? 'scale(1.05)' : 'scale(1)'
              }}>
                <div style={{ fontSize: '1.1rem', color: [1, 3, 4].includes(currentStep) ? '#e0f2fe' : '#94a3b8', fontWeight: 800, letterSpacing: '1px' }}>INPUT</div>
                <div style={{ fontSize: '0.75rem', color: [1, 3, 4].includes(currentStep) ? '#38bdf8' : '#475569', fontWeight: 600, textTransform: 'uppercase' }}>
                  {currentStep === 1 ? 'Adding Water' : currentStep === 3 ? 'Adding Tea Leaf' : currentStep === 4 ? 'Adding Milk' : 'Data'}
                </div>
              </div>

              {/* ARROW */}
              <div style={{ 
                color: (currentStep > 1 && currentStep <= 5) ? '#94a3b8' : '#334155', 
                fontSize: '1.5rem', fontWeight: 'bold',
                transition: 'all 0.4s ease'
              }}>→</div>

              {/* PROCESSING NODE */}
              <div style={{
                padding: '14px 28px', borderRadius: '14px',
                background: currentStep === 2 ? 'rgba(249, 115, 22, 0.15)' : 'rgba(30, 41, 59, 0.4)',
                border: currentStep === 2 ? '1px solid rgba(249, 115, 22, 0.5)' : '1px solid rgba(255,255,255,0.05)',
                boxShadow: currentStep === 2 ? '0 0 30px rgba(249, 115, 22, 0.2)' : 'none',
                display: 'flex', flexDirection: 'column', alignItems: 'center', gap: '6px',
                minWidth: '150px', transition: 'all 0.4s ease',
                transform: currentStep === 2 ? 'scale(1.05)' : 'scale(1)'
              }}>
                <div style={{ fontSize: '1.1rem', color: currentStep === 2 ? '#ffedd5' : '#94a3b8', fontWeight: 800, letterSpacing: '1px' }}>PROCESSING</div>
                <div style={{ fontSize: '0.75rem', color: currentStep === 2 ? '#f97316' : '#475569', fontWeight: 600, textTransform: 'uppercase' }}>
                  {currentStep === 2 ? 'State Change (Heat)' : 'Logic'}
                </div>
              </div>

              {/* ARROW */}
              <div style={{ 
                color: currentStep === 5 ? '#94a3b8' : '#334155', 
                fontSize: '1.5rem', fontWeight: 'bold',
                transition: 'all 0.4s ease'
              }}>→</div>

              {/* OUTPUT NODE */}
              <div style={{
                padding: '14px 28px', borderRadius: '14px',
                background: currentStep === 5 ? 'rgba(34, 197, 94, 0.15)' : 'rgba(30, 41, 59, 0.4)',
                border: currentStep === 5 ? '1px solid rgba(34, 197, 94, 0.5)' : '1px solid rgba(255,255,255,0.05)',
                boxShadow: currentStep === 5 ? '0 0 30px rgba(34, 197, 94, 0.2)' : 'none',
                display: 'flex', flexDirection: 'column', alignItems: 'center', gap: '6px',
                minWidth: '150px', transition: 'all 0.4s ease',
                transform: currentStep === 5 ? 'scale(1.05)' : 'scale(1)'
              }}>
                <div style={{ fontSize: '1.1rem', color: currentStep === 5 ? '#dcfce7' : '#94a3b8', fontWeight: 800, letterSpacing: '1px' }}>OUTPUT</div>
                <div style={{ fontSize: '0.75rem', color: currentStep === 5 ? '#22c55e' : '#475569', fontWeight: 600, textTransform: 'uppercase' }}>
                  {currentStep === 5 ? 'Final Result (Tea)' : 'Result'}
                </div>
              </div>
            </div>

            {/* The Countertop */}
            <div style={{ position: 'absolute', bottom: 0, left: 0, right: 0, height: '120px', background: 'linear-gradient(to bottom, #27272a, #18181b)', borderTop: '2px solid #3f3f46' }}></div>

            <div style={{ position: 'relative', width: '100%', height: '100%', display: 'flex', alignItems: 'flex-end', justifyContent: 'center', paddingBottom: '80px' }}>
              
              {/* STOVE & SAUCEPAN */}
              <div style={{ position: 'relative', display: 'flex', flexDirection: 'column', alignItems: 'center', margin: '0 40px' }} title="Stove: Changes the state of the water">
                
                {/* JUG & POURING WATER (Animates in at step 1) */}
                <div style={{ 
                  position: 'absolute', 
                  left: '-40px', bottom: '110px', 
                  opacity: (currentStep === 1 && !isBroken) ? 1 : 0,
                  transform: currentStep === 1 ? 'translate(20px, 10px) rotate(40deg)' : 'translate(-30px, -30px) rotate(0deg)',
                  transition: 'all 1s ease',
                  zIndex: 15,
                }}>
                  {/* The Jug */}
                  <div style={{ 
                    width: '56px', height: '76px', 
                    background: 'rgba(255,255,255,0.03)', 
                    border: '3px solid rgba(255,255,255,0.15)', 
                    borderTop: 'none',
                    borderRadius: '4px 4px 24px 24px',
                    position: 'relative',
                    overflow: 'hidden',
                    backdropFilter: 'blur(2px)',
                    zIndex: 2
                  }}>
                     {/* Water inside jug */}
                     <div style={{ 
                       position: 'absolute', bottom: 0, left: 0, right: 0, 
                       height: currentStep === 1 ? '8px' : '65px', 
                       background: 'rgba(96, 165, 250, 0.7)',
                       transition: 'height 1.2s ease 0.6s'
                     }} />
                  </div>
                  {/* Handle */}
                  <div style={{ position: 'absolute', left: '-18px', top: '16px', width: '20px', height: '44px', border: '3px solid rgba(255,255,255,0.15)', borderRadius: '16px 0 0 16px', borderRight: 'none', zIndex: 1 }} />
                  
                  {/* Pouring stream */}
                  <div style={{ 
                    position: 'absolute', right: '-4px', top: '10px',
                    width: '8px', height: '70px', 
                    background: 'linear-gradient(to bottom, rgba(96, 165, 250, 0.9), rgba(96, 165, 250, 0.2))',
                    opacity: (currentStep === 1 && !isBroken) ? 1 : 0,
                    transformOrigin: 'top center',
                    transform: 'rotate(-40deg) scaleY(' + (currentStep === 1 ? 1 : 0) + ')', 
                    transition: 'transform 0.4s ease 0.8s, opacity 0.4s ease 0.8s',
                    borderRadius: '4px'
                  }} />
                </div>

                {/* TEA SPOON & LEAVES (Animates in at step 3) */}
                <div style={{ 
                  position: 'absolute', 
                  left: '10px', bottom: '110px', 
                  opacity: (currentStep === 3 && !isBroken) ? 1 : 0,
                  transform: currentStep === 3 ? 'translate(-10px, 10px) rotate(-25deg)' : 'translate(30px, -20px) rotate(0deg)',
                  transition: 'all 1s ease',
                  zIndex: 15,
                  display: 'flex', alignItems: 'center'
                }}>
                  {/* Spoon Handle */}
                  <div style={{ width: '45px', height: '6px', background: 'linear-gradient(to right, #94a3b8, #cbd5e1)', borderRadius: '3px' }} />
                  {/* Spoon Bowl */}
                  <div style={{ 
                    width: '26px', height: '14px', 
                    background: '#f8fafc', 
                    borderRadius: '50%',
                    marginLeft: '-4px',
                    position: 'relative',
                    boxShadow: 'inset -2px -2px 5px rgba(0,0,0,0.1)'
                  }}>
                     {/* Tea leaves on spoon */}
                     <div style={{ 
                       position: 'absolute', top: '-2px', left: '4px', right: '4px', height: '10px', 
                       background: '#451a03', borderRadius: '50%',
                       opacity: currentStep === 3 ? 0 : 1, 
                       transition: 'opacity 0.3s ease 0.9s'
                     }} />
                  </div>
                  
                  {/* Falling Tea Leaves */}
                  <div style={{ 
                    position: 'absolute', right: '10px', top: '10px',
                    opacity: (currentStep === 3 && !isBroken) ? 1 : 0,
                    transform: 'rotate(25deg)', 
                  }}>
                    <div style={{ position: 'absolute', top: 0, left: '0px', width: '4px', height: '4px', background: '#451a03', borderRadius: '50%', transform: currentStep===3 ? 'translateY(60px)' : 'translateY(0)', transition: 'transform 0.5s ease 0.8s, opacity 0.2s ease 1.2s', opacity: currentStep===3 ? 0 : 1 }} />
                    <div style={{ position: 'absolute', top: 0, left: '6px', width: '5px', height: '3px', background: '#78350f', borderRadius: '2px', transform: currentStep===3 ? 'translateY(65px) rotate(45deg)' : 'translateY(0) rotate(0)', transition: 'transform 0.6s ease 0.9s, opacity 0.2s ease 1.4s', opacity: currentStep===3 ? 0 : 1 }} />
                    <div style={{ position: 'absolute', top: 0, left: '3px', width: '3px', height: '4px', background: '#451a03', borderRadius: '50%', transform: currentStep===3 ? 'translateY(55px)' : 'translateY(0)', transition: 'transform 0.4s ease 1s, opacity 0.2s ease 1.3s', opacity: currentStep===3 ? 0 : 1 }} />
                  </div>
                </div>

                {/* MILK PITCHER & POURING (Animates in at step 4) */}
                <div style={{ 
                  position: 'absolute', 
                  left: '80px', bottom: '110px', 
                  opacity: (currentStep === 4 && !isBroken) ? 1 : 0,
                  transform: currentStep === 4 ? 'translate(-20px, 10px) rotate(-40deg)' : 'translate(30px, -30px) rotate(0deg)',
                  transition: 'all 1s ease',
                  zIndex: 15,
                }}>
                  {/* The Milk Pitcher */}
                  <div style={{ 
                    width: '44px', height: '60px', 
                    background: '#f8fafc', 
                    border: '2px solid #cbd5e1', 
                    borderTop: 'none',
                    borderRadius: '2px 2px 12px 12px',
                    position: 'relative',
                    overflow: 'hidden',
                    zIndex: 2,
                    boxShadow: 'inset -5px 0 10px rgba(0,0,0,0.05)'
                  }}>
                     {/* Milk inside pitcher */}
                     <div style={{ 
                       position: 'absolute', bottom: 0, left: 0, right: 0, 
                       height: currentStep === 4 ? '5px' : '50px', 
                       background: '#ffffff',
                       transition: 'height 1.2s ease 0.6s'
                     }} />
                  </div>
                  {/* Handle */}
                  <div style={{ position: 'absolute', right: '-14px', top: '14px', width: '16px', height: '30px', border: '3px solid #cbd5e1', borderRadius: '0 12px 12px 0', borderLeft: 'none', zIndex: 1 }} />
                  
                  {/* Pouring stream */}
                  <div style={{ 
                    position: 'absolute', left: '-2px', top: '10px',
                    width: '6px', height: '70px', 
                    background: 'linear-gradient(to bottom, rgba(255, 255, 255, 0.9), rgba(255, 255, 255, 0.2))',
                    opacity: (currentStep === 4 && !isBroken) ? 1 : 0,
                    transformOrigin: 'top center',
                    transform: 'rotate(40deg) scaleY(' + (currentStep === 4 ? 1 : 0) + ')', 
                    transition: 'transform 0.4s ease 0.8s, opacity 0.4s ease 0.8s',
                    borderRadius: '4px'
                  }} />
                </div>
                {/* Heat Waves */}
                <div style={{ position: 'absolute', top: '-60px', opacity: currentStep === 2 && !isBroken ? 1 : 0, transition: 'opacity 0.5s', color: '#f97316', display: 'flex', gap: '8px' }}>
                  <Flame size={24} className="heat-wave" style={{ animationDelay: '0s' }} />
                  <Flame size={32} className="heat-wave" style={{ animationDelay: '0.2s', marginTop: '-10px' }} />
                  <Flame size={24} className="heat-wave" style={{ animationDelay: '0.4s' }} />
                </div>
                
                {/* Saucepan */}
                <div style={{ 
                  width: '120px', height: '80px', 
                  background: 'linear-gradient(135deg, #52525b, #27272a)', 
                  borderRadius: '12px 12px 24px 24px', 
                  border: '2px solid #71717a',
                  borderTop: 'none',
                  position: 'relative',
                  overflow: 'hidden',
                  zIndex: 2,
                  boxShadow: '0 10px 20px rgba(0,0,0,0.4)',
                  opacity: isBroken ? 0.3 : 1
                }}>
                  {/* Liquid inside pan */}
                  <div style={{ 
                    position: 'absolute', bottom: 0, left: 0, right: 0, 
                    height: currentStep >= 1 ? '60px' : '0px', 
                    background: liquidColor,
                    transition: currentStep === 4 
                      ? 'height 0.8s ease, background 1.5s ease 1s' 
                      : currentStep === 3 
                        ? 'height 0.8s ease, background 1.5s ease 1.2s' 
                        : 'height 0.8s ease, background 1s ease',
                    borderTop: currentStep >= 1 ? '2px solid rgba(255,255,255,0.3)' : 'none'
                  }} />
                </div>
                
                {/* Stove Burner */}
                <div style={{ 
                  width: '140px', height: '16px', 
                  background: (currentStep >= 2 && currentStep <= 4 && !isBroken) ? 'linear-gradient(90deg, #ea580c, #f97316, #ea580c)' : '#18181b', 
                  borderRadius: '8px', 
                  marginTop: '4px',
                  border: '1px solid #3f3f46',
                  transition: 'background 0.5s ease',
                  boxShadow: (currentStep >= 2 && currentStep <= 4 && !isBroken) ? '0 5px 15px rgba(249, 115, 22, 0.4)' : 'none'
                }} />
              </div>

              {/* FINISHED CUP (Appears at step 5) */}
              <div style={{ 
                position: 'absolute', right: '100px', bottom: '80px',
                opacity: (currentStep >= 5 || isBroken) ? 1 : 0,
                transform: (currentStep >= 5 || isBroken) ? 'translateY(0)' : 'translateY(20px)',
                transition: 'all 0.8s ease',
                display: 'flex', flexDirection: 'column', alignItems: 'center'
              }}>
                {/* Pouring liquid stream */}
                <div style={{ 
                  width: '6px', height: '60px', 
                  background: liquidColor, 
                  position: 'absolute', top: '-50px', left: '-40px',
                  opacity: (currentStep === 5 && !isBroken) ? 1 : 0,
                  transform: 'rotate(20deg)',
                  transition: 'opacity 0.3s'
                }} />
                
                <div style={{ 
                  width: '60px', height: '60px', 
                  background: 'linear-gradient(135deg, #e2e8f0, #cbd5e1)', 
                  borderRadius: '4px 4px 16px 16px',
                  position: 'relative',
                  boxShadow: '0 10px 20px rgba(0,0,0,0.5)',
                  border: '2px solid #94a3b8',
                  borderTop: 'none',
                  overflow: 'hidden'
                }}>
                  {/* Handle */}
                  <div style={{ position: 'absolute', right: '-12px', top: '10px', width: '16px', height: '24px', border: '3px solid #cbd5e1', borderRadius: '0 8px 8px 0', borderLeft: 'none' }} />
                  {/* Liquid inside cup */}
                  <div style={{ 
                    position: 'absolute', bottom: 0, left: 0, right: 0, 
                    height: (currentStep >= 5 && !isBroken) ? '45px' : '0px', 
                    background: liquidColor,
                    transition: 'height 1s ease 0.5s'
                  }} />
                </div>
              </div>

            </div>

            {/* COMPLETION OVERLAY */}
            {showPython && !isBroken && (
              <div style={{
                position: 'absolute', inset: 0,
                background: 'rgba(9, 9, 11, 0.85)',
                backdropFilter: 'blur(4px)',
                display: 'flex', flexDirection: 'column', alignItems: 'center', justifyContent: 'center',
                animation: 'fadeIn 0.5s ease',
                zIndex: 20
              }}>
                <div style={{ background: '#18181b', padding: '32px', borderRadius: '16px', border: '1px solid rgba(168, 85, 247, 0.3)', maxWidth: '400px', textAlign: 'center', boxShadow: '0 20px 40px rgba(0,0,0,0.5)' }}>
                  <CheckCircle2 size={48} color="#22c55e" style={{ marginBottom: '16px' }} />
                  <h3 style={{ color: '#fff', fontSize: '1.4rem', margin: '0 0 12px 0' }}>Concept Mastered!</h3>
                  <p style={{ color: '#a1a1aa', fontSize: '0.95rem', lineHeight: 1.6, margin: '0 0 12px 0' }}>
                    You just watched a sequence of instructions execute. The result of one step changed the state for the next step. <br/><br/>
                    <strong style={{ color: '#e9d5ff' }}>Code works exactly the same way.</strong>
                  </p>
                  <button 
                    onClick={reset}
                    style={{ background: 'rgba(168, 85, 247, 0.2)', color: '#d8b4fe', border: '1px solid rgba(168, 85, 247, 0.4)', padding: '10px 24px', borderRadius: '8px', cursor: 'pointer', fontWeight: 600 }}
                  >
                    Replay Simulation
                  </button>
                </div>
              </div>
            )}
            
          </div>
        </div>

        {/* BOTTOM CONTROLS */}
        <div style={{ 
          background: '#18181b', 
          borderRadius: '16px', 
          border: '1px solid #27272a',
          padding: '16px 24px',
          display: 'flex',
          alignItems: 'center',
          justifyContent: 'space-between'
        }}>
          <div style={{ display: 'flex', alignItems: 'center', gap: '16px' }}>
            <button onClick={reset} style={{ display: 'flex', alignItems: 'center', gap: '8px', background: 'transparent', border: 'none', color: '#a1a1aa', cursor: 'pointer' }}>
              <RotateCcw size={18} /> Replay
            </button>
            
            <div style={{ width: '1px', height: '24px', background: '#3f3f46' }} />
            
            <button 
              onClick={togglePlay}
              style={{ 
                width: '48px', height: '48px', borderRadius: '50%', border: 'none',
                background: '#fff', color: '#000',
                display: 'flex', alignItems: 'center', justifyContent: 'center', cursor: 'pointer',
                boxShadow: '0 0 20px rgba(255,255,255,0.2)'
              }}
            >
              {isPlaying ? <Square size={20} fill="#000" /> : <Play size={20} fill="#000" />}
            </button>
            
            <button onClick={stepForward} style={{ display: 'flex', alignItems: 'center', gap: '8px', background: 'transparent', border: 'none', color: '#a1a1aa', cursor: 'pointer' }}>
              Step Forward <StepForward size={18} />
            </button>
          </div>

          <button 
            onClick={breakSequence}
            style={{ 
              display: 'flex', alignItems: 'center', gap: '8px', 
              background: 'rgba(239, 68, 68, 0.1)', border: '1px solid rgba(239, 68, 68, 0.3)', 
              color: '#fca5a5', padding: '8px 16px', borderRadius: '8px', cursor: 'pointer',
              transition: 'all 0.2s'
            }}
            onMouseOver={(e) => e.currentTarget.style.background = 'rgba(239, 68, 68, 0.2)'}
            onMouseOut={(e) => e.currentTarget.style.background = 'rgba(239, 68, 68, 0.1)'}
          >
            <AlertTriangle size={16} /> Break the Sequence
          </button>
        </div>
      </div>
      
      <style>{`
        @keyframes heat {
          0% { transform: translateY(0) scale(1); opacity: 0.8; }
          50% { transform: translateY(-10px) scale(1.1); opacity: 0.4; }
          100% { transform: translateY(-20px) scale(1); opacity: 0; }
        }
        .heat-wave {
          animation: heat 1.5s infinite linear;
        }
        @keyframes fadeIn {
          from { opacity: 0; }
          to { opacity: 1; }
        }
      `}</style>
    </div>
  );
};
