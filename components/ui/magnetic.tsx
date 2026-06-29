// components/ui/magnetic.tsx
'use client';

import React, { useRef, useState } from 'react';
import { motion } from 'framer-motion';
import { usePointerCapabilities } from '../../hooks/use-pointer-capabilities';

interface MagneticProps {
    children: React.ReactElement;
    range?: number;
    strength?: number;
}

export function Magnetic({ children, range = 60, strength = 0.35 }: MagneticProps) {
    const { isTouchDevice } = usePointerCapabilities();
    const elementRef = useRef<HTMLDivElement>(null);
    const [position, setPosition] = useState({ x: 0, y: 0 });

    const handleMouseMove = (event: React.MouseEvent) => {
        if (!elementRef.current) return;

        const { clientX, clientY } = event;
        const { left, top, width, height } = elementRef.current.getBoundingClientRect();

        // Calculate vector midpoints
        const centerX = left + width / 2;
        const centerY = top + height / 2;

        const deltaX = clientX - centerX;
        const deltaY = clientY - centerY;

        // Boundary logic verification
        const distance = Math.sqrt(deltaX * deltaX + deltaY * deltaY);

        if (distance < range) {
            setPosition({ x: deltaX * strength, y: deltaY * strength });
        } else {
            setPosition({ x: 0, y: 0 });
        }
    };

    const handleMouseLeave = () => setPosition({ x: 0, y: 0 });

    if (isTouchDevice) return children;

    return (
        <motion.div
            ref={elementRef}
            onMouseMove={handleMouseMove}
            onMouseLeave={handleMouseLeave}
            animate={{ x: position.x, y: position.y }}
            transition={{ type: 'spring', stiffness: 140, damping: 18, mass: 0.8 }}
            className="inline-block"
        >
            {children}
        </motion.div>
    )
}