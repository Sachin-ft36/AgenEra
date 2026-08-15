import React from 'react';
import { FolderOpen, FileCode, Folder } from 'lucide-react';

export const TreeDiagramBlock: React.FC<{ codeString: string }> = ({ codeString }) => {
  const lines = codeString.split('\n').filter(line => line.trim() !== '');

  const parseLine = (line: string) => {
    // A simple heuristic: count leading characters that indicate depth
    let depth = 0;
    let i = 0;
    while (i < line.length) {
      const char = line[i];
      if (char === ' ' || char === '│' || char === '├' || char === '└' || char === '─') {
        if (char === ' ') depth += 0.5; // Spaces count as half depth roughly
        if (char === '│') depth += 1;
        if (char === '├' || char === '└') depth += 1;
        i++;
      } else {
        break;
      }
    }
    
    const name = line.replace(/^[ │├└─]+/, '').trim();
    const isFolder = name.endsWith('/') || !name.includes('.');
    const cleanName = name.replace(/\/$/, '');
    
    // Normalize depth to integer levels roughly
    const level = Math.floor(depth);

    return { level, name: cleanName, isFolder, original: line };
  };

  return (
    <div style={{
      background: '#0a0d14',
      border: '1px solid var(--border-color)',
      borderRadius: '12px',
      padding: '20px 24px',
      margin: '20px 0',
      fontFamily: '"Fira Code", monospace',
      boxShadow: '0 4px 20px rgba(0,0,0,0.3)',
      overflowX: 'auto'
    }}>
      <div style={{ display: 'flex', alignItems: 'center', gap: '8px', marginBottom: '16px', borderBottom: '1px solid rgba(255,255,255,0.05)', paddingBottom: '12px' }}>
        <div style={{ display: 'flex', gap: '6px' }}>
          <div style={{ width: '10px', height: '10px', borderRadius: '50%', background: '#ef4444' }}></div>
          <div style={{ width: '10px', height: '10px', borderRadius: '50%', background: '#eab308' }}></div>
          <div style={{ width: '10px', height: '10px', borderRadius: '50%', background: '#22c55e' }}></div>
        </div>
        <div style={{ fontSize: '0.75rem', color: '#64748b', letterSpacing: '0.5px' }}>EXPLORER</div>
      </div>
      
      <div style={{ display: 'flex', flexDirection: 'column', gap: '8px' }}>
        {lines.map((line, idx) => {
          const { level, name, isFolder } = parseLine(line);
          const indent = level * 20;

          return (
            <div key={idx} style={{ 
              display: 'flex', 
              alignItems: 'center', 
              gap: '8px',
              paddingLeft: `${indent}px`,
              fontSize: '0.85rem'
            }}>
              {isFolder ? (
                <Folder size={16} color="#60a5fa" fill="rgba(59, 130, 246, 0.2)" />
              ) : (
                <FileCode size={16} color="#34d399" />
              )}
              <span style={{ color: isFolder ? '#e2e8f0' : '#cbd5e1' }}>
                {name}
              </span>
            </div>
          );
        })}
      </div>
    </div>
  );
};
