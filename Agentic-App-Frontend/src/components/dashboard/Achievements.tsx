import React from 'react';
import { Trophy, Code2, Activity, Target, Edit3, Lock } from 'lucide-react';

export const Achievements: React.FC = () => {
  return (
    <div style={{ background: 'linear-gradient(180deg, var(--bg-panel) 0%, rgba(124, 58, 237, 0.05) 100%)', border: '1px solid rgba(124, 58, 237, 0.15)', borderRadius: '16px', padding: '12px 15px', boxShadow: '0 8px 30px rgba(0,0,0,0.2)' }}>
      <div style={{ display: 'flex', justifyContent: 'space-between', alignItems: 'center', marginBottom: '12px' }}>
        <div style={{ display: 'flex', alignItems: 'center', gap: '8px' }}>
          <div style={{ background: 'rgba(124, 58, 237, 0.2)', width: '24px', height: '24px', borderRadius: '6px', display: 'flex', alignItems: 'center', justifyContent: 'center', color: '#c4b5fd', boxShadow: '0 0 10px rgba(124, 58, 237, 0.2)' }}><Trophy size={14} /></div>
          <span style={{ color: '#e2e8f0', fontSize: '0.85rem', fontWeight: '800' }}>Achievements</span>
        </div>
        <span style={{ color: '#c4b5fd', fontSize: '0.75rem', cursor: 'pointer', fontWeight: '600', padding: '3px 8px', background: 'rgba(124, 58, 237, 0.1)', borderRadius: '6px', transition: 'background 0.2s' }} onMouseEnter={(e) => e.currentTarget.style.background='rgba(124, 58, 237, 0.2)'} onMouseLeave={(e) => e.currentTarget.style.background='rgba(124, 58, 237, 0.1)'}>View all</span>
      </div>

      <div style={{ display: 'grid', gridTemplateColumns: 'repeat(3, 1fr)', gap: '10px' }}>
        
        {/* Badge 1 */}
        <div style={{ display: 'flex', flexDirection: 'column', alignItems: 'center', textAlign: 'center', background: 'linear-gradient(180deg, rgba(255,255,255,0.05) 0%, rgba(255,255,255,0.01) 100%)', padding: '10px 8px', borderRadius: '10px', border: '1px solid rgba(124, 58, 237, 0.2)', cursor: 'pointer', transition: 'all 0.3s', boxShadow: 'inset 0 1px 1px rgba(255,255,255,0.05)' }} onMouseEnter={(e) => { e.currentTarget.style.transform = 'translateY(-4px)'; e.currentTarget.style.boxShadow = '0 8px 20px rgba(124, 58, 237, 0.15), inset 0 1px 1px rgba(255,255,255,0.05)'; e.currentTarget.style.border = '1px solid rgba(124, 58, 237, 0.4)'; }} onMouseLeave={(e) => { e.currentTarget.style.transform = 'translateY(0)'; e.currentTarget.style.boxShadow = 'inset 0 1px 1px rgba(255,255,255,0.05)'; e.currentTarget.style.border = '1px solid rgba(124, 58, 237, 0.2)'; }}>
          <div style={{ width: '32px', height: '36px', background: 'linear-gradient(135deg, #7c3aed, #4f46e5)', clipPath: 'polygon(50% 0%, 100% 25%, 100% 75%, 50% 100%, 0% 75%, 0% 25%)', display: 'flex', alignItems: 'center', justifyContent: 'center', color: '#fff', fontWeight: '900', fontSize: '1rem', marginBottom: '8px', filter: 'drop-shadow(0 0 10px rgba(124,58,237,0.6))' }}>
            7
          </div>
          <div style={{ color: '#f8fafc', fontSize: '0.75rem', fontWeight: '800' }}>7 Days Streak</div>
          <div style={{ color: '#94a3b8', fontSize: '0.65rem', marginTop: '4px', fontWeight: '500' }}>Keep it up!</div>
        </div>

        {/* Badge 2 */}
        <div style={{ display: 'flex', flexDirection: 'column', alignItems: 'center', textAlign: 'center', background: 'linear-gradient(180deg, rgba(255,255,255,0.05) 0%, rgba(255,255,255,0.01) 100%)', padding: '10px 8px', borderRadius: '10px', border: '1px solid rgba(245, 158, 11, 0.2)', cursor: 'pointer', transition: 'all 0.3s', boxShadow: 'inset 0 1px 1px rgba(255,255,255,0.05)' }} onMouseEnter={(e) => { e.currentTarget.style.transform = 'translateY(-4px)'; e.currentTarget.style.boxShadow = '0 8px 20px rgba(245, 158, 11, 0.15), inset 0 1px 1px rgba(255,255,255,0.05)'; e.currentTarget.style.border = '1px solid rgba(245, 158, 11, 0.4)'; }} onMouseLeave={(e) => { e.currentTarget.style.transform = 'translateY(0)'; e.currentTarget.style.boxShadow = 'inset 0 1px 1px rgba(255,255,255,0.05)'; e.currentTarget.style.border = '1px solid rgba(245, 158, 11, 0.2)'; }}>
          <div style={{ width: '32px', height: '36px', background: 'linear-gradient(135deg, #f59e0b, #d97706)', clipPath: 'polygon(50% 0%, 100% 25%, 100% 75%, 50% 100%, 0% 75%, 0% 25%)', display: 'flex', alignItems: 'center', justifyContent: 'center', color: '#fff', marginBottom: '8px', filter: 'drop-shadow(0 0 10px rgba(245,158,11,0.6))' }}>
            <Code2 size={16} />
          </div>
          <div style={{ color: '#f8fafc', fontSize: '0.75rem', fontWeight: '800' }}>10 Problems Solved</div>
          <div style={{ color: '#94a3b8', fontSize: '0.65rem', marginTop: '4px', fontWeight: '500' }}>Great job!</div>
        </div>

        {/* Badge 3 */}
        <div style={{ display: 'flex', flexDirection: 'column', alignItems: 'center', textAlign: 'center', background: 'linear-gradient(180deg, rgba(255,255,255,0.05) 0%, rgba(255,255,255,0.01) 100%)', padding: '10px 8px', borderRadius: '10px', border: '1px solid rgba(6, 182, 212, 0.2)', cursor: 'pointer', transition: 'all 0.3s', boxShadow: 'inset 0 1px 1px rgba(255,255,255,0.05)' }} onMouseEnter={(e) => { e.currentTarget.style.transform = 'translateY(-4px)'; e.currentTarget.style.boxShadow = '0 8px 20px rgba(6, 182, 212, 0.15), inset 0 1px 1px rgba(255,255,255,0.05)'; e.currentTarget.style.border = '1px solid rgba(6, 182, 212, 0.4)'; }} onMouseLeave={(e) => { e.currentTarget.style.transform = 'translateY(0)'; e.currentTarget.style.boxShadow = 'inset 0 1px 1px rgba(255,255,255,0.05)'; e.currentTarget.style.border = '1px solid rgba(6, 182, 212, 0.2)'; }}>
          <div style={{ width: '32px', height: '36px', background: 'linear-gradient(135deg, #06b6d4, #0891b2)', clipPath: 'polygon(50% 0%, 100% 25%, 100% 75%, 50% 100%, 0% 75%, 0% 25%)', display: 'flex', alignItems: 'center', justifyContent: 'center', color: '#fff', marginBottom: '8px', filter: 'drop-shadow(0 0 10px rgba(6,182,212,0.6))' }}>
            <Activity size={16} />
          </div>
          <div style={{ color: '#f8fafc', fontSize: '0.75rem', fontWeight: '800' }}>Early Bird</div>
          <div style={{ color: '#94a3b8', fontSize: '0.65rem', marginTop: '4px', fontWeight: '500' }}>Learn in the morning</div>
        </div>

        {/* Badge 4 */}
        <div style={{ display: 'flex', flexDirection: 'column', alignItems: 'center', textAlign: 'center', background: 'linear-gradient(180deg, rgba(255,255,255,0.05) 0%, rgba(255,255,255,0.01) 100%)', padding: '10px 8px', borderRadius: '10px', border: '1px solid rgba(59, 130, 246, 0.2)', cursor: 'pointer', transition: 'all 0.3s', boxShadow: 'inset 0 1px 1px rgba(255,255,255,0.05)' }} onMouseEnter={(e) => { e.currentTarget.style.transform = 'translateY(-4px)'; e.currentTarget.style.boxShadow = '0 8px 20px rgba(59, 130, 246, 0.15), inset 0 1px 1px rgba(255,255,255,0.05)'; e.currentTarget.style.border = '1px solid rgba(59, 130, 246, 0.4)'; }} onMouseLeave={(e) => { e.currentTarget.style.transform = 'translateY(0)'; e.currentTarget.style.boxShadow = 'inset 0 1px 1px rgba(255,255,255,0.05)'; e.currentTarget.style.border = '1px solid rgba(59, 130, 246, 0.2)'; }}>
          <div style={{ width: '32px', height: '36px', background: 'linear-gradient(135deg, #3b82f6, #2563eb)', clipPath: 'polygon(50% 0%, 100% 25%, 100% 75%, 50% 100%, 0% 75%, 0% 25%)', display: 'flex', alignItems: 'center', justifyContent: 'center', color: '#fff', marginBottom: '8px', filter: 'drop-shadow(0 0 10px rgba(59,130,246,0.6))' }}>
            <Target size={16} />
          </div>
          <div style={{ color: '#f8fafc', fontSize: '0.75rem', fontWeight: '800' }}>Focus Master</div>
          <div style={{ color: '#94a3b8', fontSize: '0.65rem', marginTop: '4px', fontWeight: '500' }}>10+ hours learned</div>
        </div>

        {/* Badge 5 */}
        <div style={{ display: 'flex', flexDirection: 'column', alignItems: 'center', textAlign: 'center', background: 'linear-gradient(180deg, rgba(255,255,255,0.05) 0%, rgba(255,255,255,0.01) 100%)', padding: '10px 8px', borderRadius: '10px', border: '1px solid rgba(236, 72, 153, 0.2)', cursor: 'pointer', transition: 'all 0.3s', boxShadow: 'inset 0 1px 1px rgba(255,255,255,0.05)' }} onMouseEnter={(e) => { e.currentTarget.style.transform = 'translateY(-4px)'; e.currentTarget.style.boxShadow = '0 8px 20px rgba(236, 72, 153, 0.15), inset 0 1px 1px rgba(255,255,255,0.05)'; e.currentTarget.style.border = '1px solid rgba(236, 72, 153, 0.4)'; }} onMouseLeave={(e) => { e.currentTarget.style.transform = 'translateY(0)'; e.currentTarget.style.boxShadow = 'inset 0 1px 1px rgba(255,255,255,0.05)'; e.currentTarget.style.border = '1px solid rgba(236, 72, 153, 0.2)'; }}>
          <div style={{ width: '32px', height: '36px', background: 'linear-gradient(135deg, #ec4899, #db2777)', clipPath: 'polygon(50% 0%, 100% 25%, 100% 75%, 50% 100%, 0% 75%, 0% 25%)', display: 'flex', alignItems: 'center', justifyContent: 'center', color: '#fff', marginBottom: '8px', filter: 'drop-shadow(0 0 10px rgba(236,72,153,0.6))' }}>
            <Edit3 size={16} />
          </div>
          <div style={{ color: '#f8fafc', fontSize: '0.75rem', fontWeight: '800' }}>Note Taker</div>
          <div style={{ color: '#94a3b8', fontSize: '0.65rem', marginTop: '4px', fontWeight: '500' }}>5 notes created</div>
        </div>

        {/* Badge 6 (Locked) */}
        <div style={{ display: 'flex', flexDirection: 'column', alignItems: 'center', textAlign: 'center', background: 'rgba(255,255,255,0.01)', padding: '10px 8px', borderRadius: '10px', border: '1px dashed rgba(255,255,255,0.1)', opacity: 0.6 }}>
          <div style={{ width: '32px', height: '36px', background: 'transparent', border: '2px solid rgba(255,255,255,0.1)', clipPath: 'polygon(50% 0%, 100% 25%, 100% 75%, 50% 100%, 0% 75%, 0% 25%)', display: 'flex', alignItems: 'center', justifyContent: 'center', color: '#64748b', marginBottom: '8px' }}>
            <Lock size={14} />
          </div>
          <div style={{ color: '#94a3b8', fontSize: '0.75rem', fontWeight: '800' }}>Code Warrior</div>
          <div style={{ color: '#64748b', fontSize: '0.65rem', marginTop: '4px', fontWeight: '500' }}>Solve 50 problems</div>
        </div>

      </div>
    </div>
  );
};
