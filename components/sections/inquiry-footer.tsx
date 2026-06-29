// components/sections/inquiry-footer.tsx
'use client';

import React, { useState } from 'react';
import { motion } from 'framer-motion';
import { Typography } from '../ui/typography';
import { Magnetic } from '../ui/magnetic';

export function InquiryFooter() {
    const [formState, setFormState] = useState({ name: '', email: '', message: '' });
    const [isSubmitted, setIsSubmitted] = useState(false);

    const handleSubmission = (e: React.FormEvent) => {
        e.preventDefault();
        if (!formState.name || !formState.email) return;

        setIsSubmitted(true);
        setTimeout(() => {
            setIsSubmitted(false);
            setFormState({ name: '', email: '', message: '' });
        }, 4000);
    };

    return (
        <section id="inquire" className="relative w-full min-h-screen bg-aethera-black z-20 px-6 sm:px-12 pt-32 pb-12 border-t border-aethera-gray-900 flex flex-col justify-between">
            <div className="w-full max-w-[1800px] mx-auto grid grid-cols-1 lg:grid-cols-12 gap-16 lg:gap-8 items-start my-auto">

                {/* Left Side: Dynamic Invitation Copy */}
                <div className="lg:col-span-5 flex flex-col gap-6 text-left">
                    <Typography variant="mono" className="text-aethera-gold tracking-[0.5em]">
                        SECURE ACCESS // INQUIRE
                    </Typography>
                    <Typography variant="h1" className="text-aethera-platinum text-4xl lg:text-6xl font-bold leading-none uppercase">
                        Initiate <br />
                        Ownership
                    </Typography>
                    <Typography variant="body-large" className="text-aethera-gray-400 max-w-sm mt-2">
                        Private viewings are scheduled exclusively for verified accounts. Submit your parameters below to establish a direct communication channel with our architectural registry.
                    </Typography>
                </div>

                {/* Right Side: High-End Minimalist Form Module */}
                <div className="lg:col-span-7 w-full">
                    <form onSubmit={handleSubmission} className="w-full flex flex-col gap-10 text-left relative">

                        {/* Elegant Input Element Row */}
                        <div className="grid grid-cols-1 sm:grid-cols-2 gap-10 w-full">
                            <div className="flex flex-col gap-2 relative group w-full">
                                <input
                                    type="text"
                                    required
                                    placeholder="IDENTIFIER / FULL NAME"
                                    value={formState.name}
                                    onChange={(e) => setFormState({ ...formState, name: e.target.value })}
                                    className="w-full bg-transparent border-b border-aethera-gray-800 py-4 text-sm font-mono text-aethera-platinum tracking-wide placeholder-aethera-gray-400/30 focus:outline-none focus:border-aethera-gold transition-colors duration-500 uppercase"
                                />
                                <span className="absolute bottom-0 left-0 w-0 h-px bg-aethera-gold transition-all duration-500 group-focus-within:w-full" />
                            </div>

                            <div className="flex flex-col gap-2 relative group w-full">
                                <input
                                    type="email"
                                    required
                                    placeholder="SECURE EMAIL NODE"
                                    value={formState.email}
                                    onChange={(e) => setFormState({ ...formState, email: e.target.value })}
                                    className="w-full bg-transparent border-b border-aethera-gray-800 py-4 text-sm font-mono text-aethera-platinum tracking-wide placeholder-aethera-gray-400/30 focus:outline-none focus:border-aethera-gold transition-colors duration-500 uppercase"
                                />
                                <span className="absolute bottom-0 left-0 w-0 h-px bg-aethera-gold transition-all duration-500 group-focus-within:w-full" />
                            </div>
                        </div>

                        {/* Message Block Field */}
                        <div className="flex flex-col gap-2 relative group w-full">
                            <textarea
                                rows={3}
                                placeholder="ADDITIONAL STRUCTURAL PARAMETERS (OPTIONAL)"
                                value={formState.message}
                                onChange={(e) => setFormState({ ...formState, message: e.target.value })}
                                className="w-full bg-transparent border-b border-aethera-gray-800 py-4 text-sm font-mono text-aethera-platinum tracking-wide placeholder-aethera-gray-400/30 focus:outline-none focus:border-aethera-gold transition-colors duration-500 resize-none uppercase"
                            />
                            <span className="absolute bottom-0 left-0 w-0 h-px bg-aethera-gold transition-all duration-500 group-focus-within:w-full" />
                        </div>

                        {/* Luxury Premium Trigger Mechanism */}
                        <div className="flex flex-col sm:flex-row justify-between items-start sm:items-center gap-6 pt-4 w-full">
                            <Typography variant="mono" className="text-[10px] text-aethera-gray-400/40 tracking-wider">
                                // DATA ENCRYPTED DIRECT ROUTE
                            </Typography>

                            <Magnetic range={100} strength={0.5}>
                                <button
                                    type="submit"
                                    data-interactive="true"
                                    disabled={isSubmitted}
                                    className="w-full sm:w-auto px-10 py-4 border border-aethera-gold text-aethera-gold uppercase font-mono text-xs tracking-[0.2em] bg-transparent hover:bg-aethera-gold hover:text-aethera-black transition-all duration-500 focus:outline-none disabled:opacity-40 disabled:hover:bg-transparent disabled:hover:text-aethera-gold cursor-none text-center"
                                >
                                    {isSubmitted ? 'TRANSMISSION COMPLETE' : 'SUBMIT RECOGNITION'}
                                </button>
                            </Magnetic>
                        </div>
                    </form>
                </div>

            </div>

            {/* Structural Footer Meta Layout Elements Block */}
            <footer className="w-full max-w-[1800px] mx-auto mt-24 border-t border-aethera-gray-900/60 pt-16 flex flex-col gap-12">

                {/* Dynamic Spatial Blur Text Block */}
                <motion.div
                    initial={{ filter: 'blur(20px)', opacity: 0 }}
                    whileInView={{ filter: 'blur(0px)', opacity: 1 }}
                    viewport={{ once: true, margin: '-5%' }}
                    transition={{ duration: 1.5, ease: [0.16, 1, 0.3, 1] }}
                    className="w-full text-center select-none"
                >
                    <span className="font-display text-[11vw] font-black text-aethera-gray-900 tracking-tighter leading-none block uppercase">
                        AETHERA
                    </span>
                </motion.div>

                {/* Global Legal and Copyright Info */}
                <div className="flex flex-col sm:flex-row justify-between items-center gap-6 border-t border-aethera-gray-900/40 pt-8 text-center sm:text-left">
                    <Typography variant="mono" className="text-aethera-gray-400/40 text-[10px]">
                        © 2026 AETHERA RESIDENCES INC. ALL SYSTEM INTEL CONSERVED.
                    </Typography>

                    <div className="flex gap-8">
                        <Magnetic range={30} strength={0.25}>
                            <a href="#" data-interactive="true" className="font-mono text-[10px] text-aethera-gray-400/40 hover:text-aethera-gold transition-colors duration-300 uppercase">
                                TERMS OF SCARCITY
                            </a>
                        </Magnetic>
                        <Magnetic range={30} strength={0.25}>
                            <a href="#" data-interactive="true" className="font-mono text-[10px] text-aethera-gray-400/40 hover:text-aethera-gold transition-colors duration-300 uppercase">
                                ARCHITECTURAL POLICY
                            </a>
                        </Magnetic>
                    </div>
                </div>
            </footer>
        </section>
    );
}