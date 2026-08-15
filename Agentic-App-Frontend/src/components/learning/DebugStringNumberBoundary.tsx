import React, { useState, useEffect, useRef } from 'react';
import { motion, AnimatePresence } from 'framer-motion';
import {
  Play, ArrowRight, ArrowDown, CheckCircle2, XCircle,
  Terminal as TerminalIcon, Search, AlertTriangle, Eye,
  FlaskConical, Wrench, CheckSquare, Copy, RotateCcw,
  Code, Activity, ArrowRightCircle, Box, Check
} from 'lucide-react';

export default function DebugStringNumberBoundary() {
  // Debugger Flow State
  const [stage, setStage] = useState(1);
  const [unlockedStages, setUnlockedStages] = useState<number[]>([1]);

  // Internal States
  const [termState, setTermState] = useState<'idle' | 'typing' | 'done'>('idle');
  const [activeTab, setActiveTab] = useState<'run' | 'step'>('run');
  const [stepIndex, setStepIndex] = useState(0);
  const [hypothesis, setHypothesis] = useState<string | null>(null);
  const [testStage, setTestStage] = useState(0); // 0=none, 1=type, 2=repr
  const [fixedTermState, setFixedTermState] = useState<'idle' | 'done'>('idle');

  // Challenge State
  const [challengeAgeType, setChallengeAgeType] = useState<string | null>(null);
  const [challengeAgeAction, setChallengeAgeAction] = useState<string | null>(null);

  const STAGES = [
    { num: 1, id: 'RUN', label: 'RUN', icon: Play, desc: 'Execute the code' },
    { num: 2, id: 'OBSERVE', label: 'OBSERVE', icon: Eye, desc: 'Analyze the output' },
    { num: 3, id: 'INSPECT_VALUE', label: 'INSPECT VALUE', icon: Search, desc: 'Check stored data' },
    { num: 4, id: 'INSPECT_TYPE', label: 'INSPECT TYPE', icon: Activity, desc: 'Check data types' },
    { num: 5, id: 'INSPECT_OPERATION', label: 'INSPECT OPERATION', icon: Code, desc: 'Trace execution' },
    { num: 6, id: 'HYPOTHESIS', label: 'HYPOTHESIS', icon: FlaskConical, desc: 'Find the root cause' },
    { num: 7, id: 'TEST', label: 'TEST', icon: ArrowRightCircle, desc: 'Verify hypothesis' },
    { num: 8, id: 'FIX', label: 'FIX', icon: Wrench, desc: 'Apply the solution' },
    { num: 9, id: 'VERIFY', label: 'VERIFY', icon: CheckSquare, desc: 'Confirm it works' },
  ];

  const unlock = (s: number) => {
    if (!unlockedStages.includes(s)) setUnlockedStages(prev => [...prev, s]);
  };
  const advanceTo = (s: number) => {
    unlock(s);
    setStage(s);
  };

  const getStatus = () => {
    if (stage === 1) return 'RUNNING';
    if (stage >= 2 && stage <= 5) return 'INSPECTING';
    if (stage === 6) return 'HYPOTHESIS';
    if (stage === 7) return 'TESTING';
    if (stage === 8) return 'FIXING';
    if (stage === 9) return 'VERIFIED';
    return 'PAUSED';
  };

  const getActiveLine = () => {
    if (activeTab === 'step') {
      if (stepIndex === 1 || stepIndex === 2 || stepIndex === 3) return 0; // price = input...
      if (stepIndex === 4) return 1; // quantity = 2
      if (stepIndex === 5 || stepIndex === 6) return 2; // total = price * quantity
      if (stepIndex === 7) return 3; // print(total)
      if (stepIndex === 8) return 2; // Fixed code total = price * quantity
      if (stepIndex === 9) return 3; // Fixed print
      return -1;
    }

    if (stage === 1) {
      if (termState === 'idle') return 0;
      if (termState === 'typing') return 0;
      return 3;
    }
    if (stage === 5) return 2;
    return -1;
  };

  const buggyCode = `price = input("Price: ")\nquantity = 2\ntotal = price * quantity\nprint(total)`;
  const fixedCode = `price = int(input("Price: "))\nquantity = 2\ntotal = price * quantity\nprint(total)`;

  const syntaxHighlight = (code: string, highlightLine: number) => {
    return code.split('\n').map((line, i) => {
      let highlighted = line
        .replace(/price/g, '<span class="text-[#9CDCFE]">price</span>')
        .replace(/quantity/g, '<span class="text-[#9CDCFE]">quantity</span>')
        .replace(/total/g, '<span class="text-[#9CDCFE]">total</span>')
        .replace(/input/g, '<span class="text-[#DCDCAA]">input</span>')
        .replace(/print/g, '<span class="text-[#DCDCAA]">print</span>')
        .replace(/"Price: "/g, '<span class="text-[#CE9178]">"Price: "</span>')
        .replace(/ 2/g, ' <span class="text-[#B5CEA8]">2</span>')
        .replace(/int/g, '<span class="text-[#4EC9B0]">int</span>');

      return (
        <div key={i} className={`px-4 py-0.5 transition-colors duration-300 flex ${highlightLine === i ? 'bg-blue-900/40 border-l-2 border-blue-500' : 'border-l-2 border-transparent'}`}>
          <span className="text-gray-600 w-8 select-none text-right pr-4">{i + 1}</span>
          <span dangerouslySetInnerHTML={{ __html: highlighted }}></span>
        </div>
      );
    });
  };

  return (
    <div className="flex flex-col max-w-[1200px] mx-auto pb-12 -mt-2 pt-0 text-gray-200 font-sans">

      {/* 1. HERO */}
      <div className="text-center mb-[24px] pt-0 font-sans">
        <div className="text-[#94a3b8] text-sm font-extrabold tracking-widest mb-4 uppercase">
          Section 02
        </div>
        <h1 style={{ fontSize: '2.25rem', fontWeight: 900, letterSpacing: '-1.5px', marginTop: 0, marginBottom: '16px', color: '#f8fafc', lineHeight: 1.2, fontFamily: '"Inter", sans-serif' }}>Debug the String/Number Boundary</h1>
        <p className="text-lg text-gray-400 mb-4 font-medium">Follow the value from the keyboard to the final result.</p>

        <div className="bg-red-900/20 p-4 rounded-xl border-l-4 border-red-500 max-w-2xl mx-auto flex items-center justify-center gap-4">
          <AlertTriangle className="text-red-500 w-8 h-8 flex-shrink-0" />
          <div className="text-left">
            <p className="text-red-400 font-black uppercase tracking-widest text-xs mb-1">Critical Rule</p>
            <p className="text-white font-bold text-sm md:text-base">DO NOT CHANGE THE CODE YET.<br />FIRST FIND OUT WHAT PYTHON ACTUALLY DID.</p>
          </div>
        </div>
      </div>

      {/* 19. DEBUGGER STATE BAR */}
      <div className="bg-[#18181b] border border-gray-800 rounded-xl p-4 flex items-center gap-4 mb-4 sticky top-4 z-50 shadow-2xl">
        <div className="flex items-center gap-3">
          <div className={`w-3 h-3 rounded-full ${stage === 9 ? 'bg-green-500' : 'bg-blue-500 animate-pulse'}`}></div>
          <span className="font-mono text-sm font-bold tracking-widest text-white uppercase">{getStatus()}</span>
        </div>
        <div className="flex-1 bg-gray-900 h-2 rounded-full overflow-hidden">
          <div className="h-full bg-blue-500 transition-all duration-700" style={{ width: `${(stage / 9) * 100}%` }}></div>
        </div>
        <div className="text-gray-500 font-mono text-xs font-bold tracking-widest">STAGE {stage}/9</div>
      </div>

      <div className="flex flex-col lg:flex-row gap-8 mb-16">

        {/* 2. DEBUGGER TIMELINE */}
        <div className="lg:w-1/4">
          <div className="bg-[#18181b] rounded-xl border border-gray-800 p-6 sticky top-24">
            <h3 className="text-gray-500 font-black uppercase tracking-widest text-xs mb-6">Debugging Sequence</h3>
            <div className="space-y-4">
              {STAGES.map((s) => {
                const isUnlocked = unlockedStages.includes(s.num);
                const isActive = stage === s.num;
                const isCompleted = stage > s.num;
                const Icon = s.icon;

                return (
                  <button
                    key={s.num}
                    onClick={() => isUnlocked && setStage(s.num)}
                    disabled={!isUnlocked}
                    className={`w-full text-left flex items-start gap-3 p-3 rounded-lg transition-all duration-300
                      ${isActive ? 'bg-blue-900/30 border border-blue-500/50 shadow-[0_0_15px_rgba(59,130,246,0.15)]' :
                        isCompleted ? 'bg-gray-900/50 border border-gray-800 hover:bg-gray-800/80 cursor-pointer' :
                          'opacity-40 grayscale cursor-not-allowed border border-transparent'}
                    `}
                  >
                    <div className={`mt-1 w-6 h-6 rounded-full flex items-center justify-center shrink-0 border 
                      ${isActive ? 'bg-blue-500 border-blue-400 text-white' :
                        isCompleted ? 'bg-green-500/20 border-green-500 text-green-500' :
                          'bg-gray-800 border-gray-600 text-gray-500'}
                    `}>
                      {isCompleted ? <CheckSquare size={12} /> : <Icon size={12} />}
                    </div>
                    <div>
                      <div className={`text-xs font-black tracking-widest uppercase ${isActive ? 'text-blue-400' : isCompleted ? 'text-gray-400' : 'text-gray-500'}`}>
                        {s.num.toString().padStart(2, '0')} {s.label}
                      </div>
                      {isActive && <div className="text-gray-400 text-xs mt-1">{s.desc}</div>}
                    </div>
                  </button>
                );
              })}
            </div>
          </div>
        </div>

        <div className="lg:w-3/4 flex flex-col gap-8">

          {/* 3. REAL PYTHON EDITOR */}
          <div className="bg-[#1e1e1e] rounded-xl border border-gray-800 shadow-2xl overflow-hidden">
            <div className="bg-[#2d2d2d] px-4 py-3 flex items-center justify-between border-b border-gray-800">
              <div className="flex items-center gap-3">
                <div className="flex gap-1.5">
                  <div className="w-3 h-3 rounded-full bg-[#ff5f56]"></div>
                  <div className="w-3 h-3 rounded-full bg-[#ffbd2e]"></div>
                  <div className="w-3 h-3 rounded-full bg-[#27c93f]"></div>
                </div>
                <span className="text-gray-300 text-sm font-mono tracking-wide font-medium">price_debug.py</span>
                <span className="text-gray-500 text-xs font-mono ml-2 border border-gray-700 rounded px-1.5 py-0.5">Python</span>
              </div>
              <div className="flex gap-2">
                <button onClick={() => setActiveTab('run')} className={`px-3 py-1 rounded text-xs font-bold flex items-center gap-1.5 transition-colors ${activeTab === 'run' ? 'bg-blue-600 text-white' : 'bg-gray-800 text-gray-400 hover:bg-gray-700'}`}><Code size={14} /> Main Code</button>
                <button onClick={() => setActiveTab('step')} className={`px-3 py-1 rounded text-xs font-bold flex items-center gap-1.5 transition-colors ${activeTab === 'step' ? 'bg-blue-600 text-white' : 'bg-gray-800 text-gray-400 hover:bg-gray-700'}`}><ArrowRightCircle size={14} /> Step Mode</button>
                <button className="px-2 py-1 rounded text-xs bg-gray-800 text-gray-400 hover:bg-gray-700" title="Reset"><RotateCcw size={14} /></button>
                <button className="px-2 py-1 rounded text-xs bg-gray-800 text-gray-400 hover:bg-gray-700" title="Copy"><Copy size={14} /></button>
              </div>
            </div>

            <div className="py-4 font-mono text-sm leading-relaxed overflow-x-auto min-h-[140px]">
              {activeTab === 'run' ?
                syntaxHighlight(stage >= 8 ? fixedCode : buggyCode, getActiveLine()) :
                syntaxHighlight(stepIndex >= 8 ? fixedCode : buggyCode, getActiveLine())
              }
            </div>

            {/* 18. STEP DEBUG MODE */}
            {activeTab === 'step' && (
              <div className="border-t border-gray-800 bg-black/50 p-4">
                <div className="flex justify-between items-center mb-4">
                  <div className="text-blue-400 font-mono text-xs font-bold tracking-widest uppercase">Step Debugger</div>
                  <div className="flex gap-2">
                    <button onClick={() => setStepIndex(Math.max(0, stepIndex - 1))} disabled={stepIndex === 0} className="px-3 py-1 bg-gray-800 disabled:opacity-50 text-white rounded text-xs font-bold">Prev</button>
                    <button onClick={() => setStepIndex(Math.min(9, stepIndex + 1))} disabled={stepIndex === 9} className="px-3 py-1 bg-blue-600 disabled:bg-gray-700 text-white rounded text-xs font-bold">Next</button>
                  </div>
                </div>
                <div className="bg-[#111] border border-gray-800 rounded p-4 text-center min-h-[80px] flex items-center justify-center font-mono text-sm text-gray-300">
                  {stepIndex === 0 && "Click 'Next' to start stepping through execution."}
                  {stepIndex === 1 && "STEP 1: Python evaluates input(). Halts and waits for user."}
                  {stepIndex === 2 && 'STEP 2: User types 10. input() returns the string "10".'}
                  {stepIndex === 3 && <span>STEP 3: <code className="text-[#9CDCFE]">price</code> is assigned the value <code className="text-white">"10"</code> (type: <code className="text-purple-400">str</code>).</span>}
                  {stepIndex === 4 && <span>STEP 4: <code className="text-[#9CDCFE]">quantity</code> is assigned the value <code className="text-white">2</code> (type: <code className="text-green-400">int</code>).</span>}
                  {stepIndex === 5 && <span>STEP 5: Python evaluates <code className="text-white">"10" * 2</code>.</span>}
                  {stepIndex === 6 && <span>STEP 6: String multiplication repeats the string. Result: <code className="text-amber-500">"1010"</code>.</span>}
                  {stepIndex === 7 && <span>STEP 7: <code className="text-[#9CDCFE]">total</code> is printed to the terminal.</span>}
                  {stepIndex === 8 && <span>STEP 8: (After Fix) Python converts <code className="text-white">"10"</code> to integer <code className="text-blue-400">10</code>. <code className="text-white">10 * 2</code> evaluates to <code className="text-green-400">20</code>.</span>}
                  {stepIndex === 9 && <span>STEP 9: The correct value is printed.</span>}
                </div>
              </div>
            )}
          </div>

          {/* 4. REAL TERMINAL */}
          <div className="bg-black rounded-xl border border-gray-800 shadow-2xl overflow-hidden font-mono relative">
            <div className="bg-gray-900/80 px-4 py-2 flex items-center border-b border-gray-800 text-gray-400 text-xs">
              <TerminalIcon size={14} className="mr-2" /> bash
            </div>
            <div className="p-6 text-base text-gray-300 min-h-[160px]">
              <div className="text-gray-500 mb-2">$ python price_debug.py</div>
              <div className="flex items-center gap-2 mb-2">
                <span className="text-white">Price: </span>
                {termState === 'idle' && stage === 1 && activeTab === 'run' ? (
                  <button
                    onClick={() => {
                      setTermState('typing');
                      setTimeout(() => {
                        setTermState('done');
                      }, 1500);
                    }}
                    className="bg-blue-600 hover:bg-blue-500 text-white px-4 py-1 rounded text-sm font-black uppercase tracking-widest border-2 border-blue-400 transition-all flex items-center gap-2 animate-bounce shadow-[0_0_15px_rgba(59,130,246,0.6)] cursor-pointer"
                  >
                    CLICK TO TYPE 10
                  </button>
                ) : (
                  <span className="text-white flex items-center">
                    {termState === 'typing' ? (
                      <motion.span initial={{ width: 0 }} animate={{ width: 'auto' }} className="overflow-hidden whitespace-nowrap inline-block">10</motion.span>
                    ) : termState === 'done' || stage > 1 ? "10" : ""}
                    {stage === 1 && activeTab === 'run' && termState !== 'done' && <span className="w-2.5 h-4 bg-gray-400 ml-1 animate-pulse"></span>}
                  </span>
                )}
              </div>

              <AnimatePresence>
                {(termState === 'done' || stage > 1) && stage < 8 && activeTab === 'run' && (
                  <motion.div initial={{ opacity: 0 }} animate={{ opacity: 1 }} className="text-white font-bold mt-4">
                    1010
                  </motion.div>
                )}
                {stage >= 8 && activeTab === 'run' && fixedTermState === 'done' && (
                  <motion.div initial={{ opacity: 0 }} animate={{ opacity: 1 }} className="text-white font-bold mt-4">
                    20
                  </motion.div>
                )}
              </AnimatePresence>
            </div>

          </div>

          {/* 4. WARNING & 5. MAKE THE BUG A MYSTERY */}
          <AnimatePresence>
            {(termState === 'done' || stage > 1) && stage < 8 && activeTab === 'run' && (
              <motion.div initial={{ opacity: 0, y: 20 }} animate={{ opacity: 1, y: 0 }} className="bg-amber-900/20 border border-amber-500/50 p-6 rounded-xl shadow-xl mt-4 w-full">
                <div className="flex items-center gap-2 text-amber-500 font-bold mb-4">
                  <AlertTriangle size={20} /> <span className="text-lg">Unexpected Result</span>
                </div>
                <div className="grid grid-cols-2 gap-6 bg-black/50 p-4 rounded-lg border border-amber-500/20 mb-4 text-center">
                  <div>
                    <div className="text-gray-500 text-xs font-bold tracking-widest uppercase mb-2">Expected</div>
                    <div className="text-white font-mono font-bold text-2xl">20</div>
                  </div>
                  <div>
                    <div className="text-gray-500 text-xs font-bold tracking-widest uppercase mb-2">Actual</div>
                    <div className="text-amber-500 font-mono font-bold text-2xl shadow-[0_0_15px_rgba(245,158,11,0.2)]">1010</div>
                  </div>
                </div>
                <p className="text-white text-base">Something happened. You expected <code className="bg-black/50 px-2 py-1 rounded text-green-400 font-mono">10 × 2 = 20</code>, but Python produced <code className="bg-black/50 px-2 py-1 rounded text-amber-500 font-mono">1010</code>.</p>
                <div className="mt-6 flex justify-between items-center bg-[#18181b] p-4 rounded border border-gray-800">
                  <span className="text-amber-400 font-black text-xl tracking-widest">WHY?</span>
                  {stage === 1 && (
                    <button onClick={() => advanceTo(2)} className="bg-amber-600 hover:bg-amber-500 text-white font-bold py-2 px-6 rounded-lg shadow-lg flex items-center gap-2 transition-colors animate-pulse">
                      Investigate <ArrowRight size={18} />
                    </button>
                  )}
                </div>
              </motion.div>
            )}
          </AnimatePresence>

          {/* DYNAMIC STAGE CONTENT */}
          <div className="mt-8">
            <AnimatePresence mode="wait">

              {/* 6. OBSERVE STAGE */}
              {stage === 2 && activeTab === 'run' && (
                <motion.div key="s2" initial={{ opacity: 0, y: 20 }} animate={{ opacity: 1, y: 0 }} exit={{ opacity: 0, y: -20 }} className="bg-[#18181b] p-8 rounded-2xl border border-gray-800 text-center shadow-xl">
                  <h3 className="text-2xl font-black text-white mb-6">Observation</h3>
                  <div className="flex items-center justify-center gap-8 mb-4 font-mono text-2xl font-bold">
                    <div className="bg-black px-6 py-4 rounded-xl border border-gray-800 text-gray-400">20</div>
                    <div className="text-red-500">≠</div>
                    <div className="bg-amber-900/20 px-6 py-4 rounded-xl border border-amber-500/30 text-amber-500 shadow-[0_0_20px_rgba(245,158,11,0.15)]">1010</div>
                  </div>
                  <p className="text-gray-400 mb-4 text-lg">The program ran, but the output is wildly incorrect. We must investigate.</p>
                  <button onClick={() => advanceTo(3)} className="bg-blue-600 hover:bg-blue-500 text-white font-bold py-3 px-8 rounded-lg shadow-lg flex items-center gap-2 mx-auto transition-colors">
                    Continue Investigation <ArrowRight size={18} />
                  </button>
                </motion.div>
              )}

              {/* 7 & 8. INSPECT VALUE & TYPE + 9. INPUT BOUNDARY */}
              {(stage === 3 || stage === 4) && activeTab === 'run' && (
                <motion.div key="s34" initial={{ opacity: 0, y: 20 }} animate={{ opacity: 1, y: 0 }} exit={{ opacity: 0, y: -20 }} className="space-y-8">

                  {/* Variable Inspector */}
                  <div className="bg-[#18181b] border border-gray-800 rounded-2xl p-6 shadow-xl relative overflow-hidden">
                    <div className="absolute top-0 right-0 p-4 opacity-5"><Search className="w-32 h-32 text-blue-500" /></div>
                    <h3 className="text-gray-500 font-black tracking-widest text-xs uppercase mb-6 flex items-center gap-2 relative z-10"><Box size={14} /> Variables</h3>

                    <div className="grid grid-cols-1 md:grid-cols-3 gap-6 relative z-10">

                      <motion.div initial={{ scale: 0.9, opacity: 0 }} animate={{ scale: 1, opacity: 1 }} className="bg-black border border-gray-800 rounded-xl p-5 text-center shadow-lg">
                        <div className="text-gray-500 font-mono text-sm mb-4 border-b border-gray-800 pb-2">price</div>
                        <div className="text-gray-600 text-[10px] font-bold tracking-widest uppercase mb-1">Value</div>
                        <div className="font-mono text-3xl font-bold text-white bg-gray-900/50 py-2 rounded">
                          <span className="text-purple-400">"</span>10<span className="text-purple-400">"</span>
                        </div>
                        {stage === 4 && (
                          <motion.div initial={{ opacity: 0, height: 0 }} animate={{ opacity: 1, height: 'auto' }} className="mt-4 pt-4 border-t border-gray-800">
                            <div className="bg-purple-900/30 text-purple-400 text-sm font-bold font-mono py-1 rounded">str (TEXT)</div>
                          </motion.div>
                        )}
                      </motion.div>

                      <motion.div initial={{ scale: 0.9, opacity: 0 }} animate={{ scale: 1, opacity: 1 }} transition={{ delay: 0.1 }} className="bg-black border border-gray-800 rounded-xl p-5 text-center shadow-lg">
                        <div className="text-gray-500 font-mono text-sm mb-4 border-b border-gray-800 pb-2">quantity</div>
                        <div className="text-gray-600 text-[10px] font-bold tracking-widest uppercase mb-1">Value</div>
                        <div className="font-mono text-3xl font-bold text-white bg-gray-900/50 py-2 rounded">2</div>
                        {stage === 4 && (
                          <motion.div initial={{ opacity: 0, height: 0 }} animate={{ opacity: 1, height: 'auto' }} className="mt-4 pt-4 border-t border-gray-800">
                            <div className="bg-green-900/30 text-green-400 text-sm font-bold font-mono py-1 rounded">int (NUMBER)</div>
                          </motion.div>
                        )}
                      </motion.div>

                      <motion.div initial={{ scale: 0.9, opacity: 0 }} animate={{ scale: 1, opacity: 1 }} transition={{ delay: 0.2 }} className="bg-black border border-amber-900/30 rounded-xl p-5 text-center shadow-[0_0_15px_rgba(245,158,11,0.1)]">
                        <div className="text-gray-500 font-mono text-sm mb-4 border-b border-gray-800 pb-2">total</div>
                        <div className="text-gray-600 text-[10px] font-bold tracking-widest uppercase mb-1">Value</div>
                        <div className="font-mono text-3xl font-bold text-amber-500 bg-amber-900/20 py-2 rounded border border-amber-500/20">
                          <span className="text-amber-300">"</span>1010<span className="text-amber-300">"</span>
                        </div>
                        {stage === 4 && (
                          <motion.div initial={{ opacity: 0, height: 0 }} animate={{ opacity: 1, height: 'auto' }} className="mt-4 pt-4 border-t border-gray-800">
                            <div className="bg-purple-900/30 text-purple-400 text-sm font-bold font-mono py-1 rounded">str (TEXT)</div>
                          </motion.div>
                        )}
                      </motion.div>

                    </div>

                    <p className="text-center text-gray-400 italic mt-6 text-sm relative z-10">
                      {stage === 3 ? 'Look at the actual stored value, not what the value looks like to a human. Notice the quotes.' : '10 and "10" are fundamentally different Python values.'}
                    </p>

                    {stage === 3 && (
                      <div className="mt-6 text-center relative z-10">
                        <button onClick={() => advanceTo(4)} className="bg-purple-600 hover:bg-purple-500 text-white font-bold py-2 px-6 rounded-lg transition-colors">Inspect Types</button>
                      </div>
                    )}
                  </div>

                  {/* 9. INPUT BOUNDARY VISUAL */}
                  {stage === 4 && (
                    <motion.div initial={{ opacity: 0, y: 20 }} animate={{ opacity: 1, y: 0 }} className="bg-[#0f1115] border border-gray-800 rounded-2xl p-8 flex flex-col items-center shadow-xl">
                      <div className="bg-gray-800 text-gray-300 text-[10px] font-black uppercase tracking-widest px-3 py-1 rounded-full mb-6">Input Boundary</div>

                      <div className="flex flex-col items-center justify-center font-mono font-bold">
                        <div className="text-blue-400 text-sm tracking-widest mb-2 uppercase">User Types</div>
                        <div className="text-3xl text-white mb-4">10</div>

                        <div className="w-px h-8 bg-dashed border-l border-gray-600 my-2"></div>
                        <div className="bg-gray-800 border border-gray-700 px-4 py-2 rounded text-gray-300">input()</div>
                        <div className="w-px h-8 bg-dashed border-l border-gray-600 my-2"></div>

                        <div className="text-purple-400 text-sm tracking-widest mb-2 uppercase text-center">Python Receives</div>
                        <div className="text-3xl text-white mb-2 shadow-[0_0_15px_rgba(168,85,247,0.3)] bg-purple-900/20 px-6 py-3 rounded-lg border border-purple-500/30">"10"</div>
                        <div className="bg-purple-900/50 text-purple-400 text-xs px-2 py-1 rounded mt-2">TYPE: str</div>
                      </div>

                      <div className="mt-10 border-t border-gray-800 w-full pt-6 text-center text-sm max-w-md mx-auto">
                        <div className="flex justify-between items-center mb-2">
                          <span className="text-gray-400">Human sees:</span>
                          <span className="font-mono text-white bg-black px-2 py-1 rounded border border-gray-700">10</span>
                        </div>
                        <div className="flex justify-between items-center">
                          <span className="text-gray-400">Python stores:</span>
                          <span className="font-mono text-white bg-black px-2 py-1 rounded border border-gray-700 text-purple-300">"10"</span>
                        </div>
                      </div>

                      <div className="mt-8">
                        <button onClick={() => advanceTo(5)} className="bg-orange-600 hover:bg-orange-500 text-white font-bold py-3 px-8 rounded-lg shadow-lg">Trace Operation</button>
                      </div>
                    </motion.div>
                  )}
                </motion.div>
              )}

              {/* 10. INSPECT OPERATION & 11. PHYSICAL STRING & 12. EXPECTED VS ACTUAL */}
              {stage === 5 && activeTab === 'run' && (
                <motion.div key="s5" initial={{ opacity: 0, y: 20 }} animate={{ opacity: 1, y: 0 }} exit={{ opacity: 0, y: -20 }} className="space-y-8">

                  <div className="bg-[#18181b] border border-gray-800 rounded-2xl p-8 shadow-xl">
                    <h3 className="text-gray-500 font-black tracking-widest text-xs uppercase mb-4 text-center">Execution Trace</h3>

                    <div className="flex flex-col items-center">
                      <div className="text-gray-600 text-[10px] font-bold tracking-widest uppercase mb-2">Source Code</div>
                      <div className="font-mono text-xl text-white bg-black px-6 py-3 rounded border border-gray-800">price * quantity</div>

                      <ArrowDown className="my-4 text-gray-700" size={20} />

                      <div className="text-gray-600 text-[10px] font-bold tracking-widest uppercase mb-2">Runtime Values</div>
                      <div className="font-mono text-xl text-white bg-black px-6 py-3 rounded border border-gray-800"><span className="text-purple-400">"10"</span> * <span className="text-green-400">2</span></div>

                      <ArrowDown className="my-4 text-gray-700" size={20} />

                      <div className="text-orange-500 text-[10px] font-bold tracking-widest uppercase mb-2">Actual Operation</div>
                      <div className="font-black text-xl text-orange-400 tracking-widest uppercase bg-orange-900/20 border border-orange-500/30 px-6 py-2 rounded">STRING × INTEGER</div>

                      <ArrowDown className="my-4 text-gray-700" size={20} />

                      <div className="text-gray-600 text-[10px] font-bold tracking-widest uppercase mb-2">Python Behavior</div>
                      <div className="text-lg text-white font-bold italic mb-4">repeat the string twice</div>

                      {/* 11. PHYSICAL STRING VISUALIZATION */}
                      <div className="bg-black/50 border border-gray-800 rounded-xl p-8 w-full max-w-lg">
                        <div className="flex justify-center items-center gap-6 mb-4">
                          <div className="bg-purple-900/20 border-2 border-purple-500 text-purple-400 font-mono text-3xl font-black px-6 py-3 rounded-lg shadow-[0_0_15px_rgba(168,85,247,0.2)]">"10"</div>
                          <div className="text-3xl text-gray-500 font-black">×</div>
                          <div className="text-green-400 font-mono text-3xl font-black">2</div>
                        </div>

                        <ArrowDown className="mx-auto mb-4 text-gray-600" size={20} />

                        <div className="flex justify-center items-center gap-4 mb-4">
                          <div className="bg-purple-900/20 border-2 border-purple-500 text-purple-400 font-mono text-2xl font-black px-4 py-2 rounded-lg">"10"</div>
                          <div className="text-2xl text-gray-500 font-black">+</div>
                          <div className="bg-purple-900/20 border-2 border-purple-500 text-purple-400 font-mono text-2xl font-black px-4 py-2 rounded-lg">"10"</div>
                        </div>

                        <ArrowDown className="mx-auto mb-4 text-gray-600" size={20} />

                        <div className="flex justify-center">
                          <div className="bg-amber-900/20 border-2 border-amber-500 text-amber-500 font-mono text-3xl font-black px-8 py-4 rounded-xl shadow-[0_0_30px_rgba(245,158,11,0.3)] tracking-widest">"1010"</div>
                        </div>
                      </div>
                    </div>
                  </div>

                  {/* 12. EXPECTED VS ACTUAL SPLIT */}
                  <div className="grid grid-cols-1 md:grid-cols-2 gap-4">
                    <div className="bg-gray-900 border border-gray-800 rounded-xl p-6 flex flex-col items-center">
                      <h4 className="text-gray-500 font-bold tracking-widest uppercase text-[10px] mb-4">What I Expected</h4>
                      <div className="font-mono text-2xl text-white font-bold mb-2">10 × 2</div>
                      <ArrowDown className="text-gray-700 my-2" size={16} />
                      <div className="font-mono text-3xl text-green-400 font-black mb-4">20</div>
                      <div className="bg-green-900/30 text-green-400 text-xs font-mono px-2 py-1 rounded">TYPE: int</div>
                    </div>

                    <div className="bg-[#18181b] border-2 border-amber-900/30 rounded-xl p-6 flex flex-col items-center shadow-[0_0_20px_rgba(245,158,11,0.1)]">
                      <h4 className="text-amber-500/70 font-bold tracking-widest uppercase text-[10px] mb-4">What Python Actually Had</h4>
                      <div className="font-mono text-2xl text-white font-bold mb-2">"10" × 2</div>
                      <ArrowDown className="text-gray-700 my-2" size={16} />
                      <div className="font-mono text-3xl text-amber-500 font-black mb-4">"1010"</div>
                      <div className="bg-purple-900/30 text-purple-400 text-xs font-mono px-2 py-1 rounded">TYPE: str</div>
                    </div>
                  </div>

                  <div className="bg-blue-900/20 border border-blue-500/30 p-4 rounded-xl text-center">
                    <p className="text-blue-300 font-bold tracking-widest uppercase text-sm">The difference is the type.</p>
                  </div>

                  <div className="flex justify-center">
                    <button onClick={() => advanceTo(6)} className="bg-yellow-600 hover:bg-yellow-500 text-white font-bold py-3 px-8 rounded-lg shadow-lg">Form Hypothesis</button>
                  </div>
                </motion.div>
              )}

              {/* 13. HYPOTHESIS & 14. TEST HYPOTHESIS */}
              {stage >= 6 && stage <= 7 && activeTab === 'run' && (
                <motion.div key="s67" initial={{ opacity: 0, y: 20 }} animate={{ opacity: 1, y: 0 }} exit={{ opacity: 0, y: -20 }} className="space-y-8">

                  <div className="bg-[#18181b] border border-gray-800 rounded-2xl p-8 shadow-xl max-w-2xl mx-auto w-full">
                    <h3 className="text-2xl font-black text-white text-center mb-4">What is causing the unexpected result?</h3>

                    <div className="space-y-3">
                      {[
                        { id: 'wrong1', text: 'Python calculated multiplication incorrectly.' },
                        { id: 'correct', text: '<code>price</code> is text.' },
                        { id: 'wrong2', text: '<code>quantity</code> is text.' },
                        { id: 'wrong3', text: '<code>print()</code> changed the value.' }
                      ].map(opt => (
                        <button
                          key={opt.id}
                          onClick={() => {
                            setHypothesis(opt.id);
                            if (opt.id === 'correct' && stage === 6) setTimeout(() => advanceTo(7), 1500);
                          }}
                          className={`w-full text-left p-4 rounded-xl border transition-all flex items-center gap-4 text-sm md:text-base
                             ${hypothesis === opt.id
                              ? opt.id === 'correct'
                                ? 'bg-green-900/20 border-green-500 text-green-300 shadow-[0_0_15px_rgba(16,185,129,0.2)]'
                                : 'bg-red-900/20 border-red-500 text-red-300'
                              : 'bg-black border-gray-800 hover:border-gray-600 text-gray-300'}
                           `}
                        >
                          <div className={`w-5 h-5 rounded-full flex shrink-0 items-center justify-center border ${hypothesis === opt.id ? (opt.id === 'correct' ? 'border-green-500 bg-green-500/20' : 'border-red-500 bg-red-500/20') : 'border-gray-600'}`}>
                            {hypothesis === opt.id && opt.id === 'correct' && <Check size={12} className="text-green-500" />}
                          </div>
                          <span dangerouslySetInnerHTML={{ __html: opt.text }}></span>
                        </button>
                      ))}
                    </div>

                    {hypothesis === 'correct' && (
                      <motion.div initial={{ opacity: 0, height: 0 }} animate={{ opacity: 1, height: 'auto' }} className="mt-8 pt-6 border-t border-gray-800 text-center">
                        <div className="text-green-400 font-bold uppercase tracking-widest text-sm flex items-center justify-center gap-2 mb-4">
                          <CheckCircle2 size={18} /> Hypothesis Supported
                        </div>
                        <p className="text-gray-400 text-sm">Evidence: <code className="bg-black border border-gray-800 px-1 rounded">type(price) == str</code></p>
                      </motion.div>
                    )}
                  </div>

                  {/* 14. TEST HYPOTHESIS */}
                  {stage === 7 && (
                    <motion.div initial={{ opacity: 0, y: 20 }} animate={{ opacity: 1, y: 0 }} className="grid grid-cols-1 md:grid-cols-2 gap-8">
                      <div className="bg-[#18181b] border border-gray-800 rounded-2xl p-6 flex flex-col justify-center">
                        <h4 className="text-gray-500 font-bold tracking-widest uppercase text-[10px] mb-4">Testing Console</h4>

                        <div className="space-y-4">
                          <div className="flex items-center justify-between bg-black border border-gray-800 p-3 rounded-lg">
                            <code className="text-gray-300 font-mono text-sm">print(type(price))</code>
                            <button onClick={() => setTestStage(1)} disabled={testStage >= 1} className="bg-blue-600 hover:bg-blue-500 disabled:bg-gray-800 text-white px-3 py-1.5 rounded text-xs font-bold transition-colors">Run Test</button>
                          </div>
                          <AnimatePresence>
                            {testStage >= 1 && (
                              <motion.div initial={{ opacity: 0 }} animate={{ opacity: 1 }} className="flex items-center justify-between bg-black border border-gray-800 p-3 rounded-lg">
                                <code className="text-gray-300 font-mono text-sm">print(repr(price))</code>
                                <button onClick={() => { setTestStage(2); setTimeout(() => advanceTo(8), 2000); }} disabled={testStage >= 2} className="bg-blue-600 hover:bg-blue-500 disabled:bg-gray-800 text-white px-3 py-1.5 rounded text-xs font-bold transition-colors">Run Test</button>
                              </motion.div>
                            )}
                          </AnimatePresence>
                        </div>
                      </div>

                      <div className="bg-black border border-gray-800 rounded-2xl p-6 font-mono text-sm text-gray-300">
                        <div className="text-gray-600 mb-4 border-b border-gray-900 pb-2">Terminal</div>
                        {testStage >= 1 && (
                          <motion.div initial={{ opacity: 0 }} animate={{ opacity: 1 }} className="mb-4">
                            <div className="text-gray-500">&gt;&gt;&gt; print(type(price))</div>
                            <div className="text-cyan-400 mt-1">&lt;class 'str'&gt;</div>
                          </motion.div>
                        )}
                        {testStage >= 2 && (
                          <motion.div initial={{ opacity: 0 }} animate={{ opacity: 1 }}>
                            <div className="text-gray-500">&gt;&gt;&gt; print(repr(price))</div>
                            <div className="text-purple-400 mt-1">'10'</div>
                            <div className="mt-6 border-t border-gray-800 pt-4 text-green-400 font-bold font-sans">"The quotes confirm that the value is text."</div>
                          </motion.div>
                        )}
                      </div>
                    </motion.div>
                  )}
                </motion.div>
              )}

              {/* 15. FIX & 17. BEFORE/AFTER & 16. RE-RUN */}
              {stage >= 8 && activeTab === 'run' && (
                <motion.div key="s89" initial={{ opacity: 0, y: 20 }} animate={{ opacity: 1, y: 0 }} className="space-y-8">

                  <div className="bg-[#18181b] border border-gray-800 rounded-2xl p-8 shadow-xl">
                    <h3 className="text-green-500 font-black tracking-widest text-xs uppercase mb-4 text-center flex items-center justify-center gap-2"><Wrench size={16} /> The Fix</h3>

                    <div className="max-w-2xl mx-auto space-y-6">
                      <div>
                        <div className="text-gray-500 text-[10px] font-bold tracking-widest uppercase mb-2">Original</div>
                        <div className="bg-black/50 border border-gray-800 px-4 py-3 rounded-lg font-mono text-gray-500 opacity-60">
                          price = input("Price: ")
                        </div>
                      </div>
                      <div>
                        <div className="text-green-500 text-[10px] font-bold tracking-widest uppercase mb-2">Fixed</div>
                        <div className="bg-black border border-green-500/30 px-4 py-3 rounded-lg font-mono text-white shadow-[0_0_15px_rgba(16,185,129,0.1)]">
                          price = <span className="bg-green-900/50 text-green-300 px-1 rounded animate-pulse">int(</span>input("Price: ")<span className="bg-green-900/50 text-green-300 px-1 rounded animate-pulse">)</span>
                        </div>
                      </div>
                    </div>

                    {/* 17. BEFORE / AFTER */}
                    <div className="mt-12 pt-12 border-t border-gray-800 grid grid-cols-1 md:grid-cols-2 gap-8">
                      <div className="bg-black border border-gray-800 rounded-xl p-6 font-mono text-sm">
                        <h4 className="text-gray-500 font-bold tracking-widest uppercase text-xs mb-6 text-center font-sans">Before Debugging</h4>
                        <div className="space-y-3">
                          <div className="flex justify-between border-b border-gray-900 pb-2"><span className="text-gray-600 font-sans text-[10px] tracking-widest uppercase">Input</span><span className="text-white">"10"</span></div>
                          <div className="flex justify-between border-b border-gray-900 pb-2"><span className="text-gray-600 font-sans text-[10px] tracking-widest uppercase">Type</span><span className="text-purple-400">str</span></div>
                          <div className="flex justify-between border-b border-gray-900 pb-2"><span className="text-gray-600 font-sans text-[10px] tracking-widest uppercase">Operation</span><span className="text-orange-400">"10" * 2</span></div>
                          <div className="flex justify-between pt-1"><span className="text-gray-600 font-sans text-[10px] tracking-widest uppercase">Result</span><span className="text-amber-500 font-bold">"1010"</span></div>
                        </div>
                      </div>

                      <div className="bg-green-900/5 border-2 border-green-900/30 rounded-xl p-6 font-mono text-sm shadow-[0_0_20px_rgba(16,185,129,0.05)]">
                        <h4 className="text-green-500 font-bold tracking-widest uppercase text-xs mb-6 text-center font-sans">After Fix</h4>
                        <div className="space-y-3">
                          <div className="flex justify-between border-b border-gray-900/50 pb-2"><span className="text-gray-500 font-sans text-[10px] tracking-widest uppercase">Input</span><span className="text-white">"10"</span></div>
                          <div className="flex justify-between border-b border-gray-900/50 pb-2"><span className="text-gray-500 font-sans text-[10px] tracking-widest uppercase">Conversion</span><span className="text-green-400">int("10")</span></div>
                          <div className="flex justify-between border-b border-gray-900/50 pb-2"><span className="text-gray-500 font-sans text-[10px] tracking-widest uppercase">Value</span><span className="text-blue-400 font-bold">10</span></div>
                          <div className="flex justify-between border-b border-gray-900/50 pb-2"><span className="text-gray-500 font-sans text-[10px] tracking-widest uppercase">Type</span><span className="text-green-400">int</span></div>
                          <div className="flex justify-between border-b border-gray-900/50 pb-2"><span className="text-gray-500 font-sans text-[10px] tracking-widest uppercase">Operation</span><span className="text-green-400">10 * 2</span></div>
                          <div className="flex justify-between pt-1"><span className="text-gray-500 font-sans text-[10px] tracking-widest uppercase">Result</span><span className="text-white font-bold">20</span></div>
                        </div>
                      </div>
                    </div>

                    {stage === 8 && (
                      <div className="mt-12 text-center">
                        <button
                          onClick={() => {
                            setFixedTermState('done');
                            advanceTo(9);
                          }}
                          className="bg-green-600 hover:bg-green-500 text-white font-bold py-4 px-12 rounded-xl shadow-[0_0_20px_rgba(16,185,129,0.3)] text-lg flex items-center justify-center gap-2 mx-auto transition-all"
                        >
                          <Play size={20} /> Run Again
                        </button>
                      </div>
                    )}
                  </div>
                </motion.div>
              )}

              {/* 22. FINAL MENTAL MODEL & 20. MINI CHALLENGE & 21. CHECKLIST */}
              {stage === 9 && activeTab === 'run' && (
                <motion.div key="s9" initial={{ opacity: 0, y: 20 }} animate={{ opacity: 1, y: 0 }} className="space-y-12">

                  {/* SUCCESS */}
                  <div className="bg-green-900/10 border border-green-500/20 p-12 rounded-3xl text-center shadow-[0_0_30px_rgba(16,185,129,0.1)]">
                    <CheckCircle2 size={64} className="text-green-500 mx-auto mb-6" />
                    <div className="flex justify-center items-center gap-6 font-mono text-3xl text-white font-black mb-6">
                      10 <span className="text-gray-600">×</span> 2 <span className="text-gray-600">=</span> <span className="text-green-400 drop-shadow-[0_0_15px_rgba(16,185,129,0.5)]">20</span>
                    </div>
                    <div className="text-green-400 font-bold uppercase tracking-widest text-lg">Expected Result</div>
                  </div>

                  {/* 22. FINAL MENTAL MODEL */}
                  <div className="bg-[#111] border border-gray-800 p-10 rounded-3xl text-center shadow-xl">
                    <h3 className="text-2xl font-black text-white uppercase tracking-widest mb-12">The String/Number Boundary</h3>

                    <div className="flex flex-col md:flex-row justify-center items-center gap-4 font-mono font-bold text-sm md:text-base flex-wrap mb-12">
                      <div className="bg-gray-900 border border-gray-800 px-4 py-3 rounded text-gray-400 text-center">USER TYPES<br /><span className="text-white text-xl">10</span></div>
                      <ArrowRight className="text-gray-700 hidden md:block" /><ArrowDown className="text-gray-700 md:hidden" />
                      <div className="bg-gray-900 border border-gray-800 px-4 py-3 rounded text-blue-400">input()</div>
                      <ArrowRight className="text-gray-700 hidden md:block" /><ArrowDown className="text-gray-700 md:hidden" />
                      <div className="bg-purple-900/20 border border-purple-500/30 px-4 py-3 rounded text-purple-400 text-center">"10"<br /><span className="text-xs">str</span></div>
                      <ArrowRight className="text-gray-700 hidden md:block" /><ArrowDown className="text-gray-700 md:hidden" />
                      <div className="bg-green-900/30 border border-green-500/50 px-4 py-3 rounded text-green-400 font-black shadow-[0_0_15px_rgba(16,185,129,0.2)]">int("10")</div>
                      <ArrowRight className="text-gray-700 hidden md:block" /><ArrowDown className="text-gray-700 md:hidden" />
                      <div className="bg-gray-900 border border-gray-800 px-4 py-3 rounded text-blue-400 text-center">10<br /><span className="text-xs">int</span></div>
                      <ArrowRight className="text-gray-700 hidden md:block" /><ArrowDown className="text-gray-700 md:hidden" />
                      <div className="bg-gray-900 border border-gray-800 px-4 py-3 rounded text-white text-center">10 * 2<br /><span className="text-green-400 text-xl">20</span></div>
                    </div>

                    <p className="text-lg text-gray-300 italic max-w-2xl mx-auto leading-relaxed border-t border-gray-800 pt-8">
                      "Python does not care what the value looks like to us. Python cares what type of value it actually has."
                    </p>
                  </div>

                  <div className="grid grid-cols-1 md:grid-cols-2 gap-8">

                    {/* 20. MINI CHALLENGE */}
                    <div className="bg-[#18181b] border border-gray-800 p-8 rounded-2xl shadow-xl flex flex-col justify-between">
                      <div>
                        <div className="flex items-center gap-3 text-white font-bold text-xl mb-6"><Search className="text-blue-500" /> New Case</div>
                        <div className="bg-black border border-gray-800 rounded-lg p-4 font-mono text-gray-400 text-sm mb-6">
                          age = input("Age: ")<br />
                          next_year = age + 1
                        </div>
                        <p className="text-gray-300 mb-6">User enters: <code className="bg-black border border-gray-800 px-2 py-1 rounded text-white font-bold font-mono">22</code></p>

                        <div className="space-y-6">
                          <div>
                            <p className="text-white font-bold mb-3 text-sm">What type is <code>age</code>?</p>
                            <div className="flex gap-2">
                              {['int', 'float', 'str', 'bool'].map(t => (
                                <button key={t} onClick={() => setChallengeAgeType(t)} className={`px-4 py-2 rounded font-mono text-sm font-bold transition-colors ${challengeAgeType === t ? (t === 'str' ? 'bg-green-600 text-white' : 'bg-red-600 text-white') : 'bg-black border border-gray-700 text-gray-400 hover:border-gray-500'}`}>{t}</button>
                              ))}
                            </div>
                          </div>

                          <AnimatePresence>
                            {challengeAgeType === 'str' && (
                              <motion.div initial={{ opacity: 0, height: 0 }} animate={{ opacity: 1, height: 'auto' }}>
                                <p className="text-white font-bold mb-3 text-sm mt-2">What should happen before arithmetic?</p>
                                <div className="space-y-2">
                                  <button onClick={() => setChallengeAgeAction('wrong')} className={`w-full text-left px-4 py-3 rounded border transition-colors text-sm ${challengeAgeAction === 'wrong' ? 'bg-red-900/20 border-red-500 text-red-300' : 'bg-black border-gray-700 text-gray-400 hover:border-gray-500'}`}>Print the age first</button>
                                  <button onClick={() => setChallengeAgeAction('correct')} className={`w-full text-left px-4 py-3 rounded border transition-colors text-sm ${challengeAgeAction === 'correct' ? 'bg-green-900/20 border-green-500 text-green-300 shadow-[0_0_10px_rgba(16,185,129,0.1)]' : 'bg-black border-gray-700 text-gray-400 hover:border-gray-500'}`}>Convert the input</button>
                                </div>
                              </motion.div>
                            )}
                          </AnimatePresence>

                          <AnimatePresence>
                            {challengeAgeAction === 'correct' && (
                              <motion.div initial={{ opacity: 0, height: 0 }} animate={{ opacity: 1, height: 'auto' }} className="pt-4 border-t border-gray-800">
                                <div className="font-mono text-sm text-center">
                                  <div className="text-gray-400">age = <span className="text-green-400">int(</span>input("Age: ")<span className="text-green-400">)</span></div>
                                  <ArrowDown className="mx-auto text-gray-700 my-2" size={16} />
                                  <div className="text-white">22 + 1</div>
                                  <ArrowDown className="mx-auto text-gray-700 my-2" size={16} />
                                  <div className="text-green-400 font-bold">23</div>
                                </div>
                              </motion.div>
                            )}
                          </AnimatePresence>
                        </div>
                      </div>
                    </div>

                    {/* 21. FINAL CHECKLIST */}
                    <div className="bg-[#18181b] border border-gray-800 p-8 rounded-2xl shadow-xl flex flex-col justify-between">
                      <div>
                        <div className="text-gray-500 font-bold tracking-widest text-[10px] uppercase mb-6 border-b border-gray-800 pb-2">Before Changing Code</div>
                        <div className="space-y-4">
                          {[
                            { id: 'run', text: 'Run the program', active: true },
                            { id: 'obs', text: 'Observe the actual result', active: true },
                            { id: 'val', text: 'Inspect the value', active: true },
                            { id: 'typ', text: 'Inspect the type', active: true },
                            { id: 'op', text: 'Inspect the operation', active: true },
                            { id: 'hyp', text: 'Form a hypothesis', active: true },
                            { id: 'tst', text: 'Test the hypothesis', active: true },
                            { id: 'fix', text: 'Fix the code', active: true },
                            { id: 'rr', text: 'Run again', active: true },
                            { id: 'ver', text: 'Verify', active: true },
                          ].map((item, i) => (
                            <div key={item.id} className="flex items-center gap-3">
                              <div className="w-5 h-5 rounded bg-green-500/20 border border-green-500 flex items-center justify-center shrink-0">
                                <Check size={14} className="text-green-500" />
                              </div>
                              <span className="text-gray-300 text-sm font-medium">{item.text}</span>
                            </div>
                          ))}
                        </div>
                      </div>
                    </div>

                  </div>
                </motion.div>
              )}

            </AnimatePresence>
          </div>

        </div>
      </div>
    </div>
  );
}
