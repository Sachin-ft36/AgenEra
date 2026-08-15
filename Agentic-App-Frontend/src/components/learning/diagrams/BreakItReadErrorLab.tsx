import React, { useState, useEffect } from 'react';
import { Play, AlertTriangle, Bug, ArrowRight, Search, Zap, Code, ShieldAlert } from 'lucide-react';
import { useLearningStore } from '../../../store/useLearningStore';
import { InteractionBlock } from '../blocks/InteractionBlock';

export const BreakItReadErrorLab: React.FC = () => {
  const { activeTaskId, recordEvidence } = useLearningStore();
  const [activeTab, setActiveTab] = useState<'type_error' | 'value_error'>('type_error');
  const [runState, setRunState] = useState(0); // 0 = idle, 1 = running, 2 = error, 3 = analysis

  useEffect(() => {
    if (runState === 3 && activeTaskId) {
      if (activeTab === 'type_error') recordEvidence(activeTaskId, 'req_bire_type_error', true);
      if (activeTab === 'value_error') recordEvidence(activeTaskId, 'req_bire_value_error', true);
    }
  }, [runState, activeTab, activeTaskId, recordEvidence]);

  const handleRun = () => {
    if (runState > 0) return;
    setRunState(1);
    
    // Simulate runtime
    setTimeout(() => {
      setRunState(2);
      
      // Auto-trigger analysis after seeing the error
      setTimeout(() => {
        setRunState(3);
      }, 1500);
    }, 800);
  };

  const reset = (tab: 'type_error' | 'value_error') => {
    setActiveTab(tab);
    setRunState(0);
  };

  return (
    <div style={{ margin: '40px 0', fontFamily: '"Inter", sans-serif' }}>
      
      {/* Tabs */}
      <div style={{ display: 'flex', gap: '12px', marginBottom: '24px', flexWrap: 'wrap' }}>
        <button 
          onClick={() => reset('type_error')}
          style={{ 
            background: activeTab === 'type_error' ? 'rgba(239, 68, 68, 0.15)' : 'rgba(255,255,255,0.03)',
            border: activeTab === 'type_error' ? '1px solid rgba(239, 68, 68, 0.4)' : '1px solid rgba(255,255,255,0.1)',
            color: activeTab === 'type_error' ? '#fca5a5' : '#a1a1aa',
            padding: '10px 20px', borderRadius: '8px', fontSize: '0.95rem', fontWeight: 600, cursor: 'pointer',
            display: 'flex', alignItems: 'center', gap: '8px', transition: 'all 0.2s'
          }}
        >
          <Bug size={16} /> Error 1: TypeError
        </button>
        
        <button 
          onClick={() => reset('value_error')}
          style={{ 
            background: activeTab === 'value_error' ? 'rgba(249, 115, 22, 0.15)' : 'rgba(255,255,255,0.03)',
            border: activeTab === 'value_error' ? '1px solid rgba(249, 115, 22, 0.4)' : '1px solid rgba(255,255,255,0.1)',
            color: activeTab === 'value_error' ? '#fdba74' : '#a1a1aa',
            padding: '10px 20px', borderRadius: '8px', fontSize: '0.95rem', fontWeight: 600, cursor: 'pointer',
            display: 'flex', alignItems: 'center', gap: '8px', transition: 'all 0.2s'
          }}
        >
          <ShieldAlert size={16} /> Error 2: ValueError
        </button>
      </div>

      <InteractionBlock type="interactive" isCompleted={runState === 3}>
      <div style={{ display: 'flex', gap: '24px', flexWrap: 'wrap' }}>
        
        {/* Code & Terminal Section */}
        <div style={{ flex: '1 1 350px', display: 'flex', flexDirection: 'column', gap: '16px' }}>
          
          {/* Editor */}
          <div style={{ background: '#18181b', borderRadius: '12px', border: '1px solid #27272a', overflow: 'hidden' }}>
            <div style={{ background: '#27272a', padding: '12px 16px', display: 'flex', justifyContent: 'space-between', alignItems: 'center' }}>
              <div style={{ color: '#a1a1aa', fontSize: '0.85rem', display: 'flex', alignItems: 'center', gap: '8px' }}>
                <Code size={14} /> main.py
              </div>
              <button 
                onClick={handleRun}
                disabled={runState > 0}
                style={{
                  display: 'flex', alignItems: 'center', gap: '6px', 
                  background: runState === 0 ? '#4f46e5' : '#3f3f46',
                  border: 'none', color: '#fff', 
                  padding: '6px 16px', borderRadius: '6px',
                  cursor: runState === 0 ? 'pointer' : 'not-allowed', fontWeight: 600, fontSize: '0.85rem',
                  boxShadow: runState === 0 ? '0 2px 10px rgba(79,70,229,0.3)' : 'none',
                }}
              >
                {runState > 0 ? <Zap size={14} /> : <Play size={14} />} 
                {runState === 0 ? 'Run Code' : runState === 1 ? 'Running...' : 'Crashed'}
              </button>
            </div>
            
            <div style={{ padding: '24px', fontFamily: '"JetBrains Mono", monospace', fontSize: '1rem', lineHeight: 1.7, color: '#e2e8f0' }}>
              {activeTab === 'type_error' ? (
                <>
                  <div><span style={{ color: '#9cdcfe' }}>age</span> = <span style={{ color: '#dcdcaa' }}>input</span>(<span style={{ color: '#ce9178' }}>"Age: "</span>)</div>
                  <div><span style={{ color: '#dcdcaa' }}>print</span>(<span style={{ color: '#9cdcfe' }}>age</span> + <span style={{ color: '#b5cea8' }}>5</span>)</div>
                </>
              ) : (
                <>
                  <div><span style={{ color: '#9cdcfe' }}>age</span> = <span style={{ color: '#4ec9b0' }}>int</span>(<span style={{ color: '#dcdcaa' }}>input</span>(<span style={{ color: '#ce9178' }}>"Age: "</span>))</div>
                  <div><span style={{ color: '#dcdcaa' }}>print</span>(<span style={{ color: '#9cdcfe' }}>age</span> + <span style={{ color: '#b5cea8' }}>5</span>)</div>
                </>
              )}
            </div>
          </div>

          {/* Terminal */}
          <div style={{ background: '#000', borderRadius: '12px', border: '1px solid #27272a', padding: '20px', fontFamily: '"JetBrains Mono", monospace', minHeight: '160px' }}>
            {runState > 0 && (
              <>
                <div style={{ color: '#fff', marginBottom: '8px' }}>
                  Age: <span style={{ color: '#a1a1aa' }}>{activeTab === 'type_error' ? '25' : 'abc'}</span>
                </div>
                {runState >= 2 && (
                  <div style={{ color: '#ef4444', animation: 'fadeIn 0.3s', fontSize: '0.9rem', lineHeight: '1.5' }}>
                    <div>Traceback (most recent call last):</div>
                    <div>  File "main.py", line {activeTab === 'type_error' ? '2' : '1'}, in &lt;module&gt;</div>
                    
                    {activeTab === 'type_error' ? (
                      <>
                        <div>    print(age + 5)</div>
                        <div>          ~~~~^~~</div>
                        <div style={{ fontWeight: 'bold', marginTop: '4px' }}>TypeError: can only concatenate str (not "int") to str</div>
                      </>
                    ) : (
                      <>
                        <div>    age = int(input("Age: "))</div>
                        <div>          ^^^^^^^^^^^^^^^^^^^</div>
                        <div style={{ fontWeight: 'bold', marginTop: '4px' }}>ValueError: invalid literal for int() with base 10: 'abc'</div>
                      </>
                    )}
                  </div>
                )}
              </>
            )}
          </div>
        </div>

        {/* Debugging Analysis Section */}
        <div style={{ flex: '1 1 350px' }}>
          <div style={{ background: 'var(--bg-panel)', borderRadius: '12px', border: '1px solid rgba(255,255,255,0.05)', padding: '24px', height: '100%', display: 'flex', flexDirection: 'column' }}>
            <h3 style={{ margin: '0 0 20px 0', fontSize: '1.1rem', display: 'flex', alignItems: 'center', gap: '8px', color: '#f8fafc' }}>
              <Search color="#38bdf8" size={20} /> Debugging Evidence
            </h3>
            
            {runState < 3 ? (
              <div style={{ flex: 1, display: 'flex', flexDirection: 'column', alignItems: 'center', justifyContent: 'center', color: '#71717a', gap: '12px', textAlign: 'center' }}>
                <Bug size={32} opacity={0.5} />
                <p>Run the code to generate the error.<br/>Do not guess, read the evidence.</p>
              </div>
            ) : (
              <div style={{ display: 'flex', flexDirection: 'column', gap: '16px', animation: 'fadeIn 0.5s' }}>
                
                {/* Read the Error */}
                <div style={{ background: 'rgba(239, 68, 68, 0.05)', borderLeft: '3px solid #ef4444', padding: '12px 16px', borderRadius: '0 8px 8px 0' }}>
                  <div style={{ fontSize: '0.8rem', color: '#fca5a5', fontWeight: 700, textTransform: 'uppercase', letterSpacing: '1px', marginBottom: '4px' }}>1. Read the Error</div>
                  <div style={{ color: '#fff', fontSize: '0.95rem' }}>
                    {activeTab === 'type_error' ? (
                      <><strong>TypeError:</strong> Python is complaining that the operation (`+`) doesn't make sense for the types of data you gave it.</>
                    ) : (
                      <><strong>ValueError:</strong> Python is complaining that the value is the wrong format for the function `int()`.</>
                    )}
                  </div>
                </div>

                <div style={{ display: 'flex', justifyContent: 'center', color: '#3f3f46' }}><ArrowRight size={16} style={{ transform: 'rotate(90deg)' }}/></div>

                {/* Inspect Values & Types */}
                <div style={{ background: 'rgba(56, 189, 248, 0.05)', borderLeft: '3px solid #38bdf8', padding: '12px 16px', borderRadius: '0 8px 8px 0' }}>
                  <div style={{ fontSize: '0.8rem', color: '#7dd3fc', fontWeight: 700, textTransform: 'uppercase', letterSpacing: '1px', marginBottom: '4px' }}>2. Inspect Values & Types</div>
                  <div style={{ color: '#cbd5e1', fontSize: '0.95rem' }}>
                    {activeTab === 'type_error' ? (
                      <ul style={{ margin: 0, paddingLeft: '20px', lineHeight: '1.6' }}>
                        <li><code>age</code> has value <code>"25"</code> and type <strong style={{color:'#a855f7'}}>str</strong> (because `input()` always returns text).</li>
                        <li><code>5</code> has value <code>5</code> and type <strong style={{color:'#10b981'}}>int</strong>.</li>
                      </ul>
                    ) : (
                      <ul style={{ margin: 0, paddingLeft: '20px', lineHeight: '1.6' }}>
                        <li>The user typed <code>"abc"</code>.</li>
                        <li>The <code>int()</code> function was asked to turn <code>"abc"</code> into an integer.</li>
                      </ul>
                    )}
                  </div>
                </div>

                <div style={{ display: 'flex', justifyContent: 'center', color: '#3f3f46' }}><ArrowRight size={16} style={{ transform: 'rotate(90deg)' }}/></div>

                {/* The Conclusion */}
                <div style={{ background: 'rgba(16, 185, 129, 0.05)', borderLeft: '3px solid #10b981', padding: '12px 16px', borderRadius: '0 8px 8px 0' }}>
                  <div style={{ fontSize: '0.8rem', color: '#6ee7b7', fontWeight: 700, textTransform: 'uppercase', letterSpacing: '1px', marginBottom: '4px' }}>3. The Conclusion</div>
                  <div style={{ color: '#fff', fontSize: '0.95rem', fontWeight: 500 }}>
                    {activeTab === 'type_error' ? (
                      <>You cannot mathematically add a string of text (`"25"`) to a number (`5`). You must convert the text to an integer first using <code>int()</code>.</>
                    ) : (
                      <>You cannot mathematically convert the letters `"abc"` into a number. Real programs must validate input before blindly converting it.</>
                    )}
                  </div>
                </div>

              </div>
            )}
          </div>
        </div>
      </div>
      </InteractionBlock>
    </div>
  );
};
