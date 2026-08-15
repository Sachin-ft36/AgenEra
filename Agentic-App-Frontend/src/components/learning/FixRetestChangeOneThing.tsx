import React, { useState, useEffect, useRef } from 'react';
import { Terminal, CheckCircle, Bug, GitCommit, Play, ListChecks, FileCode2, Scale, Microscope, Eye, Beaker, ArrowRight, XCircle, FileClock, History } from 'lucide-react';

export default function FixRetestChangeOneThing() {
  const [stage, setStage] = useState<number>(1);
  const [ranOriginal, setRanOriginal] = useState(false);
  const [predicted25, setPredicted25] = useState<number | null>(null);
  const [matrixIndex, setMatrixIndex] = useState(0);
  const [whatToChange, setWhatToChange] = useState<string | null>(null);
  const [selectedRequirement, setSelectedRequirement] = useState<string | null>(null);
  const [sandboxMode, setSandboxMode] = useState<string>('input');
  const [sandboxResult, setSandboxResult] = useState<any>(null);
  const [experimentChoice, setExperimentChoice] = useState<string | null>(null);

  const advanceStage = (newStage: number) => {
    if (newStage > stage) setStage(newStage);
  };

  const tests1 = [
    { input: '10', expected: 20, actual: 20, status: 'pass' },
    { input: '25', expected: 50, actual: 50, status: 'pass' },
    { input: '0', expected: 0, actual: 0, status: 'pass' },
    { input: '100', expected: 200, actual: 200, status: 'pass' },
    { input: '49.50', expected: 99.00, actual: 'ValueError', status: 'fail' }
  ];

  const handleSandboxRun = () => {
    if (sandboxMode === 'input') setSandboxResult('1010');
    else if (sandboxMode === 'int') setSandboxResult(20);
    else if (sandboxMode === 'float') setSandboxResult(20.0);
  };

  return (
    <div className="space-y-8 max-w-4xl mx-auto pb-24">
      {/* 1. HERO */}
      <div style={{ textAlign: 'center', marginBottom: '24px', paddingTop: '10px', fontFamily: '"Inter", sans-serif' }}>
        <div className="text-[#94a3b8] text-sm font-extrabold tracking-widest mb-4 uppercase">
          SECTION 03
        </div>
        <h1 style={{ fontSize: '2.25rem', fontWeight: 900, letterSpacing: '-1.5px', marginTop: 0, marginBottom: '16px', color: '#f8fafc', lineHeight: 1.2, fontFamily: '"Inter", sans-serif' }}>
          Fix, Retest, Change One Thing
        </h1>
      </div>

      {/* 2. IMPORTANT ENGINEERING RULE */}
      <div className="bg-slate-900 border border-slate-800 rounded-xl p-8 mb-4 relative overflow-hidden">
        <div className="absolute top-0 right-0 p-4 opacity-5">
          <Beaker className="w-48 h-48" />
        </div>
        <h2 className="text-2xl font-bold text-slate-100 mb-2 relative z-10 flex items-center gap-3">
          <Scale className="text-amber-400 w-6 h-6" /> ONE CHANGE AT A TIME.
        </h2>
        <p className="text-slate-300 mb-4 relative z-10">If you change five things and the program starts working, you do not know which change actually fixed the problem.</p>
        
        <div className="grid grid-cols-2 gap-8 relative z-10">
          <div className="border border-rose-900/50 bg-rose-900/10 rounded-xl p-6">
            <h4 className="text-rose-400 font-bold uppercase tracking-wide mb-4 text-center">Bad Debugging</h4>
            <div className="flex flex-col items-center text-sm font-mono space-y-2 text-slate-300 text-center">
              <div>Change A</div>
              <div className="text-rose-500/50">+</div>
              <div>Change B</div>
              <div className="text-rose-500/50">+</div>
              <div>Change C</div>
              <div className="text-rose-500/50">+</div>
              <div>Change D</div>
              <div className="text-slate-600">↓</div>
              <div className="text-emerald-400 bg-emerald-900/20 px-2 py-1 rounded">Program works</div>
              <div className="text-slate-500 text-xs italic mt-4 uppercase">Question: What actually fixed it?</div>
              <div className="text-rose-400 font-bold text-lg">Unknown.</div>
            </div>
          </div>
          
          <div className="border border-emerald-900/50 bg-emerald-900/10 rounded-xl p-6">
            <h4 className="text-emerald-400 font-bold uppercase tracking-wide mb-4 text-center">Good Debugging</h4>
            <div className="flex flex-col items-center text-sm font-mono space-y-2 text-slate-300 text-center">
              <div className="text-emerald-300 font-bold bg-emerald-900/30 px-3 py-1 rounded">Change ONE thing</div>
              <div className="text-slate-600">↓</div>
              <div>Run</div>
              <div className="text-slate-600">↓</div>
              <div>Observe</div>
              <div className="text-slate-600">↓</div>
              <div>Compare</div>
              <div className="text-slate-600">↓</div>
              <div className="text-emerald-400 font-bold text-lg mt-4">Know what changed</div>
            </div>
          </div>
        </div>
        
        {stage === 1 && (
          <button onClick={() => advanceStage(2)} className="mt-8 w-full py-3 bg-purple-600 hover:bg-purple-500 text-white rounded-lg font-bold text-lg tracking-wide transition-colors z-10 relative flex justify-center items-center">
            Start Lab
          </button>
        )}
      </div>

      {/* 3 & 4. BROKEN PROGRAM & RUN ORIGINAL */}
      <div className={`transition-all duration-700 ${stage >= 2 ? 'opacity-100' : 'opacity-20 pointer-events-none blur-sm'}`}>
        <div className="flex items-center gap-3 mb-4">
          <div className="bg-purple-500/20 text-purple-400 font-mono text-xs px-2 py-1 rounded">01</div>
          <h3 className="text-lg font-bold text-slate-200 uppercase tracking-wide">Reproduce the Bug</h3>
        </div>
        
        <div className="bg-slate-900 border border-slate-800 rounded-xl overflow-hidden mb-6">
          <div className="border-b border-slate-800 px-4 py-2 flex items-center justify-between text-sm text-slate-400 font-mono bg-[#1E1E1E]">
            <div className="flex items-center gap-2"><FileCode2 className="w-4 h-4" /> price_total.py</div>
            <div className="flex gap-2">
              <button className="flex items-center gap-1 text-slate-500 hover:text-slate-300"><History className="w-3 h-3"/> Reset</button>
              <button 
                onClick={() => setRanOriginal(true)} 
                className="flex items-center gap-1 bg-emerald-900/30 text-emerald-400 px-3 rounded hover:bg-emerald-900/50 border border-emerald-900/50 transition-colors"
              ><Play className="w-3 h-3"/> Run</button>
            </div>
          </div>
          <div className="p-6 font-mono text-sm text-slate-300 bg-[#1E1E1E]">
            <div><span className="text-[#9CDCFE]">price</span> = <span className="text-[#DCDCAA]">input</span>(<span className="text-[#CE9178]">"Price: "</span>)</div>
            <div><span className="text-[#9CDCFE]">quantity</span> = <span className="text-[#B5CEA8]">2</span></div>
            <br />
            <div><span className="text-[#9CDCFE]">total</span> = <span className="text-[#9CDCFE]">price</span> * <span className="text-[#9CDCFE]">quantity</span></div>
            <br />
            <div><span className="text-[#DCDCAA]">print</span>(<span className="text-[#9CDCFE]">total</span>)</div>
          </div>
          
          {ranOriginal && (
            <div className="border-t border-slate-800 bg-black p-6 font-mono text-sm animate-in fade-in slide-in-from-top-4 duration-500">
              <div className="text-slate-500 mb-2">// TERMINAL</div>
              <div className="text-slate-400">$ python price_total.py</div>
              <div className="text-slate-300 mt-1 flex items-center gap-2">
                Price: <span className="text-white animate-pulse">10</span>
              </div>
              <div className="text-rose-400 mt-2 font-bold tracking-widest text-lg">1010</div>
              
              <div className="mt-6 flex justify-between items-center bg-rose-900/10 border border-rose-900/30 p-4 rounded text-center">
                <div className="flex-1">
                  <div className="text-xs text-slate-500 uppercase mb-1">Expected</div>
                  <div className="text-emerald-400 font-bold text-xl">20</div>
                </div>
                <div className="flex-1 border-l border-slate-800">
                  <div className="text-xs text-slate-500 uppercase mb-1">Actual</div>
                  <div className="text-rose-400 font-bold text-xl tracking-widest">1010</div>
                </div>
              </div>
              <div className="mt-4 flex items-center justify-center gap-2 text-amber-400 uppercase tracking-widest font-bold text-sm bg-amber-900/20 py-2 rounded border border-amber-900/30">
                <Bug className="w-4 h-4" /> BUG REPRODUCED
              </div>
            </div>
          )}
        </div>
        
        {ranOriginal && stage === 2 && (
          <button onClick={() => advanceStage(3)} className="w-full py-3 bg-purple-600 hover:bg-purple-500 text-white rounded-lg font-medium tracking-wide transition-colors">
            Review Evidence
          </button>
        )}
      </div>

      {/* 5. SHOW PREVIOUS EVIDENCE */}
      <div className={`transition-all duration-700 ${stage >= 3 ? 'opacity-100' : 'hidden'}`}>
        <div className="flex items-center gap-3 mb-4">
          <div className="bg-purple-500/20 text-purple-400 font-mono text-xs px-2 py-1 rounded">02</div>
          <h3 className="text-lg font-bold text-slate-200 uppercase tracking-wide">What We Already Know</h3>
        </div>
        
        <div className="bg-slate-800/40 border border-slate-700/50 rounded-xl p-6">
          <div className="grid grid-cols-2 gap-6 mb-6">
            <div className="bg-slate-900 border border-slate-700 p-4 rounded-lg">
              <div className="font-mono text-slate-400 text-center mb-3 border-b border-slate-800 pb-2">price</div>
              <div className="flex justify-between items-center mb-2">
                <span className="text-xs text-slate-500 font-mono uppercase">Value:</span>
                <span className="font-mono text-lg text-blue-400">"10"</span>
              </div>
              <div className="flex justify-between items-center">
                <span className="text-xs text-slate-500 font-mono uppercase">Type:</span>
                <span className="font-mono text-sm text-cyan-400 bg-cyan-900/20 px-2 py-0.5 rounded border border-cyan-800">str</span>
              </div>
            </div>
            
            <div className="bg-slate-900 border border-slate-700 p-4 rounded-lg">
              <div className="font-mono text-slate-400 text-center mb-3 border-b border-slate-800 pb-2">quantity</div>
              <div className="flex justify-between items-center mb-2">
                <span className="text-xs text-slate-500 font-mono uppercase">Value:</span>
                <span className="font-mono text-lg text-blue-400">2</span>
              </div>
              <div className="flex justify-between items-center">
                <span className="text-xs text-slate-500 font-mono uppercase">Type:</span>
                <span className="font-mono text-sm text-cyan-400 bg-cyan-900/20 px-2 py-0.5 rounded border border-cyan-800">int</span>
              </div>
            </div>
          </div>
          
          <div className="bg-slate-900 border border-slate-700 p-4 rounded-lg flex justify-around text-center mb-6">
            <div>
              <div className="text-xs text-slate-500 font-mono uppercase mb-2">Actual Operation</div>
              <div className="font-mono text-slate-300">"10" * 2</div>
            </div>
            <div className="w-px bg-slate-800"></div>
            <div>
              <div className="text-xs text-slate-500 font-mono uppercase mb-2">Actual Result</div>
              <div className="font-mono text-rose-400">"1010"</div>
            </div>
          </div>
          
          <div className="border-l-4 border-amber-500/50 bg-amber-500/10 p-5 rounded-r-lg text-amber-200">
            <div className="font-bold text-amber-400 uppercase tracking-widest text-xs mb-2">Hypothesis</div>
            <p className="text-lg">"The <code className="bg-black/30 px-1 rounded font-mono">price</code> must be converted from text to a number before numeric multiplication."</p>
          </div>
          
          {stage === 3 && (
            <button onClick={() => advanceStage(4)} className="mt-8 w-full py-3 bg-purple-600 hover:bg-purple-500 text-white rounded-lg font-medium tracking-wide transition-colors">
              Make One Change
            </button>
          )}
        </div>
      </div>

      {/* 6. CHANGE ONE THING */}
      <div className={`transition-all duration-700 ${stage >= 4 ? 'opacity-100' : 'hidden'}`}>
        <div className="flex items-center gap-3 mb-4">
          <div className="bg-purple-500/20 text-purple-400 font-mono text-xs px-2 py-1 rounded">03</div>
          <h3 className="text-lg font-bold text-slate-200 uppercase tracking-wide">Change One Thing</h3>
        </div>
        
        <div className="bg-slate-800/40 border border-slate-700/50 rounded-xl p-6">
          <div className="bg-[#1E1E1E] rounded-lg overflow-hidden font-mono text-sm border border-slate-700 mb-6">
            <div className="flex items-center px-4 py-2 bg-slate-800/80 border-b border-slate-700">
              <div className="text-xs text-slate-400">price_total.py</div>
            </div>
            <div className="p-4 space-y-1 text-lg">
              <div className="text-slate-500 line-through decoration-rose-500/50 flex items-center bg-rose-500/5 px-2 -mx-2">
                <span className="w-8 text-rose-500/50">-</span>
                <span><span className="text-[#9CDCFE]">price</span> = <span className="text-[#DCDCAA]">input</span>(<span className="text-[#CE9178]">"Price: "</span>)</span>
              </div>
              <div className="text-slate-300 flex items-center bg-emerald-500/10 px-2 -mx-2 relative">
                <span className="w-8 text-emerald-500/50">+</span>
                <span><span className="text-[#9CDCFE]">price</span> = <span className="bg-emerald-500/30 text-[#4EC9B0] px-1 rounded animate-pulse shadow-[0_0_10px_rgba(16,185,129,0.3)]">int</span>(<span className="text-[#DCDCAA]">input</span>(<span className="text-[#CE9178]">"Price: "</span>))</span>
                <div className="absolute right-4 top-1/2 -translate-y-1/2 bg-purple-500 text-white text-xs px-2 py-1 rounded uppercase tracking-wider font-sans font-bold">One Change</div>
              </div>
            </div>
          </div>
          
          <div className="flex justify-between items-center text-center p-6 bg-slate-900 border border-slate-700 rounded-lg">
            <div className="flex-1">
              <div className="text-slate-500 text-xs font-mono uppercase mb-3">Before</div>
              <div className="text-slate-300 font-mono text-sm flex flex-col items-center gap-1">
                <div className="bg-slate-800 px-2 py-1 rounded border border-slate-700">input()</div>
                <div className="text-slate-600">↓</div>
                <div className="text-blue-400">"10"</div>
                <div className="text-slate-600">↓</div>
                <div className="text-cyan-400 border border-cyan-900/50 bg-cyan-900/20 px-2 py-0.5 rounded text-xs">str</div>
              </div>
            </div>
            <div className="w-px h-24 bg-slate-800 mx-4"></div>
            <div className="flex-1">
              <div className="text-slate-500 text-xs font-mono uppercase mb-3">After</div>
              <div className="text-slate-300 font-mono text-sm flex flex-col items-center gap-1">
                <div className="bg-slate-800 px-2 py-1 rounded border border-slate-700">input()</div>
                <div className="text-slate-600">↓</div>
                <div className="text-blue-400">"10"</div>
                <div className="text-slate-600">↓</div>
                <div className="bg-emerald-900/30 text-emerald-400 px-2 py-1 rounded border border-emerald-500/30">int(...)</div>
                <div className="text-slate-600">↓</div>
                <div className="text-cyan-400 border border-cyan-900/50 bg-cyan-900/20 px-2 py-0.5 rounded text-xs">int</div>
              </div>
            </div>
          </div>
          <p className="text-slate-400 text-center mt-4 text-sm italic">"The input is still text when it enters the program. We deliberately convert it before using it as a number."</p>

          {stage === 4 && (
            <div className="mt-8">
               <p className="text-white text-center font-bold mb-4 uppercase tracking-wider text-sm">Predict Before Retest</p>
               <div className="bg-slate-900 p-6 rounded-lg border border-slate-700">
                 <p className="text-slate-300 text-center mb-6 font-medium">If we use <code className="font-mono text-emerald-400 bg-black px-1 rounded">int(input())</code> and the user enters <code className="font-mono text-blue-400">25</code>, what will happen?</p>
                 <div className="grid grid-cols-2 gap-4 max-w-md mx-auto">
                    {[1010, 25, 50, 'Error'].map(opt => (
                      <button key={opt}
                        onClick={() => {
                          setPredicted25(opt as any);
                          if(opt === 50) advanceStage(5);
                        }}
                        className={`p-3 rounded-lg border font-mono transition-all ${
                          predicted25 === opt 
                            ? (opt === 50 ? 'bg-emerald-900/30 border-emerald-500/50 text-emerald-400' : 'bg-rose-900/30 border-rose-500/50 text-rose-400')
                            : 'bg-slate-800 border-slate-600 text-slate-300 hover:border-amber-500/50 hover:bg-amber-900/10'
                        }`}
                      >
                        {opt}
                      </button>
                    ))}
                 </div>
                 {predicted25 && predicted25 !== 50 && (
                   <p className="text-rose-400 text-center mt-4 text-sm">Incorrect. Remember `quantity` is 2. (25 * 2 = ?)</p>
                 )}
               </div>
            </div>
          )}
        </div>
      </div>

      {/* 8. RETEST SAME INPUT */}
      <div className={`transition-all duration-700 ${stage >= 5 ? 'opacity-100' : 'hidden'}`}>
        <div className="flex items-center gap-3 mb-4">
          <div className="bg-purple-500/20 text-purple-400 font-mono text-xs px-2 py-1 rounded">04</div>
          <h3 className="text-lg font-bold text-slate-200 uppercase tracking-wide">Retest & Verify</h3>
        </div>
        
        <div className="bg-slate-800/40 border border-slate-700/50 rounded-xl p-6">
          <p className="text-slate-300 font-medium mb-6 text-center">Use the <span className="text-amber-400 uppercase tracking-widest font-bold text-sm bg-amber-900/20 px-2 py-1 rounded">same</span> input to prove the fix.</p>
          
          <div className="border border-slate-700 bg-black p-6 font-mono text-sm rounded-lg mb-4 shadow-inner relative overflow-hidden">
            <div className="absolute top-0 right-0 p-4 opacity-5">
              <Terminal className="w-24 h-24 text-slate-500" />
            </div>
            <div className="text-slate-500 mb-2 relative z-10">// CONTROLLED RETEST</div>
            <div className="text-slate-400 relative z-10">$ python price_total.py</div>
            <div className="text-slate-300 mt-1 relative z-10">Price: <span className="text-white">10</span></div>
            <div className="text-emerald-400 mt-4 text-2xl font-bold relative z-10">20</div>
            
            <div className="mt-4 flex items-center justify-center gap-2 text-emerald-400 uppercase tracking-widest font-bold text-sm bg-emerald-900/20 py-2 rounded border border-emerald-900/30">
              <CheckCircle className="w-4 h-4" /> EXPECTED RESULT
            </div>
          </div>
          
          <div className="bg-slate-900 border border-slate-700 rounded-lg overflow-hidden">
            <div className="grid grid-cols-[1fr_2fr] border-b border-slate-800 text-sm">
              <div className="p-4 border-r border-slate-800 text-slate-400 font-mono uppercase tracking-wider text-center">Before Fix</div>
              <div className="p-4 font-mono text-slate-500 flex items-center justify-center gap-2">
                10 <span className="text-slate-600">→</span> "10" <span className="text-slate-600">→</span> <span className="text-rose-400">"1010"</span>
              </div>
            </div>
            <div className="grid grid-cols-[1fr_2fr] text-sm bg-emerald-900/5">
              <div className="p-4 border-r border-slate-800 text-emerald-400 font-mono uppercase tracking-wider font-bold text-center">After Fix</div>
              <div className="p-4 font-mono text-slate-300 flex items-center justify-center gap-2">
                10 <span className="text-slate-600">→</span> "10" <span className="text-slate-600">→</span> <span className="text-emerald-400 bg-emerald-900/30 px-1 rounded">int("10")</span> <span className="text-slate-600">→</span> 10 <span className="text-slate-600">→</span> <span className="text-emerald-400 font-bold">20</span>
              </div>
            </div>
          </div>

          {stage === 5 && (
            <button onClick={() => advanceStage(6)} className="mt-8 w-full py-3 bg-purple-600 hover:bg-purple-500 text-white rounded-lg font-medium tracking-wide transition-colors">
              Next: New Runtime State
            </button>
          )}
        </div>
      </div>

      {/* 9. NEW RUNTIME STATE */}
      <div className={`transition-all duration-700 ${stage >= 6 ? 'opacity-100' : 'hidden'}`}>
        <div className="bg-slate-800/40 border border-slate-700/50 rounded-xl p-6">
          <h4 className="text-lg font-bold text-white mb-6 text-center">New Runtime State</h4>
          
          <div className="grid grid-cols-2 gap-4 max-w-2xl mx-auto text-sm font-mono text-center">
            <div className="col-span-2 text-slate-500 uppercase text-xs mb-[-1rem]">Variable: price</div>
            <div className="bg-slate-900 border border-slate-800 p-4 rounded-lg">
              <div className="text-slate-500 uppercase text-xs mb-2">Before</div>
              <div className="text-blue-400 text-xl">"10"</div>
              <div className="text-cyan-500 mt-1">str</div>
            </div>
            <div className="bg-emerald-900/10 border border-emerald-900/30 p-4 rounded-lg relative overflow-hidden">
              <div className="absolute inset-0 border border-emerald-500/50 rounded-lg animate-pulse opacity-50"></div>
              <div className="text-emerald-400 uppercase text-xs mb-2">After</div>
              <div className="text-blue-400 text-xl font-bold">10</div>
              <div className="text-cyan-400 mt-1 font-bold">int</div>
            </div>

            <div className="col-span-2 text-slate-500 uppercase text-xs mt-4 mb-[-1rem]">Operation</div>
            <div className="bg-slate-900 border border-slate-800 p-4 rounded-lg">
              <div className="text-slate-500 uppercase text-xs mb-2">Before</div>
              <div className="text-slate-300">"10" * 2</div>
            </div>
            <div className="bg-emerald-900/10 border border-emerald-900/30 p-4 rounded-lg relative">
              <div className="text-emerald-400 uppercase text-xs mb-2">After</div>
              <div className="text-white font-bold">10 * 2</div>
            </div>

            <div className="col-span-2 text-slate-500 uppercase text-xs mt-4 mb-[-1rem]">Result</div>
            <div className="bg-slate-900 border border-slate-800 p-4 rounded-lg">
              <div className="text-slate-500 uppercase text-xs mb-2">Before</div>
              <div className="text-rose-400 text-lg">"1010"</div>
            </div>
            <div className="bg-emerald-900/10 border border-emerald-900/30 p-4 rounded-lg relative">
              <div className="text-emerald-400 uppercase text-xs mb-2">After</div>
              <div className="text-emerald-400 font-bold text-2xl">20</div>
            </div>
          </div>

          {stage === 6 && (
            <button onClick={() => advanceStage(7)} className="mt-8 w-full py-4 bg-emerald-600 hover:bg-emerald-500 text-white rounded-lg font-bold tracking-widest uppercase transition-colors shadow-[0_0_15px_rgba(16,185,129,0.4)]">
              Prove Fix with More Inputs
            </button>
          )}
        </div>
      </div>

      {/* 10 & 11. PROVE FIX (TEST MATRIX) -> NEW EVIDENCE */}
      <div className={`transition-all duration-700 ${stage >= 7 ? 'opacity-100' : 'hidden'}`}>
        <div className="flex items-center gap-3 mb-4">
          <div className="bg-purple-500/20 text-purple-400 font-mono text-xs px-2 py-1 rounded">05</div>
          <h3 className="text-lg font-bold text-slate-200 uppercase tracking-wide">Test More Inputs</h3>
        </div>
        
        <div className="bg-slate-800/40 border border-slate-700/50 rounded-xl p-6">
          <p className="text-slate-300 font-medium mb-2 text-center text-lg">A program is not properly tested because it works once.</p>
          <p className="text-slate-400 text-center mb-4 italic">Run the remaining inputs to verify the fix across different data.</p>
          
          <div className="bg-slate-900 border border-slate-700 rounded-lg overflow-hidden font-mono text-sm">
            <div className="grid grid-cols-4 bg-[#1E1E1E] border-b border-slate-700 text-slate-400 uppercase tracking-wider text-xs p-3">
              <div>INPUT</div>
              <div>EXPECTED</div>
              <div>ACTUAL</div>
              <div>STATUS</div>
            </div>
            
            {tests1.map((t, i) => (
              <div key={i} className={`grid grid-cols-4 p-3 border-b border-slate-800/50 items-center transition-colors ${
                i < matrixIndex ? (t.status === 'pass' ? 'bg-emerald-900/10' : 'bg-rose-900/10') : ''
              }`}>
                <div className="text-blue-400 font-bold">{t.input}</div>
                <div className="text-emerald-400">{t.expected}</div>
                
                {i < matrixIndex ? (
                  <>
                    <div className={t.status === 'pass' ? 'text-emerald-400' : 'text-rose-400 font-bold'}>{t.actual}</div>
                    <div className={`flex items-center gap-2 font-bold ${t.status === 'pass' ? 'text-emerald-400' : 'text-rose-400'}`}>
                      {t.status === 'pass' ? <><CheckCircle className="w-4 h-4"/> PASS</> : <><XCircle className="w-4 h-4"/> FAIL</>}
                    </div>
                  </>
                ) : (
                  <>
                    <div className="text-slate-600">-</div>
                    <div>
                      {i === matrixIndex ? (
                         <button 
                           onClick={() => setMatrixIndex(i + 1)}
                           className="bg-purple-600 hover:bg-purple-500 text-white px-3 py-1 rounded text-xs tracking-wider uppercase flex items-center gap-1 transition-colors"
                         ><Play className="w-3 h-3" /> Run</button>
                      ) : (
                        <div className="text-slate-600 text-xs uppercase">Waiting</div>
                      )}
                    </div>
                  </>
                )}
              </div>
            ))}
          </div>
          
          {matrixIndex === tests1.length && (
            <div className="mt-8 animate-in fade-in slide-in-from-bottom-4 duration-500">
               <div className="bg-rose-900/20 border-2 border-rose-500/50 rounded-xl p-6 text-center relative overflow-hidden">
                 <div className="absolute top-0 right-0 p-2 opacity-10"><Bug className="w-32 h-32 text-rose-500" /></div>
                 <div className="text-rose-400 font-bold uppercase tracking-widest text-sm mb-2 relative z-10 flex items-center justify-center gap-2">
                   <XCircle className="w-5 h-5"/> New Evidence
                 </div>
                 <p className="text-white text-lg font-medium relative z-10 mb-4">The original bug is fixed for integer input.<br/>BUT... a new case fails.</p>
                 
                 <div className="bg-black/50 border border-rose-900/50 rounded-lg p-4 font-mono text-sm flex justify-center items-center gap-4 relative z-10 max-w-md mx-auto">
                   <div className="text-blue-400">49.50</div>
                   <div className="text-slate-500">→</div>
                   <div className="text-emerald-400">int(<span className="text-blue-400">"49.50"</span>)</div>
                   <div className="text-slate-500">→</div>
                   <div className="text-rose-400 bg-rose-950 px-2 py-1 rounded">ValueError</div>
                 </div>
                 
                 <p className="text-slate-300 mt-6 relative z-10 italic">"Testing additional inputs can reveal requirements that were not visible in the original example."</p>
                 <p className="text-slate-400 mt-2 relative z-10 text-sm">This is not a reason to panic. It is new evidence.</p>
               </div>
               
               {stage === 7 && (
                  <button onClick={() => advanceStage(8)} className="mt-6 w-full py-3 bg-purple-600 hover:bg-purple-500 text-white rounded-lg font-medium tracking-wide transition-colors">
                    Analyze New Evidence
                  </button>
               )}
            </div>
          )}
        </div>
      </div>

      {/* 12. WHAT TO CHANGE NOW? & REQUIREMENT PANEL */}
      <div className={`transition-all duration-700 ${stage >= 8 ? 'opacity-100' : 'hidden'}`}>
        <div className="bg-slate-800/40 border border-slate-700/50 rounded-xl p-6">
          <p className="text-lg font-bold text-white text-center mb-6">What should we change now?</p>
          
          <div className="grid grid-cols-1 md:grid-cols-2 gap-4 max-w-3xl mx-auto mb-4">
            <button 
              onClick={() => setWhatToChange('A')}
              className={`p-4 rounded-lg border text-left transition-all ${whatToChange === 'A' ? 'bg-rose-900/20 border-rose-500/50 text-rose-300' : 'bg-slate-900 border-slate-700 text-slate-300 hover:bg-slate-800'}`}
            >A. Delete the input system.</button>
            <button 
              onClick={() => setWhatToChange('B')}
              className={`p-4 rounded-lg border text-left transition-all ${whatToChange === 'B' ? 'bg-rose-900/20 border-rose-500/50 text-rose-300' : 'bg-slate-900 border-slate-700 text-slate-300 hover:bg-slate-800'}`}
            >B. Change every line in the program.</button>
            <button 
              onClick={() => setWhatToChange('C')}
              className={`p-4 rounded-lg border text-left transition-all ${whatToChange === 'C' ? 'bg-emerald-900/20 border-emerald-500/50 text-emerald-300 shadow-[0_0_15px_rgba(16,185,129,0.2)]' : 'bg-slate-900 border-slate-700 text-slate-300 hover:bg-slate-800'}`}
            >C. Understand what kind of numeric value the program actually needs.</button>
            <button 
              onClick={() => setWhatToChange('D')}
              className={`p-4 rounded-lg border text-left transition-all ${whatToChange === 'D' ? 'bg-rose-900/20 border-rose-500/50 text-rose-300' : 'bg-slate-900 border-slate-700 text-slate-300 hover:bg-slate-800'}`}
            >D. Ignore the failure.</button>
          </div>
          
          {whatToChange === 'C' && (
            <div className="animate-in fade-in slide-in-from-bottom-4 duration-500 border-t border-slate-700 pt-8 mt-4">
              <p className="text-center text-lg text-emerald-400 font-bold uppercase tracking-widest mb-6">Correct</p>
              <p className="text-slate-300 text-center mb-4 italic">"Before changing the code again, identify the new requirement."</p>
              
              <h4 className="text-lg font-bold text-white text-center mb-6">What kind of value should <code className="font-mono text-slate-400 bg-slate-900 px-2 py-1 rounded">price</code> accept?</h4>
              
              <div className="grid grid-cols-2 gap-8 max-w-2xl mx-auto">
                <div 
                  onClick={() => { setSelectedRequirement('Whole'); advanceStage(9); }}
                  className={`cursor-pointer border rounded-xl p-6 text-center transition-all ${selectedRequirement === 'Whole' ? 'bg-blue-900/20 border-blue-500 text-blue-300 shadow-[0_0_15px_rgba(59,130,246,0.3)]' : 'bg-slate-900 border-slate-700 text-slate-300 hover:border-slate-500'}`}
                >
                  <div className="uppercase tracking-widest text-xs font-bold mb-4 opacity-70">Option 1</div>
                  <div className="text-lg font-bold mb-4">Whole Numbers Only</div>
                  <div className="font-mono text-sm mb-4 bg-black/30 p-2 rounded">10, 25, 100</div>
                  <div className="text-xs uppercase font-bold text-slate-500">Use</div>
                  <div className="font-mono text-emerald-400 text-lg mt-1">int()</div>
                </div>
                
                <div 
                  onClick={() => { setSelectedRequirement('Decimal'); advanceStage(9); }}
                  className={`cursor-pointer border rounded-xl p-6 text-center transition-all ${selectedRequirement === 'Decimal' ? 'bg-blue-900/20 border-blue-500 text-blue-300 shadow-[0_0_15px_rgba(59,130,246,0.3)]' : 'bg-slate-900 border-slate-700 text-slate-300 hover:border-slate-500'}`}
                >
                  <div className="uppercase tracking-widest text-xs font-bold mb-4 opacity-70">Option 2</div>
                  <div className="text-lg font-bold mb-4">Decimal Prices</div>
                  <div className="font-mono text-sm mb-4 bg-black/30 p-2 rounded">10.50, 49.50, 99.99</div>
                  <div className="text-xs uppercase font-bold text-slate-500">Use</div>
                  <div className="font-mono text-emerald-400 text-lg mt-1">float()</div>
                </div>
              </div>
              
              {selectedRequirement && (
                <p className="text-center text-slate-400 mt-6 text-sm">
                  This teaches that the correct conversion depends entirely on the data the program needs to process.
                </p>
              )}
            </div>
          )}
        </div>
      </div>

      {/* 14 & 15 & 16. SECOND CHANGE, RETEST DECIMAL & TEST MULTIPLE CLASSES */}
      <div className={`transition-all duration-700 ${stage >= 9 ? 'opacity-100' : 'hidden'}`}>
        <div className="flex items-center gap-3 mb-4">
          <div className="bg-purple-500/20 text-purple-400 font-mono text-xs px-2 py-1 rounded">06</div>
          <h3 className="text-lg font-bold text-slate-200 uppercase tracking-wide">Second Controlled Change</h3>
        </div>
        
        <div className="bg-slate-800/40 border border-slate-700/50 rounded-xl p-6">
          <p className="text-slate-300 mb-6 text-center">Since it's a price, it requires decimal support.</p>
          
          <div className="bg-[#1E1E1E] rounded-lg overflow-hidden font-mono text-sm border border-slate-700 mb-4 max-w-2xl mx-auto">
            <div className="flex items-center px-4 py-2 bg-slate-800/80 border-b border-slate-700">
              <div className="text-xs text-slate-400">price_total.py</div>
            </div>
            <div className="p-4 space-y-1 text-lg">
              <div className="text-slate-500 line-through decoration-rose-500/50 flex items-center bg-rose-500/5 px-2 -mx-2">
                <span className="w-8 text-rose-500/50">-</span>
                <span><span className="text-[#9CDCFE]">price</span> = <span className="text-rose-400">int</span>(<span className="text-[#DCDCAA]">input</span>(<span className="text-[#CE9178]">"Price: "</span>))</span>
              </div>
              <div className="text-slate-300 flex items-center bg-emerald-500/10 px-2 -mx-2 relative">
                <span className="w-8 text-emerald-500/50">+</span>
                <span><span className="text-[#9CDCFE]">price</span> = <span className="bg-emerald-500/30 text-[#4EC9B0] px-1 rounded animate-pulse shadow-[0_0_10px_rgba(16,185,129,0.3)]">float</span>(<span className="text-[#DCDCAA]">input</span>(<span className="text-[#CE9178]">"Price: "</span>))</span>
              </div>
            </div>
          </div>
          
          <div className="border border-slate-700 bg-black p-6 font-mono text-sm rounded-lg mb-4 shadow-inner max-w-2xl mx-auto">
            <div className="text-slate-500 mb-2">// TERMINAL (RETEST DECIMAL)</div>
            <div className="text-slate-400">$ python price_total.py</div>
            <div className="text-slate-300 mt-1">Price: <span className="text-white">49.50</span></div>
            <div className="text-emerald-400 mt-4 text-2xl font-bold">99.0</div>
            <div className="text-slate-500 text-xs mt-4 border-t border-slate-800 pt-2">(Python's internal numeric value is 99.0, formatting is handled later)</div>
          </div>
          
          <div className="mt-12">
            <h4 className="text-lg font-bold text-white text-center mb-6">Test Matrix (QA Style)</h4>
            
            <div className="bg-slate-900 border border-slate-700 rounded-lg overflow-hidden font-mono text-sm">
              <div className="grid grid-cols-[1fr_1fr_1fr_1fr_1.5fr] bg-[#1E1E1E] border-b border-slate-700 text-slate-400 uppercase tracking-wider text-xs p-3">
                <div>INPUT</div>
                <div>TYPE NEEDED</div>
                <div>EXPECTED</div>
                <div>ACTUAL</div>
                <div>STATUS</div>
              </div>
              
              <div className="grid grid-cols-[1fr_1fr_1fr_1fr_1.5fr] p-3 border-b border-slate-800 bg-emerald-900/5 items-center">
                <div className="text-blue-400 font-bold">10</div>
                <div className="text-cyan-400">numeric</div>
                <div className="text-emerald-400">20.0</div>
                <div className="text-emerald-400">20.0</div>
                <div className="flex items-center gap-1 text-emerald-400 font-bold"><CheckCircle className="w-4 h-4"/> PASS</div>
              </div>
              
              <div className="grid grid-cols-[1fr_1fr_1fr_1fr_1.5fr] p-3 border-b border-slate-800 bg-emerald-900/5 items-center">
                <div className="text-blue-400 font-bold">49.50</div>
                <div className="text-cyan-400">numeric</div>
                <div className="text-emerald-400">99.0</div>
                <div className="text-emerald-400">99.0</div>
                <div className="flex items-center gap-1 text-emerald-400 font-bold"><CheckCircle className="w-4 h-4"/> PASS</div>
              </div>
              
              <div className="grid grid-cols-[1fr_1fr_1fr_1fr_1.5fr] p-3 border-b border-slate-800 bg-amber-900/5 items-center">
                <div className="text-blue-400 font-bold">hello</div>
                <div className="text-cyan-400">numeric</div>
                <div className="text-emerald-400 text-xs">conversion failure</div>
                <div className="text-rose-400">ValueError</div>
                <div className="flex items-center gap-1 text-amber-400 font-bold text-xs"><Bug className="w-3 h-3"/> REQUIRES FUTURE ERROR HANDLING</div>
              </div>
            </div>
            
            <p className="text-center text-slate-400 mt-4 text-sm italic">Error handling with try/except is a later lesson.</p>
          </div>
          
          {stage === 9 && (
            <button onClick={() => advanceStage(10)} className="mt-8 w-full py-3 bg-purple-600 hover:bg-purple-500 text-white rounded-lg font-medium tracking-wide transition-colors">
              Next: Review Engineering History
            </button>
          )}
        </div>
      </div>

      {/* 18 & 19. CHANGE LOG & EXPERIMENTAL THINKING */}
      <div className={`transition-all duration-700 ${stage >= 10 ? 'opacity-100' : 'hidden'}`}>
        <div className="grid grid-cols-1 md:grid-cols-2 gap-8 mb-4">
          
          <div className="bg-slate-800/40 border border-slate-700/50 rounded-xl p-6 relative overflow-hidden">
             <div className="absolute top-0 right-0 p-4 opacity-5"><FileClock className="w-24 h-24 text-slate-500" /></div>
             <h4 className="text-lg font-bold text-white mb-6 uppercase tracking-wider relative z-10 flex items-center gap-2">
               <GitCommit className="w-5 h-5 text-purple-400" /> Engineering Change Log
             </h4>
             
             <div className="space-y-4 relative z-10 font-mono text-sm">
               <div className="border-l-2 border-rose-500 pl-4">
                 <div className="text-xs text-slate-500 mb-1">VERSION 1</div>
                 <div className="text-slate-300 bg-slate-900 p-2 rounded mb-1">price = input(...)</div>
                 <div className="text-rose-400 text-xs uppercase"><span className="font-bold">Problem:</span> string used as numeric value</div>
               </div>
               
               <div className="border-l-2 border-amber-500 pl-4 pt-2">
                 <div className="text-xs text-slate-500 mb-1">VERSION 2</div>
                 <div className="text-slate-300 bg-slate-900 p-2 rounded mb-1">price = <span className="text-amber-400">int</span>(input(...))</div>
                 <div className="text-emerald-400 text-xs uppercase mb-1"><span className="font-bold">Fix:</span> integer conversion</div>
                 <div className="text-amber-400 text-xs uppercase"><span className="font-bold">New Evidence:</span> 49.50 fails with ValueError</div>
               </div>
               
               <div className="border-l-2 border-emerald-500 pl-4 pt-2">
                 <div className="text-xs text-slate-500 mb-1">VERSION 3</div>
                 <div className="text-slate-300 bg-slate-900 p-2 rounded mb-1">price = <span className="text-emerald-400">float</span>(input(...))</div>
                 <div className="text-emerald-400 text-xs uppercase"><span className="font-bold">Fix:</span> decimal numeric input</div>
               </div>
             </div>
          </div>
          
          <div className="bg-slate-800/40 border border-slate-700/50 rounded-xl p-6">
             <h4 className="text-lg font-bold text-white mb-6 uppercase tracking-wider text-center">Experimental Thinking</h4>
             
             <div className="flex flex-col items-center justify-center h-full pb-8">
                <div className="font-mono text-amber-400 bg-amber-900/20 px-3 py-1 rounded border border-amber-900/50">HYPOTHESIS</div>
                <div className="text-slate-600 my-1">↓</div>
                <div className="font-mono text-purple-400 bg-purple-900/20 px-3 py-1 rounded border border-purple-900/50">CHANGE ONE THING</div>
                <div className="text-slate-600 my-1">↓</div>
                <div className="font-mono text-blue-400 bg-blue-900/20 px-3 py-1 rounded border border-blue-900/50">RUN</div>
                <div className="text-slate-600 my-1">↓</div>
                <div className="font-mono text-emerald-400 bg-emerald-900/20 px-3 py-1 rounded border border-emerald-900/50">OBSERVE & COMPARE</div>
                <div className="text-slate-600 my-1">↓</div>
                <div className="font-mono text-rose-400 bg-rose-900/20 px-3 py-1 rounded border border-rose-900/50">NEW EVIDENCE</div>
                <div className="text-slate-600 my-1">↓</div>
                <div className="font-mono text-amber-400 bg-amber-900/20 px-3 py-1 rounded border border-amber-900/50">UPDATE HYPOTHESIS</div>
                <div className="absolute left-1/2 -ml-[90px] border-l-2 border-dashed border-slate-700 h-[220px] top-[140px] rounded-l-xl border-t-2 border-b-2 w-10"></div>
             </div>
          </div>
        </div>
        
        {stage === 10 && (
          <button onClick={() => advanceStage(11)} className="mb-4 w-full py-3 bg-purple-600 hover:bg-purple-500 text-white rounded-lg font-medium tracking-wide transition-colors">
            Try Interactive "One Change" Sandbox
          </button>
        )}
      </div>

      {/* 20 & 21. INTERACTIVE ONE CHANGE MODE & WHY IT MATTERS */}
      <div className={`transition-all duration-700 ${stage >= 11 ? 'opacity-100' : 'hidden'}`}>
        <div className="bg-slate-900 border border-purple-500/50 rounded-xl p-8 mb-4 shadow-[0_0_30px_rgba(168,85,247,0.15)] relative">
          <div className="absolute top-0 right-0 bg-purple-600 text-white text-[10px] font-bold px-3 py-1 uppercase rounded-bl-lg tracking-wider">Sandbox</div>
          <h4 className="text-2xl font-bold text-white mb-6 text-center">Interactive "One Change" Mode</h4>
          
          <div className="max-w-2xl mx-auto bg-black border border-slate-700 rounded-lg p-6 mb-4 font-mono text-lg flex items-center justify-center gap-2 flex-wrap relative z-10">
            <span className="text-[#9CDCFE]">price</span> <span className="text-white">=</span> 
            
            <select 
              value={sandboxMode}
              onChange={(e) => { setSandboxMode(e.target.value); setSandboxResult(null); }}
              className="bg-slate-800 border-2 border-purple-500 text-purple-300 rounded px-3 py-1 cursor-pointer outline-none hover:bg-slate-700 appearance-none text-center min-w-[100px]"
            >
              <option value="input">input</option>
              <option value="int">int</option>
              <option value="float">float</option>
            </select>
            
            <span className="text-[#DCDCAA]">
               {sandboxMode === 'input' ? '("10")' : '(input("10"))'}
            </span>
            
            <button 
              onClick={handleSandboxRun}
              className="ml-6 bg-purple-600 hover:bg-purple-500 text-white px-4 py-2 rounded text-sm uppercase tracking-wider font-sans font-bold shadow-lg transition-colors flex items-center gap-2"
            >
              <Play className="w-4 h-4"/> Run Experiment
            </button>
          </div>
          
          {sandboxResult && (
            <div className="max-w-md mx-auto text-center animate-in zoom-in-95 duration-300">
               <div className="text-slate-500 uppercase text-xs mb-2 tracking-widest font-bold">price * 2 = </div>
               <div className={`text-3xl font-bold font-mono ${sandboxMode === 'input' ? 'text-rose-400 tracking-widest' : 'text-emerald-400'}`}>
                 {sandboxMode === 'input' ? '"1010"' : sandboxResult}
               </div>
               
               {sandboxMode !== 'input' && stage === 11 && (
                 <button onClick={() => advanceStage(12)} className="mt-8 bg-emerald-600 hover:bg-emerald-500 text-white px-8 py-3 rounded-lg font-bold tracking-widest uppercase transition-colors">
                   Continue
                 </button>
               )}
            </div>
          )}
        </div>
      </div>
      
      {/* 23 - 26 FINAL VERIFICATION & CHALLENGE */}
      <div className={`transition-all duration-1000 ${stage >= 12 ? 'opacity-100' : 'hidden'}`}>
        <div className="grid grid-cols-1 md:grid-cols-2 gap-8 mb-4">
           <div className="bg-rose-900/10 border border-rose-900/30 rounded-xl p-6 text-center">
             <h4 className="text-rose-400 font-bold uppercase tracking-wider mb-6">Fixed Once</h4>
             <div className="font-mono text-slate-300 space-y-4">
               <div className="flex items-center justify-center gap-4">
                 10 <span className="text-slate-600">→</span> 20
               </div>
             </div>
             <div className="mt-6 text-rose-400/80 font-bold uppercase text-sm">❌ Not enough evidence.</div>
           </div>
           
           <div className="bg-emerald-900/10 border border-emerald-900/30 rounded-xl p-6 text-center">
             <h4 className="text-emerald-400 font-bold uppercase tracking-wider mb-6">Actually Tested</h4>
             <div className="font-mono text-slate-300 space-y-3">
               <div className="flex items-center justify-center gap-4">
                 10 <span className="text-slate-600">→</span> 20 <span className="text-emerald-400">✓</span>
               </div>
               <div className="flex items-center justify-center gap-4">
                 25 <span className="text-slate-600">→</span> 50 <span className="text-emerald-400">✓</span>
               </div>
               <div className="flex items-center justify-center gap-4">
                 0 <span className="text-slate-600">→</span> 0 <span className="text-emerald-400">✓</span>
               </div>
               <div className="flex items-center justify-center gap-4 text-xs text-slate-400 italic">
                 + reveals requirements & edge cases
               </div>
             </div>
             <div className="mt-4 text-emerald-400 font-bold uppercase text-sm">✓ Verified.</div>
           </div>
        </div>
        
        <div className="bg-slate-900 border border-slate-800 rounded-xl p-12 text-center mb-4 relative overflow-hidden">
          <div className="absolute inset-0 bg-gradient-to-br from-purple-900/20 to-emerald-900/20 opacity-50"></div>
          <h2 className="text-3xl font-black text-transparent bg-clip-text bg-gradient-to-r from-purple-400 to-emerald-400 uppercase tracking-widest relative z-10 mb-4">
            A FIX IS A HYPOTHESIS UNTIL TESTED.
          </h2>
          
          <div className="flex items-center justify-center gap-4 font-mono text-sm text-slate-300 uppercase tracking-wider relative z-10 flex-wrap">
            <span className="bg-slate-800 px-3 py-1 rounded">Change</span>
            <span className="text-slate-600">→</span>
            <span className="bg-slate-800 px-3 py-1 rounded">Run</span>
            <span className="text-slate-600">→</span>
            <span className="bg-slate-800 px-3 py-1 rounded">Compare</span>
            <span className="text-slate-600">→</span>
            <span className="bg-slate-800 px-3 py-1 rounded">Evidence</span>
            <span className="text-slate-600">→</span>
            <span className="bg-emerald-900/30 text-emerald-400 border border-emerald-500/30 px-3 py-1 rounded font-bold">Verify</span>
          </div>
        </div>

        {/* FINAL MINI CHALLENGE */}
        <div className="bg-slate-800/40 border border-amber-500/30 rounded-xl p-8 text-center relative overflow-hidden">
          <h4 className="text-lg font-bold text-amber-400 mb-6 flex items-center justify-center gap-2">
            <Microscope className="w-5 h-5" /> Final Challenge
          </h4>
          
          <div className="bg-black border border-slate-700 rounded-lg p-6 font-mono text-sm mb-6 max-w-md mx-auto text-left">
            <div><span className="text-[#9CDCFE]">price</span> = <span className="text-[#DCDCAA]">input</span>(<span className="text-[#CE9178]">"Price: "</span>)</div>
            <div><span className="text-[#9CDCFE]">quantity</span> = <span className="text-[#B5CEA8]">3</span></div>
            <br/>
            <div><span className="text-[#9CDCFE]">total</span> = <span className="text-[#9CDCFE]">price</span> * <span className="text-[#9CDCFE]">quantity</span></div>
          </div>
          
          <p className="text-lg font-medium text-white mb-4">"The bug is caused by <code className="bg-slate-900 px-1 rounded font-mono text-slate-300">price</code> being text. What is the smallest useful change if prices are always whole numbers?"</p>
          
          {/* [AI_INPUT_BOX_TRIGGER] Remove this line and the line below if you do not want an input box here */}
          <div className="text-slate-400 text-sm mb-2 italic">Explain it in your own words.</div>
          
        </div>

      </div>
    </div>
  );
}
