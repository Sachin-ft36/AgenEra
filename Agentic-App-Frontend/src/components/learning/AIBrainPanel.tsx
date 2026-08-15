import React, { useState, useEffect } from 'react';
import { 
  BookOpen, ExternalLink, 
  Play, Code2, ShieldAlert,
  Key, Send, Eye, EyeOff, MessageSquare, Wand2, ChevronDown, FileCode2,
  Bot, Folder, History, Settings, Sun, Moon
} from 'lucide-react';
import { useLearningStore } from '../../store/useLearningStore';
import { getGroqApiKey, setGroqApiKey, callGroqAI, callGroqWorkspaceAgent } from '../../services/groqService';
import ReactMarkdown from 'react-markdown';
import remarkGfm from 'remark-gfm';

interface AIBrainPanelProps {
  isOpen: boolean;
  onClose: () => void;
}

export const AIBrainPanel: React.FC<AIBrainPanelProps> = ({ isOpen, onClose }) => {
  const { files, activeFileIndex, dayData, pendingAiQuery, setPendingAiQuery } = useLearningStore();
  const [activeTab, setActiveTab] = useState<'analysis' | 'chat' | 'dryrun' | 'leetcode' | 'workspace'>('workspace');
  
  // API Key state
  const [apiKeyInput, setApiKeyInput] = useState('');
  const [currentKey, setCurrentKey] = useState('');
  const [showKeyModal, setShowKeyModal] = useState(false);
  const [showKeyText, setShowKeyText] = useState(false);

  // AI Chat & Analysis state
  const [userPrompt, setUserPrompt] = useState('');
  const [isAiLoading, setIsAiLoading] = useState(false);
  const [aiResponse, setAiResponse] = useState<string>('');
  const [chatHistory, setChatHistory] = useState<Array<{ role: 'user' | 'assistant'; content: string }>>([]);
  const [dryRunStep, setDryRunStep] = useState(0);

  // Workspace Gen State
  const [workspacePrompt, setWorkspacePrompt] = useState('');
  const [proposedChanges, setProposedChanges] = useState<{name: string, code: string}[]>([]);
  const [isWorkspaceLoading, setIsWorkspaceLoading] = useState(false);
  const [workspaceError, setWorkspaceError] = useState('');

  useEffect(() => {
    const stored = getGroqApiKey();
    setCurrentKey(stored);
    setApiKeyInput(stored);
  }, [isOpen]);

  // Auto-fire pending AI query set by "Explain with AI" button
  useEffect(() => {
    if (isOpen && pendingAiQuery) {
      const q = pendingAiQuery;
      setPendingAiQuery(null);
      const stored = getGroqApiKey();
      if (stored) {
        setCurrentKey(stored); // ensure currentKey state is updated
        setActiveTab('chat');
        // small delay to ensure state is ready after re-mount
        setTimeout(() => {
          setChatHistory(prev => [...prev, { role: 'user', content: q }]);
          setIsAiLoading(true);
          callGroqAI(q, '', `You are a World-Class Socratic Computer Science Tutor. Help the student understand the concept clearly, step by step. NEVER give direct solution code. Guide with hints, explanations, and follow-up questions.`)
            .then(response => {
              setAiResponse(response);
              setChatHistory(prev => [...prev, { role: 'assistant', content: response }]);
            })
            .catch(err => {
              const errMsg = err?.message || 'Groq AI error.';
              setChatHistory(prev => [...prev, { role: 'assistant', content: `⚠️ ${errMsg}` }]);
            })
            .finally(() => setIsAiLoading(false));
        }, 150);
      } else {
        setShowKeyModal(true);
      }
    }
  }, [isOpen, pendingAiQuery]);

  if (!isOpen) return null;

  const activeFileName = files[activeFileIndex]?.name || 'solution.py';
  const currentDayTitle = dayData?.title || 'Day 001: Programming Foundation';
  const activeMissionTitle = dayData?.missions?.find((m: any) => m.active)?.title || 'Current Topic & Practice Questions';

  const handleSaveApiKey = () => {
    setGroqApiKey(apiKeyInput);
    setCurrentKey(apiKeyInput.trim());
    setShowKeyModal(false);
  };

  const handleSendPrompt = async (customPrompt?: string) => {
    const promptToSend = customPrompt || userPrompt;
    if (!promptToSend.trim()) return;

    if (!currentKey) {
      setShowKeyModal(true);
      return;
    }

    setIsAiLoading(true);
    setChatHistory(prev => [...prev, { role: 'user', content: promptToSend }]);
    if (!customPrompt) setUserPrompt('');

    const workspaceContext = files.map(f => `--- FILE: ${f.name} ---\n${f.code}\n------------------\n`).join('\n');

    const structuredSystemPrompt = `You are a Senior Principal Software Engineer and World-Class Socratic Computer Science Tutor.
Your response MUST be clean, professional, visually structured, and strictly educational.

ACTIVE LESSON CONTEXT:
- Student's Current Day Topic: "${currentDayTitle}"
- Active Mission / Task: "${activeMissionTitle}"
- Active Workspace Files Context: Provided in the user message. (Note that the student is currently viewing: "${activeFileName}")

STRICT SOCRATIC GUARDRAIL (DO NOT GIVE DIRECT SOLUTIONS):
- NEVER output the full direct solution code or completed answer for any practice question, mini challenge, assignment, or core project.
- NEVER write completed code blocks that solve the task for the student.
- INSTEAD: Guide them with conceptual steps, pseudocode hints, and line-by-line debugging clues so THEY write the code themselves!

Structure response cleanly:
- ## Conceptual Guidance & Hints
- ## Time & Space Complexity Analysis
- ## Bug & Edge Case Check`;

    try {
      const response = await callGroqAI(promptToSend, workspaceContext, structuredSystemPrompt);
      setAiResponse(response);
      setChatHistory(prev => [...prev, { role: 'assistant', content: response }]);
    } catch (err: any) {
      const errMsg = err?.message || 'Failed to communicate with Groq AI.';
      setAiResponse(`### ⚠️ Execution Error\n${errMsg}`);
      setChatHistory(prev => [...prev, { role: 'assistant', content: `⚠️ ${errMsg}` }]);
    } finally {
      setIsAiLoading(false);
    }
  };

  const handleQuickAnalyze = () => {
    handleSendPrompt("Perform a rigorous code review of the entire workspace. Break down the execution logic and flow across files, highlight any potential bugs, and provide clean code refactoring tips.");
  };

  const handleWorkspacePrompt = async () => {
    if (!workspacePrompt.trim()) return;
    if (!currentKey) {
      setShowKeyModal(true);
      return;
    }
    
    setIsWorkspaceLoading(true);
    setWorkspaceError('');
    setProposedChanges([]);
    setAiResponse(''); // Clear review analysis if they are generating workspace code

    
    // Build context
    const contextStr = files.map(f => `--- FILE: ${f.name} ---\n${f.code}\n------------------\n`).join('\n');
    
    // Enrich prompt with curriculum context
    const enrichedPrompt = `Current Topic: ${currentDayTitle}\nCurrent Mission: ${activeMissionTitle}\n\nTask: ${workspacePrompt}\n\nImportant: Please generate code that is strictly appropriate for this level of learning. If this is a basic topic, keep the code simple and basic without advanced language features.`;

    try {
      const response = await callGroqWorkspaceAgent(enrichedPrompt, contextStr);
      
      // Extract thought process by removing <file> blocks
      const thoughtProcess = response.replace(/<file\s+name="[^"]+">[\s\S]*?<\/file>/g, '').trim();
      if (thoughtProcess) {
        setAiResponse(thoughtProcess);
      } else {
        setAiResponse("I have generated the code changes based on your request.");
      }

      // Parse XML response
      const fileRegex = /<file\s+name="([^"]+)">([\s\S]*?)<\/file>/g;
      const changes: {name: string, code: string}[] = [];
      let match;
      while ((match = fileRegex.exec(response)) !== null) {
        changes.push({ name: match[1], code: match[2].trim() });
      }
      
      if (changes.length > 0) {
        setProposedChanges(changes);
      } else {
        setWorkspaceError('No valid code changes were returned by the AI.');
      }
    } catch (err: any) {
      setWorkspaceError(err.message || 'Failed to generate workspace changes.');
    } finally {
      setIsWorkspaceLoading(false);
    }
  };

  const handleAcceptWorkspaceChanges = () => {
    const newFiles = [...files];
    const subjectId = new URLSearchParams(window.location.search).get('subject') || 'python';
    
    proposedChanges.forEach(change => {
      const idx = newFiles.findIndex(f => f.name === change.name);
      if (idx >= 0) {
        newFiles[idx].code = change.code;
      } else {
        newFiles.push({ name: change.name, code: change.code });
      }
      
      fetch('http://localhost:8000/api/save-file', {
        method: 'POST',
        headers: { 'Content-Type': 'application/json' },
        body: JSON.stringify({ subjectId, filename: change.name, code: change.code })
      }).catch(() => {});
    });
    
    const { setFiles } = useLearningStore.getState();
    setFiles(newFiles);
    setProposedChanges([]);
    setWorkspacePrompt('');
  };

  const dryRunSteps = [
    { step: 1, line: 1, desc: `Load active file \`${activeFileName}\` from Monaco workspace.`, vars: { target: activeFileName } },
    { step: 2, line: 2, desc: "Transpile Python AST to JS execution context.", vars: { runtime: "Python 3.11" } },
    { step: 3, line: 3, desc: "Execute line-by-line with active memory inspection.", vars: { memory: "Allocated" } }
  ];

  // Custom Markdown Components for Raycast/Cursor Professional Styling
  const customMarkdownComponents = {
    h1: ({ node, children, ...props }: any) => (
      <h1 style={{ fontSize: '2.25rem', fontWeight: 900, letterSpacing: '-1.5px', marginTop: 0, marginBottom: '16px', color: '#f8fafc', lineHeight: 1.2, fontFamily: '"Inter", sans-serif' }}>
        {children}
      </h1>
    ),
    h2: ({ node, children, ...props }: any) => (
      <h2 {...props} style={{ fontSize: '0.98rem', fontWeight: 700, color: '#e2e8f0', margin: '16px 0 8px 0', display: 'flex', alignItems: 'center', gap: '8px' }}>
        <span style={{ width: '4px', height: '14px', background: '#818cf8', borderRadius: '2px' }} />
        {children}
      </h2>
    ),
    h3: ({ node, children, ...props }: any) => (
      <h3 {...props} style={{ fontSize: '0.88rem', fontWeight: 700, color: '#cbd5e1', margin: '14px 0 6px 0' }}>
        {children}
      </h3>
    ),
    p: ({ node, children, ...props }: any) => (
      <p {...props} style={{ fontSize: '0.82rem', lineHeight: '1.65', color: '#cbd5e1', margin: '6px 0 10px 0' }}>
        {children}
      </p>
    ),
    strong: ({ node, children, ...props }: any) => (
      <strong {...props} style={{ color: '#f1f5f9', fontWeight: 700 }}>
        {children}
      </strong>
    ),
    code: ({ node, inline, className, children, ...props }: any) => {
      const isBlock = !inline;
      const codeString = String(children).replace(/\n$/, '');

      if (!isBlock) {
        return (
          <code
            {...props}
            style={{
              background: 'rgba(99, 102, 241, 0.12)',
              color: '#a5b4fc',
              border: '1px solid rgba(99, 102, 241, 0.25)',
              padding: '2px 6px',
              borderRadius: '5px',
              fontSize: '0.85em',
              fontFamily: "'Fira Code', Consolas, Monaco, monospace",
              fontWeight: 600
            }}
          >
            {codeString}
          </code>
        );
      }

      return (
        <div style={{ margin: '12px 0', borderRadius: '8px', overflow: 'hidden', border: '1px solid rgba(255, 255, 255, 0.08)', background: '#06080e' }}>
          <div style={{ background: 'rgba(255,255,255,0.03)', padding: '6px 12px', borderBottom: '1px solid rgba(255,255,255,0.06)', fontSize: '0.7rem', color: '#64748b', fontFamily: 'monospace', display: 'flex', justifyContent: 'space-between', alignItems: 'center' }}>
            <span>CODE SNIPPET</span>
            <Code2 size={12} />
          </div>
          <pre style={{ margin: 0, padding: '12px 14px', fontSize: '0.8rem', color: '#e2e8f0', fontFamily: "'Fira Code', Consolas, monospace", lineHeight: '1.5', overflowX: 'auto' }}>
            <code>{codeString}</code>
          </pre>
        </div>
      );
    },
    ul: ({ node, children, ...props }: any) => (
      <ul {...props} style={{ margin: '6px 0 12px 0', paddingLeft: '18px', color: '#cbd5e1', fontSize: '0.82rem', lineHeight: '1.6' }}>
        {children}
      </ul>
    ),
    ol: ({ node, children, ...props }: any) => (
      <ol {...props} style={{ margin: '6px 0 12px 0', paddingLeft: '18px', color: '#cbd5e1', fontSize: '0.82rem', lineHeight: '1.6' }}>
        {children}
      </ol>
    ),
    li: ({ node, children, ...props }: any) => (
      <li {...props} style={{ margin: '4px 0' }}>
        {children}
      </li>
    )
  };

  return (
    <div style={{
      position: 'fixed',
      top: 0,
      right: 0,
      bottom: 0,
      width: '480px',
      background: '#121826', // Deep slate for sidebar
      borderLeft: '1px solid rgba(255, 255, 255, 0.05)',
      boxShadow: '-4px 0 25px rgba(0, 0, 0, 0.5)',
      zIndex: 100000,
      display: 'flex',
      flexDirection: 'row', // Row for sidebar + main content
      color: '#e2e8f0',
      fontFamily: 'Inter, system-ui, -apple-system, sans-serif',
      animation: 'slideLeft 0.25s cubic-bezier(0.16, 1, 0.3, 1)'
    }}>
      {/* Sidebar */}
      <div style={{ width: '68px', borderRight: '1px solid rgba(255,255,255,0.03)', display: 'flex', flexDirection: 'column', alignItems: 'center', padding: '16px 0', background: '#121826' }}>
        {/* Antigravity Logo Placeholder */}
        <div style={{ width: '32px', height: '32px', background: '#3b82f6', borderRadius: '8px', marginBottom: '30px', display: 'flex', alignItems: 'center', justifyContent: 'center', color: '#fff', fontWeight: 800, fontSize: '1.1rem', transform: 'skew(-10deg)' }}>
          A
        </div>
        
        {/* Nav Items */}
        <div style={{ display: 'flex', flexDirection: 'column', gap: '20px', width: '100%', alignItems: 'center' }}>
          <div style={{ display: 'flex', flexDirection: 'column', alignItems: 'center', gap: '4px', cursor: 'pointer', color: '#fff', position: 'relative' }}>
             <div style={{ position: 'absolute', left: 0, top: '10%', bottom: '10%', width: '3px', background: '#3b82f6', borderRadius: '0 4px 4px 0' }} />
             <div style={{ background: 'rgba(59, 130, 246, 0.08)', padding: '10px', borderRadius: '10px', color: '#3b82f6' }}>
                <Bot size={20} />
             </div>
             <span style={{ fontSize: '0.65rem', fontWeight: 500 }}>Agent</span>
          </div>

          <div style={{ display: 'flex', flexDirection: 'column', alignItems: 'center', gap: '4px', cursor: 'pointer', color: '#64748b' }}>
             <div style={{ padding: '10px', borderRadius: '10px' }}>
                <Folder size={18} />
             </div>
             <span style={{ fontSize: '0.65rem' }}>Projects</span>
          </div>

          <div style={{ display: 'flex', flexDirection: 'column', alignItems: 'center', gap: '4px', cursor: 'pointer', color: '#64748b' }}>
             <div style={{ padding: '10px', borderRadius: '10px' }}>
                <History size={18} />
             </div>
             <span style={{ fontSize: '0.65rem' }}>History</span>
          </div>

          <div style={{ display: 'flex', flexDirection: 'column', alignItems: 'center', gap: '4px', cursor: 'pointer', color: '#64748b' }}>
             <div style={{ padding: '10px', borderRadius: '10px' }}>
                <Settings size={18} />
             </div>
             <span style={{ fontSize: '0.65rem' }}>Settings</span>
          </div>
        </div>

        {/* Theme Toggle */}
        <div style={{ marginTop: 'auto', display: 'flex', gap: '8px', background: 'rgba(255,255,255,0.03)', padding: '6px', borderRadius: '20px', color: '#64748b' }}>
          <Sun size={12} />
          <Moon size={12} />
        </div>
      </div>

      {/* Main Content Area */}
      <div style={{ flex: 1, display: 'flex', flexDirection: 'column', background: '#0b0f19', position: 'relative' }}>
      {/* Top Header */}
      <div style={{
        padding: '14px 18px',
        borderBottom: '1px solid rgba(255, 255, 255, 0.02)',
        display: 'flex',
        alignItems: 'center',
        justifyContent: 'space-between',
        background: '#161d2e'
      }}>
        <div style={{ display: 'flex', alignItems: 'center', gap: '10px' }}>
          <div>
            <div style={{ display: 'flex', alignItems: 'center', gap: '8px' }}>
              <span style={{ fontSize: '0.9rem', fontWeight: 600, color: '#e2e8f0', letterSpacing: '-0.01em' }}>
                Antigravity Smart AI
              </span>
              <span style={{ fontSize: '0.65rem', background: 'rgba(99, 102, 241, 0.12)', color: '#818cf8', border: '1px solid rgba(99, 102, 241, 0.25)', padding: '1px 6px', borderRadius: '4px', fontWeight: 600 }}>
                Llama 3.3 70B
              </span>
            </div>
            <p style={{ margin: 0, fontSize: '0.72rem', color: '#64748b', marginTop: '1px' }}>
              Real-time Code Review & Intelligence
            </p>
          </div>
        </div>

        <div style={{ display: 'flex', alignItems: 'center', gap: '8px' }}>
          <button 
            onClick={() => setShowKeyModal(true)} 
            style={{ 
              background: currentKey ? 'rgba(34, 197, 94, 0.08)' : 'rgba(239, 68, 68, 0.08)', 
              border: currentKey ? '1px solid rgba(34, 197, 94, 0.25)' : '1px solid rgba(239, 68, 68, 0.25)', 
              color: currentKey ? '#4ade80' : '#f87171', 
              padding: '4px 10px', 
              borderRadius: '6px', 
              cursor: 'pointer',
              fontSize: '0.72rem',
              fontWeight: 600,
              display: 'flex',
              alignItems: 'center',
              gap: '5px'
            }}
          >
            <Key size={12} /> {currentKey ? 'Connected' : 'Key Needed'}
          </button>
          <button 
            onClick={onClose}
            style={{ background: 'transparent', border: 'none', color: '#64748b', padding: '4px 6px', cursor: 'pointer', fontSize: '0.9rem' }}
          >
            ✕
          </button>
        </div>
      </div>

      {/* API Key Modal Overlay */}
      {showKeyModal && (
        <div style={{
          position: 'absolute',
          top: 0,
          left: 0,
          right: 0,
          bottom: 0,
          background: 'rgba(5, 7, 13, 0.94)',
          backdropFilter: 'blur(12px)',
          zIndex: 100,
          display: 'flex',
          flexDirection: 'column',
          alignItems: 'center',
          justifyContent: 'center',
          padding: '24px'
        }}>
          <div style={{
            width: '100%',
            background: '#0d111a',
            border: '1px solid rgba(255, 255, 255, 0.1)',
            borderRadius: '12px',
            padding: '20px',
            boxShadow: '0 12px 40px rgba(0,0,0,0.8)'
          }}>
            <div style={{ display: 'flex', alignItems: 'center', gap: '8px', color: '#818cf8', marginBottom: '8px' }}>
              <Key size={16} />
              <h4 style={{ margin: 0, fontSize: '0.98rem', fontWeight: 700, color: '#f8fafc' }}>
                Groq API Key Configuration
              </h4>
            </div>

            <p style={{ fontSize: '0.76rem', color: '#94a3b8', margin: '0 0 16px 0', lineHeight: 1.5 }}>
              Enter your Groq API Key to enable real-time Llama 3.3 70B AI mentoring. Your key is stored securely in local browser storage.
            </p>

            <div style={{ position: 'relative', marginBottom: '14px' }}>
              <input 
                type={showKeyText ? 'text' : 'password'}
                placeholder="gsk_..."
                value={apiKeyInput}
                onChange={(e) => setApiKeyInput(e.target.value)}
                style={{
                  width: '100%',
                  background: '#06080e',
                  border: '1px solid rgba(255, 255, 255, 0.12)',
                  borderRadius: '6px',
                  padding: '9px 36px 9px 12px',
                  color: '#fff',
                  fontSize: '0.82rem',
                  fontFamily: 'monospace',
                  outline: 'none'
                }}
              />
              <button 
                type="button"
                onClick={() => setShowKeyText(!showKeyText)}
                style={{ position: 'absolute', right: '10px', top: '9px', background: 'transparent', border: 'none', color: '#64748b', cursor: 'pointer' }}
              >
                {showKeyText ? <EyeOff size={15} /> : <Eye size={15} />}
              </button>
            </div>

            <div style={{ display: 'flex', justifyContent: 'space-between', alignItems: 'center', marginBottom: '18px' }}>
              <a 
                href="https://console.groq.com/keys" 
                target="_blank" 
                rel="noreferrer"
                style={{ color: '#818cf8', fontSize: '0.74rem', textDecoration: 'none', display: 'flex', alignItems: 'center', gap: '4px', fontWeight: 500 }}
              >
                Get API Key from Groq Console <ExternalLink size={11} />
              </a>
            </div>

            <div style={{ display: 'flex', gap: '10px' }}>
              <button
                onClick={() => setShowKeyModal(false)}
                style={{ flex: 1, padding: '8px', borderRadius: '6px', background: 'transparent', border: '1px solid rgba(255,255,255,0.1)', color: '#94a3b8', cursor: 'pointer', fontSize: '0.78rem' }}
              >
                Cancel
              </button>
              <button
                onClick={handleSaveApiKey}
                style={{ flex: 1, padding: '8px', borderRadius: '6px', background: '#4f46e5', border: 'none', color: '#fff', fontWeight: 600, cursor: 'pointer', fontSize: '0.78rem' }}
              >
                Save Key
              </button>
            </div>
          </div>
        </div>
      )}

      {/* Sleek Sub-Header Tabs */}
      <div style={{
        display: 'flex',
        padding: '0 12px',
        gap: '24px',
        borderBottom: '1px solid rgba(255, 255, 255, 0.02)',
        background: '#161d2e'
      }}>
        {[
          { id: 'workspace', label: 'Workspace AI', icon: Wand2 },
          { id: 'chat', label: 'AI Chat', icon: MessageSquare },
          { id: 'dryrun', label: 'Dry Run', icon: Play },
          { id: 'leetcode', label: 'LeetCode', icon: BookOpen }
        ].map(tab => {
          const IconComponent = tab.icon;
          const isActive = activeTab === tab.id;
          return (
            <button
              key={tab.id}
              onClick={() => setActiveTab(tab.id as any)}
              style={{
                padding: '14px 4px',
                background: 'transparent',
                border: 'none',
                borderBottom: isActive ? '2px solid #3b82f6' : '2px solid transparent',
                color: isActive ? '#fff' : '#64748b',
                fontSize: '0.72rem',
                fontWeight: isActive ? 600 : 500,
                cursor: 'pointer',
                display: 'flex',
                alignItems: 'center',
                gap: '8px',
                transition: 'color 0.2s ease',
                marginBottom: '-1px'
              }}
            >
              <IconComponent size={13} color={isActive ? '#3b82f6' : '#64748b'} />
              {tab.label}
            </button>
          );
        })}
      </div>

      {/* Main Content Area */}
      <div style={{ flex: 1, overflowY: 'auto', padding: '16px', display: 'flex', flexDirection: 'column', gap: '14px' }}>
        


        {/* TAB 2: AI CHAT */}
        {activeTab === 'chat' && (
          <div style={{ display: 'flex', flexDirection: 'column', height: '100%' }}>
            <div style={{ flex: 1, overflowY: 'auto', display: 'flex', flexDirection: 'column', gap: '10px', marginBottom: '12px' }}>
              {chatHistory.length === 0 ? (
                <div style={{ textAlign: 'center', padding: '40px 10px', color: '#64748b', fontSize: '0.8rem', background: '#0d111a', borderRadius: '10px', border: '1px dashed rgba(255,255,255,0.08)' }}>
                  <MessageSquare size={28} color="#475569" style={{ marginBottom: '8px' }} />
                  <div>Ask Groq AI any programming question, error clarification, or concept definition!</div>
                </div>
              ) : (
                chatHistory.map((msg, idx) => (
                  <div 
                    key={idx}
                    style={{
                      alignSelf: msg.role === 'user' ? 'flex-end' : 'flex-start',
                      maxWidth: '90%',
                      background: msg.role === 'user' ? '#4f46e5' : '#0d111a',
                      color: msg.role === 'user' ? '#fff' : '#cbd5e1',
                      padding: '10px 14px',
                      borderRadius: msg.role === 'user' ? '12px 12px 2px 12px' : '12px 12px 12px 2px',
                      border: msg.role === 'user' ? 'none' : '1px solid rgba(255,255,255,0.08)',
                      fontSize: '0.82rem',
                      lineHeight: '1.6'
                    }}
                  >
                    <ReactMarkdown remarkPlugins={[remarkGfm]} components={customMarkdownComponents}>
                      {msg.content}
                    </ReactMarkdown>
                  </div>
                ))
              )}
            </div>

            {/* Input Box */}
            <div style={{ display: 'flex', gap: '8px' }}>
              <input
                type="text"
                placeholder="Ask AI anything about your code..."
                value={userPrompt}
                onChange={(e) => setUserPrompt(e.target.value)}
                onKeyDown={(e) => { if (e.key === 'Enter') handleSendPrompt(); }}
                style={{
                  flex: 1,
                  background: '#0d111a',
                  border: '1px solid rgba(255, 255, 255, 0.1)',
                  borderRadius: '6px',
                  padding: '9px 12px',
                  color: '#fff',
                  fontSize: '0.8rem',
                  outline: 'none'
                }}
              />
              <button
                onClick={() => handleSendPrompt()}
                disabled={isAiLoading}
                style={{
                  background: '#4f46e5',
                  border: 'none',
                  color: '#fff',
                  padding: '9px 14px',
                  borderRadius: '6px',
                  cursor: isAiLoading ? 'wait' : 'pointer',
                  display: 'flex',
                  alignItems: 'center',
                  justifyContent: 'center'
                }}
              >
                <Send size={14} />
              </button>
            </div>
          </div>
        )}

        {/* TAB: WORKSPACE GEN */}
        {activeTab === 'workspace' && (
          <div style={{ display: 'flex', flexDirection: 'column', height: '100%', gap: '12px' }}>
            <div style={{ fontSize: '0.82rem', fontWeight: 700, color: '#f8fafc', display: 'flex', alignItems: 'center', justifyContent: 'space-between', gap: '6px' }}>
              <div style={{ display: 'flex', alignItems: 'center', gap: '6px' }}>
                <Bot size={15} color="#818cf8" /> Workspace AI Agent
              </div>
              <button
                onClick={() => {
                  setProposedChanges([]);
                  handleQuickAnalyze();
                }}
                disabled={isAiLoading}
                style={{
                  background: 'rgba(59, 130, 246, 0.1)',
                  border: '1px solid rgba(59, 130, 246, 0.3)',
                  color: '#60a5fa',
                  padding: '6px 12px',
                  borderRadius: '8px',
                  fontSize: '0.75rem',
                  cursor: isAiLoading ? 'wait' : 'pointer',
                  display: 'flex',
                  alignItems: 'center',
                  gap: '6px',
                  transition: 'all 0.2s'
                }}
              >
                <Bot size={13} /> {isAiLoading ? 'Analyzing...' : 'Analyze Code'}
              </button>
            </div>
            <p style={{ margin: 0, fontSize: '0.75rem', color: '#64748b', lineHeight: '1.5' }}>
              Analyze your code or prompt the AI to generate new features directly in your workspace.
            </p>

            {/* Quick Action Chips */}
            <div style={{ display: 'grid', gridTemplateColumns: '1fr 1fr', gap: '8px' }}>
              <button 
                onClick={() => {
                  setProposedChanges([]);
                  handleSendPrompt("Provide a clean, step-by-step line-by-line explanation of how this code executes.");
                }}
                style={{ background: '#131927', border: '1px solid rgba(255,255,255,0.03)', borderRadius: '8px', padding: '10px 12px', textAlign: 'left', cursor: 'pointer', color: '#cbd5e1', fontSize: '0.74rem', fontWeight: 500, display: 'flex', alignItems: 'center', gap: '8px', transition: 'background 0.2s' }}
                onMouseEnter={e => e.currentTarget.style.background = 'rgba(255,255,255,0.06)'}
                onMouseLeave={e => e.currentTarget.style.background = '#131927'}
              >
                <div style={{ background: 'rgba(99, 102, 241, 0.1)', padding: '4px', borderRadius: '4px' }}>
                  <BookOpen size={14} color="#818cf8" />
                </div>
                Line-by-Line Breakdown
              </button>
              <button 
                onClick={() => {
                  setProposedChanges([]);
                  handleSendPrompt("Identify potential bugs, unhandled errors, or edge cases in this code.");
                }}
                style={{ background: '#131927', border: '1px solid rgba(255,255,255,0.03)', borderRadius: '8px', padding: '10px 12px', textAlign: 'left', cursor: 'pointer', color: '#cbd5e1', fontSize: '0.74rem', fontWeight: 500, display: 'flex', alignItems: 'center', gap: '8px', transition: 'background 0.2s' }}
                onMouseEnter={e => e.currentTarget.style.background = 'rgba(255,255,255,0.06)'}
                onMouseLeave={e => e.currentTarget.style.background = '#131927'}
              >
                <div style={{ background: 'rgba(248, 113, 113, 0.1)', padding: '4px', borderRadius: '4px' }}>
                  <ShieldAlert size={14} color="#f87171" />
                </div>
                Bug & Edge Case Check
              </button>
            </div>

            {/* AI Response Display Box (if available) */}
            {aiResponse && (
              <div style={{
                background: '#0d111a',
                border: '1px solid rgba(255, 255, 255, 0.08)',
                borderRadius: '10px',
                padding: '16px',
                fontSize: '0.82rem',
                lineHeight: '1.65',
                color: '#cbd5e1',
                flexShrink: 0
              }}>
                <ReactMarkdown remarkPlugins={[remarkGfm]} components={customMarkdownComponents}>
                  {aiResponse}
                </ReactMarkdown>
              </div>
            )}

            {/* Proposed Changes Preview */}
            <div style={{ flex: 1, overflowY: 'auto', display: 'flex', flexDirection: 'column', gap: '10px' }}>
              {proposedChanges.length > 0 ? (
                <>
                  <div style={{
                    marginTop: '4px',
                    border: '1px solid rgba(255, 255, 255, 0.08)',
                    background: '#181818',
                    borderRadius: '8px',
                    display: 'flex',
                    flexDirection: 'column',
                    overflow: 'hidden'
                  }}>
                    <div style={{ display: 'flex', justifyContent: 'space-between', alignItems: 'center', padding: '12px 14px', borderBottom: '1px solid rgba(255,255,255,0.05)' }}>
                      <div style={{ display: 'flex', alignItems: 'center', gap: '8px', color: '#e2e8f0', fontSize: '0.85rem' }}>
                        <span>{proposedChanges.length} files changed</span>
                        <span style={{ color: '#4ade80', fontSize: '0.75rem' }}>+120</span>
                        <span style={{ color: '#f87171', fontSize: '0.75rem' }}>-40</span>
                      </div>
                      <button 
                        style={{ background: 'transparent', color: '#e2e8f0', border: '1px solid rgba(255,255,255,0.15)', padding: '4px 10px', borderRadius: '4px', cursor: 'pointer', fontSize: '0.75rem', display: 'flex', alignItems: 'center', gap: '6px' }}
                      >
                        <FileCode2 size={12} /> Review
                      </button>
                    </div>
                    
                    <div style={{ display: 'flex', flexDirection: 'column' }}>
                      {proposedChanges.map((change, i) => (
                        <div key={i} style={{ display: 'flex', alignItems: 'center', gap: '10px', padding: '8px 14px', borderBottom: '1px solid rgba(255,255,255,0.03)', background: 'transparent' }}>
                          <input type="checkbox" defaultChecked style={{ accentColor: '#3b82f6', width: '14px', height: '14px' }} />
                          <div style={{ display: 'flex', alignItems: 'center', gap: '6px', flex: 1, fontFamily: 'monospace', fontSize: '0.75rem', color: '#cbd5e1' }}>
                            <span style={{ color: '#4ade80' }}>+</span>
                            <span style={{ color: '#f87171' }}>-</span>
                            <span style={{ marginLeft: '4px', color: '#e2e8f0' }}>{change.name}</span>
                            <span style={{ color: '#64748b' }}>.../{change.name}</span>
                          </div>
                        </div>
                      ))}
                    </div>

                    <div style={{ display: 'flex', justifyContent: 'flex-end', alignItems: 'center', gap: '8px', padding: '10px 14px', background: 'rgba(255,255,255,0.02)', borderTop: '1px solid rgba(255,255,255,0.05)' }}>
                      <button 
                        onClick={() => setProposedChanges([])}
                        style={{ background: 'transparent', color: '#94a3b8', border: 'none', padding: '6px 12px', borderRadius: '4px', cursor: 'pointer', fontSize: '0.8rem' }}
                      >
                        Reject all
                      </button>
                      <button 
                        onClick={handleAcceptWorkspaceChanges}
                        style={{ background: '#3b82f6', color: '#fff', border: 'none', padding: '6px 14px', borderRadius: '4px', cursor: 'pointer', fontSize: '0.8rem', fontWeight: 500, display: 'flex', alignItems: 'center', gap: '6px' }}
                      >
                        Accept all <ChevronDown size={14} />
                      </button>
                    </div>
                  </div>
                </>
              ) : (
                <div style={{ flex: 1, display: 'flex', alignItems: 'center', justifyContent: 'center', color: '#64748b', fontSize: '0.85rem', textAlign: 'center', padding: '20px', background: 'transparent' }}>
                  {isWorkspaceLoading ? (
                    <div style={{ display: 'flex', flexDirection: 'column', alignItems: 'center', gap: '12px' }}>
                      <div style={{ display: 'flex', gap: '4px' }}>
                        <div style={{ width: '8px', height: '8px', background: '#3b82f6', borderRadius: '50%', animation: 'pulse 1.5s infinite ease-in-out' }} />
                        <div style={{ width: '8px', height: '8px', background: '#3b82f6', borderRadius: '50%', animation: 'pulse 1.5s infinite ease-in-out 0.2s' }} />
                        <div style={{ width: '8px', height: '8px', background: '#3b82f6', borderRadius: '50%', animation: 'pulse 1.5s infinite ease-in-out 0.4s' }} />
                      </div>
                      <span style={{ color: '#3b82f6', fontWeight: 500, letterSpacing: '0.5px' }}>Agent Thinking...</span>
                    </div>
                  ) : (
                    workspaceError ? <span style={{ color: '#f87171' }}>{workspaceError}</span> : (
                      <div style={{ display: 'flex', flexDirection: 'column', alignItems: 'center', gap: '16px', opacity: 0.8 }}>
                        <div style={{ padding: '16px', border: '1px dashed rgba(255,255,255,0.05)', borderRadius: '12px', color: '#94a3b8' }}>
                          <FileCode2 size={32} strokeWidth={1} />
                        </div>
                        <div style={{ display: 'flex', flexDirection: 'column', gap: '6px' }}>
                          <span style={{ color: '#cbd5e1', fontSize: '1.05rem', fontWeight: 500 }}>No pending changes</span>
                          <span style={{ fontSize: '0.8rem' }}>Enter a prompt below to generate code.</span>
                        </div>
                      </div>
                    )
                  )}
                </div>
              )}
            </div>

            {/* Input Box */}
            <div style={{ position: 'relative', marginTop: 'auto', paddingBottom: '10px' }}>
              <input
                type="text"
                placeholder="E.g. Create utils.py and import it..."
                value={workspacePrompt}
                onChange={(e) => setWorkspacePrompt(e.target.value)}
                onKeyDown={(e) => { if (e.key === 'Enter') handleWorkspacePrompt(); }}
                disabled={isWorkspaceLoading}
                style={{
                  width: '100%',
                  background: '#161e31',
                  border: '1px solid rgba(255, 255, 255, 0.05)',
                  borderRadius: '12px',
                  padding: '14px 45px 14px 16px',
                  color: '#fff',
                  fontSize: '0.85rem',
                  outline: 'none',
                  opacity: isWorkspaceLoading ? 0.6 : 1,
                  boxSizing: 'border-box'
                }}
              />
              <button
                onClick={() => handleWorkspacePrompt()}
                disabled={isWorkspaceLoading || proposedChanges.length > 0}
                style={{
                  position: 'absolute',
                  right: '6px',
                  top: '6px',
                  background: '#3b82f6',
                  border: 'none',
                  color: '#fff',
                  width: '28px',
                  height: '28px',
                  borderRadius: '50%',
                  cursor: (isWorkspaceLoading || proposedChanges.length > 0) ? 'not-allowed' : 'pointer',
                  display: 'flex',
                  alignItems: 'center',
                  justifyContent: 'center',
                  opacity: (isWorkspaceLoading || proposedChanges.length > 0) ? 0.5 : 1
                }}
              >
                <Send size={13} style={{ marginLeft: '-1px' }} />
              </button>
            </div>
            <style>{`
              @keyframes spin { 100% { transform: rotate(360deg); } }
            `}</style>
          </div>
        )}

        {/* TAB 3: DRY RUN */}
        {activeTab === 'dryrun' && (
          <div style={{ display: 'flex', flexDirection: 'column', gap: '12px' }}>
            <div style={{ fontSize: '0.82rem', fontWeight: 700, color: '#f8fafc', display: 'flex', justifyContent: 'space-between', alignItems: 'center' }}>
              <span>Step-by-Step Code Execution Trace</span>
              <span style={{ fontSize: '0.72rem', color: '#64748b' }}>Step {dryRunStep + 1} of {dryRunSteps.length}</span>
            </div>

            <div style={{
              background: '#06080e',
              border: '1px solid rgba(255, 255, 255, 0.08)',
              borderRadius: '8px',
              padding: '12px'
            }}>
              <div style={{ fontSize: '0.72rem', color: '#818cf8', fontWeight: 700, marginBottom: '4px' }}>
                Line {dryRunSteps[dryRunStep].line}
              </div>
              <div style={{ fontSize: '0.8rem', color: '#cbd5e1', lineHeight: '1.5' }}>
                {dryRunSteps[dryRunStep].desc}
              </div>
            </div>

            {/* Stepper Controls */}
            <div style={{ display: 'flex', gap: '8px' }}>
              <button 
                disabled={dryRunStep === 0}
                onClick={() => setDryRunStep(s => Math.max(0, s - 1))}
                style={{ flex: 1, padding: '7px', borderRadius: '6px', background: dryRunStep === 0 ? 'rgba(255,255,255,0.02)' : 'rgba(255,255,255,0.06)', color: dryRunStep === 0 ? '#475569' : '#cbd5e1', border: '1px solid rgba(255,255,255,0.08)', cursor: dryRunStep === 0 ? 'not-allowed' : 'pointer', fontSize: '0.78rem' }}
              >
                Previous
              </button>
              <button 
                disabled={dryRunStep === dryRunSteps.length - 1}
                onClick={() => setDryRunStep(s => Math.min(dryRunSteps.length - 1, s + 1))}
                style={{ flex: 1, padding: '7px', borderRadius: '6px', background: '#4f46e5', color: '#fff', border: 'none', cursor: dryRunStep === dryRunSteps.length - 1 ? 'not-allowed' : 'pointer', fontWeight: 600, fontSize: '0.78rem' }}
              >
                Next Step
              </button>
            </div>
          </div>
        )}

        {/* TAB 4: LEETCODE */}
        {activeTab === 'leetcode' && (
          <div style={{ display: 'flex', flexDirection: 'column', gap: '10px' }}>
            <div style={{ fontSize: '0.82rem', fontWeight: 700, color: '#f8fafc' }}>
              Recommended LeetCode Practice
            </div>

            {[
              { id: 217, title: "Contains Duplicate", difficulty: "Easy", topic: "Arrays & Hash Sets" },
              { id: 242, title: "Valid Anagram", difficulty: "Easy", topic: "Strings & Dictionaries" },
              { id: 1, title: "Two Sum", difficulty: "Easy", topic: "Hash Maps & Complement" },
              { id: 49, title: "Group Anagrams", difficulty: "Medium", topic: "Categorization & Hashing" }
            ].map(item => (
              <div key={item.id} style={{
                background: '#0d111a',
                border: '1px solid rgba(255, 255, 255, 0.07)',
                borderRadius: '8px',
                padding: '10px 12px',
                display: 'flex',
                alignItems: 'center',
                justifyContent: 'space-between'
              }}>
                <div>
                  <div style={{ fontSize: '0.8rem', fontWeight: 600, color: '#e2e8f0', display: 'flex', alignItems: 'center', gap: '6px' }}>
                    #{item.id} {item.title}
                    <span style={{ fontSize: '0.62rem', background: item.difficulty === 'Easy' ? 'rgba(34,197,94,0.12)' : 'rgba(234,179,8,0.12)', color: item.difficulty === 'Easy' ? '#4ade80' : '#facc15', padding: '1px 5px', borderRadius: '4px', fontWeight: 600 }}>
                      {item.difficulty}
                    </span>
                  </div>
                  <div style={{ fontSize: '0.7rem', color: '#64748b', marginTop: '2px' }}>
                    Topic: {item.topic}
                  </div>
                </div>
                <a 
                  href={`https://leetcode.com/problems/${item.title.toLowerCase().replace(/\s+/g, '-')}/`} 
                  target="_blank" 
                  rel="noreferrer"
                  style={{ color: '#818cf8', padding: '4px', display: 'flex', alignItems: 'center' }}
                >
                  <ExternalLink size={13} />
                </a>
              </div>
            ))}
          </div>
        )}
      </div>

      {/* Footer status */}
      <div style={{
        padding: '12px 18px',
        borderTop: '1px solid rgba(255, 255, 255, 0.04)',
        background: '#121826',
        fontSize: '0.72rem',
        color: '#64748b',
        display: 'flex',
        alignItems: 'center',
        justifyContent: 'space-between'
      }}>
        <span>Engine: Groq Llama-3.3-70B</span>
        <span style={{ color: currentKey ? '#4ade80' : '#f87171', display: 'flex', alignItems: 'center', gap: '6px', fontWeight: 500 }}>
          <div style={{ width: '8px', height: '8px', borderRadius: '50%', background: currentKey ? '#4ade80' : '#f87171' }} />
          {currentKey ? 'Connected' : 'Key Needed'}
        </span>
      </div>
    </div>
    </div>
  );
};
