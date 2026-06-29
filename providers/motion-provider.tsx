// providers/motion-provider.tsx
'use client';

import React, { createContext, useContext, useEffect, useState } from 'react';
import { MotionConfig, Transition } from 'framer-motion';

interface MotionContextProps {
  prefersReducedMotion: boolean;
}

const MotionContext = createContext<MotionContextProps>({ prefersReducedMotion: false });

export function MotionProvider({ children }: { children: React.ReactNode }) {
  const [prefersReducedMotion, setPrefersReducedMotion] = useState(false);

  useEffect(() => {
    const mediaQuery = window.matchMedia('(prefers-reduced-motion: reduce)');
    setPrefersReducedMotion(mediaQuery.matches);

    const handleMediaChange = (event: MediaQueryListEvent) => {
      setPrefersReducedMotion(event.matches);
    };

    mediaQuery.addEventListener('change', handleMediaChange);
    return () => mediaQuery.removeEventListener('change', handleMediaChange);
  }, []);

  // Premium Architectural Physics Rules: Heavy, deliberate inertia curves
  const luxuryTransitionConfig: Transition = prefersReducedMotion
    ? { type: 'tween', duration: 0.25, ease: 'linear' }
    : { type: 'spring', stiffness: 80, damping: 22, mass: 1.2 };

  return (
    <MotionContext.Provider value={{ prefersReducedMotion }}>
      <MotionConfig transition={luxuryTransitionConfig}>
        {children}
      </MotionConfig>
    </MotionContext.Provider>
  );
}

export const useMotionAccessibility = () => useContext(MotionContext);