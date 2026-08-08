import React from 'react';
import { GitCommit, CheckCircle2, XCircle, AlertTriangle, ArrowRight } from 'lucide-react';

interface ConceptDependencyGraphProps {
  dayNumber?: string;
  projectName?: string;
}

export const ConceptDependencyGraph: React.FC<ConceptDependencyGraphProps> = () => {
  const dependencies = [
    { name: 'Variables & Input', status: 'mastered', reason: 'Covered in Day 001', color: '#10b981' },
    { name: 'Conditionals & Logic', status: 'mastered', reason: 'Covered in Day 002', color: '#10b981' },
    { name: 'Lists & Sequences', status: 'mastered', reason: 'Covered in Day 002', color: '#10b981' },
    { name: 'Dictionaries & Lookups', status: 'weak', reason: 'Needs Practice (Key-Value lookups)', color: '#ef4444' },
    { name: 'Loops & Iteration', status: 'in_progress', reason: 'Partially Applied', color: '#f59e0b' }
  ];

  return (
    <div style={{
      background: 'rgba(255, 255, 255, 0.02)',
      border: '1px solid rgba(255, 255, 255, 0.08)',
      borderRadius: '12px',
      padding: '16px',
      display: 'flex',
      flexDirection: 'column',
      gap: '12px'
    }}>
      <div style={{ display: 'flex', alignItems: 'center', justifyContent: 'space-between' }}>
        <div style={{ fontSize: '0.8rem', fontWeight: 700, color: '#e2e8f0', display: 'flex', alignItems: 'center', gap: '6px' }}>
          <GitCommit size={14} color="#a855f7" /> Concept Dependency Graph
        </div>
        <span style={{ fontSize: '0.68rem', background: 'rgba(239, 68, 68, 0.15)', color: '#fca5a5', padding: '2px 6px', borderRadius: '4px', fontWeight: 600 }}>
          1 Weak Spot Detected
        </span>
      </div>

      <div style={{ display: 'flex', flexDirection: 'column', gap: '8px' }}>
        {dependencies.map((dep, idx) => (
          <div key={idx} style={{
            display: 'flex',
            alignItems: 'center',
            justifyContent: 'space-between',
            padding: '8px 10px',
            background: 'rgba(255, 255, 255, 0.02)',
            border: '1px solid rgba(255, 255, 255, 0.04)',
            borderRadius: '8px',
            fontSize: '0.75rem'
          }}>
            <div style={{ display: 'flex', alignItems: 'center', gap: '8px' }}>
              {dep.status === 'mastered' && <CheckCircle2 size={13} color="#10b981" />}
              {dep.status === 'weak' && <XCircle size={13} color="#ef4444" />}
              {dep.status === 'in_progress' && <AlertTriangle size={13} color="#f59e0b" />}
              <span style={{ color: '#e2e8f0', fontWeight: 600 }}>{dep.name}</span>
            </div>
            <span style={{ color: '#94a3b8', fontSize: '0.68rem' }}>{dep.reason}</span>
          </div>
        ))}
      </div>

      <div style={{
        background: 'rgba(239, 68, 68, 0.05)',
        border: '1px solid rgba(239, 68, 68, 0.2)',
        borderRadius: '8px',
        padding: '10px',
        fontSize: '0.72rem',
        color: '#cbd5e1',
        display: 'flex',
        alignItems: 'center',
        justifyContent: 'space-between'
      }}>
        <div>
          <strong style={{ color: '#fca5a5' }}>AI Recommendation:</strong> Use Python dictionaries <code>dict.get()</code> for $O(1)$ fast lookups instead of nested linear scans.
        </div>
        <ArrowRight size={14} color="#fca5a5" style={{ flexShrink: 0, marginLeft: '8px' }} />
      </div>
    </div>
  );
};
