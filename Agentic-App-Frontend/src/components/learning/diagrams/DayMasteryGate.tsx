import React, { useState, useEffect } from 'react';
import { ShieldCheck, BookOpen, Code, Bug, MessageSquare, AlertTriangle, CheckCircle2, ChevronRight, Trophy } from 'lucide-react';
import { useLearningStore } from '../../../store/useLearningStore';
import { InteractionBlock } from '../blocks/InteractionBlock';

export const DayMasteryGate: React.FC = () => {
  const [activeTab, setActiveTab] = useState<'knowledge' | 'coding' | 'debugging' | 'communication'>('knowledge');
  const [checklist, setChecklist] = useState<Record<string, boolean>>({});

  const toggleCheck = (id: string) => {
    setChecklist(prev => ({ ...prev, [id]: !prev[id] }));
  };

  const getProgress = () => {
    const total = 9; // Total checkable items
    const checked = Object.values(checklist).filter(Boolean).length;
    return Math.round((checked / total) * 100);
  };

  const progress = getProgress();
  const { activeTaskId, recordEvidence } = useLearningStore();

  useEffect(() => {
    if (progress === 100 && activeTaskId) {
      recordEvidence(activeTaskId, 'req_dmg_complete', true);
    }
  }, [progress, activeTaskId, recordEvidence]);

  const tabs = [
    { id: 'knowledge', label: 'Knowledge', icon: BookOpen, color: '#a855f7' },
    { id: 'coding', label: 'Coding', icon: Code, color: '#3b82f6' },
    { id: 'debugging', label: 'Debugging', icon: Bug, color: '#ef4444' },
    { id: 'communication', label: 'Communication', icon: MessageSquare, color: '#10b981' },
  ] as const;

  const content = {
    knowledge: [
      { id: 'k1', text: 'Explain what a program is' },
      { id: 'k2', text: 'Explain what a value is' },
      { id: 'k3', text: 'Explain what a type is' },
      { id: 'k4', text: 'Explain what a variable name refers to' },
      { id: 'k5', text: 'Explain what input() returns' },
      { id: 'k6', text: 'Explain why type conversion is sometimes needed' },
    ],
    coding: [
      { id: 'c1', text: 'Independently build the Personal Introduction program' },
    ],
    debugging: [
      { id: 'd1', text: 'Run -> Read Error -> Inspect -> Change -> Retest' },
    ],
    communication: [
      { id: 'com1', text: 'Answer the 5 beginner interview questions without a script' },
    ]
  };

  return (
    <InteractionBlock type="checkpoint" isCompleted={progress === 100}>
    <div style={{ margin: '40px 0', fontFamily: '"Inter", sans-serif' }}>
      
      <div style={{ background: '#09090b', border: '1px solid #27272a', borderRadius: '20px', overflow: 'hidden', boxShadow: '0 20px 40px rgba(0,0,0,0.4)' }}>
        
        {/* Header */}
        <div style={{ background: 'linear-gradient(135deg, rgba(168,85,247,0.1), rgba(16,185,129,0.05))', padding: '30px 40px', borderBottom: '1px solid #27272a', display: 'flex', justifyContent: 'space-between', alignItems: 'center', flexWrap: 'wrap', gap: '20px' }}>
          <div>
            <div style={{ display: 'inline-flex', alignItems: 'center', gap: '8px', background: 'rgba(16,185,129,0.1)', color: '#10b981', padding: '6px 12px', borderRadius: '20px', fontSize: '0.8rem', fontWeight: 700, letterSpacing: '1px', textTransform: 'uppercase', marginBottom: '12px' }}>
              <ShieldCheck size={16} /> Day 1 Mastery Gate
            </div>
            <h3 style={{ margin: 0, color: '#f8fafc', fontSize: '1.6rem', fontWeight: 800 }}>Prove the Foundation</h3>
            <p style={{ margin: '8px 0 0 0', color: '#a1a1aa', fontSize: '1rem' }}>Day 1 is complete only when you can check off these boxes.</p>
          </div>

          {/* Progress Circle */}
          <div style={{ display: 'flex', alignItems: 'center', gap: '16px', background: '#18181b', padding: '16px 24px', borderRadius: '16px', border: '1px solid #27272a' }}>
            <div style={{ display: 'flex', flexDirection: 'column' }}>
              <span style={{ color: '#a1a1aa', fontSize: '0.8rem', fontWeight: 600, textTransform: 'uppercase', letterSpacing: '1px' }}>Readiness</span>
              <span style={{ color: progress === 100 ? '#10b981' : '#f8fafc', fontSize: '1.5rem', fontWeight: 800 }}>{progress}%</span>
            </div>
            <div style={{ width: '50px', height: '50px', borderRadius: '50%', background: `conic-gradient(${progress === 100 ? '#10b981' : '#a855f7'} ${progress}%, #27272a ${progress}%)`, display: 'flex', alignItems: 'center', justifyContent: 'center' }}>
              <div style={{ width: '42px', height: '42px', borderRadius: '50%', background: '#18181b', display: 'flex', alignItems: 'center', justifyContent: 'center' }}>
                <Trophy size={20} color={progress === 100 ? '#10b981' : '#52525b'} />
              </div>
            </div>
          </div>
        </div>

        <div style={{ display: 'flex', flexDirection: 'column' }}>
          
          {/* Main Content Area */}
          <div style={{ display: 'flex', flexWrap: 'wrap' }}>
            
            {/* Sidebar Tabs */}
            <div style={{ flex: '1 1 200px', maxWidth: '300px', padding: '24px', borderRight: '1px solid #27272a', background: '#111111' }}>
              <div style={{ display: 'flex', flexDirection: 'column', gap: '8px' }}>
                {tabs.map(tab => {
                  const Icon = tab.icon;
                  const isActive = activeTab === tab.id;
                  // Calculate category completion
                  const catItems = content[tab.id as keyof typeof content];
                  const catChecked = catItems.filter(item => checklist[item.id]).length;
                  const catTotal = catItems.length;
                  const isCatComplete = catChecked === catTotal;

                  return (
                    <button
                      key={tab.id}
                      onClick={() => setActiveTab(tab.id as any)}
                      style={{
                        display: 'flex', alignItems: 'center', justifyContent: 'space-between',
                        padding: '14px 16px', background: isActive ? `rgba(${hexToRgb(tab.color)}, 0.1)` : 'transparent',
                        border: 'none', borderRadius: '12px', cursor: 'pointer', transition: 'all 0.2s',
                        color: isActive ? tab.color : '#a1a1aa', fontWeight: isActive ? 700 : 500,
                        textAlign: 'left'
                      }}
                      onMouseEnter={(e) => { if(!isActive) e.currentTarget.style.background = '#18181b'; }}
                      onMouseLeave={(e) => { if(!isActive) e.currentTarget.style.background = 'transparent'; }}
                    >
                      <div style={{ display: 'flex', alignItems: 'center', gap: '12px' }}>
                        <Icon size={18} /> {tab.label}
                      </div>
                      {isCatComplete && <CheckCircle2 size={16} color={tab.color} />}
                    </button>
                  );
                })}
              </div>
            </div>

            {/* Content Panel */}
            <div style={{ flex: '2 1 400px', padding: '30px 40px', background: '#09090b' }}>
              <div style={{ display: 'flex', alignItems: 'center', gap: '12px', marginBottom: '24px' }}>
                {React.createElement(tabs.find(t => t.id === activeTab)!.icon, { size: 24, color: tabs.find(t => t.id === activeTab)!.color })}
                <h4 style={{ margin: 0, fontSize: '1.1rem', color: '#f8fafc', fontWeight: 700 }}>{tabs.find(t => t.id === activeTab)!.label} Checklist</h4>
              </div>

              <div style={{ display: 'flex', flexDirection: 'column', gap: '16px' }}>
                {content[activeTab].map(item => (
                  <label 
                    key={item.id}
                    style={{ 
                      display: 'flex', alignItems: 'flex-start', gap: '16px', padding: '16px 20px', 
                      background: checklist[item.id] ? 'rgba(16,185,129,0.05)' : '#18181b', 
                      border: checklist[item.id] ? '1px solid rgba(16,185,129,0.2)' : '1px solid #27272a', 
                      borderRadius: '12px', cursor: 'pointer', transition: 'all 0.2s'
                    }}
                  >
                    <div style={{ marginTop: '2px', position: 'relative' }}>
                      <input 
                        type="checkbox" 
                        checked={!!checklist[item.id]} 
                        onChange={() => toggleCheck(item.id)} 
                        style={{ opacity: 0, position: 'absolute', width: '20px', height: '20px', cursor: 'pointer' }} 
                      />
                      <div style={{ 
                        width: '24px', height: '24px', borderRadius: '6px', 
                        border: checklist[item.id] ? 'none' : '2px solid #52525b', 
                        background: checklist[item.id] ? '#10b981' : 'transparent',
                        display: 'flex', alignItems: 'center', justifyContent: 'center',
                        transition: 'all 0.2s'
                      }}>
                        {checklist[item.id] && <CheckCircle2 size={16} color="#fff" />}
                      </div>
                    </div>
                    <span style={{ color: checklist[item.id] ? '#d1d5db' : '#f8fafc', fontSize: '1.05rem', lineHeight: '1.5', transition: 'color 0.2s' }}>
                      {item.text}
                    </span>
                  </label>
                ))}
              </div>
            </div>

          </div>

          {/* Not Tested Warning */}
          <div style={{ background: 'rgba(249,115,22,0.05)', borderTop: '1px solid rgba(249,115,22,0.1)', padding: '24px 40px', display: 'flex', gap: '20px', alignItems: 'flex-start' }}>
            <div style={{ background: 'rgba(249,115,22,0.1)', padding: '10px', borderRadius: '10px', color: '#f97316', flexShrink: 0 }}>
              <AlertTriangle size={24} />
            </div>
            <div>
              <h5 style={{ margin: '0 0 8px 0', color: '#f97316', fontSize: '1.05rem', fontWeight: 700 }}>What is intentionally NOT tested today</h5>
              <p style={{ margin: '0 0 12px 0', color: '#d1d5db', fontSize: '0.95rem', lineHeight: 1.5 }}>
                DSA, SQL, Linux, Git, APIs, LLMs, Agents. Those topics are coming later. Do not confuse seeing a topic with learning it.
              </p>
              <div style={{ background: '#000', padding: '12px 16px', borderRadius: '8px', borderLeft: '2px solid #f97316', color: '#a1a1aa', fontSize: '0.95rem', fontStyle: 'italic' }}>
                "Today is successful if you leave with one strong foundation: I can write a small program, run it, understand it, and investigate when it breaks."
              </div>
            </div>
          </div>

        </div>
      </div>
    </div>
    </InteractionBlock>
  );
};

function hexToRgb(hex: string) {
  var result = /^#?([a-f\d]{2})([a-f\d]{2})([a-f\d]{2})$/i.exec(hex);
  return result ? 
    `${parseInt(result[1], 16)}, ${parseInt(result[2], 16)}, ${parseInt(result[3], 16)}` : 
    '0,0,0';
}
