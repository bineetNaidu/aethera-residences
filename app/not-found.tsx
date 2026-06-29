// app/not-found.tsx
'use client';

import React from 'react';
import { motion } from 'framer-motion';
import { Typography } from '../components/ui/typography';
import { Magnetic } from '../components/ui/magnetic';

export default function NotFound() {
    return (
        <section className="relative w-full h-screen bg-aethera-black flex flex-col justify-between p-8 sm:p-12 md:p-16 select-none overflow-hidden">

            {/* Top Precision Status Bar */}
            <div className="flex justify-between items-start border-b border-aethera-gray-900 pb-6 w-full text-left">
                <Typography variant="mono" className="text-aethera-gold tracking-[0.4em]">
                    ROUTE INTERCEPT // TERMINAL ERROR
                </Typography>
                <Typography variant="mono" className="text-aethera-gray-500 hidden sm:block">
                    CODE: 0x404_VOID
                </Typography>
            </div>

            {/* Central Imposing Typographic Void */}
            <div className="flex flex-col items-center justify-center my-auto text-center gap-6 max-w-2xl mx-auto">
                <motion.div
                    initial={{ opacity: 0, filter: 'blur(10px)' }}
                    animate={{ opacity: 1, filter: 'blur(0px)' }}
                    transition={{ duration: 0.8, ease: [0.16, 1, 0.3, 1] }}
                    className="space-y-2"
                >
                    <span className="font-display text-[12vw] font-black tracking-tighter leading-none text-transparent bg-clip-text bg-linear-to-b from-aethera-platinum to-aethera-gray-900">
                        404
                    </span>
                    <Typography variant="h2" className="text-aethera-gold tracking-widest text-sm sm:text-base mt-2 block">
            // GEOMETRIC VECTOR DISPLACED
                    </Typography>
                </motion.div>

                <Typography variant="body" className="text-aethera-gray-400 text-sm leading-relaxed max-w-md">
                    The spatial matrix or archival coordinate line you are attempting to intercept does not exist within the current structural shell boundaries.
                </Typography>

                {/* Premium Magnetic Escape Route Button */}
                <div className="pt-6">
                    <Magnetic range={50} strength={0.3}>
                        <a
                            href="/"
                            data-interactive="true"
                            className="px-8 py-4 border border-aethera-platinum text-aethera-platinum uppercase font-mono text-xs tracking-widest bg-transparent transition-colors duration-500 hover:bg-aethera-platinum hover:text-aethera-black cursor-none block"
                        >
                            Return to Registry Portal
                        </a>
                    </Magnetic>
                </div>
            </div>

            {/* Bottom Technical Footnote */}
            <div className="w-full border-t border-aethera-gray-900 pt-6 flex justify-between items-center">
                <Typography variant="mono" className="text-aethera-gray-600 text-[10px]">
                    SYS_LOG // MATRIX_UNRESOLVED
                </Typography>
                <Typography variant="mono" className="text-aethera-gray-600 text-[10px]">
                    AETHERA CORE v1.0.2
                </Typography>
            </div>

            {/* Subtle Underlying Matrix Background Alignment Lines */}
            <div
                className="absolute inset-0 opacity-[0.01] pointer-events-none"
                style={{
                    backgroundImage: `linear-gradient(to right, #ffffff 1px, transparent 1px), linear-gradient(to bottom, #ffffff 1px, transparent 1px)`,
                    backgroundSize: '60px 60px',
                }}
            />
        </section>
    );
}