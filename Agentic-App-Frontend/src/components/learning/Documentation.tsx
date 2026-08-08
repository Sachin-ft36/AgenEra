import React, { useState } from 'react';
import ReactMarkdown from 'react-markdown';
import remarkGfm from 'remark-gfm';
import {
  Timer, CheckCircle, X as XIcon, ExternalLink, Target,
  Sparkles, Trophy, CheckCircle2,
  Eye, EyeOff, Zap, Copy, Check, Flame,
  Puzzle, Bookmark, FileText
} from 'lucide-react';

interface DocumentationProps {
  activeTask: any;
}

const InteractiveTerminalBlock: React.FC<{ codeString: string; langLabel: string }> = ({ codeString, langLabel }) => {
  const [copied, setCopied] = useState(false);

  const handleCopy = () => {
    navigator.clipboard.writeText(codeString);
    setCopied(true);
    setTimeout(() => setCopied(false), 1600);
  };

  const handleLoadInStudio = () => {
    window.dispatchEvent(new CustomEvent('LOAD_SQL_QUERY', { detail: { query: codeString } }));
    window.dispatchEvent(new CustomEvent('LOAD_IDE_CODE', { detail: { code: codeString } }));
  };

  return (
    <div style={{ margin: '14px 0', borderRadius: '12px', overflow: 'hidden', border: '1px solid rgba(168, 85, 247, 0.25)', boxShadow: '0 10px 30px rgba(0, 0, 0, 0.65)' }}>
      {/* Terminal Header Bar */}
      <div style={{ background: '#0b0f19', padding: '10px 16px', borderBottom: '1px solid rgba(255, 255, 255, 0.08)', display: 'flex', alignItems: 'center', justifyContent: 'space-between' }}>
        <div style={{ display: 'flex', alignItems: 'center', gap: '8px' }}>
          <div style={{ display: 'flex', alignItems: 'center', gap: '6px' }}>
            <div style={{ width: '10px', height: '10px', borderRadius: '50%', background: '#ff5f56', boxShadow: '0 0 8px rgba(255, 95, 86, 0.4)' }}></div>
            <div style={{ width: '10px', height: '10px', borderRadius: '50%', background: '#ffbd2e', boxShadow: '0 0 8px rgba(255, 189, 46, 0.4)' }}></div>
            <div style={{ width: '10px', height: '10px', borderRadius: '50%', background: '#27c93f', boxShadow: '0 0 8px rgba(39, 201, 63, 0.4)' }}></div>
          </div>
          <span style={{ fontSize: '0.73rem', fontWeight: 800, color: '#94a3b8', fontFamily: 'monospace', marginLeft: '6px', letterSpacing: '0.5px' }}>
            {langLabel} TERMINAL
          </span>
        </div>

        <div style={{ display: 'flex', alignItems: 'center', gap: '8px' }}>
          <button
            onClick={handleLoadInStudio}
            style={{
              background: 'linear-gradient(135deg, rgba(168, 85, 247, 0.25) 0%, rgba(56, 189, 248, 0.3) 100%)',
              border: '1px solid rgba(168, 85, 247, 0.55)',
              color: '#e0e7ff',
              padding: '5px 14px',
              borderRadius: '8px',
              fontSize: '0.75rem',
              fontWeight: 800,
              cursor: 'pointer',
              display: 'flex',
              alignItems: 'center',
              gap: '6px',
              transition: 'all 0.2s cubic-bezier(0.4, 0, 0.2, 1)',
              boxShadow: '0 0 14px rgba(168, 85, 247, 0.3)',
              letterSpacing: '0.3px'
            }}
            onMouseEnter={(e) => {
              e.currentTarget.style.transform = 'translateY(-1px) scale(1.04)';
              e.currentTarget.style.boxShadow = '0 0 22px rgba(168, 85, 247, 0.6)';
              e.currentTarget.style.borderColor = 'rgba(168, 85, 247, 0.8)';
            }}
            onMouseLeave={(e) => {
              e.currentTarget.style.transform = 'translateY(0) scale(1)';
              e.currentTarget.style.boxShadow = '0 0 14px rgba(168, 85, 247, 0.3)';
              e.currentTarget.style.borderColor = 'rgba(168, 85, 247, 0.55)';
            }}
            title="Load code snippet in separate demo tab and auto-run in IDE Studio"
          >
            <Zap size={13} fill="#c084fc" color="#a855f7" /> Run in Studio
          </button>

          <button
            onClick={handleCopy}
            style={{
              background: copied ? 'rgba(52, 211, 153, 0.2)' : 'rgba(255,255,255,0.06)',
              border: copied ? '1px solid rgba(52, 211, 153, 0.4)' : '1px solid rgba(255,255,255,0.1)',
              color: copied ? '#34d399' : '#cbd5e1',
              padding: '4px 10px',
              borderRadius: '6px',
              fontSize: '0.72rem',
              fontWeight: 700,
              cursor: 'pointer',
              display: 'flex',
              alignItems: 'center',
              gap: '4px',
              transition: 'all 0.2s ease'
            }}
          >
            {copied ? <Check size={12} /> : <Copy size={12} />}
            {copied ? 'Copied!' : 'Copy'}
          </button>
        </div>
      </div>

      {/* Code Content */}
      <div style={{ background: '#030712', padding: '18px 22px', overflowX: 'auto' }}>
        <pre style={{ margin: 0, fontFamily: "'Fira Code', Consolas, Monaco, monospace", fontSize: '0.98rem', lineHeight: '1.7', color: '#38bdf8', fontWeight: 600 }}>
          <code>{codeString}</code>
        </pre>
      </div>
    </div>
  );
};

export const Documentation: React.FC<DocumentationProps> = ({ activeTask }) => {

  const [iframeUrl, setIframeUrl] = useState<string | null>(null);
  const [useProxy, setUseProxy] = useState(false);
  const [proxyHtml, setProxyHtml] = useState<string | null>(null);
  const [proxyLoading, setProxyLoading] = useState(false);

  // Gamification & Quest State
  const [solvedTaskIndices, setSolvedTaskIndices] = useState<number[]>([]);
  const [revealedSolutionIndices, setRevealedSolutionIndices] = useState<number[]>([]);

  const toggleSolved = (index: number) => {
    setSolvedTaskIndices(prev =>
      prev.includes(index) ? prev.filter(i => i !== index) : [...prev, index]
    );
  };

  const toggleSolution = (index: number) => {
    setRevealedSolutionIndices(prev =>
      prev.includes(index) ? prev.filter(i => i !== index) : [...prev, index]
    );
  };

  const getRightPosition = () => {
    const zoomFactor = 0.68;
    const effectiveWidth = window.innerWidth / zoomFactor;
    return {
      x: Math.max(20, Math.floor(effectiveWidth - 1150)),
      y: 220
    };
  };

  const [position, setPosition] = useState(getRightPosition());
  const [isDragging, setIsDragging] = useState(false);
  const [dragOffset, setDragOffset] = useState({ x: 0, y: 0 });

  const handlePointerDown = (e: React.PointerEvent<HTMLDivElement>) => {
    const target = e.target as HTMLElement;
    if (target && target.closest('button, a, input, [role="button"]')) {
      return;
    }
    setIsDragging(true);
    e.currentTarget.setPointerCapture(e.pointerId);
    setDragOffset({
      x: e.clientX - position.x,
      y: e.clientY - position.y
    });
  };

  const handlePointerMove = (e: React.PointerEvent<HTMLDivElement>) => {
    if (!isDragging) return;
    const zoomFactor = 0.6;
    const effectiveWidth = window.innerWidth / zoomFactor;
    const effectiveHeight = window.innerHeight / zoomFactor;
    setPosition({
      x: Math.max(10, Math.min(effectiveWidth - 150, e.clientX - dragOffset.x)),
      y: Math.max(10, Math.min(effectiveHeight - 100, e.clientY - dragOffset.y))
    });
  };

  const handlePointerUp = (e: React.PointerEvent<HTMLDivElement>) => {
    setIsDragging(false);
    try {
      e.currentTarget.releasePointerCapture(e.pointerId);
    } catch { }
  };

  const handleLinkClick = (e: any, url?: string) => {
    if (e && e.preventDefault) e.preventDefault();
    if (url) {
      setPosition(getRightPosition());
      setIframeUrl(url);
      setUseProxy(true);
    }
  };

  React.useEffect(() => {
    const handleMessage = (event: MessageEvent) => {
      if (event.data?.type === 'NAVIGATE' && event.data?.url) {
        setIframeUrl(event.data.url);
      }
    };
    window.addEventListener('message', handleMessage);
    return () => window.removeEventListener('message', handleMessage);
  }, []);

  React.useEffect(() => {
    let isMounted = true;
    if (useProxy && iframeUrl) {
      setProxyLoading(true);

      const fetchWithProxy = async (targetUrl: string) => {
        const proxyApis = [
          (u: string) => `https://corsproxy.io/?url=${encodeURIComponent(u)}`,
          (u: string) => `https://api.allorigins.win/raw?url=${encodeURIComponent(u)}`
        ];

        for (const getProxyUrl of proxyApis) {
          try {
            const res = await fetch(getProxyUrl(targetUrl));
            if (res.ok) {
              const html = await res.text();
              if (html && html.length > 50) return html;
            }
          } catch (e) { }
        }
        throw new Error('All proxies failed');
      };

      fetchWithProxy(iframeUrl)
        .then(html => {
          if (!isMounted) return;
          try {
            const origin = new URL(iframeUrl).origin;
            const injected = html.replace(/(<head[^>]*>)/i, `$1<base href="${origin}/">
              <script>
                document.addEventListener('click', function(e) {
                  const a = e.target.closest('a');
                  if (a && a.href && !a.href.startsWith('javascript:')) {
                    e.preventDefault();
                    window.parent.postMessage({ type: 'NAVIGATE', url: a.href }, '*');
                  }
                });
              </script>
            `);
            setProxyHtml(injected);
          } catch (e) {
            setProxyHtml(html);
          }
          setProxyLoading(false);
        })
        .catch(err => {
          if (!isMounted) return;
          console.error(err);
          setProxyHtml(`
            <div style="padding: 40px 20px; font-family: system-ui, sans-serif; text-align: center; color: #3f3f46;">
              <h3 style="margin-bottom: 12px; color: #18181b;">Protected Security Policy</h3>
              <p style="margin-bottom: 20px; font-size: 0.95rem; color: #52525b;">This website blocks external embedding into frames.</p>
              <a href="${iframeUrl}" target="_blank" rel="noreferrer" style="display: inline-block; padding: 10px 20px; background: #9333ea; color: #fff; text-decoration: none; border-radius: 8px; font-weight: 600;">
                Open Website in New Tab ↗
              </a>
            </div>
          `);
          setProxyLoading(false);
        });
    } else {
      setProxyHtml(null);
      setProxyLoading(false);
    }

    return () => {
      isMounted = false;
    };
  }, [useProxy, iframeUrl]);

  const extractTextContent = (node: any): string => {
    if (!node) return '';
    if (typeof node === 'string') return node;
    if (typeof node === 'number') return String(node);
    if (Array.isArray(node)) return node.map(extractTextContent).join('');
    if (node?.props?.children) return extractTextContent(node.props.children);
    return '';
  };

  // Mockup Design Custom Markdown Components
  const customMarkdownComponents = {
    h1: ({ node, children, ...props }: any) => (
      <h1 {...props} style={{ fontSize: '1.75rem', fontWeight: 800, color: '#ffffff', margin: '24px 0 12px 0', letterSpacing: '-0.3px', borderBottom: '1px solid rgba(255,255,255,0.08)', paddingBottom: '10px' }}>
        {children}
      </h1>
    ),
    h2: ({ node, children, ...props }: any) => (
      <h2 {...props} style={{ fontSize: '1.3rem', fontWeight: 800, color: '#ffffff', margin: '20px 0 8px 0', lineHeight: 1.3 }}>
        {children}
      </h2>
    ),
    h3: ({ node, children, ...props }: any) => (
      <h3 {...props} style={{ fontSize: '1.12rem', fontWeight: 700, color: '#c084fc', margin: '16px 0 6px 0', lineHeight: 1.3 }}>
        {children}
      </h3>
    ),
    p: ({ node, children, ...props }: any) => (
      <p {...props} style={{ fontSize: '1.02rem', lineHeight: '1.7', color: '#e2e8f0', margin: '6px 0 12px 0', fontWeight: 400 }}>
        {children}
      </p>
    ),
    ul: ({ node, ...props }: any) => (
      <ul {...props} style={{ paddingLeft: '22px', margin: '8px 0 14px 0', listStylePosition: 'outside' }} />
    ),
    ol: ({ node, ...props }: any) => (
      <ol {...props} style={{ paddingLeft: '22px', margin: '8px 0 14px 0', listStylePosition: 'outside' }} />
    ),
    li: ({ node, ...props }: any) => (
      <li {...props} style={{ fontSize: '1.02rem', lineHeight: '1.7', color: '#cbd5e1', marginBottom: '6px' }} />
    ),
    strong: ({ node, children, ...props }: any) => {
      const text = extractTextContent(children);
      const lower = text.toLowerCase().trim();

      if (lower.startsWith('problem statement') || lower.startsWith('problem:')) {
        return (
          <span style={{ display: 'inline-flex', alignItems: 'center', gap: '6px', color: '#c084fc', fontSize: '0.85rem', fontWeight: 800, margin: '8px 0 4px 0', letterSpacing: '0.8px', textTransform: 'uppercase' }}>
            <FileText size={15} color="#c084fc" /> PROBLEM STATEMENT
          </span>
        );
      }
      if (lower.startsWith('task:')) {
        return (
          <span style={{ display: 'inline-flex', alignItems: 'center', gap: '6px', color: '#38bdf8', fontSize: '0.85rem', fontWeight: 800, margin: '8px 0 4px 0', letterSpacing: '0.8px', textTransform: 'uppercase' }}>
            <Target size={15} color="#38bdf8" /> TASK
          </span>
        );
      }
      if (lower.startsWith('expected query:') || lower.startsWith('expected output:') || lower.startsWith('solution:')) {
        return (
          <span style={{ display: 'inline-flex', alignItems: 'center', gap: '6px', color: '#34d399', fontSize: '0.85rem', fontWeight: 800, margin: '12px 0 4px 0', letterSpacing: '0.8px', textTransform: 'uppercase' }}>
            <CheckCircle2 size={16} color="#34d399" /> {text}
          </span>
        );
      }
      if (lower.startsWith('pro tip:') || lower.startsWith('tip:')) {
        return (
          <span style={{ display: 'inline-flex', alignItems: 'center', gap: '6px', color: '#fbbf24', fontSize: '0.85rem', fontWeight: 800, margin: '8px 0 4px 0', letterSpacing: '0.8px', textTransform: 'uppercase' }}>
            <Sparkles size={15} color="#fbbf24" /> PRO TIP
          </span>
        );
      }
      return <strong {...props} style={{ color: '#f8fafc', fontWeight: 700 }} />;
    },
    code: ({ node, inline, className, children, ...props }: any) => {
      const codeString = String(children).replace(/\n$/, '');
      const isMultiLine = codeString.includes('\n');
      const isBlock = Boolean(className) || isMultiLine;

      if (!isBlock) {
        return (
          <code
            {...props}
            style={{
              background: 'rgba(168, 85, 247, 0.22)',
              color: '#f0abfc',
              border: '1px solid rgba(168, 85, 247, 0.45)',
              padding: '3px 10px',
              borderRadius: '8px',
              fontSize: '0.92em',
              fontFamily: "'Fira Code', Consolas, Monaco, monospace",
              fontWeight: 700,
              whiteSpace: 'nowrap',
              display: 'inline-block',
              boxShadow: '0 2px 8px rgba(168, 85, 247, 0.15)'
            }}
          >
            {codeString}
          </code>
        );
      }

      const rawLang = className ? className.replace('language-', '').toLowerCase() : '';
      const executableLangs = ['python', 'py', 'sql', 'js', 'javascript', 'bash', 'sh', 'cpp', 'c', 'java', 'html', 'css'];
      const isExecutable = executableLangs.includes(rawLang);

      if (!isExecutable) {
        return (
          <pre style={{
            background: 'rgba(255, 255, 255, 0.03)',
            border: '1px solid rgba(255, 255, 255, 0.08)',
            borderRadius: '10px',
            padding: '14px 18px',
            margin: '14px 0',
            fontSize: '0.92rem',
            color: '#cbd5e1',
            fontFamily: "'Fira Code', Consolas, Monaco, monospace",
            lineHeight: 1.6,
            overflowX: 'auto'
          }}>
            <code>{codeString}</code>
          </pre>
        );
      }

      const langLabel = rawLang.toUpperCase();
      return <InteractiveTerminalBlock codeString={codeString} langLabel={langLabel} />;
    },
    table: ({ node, ...props }: any) => (
      <div style={{ overflowX: 'auto', margin: '18px 0', borderRadius: '12px', border: '1px solid rgba(255, 255, 255, 0.1)', boxShadow: '0 8px 25px rgba(0, 0, 0, 0.4)' }}>
        <table {...props} style={{ width: '100%', borderCollapse: 'collapse', fontSize: '0.95rem' }} />
      </div>
    ),
    thead: ({ node, ...props }: any) => (
      <thead {...props} style={{ background: 'rgba(168, 85, 247, 0.15)', color: '#e9d5ff', fontWeight: 800, borderBottom: '2px solid rgba(168, 85, 247, 0.3)' }} />
    ),
    tbody: ({ node, ...props }: any) => (
      <tbody {...props} style={{ background: 'rgba(15, 23, 42, 0.6)' }} />
    ),
    th: ({ node, ...props }: any) => (
      <th {...props} style={{ padding: '12px 18px', textAlign: 'left', fontWeight: 700, letterSpacing: '0.5px' }} />
    ),
    td: ({ node, ...props }: any) => (
      <td {...props} style={{ padding: '10px 18px', borderBottom: '1px solid rgba(255, 255, 255, 0.05)', color: '#cbd5e1' }} />
    ),
    blockquote: ({ node, ...props }: any) => (
      <div style={{
        background: 'linear-gradient(135deg, rgba(168, 85, 247, 0.12) 0%, rgba(59, 130, 246, 0.08) 100%)',
        borderLeft: '4px solid #a855f7',
        border: '1px solid rgba(168, 85, 247, 0.25)',
        borderRadius: '0 12px 12px 0',
        padding: '14px 20px',
        margin: '16px 0',
        color: '#e2e8f0',
        fontSize: '1.05rem',
        fontWeight: 500,
        boxShadow: '0 4px 20px rgba(0, 0, 0, 0.2)'
      }} {...props} />
    ),
    a: ({ node, ...props }: any) => (
      <a
        {...props}
        onClick={(e) => handleLinkClick(e, props.href)}
        style={{ cursor: 'pointer', color: '#a855f7', textDecoration: 'underline' }}
      />
    )
  };

  if (!activeTask) {
    return (
      <div style={{ padding: '40px', color: '#94a3b8', textAlign: 'center' }}>
        Select a task from the sidebar to start learning.
      </div>
    );
  }

  return (
    <div style={{ width: '100%', maxWidth: '1000px', margin: '0 auto', padding: '16px 30px 100px 30px', color: '#f8fafc', zoom: 0.88, animation: 'fadeIn 0.3s cubic-bezier(0.16, 1, 0.3, 1)' }}>
      {/* Task Header */}
      <div style={{ marginBottom: '30px' }}>
        <div style={{ display: 'flex', alignItems: 'center', justifyContent: 'space-between', gap: '15px', flexWrap: 'wrap', marginBottom: '12px' }}>
          <div style={{ display: 'flex', alignItems: 'center', gap: '10px' }}>
            <span style={{ background: 'rgba(168, 85, 247, 0.1)', border: '1px solid rgba(168, 85, 247, 0.3)', color: '#c084fc', padding: '4px 12px', borderRadius: '16px', fontSize: '0.75rem', fontWeight: 800, textTransform: 'uppercase', letterSpacing: '0.5px' }}>
              {activeTask.type ? activeTask.type.replace('_', ' ') : 'Task'}
            </span>
            <span style={{ color: '#64748b', fontSize: '0.85rem' }}>•</span>
            <span style={{ color: '#94a3b8', fontSize: '0.85rem', fontWeight: 600 }}>ID: {activeTask.id}</span>
          </div>

          {activeTask.link && (
            <a
              href={activeTask.link}
              onClick={(e) => handleLinkClick(e, activeTask.link)}
              style={{
                cursor: 'pointer',
                display: 'inline-flex',
                alignItems: 'center',
                gap: '6px',
                background: 'linear-gradient(135deg, rgba(168, 85, 247, 0.2), rgba(124, 58, 237, 0.3))',
                border: '1px solid rgba(168, 85, 247, 0.4)',
                color: '#e9d5ff',
                padding: '6px 14px',
                borderRadius: '8px',
                fontSize: '0.8rem',
                fontWeight: 700,
                textDecoration: 'none',
                boxShadow: '0 2px 10px rgba(168, 85, 247, 0.2)',
                transition: 'all 0.2s ease'
              }}
              onMouseEnter={(e) => { e.currentTarget.style.transform = 'translateY(-1px)'; }}
              onMouseLeave={(e) => { e.currentTarget.style.transform = 'translateY(0)'; }}
            >
              View Official Website <ExternalLink size={13} />
            </a>
          )}
        </div>

        <h1 style={{ fontSize: '2.2rem', fontWeight: 800, letterSpacing: '-0.5px', color: '#ffffff', lineHeight: 1.2, margin: '0 0 16px 0' }}>
          {activeTask.title}
        </h1>

        <div style={{ display: 'flex', alignItems: 'center', gap: '20px', color: '#94a3b8', fontSize: '0.85rem' }}>
          {activeTask.readTime && (
            <div style={{ display: 'flex', alignItems: 'center', gap: '6px' }}>
              <Timer size={14} /> {activeTask.readTime} read
            </div>
          )}

          {activeTask.difficulty && (
            <span style={{ background: 'rgba(16, 185, 129, 0.1)', border: '1px solid rgba(16, 185, 129, 0.2)', padding: '2px 10px', borderRadius: '12px', color: '#10b981', fontWeight: 600, fontSize: '0.75rem' }}>
              {activeTask.difficulty}
            </span>
          )}
        </div>
      </div>

      {/* Topics Section */}
      {activeTask.topics && (
        <div style={{ background: 'rgba(168, 85, 247, 0.03)', border: '1px solid rgba(168, 85, 247, 0.15)', borderRadius: '12px', padding: '25px', marginBottom: '35px' }}>
          <h3 style={{ fontSize: '0.85rem', color: '#d8b4fe', marginBottom: '15px', fontWeight: 700, textTransform: 'uppercase', letterSpacing: '1px' }}>Topics Covered</h3>
          <div style={{ display: 'flex', flexWrap: 'wrap', gap: '20px' }}>
            {activeTask.topics.map((topic: string, i: number) => (
              <div key={i} style={{ display: 'flex', alignItems: 'center', gap: '8px', color: '#e4e4e7', fontSize: '0.95rem', fontWeight: 500 }}>
                <CheckCircle size={16} color="#10b981" /> {topic}
              </div>
            ))}
          </div>
        </div>
      )}

      {/* Markdown Content */}
      {activeTask.content && (
        <div className="markdown-content">
          <ReactMarkdown
            remarkPlugins={[remarkGfm]}
            components={customMarkdownComponents}
          >
            {activeTask.content.replace(/[\u23F1\u23F0\u231A\u231B]️?/g, '')}
          </ReactMarkdown>
        </div>
      )}

      {/* Fallback for tasks/questions missing content */}
      {!activeTask.content && activeTask.resource && !activeTask.link && (
        <h2 style={{ fontSize: '1.6rem', marginBottom: '20px', color: '#fff' }}>{activeTask.resource}</h2>
      )}

      {/* GAMIFIED PRACTICE QUEST SECTION - MOCKUP PERFECT DESIGN */}
      {activeTask.tasks && (
        <div style={{ marginTop: '30px' }}>

          {/* Gamified Quest Progress Counter Header */}
          <div style={{
            background: 'linear-gradient(135deg, rgba(168, 85, 247, 0.15) 0%, rgba(59, 130, 246, 0.15) 100%)',
            border: '1px solid rgba(168, 85, 247, 0.3)',
            borderRadius: '16px',
            padding: '18px 24px',
            marginBottom: '24px',
            display: 'flex',
            alignItems: 'center',
            justifyContent: 'space-between',
            gap: '20px',
            flexWrap: 'wrap',
            boxShadow: '0 8px 30px rgba(168, 85, 247, 0.12)'
          }}>
            <div style={{ display: 'flex', alignItems: 'center', gap: '14px' }}>
              <div style={{ width: '44px', height: '44px', borderRadius: '12px', background: 'linear-gradient(135deg, #a855f7, #6366f1)', display: 'flex', alignItems: 'center', justifyContent: 'center', color: '#fff', boxShadow: '0 4px 15px rgba(168, 85, 247, 0.4)', flexShrink: 0 }}>
                <Trophy size={22} />
              </div>
              <div>
                <div style={{ color: '#ffffff', fontWeight: 800, fontSize: '1.15rem', letterSpacing: '-0.2px', display: 'flex', alignItems: 'center', gap: '8px' }}>
                  Practice Challenge Quest <Flame size={18} color="#f59e0b" />
                </div>
                <div style={{ color: '#cbd5e1', fontSize: '0.85rem', fontWeight: 600, marginTop: '2px' }}>
                  {solvedTaskIndices.length} of {activeTask.tasks.length} Questions Solved • <span style={{ color: '#34d399', fontWeight: 800 }}>+{solvedTaskIndices.length * 50} XP</span>
                </div>
              </div>
            </div>

            {/* Live Progress Bar */}
            <div style={{ width: '200px', display: 'flex', flexDirection: 'column', gap: '6px', minWidth: '160px' }}>
              <div style={{ display: 'flex', justifyContent: 'space-between', fontSize: '0.75rem', fontWeight: 800, color: '#c084fc' }}>
                <span>QUEST PROGRESS</span>
                <span>{Math.round((solvedTaskIndices.length / activeTask.tasks.length) * 100)}%</span>
              </div>
              <div style={{ height: '8px', width: '100%', background: 'rgba(255,255,255,0.08)', borderRadius: '9999px', overflow: 'hidden', border: '1px solid rgba(255,255,255,0.1)' }}>
                <div style={{ height: '100%', width: `${(solvedTaskIndices.length / activeTask.tasks.length) * 100}%`, background: 'linear-gradient(90deg, #a855f7, #ec4899)', transition: 'all 0.4s ease', borderRadius: '9999px', boxShadow: '0 0 12px rgba(236, 72, 153, 0.6)' }}></div>
              </div>
            </div>
          </div>

          {/* Interactive Problem Cards Matching User Mockup Design */}
          <div style={{ display: 'flex', flexDirection: 'column', gap: '22px' }}>
            {activeTask.tasks.map((t: any, i: number) => {
              const nameParts = (t.name || '').split('—');
              const badgeText = nameParts.length > 1 ? nameParts[0].trim() : `PROBLEM ${i + 1}`;
              const titleText = nameParts.length > 1 ? nameParts.slice(1).join('—').trim() : t.name;

              const isSolved = solvedTaskIndices.includes(i);
              const isRevealed = revealedSolutionIndices.includes(i);

              const diffPills = [
                { label: 'EASY • 2 MINS', color: '#34d399', bg: 'rgba(52, 211, 153, 0.12)', border: 'rgba(52, 211, 153, 0.4)' },
                { label: 'MEDIUM • 5 MINS', color: '#fbbf24', bg: 'rgba(251, 191, 36, 0.12)', border: 'rgba(251, 191, 36, 0.4)' },
                { label: 'HARD • 8 MINS', color: '#f87171', bg: 'rgba(248, 113, 113, 0.12)', border: 'rgba(248, 113, 113, 0.4)' }
              ];
              const currentDiff = diffPills[i % diffPills.length];

              return (
                <div
                  key={i}
                  style={{
                    padding: '24px 28px',
                    background: isSolved
                      ? 'linear-gradient(145deg, #062e26 0%, #080d1e 100%)'
                      : 'linear-gradient(145deg, #090a18 0%, #0d0a22 100%)',
                    borderRadius: '20px',
                    border: isSolved ? '1.5px solid rgba(52, 211, 153, 0.5)' : '1px solid rgba(168, 85, 247, 0.35)',
                    display: 'flex',
                    flexDirection: 'column',
                    gap: '18px',
                    boxShadow: isSolved
                      ? '0 0 35px rgba(16, 185, 129, 0.2), 0 10px 40px rgba(0, 0, 0, 0.5)'
                      : '0 0 35px rgba(168, 85, 247, 0.15), 0 10px 40px rgba(0, 0, 0, 0.5)',
                    transition: 'all 0.3s cubic-bezier(0.4, 0, 0.2, 1)'
                  }}
                >
                  {/* Top Header Row Matching Mockup */}
                  <div style={{ display: 'flex', justifyContent: 'space-between', alignItems: 'center', flexWrap: 'wrap', gap: '12px' }}>
                    <div style={{ display: 'flex', alignItems: 'center', gap: '12px', flexWrap: 'wrap' }}>
                      {/* Problem Badge with Puzzle Icon */}
                      <span style={{
                        background: 'rgba(168, 85, 247, 0.18)',
                        color: '#d8b4fe',
                        border: '1px solid rgba(168, 85, 247, 0.45)',
                        padding: '5px 14px',
                        borderRadius: '9999px',
                        fontSize: '0.78rem',
                        fontWeight: 800,
                        letterSpacing: '0.6px',
                        textTransform: 'uppercase',
                        display: 'flex',
                        alignItems: 'center',
                        gap: '6px',
                        boxShadow: '0 2px 10px rgba(168, 85, 247, 0.15)'
                      }}>
                        <Puzzle size={13} color="#c084fc" /> {badgeText}
                      </span>

                      {/* Difficulty Badge with Clock Icon */}
                      <span style={{
                        background: currentDiff.bg,
                        color: currentDiff.color,
                        border: `1px solid ${currentDiff.border}`,
                        padding: '5px 14px',
                        borderRadius: '9999px',
                        fontSize: '0.75rem',
                        fontWeight: 800,
                        letterSpacing: '0.4px',
                        display: 'flex',
                        alignItems: 'center',
                        gap: '6px'
                      }}>
                        {currentDiff.label}
                      </span>

                      {/* Title */}
                      <h4 style={{ color: '#ffffff', fontSize: '1.4rem', fontWeight: 800, margin: 0, letterSpacing: '-0.3px' }}>
                        {titleText}
                      </h4>
                    </div>

                    {/* Mark Solved Ribbon Button */}
                    <div style={{ display: 'flex', alignItems: 'center', gap: '10px' }}>
                      <button
                        onClick={() => toggleSolved(i)}
                        style={{
                          background: isSolved ? 'linear-gradient(135deg, #10b981, #059669)' : 'rgba(168, 85, 247, 0.12)',
                          border: isSolved ? 'none' : '1px solid rgba(168, 85, 247, 0.35)',
                          color: isSolved ? '#ffffff' : '#d8b4fe',
                          padding: '6px 16px',
                          borderRadius: '9999px',
                          fontSize: '0.8rem',
                          fontWeight: 800,
                          cursor: 'pointer',
                          display: 'flex',
                          alignItems: 'center',
                          gap: '6px',
                          boxShadow: isSolved ? '0 4px 15px rgba(16, 185, 129, 0.35)' : 'none',
                          transition: 'all 0.2s ease'
                        }}
                        onMouseEnter={(e) => { e.currentTarget.style.transform = 'scale(1.04)'; }}
                        onMouseLeave={(e) => { e.currentTarget.style.transform = 'scale(1)'; }}
                      >
                        {isSolved ? <CheckCircle2 size={15} color="#fff" /> : <Bookmark size={15} color="#c084fc" />}
                        {isSolved ? 'Solved (+50 XP)' : 'Mark Solved'}
                      </button>

                      {t.link && (
                        <a
                          href={t.link}
                          onClick={(e) => handleLinkClick(e, t.link)}
                          style={{
                            cursor: 'pointer',
                            padding: '6px 14px',
                            background: 'linear-gradient(135deg, rgba(168, 85, 247, 0.2), rgba(124, 58, 237, 0.3))',
                            border: '1px solid rgba(168, 85, 247, 0.4)',
                            color: '#e9d5ff',
                            fontSize: '0.8rem',
                            textDecoration: 'none',
                            borderRadius: '9999px',
                            fontWeight: 700,
                            display: 'flex',
                            alignItems: 'center',
                            gap: '6px',
                            boxShadow: '0 4px 15px rgba(168, 85, 247, 0.2)',
                            transition: 'all 0.2s'
                          }}
                          onMouseEnter={(e) => { e.currentTarget.style.transform = 'scale(1.03)'; }}
                          onMouseLeave={(e) => { e.currentTarget.style.transform = 'scale(1)'; }}
                        >
                          Solve on Platform ↗
                        </a>
                      )}
                    </div>
                  </div>

                  {/* Body Content Split into Problem Statement & Task */}
                  {t.content && (() => {
                    const taskParts = t.content.split(/(?=\*\*Expected Query:\*\*|\*\*Expected Output:\*\*|\*\*Solution:\*\*)/i);
                    const questionText = taskParts[0] || t.content;
                    const solutionText = taskParts.slice(1).join('\n\n');

                    return (
                      <div style={{ display: 'flex', flexDirection: 'column', gap: '14px', paddingTop: '8px' }}>
                        {/* Task Container Matching Mockup Glass Styling */}
                        <div style={{
                          background: 'rgba(10, 25, 50, 0.5)',
                          border: '1px solid rgba(14, 165, 233, 0.25)',
                          borderRadius: '14px',
                          padding: '18px 22px',
                          boxShadow: 'inset 0 0 20px rgba(14, 165, 233, 0.05)'
                        }}>
                          <ReactMarkdown
                            remarkPlugins={[remarkGfm]}
                            components={customMarkdownComponents}
                          >
                            {questionText}
                          </ReactMarkdown>
                        </div>

                        {/* Interactive Solution Section */}
                        {solutionText && (
                          <div style={{ marginTop: '4px' }}>
                            <button
                              onClick={() => toggleSolution(i)}
                              style={{
                                background: isRevealed
                                  ? 'linear-gradient(135deg, rgba(168, 85, 247, 0.25), rgba(124, 58, 237, 0.35))'
                                  : 'rgba(255, 255, 255, 0.06)',
                                border: isRevealed
                                  ? '1px solid rgba(168, 85, 247, 0.45)'
                                  : '1px solid rgba(255, 255, 255, 0.14)',
                                color: isRevealed ? '#e9d5ff' : '#cbd5e1',
                                padding: '8px 18px',
                                borderRadius: '10px',
                                fontSize: '0.82rem',
                                fontWeight: 800,
                                cursor: 'pointer',
                                display: 'flex',
                                alignItems: 'center',
                                gap: '8px',
                                transition: 'all 0.2s ease',
                                boxShadow: isRevealed ? '0 4px 15px rgba(168, 85, 247, 0.25)' : 'none'
                              }}
                              onMouseEnter={(e) => { e.currentTarget.style.transform = 'translateY(-1px)'; }}
                              onMouseLeave={(e) => { e.currentTarget.style.transform = 'translateY(0)'; }}
                            >
                              {isRevealed ? <EyeOff size={15} color="#c084fc" /> : <Eye size={15} color="#c084fc" />}
                              {isRevealed ? 'Hide Solution Code' : 'Reveal Solution & Query 💡'}
                            </button>

                            {/* Revealed Solution Box Matching Mockup Green Accent Styling */}
                            {isRevealed && (
                              <div style={{
                                marginTop: '14px',
                                borderLeft: '4px solid #10b981',
                                background: 'linear-gradient(135deg, rgba(16, 185, 129, 0.12) 0%, rgba(6, 78, 59, 0.25) 100%)',
                                border: '1px solid rgba(16, 185, 129, 0.3)',
                                borderRadius: '14px',
                                padding: '18px 22px',
                                animation: 'fadeIn 0.3s cubic-bezier(0.16, 1, 0.3, 1)'
                              }}>
                                <ReactMarkdown
                                  remarkPlugins={[remarkGfm]}
                                  components={customMarkdownComponents}
                                >
                                  {solutionText}
                                </ReactMarkdown>
                              </div>
                            )}
                          </div>
                        )}
                      </div>
                    );
                  })()}
                </div>
              );
            })}
          </div>
        </div>
      )}

      {/* Draggable In-App Browser Floating Window */}
      {iframeUrl && (
        <div
          onPointerDown={handlePointerDown}
          onPointerMove={handlePointerMove}
          onPointerUp={handlePointerUp}
          style={{
            position: 'fixed',
            top: position.y,
            left: position.x,
            width: '640px',
            maxWidth: '90vw',
            height: '850px',
            maxHeight: '92vh',
            background: '#fff',
            borderRadius: '14px',
            overflow: 'hidden',
            display: 'flex',
            flexDirection: 'column',
            boxShadow: '0 25px 80px rgba(0, 0, 0, 0.85), 0 0 0 1px rgba(255,255,255,0.2)',
            zIndex: 9999999,
            resize: 'both',
            minWidth: '400px',
            minHeight: '320px',
            cursor: isDragging ? 'grabbing' : 'default'
          }}
        >
          {/* Header */}
          <div
            style={{
              background: '#181825',
              height: '48px',
              display: 'flex',
              alignItems: 'center',
              justifyContent: 'space-between',
              padding: '0 15px',
              borderBottom: '1px solid rgba(255,255,255,0.1)',
              cursor: isDragging ? 'grabbing' : 'grab',
              userSelect: 'none'
            }}
          >
            <div style={{ display: 'flex', alignItems: 'center', gap: '12px', overflow: 'hidden' }}>
              <div style={{ display: 'flex', gap: '8px', minWidth: '40px' }}>
                <div style={{ width: '12px', height: '12px', borderRadius: '50%', background: '#ef4444', cursor: 'pointer' }} onClick={() => setIframeUrl(null)}></div>
                <div style={{ width: '12px', height: '12px', borderRadius: '50%', background: '#eab308' }}></div>
                <div style={{ width: '12px', height: '12px', borderRadius: '50%', background: '#10b981' }}></div>
              </div>
              <span style={{ fontSize: '0.8rem', color: '#a1a1aa', fontFamily: 'monospace', whiteSpace: 'nowrap', overflow: 'hidden', textOverflow: 'ellipsis' }}>
                {iframeUrl}
              </span>
            </div>

            <div style={{ display: 'flex', alignItems: 'center', gap: '10px' }}>
              <a href={iframeUrl} target="_blank" rel="noreferrer" style={{ color: '#a1a1aa', textDecoration: 'none', display: 'flex', alignItems: 'center', gap: '4px', fontSize: '0.75rem' }}>
                <ExternalLink size={12} /> External
              </a>
              <button onClick={() => setIframeUrl(null)} style={{ background: 'transparent', border: 'none', color: '#a1a1aa', cursor: 'pointer' }}>
                <XIcon size={16} />
              </button>
            </div>
          </div>

          {/* Iframe Content */}
          <div style={{ flex: 1, position: 'relative', background: '#fff' }}>
            {proxyLoading ? (
              <div style={{ display: 'flex', height: '100%', alignItems: 'center', justifyContent: 'center', flexDirection: 'column', gap: '12px', color: '#64748b' }}>
                <Timer className="animate-spin" size={24} color="#9333ea" />
                <span style={{ fontSize: '0.85rem' }}>Bypassing frame security policy...</span>
              </div>
            ) : proxyHtml ? (
              <iframe
                srcDoc={proxyHtml}
                title="Proxy Website Content"
                style={{ width: '100%', height: '100%', border: 'none' }}
                sandbox="allow-scripts allow-same-origin allow-forms"
              />
            ) : (
              <iframe
                src={iframeUrl}
                title="Official Website Documentation"
                style={{ width: '100%', height: '100%', border: 'none' }}
              />
            )}
          </div>
        </div>
      )}
    </div>
  );
};
