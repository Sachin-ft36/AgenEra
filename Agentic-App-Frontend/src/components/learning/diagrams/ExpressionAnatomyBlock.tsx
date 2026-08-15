import React from 'react';
import { Layers, ArrowRight, ArrowDown, Tag, Box, Settings } from 'lucide-react';

export const ExpressionAnatomyBlock: React.FC = () => {
  return (
    <div style={{
      display: 'flex',
      flexDirection: 'column',
      gap: '24px',
      background: 'rgba(24, 24, 27, 0.4)',
      border: '1px solid rgba(255,255,255,0.05)',
      borderRadius: '16px',
      padding: '32px',
      margin: '24px 0',
      fontFamily: 'system-ui, -apple-system, sans-serif'
    }}>
      <div style={{ display: 'flex', alignItems: 'center', gap: '12px', marginBottom: '16px' }}>
        <div style={{ width: '32px', height: '32px', borderRadius: '8px', background: 'rgba(236, 72, 153, 0.2)', border: '1px solid rgba(236, 72, 153, 0.4)', display: 'flex', alignItems: 'center', justifyContent: 'center' }}>
          <Layers size={16} color="#f472b6" />
        </div>
        <h3 style={{ margin: 0, fontSize: '1.1rem', fontWeight: 600, color: '#f8fafc' }}>Expression Anatomy</h3>
      </div>

      {/* Code Block at Top */}
      <div style={{
        background: '#18181b', border: '1px solid #27272a',
        padding: '16px 32px', borderRadius: '12px',
        display: 'flex', justifyContent: 'center',
        boxShadow: '0 8px 30px rgba(0,0,0,0.3)',
        marginBottom: '16px'
      }}>
        <div style={{ fontFamily: '"Fira Code", monospace', fontSize: '1.3rem', color: '#e2e8f0', letterSpacing: '2px' }}>
          <span style={{ color: '#38bdf8' }}>total</span> <span style={{ color: '#f472b6' }}>=</span> <span style={{ color: '#2dd4bf' }}>price</span> <span style={{ color: '#facc15' }}>*</span> <span style={{ color: '#2dd4bf' }}>quantity</span>
        </div>
      </div>

      {/* Splitting the line */}
      <div style={{ display: 'flex', gap: '24px', flexWrap: 'wrap' }}>
        
        {/* Left Side: Name */}
        <div style={{
          flex: 1, minWidth: '200px',
          background: 'rgba(56, 189, 248, 0.05)', border: '1px solid rgba(56, 189, 248, 0.2)',
          borderRadius: '12px', padding: '24px',
          display: 'flex', flexDirection: 'column', alignItems: 'center', gap: '16px'
        }}>
          <div style={{ fontSize: '0.8rem', fontWeight: 700, color: '#7dd3fc', textTransform: 'uppercase', letterSpacing: '1px' }}>
            Name
          </div>
          <div style={{ display: 'flex', flexDirection: 'column', alignItems: 'center', gap: '8px', margin: '8px 0' }}>
            <ArrowDown size={20} color="#38bdf8" />
          </div>
          <div style={{
            display: 'flex', alignItems: 'center', gap: '12px',
            background: 'rgba(56, 189, 248, 0.15)', padding: '12px 24px',
            borderRadius: '8px', border: '1px solid rgba(56, 189, 248, 0.3)'
          }}>
            <Tag size={18} color="#38bdf8" />
            <span style={{ fontFamily: '"Fira Code", monospace', fontSize: '1.1rem', color: '#38bdf8', fontWeight: 600 }}>total</span>
          </div>
        </div>

        {/* Right Side: Expression */}
        <div style={{
          flex: 2, minWidth: '300px',
          background: 'rgba(236, 72, 153, 0.05)', border: '1px solid rgba(236, 72, 153, 0.2)',
          borderRadius: '12px', padding: '24px',
          display: 'flex', flexDirection: 'column', alignItems: 'center', gap: '16px'
        }}>
          <div style={{ fontSize: '0.8rem', fontWeight: 700, color: '#f9a8d4', textTransform: 'uppercase', letterSpacing: '1px' }}>
            Expression
          </div>
          <div style={{ display: 'flex', flexDirection: 'column', alignItems: 'center', gap: '8px', margin: '8px 0' }}>
            <ArrowDown size={20} color="#f472b6" />
          </div>
          <div style={{
            display: 'flex', alignItems: 'center', gap: '12px',
            background: 'rgba(236, 72, 153, 0.15)', padding: '12px 24px',
            borderRadius: '8px', border: '1px solid rgba(236, 72, 153, 0.3)'
          }}>
            <span style={{ fontFamily: '"Fira Code", monospace', fontSize: '1.1rem', color: '#f472b6', fontWeight: 600 }}>price * quantity</span>
          </div>

          <div style={{ display: 'flex', alignItems: 'center', justifyContent: 'center', width: '100%', gap: '16px', marginTop: '16px' }}>
             <div style={{ flex: 1, height: '1px', background: 'rgba(236, 72, 153, 0.3)' }}></div>
             <div style={{ fontSize: '0.75rem', color: '#f472b6', textTransform: 'uppercase' }}>Expression Contains</div>
             <div style={{ flex: 1, height: '1px', background: 'rgba(236, 72, 153, 0.3)' }}></div>
          </div>

          {/* Sub-components of Expression */}
          <div style={{ display: 'flex', gap: '16px', marginTop: '8px' }}>
             <div style={{ display: 'flex', alignItems: 'center', gap: '8px', background: 'rgba(45, 212, 191, 0.1)', border: '1px solid rgba(45, 212, 191, 0.3)', padding: '8px 16px', borderRadius: '8px' }}>
               <Box size={14} color="#2dd4bf" />
               <span style={{ color: '#2dd4bf', fontSize: '0.85rem', fontWeight: 600 }}>Operands</span>
             </div>
             <span style={{ color: '#52525b', alignSelf: 'center' }}>+</span>
             <div style={{ display: 'flex', alignItems: 'center', gap: '8px', background: 'rgba(250, 204, 21, 0.1)', border: '1px solid rgba(250, 204, 21, 0.3)', padding: '8px 16px', borderRadius: '8px' }}>
               <Settings size={14} color="#facc15" />
               <span style={{ color: '#facc15', fontSize: '0.85rem', fontWeight: 600 }}>Operator</span>
             </div>
          </div>

        </div>

      </div>
    </div>
  );
};
