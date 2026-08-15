import React, { useState, useEffect } from 'react';
import { motion, AnimatePresence } from 'framer-motion';
import { 
  Play, ArrowRight, ArrowDown, CheckCircle2, XCircle, 
  Terminal as TerminalIcon, HelpCircle, Box, Code, AlertTriangle, Check
} from 'lucide-react';

const COLORS = {
  blue: '#3b82f6', // user input
  purple: '#a855f7', // text / str
  amber: '#f59e0b', // conversion boundary
  green: '#10b981', // numeric value / int / success
  cyan: '#06b6d4', // program / logic
  red: '#f43f5e', // error
  bg: '#09090b',
  panel: '#18181b',
  text: '#f8fafc',
  subtext: '#94a3b8',
  border: '#27272a',
};

// Reusable Components
const SectionTitle = ({ children, badge }: { children: React.ReactNode, badge?: string }) => (
  <div className="my-16">
    {badge && (
      <span className="inline-block bg-amber-500/10 text-amber-500 border border-amber-500/30 px-3 py-1 rounded text-xs font-bold tracking-widest uppercase mb-4">
        {badge}
      </span>
    )}
    <h2 className="text-3xl font-extrabold text-white tracking-tight">
      {children}
    </h2>
  </div>
);

const Terminal = ({ title, children, glowColor }: { title: string, children: React.ReactNode, glowColor?: string }) => (
  <div className="bg-black rounded-xl border border-gray-800 overflow-hidden w-full shadow-2xl transition-all duration-300" style={{ borderColor: glowColor || '#27272a', boxShadow: glowColor ? `0 0 20px ${glowColor}20` : 'none' }}>
    <div className="bg-gray-900/80 px-4 py-2 flex items-center gap-2 border-b border-gray-800 text-gray-400 text-xs font-mono">
      <TerminalIcon size={14} /> {title}
    </div>
    <div className="p-6 font-mono text-lg text-gray-200 leading-relaxed">
      {children}
    </div>
  </div>
);

const Editor = ({ code, highlightLines = [] }: { code: string, highlightLines?: number[] }) => {
  const lines = code.split('\n');
  return (
    <div className="bg-[#1e1e1e] rounded-xl border border-gray-800 overflow-hidden w-full">
      <div className="bg-[#2d2d2d] px-4 py-2 flex items-center justify-between border-b border-gray-800">
        <div className="flex items-center gap-2">
          <div className="flex gap-1.5">
            <div className="w-3 h-3 rounded-full bg-red-500"></div>
            <div className="w-3 h-3 rounded-full bg-amber-500"></div>
            <div className="w-3 h-3 rounded-full bg-green-500"></div>
          </div>
          <span className="ml-2 text-gray-400 text-xs font-mono">numeric_input.py</span>
        </div>
        <div className="flex gap-2">
          <button className="flex items-center gap-1 text-xs text-gray-400 hover:text-white px-2 py-1 rounded bg-white/5"><Code size={12}/> Copy Code</button>
        </div>
      </div>
      <div className="p-4 font-mono text-sm leading-relaxed overflow-x-auto">
        {lines.map((line, i) => (
          <div key={i} className={`px-2 ${highlightLines.includes(i) ? 'bg-amber-500/20 border-l-2 border-amber-500' : 'border-l-2 border-transparent'}`}>
            <span className="text-gray-600 mr-4 select-none">{i + 1}</span>
            <span className="text-gray-300" dangerouslySetInnerHTML={{ __html: line }}></span>
          </div>
        ))}
      </div>
    </div>
  );
};

const TypeWriter = ({ text, onComplete }: { text: string, onComplete?: () => void }) => {
  const [displayed, setDisplayed] = useState('');
  useEffect(() => {
    let i = 0;
    const interval = setInterval(() => {
      setDisplayed(text.slice(0, i + 1));
      i++;
      if (i >= text.length) {
        clearInterval(interval);
        if (onComplete) onComplete();
      }
    }, 100);
    return () => clearInterval(interval);
  }, [text]);
  return <span>{displayed}</span>;
};

// Main Component
export default function SafeNumericInputExperiment() {
  // Live Terminal State
  const [termState, setTermState] = useState<'idle' | 'typing' | 'running' | 'done'>('idle');
  const [termInput, setTermInput] = useState('');

  // Step-by-Step State
  const [stepIndex, setStepIndex] = useState(0);

  // Matrix Test Lab State
  const [matrixInput, setMatrixInput] = useState('');
  const [predictValue, setPredictValue] = useState('');
  const [predictType, setPredictType] = useState('');
  const [predictStatus, setPredictStatus] = useState<'success'|'failure'|null>(null);
  const [matrixResult, setMatrixResult] = useState<{value:string, type:string, status:'success'|'failure', error?:string} | null>(null);
  const [history, setHistory] = useState<{input:string, result:any}[]>([]);

  // Challenges State
  const [chal1, setChal1] = useState<string|null>(null);
  const [chal2, setChal2] = useState<string|null>(null);

  const handleRunTerminal = () => {
    if (!termInput) return;
    setTermState('typing');
    setTimeout(() => {
      setTermState('done');
    }, 1000);
  };

  const handleRunMatrix = (input: string) => {
    setMatrixInput(input);
    setMatrixResult(null);
    setPredictValue('');
    setPredictType('');
    setPredictStatus(null);
  };

  const checkMatrixPrediction = () => {
    let result;
    const isNum = /^-?\d+(\.\d+)?$/.test(matrixInput);
    if (!isNum) {
      result = { value: '—', type: '—', status: 'failure' as const, error: 'ValueError' };
    } else if (matrixInput.includes('.')) {
      result = { value: '—', type: '—', status: 'failure' as const, error: 'ValueError' };
    } else {
      result = { value: matrixInput, type: 'int', status: 'success' as const };
    }
    setMatrixResult(result);
    setHistory(prev => [...prev, { input: matrixInput, result }]);
  };

  return (
    <div className="flex flex-col max-w-5xl mx-auto pt-2 pb-12 text-gray-200">

      {/* 1. HERO */}
      <div style={{ textAlign: 'center', marginBottom: '24px', paddingTop: '10px', fontFamily: '"Inter", sans-serif' }}>
        <div className="text-[#94a3b8] text-sm font-extrabold tracking-widest mb-4 uppercase">
          SECTION 04
        </div>
        <h1 style={{ fontSize: '2.25rem', fontWeight: 900, letterSpacing: '-1.5px', marginTop: 0, marginBottom: '16px', color: '#f8fafc', lineHeight: 1.2, fontFamily: '"Inter", sans-serif' }}>
          Safe Numeric Input Experiment
        </h1>
        <p style={{ fontSize: '1.1rem', color: '#94a3b8', fontStyle: 'italic', maxWidth: '600px', margin: '0 auto', fontWeight: 500 }}>
          "When a user types something, Python receives <span className="text-purple-400 font-mono not-italic">str</span>. Deliberately convert it to a number before using it in arithmetic."
        </p>
      </div>

      {/* 2 & 20. IMPORTANT TERMINOLOGY & INPUT BOUNDARY */}
      <section className="mb-24">
        <SectionTitle badge="CONCEPT">Input Boundary</SectionTitle>
        <p className="text-lg text-gray-300 mb-10">
          “The moment user input enters your program, you should think of it as external text.”
        </p>

        <div className="bg-[#0b0c10] border border-gray-800 rounded-2xl p-12 flex flex-col items-center relative overflow-hidden shadow-2xl">
           <div className="absolute top-0 left-0 w-full h-1/2 bg-blue-500/5"></div>
           <div className="absolute bottom-0 left-0 w-full h-1/2 bg-cyan-500/5"></div>
           
           <div className="relative z-10 w-full flex flex-col items-center">
             <div className="text-blue-400 font-bold tracking-widest uppercase text-sm mb-6">User World</div>
             <div className="w-12 h-12 bg-blue-500/20 rounded-full flex items-center justify-center border border-blue-500/30 mb-4">
               <span className="text-blue-300 font-bold">User</span>
             </div>
             <div className="h-8 border-l border-dashed border-gray-600 mb-2"></div>
             <div className="text-gray-500 text-sm font-mono mb-2">keyboard</div>
             <div className="h-8 border-l border-dashed border-gray-600 mb-4"></div>
             <div className="font-mono text-2xl font-bold text-white bg-black px-4 py-2 rounded border border-gray-700 shadow-lg">"22"</div>
           </div>

           <div className="relative z-10 w-full my-12 flex items-center justify-center">
             <div className="absolute w-full border-t-2 border-dashed border-amber-500/60"></div>
             <div className="bg-[#0b0c10] px-6 py-2 border-2 border-amber-500 rounded-full flex flex-col items-center shadow-[0_0_20px_rgba(245,158,11,0.2)] relative z-20">
               <span className="text-amber-500 font-black tracking-widest uppercase text-sm">Input Boundary</span>
               <code className="text-white text-xs mt-1 bg-black px-2 py-0.5 rounded border border-gray-800">input()</code>
             </div>
           </div>

           <div className="relative z-10 w-full flex flex-col items-center">
             <div className="font-mono text-purple-400 font-bold bg-purple-500/10 px-3 py-1 rounded">str</div>
             <div className="h-8 border-l border-dashed border-gray-600 my-4"></div>
             <div className="font-mono text-amber-500 font-bold bg-amber-500/10 px-3 py-1 border border-amber-500/20 rounded">int()</div>
             <div className="h-8 border-l border-dashed border-gray-600 my-4"></div>
             <div className="font-mono text-3xl font-bold text-green-400 bg-black px-4 py-2 rounded border border-gray-700 shadow-lg">22</div>
             <div className="h-8 border-l border-dashed border-gray-600 my-4"></div>
             <div className="text-cyan-400 font-bold tracking-widest uppercase text-sm">Your Program</div>
           </div>
        </div>
      </section>

      {/* 3, 4, 5, 22, 23. REAL EDITOR, TERMINAL, STEP BY STEP */}
      <section className="mb-24">
        <SectionTitle badge="INTERACTIVE">Trace the Execution</SectionTitle>
        <p className="text-lg text-gray-300 mb-4">
          Run the code below and trace how data moves through the boundary.
        </p>

        <div className="grid grid-cols-1 md:grid-cols-2 gap-8">
          <div className="space-y-6">
            <Editor code={`<span style="color:#e2e8f0">age_text</span> = <span style="color:#3b82f6">input</span>(<span style="color:#10b981">"Age: "</span>)\n<span style="color:#e2e8f0">age</span> = <span style="color:#a855f7">int</span>(age_text)\n\n<span style="color:#3b82f6">print</span>(age)\n<span style="color:#3b82f6">print</span>(<span style="color:#a855f7">type</span>(age))`} highlightLines={stepIndex === 2 ? [0] : stepIndex === 3 ? [1] : stepIndex === 4 ? [3, 4] : []} />
            
            <div className="bg-black rounded-xl border border-gray-800 p-6">
              <div className="flex items-center justify-between mb-4">
                <div className="text-gray-400 font-mono text-sm flex items-center gap-2"><TerminalIcon size={16}/> Terminal</div>
                <div className="flex gap-2">
                  <button onClick={() => { setTermState('idle'); setStepIndex(0); setTermInput(''); }} className="text-xs bg-gray-800 hover:bg-gray-700 px-3 py-1.5 rounded font-bold text-white">Reset</button>
                </div>
              </div>
              <div className="font-mono text-lg text-gray-300 space-y-2">
                <div>$ python numeric_input.py</div>
                <div className="flex items-center gap-2">
                  <span>Age:</span>
                  {termState === 'idle' && stepIndex === 0 ? (
                    <input 
                      type="text" 
                      value={termInput}
                      onChange={e => setTermInput(e.target.value)}
                      className="bg-transparent outline-none border-b border-gray-700 focus:border-blue-500 w-32 text-white"
                      placeholder="e.g. 22"
                    />
                  ) : (
                    <span className="text-white">{termState === 'typing' ? <TypeWriter text={termInput} onComplete={() => setTermState('done')} /> : termInput}</span>
                  )}
                </div>
                {termState === 'done' && stepIndex === 0 && (
                   <div className="mt-4 flex gap-4">
                     <button onClick={() => setStepIndex(1)} className="bg-blue-600 hover:bg-blue-500 text-white font-bold px-4 py-2 rounded">Step Through</button>
                   </div>
                )}
                {stepIndex >= 4 && (
                  <motion.div initial={{opacity:0}} animate={{opacity:1}} className="text-green-400 mt-4">
                    <div>{termInput}</div>
                    <div>&lt;class 'int'&gt;</div>
                  </motion.div>
                )}
              </div>
            </div>
          </div>

          <div className="bg-gray-900 rounded-xl border border-gray-800 p-8 flex flex-col justify-center min-h-[400px]">
            {stepIndex === 0 ? (
               <div className="text-center text-gray-500 italic">Enter a number and click Step Through</div>
            ) : (
               <div className="space-y-6 w-full">
                 <div className="flex justify-between items-center mb-4 border-b border-gray-800 pb-4">
                   <h3 className="font-bold text-white">Data Journey</h3>
                   <button onClick={() => setStepIndex(Math.min(4, stepIndex + 1))} disabled={stepIndex >= 4} className="bg-white text-black px-4 py-1.5 rounded font-bold text-sm disabled:opacity-50">Next &rarr;</button>
                 </div>

                 <AnimatePresence mode="popLayout">
                   {stepIndex >= 1 && (
                     <motion.div initial={{opacity:0, y:10}} animate={{opacity:1, y:0}} className="flex justify-between items-center bg-blue-900/10 p-4 rounded-lg border border-blue-900/30">
                       <div className="text-blue-400 font-bold text-sm tracking-widest">USER INPUT</div>
                       <div className="font-mono text-xl text-white">{termInput}</div>
                     </motion.div>
                   )}
                   {stepIndex >= 2 && (
                     <motion.div initial={{opacity:0, y:10}} animate={{opacity:1, y:0}} className="flex justify-between items-center bg-purple-900/10 p-4 rounded-lg border border-purple-900/30">
                       <div className="text-purple-400 font-bold text-sm tracking-widest">RECEIVED AS</div>
                       <div className="flex items-center gap-3">
                         <div className="font-mono text-xl text-white">"{termInput}"</div>
                         <div className="bg-purple-500 text-black px-2 py-0.5 rounded text-xs font-bold">str</div>
                       </div>
                     </motion.div>
                   )}
                   {stepIndex >= 3 && (
                     <motion.div initial={{opacity:0, y:10}} animate={{opacity:1, y:0}} className="flex justify-between items-center bg-amber-900/10 p-4 rounded-lg border border-amber-900/30">
                       <div className="text-amber-500 font-bold text-sm tracking-widest">CONVERSION</div>
                       <div className="font-mono text-xl text-amber-400">int("{termInput}")</div>
                     </motion.div>
                   )}
                   {stepIndex >= 4 && (
                     <motion.div initial={{opacity:0, y:10}} animate={{opacity:1, y:0}} className="flex justify-between items-center bg-green-900/10 p-4 rounded-lg border border-green-900/30">
                       <div className="text-green-400 font-bold text-sm tracking-widest">RESULT</div>
                       <div className="flex items-center gap-3">
                         <div className="font-mono text-2xl text-green-400 font-bold">{termInput}</div>
                         <div className="bg-green-500 text-black px-2 py-0.5 rounded text-xs font-bold">int</div>
                       </div>
                     </motion.div>
                   )}
                 </AnimatePresence>
               </div>
            )}
          </div>
        </div>
      </section>

      {/* 6 & 15. WHY AGE_TEXT EXISTS / TWO VARIABLES */}
      <section className="mb-24">
        <SectionTitle badge="DEEP DIVE">The Two-Step Visualization</SectionTitle>
        <p className="text-lg text-gray-300 mb-4 max-w-3xl">
          We temporarily keep the user's text in one variable, then deliberately convert it and store the result in another. This connects variable naming with type transformation.
        </p>

        <div className="bg-gray-900 rounded-xl border border-gray-800 p-12">
           <div className="flex items-center justify-center gap-16 flex-col md:flex-row">
             <div className="bg-[#111] p-8 rounded-xl border border-gray-700 text-center w-64 shadow-xl">
               <div className="font-mono text-blue-400 text-lg mb-6 border-b border-gray-800 pb-2">age_text</div>
               <div className="space-y-4">
                 <div className="flex justify-between items-center">
                   <span className="text-gray-500 text-xs font-bold tracking-widest">VALUE</span>
                   <span className="font-mono text-white text-xl">"22"</span>
                 </div>
                 <div className="flex justify-between items-center">
                   <span className="text-gray-500 text-xs font-bold tracking-widest">TYPE</span>
                   <span className="bg-purple-500 text-black px-2 py-0.5 rounded text-xs font-bold font-mono">str</span>
                 </div>
               </div>
             </div>

             <div className="flex flex-col items-center">
               <div className="text-amber-500 font-bold tracking-widest uppercase mb-4 text-sm">Conversion</div>
               <div className="h-16 w-0.5 bg-amber-500/50 relative">
                 <div className="absolute bottom-0 left-1/2 -translate-x-1/2 translate-y-1/2 w-3 h-3 border-r-2 border-b-2 border-amber-500 rotate-45"></div>
               </div>
             </div>

             <div className="bg-[#111] p-8 rounded-xl border border-gray-700 text-center w-64 shadow-xl border-t-4 border-t-green-500">
               <div className="font-mono text-green-400 text-lg mb-6 border-b border-gray-800 pb-2">age</div>
               <div className="space-y-4">
                 <div className="flex justify-between items-center">
                   <span className="text-gray-500 text-xs font-bold tracking-widest">VALUE</span>
                   <span className="font-mono text-white text-2xl font-bold">22</span>
                 </div>
                 <div className="flex justify-between items-center">
                   <span className="text-gray-500 text-xs font-bold tracking-widest">TYPE</span>
                   <span className="bg-green-500 text-black px-2 py-0.5 rounded text-xs font-bold font-mono">int</span>
                 </div>
               </div>
             </div>
           </div>
        </div>
      </section>

      {/* 7 - 14 & 24. INTERACTIVE INPUT TEST LAB */}
      <section className="mb-24">
        <SectionTitle badge="THE MATRIX">Interactive Input Test Lab</SectionTitle>
        <p className="text-lg text-gray-300 mb-4">
          The experiment should show the actual conceptual result of converting different text inputs into integers using <code>int()</code>. Do NOT just change the text visually.
        </p>

        <div className="grid grid-cols-1 lg:grid-cols-3 gap-8">
          <div className="lg:col-span-2 bg-gray-900 rounded-xl border border-gray-800 p-8">
            <h3 className="text-lg font-bold text-white mb-6">Test the Program</h3>
            
            <div className="flex flex-wrap gap-3 mb-4">
              {['22', '0', '-10', '100', '22.5', 'hello', 'twenty two'].map(val => (
                <button 
                  key={val}
                  onClick={() => handleRunMatrix(val)}
                  className={`px-4 py-2 rounded-lg font-mono text-sm transition-colors ${matrixInput === val ? 'bg-blue-600 text-white font-bold' : 'bg-gray-800 text-gray-300 hover:bg-gray-700 border border-gray-700'}`}
                >
                  [{val}]
                </button>
              ))}
            </div>

            {matrixInput && (
              <div className="bg-black border border-gray-800 rounded-xl p-8 shadow-inner">
                <div className="text-center mb-6">
                  <div className="text-gray-500 font-bold tracking-widest text-sm mb-2">TARGET OPERATION</div>
                  <div className="font-mono text-2xl text-white">int(<span className="text-blue-400">"{matrixInput}"</span>)</div>
                </div>

                {!matrixResult ? (
                  <div className="space-y-6">
                    <div className="bg-amber-900/20 border border-amber-900/50 p-6 rounded-lg">
                      <h4 className="text-amber-500 font-bold mb-4 flex items-center gap-2"><AlertTriangle size={18}/> Predict Before Testing</h4>
                      <div className="grid grid-cols-3 gap-4">
                        <div>
                          <label className="block text-xs text-gray-500 mb-1 font-bold tracking-widest">VALUE</label>
                          <input type="text" value={predictValue} onChange={e=>setPredictValue(e.target.value)} className="w-full bg-black border border-gray-700 rounded px-3 py-2 text-white font-mono outline-none focus:border-amber-500" placeholder="?"/>
                        </div>
                        <div>
                          <label className="block text-xs text-gray-500 mb-1 font-bold tracking-widest">TYPE</label>
                          <input type="text" value={predictType} onChange={e=>setPredictType(e.target.value)} className="w-full bg-black border border-gray-700 rounded px-3 py-2 text-white font-mono outline-none focus:border-amber-500" placeholder="?"/>
                        </div>
                        <div>
                          <label className="block text-xs text-gray-500 mb-1 font-bold tracking-widest">STATUS</label>
                          <select value={predictStatus || ''} onChange={e=>setPredictStatus(e.target.value as any)} className="w-full bg-black border border-gray-700 rounded px-3 py-2 text-white font-mono outline-none focus:border-amber-500">
                            <option value="">Select...</option>
                            <option value="success">Success</option>
                            <option value="failure">Failure</option>
                          </select>
                        </div>
                      </div>
                      <button onClick={checkMatrixPrediction} className="w-full mt-6 bg-amber-600 hover:bg-amber-500 text-white font-bold py-3 rounded-lg shadow-lg">RUN TEST</button>
                    </div>
                  </div>
                ) : (
                  <motion.div initial={{opacity:0, scale:0.95}} animate={{opacity:1, scale:1}} className="space-y-6">
                    <div className={`p-6 rounded-lg border ${matrixResult.status === 'success' ? 'bg-green-900/10 border-green-900/50' : 'bg-red-900/10 border-red-900/50'}`}>
                      <div className="flex items-center justify-between mb-6">
                        <h4 className={`font-bold text-lg flex items-center gap-2 ${matrixResult.status === 'success' ? 'text-green-500' : 'text-red-500'}`}>
                          {matrixResult.status === 'success' ? <><CheckCircle2/> CONVERSION SUCCESSFUL</> : <><XCircle/> CONVERSION FAILS</>}
                        </h4>
                        <div className="flex items-center gap-2">
                           <span className="text-gray-500 text-xs font-bold uppercase tracking-widest">YOUR PREDICTION:</span>
                           {predictStatus === matrixResult.status && predictValue === matrixResult.value ? 
                             <span className="text-green-500 text-sm font-bold flex items-center gap-1"><Check size={14}/> Correct</span> :
                             <span className="text-amber-500 text-sm font-bold flex items-center gap-1"><XCircle size={14}/> Incorrect</span>
                           }
                        </div>
                      </div>

                      <div className="grid grid-cols-2 gap-8">
                        <div>
                          <div className="text-gray-500 text-xs font-bold tracking-widest mb-1">USER INPUT</div>
                          <div className="font-mono text-xl text-blue-400">"{matrixInput}"</div>
                          <div className="text-purple-400 text-xs font-bold mt-1 font-mono">str</div>
                        </div>
                        <div className="border-l border-gray-700 pl-8">
                          <div className="text-gray-500 text-xs font-bold tracking-widest mb-1">PROGRAM VALUE</div>
                          {matrixResult.status === 'success' ? (
                            <>
                              <div className="font-mono text-3xl font-bold text-green-400">{matrixResult.value}</div>
                              <div className="text-green-500 text-xs font-bold mt-1 font-mono">int</div>
                            </>
                          ) : (
                            <>
                              <div className="font-mono text-xl font-bold text-red-500">{matrixResult.error}</div>
                              <div className="text-gray-500 text-xs mt-1">No value created</div>
                            </>
                          )}
                        </div>
                      </div>

                      <div className="mt-6 pt-4 border-t border-gray-800 text-gray-400 italic text-sm">
                        {matrixInput === '0' && "Zero is still a valid integer."}
                        {matrixInput === '-10' && "Integer input is not limited to positive numbers."}
                        {matrixInput === '22.5' && <span>If the program needs a decimal, it must request <code className="text-cyan-400">float("{matrixInput}")</code></span>}
                        {matrixInput === 'hello' && "The program requested an integer, but the text does not represent an integer."}
                        {matrixInput === 'twenty two' && "Python's int() conversion expects a valid integer representation such as 22. It does not translate English words into numbers."}
                      </div>
                    </div>
                  </motion.div>
                )}
              </div>
            )}
          </div>

          <div className="bg-[#111] rounded-xl border border-gray-800 overflow-hidden flex flex-col">
            <div className="bg-gray-900 px-4 py-3 border-b border-gray-800 font-bold text-white text-sm tracking-widest">
              LIVE STATE INSPECTOR
            </div>
            <div className="p-6 space-y-6 flex-1 overflow-y-auto">
              {matrixResult ? (
                <>
                  <div>
                    <div className="text-gray-500 text-xs font-bold tracking-widest mb-1">USER INPUT:</div>
                    <div className="font-mono text-white text-lg">{matrixInput}</div>
                  </div>
                  <div>
                    <div className="text-gray-500 text-xs font-bold tracking-widest mb-1">PYTHON VALUE:</div>
                    <div className="font-mono text-blue-400 text-lg">"{matrixInput}"</div>
                  </div>
                  <div>
                    <div className="text-gray-500 text-xs font-bold tracking-widest mb-1">PYTHON TYPE:</div>
                    <div className="font-mono text-purple-400 text-lg">str</div>
                  </div>
                  <div className="border-t border-gray-800 pt-4">
                    <div className="text-gray-500 text-xs font-bold tracking-widest mb-1">CONVERSION:</div>
                    <div className="font-mono text-amber-500 text-lg">int(...)</div>
                  </div>
                  <div>
                    <div className="text-gray-500 text-xs font-bold tracking-widest mb-1">RESULT:</div>
                    <div className={`font-mono text-2xl font-bold ${matrixResult.status === 'success' ? 'text-green-400' : 'text-gray-600'}`}>{matrixResult.value}</div>
                  </div>
                  <div>
                    <div className="text-gray-500 text-xs font-bold tracking-widest mb-1">RESULT TYPE:</div>
                    <div className={`font-mono text-lg ${matrixResult.status === 'success' ? 'text-green-500' : 'text-gray-600'}`}>{matrixResult.type}</div>
                  </div>
                  <div>
                    <div className="text-gray-500 text-xs font-bold tracking-widest mb-1">STATUS:</div>
                    <div className={`font-bold ${matrixResult.status === 'success' ? 'text-green-500' : 'text-red-500'}`}>{matrixResult.status === 'success' ? 'SUCCESS' : matrixResult.error}</div>
                  </div>
                </>
              ) : (
                <div className="h-full flex items-center justify-center text-gray-600 italic text-center text-sm">
                  Run a test to inspect state.
                </div>
              )}
            </div>
          </div>
        </div>
      </section>

      {/* 26 & 27. MINI CHALLENGES */}
      <section className="mb-24">
         <SectionTitle badge="KNOWLEDGE CHECK">Check Your Understanding</SectionTitle>
         <div className="grid grid-cols-1 md:grid-cols-2 gap-8">
           
           <div className="bg-gray-900 border border-gray-800 rounded-xl p-8">
             <div className="font-mono text-white mb-6 bg-black p-4 rounded border border-gray-700">score_text = input("Score: ")</div>
             <p className="text-lg text-gray-300 mb-6">If the user enters <code className="text-white">95</code>, what will the program receive immediately after `input()`?</p>
             <div className="space-y-3">
               {[
                 {id: '1', text: '95 \u2192 int', correct: false},
                 {id: '2', text: '"95" \u2192 str', correct: true},
                 {id: '3', text: '"95" \u2192 int', correct: false},
                 {id: '4', text: '95 \u2192 str', correct: false},
               ].map(opt => (
                 <button 
                   key={opt.id}
                   onClick={() => setChal1(opt.id)}
                   className={`w-full text-left px-6 py-4 rounded-lg font-mono border transition-all ${chal1 === opt.id ? (opt.correct ? 'bg-green-900/20 border-green-500 text-green-400' : 'bg-red-900/20 border-red-500 text-red-400') : 'bg-black border-gray-700 text-gray-300 hover:border-gray-500'}`}
                 >
                   {opt.text}
                 </button>
               ))}
             </div>
             {chal1 === '2' && (
               <motion.div initial={{opacity:0, height:0}} animate={{opacity:1, height:'auto'}} className="mt-6 p-4 bg-green-900/20 border border-green-500/30 rounded-lg text-green-400">
                 Correct! After `int(score_text)`, it becomes <code>95 &rarr; int</code>.
               </motion.div>
             )}
           </div>

           <div className="bg-gray-900 border border-gray-800 rounded-xl p-8">
             <div className="font-mono text-white mb-6 bg-black p-4 rounded border border-gray-700">price_text = input("Price: ")</div>
             <p className="text-lg text-gray-300 mb-6">User enters <code className="text-white">19.99</code>. What conversion should the program use if it needs decimal arithmetic?</p>
             <div className="space-y-3">
               {['int()', 'float()', 'str()'].map(opt => (
                 <button 
                   key={opt}
                   onClick={() => setChal2(opt)}
                   className={`w-full text-left px-6 py-4 rounded-lg font-mono border transition-all ${chal2 === opt ? (opt === 'float()' ? 'bg-green-900/20 border-green-500 text-green-400' : 'bg-red-900/20 border-red-500 text-red-400') : 'bg-black border-gray-700 text-gray-300 hover:border-gray-500'}`}
                 >
                   {opt}
                 </button>
               ))}
             </div>
             {chal2 === 'float()' && (
               <motion.div initial={{opacity:0, height:0}} animate={{opacity:1, height:'auto'}} className="mt-6 flex flex-col items-center">
                 <div className="font-mono text-lg text-blue-400">"19.99"</div>
                 <ArrowDown className="text-gray-600 my-2"/>
                 <div className="font-mono text-lg text-amber-500">float()</div>
                 <ArrowDown className="text-gray-600 my-2"/>
                 <div className="font-mono text-2xl font-bold text-green-400">19.99</div>
                 <div className="text-green-500 font-mono text-sm">float</div>
               </motion.div>
             )}
           </div>

         </div>
      </section>

      {/* 16, 17, 28, 29. REAL PROGRAM PURPOSE & COMMON MISTAKE */}
      <section className="mb-24">
        <SectionTitle badge="THE 'AHA' MOMENT">Why We Convert</SectionTitle>
        <div className="grid grid-cols-1 lg:grid-cols-2 gap-12">
          
          <div className="bg-red-900/10 border border-red-900/30 rounded-2xl p-8">
            <h3 className="text-red-500 font-bold mb-4 flex items-center gap-2"><XCircle/> COMMON MISTAKE</h3>
            
            <div className="font-mono bg-black p-4 rounded-lg border border-gray-800 mb-4">
              <div>age = <span className="text-blue-400">input</span>("Age: ")</div>
              <div className="mt-2">age + 1</div>
            </div>

            <div className="flex flex-col items-center text-center space-y-4">
              <div className="flex items-center gap-6">
                <div className="font-mono text-2xl text-blue-400">"22"</div>
                <div className="text-gray-500 text-2xl">+</div>
                <div className="font-mono text-2xl text-green-400">1</div>
              </div>
              <div className="flex items-center gap-6 text-sm font-bold tracking-widest text-gray-500">
                <div>TEXT</div>
                <div>+</div>
                <div>NUMBER</div>
              </div>
              <ArrowDown className="text-gray-600 my-2"/>
              <div className="bg-red-500 text-black font-black px-4 py-2 rounded">TYPE MISMATCH ERROR</div>
            </div>
          </div>

          <div className="bg-green-900/10 border border-green-900/30 rounded-2xl p-8">
            <h3 className="text-green-500 font-bold mb-4 flex items-center gap-2"><CheckCircle2/> CORRECT APPROACH</h3>
            
            <div className="font-mono bg-black p-4 rounded-lg border border-gray-800 mb-4">
              <div>age = <span className="text-amber-500">int</span>(<span className="text-blue-400">input</span>("Age: "))</div>
              <div className="mt-2">age + 1</div>
            </div>

            <div className="flex flex-col items-center text-center space-y-4">
              <div className="flex items-center gap-6">
                <div className="font-mono text-2xl text-green-400 font-bold">22</div>
                <div className="text-gray-500 text-2xl">+</div>
                <div className="font-mono text-2xl text-green-400 font-bold">1</div>
              </div>
              <div className="flex items-center gap-6 text-sm font-bold tracking-widest text-gray-500">
                <div>NUMBER</div>
                <div>+</div>
                <div>NUMBER</div>
              </div>
              <ArrowDown className="text-gray-600 my-2"/>
              <div className="font-mono text-3xl text-cyan-400 font-black">23</div>
            </div>
          </div>

        </div>
      </section>

      {/* 18. SAFE DOES NOT MEAN ERROR-PROOF */}
      <section className="mb-24">
        <div className="bg-gradient-to-r from-gray-900 to-[#111] rounded-2xl border border-gray-800 p-10 flex flex-col items-center text-center">
          <AlertTriangle size={48} className="text-amber-500 mb-6" />
          <h3 className="text-2xl font-bold text-white mb-4">"Safe" Does Not Mean Error-Proof</h3>
          <p className="text-lg text-gray-300 max-w-3xl mb-12">
            Here, "safe" means that we understand the input boundary and deliberately convert the value. Invalid input can still cause a conversion error. Later, we will learn how programs can handle such failures.
          </p>

          <div className="flex flex-col md:flex-row gap-12 w-full max-w-4xl justify-center">
             <div className="flex-1 bg-black p-6 rounded-xl border border-gray-800">
               <div className="text-green-500 font-bold tracking-widest text-sm mb-6">VALID INPUT</div>
               <div className="flex items-center justify-between font-mono">
                 <div className="text-blue-400">"22"</div>
                 <ArrowRight className="text-gray-600"/>
                 <div className="text-amber-500">int()</div>
                 <ArrowRight className="text-gray-600"/>
                 <div className="text-green-400 font-bold">22</div>
               </div>
             </div>
             <div className="flex-1 bg-black p-6 rounded-xl border border-gray-800">
               <div className="text-red-500 font-bold tracking-widest text-sm mb-6">INVALID INPUT</div>
               <div className="flex items-center justify-between font-mono">
                 <div className="text-blue-400">"hello"</div>
                 <ArrowRight className="text-gray-600"/>
                 <div className="text-amber-500">int()</div>
                 <ArrowRight className="text-gray-600"/>
                 <div className="text-red-500 font-bold">ValueError</div>
               </div>
             </div>
          </div>
        </div>
      </section>

      {/* 30. FINAL MENTAL MODEL */}
      <section className="mb-24">
        <SectionTitle badge="MASTERY">The Complete Mental Model</SectionTitle>
        <div className="bg-[#050505] rounded-3xl border border-gray-800 p-16 shadow-2xl relative overflow-hidden flex flex-col items-center">
          
          <div className="text-gray-500 font-bold tracking-widest text-sm mb-4">EXTERNAL WORLD</div>
          <div className="text-white text-lg mb-2">User types:</div>
          <div className="font-mono text-3xl font-bold text-white bg-gray-900 px-6 py-2 rounded-lg border border-gray-700">22</div>
          
          <div className="h-12 border-l-2 border-dashed border-gray-700 my-4"></div>
          
          <div className="bg-amber-500/10 border-2 border-amber-500/50 px-8 py-3 rounded-full flex flex-col items-center">
            <span className="text-amber-500 font-black tracking-widest text-sm">INPUT BOUNDARY</span>
            <code className="text-white text-xs mt-1">input()</code>
          </div>

          <div className="h-12 border-l-2 border-dashed border-gray-700 my-4"></div>

          <div className="text-gray-500 font-bold tracking-widest text-sm mb-2">TEXT</div>
          <div className="flex items-center gap-4">
             <div className="font-mono text-2xl text-blue-400">"22"</div>
             <div className="bg-purple-500 text-black px-2 py-0.5 rounded text-xs font-bold font-mono">str</div>
          </div>

          <div className="h-12 border-l-2 border-dashed border-gray-700 my-4 relative">
             <div className="absolute top-1/2 left-1/2 -translate-x-1/2 -translate-y-1/2 bg-amber-500 text-black font-black text-xs px-3 py-1 rounded whitespace-nowrap">
               DELIBERATE CONVERSION
             </div>
          </div>

          <div className="font-mono text-xl text-amber-500 bg-amber-500/10 px-6 py-2 rounded-lg border border-amber-500/30">int(...)</div>

          <div className="h-12 border-l-2 border-dashed border-gray-700 my-4"></div>

          <div className="text-gray-500 font-bold tracking-widest text-sm mb-2">TYPED VALUE</div>
          <div className="flex items-center gap-4">
             <div className="font-mono text-3xl text-green-400 font-bold">22</div>
             <div className="bg-green-500 text-black px-2 py-0.5 rounded text-xs font-bold font-mono">int</div>
          </div>

          <div className="h-12 border-l-2 border-dashed border-gray-700 my-4"></div>

          <div className="text-cyan-400 font-bold tracking-widest text-sm mb-2">PROGRAM LOGIC</div>
          <div className="font-mono text-2xl text-white bg-cyan-900/20 px-6 py-2 rounded-lg border border-cyan-900/50">age + 1</div>

          <div className="h-12 border-l-2 border-dashed border-gray-700 my-4"></div>

          <div className="text-cyan-400 font-bold tracking-widest text-sm mb-2">RESULT</div>
          <div className="font-mono text-5xl text-cyan-400 font-black drop-shadow-[0_0_15px_rgba(6,182,212,0.5)]">23</div>

        </div>
      </section>

      {/* 32. FINAL REFLECTION */}
      <section className="bg-gray-800/50 border border-gray-700/50 p-8 rounded-2xl mb-12">
        <h3 className="text-lg font-bold text-white mb-4">Reflect</h3>
        <p className="text-gray-300 mb-6 text-lg">
          A user types <code className="font-mono text-blue-300">22</code>. What does Python receive first, and why do we convert it before doing arithmetic?
        </p>
        {/* [AI_INPUT_BOX_TRIGGER] Remove this line and the line below if you do not want an input box here */}
        <textarea className="w-full bg-gray-900 border border-gray-700 rounded-lg p-4 text-gray-300 font-mono text-sm focus:outline-none focus:border-blue-500 resize-y min-h-[100px]" placeholder="Explain it in your own words..."></textarea>
      </section>

    </div>
  );
}
