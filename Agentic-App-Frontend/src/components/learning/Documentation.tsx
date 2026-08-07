import React, { useState } from 'react';
import ReactMarkdown from 'react-markdown';
import remarkGfm from 'remark-gfm';
import { BookOpen, Timer, Star, CheckCircle, X as XIcon, ExternalLink } from 'lucide-react';

interface DocumentationProps {
  activeTask: any;
}

export const Documentation: React.FC<DocumentationProps> = ({ activeTask }) => {
  const [iframeUrl, setIframeUrl] = useState<string | null>(null);
  const [useProxy, setUseProxy] = useState(false);
  const [proxyHtml, setProxyHtml] = useState<string | null>(null);
  const [proxyLoading, setProxyLoading] = useState(false);
  
  // Draggable Window State
  const [position, setPosition] = useState({ x: window.innerWidth - 650, y: 50 });
  const [isDragging, setIsDragging] = useState(false);
  const [dragOffset, setDragOffset] = useState({ x: 0, y: 0 });

  const handlePointerDown = (e: React.PointerEvent<HTMLDivElement>) => {
    setIsDragging(true);
    setDragOffset({
      x: e.clientX - position.x,
      y: e.clientY - position.y
    });
    e.currentTarget.setPointerCapture(e.pointerId);
  };

  const handlePointerMove = (e: React.PointerEvent<HTMLDivElement>) => {
    if (isDragging) {
      setPosition({
        x: Math.max(0, e.clientX - dragOffset.x),
        y: Math.max(0, e.clientY - dragOffset.y)
      });
    }
  };

  const handlePointerUp = (e: React.PointerEvent<HTMLDivElement>) => {
    setIsDragging(false);
    e.currentTarget.releasePointerCapture(e.pointerId);
  };

  const handleLinkClick = (e: React.MouseEvent<HTMLAnchorElement>, url?: string) => {
    if (url && (url.startsWith('http') || url.startsWith('https'))) {
      e.preventDefault();
      setIframeUrl(url);
      // Auto-enable proxy for known strict sites
      if (
        url.includes('geeksforgeeks.org') || 
        url.includes('w3schools.com') || 
        url.includes('hackerrank.com') ||
        url.includes('sqlbolt.com') ||
        url.includes('leetcode.com')
      ) {
        setUseProxy(true);
      } else {
        setUseProxy(false);
      }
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
    if (useProxy && iframeUrl) {
      setProxyLoading(true);
      fetch(`https://corsproxy.io/?url=${encodeURIComponent(iframeUrl)}`)
        .then(res => res.text())
        .then(html => {
          try {
            const origin = new URL(iframeUrl).origin;
            // Inject base tag to fix relative CSS/JS paths and a script to intercept clicks for SPA-like navigation inside the proxy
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
          } catch(e) {
            setProxyHtml(html);
          }
          setProxyLoading(false);
        })
        .catch(err => {
          console.error(err);
          setProxyHtml('<div style="padding: 20px; font-family: sans-serif;">Failed to load via proxy. Try opening the official website link.</div>');
          setProxyLoading(false);
        });
    } else {
      setProxyHtml(null);
      setProxyLoading(false);
    }
  }, [useProxy, iframeUrl]);

  return (
    <>
      <div style={{ flex: 1, display: 'flex', position: 'relative', overflow: 'hidden' }}>
        <div style={{ flex: 1, overflowY: 'auto', padding: '40px', color: '#e4e4e7', display: 'flex', flexDirection: 'column' }}>
          
          {/* Header Section */}
          <div style={{ paddingBottom: '10px', marginBottom: '15px' }}>
            {activeTask.link && (
              <div style={{ display: 'flex', alignItems: 'center', justifyContent: 'flex-end', marginBottom: '15px' }}>
                <a href={activeTask.link} onClick={(e) => handleLinkClick(e, activeTask.link)} style={{ color: '#a1a1aa', fontSize: '0.85rem', textDecoration: 'none', display: 'flex', alignItems: 'center', gap: '4px', transition: 'color 0.2s', cursor: 'pointer' }} onMouseEnter={(e) => { e.currentTarget.style.color = '#fff'; }} onMouseLeave={(e) => { e.currentTarget.style.color = '#a1a1aa'; }}>
                  View Official Website ↗
                </a>
              </div>
            )}

            {activeTask.type !== 'quiz' && (
              <h1 style={{ fontSize: '2.4rem', fontWeight: 800, color: '#fff', marginBottom: '20px', lineHeight: 1.2, letterSpacing: '-0.5px' }}>
                {activeTask.resource || activeTask.title}
              </h1>
            )}
            
            <div style={{ display: 'flex', alignItems: 'center', flexWrap: 'wrap', gap: '20px', fontSize: '0.9rem', color: '#a1a1aa' }}>
              {activeTask.provider && (
                <div style={{ display: 'flex', alignItems: 'center', gap: '8px' }}>
                  <div style={{ width: '22px', height: '22px', borderRadius: '6px', background: 'rgba(255,255,255,0.1)', display: 'flex', alignItems: 'center', justifyContent: 'center' }}>
                     <span style={{ fontSize: '0.7rem', fontWeight: 700, color: '#fff' }}>{activeTask.provider[0]}</span>
                  </div>
                  <span style={{ fontWeight: 600, color: '#e4e4e7' }}>{activeTask.provider}</span>
                </div>
              )}
              
              {activeTask.readTime && (
                <div style={{ display: 'flex', alignItems: 'center', gap: '6px' }}>
                  <Timer size={14} /> {activeTask.readTime} read
                </div>
              )}
              
              {activeTask.difficulty && (
                <span style={{ background: 'rgba(16, 185, 129, 0.1)', border: '1px solid rgba(16, 185, 129, 0.2)', padding: '4px 12px', borderRadius: '12px', color: '#10b981', fontWeight: 600, fontSize: '0.8rem' }}>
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
            <div className="markdown-content" style={{ lineHeight: 1.8, fontSize: '1.05rem', color: '#d4d4d8' }}>
              <ReactMarkdown 
                remarkPlugins={[remarkGfm]}
                components={{
                  a: ({node, ...props}) => (
                    <a 
                      {...props} 
                      onClick={(e) => handleLinkClick(e, props.href)}
                      style={{ cursor: 'pointer', color: '#a855f7', textDecoration: 'underline' }}
                    />
                  )
                }}
              >
                {activeTask.content}
              </ReactMarkdown>
            </div>
          )}

          {/* Fallback for tasks/questions missing content */}
          {!activeTask.content && activeTask.resource && !activeTask.link && (
            <h2 style={{ fontSize: '1.5rem', marginBottom: '20px', color: '#fff' }}>{activeTask.resource}</h2>
          )}

          {activeTask.tasks && (
            <div style={{ display: 'flex', flexDirection: 'column', gap: '15px', marginTop: '15px' }}>
              {activeTask.tasks.map((t: any, i: number) => (
                <div key={i} style={{ padding: '20px', background: 'rgba(255,255,255,0.02)', borderRadius: '12px', border: '1px solid rgba(255,255,255,0.05)', display: 'flex', flexDirection: 'column', gap: '15px' }}>
                  <div style={{ display: 'flex', justifyContent: 'space-between', alignItems: 'center' }}>
                    <h4 style={{ color: '#fff', fontSize: '1rem', fontWeight: 600, margin: 0 }}>{t.name}</h4>
                    {t.link && <a href={t.link} onClick={(e) => handleLinkClick(e, t.link)} style={{ cursor: 'pointer', padding: '8px 16px', background: 'rgba(168, 85, 247, 0.1)', color: '#d8b4fe', fontSize: '0.85rem', textDecoration: 'none', borderRadius: '8px', fontWeight: 600, transition: 'background 0.2s' }} onMouseEnter={(e) => e.currentTarget.style.background='rgba(168, 85, 247, 0.2)'} onMouseLeave={(e) => e.currentTarget.style.background='rgba(168, 85, 247, 0.1)'}>Solve on Platform ↗</a>}
                  </div>
                  {t.content && (
                    <div className="markdown-content" style={{ marginTop: '10px', paddingTop: '15px', borderTop: '1px solid rgba(255,255,255,0.05)', fontSize: '0.95rem', color: '#d4d4d8', lineHeight: 1.7 }}>
                      <ReactMarkdown 
                        remarkPlugins={[remarkGfm]}
                        components={{
                          a: ({node, ...props}) => (
                            <a 
                              {...props} 
                              onClick={(e) => handleLinkClick(e, props.href)}
                              style={{ cursor: 'pointer', color: '#a855f7', textDecoration: 'underline' }}
                            />
                          )
                        }}
                      >
                        {t.content}
                      </ReactMarkdown>
                    </div>
                  )}
                </div>
              ))}
            </div>
          )}
        </div>
      </div>

      {/* Draggable In-App Browser Floating Window */}
      {iframeUrl && (
        <div 
          style={{ 
            position: 'fixed', 
            top: position.y, 
            left: position.x, 
            width: '600px', 
            height: '80vh', 
            background: '#fff', 
            borderRadius: '12px', 
            overflow: 'hidden', 
            display: 'flex', 
            flexDirection: 'column', 
            boxShadow: '0 25px 50px -12px rgba(0, 0, 0, 0.7), 0 0 0 1px rgba(255,255,255,0.1)', 
            zIndex: 99999,
            resize: 'both',
            minWidth: '400px',
            minHeight: '400px'
          }}
        >
          {/* Draggable Header */}
          <div 
            onPointerDown={handlePointerDown}
            onPointerMove={handlePointerMove}
            onPointerUp={handlePointerUp}
            style={{ 
              background: '#181825', 
              height: '50px', 
              display: 'flex', 
              alignItems: 'center', 
              justifyContent: 'space-between', 
              padding: '0 15px', 
              borderBottom: '1px solid rgba(255,255,255,0.1)',
              cursor: isDragging ? 'grabbing' : 'grab',
              userSelect: 'none'
            }}
          >
             <div style={{ display: 'flex', alignItems: 'center', gap: '15px', overflow: 'hidden' }}>
               <div style={{ display: 'flex', gap: '8px', minWidth: '40px' }}>
                  <div style={{ width: '12px', height: '12px', borderRadius: '50%', background: '#ef4444', cursor: 'pointer' }} onClick={() => setIframeUrl(null)}></div>
                  <div style={{ width: '12px', height: '12px', borderRadius: '50%', background: '#eab308' }}></div>
                  <div style={{ width: '12px', height: '12px', borderRadius: '50%', background: '#10b981' }}></div>
               </div>
               
               <button onPointerDown={(e) => e.stopPropagation()} onClick={() => setUseProxy(!useProxy)} style={{ background: useProxy ? 'rgba(16, 185, 129, 0.15)' : 'rgba(255,255,255,0.05)', border: `1px solid ${useProxy ? 'rgba(16, 185, 129, 0.3)' : 'rgba(255,255,255,0.1)'}`, color: useProxy ? '#10b981' : '#a1a1aa', cursor: 'pointer', padding: '4px 10px', borderRadius: '6px', fontSize: '0.75rem', fontWeight: 600, display: 'flex', alignItems: 'center', gap: '4px', whiteSpace: 'nowrap', transition: 'all 0.2s' }}>
                 {useProxy ? 'Proxy ON' : 'Proxy OFF'}
               </button>

               <div style={{ color: '#a1a1aa', fontSize: '0.8rem', background: 'rgba(255,255,255,0.05)', padding: '4px 12px', borderRadius: '20px', display: 'flex', alignItems: 'center', gap: '10px', overflow: 'hidden', textOverflow: 'ellipsis', whiteSpace: 'nowrap', flex: 1 }}>
                  {iframeUrl.replace('https://', '').replace('http://', '')}
                  <a href={iframeUrl} target="_blank" rel="noreferrer" style={{ color: '#a855f7', display: 'flex', alignItems: 'center', transition: 'color 0.2s', marginLeft: 'auto' }}>
                     <ExternalLink size={14} />
                  </a>
               </div>
             </div>
             
             <button onPointerDown={(e) => e.stopPropagation()} onClick={() => setIframeUrl(null)} style={{ background: 'rgba(239, 68, 68, 0.15)', border: '1px solid rgba(239, 68, 68, 0.3)', color: '#f87171', cursor: 'pointer', display: 'flex', alignItems: 'center', gap: '6px', padding: '6px 14px', borderRadius: '6px', fontWeight: 600, fontSize: '0.8rem', transition: 'all 0.2s', marginLeft: '10px' }} onMouseEnter={(e) => { e.currentTarget.style.background='rgba(239, 68, 68, 0.25)' }} onMouseLeave={(e) => { e.currentTarget.style.background='rgba(239, 68, 68, 0.15)' }}>
               <XIcon size={14} /> Close
             </button>
          </div>
          
          <div style={{ flex: 1, position: 'relative', background: '#f4f4f5', display: 'flex', flexDirection: 'column' }}>
            {/* Transparent overlay while dragging so iframe doesn't swallow pointer events */}
            {isDragging && <div style={{ position: 'absolute', top: 0, left: 0, right: 0, bottom: 0, zIndex: 10 }} />}
            
            {proxyLoading ? (
              <div style={{ flex: 1, display: 'flex', alignItems: 'center', justifyContent: 'center', color: '#71717a' }}>
                 Loading secured document...
              </div>
            ) : (
              <iframe 
                src={!useProxy ? iframeUrl : undefined} 
                srcDoc={useProxy ? (proxyHtml || '') : undefined}
                style={{ width: '100%', height: '100%', border: 'none', position: 'absolute', top: 0, left: 0 }} 
                title="External Document Viewer"
                sandbox="allow-same-origin allow-scripts allow-popups allow-forms"
              />
            )}
          </div>
        </div>
      )}
    </>
  );
};
