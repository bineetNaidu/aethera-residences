// components/ui/preloader.tsx
'use client';

import React, { useEffect, useState } from 'react';
import { motion, AnimatePresence } from 'framer-motion';
import { Typography } from './typography';

interface PreloaderProps {
    onComplete: () => void;
}

export function Preloader({ onComplete }: PreloaderProps) {
    const [progress, setProgress] = useState(0);
    const [isDone, setIsDone] = useState(false);

    useEffect(() => {
        // Prevent document layout shift when mounting
        document.body.style.overflow = 'hidden';

        // Cinematic custom ticking acceleration pattern
        const interval = setInterval(() => {
            setProgress((prev) => {
                if (prev >= 100) {
                    clearInterval(interval);
                    setTimeout(() => {
                        setIsDone(true);
                    }, 600);
                    return 100;
                }
                const increments = [1, 2, 4, 7];
                const randomIncrement = increments[Math.floor(Math.random() * increments.length)];
                return Math.min(prev + randomIncrement, 100);
            });
        }, 40);

        return () => clearInterval(interval);
    }, []);

    const handleSequenceEnd = () => {
        document.body.style.overflow = 'unset';
        onComplete();
    };

    const words = ['ARCHITECTURAL', 'CYBER', 'LUXURY', 'AETHERA'];

    return (
        <AnimatePresence onExitComplete={handleSequenceEnd}>
            {!isDone && (
                <motion.div
                    className="fixed inset-0 bg-aethera-black z-99999 flex flex-col justify-between p-8 sm:p-12 md:p-16 select-none"
                    exit={{ y: '-100vh' }}
                    transition={{ type: 'tween', duration: 0.8, ease: [0.76, 0, 0.24, 1] }}
                >
                    {/* Metadata Header Line */}
                    <div className="flex justify-between items-start border-b border-aethera-gray-800 pb-6 w-full">
                        <Typography variant="mono" className="text-aethera-gray-400">
                            AETHERA INTEL v1.02
                        </Typography>
                        <Typography variant="mono" className="text-aethera-gold animate-pulse">
                            ESTABLISHING LINK...
                        </Typography>
                    </div>

                    {/* Staggered Typographic Sequence Space */}
                    <div className="flex flex-col items-start gap-2 my-auto overflow-hidden">
                        {words.map((word, index) => (
                            <div key={index} className="overflow-hidden h-fit">
                                <motion.div
                                    initial={{ y: '100%' }}
                                    animate={{ y: 0 }}
                                    transition={{
                                        type: 'tween',
                                        duration: 0.7,
                                        delay: index * 0.12,
                                        ease: [0.215, 0.610, 0.355, 1.000],
                                    }}
                                >
                                    <Typography
                                        variant={index === 3 ? 'display' : 'h1'}
                                        className={index === 3 ? 'text-aethera-gold' : 'text-aethera-platinum/20'}
                                    >
                                        {word}
                                    </Typography>
                                </motion.div>
                            </div>
                        ))}
                    </div>

                    {/* Core Numerical Status Array */}
                    <div className="flex justify-between items-end w-full border-t border-aethera-gray-800 pt-6">
                        <Typography variant="mono" className="text-aethera-gray-400">
                            PROJECT ARCHITECTURE SECURE
                        </Typography>
                        <div className="flex items-baseline gap-2">
                            <span className="font-mono text-4xl sm:text-5xl md:text-6xl font-bold tracking-tighter text-aethera-platinum">
                                {String(progress).padStart(3, '0')}
                            </span>
                            <Typography variant="mono" className="text-aethera-gold">
                                %
                            </Typography>
                        </div>
                    </div>
                </motion.div>
            )}
        </AnimatePresence>
    );
}