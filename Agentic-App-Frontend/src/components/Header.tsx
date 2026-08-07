 'react';
import { Menu, Hexagon, Calendar, ChevronDown, Zap, Award } from 'lucide-react';
import { useLocation } from 'react-router-dom';

interface HeaderProps {
  isSidebarOpen: boolean;
  setIsSidebarOpen: (val: boolean) => void;
}

const Header = ({ isSidebarOpen, setIsSidebarOpen }: HeaderProps) => {
  const location = useLocation();
  return (
    <div style={{
      display: 'flex',
      alignItems: 'center',
      height: '60px',
      width: '100%',
      background: 'rgba(15, 23, 42, 0.8)',
      backdropFilter: 'blur(12px)',
      borderBottom: '1px solid rgba(255, 255, 255, 0.05)',
      flexShrink: 0,
      zIndex: 200,
      boxSizing: 'border-box'
    }}>
      {/* Left section: Logo & Hamburger */}
      <div style={{ 
        display: 'flex', alignItems: 'center', gap: '15px', padding: '0 20px', 
        width: '320px',
        flexShrink: 0,
        boxSizing: 'border-box'
      }}>
        <div onClick={() => setIsSidebarOpen(!isSidebarOpen)} style={{ cursor: 'pointer', display: 'flex', alignItems: 'center', justifyContent: 'center', width: '30px', padding: '6px', borderRadius: '8px', transition: 'background 0.2s' }} onMouseEnter={(e) => e.currentTarget.style.background = 'rgba(255,255,255,0.05)'} onMouseLeave={(e) => e.currentTarget.style.background = 'transparent'}>
          <Menu size={20} color="#fff" />
        </div>
        
        <div style={{ 
          display: 'flex', alignItems: 'center', gap: '10px', fontSize: '1.25rem', fontWeight: '900', lineHeight: '1', overflow: 'hidden', whiteSpace: 'nowrap'
        }}>
          <div style={{ position: 'relative', display: 'flex', alignItems: 'center', justifyContent: 'center' }}>
            <Hexagon size={24} color="#a855f7" fill="rgba(168, 85, 247, 0.2)" strokeWidth={2.5} />
            <div style={{ position: 'absolute', width: '2px', height: '10px', background: '#a855f7', transform: 'rotate(20deg)', boxShadow: '0 0 8px #a855f7' }}></div>
          </div>
          <span style={{ background: 'linear-gradient(90deg, #fff 0%, #cbd5e1 100%)', WebkitBackgroundClip: 'text', WebkitTextFillColor: 'transparent' }}>CodeDex</span>
        </div>
      </div>

      {/* Right section: Page specific header slot for portal */}
      <div id="global-header-right-slot" style={{
        flex: 1,
        display: 'flex',
        justifyContent: 'space-between',
        alignItems: 'center',
        paddingLeft: '20px',
        paddingRight: '20px',
        height: '100%'
      }}>
        {location.pathname === '/learning' && (
          <div className="top-header-section" style={{ height: '100%', boxSizing: 'border-box', display: 'flex', alignItems: 'center', width: '100%' }}>
            
            {/* Left Col: Day dropdown & Subject */}
            <div style={{ display: 'flex', alignItems: 'center', gap: '15px', width: '350px' }}>
              <div style={{ background: 'rgba(255,255,255,0.05)', padding: '6px 14px', borderRadius: '10px', display: 'flex', alignItems: 'center', gap: '10px', fontSize: '0.8rem', border: '1px solid rgba(255,255,255,0.1)', cursor: 'pointer', color: '#fff', transition: 'all 0.2s' }} onMouseEnter={(e) => { e.currentTarget.style.background = 'rgba(255,255,255,0.1)'; e.currentTarget.style.border = '1px solid rgba(168, 85, 247, 0.4)'; }} onMouseLeave={(e) => { e.currentTarget.style.background = 'rgba(255,255,255,0.05)'; e.currentTarget.style.border = '1px solid rgba(255,255,255,0.1)'; }}>
                <Calendar size={14} color="#a855f7" />
                <b style={{ letterSpacing: '0.5px' }}>Day 001</b>
                <ChevronDown size={14} color="#94a3b8" />
              </div>
              <div style={{ width: '1px', height: '18px', background: 'rgba(255,255,255,0.1)' }}></div>
              <span style={{ color: '#e2e8f0', fontSize: '0.95rem', fontWeight: 700, letterSpacing: '0.3px' }}>Python Foundation</span>
            </div>

            {/* Middle Col: Progress Bar */}
            <div style={{ display: 'flex', alignItems: 'center', justifyContent: 'center', gap: '15px', flex: 1, color: '#fff' }}>
              <span style={{ fontSize: '0.75rem', color: '#94a3b8', fontWeight: 600, textTransform: 'uppercase', letterSpacing: '0.5px' }}>Overall Progress</span>
              <div style={{ flex: 1, maxWidth: '400px', height: '8px', background: 'rgba(255,255,255,0.05)', borderRadius: '4px', overflow: 'hidden', boxShadow: 'inset 0 1px 3px rgba(0,0,0,0.5)' }}>
                <div style={{ width: '23%', height: '100%', background: 'linear-gradient(90deg, #a855f7, #3b82f6)', borderRadius: '4px', boxShadow: '0 0 10px rgba(168, 85, 247, 0.5)' }}></div>
              </div>
              <span style={{ fontSize: '0.85rem', fontWeight: '900', color: '#fff' }}>23%</span>
            </div>

            {/* Right Col: Streak, XP, Avatar */}
            <div style={{ display: 'flex', alignItems: 'center', justifyContent: 'flex-end', width: '350px', gap: '15px' }}>
              <div style={{ display: 'flex', alignItems: 'center', gap: '14px', background: 'rgba(0,0,0,0.2)', padding: '6px 14px', borderRadius: '12px', border: '1px solid rgba(255,255,255,0.05)', boxShadow: '0 4px 12px rgba(0,0,0,0.1)' }}>
                <div style={{ display: 'flex', alignItems: 'center', gap: '6px', color: '#fff', fontSize: '0.75rem', fontWeight: '700' }}>
                  <Zap size={14} color="#f97316" fill="#f97316" style={{ filter: 'drop-shadow(0 0 5px rgba(249, 115, 22, 0.4))' }} /> Streak: <span style={{ color: '#cbd5e1', fontWeight: '600' }}>2 days</span>
                </div>
                <div style={{ width: '1px', height: '14px', background: 'rgba(255,255,255,0.1)' }}></div>
                <div style={{ display: 'flex', alignItems: 'center', gap: '6px', color: '#fff', fontSize: '0.75rem', fontWeight: '700' }}>
                  <Award size={14} color="#FBBF24" style={{ filter: 'drop-shadow(0 0 5px rgba(251, 191, 36, 0.4))' }} /> XP: <span style={{ color: '#cbd5e1', fontWeight: '600' }}>120</span>
                </div>
              </div>
              
              <div style={{ width: '34px', height: '34px', borderRadius: '10px', background: 'linear-gradient(135deg, #7c3aed 0%, #3b82f6 100%)', display: 'flex', alignItems: 'center', justifyContent: 'center', color: '#fff', fontWeight: '900', fontSize: '0.95rem', cursor: 'pointer', boxShadow: '0 4px 12px rgba(124, 58, 237, 0.3)', border: '1px solid rgba(255,255,255,0.1)', transition: 'transform 0.2s' }} onMouseEnter={(e) => e.currentTarget.style.transform = 'scale(1.05)'} onMouseLeave={(e) => e.currentTarget.style.transform = 'scale(1)'}>
                S
              </div>
            </div>
          </div>
        )}
      </div>
    </div>
  );
};

export default Header;
