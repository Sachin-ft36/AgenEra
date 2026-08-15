import React, { useState } from 'react';
import { Terminal, Copy, ArrowRight, Tag, Box, Brackets, CheckCircle2, FileCode2 } from 'lucide-react';

export const GivingValueName: React.FC = () => {
  return (
    <div style={{
      width: '100%',
      color: '#f8fafc',
      fontFamily: 'system-ui, -apple-system, sans-serif',
      margin: '40px 0'
    }}>
      {/* Title Section */}
      <div style={{ marginBottom: '32px' }}>
        <h3 style={{ fontSize: '1.6rem', fontWeight: 800, color: '#f8fafc', margin: '0 0 8px 0', letterSpacing: '-0.5px' }}>
          Giving a Value a Name
        </h3>
        <p style={{ color: '#e2e8f0', fontSize: '1.1rem', lineHeight: 1.6, margin: 0 }}>
          A name lets you refer to a value later.
        </p>
      </div>

      <div style={{ display: 'flex', flexDirection: 'column', gap: '32px' }}>
        
        {/* Part 1 & 2 & 3 - First Example */}
        <ExampleSection 
          code={
            <>
              <span style={{ color: '#e2e8f0' }}>age</span> <span style={{ color: '#a855f7' }}>=</span> <span style={{ color: '#2dd4bf' }}>22</span>
            </>
          }
          name="age"
          val="22"
          valColor="#2dd4bf"
          type="int"
          typeColor="#4ade80"
          valTooltip="22 is an integer object."
        />

        {/* Part 4 - Second Example */}
        <div style={{ marginTop: '16px' }}>
          <h4 style={{ fontSize: '1.1rem', fontWeight: 700, color: '#e2e8f0', margin: '0 0 16px 0' }}>Another example</h4>
          <ExampleSection 
            code={
              <>
                <span style={{ color: '#e2e8f0' }}>name</span> <span style={{ color: '#a855f7' }}>=</span> <span style={{ color: '#fcd34d' }}>"Sachin"</span>
              </>
            }
            name="name"
            val='"Sachin"'
            valColor="#fcd34d"
            type="str"
            typeColor="#a3e635"
            valTooltip='"Sachin" is a string object.'
          />
        </div>

        {/* Part 5 - Comparison */}
        <div style={{ 
          background: 'rgba(24, 24, 27, 0.4)', 
          border: '1px solid rgba(255,255,255,0.05)', 
          borderRadius: '16px', 
          padding: '32px',
          marginTop: '16px'
        }}>
          <h4 style={{ fontSize: '1.15rem', fontWeight: 700, color: '#f8fafc', margin: '0 0 12px 0' }}>Two names, two different objects</h4>
          
          <div style={{ display: 'flex', flexDirection: 'column', gap: '16px' }}>
            {/* Header Row */}
            <div style={{ display: 'flex', alignItems: 'center', padding: '0 24px', color: '#64748b', fontSize: '0.75rem', fontWeight: 700, letterSpacing: '1px', textTransform: 'uppercase' }}>
              <div style={{ flex: 1 }}>NAME</div>
              <div style={{ width: '60px' }}></div>
              <div style={{ flex: 1, textAlign: 'center' }}>VALUE</div>
              <div style={{ width: '60px' }}></div>
              <div style={{ flex: 1, textAlign: 'right' }}>TYPE</div>
            </div>

            <ComparisonRow name="age" val="22" valColor="#2dd4bf" type="int" typeColor="#4ade80" />
            <ComparisonRow name="name" val='"Sachin"' valColor="#fcd34d" type="str" typeColor="#a3e635" />
          </div>
        </div>

        {/* Part 6 - Three Questions Checklist */}
        <div style={{ 
          background: 'linear-gradient(145deg, rgba(168, 85, 247, 0.05) 0%, rgba(0,0,0,0) 100%)',
          border: '1px solid rgba(168, 85, 247, 0.2)', 
          borderRadius: '16px', 
          padding: '32px',
          marginTop: '16px'
        }}>
          <h4 style={{ fontSize: '1.15rem', fontWeight: 700, color: '#d8b4fe', margin: '0 0 12px 0' }}>For Day 1, remember three questions:</h4>
          
          <div style={{ display: 'flex', gap: '20px', flexWrap: 'wrap' }}>
            <ChecklistCard num="01" title="What is the value?" icon={<Box size={20} color="#2dd4bf" />} color="#2dd4bf" />
            <ChecklistCard num="02" title="What is its type?" icon={<Brackets size={20} color="#4ade80" />} color="#4ade80" />
            <ChecklistCard num="03" title="What does this name refer to?" icon={<Tag size={20} color="#a855f7" />} color="#a855f7" />
          </div>
        </div>

      </div>
    </div>
  );
};

export const GivingValueNameTakeaway: React.FC = () => {
  const [isRevealed, setIsRevealed] = useState(false);

  if (!isRevealed) {
    return (
      <div style={{
        width: '100%',
        margin: '20px 0 40px 0',
        display: 'flex',
        justifyContent: 'center'
      }}>
        <button 
          onClick={() => setIsRevealed(true)}
          style={{
            background: 'rgba(168, 85, 247, 0.1)',
            border: '1px solid rgba(168, 85, 247, 0.3)',
            color: '#d8b4fe',
            padding: '10px 24px',
            borderRadius: '8px',
            fontSize: '0.95rem',
            fontWeight: 600,
            cursor: 'pointer',
            transition: 'all 0.2s',
            boxShadow: '0 4px 12px rgba(168, 85, 247, 0.1)'
          }}
          onMouseOver={(e) => e.currentTarget.style.background = 'rgba(168, 85, 247, 0.2)'}
          onMouseOut={(e) => e.currentTarget.style.background = 'rgba(168, 85, 247, 0.1)'}
        >
          Reveal Final Takeaway
        </button>
      </div>
    );
  }

  return (
    <div style={{
      width: '100%',
      background: 'rgba(24, 24, 27, 0.6)',
      border: '1px solid rgba(255,255,255,0.05)',
      borderRadius: '16px',
      padding: '32px',
      margin: '40px 0',
      display: 'flex',
      flexDirection: 'column',
      alignItems: 'center',
      fontFamily: 'system-ui, -apple-system, sans-serif',
      animation: 'fadeIn 0.5s ease-out'
    }}>
      <div style={{ display: 'flex', alignItems: 'center', gap: '16px', marginBottom: '24px', color: '#a1a1aa', fontSize: '0.85rem', fontWeight: 600, letterSpacing: '1px' }}>
        <span style={{ color: '#d8b4fe' }}>NAME</span>
        <ArrowRight size={14} />
        <span style={{ color: '#94a3b8' }}>refers to</span>
        <ArrowRight size={14} />
        <span style={{ color: '#2dd4bf' }}>OBJECT / VALUE</span>
        <ArrowRight size={14} />
        <span style={{ color: '#94a3b8' }}>has a</span>
        <ArrowRight size={14} />
        <span style={{ color: '#4ade80' }}>TYPE</span>
      </div>

      <div style={{ display: 'flex', flexDirection: 'column', gap: '12px', width: '100%', maxWidth: '400px', background: '#09090b', padding: '20px', borderRadius: '12px', border: '1px solid #27272a' }}>
        <div style={{ display: 'flex', justifyContent: 'space-between', alignItems: 'center', fontFamily: '"Fira Code", monospace', fontSize: '0.95rem' }}>
          <span style={{ color: '#e2e8f0' }}>age</span>
          <ArrowRight size={14} color="#52525b" />
          <span style={{ color: '#2dd4bf' }}>22</span>
          <ArrowRight size={14} color="#52525b" />
          <span style={{ color: '#4ade80' }}>int</span>
        </div>
        <div style={{ height: '1px', background: '#27272a', width: '100%' }}></div>
        <div style={{ display: 'flex', justifyContent: 'space-between', alignItems: 'center', fontFamily: '"Fira Code", monospace', fontSize: '0.95rem' }}>
          <span style={{ color: '#e2e8f0' }}>name</span>
          <ArrowRight size={14} color="#52525b" />
          <span style={{ color: '#fcd34d' }}>"Sachin"</span>
          <ArrowRight size={14} color="#52525b" />
          <span style={{ color: '#a3e635' }}>str</span>
        </div>
      </div>

      <div style={{ marginTop: '24px', display: 'flex', alignItems: 'center', gap: '10px', color: '#f8fafc', fontSize: '1.05rem', fontWeight: 500 }}>
        <CheckCircle2 size={18} color="#10b981" />
        A name is how your program refers to an object/value.
      </div>
    </div>
  );
};

// Sub-components

const ExampleSection: React.FC<{ code: React.ReactNode, name: string, val: string, valColor: string, type: string, typeColor: string, valTooltip: string }> = ({ code, name, val, valColor, type, typeColor, valTooltip }) => {
  const [hoverState, setHoverState] = useState<'none'|'name'|'val'|'type'>('none');

  return (
    <div style={{ 
      background: 'rgba(24, 24, 27, 0.4)', 
      border: '1px solid rgba(255,255,255,0.05)', 
      borderRadius: '16px', 
      padding: '32px',
      display: 'flex',
      flexDirection: 'column',
      gap: '32px'
    }}>
      
      {/* Code Editor */}
      <div style={{ 
        background: '#18181b', 
        border: '1px solid #27272a', 
        borderRadius: '8px', 
        overflow: 'hidden',
        boxShadow: '0 10px 30px rgba(0,0,0,0.5)',
        width: '100%',
        maxWidth: '500px'
      }}>
        <div style={{ background: '#27272a', padding: '8px 16px', display: 'flex', alignItems: 'center', justifyContent: 'space-between', fontSize: '0.75rem', color: '#a1a1aa', borderBottom: '1px solid #3f3f46' }}>
          <div style={{ display: 'flex', alignItems: 'center', gap: '8px' }}>
            <FileCode2 size={14} color="#38bdf8" /> main.py
          </div>
          <div style={{ display: 'flex', gap: '12px' }}>
             <span style={{ display: 'flex', alignItems: 'center', gap: '4px', cursor: 'pointer' }}><Terminal size={12}/> Run in Studio</span>
             <span style={{ display: 'flex', alignItems: 'center', gap: '4px', cursor: 'pointer' }}><Copy size={12}/> Copy Code</span>
          </div>
        </div>
        <div style={{ padding: '20px', fontFamily: '"Fira Code", monospace', fontSize: '1.05rem', display: 'flex', gap: '16px' }}>
          <span style={{ color: '#52525b', userSelect: 'none' }}>1</span>
          <div>{code}</div>
        </div>
      </div>

      <div style={{ color: '#94a3b8', fontSize: '0.95rem', fontWeight: 500, fontStyle: 'italic' }}>
        A useful mental model is:
      </div>

      {/* Visual Relationship Diagram */}
      <div style={{ display: 'flex', alignItems: 'center', gap: '16px', flexWrap: 'wrap', position: 'relative' }}>
        
        {/* NAME Node */}
        <div 
          onMouseEnter={() => setHoverState('name')}
          onMouseLeave={() => setHoverState('none')}
          style={{ 
            position: 'relative',
            background: hoverState === 'name' ? 'rgba(168, 85, 247, 0.15)' : 'rgba(0,0,0,0.4)',
            border: `1px solid ${hoverState === 'name' ? '#a855f7' : '#3f3f46'}`,
            borderRadius: '12px',
            padding: '16px 32px',
            cursor: 'default',
            transition: 'all 0.3s',
            boxShadow: hoverState === 'name' ? '0 0 20px rgba(168, 85, 247, 0.2)' : 'none',
            zIndex: 10
          }}
        >
          <div style={{ fontSize: '0.75rem', color: '#cbd5e1', fontWeight: 700, letterSpacing: '1px', marginBottom: '6px', textAlign: 'center' }}>NAME</div>
          <div style={{ fontFamily: '"Fira Code", monospace', fontSize: '1.1rem', color: '#f8fafc', fontWeight: 600, textAlign: 'center' }}>{name}</div>
          
          {/* Tooltip */}
          <div style={{ 
            position: 'absolute', top: '-45px', left: '50%', transform: 'translateX(-50%)',
            background: '#a855f7', color: '#fff', padding: '6px 12px', borderRadius: '6px',
            fontSize: '0.75rem', fontWeight: 600, whiteSpace: 'nowrap',
            opacity: hoverState === 'name' ? 1 : 0, transition: 'opacity 0.2s', pointerEvents: 'none'
          }}>
            {name} is the name used to refer to this object.
            <div style={{ position: 'absolute', bottom: '-4px', left: '50%', transform: 'translateX(-50%) rotate(45deg)', width: '8px', height: '8px', background: '#a855f7' }}></div>
          </div>
        </div>

        {/* Arrow Component */}
        <div style={{ display: 'flex', flexDirection: 'column', alignItems: 'center', minWidth: '120px', flex: 1, position: 'relative' }}>
          <div style={{ fontSize: '0.9rem', color: hoverState === 'name' ? '#a855f7' : '#94a3b8', fontWeight: 600, marginBottom: '4px', transition: 'color 0.3s' }}>
            refers to
          </div>
          <div style={{ display: 'flex', alignItems: 'center', width: '100%' }}>
            <div style={{ flex: 1, height: hoverState === 'name' ? '3px' : '2px', background: hoverState === 'name' ? '#a855f7' : '#3f3f46', transition: 'all 0.3s' }}></div>
            <div style={{ width: 0, height: 0, borderTop: '5px solid transparent', borderBottom: '5px solid transparent', borderLeft: `8px solid ${hoverState === 'name' ? '#a855f7' : '#3f3f46'}`, marginLeft: '-2px', transition: 'all 0.3s' }}></div>
          </div>
          <div style={{ position: 'absolute', top: '35px', fontSize: '0.85rem', fontWeight: 500, color: '#cbd5e1', whiteSpace: 'nowrap', textAlign: 'center', width: '220px' }}>
            {name} is the name we use to refer to the value {val}.
          </div>
        </div>

        {/* VALUE Node */}
        <div 
          onMouseEnter={() => setHoverState('val')}
          onMouseLeave={() => setHoverState('none')}
          style={{ 
            position: 'relative',
            background: hoverState === 'val' ? `${valColor}15` : 'rgba(0,0,0,0.4)',
            border: `1px solid ${hoverState === 'val' ? valColor : '#3f3f46'}`,
            borderRadius: '12px',
            padding: '16px 32px',
            cursor: 'default',
            transition: 'all 0.3s',
            boxShadow: hoverState === 'val' ? `0 0 20px ${valColor}20` : 'none',
            zIndex: 10
          }}
        >
          <div style={{ fontSize: '0.75rem', color: '#cbd5e1', fontWeight: 700, letterSpacing: '1px', marginBottom: '6px', textAlign: 'center' }}>VALUE / OBJECT</div>
          <div style={{ fontFamily: '"Fira Code", monospace', fontSize: '1.1rem', color: valColor, fontWeight: 600, textAlign: 'center' }}>{val}</div>
          
          <div style={{ 
            position: 'absolute', top: '-35px', left: '50%', transform: 'translateX(-50%)',
            background: valColor, color: '#000', padding: '6px 12px', borderRadius: '6px',
            fontSize: '0.75rem', fontWeight: 700, whiteSpace: 'nowrap',
            opacity: hoverState === 'val' ? 1 : 0, transition: 'opacity 0.2s', pointerEvents: 'none'
          }}>
            {valTooltip}
            <div style={{ position: 'absolute', bottom: '-4px', left: '50%', transform: 'translateX(-50%) rotate(45deg)', width: '8px', height: '8px', background: valColor }}></div>
          </div>
        </div>

        {/* Secondary Arrow */}
        <div style={{ display: 'flex', flexDirection: 'column', alignItems: 'center', minWidth: '80px', position: 'relative' }}>
          <div style={{ fontSize: '0.85rem', color: hoverState === 'type' || hoverState === 'val' ? typeColor : '#94a3b8', fontWeight: 600, marginBottom: '4px', transition: 'color 0.3s' }}>
            has type
          </div>
          <div style={{ display: 'flex', alignItems: 'center', width: '100%' }}>
            <div style={{ flex: 1, height: '2px', background: hoverState === 'type' || hoverState === 'val' ? typeColor : '#3f3f46', transition: 'all 0.3s' }}></div>
            <div style={{ width: 0, height: 0, borderTop: '4px solid transparent', borderBottom: '4px solid transparent', borderLeft: `6px solid ${hoverState === 'type' || hoverState === 'val' ? typeColor : '#3f3f46'}`, marginLeft: '-2px', transition: 'all 0.3s' }}></div>
          </div>
        </div>

        {/* TYPE Node */}
        <div 
          onMouseEnter={() => setHoverState('type')}
          onMouseLeave={() => setHoverState('none')}
          style={{ 
            position: 'relative',
            background: hoverState === 'type' ? `${typeColor}15` : 'rgba(0,0,0,0.4)',
            border: `1px solid ${hoverState === 'type' ? typeColor : '#3f3f46'}`,
            borderRadius: '12px',
            padding: '16px 24px',
            cursor: 'default',
            transition: 'all 0.3s',
            boxShadow: hoverState === 'type' ? `0 0 20px ${typeColor}20` : 'none'
          }}
        >
          <div style={{ fontSize: '0.75rem', color: '#cbd5e1', fontWeight: 700, letterSpacing: '1px', marginBottom: '6px', textAlign: 'center' }}>TYPE</div>
          <div style={{ fontFamily: '"Fira Code", monospace', fontSize: '1.1rem', color: typeColor, fontWeight: 600, textAlign: 'center' }}>{type}</div>
          
          <div style={{ 
            position: 'absolute', top: '-35px', left: '50%', transform: 'translateX(-50%)',
            background: typeColor, color: '#000', padding: '6px 12px', borderRadius: '6px',
            fontSize: '0.75rem', fontWeight: 700, whiteSpace: 'nowrap',
            opacity: hoverState === 'type' ? 1 : 0, transition: 'opacity 0.2s', pointerEvents: 'none'
          }}>
            {val} is a {type} object.
            <div style={{ position: 'absolute', bottom: '-4px', left: '50%', transform: 'translateX(-50%) rotate(45deg)', width: '8px', height: '8px', background: typeColor }}></div>
          </div>
        </div>

      </div>

      <div style={{ marginTop: '24px', fontSize: '1.1rem', color: '#f8fafc' }}>
        The name <code style={{ color: '#a855f7', background: 'rgba(168, 85, 247, 0.15)', padding: '3px 8px', borderRadius: '6px', fontFamily: '"Fira Code", monospace', fontSize: '1.05rem' }}>{name}</code> refers to the object/value <code style={{ color: valColor, background: `${valColor}15`, padding: '3px 8px', borderRadius: '6px', fontFamily: '"Fira Code", monospace', fontSize: '1.05rem' }}>{val}</code>.
      </div>
    </div>
  );
};

const ComparisonRow: React.FC<{ name: string, val: string, valColor: string, type: string, typeColor: string }> = ({ name, val, valColor, type, typeColor }) => (
  <div style={{ 
    display: 'flex', alignItems: 'center', background: '#09090b', border: '1px solid #27272a', borderRadius: '12px', padding: '16px 24px',
    transition: 'all 0.2s', cursor: 'default'
  }}
  onMouseEnter={(e) => e.currentTarget.style.borderColor = '#52525b'}
  onMouseLeave={(e) => e.currentTarget.style.borderColor = '#27272a'}
  >
    <div style={{ flex: 1, fontFamily: '"Fira Code", monospace', fontSize: '1.1rem', color: '#f8fafc', fontWeight: 600 }}>{name}</div>
    <div style={{ display: 'flex', alignItems: 'center', width: '60px', justifyContent: 'center', color: '#52525b' }}>
      <ArrowRight size={16} />
    </div>
    <div style={{ flex: 1, textAlign: 'center', fontFamily: '"Fira Code", monospace', fontSize: '1.1rem', color: valColor, fontWeight: 600 }}>{val}</div>
    <div style={{ display: 'flex', alignItems: 'center', width: '60px', justifyContent: 'center', color: '#52525b' }}>
      <ArrowRight size={16} />
    </div>
    <div style={{ flex: 1, textAlign: 'right', fontFamily: '"Fira Code", monospace', fontSize: '1.1rem', color: typeColor, fontWeight: 600 }}>{type}</div>
  </div>
);

const ChecklistCard: React.FC<{ num: string, title: string, icon: React.ReactNode, color: string }> = ({ num, title, icon, color }) => (
  <div style={{ 
    flex: '1 1 200px',
    background: 'rgba(0,0,0,0.3)',
    border: `1px solid ${color}40`,
    borderRadius: '12px',
    padding: '28px 24px',
    display: 'flex',
    flexDirection: 'column',
    gap: '20px',
    position: 'relative',
    overflow: 'hidden'
  }}>
    <div style={{ position: 'absolute', top: '-15px', right: '-15px', fontSize: '6rem', fontWeight: 900, color: `${color}10`, lineHeight: 1 }}>
      {num}
    </div>
    <div style={{ display: 'flex', alignItems: 'center', gap: '16px' }}>
      <div style={{ width: '48px', height: '48px', borderRadius: '12px', background: `${color}15`, display: 'flex', alignItems: 'center', justifyContent: 'center' }}>
        {icon}
      </div>
      <div style={{ fontSize: '1.4rem', fontWeight: 800, color: '#f8fafc', zIndex: 1 }}>{num}</div>
    </div>
    <div style={{ fontSize: '1.15rem', color: '#f8fafc', fontWeight: 600, lineHeight: 1.5, zIndex: 1 }}>
      {title}
    </div>
  </div>
);
