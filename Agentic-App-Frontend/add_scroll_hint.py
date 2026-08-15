import os

filepath = 'src/components/learning/ContentArea.tsx'

with open(filepath, 'r', encoding='utf-8') as f:
    content = f.read()

# 1. Update imports
content = content.replace("import { ChevronLeft, ChevronRight, Maximize, Minimize } from 'lucide-react';", "import { ChevronLeft, ChevronRight, Maximize, Minimize, ChevronDown } from 'lucide-react';")

# 2. Add state and handlers
state_code = """
  const [isFullscreen, setIsFullscreen] = React.useState(false);
  const containerRef = React.useRef<HTMLDivElement>(null);
  const [showScrollHint, setShowScrollHint] = React.useState(false);

  const handleScroll = (e: React.UIEvent<HTMLDivElement>) => {
    if (e.currentTarget.scrollTop > 30) {
      setShowScrollHint(false);
    } else {
      checkScrollable();
    }
  };

  const checkScrollable = React.useCallback(() => {
    if (scrollRef.current) {
      if (scrollRef.current.scrollHeight > scrollRef.current.clientHeight + 20 && scrollRef.current.scrollTop <= 30) {
        setShowScrollHint(true);
      } else {
        setShowScrollHint(false);
      }
    }
  }, []);

  React.useEffect(() => {
    checkScrollable();
    const timeout = setTimeout(checkScrollable, 1000); // Check after render/animations
    window.addEventListener('resize', checkScrollable);
    return () => {
      clearTimeout(timeout);
      window.removeEventListener('resize', checkScrollable);
    };
  }, [activeTaskId, dayData, checkScrollable]);

  const toggleFullscreen = () => {
"""

content = content.replace("  const [isFullscreen, setIsFullscreen] = React.useState(false);\n  const containerRef = React.useRef<HTMLDivElement>(null);\n\n  const toggleFullscreen = () => {", state_code)

# 3. Add onScroll to the scroll container
content = content.replace("<div ref={scrollRef} style={{ flex: 1, display: 'flex', flexDirection: 'column', overflowY: 'auto', minHeight: 0, background: '#000000', zoom: 0.9, paddingBottom: '80px' }}>", "<div onScroll={handleScroll} ref={scrollRef} style={{ flex: 1, display: 'flex', flexDirection: 'column', overflowY: 'auto', minHeight: 0, background: '#000000', zoom: 0.9, paddingBottom: '80px' }}>")

# 4. Add the scroll hint element
scroll_hint_html = """
        {/* Scroll Down Indicator */}
        <div className={`absolute bottom-24 left-1/2 -translate-x-1/2 flex flex-col items-center gap-1 z-40 pointer-events-none transition-opacity duration-500 animate-bounce ${showScrollHint ? 'opacity-100' : 'opacity-0'}`} style={{ color: 'rgba(255,255,255,0.4)' }}>
          <span style={{ fontSize: '0.75rem', letterSpacing: '2px', textTransform: 'uppercase', fontWeight: 700 }}>Scroll</span>
          <ChevronDown size={20} />
        </div>
"""

# Find the footer comment and insert before it
footer_marker = "{/* Universal Fixed Bottom Navigation Footer Bar (Pin Fixed at Bottom of Card) */}"
content = content.replace(footer_marker, scroll_hint_html + "\n        " + footer_marker)

with open(filepath, 'w', encoding='utf-8') as f:
    f.write(content)

print("Done adding scroll hint!")
