import React from 'react';
import { User, Monitor, Loader2 } from 'lucide-react';

export const ProgramExampleDiagram: React.FC = () => {
  return (
    <div style={{ margin: '32px 0', fontFamily: '"Inter", sans-serif' }}>
      <div style={{ display: 'flex', alignItems: 'center', gap: '8px', marginBottom: '8px' }}>
        <div style={{ width: '4px', height: '16px', background: '#c084fc', borderRadius: '2px' }}></div>
        <div style={{ fontSize: '1.1rem', fontWeight: 700, color: '#f1f5f9' }}>Example</div>
      </div>
      <div style={{ fontSize: '0.8rem', color: '#94a3b8', marginBottom: '16px' }}>Let's see this in action.</div>

      <div style={{
        background: '#090a0d',
        border: '1px solid var(--border-color)',
        borderRadius: '12px',
        display: 'flex',
        alignItems: 'stretch',
        overflow: 'hidden'
      }}>
        {/* STEP 1: INPUT */}
        <div style={{ flex: 1, padding: '24px', borderRight: '1px solid var(--border-color)', display: 'flex', flexDirection: 'column', alignItems: 'center', gap: '20px' }}>
          <div style={{ display: 'flex', alignItems: 'center', gap: '8px' }}>
            <div style={{ width: '20px', height: '20px', borderRadius: '50%', background: 'rgba(59, 130, 246, 0.1)', border: '1px solid rgba(59, 130, 246, 0.4)', display: 'flex', alignItems: 'center', justifyContent: 'center', fontSize: '0.7rem', color: '#60a5fa', fontWeight: 700 }}>1</div>
            <div style={{ fontSize: '0.85rem', fontWeight: 700, color: '#60a5fa' }}>INPUT</div>
          </div>
          
          <div style={{ display: 'flex', alignItems: 'center', gap: '16px', width: '100%' }}>
            <div style={{ width: '48px', height: '48px', borderRadius: '50%', border: '1px solid rgba(59, 130, 246, 0.4)', display: 'flex', alignItems: 'center', justifyContent: 'center', color: '#60a5fa', flexShrink: 0 }}>
              <User size={24} />
            </div>
            <div style={{ display: 'flex', flexDirection: 'column', gap: '8px', flex: 1 }}>
              <div style={{ fontSize: '0.75rem', color: '#cbd5e1' }}>User types:</div>
              <div style={{ background: '#0a0d14', border: '1px solid rgba(255,255,255,0.05)', borderRadius: '6px', padding: '8px 12px', fontFamily: '"Fira Code", monospace', fontSize: '0.8rem', color: '#60a5fa' }}>Sachin</div>
            </div>
          </div>
          <div style={{ fontSize: '0.75rem', color: '#94a3b8', marginTop: 'auto' }}>This is the input.</div>
        </div>

        {/* STEP 2: PROGRAM */}
        <div style={{ flex: 1.2, padding: '24px', borderRight: '1px solid var(--border-color)', display: 'flex', flexDirection: 'column', alignItems: 'center', gap: '20px' }}>
          <div style={{ display: 'flex', alignItems: 'center', gap: '8px' }}>
            <div style={{ width: '20px', height: '20px', borderRadius: '50%', background: 'rgba(168, 85, 247, 0.1)', border: '1px solid rgba(168, 85, 247, 0.4)', display: 'flex', alignItems: 'center', justifyContent: 'center', fontSize: '0.7rem', color: '#c084fc', fontWeight: 700 }}>2</div>
            <div style={{ fontSize: '0.85rem', fontWeight: 700, color: '#c084fc' }}>PROGRAM</div>
          </div>
          
          <div style={{ background: '#0a0a0c', border: '1px solid rgba(255,255,255,0.05)', borderRadius: '8px', padding: '16px', width: '100%', fontFamily: '"Fira Code", monospace', fontSize: '0.75rem', display: 'flex', flexDirection: 'column', gap: '8px' }}>
            <div style={{ display: 'flex', gap: '16px' }}>
              <span style={{ color: '#475569' }}>1</span>
              <span><span style={{ color: '#e2e8f0' }}>name</span> <span style={{ color: '#c084fc' }}>=</span> <span style={{ color: '#34d399' }}>input</span>(<span style={{ color: '#fca5a5' }}>"What is your name? "</span>)</span>
            </div>
            <div style={{ display: 'flex', gap: '16px' }}>
              <span style={{ color: '#475569' }}>2</span>
              <span><span style={{ color: '#34d399' }}>print</span>(<span style={{ color: '#fca5a5' }}>"Hello"</span>, <span style={{ color: '#e2e8f0' }}>name</span> <span style={{ color: '#c084fc' }}>+</span> <span style={{ color: '#fca5a5' }}>"!"</span>)</span>
            </div>
          </div>
          <div style={{ fontSize: '0.75rem', color: '#94a3b8', marginTop: 'auto' }}>This is the Python code.</div>
        </div>

        {/* STEP 3: PROCESS */}
        <div style={{ flex: 1, padding: '24px', borderRight: '1px solid var(--border-color)', display: 'flex', flexDirection: 'column', alignItems: 'center', gap: '20px' }}>
          <div style={{ display: 'flex', alignItems: 'center', gap: '8px' }}>
            <div style={{ width: '20px', height: '20px', borderRadius: '50%', background: 'rgba(168, 85, 247, 0.1)', border: '1px solid rgba(168, 85, 247, 0.4)', display: 'flex', alignItems: 'center', justifyContent: 'center', fontSize: '0.7rem', color: '#c084fc', fontWeight: 700 }}>3</div>
            <div style={{ fontSize: '0.85rem', fontWeight: 700, color: '#c084fc' }}>PROCESS</div>
          </div>
          
          <div style={{ width: '48px', height: '48px', color: '#c084fc', display: 'flex', alignItems: 'center', justifyContent: 'center' }}>
            <style>{`@keyframes spin-slow { from { transform: rotate(0deg); } to { transform: rotate(360deg); } }`}</style>
            <Loader2 size={32} style={{ animation: 'spin-slow 4s linear infinite' }} />
          </div>
          
          <div style={{ fontSize: '0.75rem', color: '#cbd5e1', textAlign: 'center', lineHeight: 1.5 }}>
            Python reads the input, processes it, and prepares the output.
          </div>
        </div>

        {/* STEP 4: OUTPUT */}
        <div style={{ flex: 1, padding: '24px', display: 'flex', flexDirection: 'column', alignItems: 'center', gap: '20px' }}>
          <div style={{ display: 'flex', alignItems: 'center', gap: '8px' }}>
            <div style={{ width: '20px', height: '20px', borderRadius: '50%', background: 'rgba(16, 185, 129, 0.1)', border: '1px solid rgba(16, 185, 129, 0.4)', display: 'flex', alignItems: 'center', justifyContent: 'center', fontSize: '0.7rem', color: '#34d399', fontWeight: 700 }}>4</div>
            <div style={{ fontSize: '0.85rem', fontWeight: 700, color: '#34d399' }}>OUTPUT</div>
          </div>
          
          <div style={{ display: 'flex', alignItems: 'center', gap: '16px', width: '100%' }}>
            <div style={{ width: '48px', height: '48px', borderRadius: '50%', border: '1px solid rgba(16, 185, 129, 0.4)', display: 'flex', alignItems: 'center', justifyContent: 'center', color: '#34d399', flexShrink: 0 }}>
              <Monitor size={24} />
            </div>
            <div style={{ display: 'flex', flexDirection: 'column', gap: '8px', flex: 1 }}>
              <div style={{ fontSize: '0.75rem', color: '#cbd5e1' }}>Program displays:</div>
              <div style={{ background: '#0a1410', border: '1px solid rgba(255,255,255,0.05)', borderRadius: '6px', padding: '8px 12px', fontFamily: '"Fira Code", monospace', fontSize: '0.8rem', color: '#34d399' }}>Hello Sachin!</div>
            </div>
          </div>
          <div style={{ fontSize: '0.75rem', color: '#94a3b8', marginTop: 'auto' }}>This is the output.</div>
        </div>
      </div>
    </div>
  );
};
