// hooks/use-pointer-capabilities.ts
'use client';

import { useState, useEffect } from 'react';

export function usePointerCapabilities() {
  const [isTouchDevice, setIsTouchDevice] = useState(false);

  useEffect(() => {
    const monitorCapabilities = () => {
      const touchQuery = window.matchMedia('(pointer: coarse)');
      setIsTouchDevice(touchQuery.matches);
    };

    monitorCapabilities();
    const touchQuery = window.matchMedia('(pointer: coarse)');

    // Cross-browser event handling framework
    if (touchQuery.addEventListener) {
      touchQuery.addEventListener('change', monitorCapabilities);
      return () => touchQuery.removeEventListener('change', monitorCapabilities);
    }
  }, []);

  return { isTouchDevice };
}