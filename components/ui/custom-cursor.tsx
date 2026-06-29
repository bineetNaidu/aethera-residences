// components/ui/custom-cursor.tsx
'use client';

import { useEffect, useState } from 'react';
import { motion, useMotionValue, useSpring } from 'framer-motion';
import { usePointerCapabilities } from '../../hooks/use-pointer-capabilities';

export function CustomCursor() {
  const { isTouchDevice } = usePointerCapabilities();
  const [isHovered, setIsHovered] = useState(false);
  const [isVisible, setIsVisible] = useState(false);

  // High-inertia physical properties for fluid architectural response
  const cursorX = useMotionValue(-100);
  const cursorY = useMotionValue(-100);

  const springConfig = { stiffness: 280, damping: 24, mass: 0.6 };
  const smoothX = useSpring(cursorX, springConfig);
  const smoothY = useSpring(cursorY, springConfig);

  useEffect(() => {
    if (isTouchDevice) return;

    const handleMouseMove = (event: MouseEvent) => {
      cursorX.set(event.clientX);
      cursorY.set(event.clientY);
      if (!isVisible) setIsVisible(true);
    };

    const handleMouseLeaveWindow = () => setIsVisible(false);
    const handleMouseEnterWindow = () => setIsVisible(true);

    // Context-aware interaction detection
    const handleMouseOver = (event: MouseEvent) => {
      const target = event.target as HTMLElement;
      const interactiveSelector = target.closest('a, button, [data-interactive="true"]');
      setIsHovered(!!interactiveSelector);
    };

    window.addEventListener('mousemove', handleMouseMove);
    document.addEventListener('mouseleave', handleMouseLeaveWindow);
    document.addEventListener('mouseenter', handleMouseEnterWindow);
    window.addEventListener('mouseover', handleMouseOver);

    return () => {
      window.removeEventListener('mousemove', handleMouseMove);
      document.removeEventListener('mouseleave', handleMouseLeaveWindow);
      document.removeEventListener('mouseenter', handleMouseEnterWindow);
      window.removeEventListener('mouseover', handleMouseOver);
    };
  }, [isTouchDevice, isVisible, cursorX, cursorY]);

  if (isTouchDevice || !isVisible) return null;

  return (
    <>
      {/* Precision Core Dot Anchor */}
      <motion.div
        className="fixed top-0 left-0 w-1.5 h-1.5 bg-aethera-gold rounded-full pointer-events-none z-9999 mix-blend-difference"
        style={{ x: smoothX, y: smoothY, translateX: '-50%', translateY: '-50%' }}
      />
      {/* Luxury Cinematic Outer Ring Wrapper */}
      <motion.div
        className="fixed top-0 left-0 border border-aethera-gold/40 rounded-full pointer-events-none z-9998 mix-blend-difference"
        style={{ x: smoothX, y: smoothY, translateX: '-50%', translateY: '-50%' }}
        animate={{
          width: isHovered ? 48 : 24,
          height: isHovered ? 48 : 24,
          backgroundColor: isHovered ? 'rgba(212, 175, 55, 0.15)' : 'rgba(212, 175, 55, 0)',
          borderColor: isHovered ? 'rgba(212, 175, 55, 1)' : 'rgba(212, 175, 55, 0.4)'
        }}
        transition={{ type: 'spring', stiffness: 300, damping: 25 }}
      />
    </>
  );
}