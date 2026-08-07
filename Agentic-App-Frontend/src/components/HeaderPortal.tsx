import { useEffect, useState } from 'react';
import { createPortal } from 'react-dom';

export const HeaderPortal = ({ children }: { children: React.ReactNode }) => {
  const [mounted, setMounted] = useState(false);
  
  useEffect(() => {
    setMounted(true);
  }, []);

  if (!mounted) return null;
  
  const el = document.getElementById('global-header-right-slot');
  if (!el) return null;

  return createPortal(children, el);
};
