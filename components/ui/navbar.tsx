// components/ui/navbar.tsx
'use client';

import { useState } from 'react';
import { motion, useScroll, useTransform } from 'framer-motion';
import { NAVIGATION_LINKS } from '../../config/assets';
import { Typography } from './typography';
import { Magnetic } from './magnetic';
import { MobileMenu } from './mobile-menu';

export function Navbar() {
    const [isMobileMenuOpen, setIsMobileMenuOpen] = useState(false);
    const { scrollY } = useScroll();

    // Directly driven hardware transformations completely decoupled from component states
    const navBackgroundOpacity = useTransform(scrollY, [0, 100], ['rgba(5, 5, 5, 0)', 'rgba(13, 13, 14, 0.85)']);
    const navBorderOpacity = useTransform(scrollY, [0, 100], ['rgba(30, 30, 33, 0)', 'rgba(30, 30, 33, 1)']);

    return (
        <>
            <motion.header
                style={{ backgroundColor: navBackgroundOpacity, borderColor: navBorderOpacity }}
                className="fixed top-0 left-0 w-full z-50 border-b px-6 sm:px-12 py-6 flex justify-between items-center backdrop-blur-xs transition-[padding] duration-500"
            >
                {/* Brand Monolith Identifier */}
                <Magnetic range={40} strength={0.2}>
                    <a href="#" data-interactive="true" className="group z-51">
                        <Typography variant="mono" className="text-aethera-platinum tracking-[0.4em] transition-colors duration-300 group-hover:text-aethera-gold">
                            AETHERA
                        </Typography>
                    </a>
                </Magnetic>

                {/* Structural Horizontal Links - Desktop Layout */}
                <nav className="hidden md:flex items-center gap-8">
                    {NAVIGATION_LINKS.map((link) => (
                        <Magnetic key={link.label} range={30} strength={0.25}>
                            <a
                                href={link.href}
                                data-interactive="true"
                                className="relative py-2 group text-xs font-mono uppercase tracking-widest text-aethera-platinum/70 transition-colors duration-300 hover:text-aethera-platinum"
                            >
                                {link.label}
                                <span className="absolute bottom-0 left-0 w-0 h-px bg-aethera-gold transition-all duration-300 group-hover:w-full" />
                            </a>
                        </Magnetic>
                    ))}
                </nav>

                {/* Dynamic Mobile Menu Execution Toggle */}
                <div className="md:hidden z-51">
                    <button
                        onClick={() => setIsMobileMenuOpen(!isMobileMenuOpen)}
                        aria-label="Toggle Interface Menu System"
                        data-interactive="true"
                        className="flex flex-col gap-1.5 p-2 bg-transparent border-0 outline-none cursor-none"
                    >
                        <span className={`w-6 h-px bg-aethera-platinum transition-all duration-300 ${isMobileMenuOpen ? 'rotate-45 translate-y-2 bg-aethera-gold' : ''}`} />
                        <span className={`w-6 h-px bg-aethera-platinum transition-all duration-200 ${isMobileMenuOpen ? 'opacity-0' : ''}`} />
                        <span className={`w-6 h-px bg-aethera-platinum transition-all duration-300 ${isMobileMenuOpen ? '-rotate-45 -translate-y-1.5 bg-aethera-gold' : ''}`} />
                    </button>
                </div>
            </motion.header>

            {/* Render Lifecycle Overlay */}
            <MobileMenu isOpen={isMobileMenuOpen} onClose={() => setIsMobileMenuOpen(false)} />
        </>
    );
}