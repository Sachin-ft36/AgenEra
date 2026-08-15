import React, { useState, useEffect } from 'react';
import { motion, AnimatePresence } from 'framer-motion';
import {
  Play, ArrowRight, ArrowDown, CheckCircle2, XCircle,
  Terminal as TerminalIcon, Search, AlertCircle, RefreshCw, Box, Lock, Unlock, FileText
} from 'lucide-react';

const COLORS = {
  blue: '#3b82f6', // value
  cyan: '#06b6d4', // evidence
  green: '#10b981', // confirmed/fix
  amber: '#f59e0b', // unexpected result
  purple: '#a855f7', // type
  orange: '#f97316', // operation
  yellow: '#eab308', // hypothesis
  red: '#f43f5e', // failure
  bg: '#09090b',
  panel: '#18181b',
  text: '#f8fafc',
  subtext: '#94a3b8',
  border: '#27272a',
};

const SectionTitle = ({ children, badge }: { children: React.ReactNode, badge?: string }) => (
  <div className="my-16">
    {badge && (
      <span className="inline-block bg-amber-900/20 text-amber-500 border border-amber-500/30 px-3 py-1 rounded text-xs font-bold tracking-widest uppercase mb-3">
        {badge}
      </span>
    )}
    <h2 className="text-3xl font-black text-white tracking-tight m-0">
      {children}
    </h2>
  </div>
);

const Terminal = ({ title, children, glowColor }: { title: string, children: React.ReactNode, glowColor?: string }) => (
  <div style={{ background: '#000', borderRadius: '12px', border: `1px solid ${glowColor ? glowColor : COLORS.border}`, overflow: 'hidden', width: '100%', boxShadow: glowColor ? `0 0 20px ${glowColor}20` : 'none', transition: 'all 0.3s' }}>
    <div style={{ background: '#111', padding: '8px 16px', display: 'flex', alignItems: 'center', gap: '8px', borderBottom: `1px solid ${glowColor ? glowColor : COLORS.border}`, color: COLORS.subtext, fontSize: '0.8rem', fontFamily: '"JetBrains Mono", monospace' }}>
      <TerminalIcon size={14} /> {title}
    </div>
    <div style={{ padding: '24px', fontFamily: '"JetBrains Mono", monospace', fontSize: '1.1rem', color: '#e2e8f0', lineHeight: 1.6 }}>
      {children}
    </div>
  </div>
);

export default function DiagnoseBeforeChangingCode() {
  const [investigationStage, setInvestigationStage] = useState(0); // 0: Start, 1: Observe, 2: Inspect, 3: Explain, 4: Test, 5: Fix

  // Interactive Flow State
  const [hasRunProgram, setHasRunProgram] = useState(false);
  const [inspectedValue, setInspectedValue] = useState(false);
  const [inspectedType, setInspectedType] = useState(false);
  const [inspectedOperation, setInspectedOperation] = useState(false);
  const [hypothesisChosen, setHypothesisChosen] = useState<string | null>(null);
  const [testRun, setTestRun] = useState(false);
  const [isFixed, setIsFixed] = useState(false);

  const [traceStep, setTraceStep] = useState(1);
  const [challenge1, setChallenge1] = useState<string | null>(null);
  const [challenge2, setChallenge2] = useState<string | null>(null);

  const advanceStage = (stage: number) => {
    if (investigationStage < stage) setInvestigationStage(stage);
  };

  const checkInspectStage = () => {
    if (inspectedValue && inspectedType && inspectedOperation) {
      advanceStage(2);
    }
  };

  return (
    <div className="max-w-5xl mx-auto pt-2 pb-12 text-gray-200 font-sans space-y-24">

      {/* 1. HERO */}
      <div style={{ textAlign: 'center', marginBottom: '24px', paddingTop: '10px', fontFamily: '"Inter", sans-serif' }}>
        <div className="text-[#94a3b8] text-sm font-extrabold tracking-widest mb-4 uppercase">
          SECTION 02
        </div>
        <h1 style={{ fontSize: '2.25rem', fontWeight: 900, letterSpacing: '-1.5px', marginTop: 0, marginBottom: '16px', color: '#f8fafc', lineHeight: 1.2, fontFamily: '"Inter", sans-serif' }}>
          Diagnose Before Changing Code
        </h1>
      </div>

      {/* THE INTERACTIVE INVESTIGATION (Sections 2-16 & 21 combined) */}
      <section className="bg-[#0b0f19] rounded-3xl border border-gray-800 shadow-2xl overflow-hidden">

        {/* Stage Progress Bar */}
        <div className="flex border-b border-gray-800 bg-[#05070a]">
          {[
            { num: 1, label: 'OBSERVE', unlocked: true },
            { num: 2, label: 'INSPECT', unlocked: investigationStage >= 1 },
            { num: 3, label: 'EXPLAIN', unlocked: investigationStage >= 2 },
            { num: 4, label: 'TEST', unlocked: investigationStage >= 3 },
            { num: 5, label: 'FIX', unlocked: investigationStage >= 4 },
          ].map((s, i) => (
            <div key={s.num} className={`flex-1 py-4 text-center border-r border-gray-800 font-mono text-sm flex flex-col items-center justify-center gap-2 transition-colors
               ${investigationStage >= i ? 'text-white' : 'text-gray-600'}
               ${investigationStage === i ? 'bg-gray-900 shadow-[inset_0_-2px_0_0_#3b82f6]' : ''}
             `}>
              {s.unlocked ? (investigationStage > i ? <CheckCircle2 size={16} className="text-green-500" /> : <Unlock size={16} className={investigationStage === i ? 'text-blue-500' : 'text-gray-500'} />) : <Lock size={16} />}
              <span className="font-bold tracking-widest">{s.num < 10 ? `0${s.num}` : s.num} {s.label}</span>
            </div>
          ))}
        </div>

        <div className="p-8 space-y-12 min-h-[600px]">

          {/* STAGE 0 & 1: OBSERVE */}
          <div className={`transition-opacity duration-500`}>
            <div className="flex justify-between items-center mb-6">
              <h3 className="text-lg font-bold text-white flex items-center gap-3">
                <div className="w-8 h-8 rounded-full bg-blue-900/50 flex items-center justify-center text-blue-400 border border-blue-500/30">1</div>
                Run the Program First
              </h3>
            </div>

            <div className="grid grid-cols-1 lg:grid-cols-2 gap-8">
              {/* Editor */}
              <div className="rounded-xl overflow-hidden border border-gray-800 bg-[#1e1e1e] shadow-xl">
                <div className="flex items-center justify-between px-4 py-2 bg-[#2d2d2d] border-b border-gray-800">
                  <div className="flex space-x-2">
                    <div className="w-3 h-3 rounded-full bg-red-500/80"></div>
                    <div className="w-3 h-3 rounded-full bg-yellow-500/80"></div>
                    <div className="w-3 h-3 rounded-full bg-green-500/80"></div>
                  </div>
                  <div className="text-xs font-mono text-gray-400">price_total.py</div>
                </div>
                <div className="p-6 font-mono text-[15px] leading-relaxed">
                  <div><span className="text-blue-300">price</span> = <span className="text-purple-300">input</span>(<span className="text-green-300">"Price: "</span>)</div>
                  <div><span className="text-blue-300">quantity</span> = <span className="text-orange-300">2</span></div>
                  <div className="mt-4"><span className="text-blue-300">total</span> = price * quantity</div>
                  <div className="mt-4"><span className="text-purple-300">print</span>(total)</div>
                </div>
              </div>

              {/* Terminal */}
              <Terminal title="bash">
                <div className="text-gray-400">$ python price_total.py</div>

                {!hasRunProgram ? (
                  <div className="mt-8 flex justify-center">
                    <button onClick={() => { setHasRunProgram(true); setTimeout(() => advanceStage(1), 2000); }} className="bg-green-600 hover:bg-green-500 text-white font-bold py-3 px-8 rounded-lg shadow-lg flex items-center gap-2">
                      <Play size={18} /> RUN PROGRAM
                    </button>
                  </div>
                ) : (
                  <div className="mt-2 space-y-2">
                    <div>Price: <motion.span initial={{ opacity: 0 }} animate={{ opacity: 1 }} transition={{ delay: 0.5 }}>10</motion.span></div>
                    <motion.div initial={{ opacity: 0 }} animate={{ opacity: 1 }} transition={{ delay: 1.5 }}>
                      <div className="text-white font-bold mt-4">1010</div>
                    </motion.div>
                  </div>
                )}
              </Terminal>
            </div>

            <AnimatePresence>
              {hasRunProgram && (
                <motion.div initial={{ opacity: 0, y: 20 }} animate={{ opacity: 1, y: 0 }} transition={{ delay: 2.5 }} className="mt-12 bg-amber-900/10 border border-amber-500/30 rounded-xl p-8 text-center">
                  <h4 className="text-amber-500 font-bold mb-6 text-xl">Did the program produce the result you expected?</h4>
                  <div className="flex justify-center items-center gap-16">
                    <div className="text-center">
                      <div className="text-gray-500 font-mono text-sm tracking-widest mb-2">EXPECTED?</div>
                      <div className="font-mono text-3xl text-gray-300">20</div>
                    </div>
                    <div className="w-[1px] h-16 bg-gray-800"></div>
                    <div className="text-center">
                      <div className="text-gray-500 font-mono text-sm tracking-widest mb-2">ACTUAL?</div>
                      <div className="font-mono text-3xl text-amber-500 font-bold bg-amber-900/30 px-4 py-2 rounded">1010</div>
                    </div>
                  </div>
                </motion.div>
              )}
            </AnimatePresence>
          </div>

          {/* STAGE 2: INSPECT */}
          <AnimatePresence>
            {investigationStage >= 1 && (
              <motion.div initial={{ opacity: 0, height: 0 }} animate={{ opacity: 1, height: 'auto' }} className="pt-12 border-t border-gray-800">
                <div className="flex justify-between items-center mb-6">
                  <h3 className="text-lg font-bold text-white flex items-center gap-3">
                    <div className="w-8 h-8 rounded-full bg-blue-900/50 flex items-center justify-center text-blue-400 border border-blue-500/30">2</div>
                    Bug Investigation
                  </h3>
                </div>
                <div className="bg-cyan-900/10 border border-cyan-500/30 rounded-xl p-6 mb-4 text-center">
                  <div className="text-cyan-400 font-bold tracking-widest mb-2 flex justify-center items-center gap-2"><Search size={18} /> INVESTIGATION STARTED</div>
                  <p className="text-gray-300">Unexpected result detected. Do not immediately say "it's broken." Instead, inspect the evidence.</p>
                </div>

                <div className="grid grid-cols-1 md:grid-cols-3 gap-6 mb-4">
                  <button onClick={() => { setInspectedValue(true); checkInspectStage(); }} className={`p-6 rounded-xl border flex flex-col items-center justify-center gap-4 transition-all ${inspectedValue ? 'bg-blue-900/20 border-blue-500 shadow-[0_0_20px_rgba(59,130,246,0.2)]' : 'bg-gray-900 border-gray-700 hover:border-gray-500'}`}>
                    <div className="font-bold text-lg text-white">Inspect Value</div>
                    {inspectedValue && (
                      <motion.div initial={{ scale: 0 }} animate={{ scale: 1 }} className="text-blue-400 font-mono">
                        <div>price → <span className="bg-blue-900/50 px-2 rounded">"10"</span></div>
                        <div className="mt-2">quantity → <span className="bg-blue-900/50 px-2 rounded">2</span></div>
                      </motion.div>
                    )}
                  </button>

                  <button onClick={() => { setInspectedType(true); checkInspectStage(); }} disabled={!inspectedValue} className={`p-6 rounded-xl border flex flex-col items-center justify-center gap-4 transition-all ${!inspectedValue ? 'opacity-50 cursor-not-allowed' : inspectedType ? 'bg-purple-900/20 border-purple-500 shadow-[0_0_20px_rgba(168,85,247,0.2)]' : 'bg-gray-900 border-gray-700 hover:border-gray-500'}`}>
                    <div className="font-bold text-lg text-white">Inspect Type</div>
                    {inspectedType && (
                      <motion.div initial={{ scale: 0 }} animate={{ scale: 1 }} className="text-purple-400 font-mono">
                        <div>price → <span className="bg-purple-900/50 px-2 rounded">str</span></div>
                        <div className="mt-2">quantity → <span className="bg-purple-900/50 px-2 rounded">int</span></div>
                      </motion.div>
                    )}
                  </button>

                  <button onClick={() => { setInspectedOperation(true); advanceStage(2); }} disabled={!inspectedType} className={`p-6 rounded-xl border flex flex-col items-center justify-center gap-4 transition-all ${!inspectedType ? 'opacity-50 cursor-not-allowed' : inspectedOperation ? 'bg-orange-900/20 border-orange-500 shadow-[0_0_20px_rgba(249,115,22,0.2)]' : 'bg-gray-900 border-gray-700 hover:border-gray-500'}`}>
                    <div className="font-bold text-lg text-white">Inspect Operation</div>
                    {inspectedOperation && (
                      <motion.div initial={{ scale: 0 }} animate={{ scale: 1 }} className="text-orange-400 font-mono text-center">
                        <div><span className="text-blue-300">"10"</span> * <span className="text-blue-300">2</span></div>
                        <div className="text-xs text-orange-500 mt-2">str * int</div>
                      </motion.div>
                    )}
                  </button>
                </div>

                <AnimatePresence>
                  {inspectedOperation && (
                    <motion.div initial={{ opacity: 0, y: 20 }} animate={{ opacity: 1, y: 0 }} className="bg-[#14141c] border border-gray-800 rounded-xl p-8">
                      <h4 className="text-gray-500 font-mono text-sm tracking-widest mb-6 text-center">VALUE + TYPE INVESTIGATION CARD</h4>

                      <div className="grid grid-cols-2 gap-8 mb-4">
                        <div className="bg-gray-900/80 p-6 rounded-lg border border-gray-800 flex flex-col items-center">
                          <div className="text-gray-400 font-mono mb-4 text-lg">price</div>
                          <div className="flex w-full justify-between border-b border-gray-800 pb-2 mb-2">
                            <span className="text-gray-500">VALUE</span>
                            <span className="font-mono text-blue-400">"10"</span>
                          </div>
                          <div className="flex w-full justify-between">
                            <span className="text-gray-500">TYPE</span>
                            <span className="font-mono text-purple-400">str</span>
                          </div>
                        </div>

                        <div className="bg-gray-900/80 p-6 rounded-lg border border-gray-800 flex flex-col items-center">
                          <div className="text-gray-400 font-mono mb-4 text-lg">quantity</div>
                          <div className="flex w-full justify-between border-b border-gray-800 pb-2 mb-2">
                            <span className="text-gray-500">VALUE</span>
                            <span className="font-mono text-blue-400">2</span>
                          </div>
                          <div className="flex w-full justify-between">
                            <span className="text-gray-500">TYPE</span>
                            <span className="font-mono text-purple-400">int</span>
                          </div>
                        </div>
                      </div>

                      <div className="bg-gray-900/80 p-6 rounded-lg border border-gray-800 text-center">
                        <div className="text-gray-500 font-mono mb-2 text-sm tracking-widest">ACTUAL OPERATION</div>
                        <div className="font-mono text-2xl text-orange-400">"10" * 2</div>
                      </div>
                    </motion.div>
                  )}
                </AnimatePresence>
              </motion.div>
            )}
          </AnimatePresence>

          {/* STAGE 3: EXPLAIN */}
          <AnimatePresence>
            {investigationStage >= 2 && (
              <motion.div initial={{ opacity: 0, height: 0 }} animate={{ opacity: 1, height: 'auto' }} className="pt-12 border-t border-gray-800">
                <div className="flex justify-between items-center mb-6">
                  <h3 className="text-lg font-bold text-white flex items-center gap-3">
                    <div className="w-8 h-8 rounded-full bg-blue-900/50 flex items-center justify-center text-blue-400 border border-blue-500/30">3</div>
                    Actual Python Behavior
                  </h3>
                </div>

                <div className="bg-[#14141c] border border-gray-800 rounded-xl p-8 mb-4 text-center">
                  <p className="text-lg text-gray-300 mb-4 max-w-2xl mx-auto">
                    For this example, <code className="text-orange-400 bg-orange-900/20 px-2 py-1 rounded">"10" * 2</code> does not mean <code className="text-white">10 × 2</code>. Instead, Python repeats the string.
                  </p>

                  <div className="flex items-center justify-center gap-8 text-2xl font-mono">
                    <div className="bg-blue-900/30 border border-blue-800 text-blue-400 px-6 py-4 rounded-xl">"10"</div>
                    <div className="text-gray-500 flex flex-col items-center">
                      <span className="text-sm">× 2</span>
                      <ArrowRight />
                    </div>
                    <div className="bg-blue-900/30 border border-blue-800 text-blue-400 px-6 py-4 rounded-xl">"10" + "10"</div>
                    <div className="text-gray-500">
                      <ArrowRight />
                    </div>
                    <div className="bg-amber-900/30 border border-amber-600 text-amber-500 font-bold px-6 py-4 rounded-xl shadow-[0_0_30px_rgba(245,158,11,0.2)]">"1010"</div>
                  </div>
                </div>

                <div className="grid grid-cols-1 md:grid-cols-2 gap-8 bg-gray-900 p-8 rounded-xl border border-gray-800">
                  <div className="text-center space-y-4">
                    <h4 className="text-gray-500 font-mono tracking-widest text-sm">WHAT I EXPECTED</h4>
                    <div className="text-3xl font-mono text-white">10 × 2</div>
                    <ArrowDown className="mx-auto text-gray-700" />
                    <div className="text-3xl font-mono text-green-400">20</div>
                  </div>

                  <div className="text-center space-y-4 border-l border-gray-800 pl-8">
                    <h4 className="text-gray-500 font-mono tracking-widest text-sm">WHAT PYTHON RECEIVED</h4>
                    <div className="text-3xl font-mono text-orange-400">"10" × 2</div>
                    <ArrowDown className="mx-auto text-gray-700" />
                    <div className="text-3xl font-mono text-amber-500">"1010"</div>
                  </div>
                </div>

                <div className="mt-12 bg-yellow-900/10 border border-yellow-700/50 rounded-xl p-8">
                  <h4 className="text-yellow-500 font-bold mb-6 text-xl text-center flex justify-center items-center gap-2"><AlertCircle /> FORM A HYPOTHESIS</h4>
                  <p className="text-center text-gray-300 mb-4 text-lg">What is most likely causing the unexpected result?</p>

                  <div className="grid grid-cols-1 md:grid-cols-2 gap-4">
                    {[
                      { id: 'A', text: 'Python multiplied 10 × 2 incorrectly.', correct: false },
                      { id: 'B', text: '`price` is text instead of a number.', correct: true },
                      { id: 'C', text: '`quantity` is a string.', correct: false },
                      { id: 'D', text: '`print()` changed the result.', correct: false },
                    ].map(opt => (
                      <button
                        key={opt.id}
                        onClick={() => { setHypothesisChosen(opt.id); if (opt.correct) advanceStage(3); }}
                        className={`p-4 rounded-lg border text-left flex items-start gap-4 transition-all
                               ${hypothesisChosen === opt.id
                            ? opt.correct
                              ? 'bg-yellow-900/30 border-yellow-500 text-yellow-300 shadow-[0_0_15px_rgba(234,179,8,0.2)]'
                              : 'bg-red-900/30 border-red-500 text-red-300'
                            : 'bg-gray-900 border-gray-700 text-gray-300 hover:border-gray-500'
                          }
                             `}
                      >
                        <div className="font-bold text-lg">{opt.id}.</div>
                        <div className="pt-0.5" dangerouslySetInnerHTML={{ __html: opt.text.replace(/`([^`]+)`/g, '<code class="bg-gray-800 px-1 rounded text-white">$1</code>') }}></div>
                      </button>
                    ))}
                  </div>

                  <AnimatePresence>
                    {hypothesisChosen === 'B' && (
                      <motion.div initial={{ opacity: 0, y: 10 }} animate={{ opacity: 1, y: 0 }} className="mt-8 bg-gray-900 border border-gray-700 p-6 rounded-lg">
                        <div className="text-green-400 font-bold mb-4 flex items-center gap-2"><CheckCircle2 /> Hypothesis Supported</div>
                        <div className="text-gray-300 font-mono text-sm space-y-2">
                          <div><span className="text-gray-500">EVIDENCE:</span> price → "10" → str</div>
                          <div><span className="text-gray-500">OPERATION:</span> "10" * 2</div>
                          <div><span className="text-gray-500">RESULT:</span> "1010"</div>
                        </div>
                      </motion.div>
                    )}
                  </AnimatePresence>
                </div>
              </motion.div>
            )}
          </AnimatePresence>

          {/* STAGE 4: TEST */}
          <AnimatePresence>
            {investigationStage >= 3 && (
              <motion.div initial={{ opacity: 0, height: 0 }} animate={{ opacity: 1, height: 'auto' }} className="pt-12 border-t border-gray-800">
                <div className="flex justify-between items-center mb-6">
                  <h3 className="text-lg font-bold text-white flex items-center gap-3">
                    <div className="w-8 h-8 rounded-full bg-blue-900/50 flex items-center justify-center text-blue-400 border border-blue-500/30">4</div>
                    Test the Hypothesis
                  </h3>
                </div>

                <div className="bg-red-900/20 border-l-4 border-red-500 p-6 rounded-r-xl mb-4">
                  <h4 className="text-red-400 font-black tracking-widest text-xl mb-2 flex items-center gap-2">STOP.</h4>
                  <p className="text-gray-300 text-lg">Do not modify the program yet. We have not tested the hypothesis.</p>
                </div>

                <div className="grid grid-cols-1 lg:grid-cols-2 gap-8">
                  <div className="space-y-4">
                    <p className="text-gray-300">Run a temporary experiment to verify what Python thinks the type is.</p>
                    <div className="rounded-xl overflow-hidden border border-gray-800 bg-[#1e1e1e]">
                      <div className="px-4 py-2 bg-[#2d2d2d] border-b border-gray-800 text-xs font-mono text-gray-400 text-center">experiment.py</div>
                      <div className="p-4 font-mono text-[15px] leading-relaxed">
                        <span className="text-purple-300">print</span>(<span className="text-blue-300">type</span>(price))
                      </div>
                    </div>
                    {!testRun ? (
                      <button onClick={() => { setTestRun(true); setTimeout(() => advanceStage(4), 1000); }} className="w-full bg-cyan-600 hover:bg-cyan-500 text-white font-bold py-3 px-8 rounded-lg shadow-[0_0_15px_rgba(6,182,212,0.4)] transition-all">
                        TEST HYPOTHESIS
                      </button>
                    ) : (
                      <div className="w-full bg-green-900/30 border border-green-700/50 text-green-400 font-bold py-3 px-8 rounded-lg text-center flex items-center justify-center gap-2">
                        <CheckCircle2 /> TEST COMPLETE
                      </div>
                    )}
                  </div>

                  <Terminal title="bash">
                    <div className="text-gray-400">$ python experiment.py</div>
                    {testRun && (
                      <motion.div initial={{ opacity: 0 }} animate={{ opacity: 1 }} className="mt-2 text-white font-mono">
                        &lt;class 'str'&gt;
                      </motion.div>
                    )}
                  </Terminal>
                </div>
              </motion.div>
            )}
          </AnimatePresence>

          {/* STAGE 5: FIX */}
          <AnimatePresence>
            {investigationStage >= 4 && (
              <motion.div initial={{ opacity: 0, height: 0 }} animate={{ opacity: 1, height: 'auto' }} className="pt-12 border-t border-gray-800">
                <div className="flex justify-between items-center mb-6">
                  <h3 className="text-lg font-bold text-white flex items-center gap-3">
                    <div className="w-8 h-8 rounded-full bg-blue-900/50 flex items-center justify-center text-blue-400 border border-blue-500/30">5</div>
                    Now Fix the Code
                  </h3>
                </div>

                <div className="grid grid-cols-1 lg:grid-cols-2 gap-8 mb-12">
                  {/* ORIGINAL */}
                  <div className="rounded-xl overflow-hidden border border-red-900/50 bg-[#1e1e1e]">
                    <div className="px-4 py-2 bg-red-900/30 border-b border-red-900/50 text-xs font-bold text-red-400 tracking-widest uppercase text-center">Original</div>
                    <div className="p-6 font-mono text-[15px] leading-relaxed opacity-50">
                      <div>price = input("Price: ")</div>
                      <div>quantity = 2</div>
                      <div className="mt-4">total = price * quantity</div>
                    </div>
                  </div>
                  {/* FIXED */}
                  <div className="rounded-xl overflow-hidden border border-green-900/50 bg-[#1e1e1e] shadow-[0_0_30px_rgba(16,185,129,0.1)]">
                    <div className="px-4 py-2 bg-green-900/30 border-b border-green-900/50 text-xs font-bold text-green-400 tracking-widest uppercase text-center">Fixed</div>
                    <div className="p-6 font-mono text-[15px] leading-relaxed">
                      <div><span className="text-blue-300">price</span> = <span className="text-green-400 font-bold bg-green-900/30 px-1 rounded">int(</span><span className="text-purple-300">input</span>(<span className="text-green-300">"Price: "</span>)<span className="text-green-400 font-bold bg-green-900/30 px-1 rounded">)</span></div>
                      <div><span className="text-blue-300">quantity</span> = <span className="text-orange-300">2</span></div>
                      <div className="mt-4"><span className="text-blue-300">total</span> = price * quantity</div>
                    </div>
                  </div>
                </div>

                {!isFixed ? (
                  <div className="flex justify-center mb-12">
                    <button onClick={() => setIsFixed(true)} className="bg-green-600 hover:bg-green-500 text-white font-bold py-4 px-12 rounded-xl shadow-lg text-lg flex items-center gap-2">
                      <Play size={20} /> RUN FIXED PROGRAM
                    </button>
                  </div>
                ) : (
                  <motion.div initial={{ opacity: 0, y: 20 }} animate={{ opacity: 1, y: 0 }} className="space-y-12">

                    <Terminal title="bash">
                      <div className="text-gray-400">$ python price_total.py</div>
                      <div className="mt-2 text-white">Price: 10</div>
                      <div className="mt-4 text-green-400 font-bold">20</div>
                    </Terminal>

                    {/* 17. BEFORE / AFTER DEBUGGING (Strong visual) */}
                    <div className="grid grid-cols-1 md:grid-cols-2 gap-8 bg-black p-8 rounded-xl border border-gray-800">
                      <div className="text-center space-y-6">
                        <h4 className="text-red-500 font-black tracking-widest uppercase mb-4 pb-4 border-b border-red-900/50">BEFORE</h4>

                        <div className="flex items-center justify-center gap-8">
                          <div className="text-center">
                            <div className="font-mono text-gray-500 mb-2">price</div>
                            <div className="font-mono text-blue-400 text-xl bg-blue-900/20 px-3 py-1 rounded">"10"</div>
                            <div className="font-mono text-purple-400 text-sm mt-2">str</div>
                          </div>
                          <div className="text-gray-600 font-black text-xl">×</div>
                          <div className="text-center">
                            <div className="font-mono text-gray-500 mb-2">quantity</div>
                            <div className="font-mono text-blue-400 text-xl bg-blue-900/20 px-3 py-1 rounded">2</div>
                            <div className="font-mono text-purple-400 text-sm mt-2">int</div>
                          </div>
                        </div>

                        <ArrowDown className="mx-auto text-gray-700 my-4" />

                        <div className="font-mono text-orange-400 text-xl">"10" * 2</div>
                        <ArrowDown className="mx-auto text-gray-700 my-4" />
                        <div className="font-mono text-amber-500 font-bold text-2xl">"1010"</div>
                      </div>

                      <div className="text-center space-y-6 border-l border-gray-800 pl-8">
                        <h4 className="text-green-500 font-black tracking-widest uppercase mb-4 pb-4 border-b border-green-900/50">AFTER</h4>

                        <div className="flex items-center justify-center gap-8">
                          <div className="text-center">
                            <div className="font-mono text-gray-500 mb-2">price</div>
                            <div className="font-mono text-blue-400 text-xl bg-blue-900/20 px-3 py-1 rounded shadow-[0_0_15px_rgba(59,130,246,0.3)]">10</div>
                            <div className="font-mono text-green-400 text-sm mt-2">int</div>
                          </div>
                          <div className="text-gray-600 font-black text-xl">×</div>
                          <div className="text-center">
                            <div className="font-mono text-gray-500 mb-2">quantity</div>
                            <div className="font-mono text-blue-400 text-xl bg-blue-900/20 px-3 py-1 rounded">2</div>
                            <div className="font-mono text-green-400 text-sm mt-2">int</div>
                          </div>
                        </div>

                        <ArrowDown className="mx-auto text-gray-700 my-4" />

                        <div className="font-mono text-green-400 text-xl">10 * 2</div>
                        <ArrowDown className="mx-auto text-gray-700 my-4" />
                        <div className="font-mono text-green-500 font-bold text-3xl shadow-[0_0_30px_rgba(16,185,129,0.3)] inline-block px-6 py-2 rounded-lg bg-green-900/20">20</div>
                      </div>
                    </div>

                  </motion.div>
                )}
              </motion.div>
            )}
          </AnimatePresence>

        </div>
      </section>

      {/* 11. TRACE THE EXECUTION (Step debugger) */}
      <section className="space-y-8 pt-12">
        <SectionTitle badge="DEEP DIVE">Trace the Execution</SectionTitle>
        <p className="text-gray-300 text-lg">Step through the original buggy program to see exactly what happened.</p>

        <div className="bg-black border border-gray-800 rounded-2xl overflow-hidden flex flex-col md:flex-row">
          <div className="flex-1 bg-[#1e1e1e] border-r border-gray-800">
            <div className="px-4 py-3 bg-[#2d2d2d] border-b border-gray-800 text-xs font-mono text-gray-400 uppercase tracking-widest">Code</div>
            <div className="p-6 font-mono text-[15px] leading-[2.5]">
              <div className={`${traceStep >= 1 && traceStep <= 3 ? 'bg-blue-900/30 border-l-2 border-blue-500 px-2' : 'px-2 border-l-2 border-transparent'}`}>
                price = input("Price: ")
              </div>
              <div className={`${traceStep === 4 ? 'bg-blue-900/30 border-l-2 border-blue-500 px-2' : 'px-2 border-l-2 border-transparent'}`}>
                quantity = 2
              </div>
              <div className={`${traceStep >= 5 && traceStep <= 8 ? 'bg-blue-900/30 border-l-2 border-blue-500 px-2' : 'px-2 border-l-2 border-transparent'}`}>
                total = price * quantity
              </div>
            </div>

            <div className="border-t border-gray-800 p-4 bg-gray-900 flex justify-center gap-4">
              <button onClick={() => setTraceStep(Math.max(1, traceStep - 1))} disabled={traceStep === 1} className="px-4 py-2 bg-gray-800 disabled:opacity-50 rounded text-sm font-bold text-white transition-colors hover:bg-gray-700">Previous</button>
              <button onClick={() => setTraceStep(1)} className="px-4 py-2 bg-gray-800 rounded text-sm font-bold text-white transition-colors hover:bg-gray-700 flex items-center gap-1"><RefreshCw size={14} /> Reset</button>
              <button onClick={() => setTraceStep(Math.min(8, traceStep + 1))} disabled={traceStep === 8} className="px-6 py-2 bg-blue-600 disabled:bg-gray-700 rounded text-sm font-bold text-white transition-colors hover:bg-blue-500">Next Step</button>
            </div>
          </div>

          <div className="flex-1 p-8 flex flex-col items-center justify-center min-h-[300px]">
            <div className="text-gray-500 font-black tracking-widest mb-6">STEP {traceStep}</div>

            {traceStep === 1 && (
              <div className="text-center space-y-4">
                <div className="text-lg text-gray-300">User enters:</div>
                <div className="text-3xl font-mono text-white">10</div>
              </div>
            )}
            {traceStep === 2 && (
              <div className="text-center space-y-4">
                <div className="text-lg text-gray-300"><code className="text-purple-400">input()</code> returns:</div>
                <div className="text-3xl font-mono text-blue-400 bg-blue-900/20 px-6 py-2 rounded border border-blue-800">"10"</div>
              </div>
            )}
            {traceStep === 3 && (
              <div className="text-center space-y-4">
                <div className="text-lg text-gray-300"><code className="text-white">price</code> stores:</div>
                <div className="text-3xl font-mono text-blue-400 bg-blue-900/20 px-6 py-2 rounded border border-blue-800 mb-2">"10"</div>
                <div className="text-purple-400 font-mono text-lg bg-purple-900/20 px-4 py-1 rounded inline-block">Type: str</div>
              </div>
            )}
            {traceStep === 4 && (
              <div className="text-center space-y-4">
                <div className="text-lg text-gray-300"><code className="text-white">quantity</code> stores:</div>
                <div className="text-3xl font-mono text-blue-400 bg-blue-900/20 px-6 py-2 rounded border border-blue-800 mb-2">2</div>
                <div className="text-purple-400 font-mono text-lg bg-purple-900/20 px-4 py-1 rounded inline-block">Type: int</div>
              </div>
            )}
            {traceStep === 5 && (
              <div className="text-center space-y-4">
                <div className="text-lg text-gray-300">Python evaluates:</div>
                <div className="text-3xl font-mono text-white bg-gray-800 px-6 py-2 rounded border border-gray-700">price * quantity</div>
              </div>
            )}
            {traceStep === 6 && (
              <div className="text-center space-y-4">
                <div className="text-lg text-gray-300">Actual expression:</div>
                <div className="text-3xl font-mono text-orange-400 bg-orange-900/20 px-6 py-2 rounded border border-orange-800">"10" * 2</div>
              </div>
            )}
            {traceStep === 7 && (
              <div className="text-center space-y-4">
                <div className="text-lg text-gray-300">Result:</div>
                <div className="text-3xl font-mono text-amber-500 bg-amber-900/20 px-6 py-2 rounded border border-amber-800 font-bold">"1010"</div>
              </div>
            )}
            {traceStep === 8 && (
              <div className="text-center space-y-4">
                <div className="text-lg text-gray-300"><code className="text-white">total</code> stores:</div>
                <div className="text-3xl font-mono text-amber-500 bg-amber-900/20 px-6 py-2 rounded border border-amber-800 font-bold mb-2">"1010"</div>
                <div className="text-purple-400 font-mono text-lg bg-purple-900/20 px-4 py-1 rounded inline-block">Type: str</div>
              </div>
            )}
          </div>
        </div>
      </section>

      {/* 18. WHY THE ORIGINAL CODE WAS NOT BROKEN */}
      <section className="bg-gray-900/50 border border-gray-800 p-8 rounded-2xl">
        <h3 className="text-lg font-bold text-white mb-4 flex items-center gap-2"><FileText className="text-blue-400" /> Why the original code was not "broken"</h3>
        <p className="text-gray-300 text-lg mb-4 leading-relaxed">
          The computer did exactly what the operation meant for the types it received. The bug was not <em>"Python cannot multiply."</em> The issue was <em>"The program received text where the programmer expected a number."</em>
        </p>

        <div className="grid grid-cols-1 md:grid-cols-2 gap-8 max-w-3xl mx-auto">
          <div className="bg-black p-6 rounded-xl border border-gray-800 text-center">
            <div className="text-green-500 font-black tracking-widest text-sm mb-4">PROGRAMMER EXPECTATION</div>
            <div className="font-mono text-2xl text-white">price = 10</div>
          </div>
          <div className="bg-black p-6 rounded-xl border border-red-900/50 shadow-[0_0_20px_rgba(244,63,94,0.1)] text-center">
            <div className="text-red-500 font-black tracking-widest text-sm mb-4">ACTUAL VALUE</div>
            <div className="font-mono text-2xl text-red-400">price = "10"</div>
          </div>
        </div>
      </section>

      {/* 19. SECOND EXAMPLE */}
      <section className="space-y-8 pt-12 border-t border-gray-800">
        <SectionTitle badge="PRACTICE">Another Small Bug</SectionTitle>

        <div className="bg-[#111] border border-gray-800 rounded-2xl p-8">
          <div className="font-mono text-sm text-gray-400 mb-6 bg-[#1e1e1e] p-4 rounded-lg inline-block border border-gray-800">
            <div>age = input("Age: ")</div>
            <div className="mt-2">next_year = age + 1</div>
            <div className="mt-2">print(next_year)</div>
          </div>

          <div className="space-y-6">
            <p className="text-gray-300">User enters <code className="bg-gray-800 text-white px-2 rounded">22</code>. Let's investigate.</p>

            <div className="grid grid-cols-1 sm:grid-cols-3 gap-4">
              <div className="bg-black border border-gray-800 p-4 rounded-lg text-center">
                <div className="text-gray-500 font-mono text-xs tracking-widest mb-2">VALUE</div>
                <div className="font-mono text-blue-400 text-xl">"22"</div>
              </div>
              <div className="bg-black border border-gray-800 p-4 rounded-lg text-center">
                <div className="text-gray-500 font-mono text-xs tracking-widest mb-2">TYPE</div>
                <div className="font-mono text-purple-400 text-xl">str</div>
              </div>
              <div className="bg-black border border-gray-800 p-4 rounded-lg text-center">
                <div className="text-gray-500 font-mono text-xs tracking-widest mb-2">OPERATION</div>
                <div className="font-mono text-orange-400 text-xl">"22" + 1</div>
              </div>
            </div>

            <div className="bg-red-900/10 border border-red-900/30 p-6 rounded-lg text-center">
              <p className="text-red-300">This produces a <strong className="text-red-400">type mismatch</strong> (TypeError) rather than the intended arithmetic, because you cannot add a string and an integer.</p>
            </div>

            <div className="text-center font-mono text-lg mt-8 bg-green-900/10 border border-green-900/30 p-6 rounded-lg">
              <div className="text-green-400">age = <span className="font-bold">int(</span>input("Age: ")<span className="font-bold">)</span></div>
              <div className="mt-2 text-white">next_year = age + 1</div>
              <ArrowDown className="mx-auto text-green-500 my-4" />
              <div className="text-3xl text-green-500 font-bold">23</div>
            </div>
          </div>
        </div>
      </section>

      {/* 20. DEBUGGING INVESTIGATION BOARD */}
      <section className="pt-12">
        <div className="bg-[#1a1c23] border border-gray-700 shadow-2xl rounded-sm p-10 font-mono relative overflow-hidden">
          {/* Top file tab styling */}
          <div className="absolute top-0 left-0 w-full h-8 bg-[#2a2d38] border-b border-gray-700 flex items-center px-4">
            <div className="text-xs text-gray-400 tracking-widest">CASE FILE: TYPE MISMATCH</div>
          </div>

          <div className="mt-8 space-y-6 text-sm md:text-base">
            <div className="flex flex-col md:flex-row gap-4 border-b border-gray-800 pb-4">
              <div className="w-48 text-gray-500 tracking-widest uppercase">Unexpected Result:</div>
              <div className="text-amber-500 font-bold">1010</div>
            </div>

            <div className="flex flex-col md:flex-row gap-4 border-b border-gray-800 pb-4">
              <div className="w-48 text-gray-500 tracking-widest uppercase mt-2">Evidence Collected:</div>
              <div className="space-y-4">
                <div className="bg-black/50 p-3 rounded">
                  <div className="text-blue-300">price = "10"</div>
                  <div className="text-purple-400">type(price) = str</div>
                </div>
                <div className="bg-black/50 p-3 rounded">
                  <div className="text-blue-300">quantity = 2</div>
                  <div className="text-purple-400">type(quantity) = int</div>
                </div>
              </div>
            </div>

            <div className="flex flex-col md:flex-row gap-4 border-b border-gray-800 pb-4">
              <div className="w-48 text-gray-500 tracking-widest uppercase">Operation:</div>
              <div className="text-orange-400">"10" * 2</div>
            </div>

            <div className="flex flex-col md:flex-row gap-4 border-b border-gray-800 pb-4">
              <div className="w-48 text-gray-500 tracking-widest uppercase">Actual Behavior:</div>
              <div className="text-gray-300">string repetition</div>
            </div>

            <div className="flex flex-col md:flex-row gap-4 border-b border-gray-800 pb-4">
              <div className="w-48 text-gray-500 tracking-widest uppercase">Hypothesis:</div>
              <div className="text-yellow-400">price should be numeric</div>
            </div>

            <div className="flex flex-col md:flex-row gap-4 border-b border-gray-800 pb-4">
              <div className="w-48 text-gray-500 tracking-widest uppercase">Test:</div>
              <div className="text-cyan-400">type(price)</div>
            </div>

            <div className="flex flex-col md:flex-row gap-4 border-b border-gray-800 pb-4">
              <div className="w-48 text-gray-500 tracking-widest uppercase">Conclusion:</div>
              <div className="text-green-400 flex items-center gap-2"><CheckCircle2 size={16} /> Hypothesis confirmed.</div>
            </div>

            <div className="flex flex-col md:flex-row gap-4 pt-4">
              <div className="w-48 text-green-500 tracking-widest uppercase font-bold text-lg">Fix:</div>
              <div className="text-green-400 text-lg font-bold">int(input(...))</div>
            </div>
          </div>
        </div>
      </section>

      {/* 22 & 23. MINI CHALLENGES */}
      <section className="space-y-8 pt-12 border-t border-gray-800">
        <SectionTitle badge="QUIZ">What would you inspect?</SectionTitle>

        <div className="grid grid-cols-1 md:grid-cols-2 gap-8">
          <div className="bg-gray-900 border border-gray-800 rounded-xl p-6">
            <div className="font-mono text-sm text-gray-400 mb-4 bg-black p-3 rounded border border-gray-800">
              <div>price = input("Price: ")</div>
              <div>quantity = 2</div>
              <div>total = price * quantity</div>
            </div>
            <p className="mb-6 font-bold text-white">The result is unexpected. What should you inspect first?</p>

            <div className="space-y-3">
              {[
                { id: 'A', text: 'Rewrite the entire program.', correct: false },
                { id: 'B', text: 'Inspect the values and types.', correct: true },
                { id: 'C', text: 'Change the multiplication operator.', correct: false },
                { id: 'D', text: 'Restart Python.', correct: false },
              ].map(opt => (
                <button
                  key={opt.id}
                  onClick={() => setChallenge1(opt.id)}
                  className={`w-full p-3 rounded border text-left font-mono text-sm flex items-center gap-3 transition-colors
                        ${challenge1 === opt.id
                      ? opt.correct
                        ? 'bg-green-900/30 border-green-500 text-green-300'
                        : 'bg-red-900/30 border-red-500 text-red-300'
                      : 'bg-gray-800 border-gray-700 text-gray-300 hover:bg-gray-700'
                    }
                      `}
                >
                  <span className="font-bold">{opt.id}.</span> {opt.text}
                </button>
              ))}
            </div>
            {challenge1 === 'B' && (
              <div className="mt-4 p-3 bg-blue-900/20 border border-blue-500/30 text-blue-300 rounded text-sm">
                <CheckCircle2 className="inline mr-2" size={16} />
                Correct. Before changing code, collect evidence.
              </div>
            )}
          </div>

          <div className="bg-gray-900 border border-gray-800 rounded-xl p-6">
            <div className="font-mono text-sm text-gray-400 mb-4 bg-black p-3 rounded border border-gray-800">
              <div>score = input("Score: ")</div>
              <div>bonus = 10</div>
              <div>final = score + bonus</div>
            </div>
            <p className="mb-6 font-bold text-white">What should you inspect here?</p>

            <div className="space-y-3">
              {[
                { id: 'A', text: 'The result of final.', correct: false },
                { id: 'B', text: 'score and type(score)', correct: true },
                { id: 'C', text: 'The color of the terminal.', correct: false }
              ].map(opt => (
                <button
                  key={opt.id}
                  onClick={() => setChallenge2(opt.id)}
                  className={`w-full p-3 rounded border text-center font-mono text-sm transition-colors
                        ${challenge2 === opt.id
                      ? opt.correct
                        ? 'bg-green-900/30 border-green-500 text-green-300'
                        : 'bg-red-900/30 border-red-500 text-red-300'
                      : 'bg-gray-800 border-gray-700 text-gray-300 hover:bg-gray-700'
                    }
                      `}
                >
                  {opt.text}
                </button>
              ))}
            </div>
            {challenge2 === 'B' && (
              <div className="mt-4 p-4 bg-gray-950 border border-gray-800 rounded flex flex-col items-center gap-2">
                <div className="flex items-center gap-4 text-sm font-mono">
                  <span className="text-gray-400">score</span>
                  <ArrowRight className="text-gray-600" size={14} />
                  <span className="text-blue-400">"90"</span>
                </div>
                <div className="flex items-center gap-4 text-sm font-mono">
                  <span className="text-gray-400">type(score)</span>
                  <ArrowRight className="text-gray-600" size={14} />
                  <span className="text-purple-400">str</span>
                </div>
              </div>
            )}
          </div>
        </div>
      </section>

      {/* 24. ENGINEERING LOOP CONNECTION */}
      <section className="space-y-8 pt-12 border-t border-gray-800 text-center">
        <h2 className="text-3xl font-black text-white">The Engineering Loop</h2>
        <p className="text-gray-400 italic">"Debugging is not random code editing. It is evidence-based investigation."</p>

        <div className="flex flex-col md:flex-row items-center justify-center gap-8 bg-[#0a0a0a] pt-2 pb-12 rounded-2xl border border-gray-900 shadow-2xl">
          <div className="flex flex-col gap-4 font-mono font-bold text-gray-500 text-lg">
            <div>UNDERSTAND</div>
            <ArrowDown className="mx-auto text-gray-800" />
            <div>PREDICT</div>
            <ArrowDown className="mx-auto text-gray-800" />
            <div>CODE</div>
            <ArrowDown className="mx-auto text-gray-800" />
            <div>RUN</div>
            <ArrowDown className="mx-auto text-gray-800" />
            <div className="text-red-900 bg-red-900/10 px-4 py-1 rounded">BREAK</div>
            <ArrowDown className="mx-auto text-red-900/50" />
            <div className="text-amber-500 bg-amber-900/20 px-4 py-2 rounded border border-amber-900 shadow-[0_0_20px_rgba(245,158,11,0.2)]">DEBUG</div>
            <ArrowDown className="mx-auto text-amber-900/50" />
            <div className="text-green-900 bg-green-900/10 px-4 py-1 rounded">TEST</div>
            <ArrowDown className="mx-auto text-green-900/50" />
            <div>EXPLAIN</div>
          </div>

          <div className="hidden md:block w-px h-64 bg-gray-800"></div>

          <div className="flex flex-col gap-4 font-mono font-bold text-amber-500 text-lg text-left pl-8 border-l-2 md:border-l-0 border-gray-800">
            <div><span className="text-gray-600 mr-2">1</span> OBSERVE</div>
            <div><span className="text-gray-600 mr-2">2</span> INSPECT</div>
            <div><span className="text-gray-600 mr-2">3</span> HYPOTHESIZE</div>
            <div><span className="text-gray-600 mr-2">4</span> TEST</div>
            <div><span className="text-gray-600 mr-2">5</span> FIX</div>
          </div>
        </div>
      </section>

      {/* 27. FINAL RECAP */}
      <section className="bg-gradient-to-br from-gray-900 to-black p-12 rounded-3xl border border-gray-800 shadow-2xl">
        <h2 className="text-3xl font-black text-center mb-12 text-white">Rules of Debugging</h2>

        <div className="grid grid-cols-1 md:grid-cols-2 gap-8 max-w-4xl mx-auto">
          <div className="flex items-start gap-4">
            <div className="text-red-500 font-black text-2xl mt-1">1</div>
            <div>
              <h4 className="text-white font-bold text-lg mb-1">Don't change code immediately.</h4>
              <p className="text-gray-500 text-sm">Collect evidence first.</p>
            </div>
          </div>
          <div className="flex items-start gap-4">
            <div className="text-blue-500 font-black text-2xl mt-1">2</div>
            <div>
              <h4 className="text-white font-bold text-lg mb-1">Inspect the actual value.</h4>
              <p className="text-gray-500 text-sm">What data is present?</p>
            </div>
          </div>
          <div className="flex items-start gap-4">
            <div className="text-purple-500 font-black text-2xl mt-1">3</div>
            <div>
              <h4 className="text-white font-bold text-lg mb-1">Inspect the actual type.</h4>
              <p className="text-gray-500 text-sm">Is it a string or a number?</p>
            </div>
          </div>
          <div className="flex items-start gap-4">
            <div className="text-orange-500 font-black text-2xl mt-1">4</div>
            <div>
              <h4 className="text-white font-bold text-lg mb-1">Inspect the actual operation.</h4>
              <p className="text-gray-500 text-sm">What does Python do with those types?</p>
            </div>
          </div>
          <div className="flex items-start gap-4">
            <div className="text-gray-300 font-black text-2xl mt-1">5</div>
            <div>
              <h4 className="text-white font-bold text-lg mb-1">Compare expected vs actual.</h4>
              <p className="text-gray-500 text-sm">Find the disconnect.</p>
            </div>
          </div>
          <div className="flex items-start gap-4">
            <div className="text-yellow-500 font-black text-2xl mt-1">6</div>
            <div>
              <h4 className="text-white font-bold text-lg mb-1">Form a hypothesis.</h4>
              <p className="text-gray-500 text-sm">Guess the root cause.</p>
            </div>
          </div>
          <div className="flex items-start gap-4">
            <div className="text-cyan-500 font-black text-2xl mt-1">7</div>
            <div>
              <h4 className="text-white font-bold text-lg mb-1">Test the hypothesis.</h4>
              <p className="text-gray-500 text-sm">Run a small experiment (e.g. type()).</p>
            </div>
          </div>
          <div className="flex items-start gap-4">
            <div className="text-green-500 font-black text-2xl mt-1">8</div>
            <div>
              <h4 className="text-white font-bold text-lg mb-1">Only then change the code.</h4>
              <p className="text-gray-500 text-sm">Implement the fix with confidence.</p>
            </div>
          </div>
        </div>
      </section>

    </div>
  );
}
