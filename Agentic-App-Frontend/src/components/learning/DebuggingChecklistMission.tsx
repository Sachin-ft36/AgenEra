import React, { useState, useEffect } from 'react';
import { Terminal, CheckCircle, Bug, GitCommit, Play, ListChecks, FileCode2, Scale, Microscope, Eye } from 'lucide-react';

export default function DebuggingChecklistMission() {
  const [stage, setStage] = useState<number>(1);
  const [observeAnswered, setObserveAnswered] = useState(false);
  const [typeAnswered, setTypeAnswered] = useState(false);
  const [predictSelection, setPredictSelection] = useState<number | null>(null);
  const [predictAnswered, setPredictAnswered] = useState(false);
  const [miniChallenge1Answered, setMiniChallenge1Answered] = useState(false);
  
  const [testsRun, setTestsRun] = useState<number>(0);
  const [testResults, setTestResults] = useState<any[]>([
    { input: 18, expected: 19, actual: null, pass: false },
    { input: 21, expected: 22, actual: null, pass: false },
    { input: 0, expected: 1, actual: null, pass: false },
    { input: 100, expected: 101, actual: null, pass: false },
    { input: -5, expected: -4, actual: null, pass: false },
  ]);

  const [challenge1Selection, setChallenge1Selection] = useState<string | null>(null);
  const [sortItems, setSortItems] = useState<string[]>([
    'Change one thing',
    'Compare',
    'Form hypothesis',
    'Inspect operation',
    'Inspect type',
    'Inspect value',
    'Run',
    'Run again',
    'Test another input',
    'Verify'
  ]);
  const [sortCorrect, setSortCorrect] = useState(false);
  const [completionStatus, setCompletionStatus] = useState<'none' | 'review' | 'understood'>('none');

  const correctSortOrder = [
    'Run',
    'Inspect value',
    'Inspect type',
    'Inspect operation',
    'Form hypothesis',
    'Change one thing',
    'Run again',
    'Compare',
    'Test another input',
    'Verify'
  ];

  // Randomize sorting challenge initially
  useEffect(() => {
    const shuffled = [...correctSortOrder].sort(() => 0.5 - Math.random());
    setSortItems(shuffled);
  }, []);

  const handleSortItemClick = (index: number, direction: -1 | 1) => {
    const newItems = [...sortItems];
    if (index + direction >= 0 && index + direction < newItems.length) {
      const temp = newItems[index];
      newItems[index] = newItems[index + direction];
      newItems[index + direction] = temp;
      setSortItems(newItems);
      
      if (JSON.stringify(newItems) === JSON.stringify(correctSortOrder)) {
        setSortCorrect(true);
      } else {
        setSortCorrect(false);
      }
    }
  };

  const handleTestRun = (index: number) => {
    const newResults = [...testResults];
    newResults[index].actual = newResults[index].expected;
    newResults[index].pass = true;
    setTestResults(newResults);
    setTestsRun(prev => prev + 1);
  };

  const checklistItems = [
    "Read the result/error",
    "Inspect the value",
    "Inspect the type",
    "Inspect the operation",
    "Predict what should happen",
    "Change one thing",
    "Run again",
    "Compare expected vs actual",
    "Test another input",
    "Verify the fix"
  ];

  const advanceStage = (newStage: number) => {
    if (newStage > stage) setStage(newStage);
  };

  return (
    <div className="space-y-8 max-w-4xl mx-auto">
      {/* 1. SECTION HERO */}
      <div className="text-center space-y-4 mb-12">
        <div className="text-[#94a3b8] text-sm font-extrabold tracking-widest mb-4 uppercase">
          SECTION 04
        </div>
        <h1 style={{ fontSize: '2.25rem', fontWeight: 900, letterSpacing: '-1.5px', marginTop: 0, marginBottom: '16px', color: '#f8fafc', lineHeight: 1.2, fontFamily: '"Inter", sans-serif' }}>DEBUGGING CHECKLIST</h1>
        <p className="text-slate-400 text-lg">"Your first engineering loop: investigate before you edit."</p>
        
        <div className="bg-slate-800/50 border border-slate-700/50 rounded-xl p-6 mt-6 max-w-2xl mx-auto">
          <p className="text-slate-300 mb-6 font-medium">When Python gives you a result you did not expect, don't immediately rewrite the code.</p>
          <div className="flex flex-col items-center space-y-2 font-mono text-sm">
            <div className="text-purple-400">OBSERVE</div>
            <div className="text-slate-500">↓</div>
            <div className="text-purple-400">INSPECT</div>
            <div className="text-slate-500">↓</div>
            <div className="text-purple-400">PREDICT</div>
            <div className="text-slate-500">↓</div>
            <div className="text-purple-400">CHANGE ONE THING</div>
            <div className="text-slate-500">↓</div>
            <div className="text-purple-400">TEST</div>
            <div className="text-slate-500">↓</div>
            <div className="text-purple-400">COMPARE</div>
            <div className="text-slate-500">↓</div>
            <div className="text-purple-400">VERIFY</div>
          </div>
        </div>
      </div>

      {/* 2. PROGRESS HERO */}
      <div className="border border-purple-500/30 bg-purple-500/5 rounded-xl p-6 flex items-center justify-between">
        <div>
          <h2 className="text-lg font-bold text-slate-100 flex items-center gap-2">
            <Bug className="w-5 h-5 text-purple-400" />
            DEBUGGING MISSION
          </h2>
          <div className="text-slate-400 font-mono mt-1 text-sm">
            Status: {stage === 10 ? <span className="text-emerald-400">Mission Complete</span> : <span className="text-purple-400">Investigation in progress</span>}
          </div>
        </div>
        <div className="text-right">
          <div className="text-3xl font-bold text-purple-400 font-mono">
            {Math.min(stage, 10)} / 10
          </div>
          <div className="text-slate-500 text-sm mt-1 uppercase tracking-wider">Progress</div>
        </div>
      </div>

      {/* DAY 2 FINAL MISSION - INTRO */}
      <div className="bg-slate-900 border border-slate-800 rounded-xl overflow-hidden">
        <div className="border-b border-slate-800 px-4 py-2 flex items-center gap-2 text-sm text-slate-400 font-mono">
          <FileCode2 className="w-4 h-4" /> day2_debug.py
        </div>
        <div className="p-4 font-mono text-sm text-slate-300">
          <div><span className="text-slate-400">age</span> = <span className="text-emerald-400">input</span>(<span className="text-amber-300">"Age: "</span>)</div>
          <div><span className="text-slate-400">next_year</span> = <span className="text-slate-400">age</span> + <span className="text-blue-400">1</span></div>
          <div className="mt-2"><span className="text-emerald-400">print</span>(<span className="text-slate-400">next_year</span>)</div>
        </div>
        <div className="border-t border-slate-800 bg-black p-4 font-mono text-sm">
          <div className="text-slate-400">$ python day2_debug.py</div>
          <div className="text-slate-300 mt-1">Age: <span className="text-white">22</span></div>
          <div className="text-rose-400 mt-2">TypeError: can only concatenate str (not "int") to str</div>
        </div>
      </div>
      
      <div className="border-l-4 border-amber-500/50 bg-amber-500/10 p-4 rounded-r-lg text-amber-200/90 flex items-start gap-3">
        <div className="mt-0.5">⚠</div>
        <div>
          <div className="font-bold text-amber-400 uppercase tracking-wide text-sm mb-1">Unexpected Result</div>
          <p className="text-sm">The program did not produce <code className="bg-black/30 px-1 rounded text-blue-300">23</code>. Instead: <code className="bg-black/30 px-1 rounded text-rose-300">TypeError</code>.</p>
        </div>
      </div>

      {/* STAGE 01: OBSERVE */}
      <div className={`transition-all duration-500 ${stage >= 1 ? 'opacity-100' : 'opacity-50 pointer-events-none'}`}>
        <div className="flex items-center gap-3 mb-4">
          <div className="bg-purple-500/20 text-purple-400 font-mono text-xs px-2 py-1 rounded">01</div>
          <h3 className="text-lg font-bold text-slate-200 uppercase tracking-wide">Observe the Result</h3>
        </div>
        
        <div className="bg-slate-800/40 border border-slate-700/50 rounded-xl p-6">
          <div className="grid grid-cols-3 gap-4 mb-6">
            <div className="bg-slate-900/80 p-4 rounded-lg border border-slate-700">
              <div className="text-xs text-slate-500 font-mono mb-2 uppercase">User Input</div>
              <div className="text-2xl font-mono text-white">22</div>
            </div>
            <div className="bg-slate-900/80 p-4 rounded-lg border border-slate-700">
              <div className="text-xs text-slate-500 font-mono mb-2 uppercase">Expected</div>
              <div className="text-2xl font-mono text-emerald-400">23</div>
            </div>
            <div className="bg-slate-900/80 p-4 rounded-lg border border-rose-900/50">
              <div className="text-xs text-slate-500 font-mono mb-2 uppercase">Actual</div>
              <div className="text-lg font-mono text-rose-400">TypeError</div>
            </div>
          </div>
          
          <div className="mt-4">
            <p className="text-slate-300 font-medium mb-4">What do you know for certain?</p>
            <div className="space-y-3">
              <button 
                onClick={() => setObserveAnswered(true)}
                className={`w-full text-center p-6 rounded-lg border transition-all shadow-[0_0_15px_rgba(168,85,247,0.15)] ${observeAnswered ? 'border-purple-500/50 bg-purple-500/10' : 'border-purple-500/40 hover:border-purple-400 hover:bg-purple-900/20 bg-slate-800/80'}`}
              >
                {!observeAnswered ? (
                  <span className="text-purple-300 font-bold text-xl uppercase tracking-widest">Reveal Facts</span>
                ) : (
                  <div className="space-y-2 font-mono text-sm text-slate-300">
                    <div className="flex items-center gap-2"><CheckCircle className="w-4 h-4 text-purple-400" /> The program received input.</div>
                    <div className="flex items-center gap-2"><CheckCircle className="w-4 h-4 text-purple-400" /> The program attempted an operation.</div>
                    <div className="flex items-center gap-2"><CheckCircle className="w-4 h-4 text-purple-400" /> The operation failed.</div>
                  </div>
                )}
              </button>
            </div>
            
            {observeAnswered && stage === 1 && (
              <button 
                onClick={() => advanceStage(2)}
                className="mt-6 w-full py-3 bg-purple-600 hover:bg-purple-500 text-white rounded-lg font-medium tracking-wide transition-colors"
              >
                [ Inspect ]
              </button>
            )}
          </div>
        </div>
      </div>

      {/* STAGE 02: INSPECT VALUE */}
      <div className={`transition-all duration-500 ${stage >= 2 ? 'opacity-100' : 'opacity-20 pointer-events-none blur-sm'}`}>
        <div className="flex items-center gap-3 mb-4">
          <div className="bg-purple-500/20 text-purple-400 font-mono text-xs px-2 py-1 rounded">02</div>
          <h3 className="text-lg font-bold text-slate-200 uppercase tracking-wide">Inspect Value</h3>
        </div>
        
        <div className="bg-slate-800/40 border border-slate-700/50 rounded-xl p-6">
          <div className="space-y-4">
            <div className="flex items-center justify-between bg-slate-900 border border-slate-700 p-4 rounded-lg">
              <span className="font-mono text-slate-300">age</span>
              <div className="flex items-center gap-4">
                <span className="text-xs text-slate-500 font-mono uppercase">Value:</span>
                <span className="font-mono text-xl text-blue-400 bg-blue-900/20 px-2 py-1 rounded border border-blue-500/20">"22"</span>
              </div>
            </div>
            
            <div className="flex items-center justify-between bg-slate-900 border border-slate-800 p-4 rounded-lg opacity-80">
              <span className="font-mono text-slate-500">next_year</span>
              <div className="flex items-center gap-4">
                <span className="text-xs text-slate-500 font-mono uppercase">Value:</span>
                <span className="font-mono text-sm text-slate-500 italic">not created</span>
              </div>
            </div>
          </div>
          
          <p className="mt-4 text-sm text-slate-400">
            * <code className="font-mono text-slate-300">next_year</code> is not created because the operation failed before the assignment completed. This is an important real debugging detail.
          </p>
          
          {stage === 2 && (
            <button 
              onClick={() => advanceStage(3)}
              className="mt-6 w-full py-3 bg-purple-600 hover:bg-purple-500 text-white rounded-lg font-medium tracking-wide transition-colors"
            >
              Next
            </button>
          )}
        </div>
      </div>

      {/* STAGE 03: INSPECT TYPE */}
      <div className={`transition-all duration-500 ${stage >= 3 ? 'opacity-100' : 'opacity-20 pointer-events-none blur-sm'}`}>
        <div className="flex items-center gap-3 mb-4">
          <div className="bg-purple-500/20 text-purple-400 font-mono text-xs px-2 py-1 rounded">03</div>
          <h3 className="text-lg font-bold text-slate-200 uppercase tracking-wide">Inspect Type</h3>
        </div>
        
        <div className="bg-slate-800/40 border border-slate-700/50 rounded-xl p-6">
          <div className="flex items-center justify-between bg-slate-900 border border-slate-700 p-4 rounded-lg mb-6">
            <span className="font-mono text-slate-300">age</span>
            <div className="flex items-center gap-6">
              <div className="flex flex-col items-end">
                <span className="text-xs text-slate-500 font-mono uppercase mb-1">Value</span>
                <span className="font-mono text-lg text-blue-400">"22"</span>
              </div>
              <div className="flex flex-col items-end border-l border-slate-700 pl-6">
                <span className="text-xs text-slate-500 font-mono uppercase mb-1">Type</span>
                <span className="font-mono text-lg text-cyan-400">{typeAnswered ? 'str' : '???'}</span>
              </div>
            </div>
          </div>
          
          <div className="space-y-4">
            <p className="text-slate-300 font-medium mb-4">What type did <code className="font-mono text-emerald-400 bg-emerald-900/20 px-1 rounded">input()</code> give us?</p>
            {!typeAnswered ? (
              <div className="flex gap-4">
                <button onClick={() => {}} className="flex-1 p-3 rounded-lg border border-slate-700 bg-slate-800 hover:bg-slate-700 text-slate-300 font-mono transition-colors">int</button>
                <button onClick={() => setTypeAnswered(true)} className="flex-1 p-3 rounded-lg border border-slate-700 bg-slate-800 hover:border-cyan-500/50 text-slate-300 font-mono transition-colors">str</button>
                <button onClick={() => {}} className="flex-1 p-3 rounded-lg border border-slate-700 bg-slate-800 hover:bg-slate-700 text-slate-300 font-mono transition-colors">float</button>
              </div>
            ) : (
              <div className="p-4 bg-cyan-900/20 border border-cyan-500/30 rounded-lg text-cyan-300 font-mono flex items-center justify-center text-lg gap-2">
                <CheckCircle className="w-5 h-5" /> str
              </div>
            )}
          </div>
          
          {typeAnswered && stage === 3 && (
            <button 
              onClick={() => advanceStage(4)}
              className="mt-6 w-full py-3 bg-purple-600 hover:bg-purple-500 text-white rounded-lg font-medium tracking-wide transition-colors"
            >
              Next
            </button>
          )}
        </div>
      </div>

      {/* STAGE 04: INSPECT OPERATION */}
      <div className={`transition-all duration-500 ${stage >= 4 ? 'opacity-100' : 'opacity-20 pointer-events-none blur-sm'}`}>
        <div className="flex items-center gap-3 mb-4">
          <div className="bg-purple-500/20 text-purple-400 font-mono text-xs px-2 py-1 rounded">04</div>
          <h3 className="text-lg font-bold text-slate-200 uppercase tracking-wide">Inspect Operation</h3>
        </div>
        
        <div className="bg-slate-800/40 border border-slate-700/50 rounded-xl p-6">
          <div className="text-center mb-4">
            <div className="font-mono text-lg text-slate-300 bg-slate-900 inline-block px-4 py-2 rounded-lg border border-slate-700">
              <span className="text-slate-500">next_year = </span>
              <span className="text-white border-b-2 border-purple-500 pb-1">age + 1</span>
            </div>
            <div className="mt-4 text-slate-500 font-mono text-sm">↓ replaces variables with runtime values ↓</div>
            <div className="mt-4 font-mono text-xl text-white">
              <span className="text-blue-400">"22"</span> + <span className="text-blue-400">1</span>
            </div>
          </div>
          
          <div className="grid grid-cols-[1fr_auto_1fr] gap-4 items-center">
            <div className="bg-slate-900 border border-slate-700 p-4 rounded-lg text-center">
              <div className="text-xs text-slate-500 font-mono uppercase mb-2">Left Operand</div>
              <div className="font-mono text-xl text-blue-400 mb-2">"22"</div>
              <div className="text-xs text-slate-500 font-mono uppercase mb-1 border-t border-slate-800 pt-2">Type</div>
              <div className="font-mono text-cyan-400">str</div>
            </div>
            
            <div className="text-3xl font-mono text-purple-400">+</div>
            
            <div className="bg-slate-900 border border-slate-700 p-4 rounded-lg text-center">
              <div className="text-xs text-slate-500 font-mono uppercase mb-2">Right Operand</div>
              <div className="font-mono text-xl text-blue-400 mb-2">1</div>
              <div className="text-xs text-slate-500 font-mono uppercase mb-1 border-t border-slate-800 pt-2">Type</div>
              <div className="font-mono text-cyan-400">int</div>
            </div>
          </div>
          
          <div className="mt-8 text-center space-y-4">
            <div className="font-mono text-lg text-slate-300">
              <span className="text-cyan-400">STR</span> + <span className="text-cyan-400">INT</span>
            </div>
            <div className="text-slate-500 font-mono">↓</div>
            <div className="inline-block bg-rose-900/30 border border-rose-500/50 text-rose-400 font-bold uppercase tracking-widest px-6 py-2 rounded-lg">
              Type Mismatch
            </div>
            <p className="text-slate-400 text-sm">This is the exact point of failure.</p>
          </div>
          
          {stage === 4 && (
            <button 
              onClick={() => advanceStage(5)}
              className="mt-6 w-full py-3 bg-purple-600 hover:bg-purple-500 text-white rounded-lg font-medium tracking-wide transition-colors"
            >
              Next
            </button>
          )}
        </div>
      </div>

      {/* STAGE 05: PREDICT */}
      <div className={`transition-all duration-500 ${stage >= 5 ? 'opacity-100' : 'opacity-20 pointer-events-none blur-sm'}`}>
        <div className="flex items-center gap-3 mb-4">
          <div className="bg-purple-500/20 text-purple-400 font-mono text-xs px-2 py-1 rounded">05</div>
          <h3 className="text-lg font-bold text-slate-200 uppercase tracking-wide">Predict</h3>
        </div>
        
        <div className="bg-slate-800/40 border border-slate-700/50 rounded-xl p-6">
          <p className="text-slate-300 font-medium text-lg mb-6 text-center">"Before changing the code, predict what should happen if <code className="text-slate-400 bg-slate-900 px-1 rounded">age</code> becomes a number."</p>
          
          <div className="flex flex-col items-center justify-center space-y-3 font-mono text-lg mb-4">
            <div className="text-blue-400">"22"</div>
            <div className="text-slate-500 text-sm">↓</div>
            <div className="text-emerald-400">int(<span className="text-blue-400">"22"</span>)</div>
            <div className="text-slate-500 text-sm">↓</div>
            <div className="text-blue-400">22</div>
            <div className="text-slate-500 text-sm mt-4">Then:</div>
            <div className="text-white mt-2">22 + 1</div>
            <div className="text-slate-500 text-sm">↓</div>
            <div className="text-amber-400 font-bold text-2xl animate-pulse">?</div>
          </div>
          
          <div className="flex gap-4">
            <button 
              onClick={() => { setPredictSelection(23); setPredictAnswered(true); }}
              className={`flex-1 p-4 rounded-lg border font-mono text-xl transition-all ${predictSelection === 23 ? 'bg-emerald-900/20 border-emerald-500/50 text-emerald-400' : 'bg-slate-900 border-slate-700 text-slate-300 hover:border-amber-500/50 hover:text-amber-400'}`}
            >
              [ 23 ]
            </button>
            <button 
              onClick={() => { setPredictSelection(221); }}
              className={`flex-1 p-4 rounded-lg border font-mono text-xl transition-all ${predictSelection === 221 ? 'bg-rose-900/20 border-rose-500/50 text-rose-400' : 'bg-slate-900 border-slate-700 text-slate-300 hover:border-amber-500/50'}`}
            >
              [ 221 ]
            </button>
            <button 
              onClick={() => { setPredictSelection(0); }}
              className={`flex-1 p-4 rounded-lg border font-mono text-xl transition-all ${predictSelection === 0 ? 'bg-rose-900/20 border-rose-500/50 text-rose-400' : 'bg-slate-900 border-slate-700 text-slate-300 hover:border-amber-500/50'}`}
            >
              [ TypeError ]
            </button>
          </div>
          
          {predictAnswered && predictSelection === 23 && stage === 5 && (
            <div className="mt-8 text-center">
              <button 
                onClick={() => advanceStage(6)}
                className="w-full py-4 bg-purple-600 hover:bg-purple-500 text-white rounded-lg font-bold tracking-widest uppercase transition-colors shadow-[0_0_15px_rgba(168,85,247,0.4)]"
              >
                Change One Thing
              </button>
            </div>
          )}
        </div>
      </div>

      {/* STAGE 06: CHANGE ONE THING */}
      <div className={`transition-all duration-500 ${stage >= 6 ? 'opacity-100' : 'opacity-20 pointer-events-none blur-sm'}`}>
        <div className="flex items-center gap-3 mb-4">
          <div className="bg-purple-500/20 text-purple-400 font-mono text-xs px-2 py-1 rounded">06</div>
          <h3 className="text-lg font-bold text-slate-200 uppercase tracking-wide">Change One Thing</h3>
        </div>
        
        <div className="bg-slate-800/40 border border-slate-700/50 rounded-xl p-6">
          <div className="bg-[#1E1E1E] rounded-lg overflow-hidden font-mono text-sm border border-slate-700 mb-6">
            <div className="flex items-center px-4 py-2 bg-slate-800/80 border-b border-slate-700">
              <div className="text-xs text-slate-400">day2_debug.py</div>
            </div>
            <div className="p-4 space-y-1">
              <div className="text-rose-400/80 line-through decoration-rose-500/50 flex items-center bg-rose-500/5 px-2 -mx-2">
                <span className="w-6 text-rose-500/50">-</span>
                <span><span className="text-[#9CDCFE]">age</span> = <span className="text-[#DCDCAA]">input</span>(<span className="text-[#CE9178]">"Age: "</span>)</span>
              </div>
              <div className="text-emerald-400 flex items-center bg-emerald-500/10 px-2 -mx-2 relative group">
                <span className="w-6 text-emerald-500/50">+</span>
                <span><span className="text-[#9CDCFE]">age</span> = <span className="bg-emerald-500/20 rounded px-1 text-[#4EC9B0]">int</span>(<span className="text-[#DCDCAA]">input</span>(<span className="text-[#CE9178]">"Age: "</span>))</span>
                <div className="absolute right-4 top-1/2 -translate-y-1/2 bg-purple-500 text-white text-xs px-2 py-1 rounded uppercase tracking-wider font-sans font-bold">One Change</div>
              </div>
            </div>
          </div>
          
          <p className="text-slate-300 text-center text-lg italic">
            "We are changing only the type boundary. We are not rewriting the program."
          </p>
          
          {stage === 6 && (
            <button 
              onClick={() => advanceStage(7)}
              className="mt-6 w-full py-3 bg-purple-600 hover:bg-purple-500 text-white rounded-lg font-medium tracking-wide transition-colors"
            >
              Next
            </button>
          )}
        </div>
      </div>

      {/* STAGE 07: RETEST */}
      <div className={`transition-all duration-500 ${stage >= 7 ? 'opacity-100' : 'opacity-20 pointer-events-none blur-sm'}`}>
        <div className="flex items-center gap-3 mb-4">
          <div className="bg-purple-500/20 text-purple-400 font-mono text-xs px-2 py-1 rounded">07</div>
          <h3 className="text-lg font-bold text-slate-200 uppercase tracking-wide">Retest</h3>
        </div>
        
        <div className="bg-slate-800/40 border border-slate-700/50 rounded-xl p-6">
          <div className="border border-slate-700 bg-black p-4 font-mono text-sm rounded-lg mb-6 shadow-inner">
            <div className="text-slate-400">$ python day2_debug.py</div>
            <div className="text-slate-300 mt-1">Age: <span className="text-white">22</span></div>
            <div className="text-emerald-400 mt-2">23</div>
          </div>
          
          <div className="flex items-center justify-center gap-2 text-emerald-400 mb-4 font-bold tracking-widest uppercase">
            <CheckCircle className="w-5 h-5" /> Program Runs
          </div>
          
          <div className="flex justify-center gap-12 font-mono text-lg">
            <div className="text-center">
              <div className="text-slate-500 uppercase text-xs mb-2">Expected</div>
              <div className="text-2xl text-slate-200">23</div>
            </div>
            <div className="text-center border-l border-slate-700 pl-12">
              <div className="text-slate-500 uppercase text-xs mb-2">Actual</div>
              <div className="text-2xl text-emerald-400">23</div>
            </div>
          </div>
          
          {stage === 7 && (
            <button 
              onClick={() => advanceStage(8)}
              className="mt-8 w-full py-3 bg-purple-600 hover:bg-purple-500 text-white rounded-lg font-medium tracking-wide transition-colors"
            >
              Next
            </button>
          )}
        </div>
      </div>

      {/* STAGE 08: COMPARE */}
      <div className={`transition-all duration-500 ${stage >= 8 ? 'opacity-100' : 'opacity-20 pointer-events-none blur-sm'}`}>
        <div className="flex items-center gap-3 mb-4">
          <div className="bg-purple-500/20 text-purple-400 font-mono text-xs px-2 py-1 rounded">08</div>
          <h3 className="text-lg font-bold text-slate-200 uppercase tracking-wide">Compare</h3>
        </div>
        
        <div className="bg-slate-800/40 border border-slate-700/50 rounded-xl p-6">
          <div className="grid grid-cols-2 gap-6 relative">
            <div className="absolute left-1/2 top-0 bottom-0 w-px bg-slate-700/50 -translate-x-1/2"></div>
            
            <div className="bg-rose-900/10 border border-rose-900/30 rounded-lg p-5">
              <h4 className="text-rose-400 font-bold uppercase tracking-wider text-sm mb-4 text-center">Before</h4>
              <div className="space-y-4">
                <div className="bg-slate-900 border border-slate-700 p-3 rounded text-center">
                  <div className="font-mono text-slate-400 mb-1">age</div>
                  <div className="font-mono text-blue-400">"22"</div>
                  <div className="font-mono text-cyan-400 text-sm mt-1">str</div>
                </div>
                <div className="text-center">
                  <div className="text-xs text-slate-500 uppercase font-mono mb-1">operation:</div>
                  <div className="font-mono text-slate-300">"22" + 1</div>
                </div>
                <div className="text-center">
                  <div className="text-xs text-slate-500 uppercase font-mono mb-1">result:</div>
                  <div className="font-mono text-rose-400 bg-rose-900/30 inline-block px-2 py-1 rounded">TypeError</div>
                </div>
              </div>
            </div>
            
            <div className="bg-emerald-900/10 border border-emerald-900/30 rounded-lg p-5">
              <h4 className="text-emerald-400 font-bold uppercase tracking-wider text-sm mb-4 text-center">After</h4>
              <div className="space-y-4">
                <div className="bg-slate-900 border border-emerald-900/50 p-3 rounded text-center shadow-[0_0_15px_rgba(16,185,129,0.1)]">
                  <div className="font-mono text-slate-400 mb-1">age</div>
                  <div className="font-mono text-blue-400">22</div>
                  <div className="font-mono text-cyan-400 text-sm mt-1">int</div>
                </div>
                <div className="text-center">
                  <div className="text-xs text-slate-500 uppercase font-mono mb-1">operation:</div>
                  <div className="font-mono text-slate-300">22 + 1</div>
                </div>
                <div className="text-center">
                  <div className="text-xs text-slate-500 uppercase font-mono mb-1">result:</div>
                  <div className="font-mono text-emerald-400 bg-emerald-900/30 inline-block px-2 py-1 rounded">23</div>
                </div>
              </div>
            </div>
          </div>
          
          {stage === 8 && (
            <button 
              onClick={() => advanceStage(9)}
              className="mt-8 w-full py-3 bg-purple-600 hover:bg-purple-500 text-white rounded-lg font-medium tracking-wide transition-colors"
            >
              Next
            </button>
          )}
        </div>
      </div>

      {/* STAGE 09: VERIFY */}
      <div className={`transition-all duration-500 ${stage >= 9 ? 'opacity-100' : 'opacity-20 pointer-events-none blur-sm'}`}>
        <div className="flex items-center gap-3 mb-4">
          <div className="bg-purple-500/20 text-purple-400 font-mono text-xs px-2 py-1 rounded">09</div>
          <h3 className="text-lg font-bold text-slate-200 uppercase tracking-wide">Verify With More Inputs</h3>
        </div>
        
        <div className="bg-slate-800/40 border border-slate-700/50 rounded-xl p-6">
          <p className="text-slate-300 font-medium mb-6 text-center">Do NOT declare the fix correct after only testing <code className="bg-slate-900 text-slate-400 px-1 rounded">22</code>.</p>
          
          <div className="grid grid-cols-5 gap-3">
            {testResults.map((tr, index) => (
              <button
                key={index}
                onClick={() => handleTestRun(index)}
                disabled={tr.pass}
                className={`p-4 rounded-lg border flex flex-col items-center justify-center gap-2 font-mono transition-all ${
                  tr.pass 
                    ? 'bg-emerald-900/20 border-emerald-500/30' 
                    : 'bg-slate-900 border-slate-700 hover:border-purple-500 hover:bg-slate-800 cursor-pointer'
                }`}
              >
                <div className="text-slate-400 text-lg">[{tr.input}]</div>
                {tr.pass ? (
                  <div className="text-emerald-400 flex items-center gap-1"><span className="text-xs text-slate-500">→</span> {tr.actual} <CheckCircle className="w-3 h-3 ml-1" /></div>
                ) : (
                  <div className="text-purple-400 text-sm flex items-center gap-1"><Play className="w-3 h-3" /> Test</div>
                )}
              </button>
            ))}
          </div>
          
          <p className="text-slate-500 text-sm text-center mt-6 italic">This teaches that verification requires more than one example.</p>
          
          {testsRun === 5 && stage === 9 && (
            <button 
              onClick={() => advanceStage(10)}
              className="mt-6 w-full py-4 bg-emerald-600 hover:bg-emerald-500 text-white rounded-lg font-bold tracking-widest uppercase transition-colors shadow-[0_0_15px_rgba(16,185,129,0.4)]"
            >
              Verify Fix Complete
            </button>
          )}
        </div>
      </div>

      {/* STAGE 10: COMPLETION / CHECKLIST / FINAL MODELS */}
      <div className={`transition-all duration-1000 ${stage >= 10 ? 'opacity-100' : 'hidden'}`}>
        
        {/* CHECKLIST */}
        <div className="bg-slate-800/40 border border-slate-700/50 rounded-xl p-8 mb-4 relative overflow-hidden">
          <div className="absolute top-0 right-0 p-4 opacity-10">
            <ListChecks className="w-32 h-32 text-emerald-400" />
          </div>
          <h3 className="text-2xl font-bold text-white mb-6 flex items-center gap-3 relative z-10">
            <CheckCircle className="text-emerald-400 w-8 h-8" />
            FINAL DEBUGGING CHECKLIST
          </h3>
          
          <div className="grid grid-cols-2 gap-4 relative z-10">
            {checklistItems.map((item, idx) => (
              <div key={idx} className="flex items-center gap-3 bg-emerald-900/10 border border-emerald-900/30 p-3 rounded-lg text-emerald-200">
                <CheckCircle className="w-5 h-5 text-emerald-400 flex-shrink-0" />
                <span className="font-medium">{item}</span>
              </div>
            ))}
          </div>
          
          <div className="mt-12 text-center relative z-10">
            <div className="inline-flex items-center justify-center flex-col gap-2 bg-black/30 p-6 rounded-2xl border border-slate-700">
              <div className="text-slate-400 uppercase tracking-widest text-sm mb-2 font-bold">This is not a python trick</div>
              <div className="text-3xl font-black text-transparent bg-clip-text bg-gradient-to-r from-purple-400 to-emerald-400 uppercase tracking-wide">
                This is an engineering habit
              </div>
            </div>
          </div>
        </div>

        {/* WHY THIS MATTERS */}
        <div className="bg-slate-900 border border-slate-800 rounded-xl p-8 mb-4">
          <h3 className="text-lg font-bold text-slate-100 mb-6 flex items-center gap-2">
            <Scale className="w-5 h-5 text-purple-400" /> Why This Matters
          </h3>
          <p className="text-slate-300 italic mb-4">"Imagine a program with 1,000 lines of code. If something breaks:"</p>
          
          <div className="grid grid-cols-2 gap-8">
            <div className="border border-rose-900/30 bg-rose-900/5 rounded-xl p-6">
              <h4 className="text-rose-400 font-bold uppercase tracking-wide mb-4 text-center">Bad</h4>
              <div className="flex flex-col items-center text-sm font-mono space-y-2 text-slate-300 text-center">
                <div>Change random code</div>
                <div className="text-slate-600">↓</div>
                <div>Run</div>
                <div className="text-slate-600">↓</div>
                <div className="text-rose-400">Still broken</div>
                <div className="text-slate-600">↓</div>
                <div>Change something else</div>
                <div className="text-slate-600">↓</div>
                <div>Run</div>
                <div className="text-slate-600">↓</div>
                <div className="text-emerald-400/50">Something works</div>
                <div className="text-slate-600">↓</div>
                <div className="text-rose-400 font-bold">Don't know why</div>
              </div>
            </div>
            
            <div className="border border-emerald-900/30 bg-emerald-900/5 rounded-xl p-6 relative overflow-hidden">
              <div className="absolute top-0 right-0 bg-emerald-500 text-white text-[10px] font-bold px-2 py-1 uppercase rounded-bl-lg tracking-wider">Day 2 Goal</div>
              <h4 className="text-emerald-400 font-bold uppercase tracking-wide mb-4 text-center">Good</h4>
              <div className="flex flex-col items-center text-sm font-mono space-y-2 text-slate-300 text-center">
                <div className="text-emerald-300">Observe</div>
                <div className="text-slate-600">↓</div>
                <div className="text-emerald-300">Inspect</div>
                <div className="text-slate-600">↓</div>
                <div className="text-emerald-300">Hypothesize</div>
                <div className="text-slate-600">↓</div>
                <div className="text-emerald-300">Make one change</div>
                <div className="text-slate-600">↓</div>
                <div className="text-emerald-300">Test</div>
                <div className="text-slate-600">↓</div>
                <div className="text-emerald-400 font-bold">Know exactly what changed</div>
              </div>
            </div>
          </div>
        </div>

        {/* MINI CHALLENGE 1 */}
        <div className="bg-slate-800/40 border border-slate-700/50 rounded-xl p-8 mb-4">
          <h3 className="text-lg font-bold text-slate-100 mb-6 flex items-center gap-2">
            <Microscope className="w-5 h-5 text-amber-400" /> Final Mini Debugging Challenge
          </h3>
          
          <div className="bg-black border border-slate-700 rounded-lg p-4 font-mono text-sm mb-6 flex gap-8">
            <div className="text-slate-300 flex-1">
              <div><span className="text-slate-400">price</span> = <span className="text-emerald-400">input</span>(<span className="text-amber-300">"Price: "</span>)</div>
              <div><span className="text-slate-400">quantity</span> = <span className="text-blue-400">3</span></div>
              <div className="mt-2"><span className="text-slate-400">total</span> = <span className="text-slate-400">price</span> * <span className="text-slate-400">quantity</span></div>
              <div className="mt-2"><span className="text-emerald-400">print</span>(<span className="text-slate-400">total</span>)</div>
            </div>
            <div className="border-l border-slate-800 pl-8 flex-1">
              <div className="text-slate-500 mb-2">// User enters 10</div>
              <div className="text-slate-400">$ python program.py</div>
              <div className="text-rose-400 mt-2 font-bold tracking-widest text-lg">101010</div>
            </div>
          </div>
          
          <p className="text-lg font-medium text-white mb-4 text-center">What should you inspect FIRST?</p>
          
          {!miniChallenge1Answered ? (
            <div className="grid grid-cols-2 gap-4">
              <button className="p-4 rounded-lg border border-slate-700 bg-slate-800 hover:bg-slate-700 text-left text-slate-300 transition-colors">A. Rewrite the program.</button>
              <button 
                onClick={() => setMiniChallenge1Answered(true)} 
                className="p-4 rounded-lg border border-slate-700 bg-slate-800 hover:border-emerald-500/50 hover:bg-emerald-900/10 text-left text-slate-300 transition-all"
              >
                B. Inspect the value and type of <code className="font-mono bg-black px-1 rounded">price</code>.
              </button>
              <button className="p-4 rounded-lg border border-slate-700 bg-slate-800 hover:bg-slate-700 text-left text-slate-300 transition-colors">C. Change <code className="font-mono bg-black px-1 rounded">*</code> to <code className="font-mono bg-black px-1 rounded">+</code>.</button>
              <button className="p-4 rounded-lg border border-slate-700 bg-slate-800 hover:bg-slate-700 text-left text-slate-300 transition-colors">D. Change <code className="font-mono bg-black px-1 rounded">quantity</code>.</button>
            </div>
          ) : (
            <div className="space-y-6">
              <div className="p-4 rounded-lg border border-emerald-500/30 bg-emerald-900/20 text-emerald-300 flex items-center justify-between">
                <span className="font-medium">B. Inspect the value and type of `price`.</span>
                <CheckCircle className="w-6 h-6" />
              </div>
              
              <div className="bg-slate-900 border border-slate-700 rounded-lg p-6 grid grid-cols-3 gap-4 text-center items-center">
                <div>
                  <div className="text-slate-500 font-mono text-xs uppercase mb-2">price</div>
                  <div className="text-blue-400 font-mono text-xl">"10"</div>
                  <div className="text-cyan-400 font-mono text-sm mt-1">str</div>
                </div>
                <div>
                  <div className="text-slate-500 font-mono text-xs uppercase mb-2">operation</div>
                  <div className="text-slate-300 font-mono">"10" * 3</div>
                  <div className="text-emerald-500 font-mono text-xs mt-2 italic">String Repetition</div>
                </div>
                <div>
                  <div className="text-slate-500 font-mono text-xs uppercase mb-2">result</div>
                  <div className="text-rose-400 font-mono text-xl tracking-widest">"101010"</div>
                </div>
              </div>
              
              <div className="text-center p-4 bg-purple-900/10 border border-purple-500/20 rounded-lg">
                <div className="text-slate-400 text-sm mb-1 uppercase tracking-wider font-bold">Smallest Useful Change</div>
                <div className="text-purple-300 font-mono">Convert the input to a numeric value.</div>
              </div>
            </div>
          )}
        </div>

        {/* MINI CHALLENGE 2: SORTING */}
        <div className="bg-slate-800/40 border border-slate-700/50 rounded-xl p-8 mb-4">
          <h3 className="text-lg font-bold text-slate-100 mb-6 flex items-center gap-2">
            <ListChecks className="w-5 h-5 text-blue-400" /> Second Final Challenge
          </h3>
          
          <div className="bg-black border border-slate-700 rounded-lg p-4 font-mono text-sm mb-6 max-w-md mx-auto text-center">
            <div><span className="text-slate-400">score</span> = <span className="text-emerald-400">input</span>(<span className="text-amber-300">"Score: "</span>)</div>
            <div><span className="text-slate-400">bonus</span> = <span className="text-blue-400">5</span></div>
            <div className="mt-2"><span className="text-slate-400">final_score</span> = <span className="text-slate-400">score</span> + <span className="text-slate-400">bonus</span></div>
            <div className="text-rose-400 mt-4 border-t border-slate-800 pt-2 uppercase text-xs font-bold tracking-widest">Program Fails</div>
          </div>
          
          <p className="text-lg font-medium text-white mb-6 text-center">The program fails. What is your exact debugging sequence?</p>
          
          <div className="max-w-xl mx-auto space-y-2">
            {sortItems.map((item, index) => {
              const isCorrectPosition = sortCorrect || (item === correctSortOrder[index]);
              return (
                <div 
                  key={item} 
                  className={`flex items-center gap-4 p-3 rounded-lg border transition-all ${
                    sortCorrect ? 'bg-emerald-900/20 border-emerald-500/50 text-emerald-300' :
                    'bg-slate-800 border-slate-700 text-slate-300'
                  }`}
                >
                  <div className="font-mono text-xs text-slate-500 w-6 text-right">{index + 1}.</div>
                  <div className="flex-1 font-medium">{item}</div>
                  
                  {!sortCorrect && (
                    <div className="flex flex-col gap-1">
                      <button 
                        onClick={() => handleSortItemClick(index, -1)}
                        disabled={index === 0}
                        className="text-slate-500 hover:text-white disabled:opacity-30 p-1"
                      >
                        ▲
                      </button>
                      <button 
                        onClick={() => handleSortItemClick(index, 1)}
                        disabled={index === sortItems.length - 1}
                        className="text-slate-500 hover:text-white disabled:opacity-30 p-1"
                      >
                        ▼
                      </button>
                    </div>
                  )}
                  {sortCorrect && <CheckCircle className="w-5 h-5 text-emerald-400" />}
                </div>
              );
            })}
          </div>
        </div>

        {/* DAY 2 MENTAL MODEL */}
        <div className="bg-slate-900 border border-purple-500/30 rounded-xl p-8 mb-12 shadow-[0_0_30px_rgba(168,85,247,0.1)] relative overflow-hidden">
          <div className="absolute top-0 right-0 w-64 h-64 bg-purple-500/5 rounded-full blur-3xl"></div>
          
          <h3 className="text-2xl font-bold text-center text-white mb-12 uppercase tracking-widest">Day 2 Mental Model</h3>
          
          <div className="flex justify-center mb-16">
            <div className="flex items-center justify-center gap-4 font-mono text-sm max-w-4xl w-full">
              {/* Node 1 */}
              <div className="flex flex-col items-center">
                <div className="text-slate-500 text-xs mb-2 uppercase">User Input</div>
                <div className="bg-slate-800 border border-slate-600 px-4 py-2 rounded text-blue-300">"22"</div>
              </div>
              
              <div className="h-px bg-slate-700 w-8"></div>
              
              {/* Node 2 */}
              <div className="flex flex-col items-center">
                <div className="text-slate-500 text-xs mb-2 uppercase">Value / Type</div>
                <div className="bg-slate-800 border border-slate-600 px-4 py-2 rounded text-center">
                  <span className="text-blue-300">"22"</span> <span className="text-cyan-400 ml-2">str</span>
                </div>
              </div>
              
              <div className="h-px bg-slate-700 w-8"></div>
              
              {/* Node 3 */}
              <div className="flex flex-col items-center">
                <div className="text-slate-500 text-xs mb-2 uppercase">Conversion</div>
                <div className="bg-purple-900/30 border border-purple-500/50 px-4 py-2 rounded text-purple-300">int("22")</div>
              </div>
              
              <div className="h-px bg-slate-700 w-8"></div>
              
              {/* Node 4 */}
              <div className="flex flex-col items-center">
                <div className="text-slate-500 text-xs mb-2 uppercase">Value / Type</div>
                <div className="bg-slate-800 border border-slate-600 px-4 py-2 rounded text-center">
                  <span className="text-blue-300">22</span> <span className="text-cyan-400 ml-2">int</span>
                </div>
              </div>
              
              <div className="h-px bg-slate-700 w-8"></div>
              
              {/* Node 5 */}
              <div className="flex flex-col items-center">
                <div className="text-slate-500 text-xs mb-2 uppercase">Operation</div>
                <div className="bg-slate-800 border border-slate-600 px-4 py-2 rounded text-slate-300">22 + 1</div>
              </div>
              
              <div className="h-px bg-slate-700 w-8 relative">
                <div className="absolute right-0 -top-1 border-y-4 border-y-transparent border-l-[6px] border-l-slate-700"></div>
              </div>
              
              {/* Node 6 */}
              <div className="flex flex-col items-center">
                <div className="text-emerald-500/80 text-xs mb-2 uppercase font-bold">Result</div>
                <div className="bg-emerald-900/20 border border-emerald-500/50 px-4 py-2 rounded text-emerald-400 font-bold text-lg">23</div>
              </div>
            </div>
          </div>
          
          <div className="border-t border-slate-800 pt-8 mt-8">
            <h4 className="text-center text-slate-400 text-sm uppercase tracking-widest font-bold mb-6">If Something Goes Wrong:</h4>
            <div className="flex justify-center items-center gap-3 text-sm font-mono flex-wrap">
              <span className="bg-purple-900/20 text-purple-300 px-3 py-1 rounded border border-purple-500/20">Observe</span>
              <span className="text-slate-600">→</span>
              <span className="bg-purple-900/20 text-purple-300 px-3 py-1 rounded border border-purple-500/20">Inspect</span>
              <span className="text-slate-600">→</span>
              <span className="bg-amber-900/20 text-amber-300 px-3 py-1 rounded border border-amber-500/20">Predict</span>
              <span className="text-slate-600">→</span>
              <span className="bg-purple-900/20 text-purple-300 px-3 py-1 rounded border border-purple-500/20">Change One Thing</span>
              <span className="text-slate-600">→</span>
              <span className="bg-purple-900/20 text-purple-300 px-3 py-1 rounded border border-purple-500/20">Test</span>
              <span className="text-slate-600">→</span>
              <span className="bg-purple-900/20 text-purple-300 px-3 py-1 rounded border border-purple-500/20">Compare</span>
              <span className="text-slate-600">→</span>
              <span className="bg-emerald-900/20 text-emerald-300 px-3 py-1 rounded border border-emerald-500/20">Verify</span>
            </div>
          </div>
        </div>

        {/* UNDERSTANDING CHECK */}
        {completionStatus === 'none' && (
          <div className="border-2 border-slate-700 bg-slate-800/50 rounded-xl p-8 text-center max-w-2xl mx-auto">
            <h3 className="text-2xl font-bold text-white mb-4">DID YOU UNDERSTAND THE DEBUGGING LOOP?</h3>
            <div className="flex gap-4">
              <button 
                onClick={() => setCompletionStatus('understood')}
                className="flex-1 py-4 bg-emerald-600 hover:bg-emerald-500 text-white rounded-lg font-bold tracking-widest uppercase transition-colors flex items-center justify-center gap-2"
              >
                <CheckCircle className="w-5 h-5" /> I Understand
              </button>
              <button 
                onClick={() => setCompletionStatus('review')}
                className="flex-1 py-4 bg-slate-700 hover:bg-slate-600 text-white rounded-lg font-bold tracking-widest uppercase transition-colors flex items-center justify-center gap-2"
              >
                ↻ I Need To Review
              </button>
            </div>
          </div>
        )}
        
        {completionStatus === 'review' && (
          <div className="border-2 border-amber-500/30 bg-amber-900/10 rounded-xl p-8 text-center max-w-2xl mx-auto">
            <h3 className="text-lg font-bold text-amber-400 mb-6 uppercase tracking-wide">Review Recommended</h3>
            <p className="text-amber-200/80 mb-6">Don't worry. This takes practice. Please review the core flow:</p>
            <div className="font-mono text-lg text-slate-300 bg-slate-900 border border-slate-800 p-4 rounded-lg inline-block">
              Value → Type → Operation → Input → Conversion
            </div>
            <div className="mt-8">
              <button 
                onClick={() => setCompletionStatus('understood')}
                className="px-8 py-3 bg-slate-700 hover:bg-slate-600 text-white rounded-lg font-medium transition-colors"
              >
                I've reviewed it, let's continue
              </button>
            </div>
          </div>
        )}
        
        {completionStatus === 'understood' && (
          <div className="border border-emerald-500/50 bg-[#0A1A14] rounded-xl p-10 text-center shadow-[0_0_50px_rgba(16,185,129,0.15)] relative overflow-hidden">
            <div className="absolute top-0 right-0 bg-emerald-500 text-white font-bold px-4 py-1 rounded-bl-xl tracking-widest text-sm">DAY 2 COMPLETE</div>
            
            <h2 className="text-3xl font-black text-transparent bg-clip-text bg-gradient-to-r from-emerald-400 to-cyan-400 uppercase tracking-widest mb-10 pt-4">
              Mission Accomplished
            </h2>
            
            <p className="text-slate-400 mb-4 uppercase tracking-widest font-bold">You can now:</p>
            
            <div className="grid grid-cols-2 gap-x-8 gap-y-4 text-left max-w-lg mx-auto mb-12">
              <div className="flex items-center gap-3 text-emerald-300"><CheckCircle className="w-5 h-5 flex-shrink-0" /> Read unexpected results</div>
              <div className="flex items-center gap-3 text-emerald-300"><CheckCircle className="w-5 h-5 flex-shrink-0" /> Convert input deliberately</div>
              <div className="flex items-center gap-3 text-emerald-300"><CheckCircle className="w-5 h-5 flex-shrink-0" /> Inspect Python values</div>
              <div className="flex items-center gap-3 text-emerald-300"><CheckCircle className="w-5 h-5 flex-shrink-0" /> Form debugging hypotheses</div>
              <div className="flex items-center gap-3 text-emerald-300"><CheckCircle className="w-5 h-5 flex-shrink-0" /> Inspect types</div>
              <div className="flex items-center gap-3 text-emerald-300"><CheckCircle className="w-5 h-5 flex-shrink-0" /> Change one thing</div>
              <div className="flex items-center gap-3 text-emerald-300"><CheckCircle className="w-5 h-5 flex-shrink-0" /> Understand basic operations</div>
              <div className="flex items-center gap-3 text-emerald-300"><CheckCircle className="w-5 h-5 flex-shrink-0" /> Retest & Compare</div>
              <div className="flex items-center gap-3 text-emerald-300"><CheckCircle className="w-5 h-5 flex-shrink-0" /> Understand input boundaries</div>
              <div className="flex items-center gap-3 text-emerald-300"><CheckCircle className="w-5 h-5 flex-shrink-0" /> Verify a fix</div>
            </div>
            
            <div className="border-t border-emerald-900/50 pt-8">
              <div className="text-emerald-500 font-bold uppercase tracking-widest text-sm mb-4">Next</div>
              <div className="text-3xl font-black text-white">DAY 3</div>
            </div>
          </div>
        )}
      </div>
      
    </div>
  );
}
