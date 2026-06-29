// components/sections/architects-philosophy.tsx
'use client';

import { motion } from 'framer-motion';
import { Typography } from '@/components/ui/typography';

export function ArchitectsPhilosophy() {
    return (
        <section id="architects" className="relative w-full min-h-screen bg-aethera-black z-20 px-6 sm:px-12 py-32 border-t border-aethera-gray-900/50 flex items-center justify-center">
            <div className="w-full max-w-[1800px] mx-auto grid grid-cols-1 lg:grid-cols-12 gap-16 items-center">

                {/* Left Side: Heavy Massive Typographic Statement */}
                <div className="lg:col-span-7 flex flex-col gap-8 text-left">
                    <Typography variant="mono" className="text-aethera-gold tracking-[0.5em]">
                        DESIGN PHILOSOPHY // THE ARCHITECTS
                    </Typography>
                    <div className="space-y-6 max-w-2xl">
                        <Typography variant="h1" className="text-aethera-platinum text-3xl sm:text-5xl lg:text-6xl normal-case font-light leading-tight">
                            “We do not build structures. We sculpt silence out of geological masses.”
                        </Typography>
                        <Typography variant="body-large" className="text-aethera-gray-400">
                            Aethera was conceptualized by the vanguard studio KRONOS-MONOLITH as an exercise in architectural absolute reduction. By stripping out decorative clutter, the interface uncovers the raw, unyielding relationship between light, shadow, and heavy structural form.
                        </Typography>
                    </div>
                </div>

                {/* Right Side: High-End Asymmetric Frame Reveal */}
                <div className="lg:col-span-5 w-full flex justify-center relative">
                    <motion.div
                        initial={{ opacity: 0, scale: 0.95 }}
                        whileInView={{ opacity: 1, scale: 1 }}
                        viewport={{ once: true, margin: '-15%' }}
                        transition={{ type: 'spring', stiffness: 40, damping: 20 }}
                        className="w-full h-[65vh] sm:w-[80%] lg:w-full overflow-hidden relative border border-aethera-gray-800/40 group group-hover:border-aethera-gold/20 transition-colors duration-700"
                    >
                        <img
                            src="/assets/VOL_PRM_01.jpg"
                            alt="Architectural Material Close-up"
                            className="w-full h-full object-cover object-center scale-110 group-hover:scale-100 transition-transform duration-1000"
                            loading="lazy"
                        />

                        {/* Absolute Geometric Blueprint Overlay Panel */}
                        <div className="absolute inset-0 bg-aethera-black/30 group-hover:bg-transparent transition-colors duration-700" />
                        <div className="absolute bottom-6 left-6 z-30 bg-aethera-dark/90 backdrop-blur-md p-4 border border-white/5 text-left">
                            <Typography variant="mono" className="text-aethera-gold block text-[9px] mb-1">
                                MATRICES ID // 098.X
                            </Typography>
                            <Typography variant="caption" className="text-aethera-platinum tracking-wider text-[10px] block font-bold">
                                KRONOS-MONOLITH LABS © 2026
                            </Typography>
                        </div>
                    </motion.div>
                </div>

            </div>
        </section>
    );
}