// components/ui/mobile-menu.tsx
'use client';

import { motion, Variants } from 'framer-motion';
import { NAVIGATION_LINKS } from '../../config/assets';
import { Typography } from './typography';

interface MobileMenuProps {
    isOpen: boolean;
    onClose: () => void;
}

export function MobileMenu({ isOpen, onClose }: MobileMenuProps) {
    const overlayVariants: Variants = {
        closed: {
            clipPath: 'circle(0% at 95% 5%)',
            transition: { type: 'tween', duration: 0.6, ease: [0.76, 0, 0.24, 1] },
        },
        open: {
            clipPath: 'circle(150% at 95% 5%)',
            transition: { type: 'tween', duration: 0.75, ease: [0.76, 0, 0.24, 1] },
        },
    };

    const navLinkVariants: Variants = {
        initial: { y: 60, opacity: 0 },
        animate: (index: number) => ({
            y: 0,
            opacity: 1,
            transition: { type: 'tween', duration: 0.5, delay: 0.2 + index * 0.08, ease: [0.215, 0.610, 0.355, 1.000] },
        }),
    };

    return (
        <motion.div
            initial="closed"
            animate={isOpen ? 'open' : 'closed'}
            variants={overlayVariants}
            className="fixed inset-0 w-full h-screen bg-aethera-dark z-40 flex flex-col justify-between p-8 pt-32"
        >
            <nav className="flex flex-col gap-6">
                {NAVIGATION_LINKS.map((link, index) => (
                    <div key={link.label} className="overflow-hidden">
                        <motion.a
                            href={link.href}
                            onClick={onClose}
                            custom={index}
                            variants={navLinkVariants}
                            initial="initial"
                            animate={isOpen ? 'animate' : 'initial'}
                            className="block group"
                        >
                            <Typography
                                variant="h2"
                                className="text-aethera-platinum/60 transition-colors duration-300 group-hover:text-aethera-gold"
                            >
                                {link.label}
                            </Typography>
                        </motion.a>
                    </div>
                ))}
            </nav>

            <div className="border-t border-aethera-gray-800 pt-8 flex flex-col gap-2">
                <Typography variant="mono" className="text-aethera-gray-400">
                    AETHERA RESIDENCES INC.
                </Typography>
                <Typography variant="caption" className="text-aethera-gray-400/50">
                    GLOBAL INQUIRIES: CORE@AETHERA.LUXURY
                </Typography>
            </div>
        </motion.div>
    );
}