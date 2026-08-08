import React, { useState, useRef, useEffect } from 'react';
import { Send, Key, Trash2, Copy, CheckCheck, RotateCcw, Bot, User } from 'lucide-react';

interface Message {
  role: 'user' | 'assistant';
  content: string;
  id: string;
}

const MODELS = [
  { id: 'llama-3.3-70b-versatile', label: 'Llama 3.3 70B', badge: '🔥 Best' },
];

const SYSTEM_PROMPT = `You are a helpful AI coding assistant embedded in a learning platform. 
You help students learn Python and programming. 
Be concise, clear, and educational. Use code examples when helpful.
Format code blocks with proper markdown syntax.`;

export const AIWorkspace: React.FC = () => {
  const [apiKey, setApiKey] = useState<string>(() => localStorage.getItem('groq_api_key') || '');
  const [apiKeyInput, setApiKeyInput] = useState('');
  const [showKeyInput, setShowKeyInput] = useState(false);
  const [messages, setMessages] = useState<Message[]>([]);
  const [input, setInput] = useState('');
  const [isLoading, setIsLoading] = useState(false);
  const [selectedModel] = useState(MODELS[0].id);
  const [copiedId, setCopiedId] = useState<string | null>(null);
  const [error, setError] = useState<string | null>(null);
  const messagesContainerRef = useRef<HTMLDivElement>(null);
  const inputRef = useRef<HTMLTextAreaElement>(null);

  useEffect(() => {
    if (messagesContainerRef.current) {
      messagesContainerRef.current.scrollTop = messagesContainerRef.current.scrollHeight;
    }
  }, [messages, isLoading]);

  const saveApiKey = () => {
    const key = apiKeyInput.trim();
    if (!key.startsWith('gsk_')) {
      setError('Invalid key. Groq API keys start with "gsk_"');
      return;
    }
    localStorage.setItem('groq_api_key', key);
    setApiKey(key);
    setApiKeyInput('');
    setShowKeyInput(false);
    setError(null);
  };

  const removeApiKey = () => {
    localStorage.removeItem('groq_api_key');
    setApiKey('');
    setMessages([]);
  };

  const sendMessage = async () => {
    if (!input.trim() || isLoading || !apiKey) return;

    const userMessage: Message = {
      role: 'user',
      content: input.trim(),
      id: Date.now().toString(),
    };

    setMessages(prev => [...prev, userMessage]);
    setInput('');
    setIsLoading(true);
    setError(null);

    try {
      const response = await fetch('https://api.groq.com/openai/v1/chat/completions', {
        method: 'POST',
        headers: {
          'Content-Type': 'application/json',
          'Authorization': `Bearer ${apiKey}`,
        },
        body: JSON.stringify({
          model: selectedModel,
          messages: [
            { role: 'system', content: SYSTEM_PROMPT },
            ...messages.map(m => ({ role: m.role, content: m.content })),
            { role: 'user', content: userMessage.content },
          ],
          temperature: 0.7,
          max_tokens: 2048,
          stream: false,
        }),
      });

      if (!response.ok) {
        const errData = await response.json().catch(() => ({}));
        if (response.status === 401) throw new Error('Invalid API key. Please check your Groq API key.');
        if (response.status === 429) throw new Error('Rate limit reached. Please wait a moment and try again.');
        throw new Error(errData?.error?.message || `Error ${response.status}`);
      }

      const data = await response.json();
      const assistantMessage: Message = {
        role: 'assistant',
        content: data.choices[0].message.content,
        id: (Date.now() + 1).toString(),
      };
      setMessages(prev => [...prev, assistantMessage]);
    } catch (err: any) {
      setError(err.message || 'Something went wrong. Please try again.');
    } finally {
      setIsLoading(false);
      setTimeout(() => inputRef.current?.focus(), 100);
    }
  };

  const copyToClipboard = (text: string, id: string) => {
    navigator.clipboard.writeText(text);
    setCopiedId(id);
    setTimeout(() => setCopiedId(null), 2000);
  };

  const clearChat = () => setMessages([]);

  const renderContent = (content: string) => {
    const parts = content.split(/(```[\s\S]*?```)/g);
    return parts.map((part, i) => {
      if (part.startsWith('```')) {
        const lines = part.split('\n');
        const lang = lines[0].replace('```', '').trim() || 'code';
        const code = lines.slice(1, -1).join('\n');
        return (
          <div key={i} style={{ margin: '8px 0', borderRadius: '6px', overflow: 'hidden', border: '1px solid #2d2d3a' }}>
            <div style={{
              display: 'flex', justifyContent: 'space-between', alignItems: 'center',
              padding: '5px 12px',
              background: '#1e1e2e',
              borderBottom: '1px solid #2d2d3a',
            }}>
              <span style={{ fontSize: '0.68rem', color: '#6b7280', fontFamily: 'monospace', letterSpacing: '0.03em' }}>{lang}</span>
              <button
                onClick={() => copyToClipboard(code, `code-${i}`)}
                style={{ background: 'none', border: 'none', color: '#6b7280', cursor: 'pointer', fontSize: '0.68rem', display: 'flex', alignItems: 'center', gap: '4px', padding: '0' }}
              >
                <Copy size={10} /> Copy
              </button>
            </div>
            <pre style={{
              margin: 0, padding: '12px', background: '#13131f',
              overflowX: 'auto', fontSize: '0.8rem', lineHeight: 1.65,
              color: '#cdd6f4', fontFamily: "'Fira Code', 'Cascadia Code', Consolas, monospace",
            }}>
              <code>{code}</code>
            </pre>
          </div>
        );
      }
      return (
        <span key={i} style={{ whiteSpace: 'pre-wrap' }}>
          {part.split(/(`[^`]+`)/g).map((seg, j) => {
            if (seg.startsWith('`') && seg.endsWith('`')) {
              return (
                <code key={j} style={{
                  background: 'rgba(139,92,246,0.12)', color: '#a78bfa',
                  padding: '1px 5px', borderRadius: '4px',
                  fontSize: '0.82em', fontFamily: 'monospace',
                }}>
                  {seg.slice(1, -1)}
                </code>
              );
            }
            return <span key={j}>{seg}</span>;
          })}
        </span>
      );
    });
  };

  return (
    <div style={{
      flex: 1, display: 'flex', flexDirection: 'column',
      background: '#0e0e17',
      borderRadius: '10px',
      border: '1px solid #1e1e2e',
      overflow: 'hidden',
      height: '100%',
    }}>

      {/* ── HEADER ── */}
      <div style={{
        display: 'flex', alignItems: 'center', justifyContent: 'space-between',
        padding: '0 14px', height: '46px',
        borderBottom: '1px solid #1e1e2e',
        background: '#0e0e17',
        flexShrink: 0,
      }}>
        {/* Left */}
        <div style={{ display: 'flex', alignItems: 'center', gap: '8px' }}>
          <div style={{
            width: '26px', height: '26px', borderRadius: '6px',
            background: 'linear-gradient(135deg, #7c3aed, #4f46e5)',
            display: 'flex', alignItems: 'center', justifyContent: 'center',
          }}>
            <Bot size={14} color="#fff" />
          </div>
          <span style={{ color: '#e2e8f0', fontWeight: 600, fontSize: '0.85rem', letterSpacing: '-0.01em' }}>Assistant</span>
          <span style={{
            background: '#1a1a2e', border: '1px solid #2d2d4a',
            color: '#6366f1', padding: '1px 6px',
            borderRadius: '4px', fontSize: '0.6rem', fontWeight: 600, letterSpacing: '0.04em'
          }}>GROQ</span>
        </div>

        {/* Right */}
        <div style={{ display: 'flex', alignItems: 'center', gap: '6px' }}>
          {messages.length > 0 && (
            <button
              onClick={clearChat}
              style={{
                background: 'none', border: '1px solid #2d2d3a',
                borderRadius: '5px', padding: '4px 9px',
                color: '#6b7280', cursor: 'pointer',
                display: 'flex', alignItems: 'center', gap: '4px', fontSize: '0.7rem',
              }}
              onMouseEnter={e => { e.currentTarget.style.borderColor = '#4b5563'; e.currentTarget.style.color = '#9ca3af'; }}
              onMouseLeave={e => { e.currentTarget.style.borderColor = '#2d2d3a'; e.currentTarget.style.color = '#6b7280'; }}
            >
              <RotateCcw size={11} /> Clear
            </button>
          )}
          <button
            onClick={() => setShowKeyInput(!showKeyInput)}
            style={{
              background: apiKey ? 'rgba(34,197,94,0.08)' : 'rgba(99,102,241,0.1)',
              border: `1px solid ${apiKey ? 'rgba(34,197,94,0.2)' : 'rgba(99,102,241,0.25)'}`,
              borderRadius: '5px', padding: '4px 10px',
              color: apiKey ? '#4ade80' : '#818cf8',
              cursor: 'pointer', display: 'flex', alignItems: 'center',
              gap: '5px', fontSize: '0.7rem', fontWeight: 500,
            }}
          >
            <Key size={11} />
            {apiKey ? 'Key Connected' : 'Add API Key'}
          </button>
        </div>
      </div>

      {/* ── API KEY PANEL ── */}
      {showKeyInput && (
        <div style={{
          padding: '12px 14px', background: '#0b0b14',
          borderBottom: '1px solid #1e1e2e',
          display: 'flex', flexDirection: 'column', gap: '8px', flexShrink: 0,
        }}>
          <div style={{ fontSize: '0.75rem', color: '#94a3b8', fontWeight: 500 }}>
            Groq API Key — <a href="https://console.groq.com/keys" target="_blank" rel="noopener noreferrer" style={{ color: '#818cf8' }}>console.groq.com/keys</a> pe free key banao
          </div>
          <div style={{ display: 'flex', gap: '6px' }}>
            <input
              type="password"
              placeholder="gsk_xxxxxxxxxxxxxxxxxxxxxxxx"
              value={apiKeyInput}
              onChange={e => setApiKeyInput(e.target.value)}
              onKeyDown={e => e.key === 'Enter' && saveApiKey()}
              style={{
                flex: 1, background: '#13131f', border: '1px solid #2d2d3a',
                borderRadius: '6px', padding: '7px 11px', color: '#e2e8f0',
                fontSize: '0.8rem', outline: 'none', fontFamily: 'monospace',
              }}
            />
            <button
              onClick={saveApiKey}
              style={{ background: '#4f46e5', border: 'none', borderRadius: '6px', padding: '0 14px', color: '#fff', cursor: 'pointer', fontWeight: 600, fontSize: '0.78rem' }}
            >
              Save
            </button>
            {apiKey && (
              <button
                onClick={removeApiKey}
                style={{ background: 'rgba(239,68,68,0.1)', border: '1px solid rgba(239,68,68,0.2)', borderRadius: '6px', padding: '0 9px', color: '#f87171', cursor: 'pointer' }}
              >
                <Trash2 size={13} />
              </button>
            )}
          </div>
          {error && <div style={{ color: '#f87171', fontSize: '0.72rem' }}>{error}</div>}
        </div>
      )}

      {/* ── NO KEY STATE ── */}
      {!apiKey && !showKeyInput && (
        <div style={{
          flex: 1, display: 'flex', flexDirection: 'column',
          alignItems: 'center', justifyContent: 'center',
          gap: '16px', padding: '32px 24px', textAlign: 'center',
        }}>
          <div style={{
            width: '48px', height: '48px', borderRadius: '12px',
            background: 'linear-gradient(135deg, rgba(99,102,241,0.2), rgba(99,102,241,0.05))',
            border: '1px solid rgba(99,102,241,0.2)',
            display: 'flex', alignItems: 'center', justifyContent: 'center',
          }}>
            <Bot size={22} color="#6366f1" />
          </div>
          <div>
            <div style={{ color: '#e2e8f0', fontWeight: 600, fontSize: '0.95rem', marginBottom: '4px' }}>
              Connect to AI
            </div>
            <div style={{ color: '#4b5563', fontSize: '0.78rem', lineHeight: 1.6, maxWidth: '280px' }}>
              Groq ka free API key daalo aur Llama 3.3 70B se directly baat karo
            </div>
          </div>
          <div style={{
            background: '#0b0b14', border: '1px solid #1e1e2e', borderRadius: '8px',
            padding: '12px 14px', textAlign: 'left', maxWidth: '320px', width: '100%',
          }}>
            {[
              { n: '1', t: 'console.groq.com pe jaao', link: 'https://console.groq.com/keys' },
              { n: '2', t: 'Free account banao' },
              { n: '3', t: '"Create API Key" click karo' },
              { n: '4', t: 'Key yahan paste karo' },
            ].map(s => (
              <div key={s.n} style={{ display: 'flex', gap: '8px', alignItems: 'flex-start', padding: '4px 0', fontSize: '0.75rem', color: '#6b7280' }}>
                <span style={{ color: '#6366f1', fontWeight: 600, minWidth: '14px' }}>{s.n}.</span>
                {s.link ? <a href={s.link} target="_blank" rel="noopener noreferrer" style={{ color: '#818cf8' }}>{s.t}</a> : s.t}
              </div>
            ))}
          </div>
          <button
            onClick={() => setShowKeyInput(true)}
            style={{
              background: '#4f46e5', border: 'none', borderRadius: '7px',
              padding: '9px 22px', color: '#fff', fontWeight: 600,
              fontSize: '0.82rem', cursor: 'pointer',
              display: 'flex', alignItems: 'center', gap: '6px',
            }}
          >
            <Key size={13} /> API Key Add Karo
          </button>
        </div>
      )}

      {/* ── CHAT MESSAGES ── */}
      {apiKey && (
        <>
          <div ref={messagesContainerRef} style={{
            flex: 1, overflowY: 'auto',
            padding: '16px 14px',
            display: 'flex', flexDirection: 'column', gap: '14px',
          }}>

            {/* Empty state */}
            {messages.length === 0 && (
              <div style={{
                flex: 1, display: 'flex', flexDirection: 'column',
                alignItems: 'center', justifyContent: 'center',
                gap: '12px', padding: '20px', textAlign: 'center',
              }}>
                <div style={{
                  width: '40px', height: '40px', borderRadius: '10px',
                  background: 'linear-gradient(135deg, #7c3aed, #4f46e5)',
                  display: 'flex', alignItems: 'center', justifyContent: 'center',
                }}>
                  <Bot size={20} color="#fff" />
                </div>
                <div>
                  <div style={{ color: '#e2e8f0', fontWeight: 600, fontSize: '0.9rem', marginBottom: '4px' }}>
                    How can I help?
                  </div>
                  <div style={{ color: '#4b5563', fontSize: '0.75rem' }}>
                    Python, code debug, concepts — kuch bhi poocho
                  </div>
                </div>
                <div style={{ display: 'flex', flexWrap: 'wrap', gap: '6px', justifyContent: 'center', maxWidth: '360px', marginTop: '4px' }}>
                  {[
                    'Mera code debug karo',
                    'List vs Tuple difference?',
                    'Is code ko explain karo',
                    'Simple calculator banao',
                  ].map((s, i) => (
                    <button
                      key={i}
                      onClick={() => setInput(s)}
                      style={{
                        background: '#13131f', border: '1px solid #2d2d3a',
                        borderRadius: '6px', padding: '6px 10px',
                        color: '#9ca3af', cursor: 'pointer', fontSize: '0.72rem',
                        transition: 'all 0.15s',
                      }}
                      onMouseEnter={e => { e.currentTarget.style.borderColor = '#4f46e5'; e.currentTarget.style.color = '#c7d2fe'; }}
                      onMouseLeave={e => { e.currentTarget.style.borderColor = '#2d2d3a'; e.currentTarget.style.color = '#9ca3af'; }}
                    >
                      {s}
                    </button>
                  ))}
                </div>
              </div>
            )}

            {/* Messages */}
            {messages.map((msg) => (
              <div key={msg.id} style={{
                display: 'flex',
                flexDirection: msg.role === 'user' ? 'row-reverse' : 'row',
                gap: '8px', alignItems: 'flex-start',
              }}>
                {/* Avatar */}
                <div style={{
                  width: '26px', height: '26px', borderRadius: '6px', flexShrink: 0,
                  background: msg.role === 'user' ? '#312e81' : '#1a1a2e',
                  border: `1px solid ${msg.role === 'user' ? '#4338ca' : '#2d2d3a'}`,
                  display: 'flex', alignItems: 'center', justifyContent: 'center',
                  marginTop: '2px',
                }}>
                  {msg.role === 'user'
                    ? <User size={13} color="#a5b4fc" />
                    : <Bot size={13} color="#6b7280" />
                  }
                </div>

                {/* Bubble */}
                <div style={{
                  maxWidth: '80%', position: 'relative',
                  background: msg.role === 'user' ? '#1e1b4b' : '#13131f',
                  border: `1px solid ${msg.role === 'user' ? '#312e81' : '#1e1e2e'}`,
                  borderRadius: msg.role === 'user' ? '10px 2px 10px 10px' : '2px 10px 10px 10px',
                  padding: '10px 12px',
                }}>
                  <div style={{ fontSize: '0.83rem', color: '#d1d5db', lineHeight: 1.7 }}>
                    {renderContent(msg.content)}
                  </div>
                  {msg.role === 'assistant' && (
                    <button
                      onClick={() => copyToClipboard(msg.content, msg.id)}
                      title="Copy"
                      style={{
                        position: 'absolute', top: '6px', right: '6px',
                        background: 'none', border: 'none', cursor: 'pointer',
                        color: copiedId === msg.id ? '#4ade80' : '#374151',
                        padding: '2px', transition: 'color 0.15s',
                      }}
                      onMouseEnter={e => { if (copiedId !== msg.id) e.currentTarget.style.color = '#6b7280'; }}
                      onMouseLeave={e => { if (copiedId !== msg.id) e.currentTarget.style.color = '#374151'; }}
                    >
                      {copiedId === msg.id ? <CheckCheck size={12} /> : <Copy size={12} />}
                    </button>
                  )}
                </div>
              </div>
            ))}

            {/* Typing indicator */}
            {isLoading && (
              <div style={{ display: 'flex', gap: '8px', alignItems: 'flex-start' }}>
                <div style={{
                  width: '26px', height: '26px', borderRadius: '6px',
                  background: '#1a1a2e', border: '1px solid #2d2d3a',
                  display: 'flex', alignItems: 'center', justifyContent: 'center', flexShrink: 0,
                }}>
                  <Bot size={13} color="#6b7280" />
                </div>
                <div style={{
                  background: '#13131f', border: '1px solid #1e1e2e',
                  borderRadius: '2px 10px 10px 10px',
                  padding: '11px 14px',
                  display: 'flex', gap: '4px', alignItems: 'center',
                }}>
                  {[0, 1, 2].map(i => (
                    <div key={i} style={{
                      width: '5px', height: '5px', borderRadius: '50%',
                      background: '#4f46e5',
                      animation: `typing 1.2s ease-in-out ${i * 0.2}s infinite`,
                    }} />
                  ))}
                </div>
              </div>
            )}

            {/* Error */}
            {error && !showKeyInput && (
              <div style={{
                background: 'rgba(239,68,68,0.06)', border: '1px solid rgba(239,68,68,0.15)',
                borderRadius: '6px', padding: '8px 12px', color: '#f87171', fontSize: '0.75rem',
              }}>
                {error}
              </div>
            )}
          </div>

          {/* ── INPUT ── */}
          <div style={{
            padding: '10px 12px',
            borderTop: '1px solid #1e1e2e',
            background: '#0e0e17',
            flexShrink: 0,
          }}>
            <div style={{
              display: 'flex', gap: '8px', alignItems: 'flex-end',
              background: '#13131f', border: '1px solid #2d2d3a',
              borderRadius: '8px', padding: '6px 6px 6px 12px',
            }}>
              <textarea
                ref={inputRef}
                value={input}
                onChange={e => setInput(e.target.value)}
                onKeyDown={e => {
                  if (e.key === 'Enter' && !e.shiftKey) {
                    e.preventDefault();
                    sendMessage();
                  }
                }}
                placeholder="Ask anything... (Enter to send)"
                rows={1}
                style={{
                  flex: 1, background: 'transparent', border: 'none',
                  color: '#e2e8f0', fontSize: '0.83rem', outline: 'none',
                  resize: 'none', lineHeight: 1.5, maxHeight: '110px',
                  overflowY: 'auto', fontFamily: 'inherit', padding: '4px 0',
                }}
              />
              <button
                onClick={sendMessage}
                disabled={isLoading || !input.trim()}
                style={{
                  background: isLoading || !input.trim() ? '#1e1e2e' : '#4f46e5',
                  border: 'none', borderRadius: '6px',
                  width: '32px', height: '32px',
                  color: isLoading || !input.trim() ? '#374151' : '#fff',
                  cursor: isLoading || !input.trim() ? 'not-allowed' : 'pointer',
                  display: 'flex', alignItems: 'center', justifyContent: 'center',
                  flexShrink: 0, transition: 'all 0.15s',
                }}
              >
                <Send size={14} />
              </button>
            </div>
          </div>
        </>
      )}

      <style>{`
        @keyframes typing {
          0%, 60%, 100% { transform: translateY(0); opacity: 0.4; }
          30% { transform: translateY(-4px); opacity: 1; }
        }
      `}</style>
    </div>
  );
};
