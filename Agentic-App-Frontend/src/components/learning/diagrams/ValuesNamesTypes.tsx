import React from 'react';
import { Terminal, Lightbulb, Target, Star, Hash } from 'lucide-react';

export const ValuesNamesTypes: React.FC = () => {
  return (
    <div style={{
      width: '100%',
      color: '#f8fafc',
      fontFamily: 'system-ui, -apple-system, sans-serif',
      margin: '-15px 0 40px 0'
    }}>
      {/* Top Intro Section */}
      <div style={{ display: 'flex', justifyContent: 'space-between', alignItems: 'flex-start', marginBottom: '32px' }}>
        <p style={{ color: '#e2e8f0', fontSize: '1.15rem', lineHeight: 1.6, maxWidth: '420px', margin: 0 }}>
          Everything in Python is an object. An object has a value,
          a type, and sometimes a name.
        </p>
        <button style={{
          display: 'flex', alignItems: 'center', gap: '8px',
          background: 'rgba(168, 85, 247, 0.1)',
          border: '1px solid rgba(168, 85, 247, 0.3)',
          color: '#d8b4fe',
          padding: '8px 16px',
          borderRadius: '8px',
          fontSize: '0.85rem',
          fontWeight: 600,
          cursor: 'pointer',
          transition: 'all 0.2s'
        }}
        onMouseOver={(e) => e.currentTarget.style.background = 'rgba(168, 85, 247, 0.2)'}
        onMouseOut={(e) => e.currentTarget.style.background = 'rgba(168, 85, 247, 0.1)'}
        >
          <Terminal size={14} /> View in VS Code
        </button>
      </div>

      <div style={{ display: 'flex', flexDirection: 'column', gap: '24px' }}>
        
        {/* Step 1 */}
        <StepRow 
          num={1} 
          title="What is inside a Python Program?" 
          subtitle={<>Start with a <span style={{ color: '#d8b4fe' }}>value</span>:</>}
          code={<span style={{ color: '#2dd4bf' }}>22</span>}
          boxLabel="VALUE"
          boxColor="#a855f7"
          boxContent={<span style={{ color: '#d8b4fe' }}>22</span>}
          desc="This is a value. Right now Python only knows this value."
        />

        {/* Step 2 */}
        <StepRow 
          num={2} 
          title={<>Python can tell you its <span style={{ color: '#a855f7' }}>type</span>:</>} 
          code={<><span style={{ color: '#38bdf8' }}>type</span>(<span style={{ color: '#2dd4bf' }}>22</span>)</>}
          boxLabel="TYPE"
          boxColor="#0ea5e9"
          boxContent={<span style={{ color: '#2dd4bf' }}>&lt;class 'int'&gt;</span>}
          desc="Python knows that 22 is an integer."
        />

        {/* Step 3 */}
        <StepRow 
          num={3} 
          title="The result is:" 
          code={<><span style={{ color: '#38bdf8' }}>type</span>(<span style={{ color: '#2dd4bf' }}>22</span>)</>}
          boxLabel="RESULT"
          boxColor="#22c55e"
          boxContent={<span style={{ color: '#4ade80' }}>int</span>}
          desc={<>So the result is the type name: <span style={{ color: '#4ade80' }}>int</span></>}
        />

        {/* Step 4 */}
        <StepRow 
          num={4} 
          title="Now compare:" 
          code={<span style={{ color: '#fcd34d' }}>'22'</span>}
          boxLabel="VALUE"
          boxColor="#eab308"
          boxContent={<span style={{ color: '#fcd34d' }}>'22'</span>}
          desc="This looks similar, but it is a text."
        />

        {/* Step 5 - Comparison Table */}
        <div style={{ 
          background: 'rgba(24, 24, 27, 0.4)', 
          border: '1px solid rgba(255,255,255,0.05)', 
          borderRadius: '12px', 
          padding: '24px 32px' 
        }}>
          <div style={{ display: 'flex', alignItems: 'center', gap: '12px', marginBottom: '24px' }}>
            <div style={{ width: '28px', height: '28px', borderRadius: '50%', background: 'rgba(168, 85, 247, 0.2)', border: '1px solid rgba(168, 85, 247, 0.4)', display: 'flex', alignItems: 'center', justifyContent: 'center', color: '#d8b4fe', fontSize: '0.85rem', fontWeight: 700 }}>5</div>
            <h3 style={{ margin: 0, fontSize: '1.1rem', fontWeight: 700, color: '#f8fafc' }}>So these are different:</h3>
          </div>

          <table style={{ width: '100%', borderCollapse: 'collapse', marginTop: '16px' }}>
            <thead>
              <tr>
                <th style={{ width: '30%', borderBottom: '1px solid rgba(255,255,255,0.05)', padding: '16px' }}></th>
                <th style={{ width: '35%', borderBottom: '1px solid rgba(255,255,255,0.05)', padding: '16px', textAlign: 'center', fontSize: '1.1rem', fontWeight: 700, color: '#2dd4bf', borderLeft: '1px solid rgba(255,255,255,0.05)' }}>22</th>
                <th style={{ width: '35%', borderBottom: '1px solid rgba(255,255,255,0.05)', padding: '16px', textAlign: 'center', fontSize: '1.1rem', fontWeight: 700, color: '#fcd34d', borderLeft: '1px solid rgba(255,255,255,0.05)' }}>'22'</th>
              </tr>
            </thead>
            <tbody>
              {/* Value Row */}
              <tr>
                <td style={{ padding: '16px', borderBottom: '1px solid rgba(255,255,255,0.05)', display: 'flex', alignItems: 'center', gap: '16px' }}>
                  <div style={{ width: '32px', height: '32px', borderRadius: '50%', background: 'rgba(56, 189, 248, 0.1)', border: '1px solid rgba(56, 189, 248, 0.3)', display: 'flex', alignItems: 'center', justifyContent: 'center', color: '#38bdf8', fontSize: '0.75rem', fontWeight: 600 }}>123</div>
                  <span style={{ fontSize: '0.95rem', color: '#f8fafc', fontWeight: 500 }}>Value</span>
                </td>
                <td style={{ padding: '16px', borderBottom: '1px solid rgba(255,255,255,0.05)', textAlign: 'center', borderLeft: '1px solid rgba(255,255,255,0.05)', color: '#f8fafc' }}>22</td>
                <td style={{ padding: '16px', borderBottom: '1px solid rgba(255,255,255,0.05)', textAlign: 'center', borderLeft: '1px solid rgba(255,255,255,0.05)', color: '#f8fafc' }}>'22'</td>
              </tr>
              {/* Type Row */}
              <tr>
                <td style={{ padding: '16px', borderBottom: '1px solid rgba(255,255,255,0.05)', display: 'flex', alignItems: 'center', gap: '16px' }}>
                  <div style={{ width: '32px', height: '32px', borderRadius: '50%', background: 'rgba(56, 189, 248, 0.1)', border: '1px solid rgba(56, 189, 248, 0.3)', display: 'flex', alignItems: 'center', justifyContent: 'center', color: '#38bdf8', fontSize: '1rem', fontWeight: 600, fontFamily: 'serif' }}>T</div>
                  <span style={{ fontSize: '0.95rem', color: '#f8fafc', fontWeight: 500 }}>Type</span>
                </td>
                <td style={{ padding: '16px', borderBottom: '1px solid rgba(255,255,255,0.05)', textAlign: 'center', borderLeft: '1px solid rgba(255,255,255,0.05)', color: '#4ade80', fontFamily: 'monospace', fontSize: '1.05rem' }}>int</td>
                <td style={{ padding: '16px', borderBottom: '1px solid rgba(255,255,255,0.05)', textAlign: 'center', borderLeft: '1px solid rgba(255,255,255,0.05)', color: '#a3e635', fontFamily: 'monospace', fontSize: '1.05rem' }}>str</td>
              </tr>
              {/* Meaning Row */}
              <tr>
                <td style={{ padding: '16px', borderBottom: '1px solid rgba(255,255,255,0.05)', display: 'flex', alignItems: 'center', gap: '16px' }}>
                  <div style={{ width: '32px', height: '32px', borderRadius: '50%', background: 'rgba(234, 179, 8, 0.1)', border: '1px solid rgba(234, 179, 8, 0.3)', display: 'flex', alignItems: 'center', justifyContent: 'center', color: '#eab308' }}>
                    <Hash size={16} />
                  </div>
                  <span style={{ fontSize: '0.95rem', color: '#f8fafc', fontWeight: 500 }}>Meaning</span>
                </td>
                <td style={{ padding: '16px', borderBottom: '1px solid rgba(255,255,255,0.05)', textAlign: 'center', borderLeft: '1px solid rgba(255,255,255,0.05)', color: '#a1a1aa', fontSize: '0.9rem' }}>A number (integer)</td>
                <td style={{ padding: '16px', borderBottom: '1px solid rgba(255,255,255,0.05)', textAlign: 'center', borderLeft: '1px solid rgba(255,255,255,0.05)', color: '#a1a1aa', fontSize: '0.9rem' }}>A text (string)</td>
              </tr>
              {/* Example Use Row */}
              <tr>
                <td style={{ padding: '16px', display: 'flex', alignItems: 'center', gap: '16px' }}>
                  <div style={{ width: '32px', height: '32px', borderRadius: '50%', background: 'rgba(234, 179, 8, 0.1)', border: '1px solid rgba(234, 179, 8, 0.3)', display: 'flex', alignItems: 'center', justifyContent: 'center', color: '#eab308' }}>
                    <Lightbulb size={16} />
                  </div>
                  <span style={{ fontSize: '0.95rem', color: '#f8fafc', fontWeight: 500 }}>Example Use</span>
                </td>
                <td style={{ padding: '16px', textAlign: 'center', borderLeft: '1px solid rgba(255,255,255,0.05)', color: '#a1a1aa', fontSize: '0.9rem' }}>Calculations</td>
                <td style={{ padding: '16px', textAlign: 'center', borderLeft: '1px solid rgba(255,255,255,0.05)', color: '#a1a1aa', fontSize: '0.9rem' }}>Text, names, messages</td>
              </tr>
            </tbody>
          </table>
        </div>

        {/* Quick Takeaway Card */}
        <div style={{ 
          marginTop: '16px',
          background: 'rgba(24, 24, 27, 0.6)', 
          border: '1px solid rgba(255,255,255,0.05)', 
          borderRadius: '16px', 
          padding: '32px',
          display: 'flex',
          gap: '24px',
          alignItems: 'center'
        }}>
          <div style={{ flexShrink: 0, width: '80px', height: '80px', display: 'flex', alignItems: 'center', justifyContent: 'center', position: 'relative' }}>
             {/* Target Icon Graphic */}
             <div style={{ position: 'absolute', inset: 0, border: '1px solid rgba(168, 85, 247, 0.2)', borderRadius: '50%' }}></div>
             <div style={{ position: 'absolute', inset: '15px', border: '1px solid rgba(168, 85, 247, 0.4)', borderRadius: '50%' }}></div>
             <Target size={40} color="#a855f7" strokeWidth={1.5} />
          </div>
          <div style={{ flex: 1 }}>
            <h4 style={{ margin: '0 0 8px 0', fontSize: '1.1rem', color: '#d8b4fe', fontWeight: 600 }}>Quick Takeaway</h4>
            <p style={{ margin: '0 0 16px 0', color: '#a1a1aa', fontSize: '0.95rem', lineHeight: 1.5 }}>
              Even if two things look the same, Python may see them differently based on their type.
            </p>
            <div style={{ 
              display: 'inline-flex', alignItems: 'center', gap: '8px', 
              background: 'rgba(168, 85, 247, 0.1)', 
              border: '1px solid rgba(168, 85, 247, 0.2)', 
              padding: '10px 16px', 
              borderRadius: '8px',
              color: '#e9d5ff',
              fontSize: '0.9rem',
              fontWeight: 500
            }}>
              <Star size={16} fill="#a855f7" color="#a855f7" /> Always check the type when you are not sure.
            </div>
          </div>
        </div>

      </div>
    </div>
  );
};

// Helper Sub-component for Steps 1-4
const StepRow: React.FC<{
  num: number;
  title: React.ReactNode;
  subtitle?: React.ReactNode;
  code: React.ReactNode;
  boxLabel: string;
  boxColor: string;
  boxContent: React.ReactNode;
  desc: React.ReactNode;
}> = ({ num, title, subtitle, code, boxLabel, boxColor, boxContent, desc }) => {
  return (
    <div style={{ 
      background: 'rgba(24, 24, 27, 0.4)', 
      border: '1px solid rgba(255,255,255,0.05)', 
      borderRadius: '12px', 
      padding: '24px',
      display: 'flex',
      flexDirection: 'column',
      gap: '16px'
    }}>
      <div style={{ display: 'flex', alignItems: 'center', gap: '12px' }}>
        <div style={{ width: '28px', height: '28px', borderRadius: '50%', background: 'rgba(168, 85, 247, 0.2)', border: '1px solid rgba(168, 85, 247, 0.4)', display: 'flex', alignItems: 'center', justifyContent: 'center', color: '#d8b4fe', fontSize: '0.85rem', fontWeight: 700 }}>{num}</div>
        <h3 style={{ margin: 0, fontSize: '1.1rem', fontWeight: 700, color: '#f8fafc' }}>{title}</h3>
      </div>
      
      {subtitle && <div style={{ fontSize: '0.9rem', color: '#a1a1aa', marginLeft: '40px' }}>{subtitle}</div>}

      <div style={{ display: 'flex', alignItems: 'center', gap: '16px', marginLeft: '40px', marginTop: '8px' }}>
        
        {/* Code Editor Mockup */}
        <div style={{ 
          background: '#18181b', 
          border: '1px solid #27272a', 
          borderRadius: '8px', 
          width: '240px',
          flexShrink: 0,
          overflow: 'hidden',
          display: 'flex',
          flexDirection: 'column',
          boxShadow: '0 4px 10px rgba(0,0,0,0.2)'
        }}>
          <div style={{ background: '#27272a', padding: '6px 12px', display: 'flex', alignItems: 'center', gap: '6px', fontSize: '0.75rem', color: '#a1a1aa', borderBottom: '1px solid #3f3f46', width: 'fit-content', borderRight: '1px solid #3f3f46', borderRadius: '0 8px 0 0' }}>
            <span style={{ color: '#38bdf8' }}>{"</>"}</span> main.py
          </div>
          <div style={{ padding: '16px 20px', fontFamily: '"Fira Code", monospace', fontSize: '0.95rem', display: 'flex', gap: '16px' }}>
            <span style={{ color: '#52525b' }}>1</span>
            <div>{code}</div>
          </div>
        </div>

        {/* Dashed Arrow */}
        <div style={{ display: 'flex', alignItems: 'center', color: '#a855f7', opacity: 0.8, flex: 1, minWidth: '40px', justifyContent: 'center' }}>
          <div style={{ height: '0px', flex: 1, borderTop: '2px dashed #a855f7' }}></div>
          <div style={{ 
            width: '0', height: '0', 
            borderTop: '5px solid transparent', 
            borderBottom: '5px solid transparent', 
            borderLeft: '8px solid #a855f7',
            marginLeft: '-2px'
          }}></div>
        </div>

        {/* Info Box */}
        <div style={{ position: 'relative', width: '140px', height: '64px', border: `1px solid ${boxColor}`, borderRadius: '8px', background: 'rgba(0,0,0,0.3)', display: 'flex', alignItems: 'center', justifyContent: 'center', fontFamily: '"Fira Code", monospace', fontSize: '1.1rem', fontWeight: 600, boxShadow: `0 0 20px ${boxColor}15`, flexShrink: 0 }}>
          <div style={{ position: 'absolute', top: '-10px', background: '#09090b', padding: '0 8px', fontSize: '0.65rem', fontWeight: 700, color: boxColor, letterSpacing: '1px', textTransform: 'uppercase' }}>
            {boxLabel}
          </div>
          {boxContent}
        </div>

        {/* Description Text */}
        <div style={{ flex: 1, fontSize: '0.9rem', color: '#f8fafc', fontWeight: 500, lineHeight: 1.5, marginLeft: '12px', minWidth: '100px' }}>
          {desc}
        </div>

      </div>
    </div>
  );
};
