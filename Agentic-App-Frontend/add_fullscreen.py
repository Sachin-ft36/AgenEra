import os
import re

filepath = 'src/components/learning/ContentArea.tsx'

with open(filepath, 'r', encoding='utf-8') as f:
    content = f.read()

# 1. Update imports
content = content.replace("import { ChevronLeft, ChevronRight } from 'lucide-react';", "import { ChevronLeft, ChevronRight, Maximize, Minimize } from 'lucide-react';")

# 2. Add state and effect inside the component
state_code = """
  const [isFullscreen, setIsFullscreen] = React.useState(false);
  const containerRef = React.useRef<HTMLDivElement>(null);

  const toggleFullscreen = () => {
    if (!document.fullscreenElement) {
      containerRef.current?.requestFullscreen().catch(err => {
        console.error(`Error attempting to enable fullscreen: ${err.message}`);
      });
    } else {
      document.exitFullscreen();
    }
  };

  React.useEffect(() => {
    const handleFullscreenChange = () => {
      setIsFullscreen(!!document.fullscreenElement);
    };
    document.addEventListener('fullscreenchange', handleFullscreenChange);
    return () => document.removeEventListener('fullscreenchange', handleFullscreenChange);
  }, []);
"""

content = content.replace("const scrollRef = React.useRef<HTMLDivElement>(null);", "const scrollRef = React.useRef<HTMLDivElement>(null);" + state_code)

# 3. Add ref to the outer div and the button inside it
button_code = """
        <button
          onClick={toggleFullscreen}
          style={{
            position: 'absolute',
            top: '20px',
            right: '20px',
            zIndex: 1000,
            background: 'rgba(0,0,0,0.5)',
            border: '1px solid rgba(255,255,255,0.1)',
            borderRadius: '8px',
            padding: '8px',
            color: '#94a3b8',
            cursor: 'pointer',
            display: 'flex',
            alignItems: 'center',
            justifyContent: 'center',
            transition: 'all 0.2s'
          }}
          onMouseEnter={(e) => { e.currentTarget.style.color = '#fff'; e.currentTarget.style.background = 'rgba(255,255,255,0.1)'; }}
          onMouseLeave={(e) => { e.currentTarget.style.color = '#94a3b8'; e.currentTarget.style.background = 'rgba(0,0,0,0.5)'; }}
          title={isFullscreen ? "Exit Fullscreen" : "Enter Fullscreen"}
        >
          {isFullscreen ? <Minimize size={18} /> : <Maximize size={18} />}
        </button>
"""

# Replace the inner div definition to include ref and position relative (for the absolute button)
content = content.replace(
    "<div style={{ flex: 1, display: 'flex', flexDirection: 'column', background: '#000000', borderRadius: '14px', border: '1px solid #333', overflow: 'hidden', boxShadow: '0 8px 32px rgba(0,0,0,0.4)', height: '100%', maxHeight: '100%', minHeight: 0 }}>",
    f"<div ref={{containerRef}} style={{ flex: 1, display: 'flex', flexDirection: 'column', background: '#000000', borderRadius: '14px', border: '1px solid #333', overflow: 'hidden', boxShadow: '0 8px 32px rgba(0,0,0,0.4)', height: '100%', maxHeight: '100%', minHeight: 0, position: 'relative' }}>\n{button_code}"
)

with open(filepath, 'w', encoding='utf-8') as f:
    f.write(content)

print("Done!")
