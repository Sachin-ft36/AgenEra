import React from 'react';
import { ArrowRight, RefreshCcw, Activity, GitCommit, Target, Scale, Database, Code2 } from 'lucide-react';
import { PredictionLoopBlock } from './PredictionLoopBlock';

export interface DynamicDiagramProps {
  diagram: {
    type: string;
    title?: string;
    nodes: string[];
    edges?: string;
  };
}

export const DynamicDiagramRenderer: React.FC<DynamicDiagramProps> = ({ diagram }) => {
  if (!diagram || !diagram.nodes || diagram.nodes.length === 0) return null;

  const { type, title, nodes, edges } = diagram;

  // Determine styles and layouts based on type
  if (type === 'prediction_loop') {
    return <PredictionLoopBlock title={title} nodes={nodes} />;
  }

  const isLoop = type.includes('loop');
  const isComparison = type === 'comparison' || type === 'three_stage';
  const isGate = type === 'gate';
  const isTrace = type === 'trace' || type === 'runtime_trace';

  const containerStyle: React.CSSProperties = {
    background: 'linear-gradient(145deg, #111111, #0a0a0a)',
    border: '1px solid #222',
    borderRadius: '16px',
    padding: '24px',
    margin: '30px 0',
    boxShadow: '0 10px 40px rgba(0, 0, 0, 0.4)',
    display: 'flex',
    flexDirection: 'column',
    gap: '20px'
  };

  const titleStyle: React.CSSProperties = {
    fontSize: '1rem',
    fontWeight: 700,
    color: '#c084fc',
    textTransform: 'uppercase',
    letterSpacing: '1px',
    margin: 0,
    display: 'flex',
    alignItems: 'center',
    gap: '8px'
  };

  const flowContainerStyle: React.CSSProperties = {
    display: 'flex',
    flexWrap: 'wrap',
    alignItems: 'center',
    gap: '12px',
    justifyContent: isComparison ? 'center' : 'flex-start'
  };

  const nodeStyle: React.CSSProperties = {
    background: 'rgba(255, 255, 255, 0.03)',
    border: '1px solid rgba(255, 255, 255, 0.1)',
    borderRadius: '12px',
    padding: '12px 20px',
    fontSize: '0.95rem',
    fontWeight: 600,
    color: '#e2e8f0',
    boxShadow: '0 4px 15px rgba(0, 0, 0, 0.2)',
    transition: 'all 0.3s ease',
    display: 'flex',
    alignItems: 'center',
    justifyContent: 'center',
    textAlign: 'center' as const
  };

  const edgeStyle: React.CSSProperties = {
    color: '#64748b',
    display: 'flex',
    flexDirection: 'column',
    alignItems: 'center',
    gap: '4px',
    fontSize: '0.75rem',
    fontWeight: 500,
    textTransform: 'lowercase',
    letterSpacing: '0.5px'
  };

  // Specific overrides
  if (isComparison) {
    flowContainerStyle.flexDirection = 'column';
    flowContainerStyle.alignItems = 'stretch';
    nodeStyle.textAlign = 'left';
    nodeStyle.justifyContent = 'flex-start';
  }

  if (isGate) {
    nodeStyle.background = 'rgba(16, 185, 129, 0.05)';
    nodeStyle.borderColor = 'rgba(16, 185, 129, 0.2)';
    nodeStyle.color = '#34d399';
  }

  const getIcon = () => {
    if (isLoop) return <RefreshCcw size={16} color="#c084fc" />;
    if (isTrace) return <Activity size={16} color="#c084fc" />;
    if (isGate) return <Target size={16} color="#c084fc" />;
    if (isComparison) return <Scale size={16} color="#c084fc" />;
    if (type === 'bridge') return <Database size={16} color="#c084fc" />;
    return <Code2 size={16} color="#c084fc" />;
  };

  return (
    <div style={containerStyle}>
      {title && (
        <div style={titleStyle}>
          {getIcon()} {title}
        </div>
      )}
      <div style={flowContainerStyle}>
        {nodes.map((node, index) => {
          const isLast = index === nodes.length - 1;

          // For comparison types, we might not want the horizontal arrow if stacked
          if (isComparison) {
            return (
              <div key={index} style={{ display: 'flex', flexDirection: 'column', gap: '8px' }}>
                <div 
                  style={{...nodeStyle}}
                  onMouseEnter={(e) => { e.currentTarget.style.borderColor = '#c084fc'; e.currentTarget.style.transform = 'translateX(4px)'; }}
                  onMouseLeave={(e) => { e.currentTarget.style.borderColor = 'rgba(255, 255, 255, 0.1)'; e.currentTarget.style.transform = 'translateX(0)'; }}
                >
                  {node}
                </div>
              </div>
            );
          }

          return (
            <React.Fragment key={index}>
              <div 
                style={nodeStyle}
                onMouseEnter={(e) => { e.currentTarget.style.borderColor = '#c084fc'; e.currentTarget.style.transform = 'translateY(-2px)'; }}
                onMouseLeave={(e) => { e.currentTarget.style.borderColor = 'rgba(255, 255, 255, 0.1)'; e.currentTarget.style.transform = 'translateY(0)'; }}
              >
                {node}
              </div>
              {!isLast && (
                <div style={edgeStyle}>
                  {isLoop && index === nodes.length - 2 ? (
                    <RefreshCcw size={18} />
                  ) : (
                    <ArrowRight size={20} />
                  )}
                  {edges && edges !== '→' && edges !== '->' && (
                    <span style={{ opacity: 0.7 }}>{edges}</span>
                  )}
                </div>
              )}
            </React.Fragment>
          );
        })}
      </div>
    </div>
  );
};
