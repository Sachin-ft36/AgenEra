import { X, Target, Code2, CheckCircle2 } from 'lucide-react';
import { useLearningStore } from '../../store/useLearningStore';
import ReactMarkdown from 'react-markdown';
import remarkGfm from 'remark-gfm';

export const AIPracticeCard: React.FC = () => {
  const { aiPracticeChallenges, setAiPracticeChallenges } = useLearningStore();

  if (!aiPracticeChallenges) return null;

  const customMarkdownComponents = {
    h1: ({ node, children, ...props }: any) => (
      <h1 style={{ fontSize: '2.25rem', fontWeight: 900, letterSpacing: '-1.5px', marginTop: 0, marginBottom: '16px', color: '#f8fafc', lineHeight: 1.2, fontFamily: '"Inter", sans-serif' }}>
        {children}
      </h1>
    ),
    h2: ({ node, children, ...props }: any) => (
      <h2 {...props} style={{ fontSize: '0.9rem', fontWeight: 700, color: '#818cf8', margin: '10px 0 6px 0', display: 'flex', alignItems: 'center', gap: '6px' }}>
        <Target size={14} color="#818cf8" />
        {children}
      </h2>
    ),
    p: ({ node, children, ...props }: any) => (
      <p {...props} style={{ fontSize: '0.81rem', lineHeight: '1.6', color: '#cbd5e1', margin: '4px 0 6px 0' }}>
        {children}
      </p>
    ),
    code: ({ node, inline, children, ...props }: any) => {
      const codeString = String(children).replace(/\n$/, '');
      if (!inline) {
        return (
          <div style={{ margin: '6px 0', borderRadius: '6px', overflow: 'hidden', border: '1px solid rgba(255, 255, 255, 0.08)', background: '#05070d' }}>
            <pre style={{ margin: 0, padding: '8px 12px', fontSize: '0.78rem', color: '#e2e8f0', fontFamily: "'Fira Code', monospace", lineHeight: '1.45' }}>
              <code>{codeString}</code>
            </pre>
          </div>
        );
      }
      return (
        <code
          {...props}
          style={{
            background: 'rgba(99, 102, 241, 0.15)',
            color: '#a5b4fc',
            border: '1px solid rgba(99, 102, 241, 0.3)',
            padding: '2px 5px',
            borderRadius: '4px',
            fontSize: '0.83em',
            fontFamily: "'Fira Code', monospace"
          }}
        >
          {codeString}
        </code>
      );
    },
    li: ({ node, children, ...props }: any) => (
      <li {...props} style={{ margin: '4px 0', fontSize: '0.81rem', color: '#cbd5e1', lineHeight: '1.55' }}>
        {children}
      </li>
    )
  };

  return (
    <div style={{
      position: 'fixed',
      top: '50%',
      left: '38%',
      transform: 'translate(-50%, -50%)',
      width: '560px',
      maxHeight: '440px',
      background: 'rgba(9, 12, 20, 0.97)',
      backdropFilter: 'blur(20px)',
      border: '1px solid rgba(129, 140, 248, 0.4)',
      borderRadius: '16px',
      boxShadow: '0 20px 60px rgba(0, 0, 0, 0.85)',
      zIndex: 99999,
      display: 'flex',
      flexDirection: 'column',
      color: '#e2e8f0',
      overflow: 'hidden',
      animation: 'fadeIn 0.2s cubic-bezier(0.16, 1, 0.3, 1)'
    }}>
      {/* Header */}
      <div style={{
        padding: '12px 18px',
        background: '#0d111c',
        borderBottom: '1px solid rgba(255, 255, 255, 0.08)',
        display: 'flex',
        alignItems: 'center',
        justifyContent: 'space-between'
      }}>
        <div>
          <div style={{ fontSize: '0.88rem', fontWeight: 800, color: '#f8fafc', letterSpacing: '-0.01em' }}>
            AI Practice Challenges
          </div>
          <div style={{ fontSize: '0.7rem', color: '#64748b' }}>
            Basic ➔ Hard • Solvable in IDE
          </div>
        </div>

        <button 
          onClick={() => setAiPracticeChallenges(null)}
          title="Dismiss Challenges"
          style={{ background: 'transparent', border: 'none', color: '#64748b', cursor: 'pointer', padding: '4px', fontSize: '0.9rem' }}
        >
          <X size={16} />
        </button>
      </div>

      {/* Body Content */}
      <div style={{ flex: 1, overflowY: 'auto', padding: '14px 18px' }}>
        <ReactMarkdown remarkPlugins={[remarkGfm]} components={customMarkdownComponents}>
          {aiPracticeChallenges}
        </ReactMarkdown>
      </div>

      {/* Footer Info */}
      <div style={{
        padding: '9px 18px',
        borderTop: '1px solid rgba(255, 255, 255, 0.07)',
        background: '#06080e',
        fontSize: '0.72rem',
        color: '#64748b',
        display: 'flex',
        alignItems: 'center',
        justifyContent: 'space-between'
      }}>
        <span style={{ display: 'flex', alignItems: 'center', gap: '5px', color: '#818cf8', fontWeight: 600 }}>
          <Code2 size={13} /> Write code in IDE editor
        </span>
        <span style={{ color: '#4ade80', display: 'flex', alignItems: 'center', gap: '4px', fontWeight: 600 }}>
          <CheckCircle2 size={12} /> Auto-saves
        </span>
      </div>
    </div>
  );
};
