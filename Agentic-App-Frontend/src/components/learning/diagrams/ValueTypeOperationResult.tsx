import React, { useState } from 'react';
import { ArrowRight, Terminal, RefreshCw, CheckCircle2, XIcon } from 'lucide-react';
import { useLearningStore } from '../../../store/useLearningStore';

// Helper Sub-component for Steps mimicking Day 1 aesthetic
const StepRow: React.FC<{
  num: number | string;
  title: React.ReactNode;
  subtitle?: React.ReactNode;
  code?: React.ReactNode;
  boxLabel: string;
  boxColor: string;
  boxContent: React.ReactNode;
  desc: React.ReactNode;
  isVertical?: boolean;
}> = ({ num, title, subtitle, code, boxLabel, boxColor, boxContent, desc, isVertical }) => {
  return (
    <div style={{ 
      background: 'rgba(24, 24, 27, 0.4)', 
      border: '1px solid rgba(255,255,255,0.05)', 
      borderRadius: '12px', 
      padding: '24px',
      display: 'flex',
      flexDirection: 'column',
      gap: '16px',
      width: '100%',
      maxWidth: '700px'
    }}>
      <div style={{ display: 'flex', alignItems: 'center', gap: '12px' }}>
        <div style={{ width: '28px', height: '28px', borderRadius: '50%', background: 'rgba(168, 85, 247, 0.2)', border: '1px solid rgba(168, 85, 247, 0.4)', display: 'flex', alignItems: 'center', justifyContent: 'center', color: '#d8b4fe', fontSize: '0.85rem', fontWeight: 700 }}>{num}</div>
        <h3 style={{ margin: 0, fontSize: '1.1rem', fontWeight: 700, color: '#f8fafc' }}>{title}</h3>
      </div>
      
      {subtitle && <div style={{ fontSize: '0.9rem', color: '#a1a1aa', marginLeft: '40px' }}>{subtitle}</div>}

      <div style={{ 
        display: 'flex', 
        alignItems: isVertical ? 'flex-start' : 'center', 
        flexDirection: isVertical ? 'column' : 'row',
        gap: '16px', 
        marginLeft: '40px', 
        marginTop: '8px' 
      }}>
        
        {/* Code Editor Mockup (optional) */}
        {code && (
          <div style={{ 
            background: '#18181b', 
            border: '1px solid #27272a', 
            borderRadius: '8px', 
            width: isVertical ? '100%' : '240px',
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
        )}

        {/* Dashed Arrow */}
        {code && !isVertical && (
          <div style={{ display: 'flex', alignItems: 'center', color: boxColor, opacity: 0.8, flex: 1, minWidth: '40px', justifyContent: 'center' }}>
            <div style={{ height: '0px', flex: 1, borderTop: `2px dashed ${boxColor}` }}></div>
            <div style={{ 
              width: '0', height: '0', 
              borderTop: '5px solid transparent', 
              borderBottom: '5px solid transparent', 
              borderLeft: `8px solid ${boxColor}`,
              marginLeft: '-2px'
            }}></div>
          </div>
        )}
        
        {/* Vertical Arrow */}
        {code && isVertical && (
          <div style={{ display: 'flex', flexDirection: 'column', alignItems: 'center', color: boxColor, opacity: 0.8, height: '40px', width: '100%', justifyContent: 'center' }}>
            <div style={{ width: '0px', flex: 1, borderLeft: `2px dashed ${boxColor}` }}></div>
            <div style={{ 
              width: '0', height: '0', 
              borderLeft: '5px solid transparent', 
              borderRight: '5px solid transparent', 
              borderTop: `8px solid ${boxColor}`,
              marginTop: '-2px'
            }}></div>
          </div>
        )}

        {/* Info Box */}
        <div style={{ position: 'relative', width: isVertical ? '100%' : '140px', height: '64px', border: `1px solid ${boxColor}`, borderRadius: '8px', background: 'rgba(0,0,0,0.3)', display: 'flex', alignItems: 'center', justifyContent: 'center', fontFamily: '"Fira Code", monospace', fontSize: '1.1rem', fontWeight: 600, boxShadow: `0 0 20px ${boxColor}15`, flexShrink: 0 }}>
          <div style={{ position: 'absolute', top: '-10px', background: '#09090b', padding: '0 8px', fontSize: '0.65rem', fontWeight: 700, color: boxColor, letterSpacing: '1px', textTransform: 'uppercase' }}>
            {boxLabel}
          </div>
          {boxContent}
        </div>

        {/* Description Text */}
        <div style={{ flex: 1, fontSize: '0.9rem', color: '#f8fafc', fontWeight: 500, lineHeight: 1.5, marginLeft: isVertical ? '0' : '12px', marginTop: isVertical ? '12px' : '0', minWidth: '100px' }}>
          {desc}
        </div>

      </div>
    </div>
  );
};

export const ValueTypeOperationResult: React.FC = () => {
  const { toggleTaskCompleted } = useLearningStore();
  const [showHint, setShowHint] = useState(false);

  return (
    <div style={{
      width: '100%',
      color: '#f8fafc',
      fontFamily: 'system-ui, -apple-system, sans-serif',
      margin: '-15px 0 40px 0',
      display: 'flex',
      flexDirection: 'column',
      alignItems: 'center'
    }}>
      
      {/* Top Roadmap Pill */}
      <div style={{ display: 'flex', flexDirection: 'column', gap: '12px', alignItems: 'center', marginBottom: '24px' }}>
        <div style={{ display: 'flex', alignItems: 'center', gap: '8px', fontSize: '0.75rem', fontWeight: 800, color: '#52525b', letterSpacing: '1px' }}>
          <span>DAY 1</span>
          <ArrowRight size={12} />
          <span style={{ color: '#f8fafc' }}>DAY 2</span>
        </div>
        
        <div style={{ 
          display: 'flex', 
          flexWrap: 'wrap',
          alignItems: 'center', 
          justifyContent: 'center',
          gap: '8px',
          background: 'rgba(24, 24, 27, 0.4)',
          padding: '8px 16px',
          borderRadius: '100px',
          border: `1px solid rgba(255,255,255,0.05)`
        }}>
          {['NAME', 'VALUE', 'TYPE', 'OPERATION', 'RESULT'].map((concept, i, arr) => (
            <React.Fragment key={concept}>
              <span style={{ 
                fontSize: '0.75rem', 
                fontWeight: i >= 3 ? 800 : 600, 
                color: i >= 3 ? '#f8fafc' : '#a855f7'
              }}>
                {concept}
              </span>
              {i < arr.length - 1 && <ArrowRight size={12} color="#52525b" />}
            </React.Fragment>
          ))}
        </div>
      </div>

      <div style={{ textAlign: 'center', marginBottom: '24px' }}>
        <h2 style={{ fontSize: '0.85rem', textTransform: 'uppercase', letterSpacing: '1.5px', color: '#a1a1aa', margin: '0 0 8px 0' }}>Start From Yesterday</h2>
        <p style={{ fontSize: '1.3rem', color: '#38bdf8', margin: 0, fontWeight: 500 }}>Day 1 taught us the basics.</p>
      </div>

      <div style={{ display: 'flex', flexDirection: 'column', gap: '24px', width: '100%', alignItems: 'center' }}>
        
        {/* Step 01: NAME */}
        <StepRow 
          num="01" 
          title="NAME" 
          boxLabel="NAME"
          boxColor="#a855f7"
          boxContent={<span style={{ color: '#d8b4fe' }}>age</span>}
          desc="A name refers to a value in memory."
        />

        {/* Vertical Arrow Indicator */}
        <div style={{ display: 'flex', flexDirection: 'column', alignItems: 'center', color: '#a855f7', opacity: 0.6, height: '30px' }}>
          <div style={{ width: '0px', flex: 1, borderLeft: `2px dashed #a855f7` }}></div>
          <div style={{ 
            width: '0', height: '0', 
            borderLeft: '5px solid transparent', 
            borderRight: '5px solid transparent', 
            borderTop: `8px solid #a855f7`,
            marginTop: '-2px'
          }}></div>
        </div>

        {/* Step 02: VALUE */}
        <StepRow 
          num="02" 
          title="VALUE" 
          boxLabel="VALUE"
          boxColor="#eab308"
          boxContent={<span style={{ color: '#2dd4bf' }}>22</span>}
          desc="The actual data stored."
        />

        {/* Vertical Arrow Indicator */}
        <div style={{ display: 'flex', flexDirection: 'column', alignItems: 'center', color: '#eab308', opacity: 0.6, height: '30px' }}>
          <div style={{ width: '0px', flex: 1, borderLeft: `2px dashed #eab308` }}></div>
          <div style={{ 
            width: '0', height: '0', 
            borderLeft: '5px solid transparent', 
            borderRight: '5px solid transparent', 
            borderTop: `8px solid #eab308`,
            marginTop: '-2px'
          }}></div>
        </div>

        {/* Step 03: TYPE */}
        <StepRow 
          num="03" 
          title="TYPE" 
          boxLabel="TYPE"
          boxColor="#0ea5e9"
          boxContent={<span style={{ color: '#38bdf8' }}>int</span>}
          desc="The kind of value Python is working with."
        />

      </div>

      <div style={{ width: '100%', maxWidth: '700px', height: '1px', background: 'rgba(255,255,255,0.05)', margin: '50px 0' }} />

      <div style={{ textAlign: 'center', marginBottom: '32px' }}>
        <h2 style={{ fontSize: '0.85rem', textTransform: 'uppercase', letterSpacing: '1.5px', color: '#a855f7', margin: '0 0 8px 0' }}>Today Add One Layer</h2>
        <p style={{ fontSize: '1.1rem', color: '#f8fafc', margin: 0, fontWeight: 500, lineHeight: 1.5 }}>
          We know what a value is. Now we learn what a program can DO with that value.
        </p>
      </div>

      <div style={{ display: 'flex', flexDirection: 'column', gap: '24px', width: '100%', alignItems: 'center' }}>
        
        {/* Step 04: OPERATION */}
        <StepRow 
          num="04" 
          title="OPERATION" 
          subtitle="We apply an action to the data."
          code={
            <>
              <span style={{ color: '#7dd3fc' }}>age</span> <span style={{ color: '#f472b6' }}>=</span> <span style={{ color: '#2dd4bf' }}>22</span><br/>
              <span style={{ color: '#7dd3fc' }}>age</span> <span style={{ color: '#f472b6' }}>+</span> <span style={{ color: '#2dd4bf' }}>1</span>
            </>
          }
          boxLabel="OPERATION"
          boxColor="#f43f5e"
          boxContent={<span style={{ color: '#f43f5e' }}>+ 1</span>}
          desc="An action performed on the data."
        />

        {/* Vertical Arrow Indicator */}
        <div style={{ display: 'flex', flexDirection: 'column', alignItems: 'center', color: '#f43f5e', opacity: 0.6, height: '30px' }}>
          <div style={{ width: '0px', flex: 1, borderLeft: `2px dashed #f43f5e` }}></div>
          <div style={{ 
            width: '0', height: '0', 
            borderLeft: '5px solid transparent', 
            borderRight: '5px solid transparent', 
            borderTop: `8px solid #f43f5e`,
            marginTop: '-2px'
          }}></div>
        </div>

        {/* Step 05: RESULT */}
        <StepRow 
          num="05" 
          title="RESULT" 
          subtitle="Python calculates and produces a new value."
          boxLabel="RESULT"
          boxColor="#22c55e"
          boxContent={<span style={{ color: '#4ade80' }}>23</span>}
          desc="The new data produced by the operation."
        />

      </div>

      {/* Engineering Loop & Check */}
      <div style={{ 
        marginTop: '60px', 
        width: '100%', 
        maxWidth: '700px',
        background: 'rgba(24, 24, 27, 0.4)', 
        border: '1px solid rgba(255,255,255,0.05)', 
        borderRadius: '16px', 
        padding: '32px',
        display: 'flex',
        flexDirection: 'column',
        alignItems: 'center',
        gap: '32px'
      }}>
        
        <div style={{ textAlign: 'center' }}>
          <h2 style={{ fontSize: '1.1rem', color: '#f8fafc', margin: '0 0 8px 0', fontWeight: 600 }}>The Engineering Loop</h2>
          <p style={{ fontSize: '0.95rem', color: '#a1a1aa', margin: 0 }}>Apply this to every line of code.</p>
        </div>

        <div style={{ display: 'flex', flexWrap: 'wrap', justifyContent: 'center', alignItems: 'center', gap: '16px' }}>
          {[
            { label: 'PREDICT', color: '#a855f7' },
            { label: 'RUN', color: '#38bdf8' },
            { label: 'COMPARE', color: '#eab308' },
            { label: 'EXPLAIN', color: '#22c55e' }
          ].map((step, i, arr) => (
            <React.Fragment key={step.label}>
              <div style={{
                padding: '10px 20px',
                background: 'rgba(0,0,0,0.3)',
                border: `1px solid ${step.color}40`,
                borderRadius: '8px',
                display: 'flex',
                alignItems: 'center',
                fontSize: '0.85rem',
                fontWeight: 700,
                color: step.color,
                boxShadow: `0 4px 12px ${step.color}10`
              }}>
                {step.label}
              </div>
              {i < arr.length - 1 && <ArrowRight size={16} color="#52525b" />}
              {i === arr.length - 1 && <RefreshCw size={16} color="#52525b" style={{ marginLeft: '8px' }} />}
            </React.Fragment>
          ))}
        </div>

        <div style={{ width: '100%', height: '1px', background: 'rgba(255,255,255,0.05)', margin: '10px 0' }} />

        <div style={{ display: 'flex', flexDirection: 'column', alignItems: 'center', gap: '20px' }}>
          <h3 style={{ margin: 0, fontSize: '1.05rem', fontWeight: 600, color: '#f8fafc' }}>Did you understand this concept?</h3>
          <div style={{ display: 'flex', gap: '16px', flexWrap: 'wrap', justifyContent: 'center' }}>
            <button 
              onClick={() => toggleTaskCompleted('01_1', 50)}
              style={{ 
                background: 'rgba(16, 185, 129, 0.1)', 
                color: '#34d399', 
                border: `1px solid rgba(16, 185, 129, 0.3)`, 
                padding: '12px 24px', 
                borderRadius: '8px', 
                fontSize: '0.9rem', 
                fontWeight: 600, 
                cursor: 'pointer', 
                display: 'flex', 
                alignItems: 'center', 
                gap: '8px',
                transition: 'all 0.2s'
              }}
              onMouseEnter={(e) => e.currentTarget.style.background = 'rgba(16, 185, 129, 0.2)'}
              onMouseLeave={(e) => e.currentTarget.style.background = 'rgba(16, 185, 129, 0.1)'}
            >
              <CheckCircle2 size={18} /> I Understand
            </button>
            <button 
              onClick={() => setShowHint(true)}
              style={{ 
                background: 'rgba(239, 68, 68, 0.1)', 
                color: '#f87171', 
                border: `1px solid rgba(239, 68, 68, 0.3)`, 
                padding: '12px 24px', 
                borderRadius: '8px', 
                fontSize: '0.9rem', 
                fontWeight: 600, 
                cursor: 'pointer', 
                display: 'flex', 
                alignItems: 'center', 
                gap: '8px',
                transition: 'all 0.2s'
              }}
              onMouseEnter={(e) => e.currentTarget.style.background = 'rgba(239, 68, 68, 0.2)'}
              onMouseLeave={(e) => e.currentTarget.style.background = 'rgba(239, 68, 68, 0.1)'}
            >
              <XIcon size={18} /> I Don't Understand
            </button>
          </div>
          {showHint && (
            <div style={{ marginTop: '16px', padding: '16px', background: 'rgba(239, 68, 68, 0.1)', color: '#f87171', border: `1px solid rgba(239, 68, 68, 0.3)`, borderRadius: '8px', fontSize: '0.95rem', maxWidth: '500px', textAlign: 'center' }}>
              <strong>Hint:</strong> Review the nodes above. Follow the arrow from VALUE to OPERATION. What happens when data meets an action?
            </div>
          )}
        </div>

      </div>
    </div>
  );
};
