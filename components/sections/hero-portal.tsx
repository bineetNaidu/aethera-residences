// components/sections/hero-portal.tsx
'use client';

import React from 'react';
import { motion, useScroll, useTransform, Variants } from 'framer-motion';
import { Typography } from '../ui/typography';

export function HeroPortal() {
    const { scrollY } = useScroll();

    // High-performance parallax depth tracking vectors
    const textY = useTransform(scrollY, [0, 500], [0, 120]);
    const opacityFade = useTransform(scrollY, [0, 400], [1, 0]);

    const titleWords = ['AXIOMATIC', 'MONOLITH'];

    // Framer motion orchestration variants
    const containerVariants = {
        animate: {
            transition: { staggerChildren: 0.15, delayChildren: 0.4 }
        }
    };

    const wordVariants: Variants = {
        initial: { y: '100%' },
        animate: {
            y: 0,
            transition: { type: 'tween', duration: 0.85, ease: [0.16, 1, 0.3, 1] }
        }
    };

    return (
        <section className="relative min-h-screen w-full flex flex-col justify-end px-6 sm:px-12 pb-24 md:pb-32 z-20 overflow-hidden pointer-events-none">
            <motion.div
                style={{ y: textY, opacity: opacityFade }}
                className="w-full max-w-[1800px] mx-auto flex flex-col gap-8 md:gap-12"
            >
                {/* Secondary Meta Tag Header */}
                <div className="overflow-hidden">
                    <motion.div
                        initial={{ opacity: 0, y: 20 }}
                        animate={{ opacity: 1, y: 0 }}
                        transition={{ duration: 0.8, ease: [0.16, 1, 0.3, 1], delay: 0.2 }}
                    >
                        <Typography variant="mono" className="text-aethera-gold tracking-[0.6em] block">
                            PROJECT REVEAL // ARCHIVAL 001
                        </Typography>
                    </motion.div>
                </div>

                {/* Monolithic Split Text Reveal Grid */}
                <motion.div
                    variants={containerVariants}
                    initial="initial"
                    animate="animate"
                    className="flex flex-col gap-1 sm:gap-4 select-none"
                >
                    {titleWords.map((word, index) => (
                        <div key={index} className="overflow-hidden py-2 -my-2">
                            <motion.div variants={wordVariants} className="block">
                                <Typography
                                    variant="display"
                                    className={index === 1 ? 'text-transparent bg-clip-text bg-linear-to-r from-aethera-platinum via-aethera-platinum to-aethera-gray-800' : 'text-aethera-platinum'}
                                >
                                    {word}
                                </Typography>
                            </motion.div>
                        </div>
                    ))}
                </motion.div>

                {/* Fluid Column Layout Footer Paragraph */}
                <div className="grid grid-cols-1 md:grid-cols-12 gap-6 pt-8 border-t border-aethera-gray-800/60">
                    <div className="md:col-span-5 lg:col-span-4">
                        <motion.div
                            initial={{ opacity: 0 }}
                            animate={{ opacity: 1 }}
                            transition={{ duration: 1, delay: 0.8 }}
                        >
                            <Typography variant="body-large" className="text-aethera-platinum/90 leading-relaxed">
                                An immovable spatial sanctuary hand-carved into cold obsidian cliff formations, balancing absolute protection with forward-facing architectural clarity.
                            </Typography>
                        </motion.div>
                    </div>
                </div>
            </motion.div>
        </section>
    );
}