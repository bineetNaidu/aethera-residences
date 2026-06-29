// components/ui/backdrop-engine.tsx
'use client';

import React, { useState, useEffect, useRef } from 'react';
import { HERO_BACKDROP_ASSET } from '../../config/assets';
import { Typography } from './typography';
import { motion } from 'framer-motion';

export function BackdropEngine() {
    const [isVideoLoaded, setIsVideoLoaded] = useState(false);
    const [isMuted, setIsMuted] = useState(true);
    const videoRef = useRef<HTMLVideoElement>(null);

    useEffect(() => {
        const video = videoRef.current;
        if (!video) return;

        if (video.readyState >= 3) {
            setIsVideoLoaded(true);
        }
    }, []);

    const toggleAudio = () => {
        if (!videoRef.current) return;
        videoRef.current.muted = !videoRef.current.muted;
        setIsMuted(videoRef.current.muted);
    };

    return (
        <div className="fixed inset-0 w-full h-screen overflow-hidden bg-aethera-black z-0 select-none pointer-events-none">
            {/* Premium High-Fidelity Fallback Frame */}
            <img
                src={HERO_BACKDROP_ASSET.fallbackImage}
                alt="Aethera Space Concept"
                className={`w-full h-full object-cover transition-opacity duration-1000 object-center absolute inset-0 ${isVideoLoaded ? 'opacity-0' : 'opacity-60'
                    }`}
                loading="eager"
            />

            {/* Hardware-Accelerated Looping Video Layer */}
            <video
                ref={videoRef}
                autoPlay
                loop
                muted
                playsInline
                controls={false}
                disablePictureInPicture
                controlsList="nodownload nofullscreen noremoteplayback"
                onContextMenu={(e) => e.preventDefault()}
                onLoadedData={() => setIsVideoLoaded(true)}
                className={`absolute inset-0 w-full h-full object-cover object-center transition-opacity duration-1000 ${isVideoLoaded ? 'opacity-85' : 'opacity-0'
                    }`}
            >
                <source src={HERO_BACKDROP_ASSET.videoUrl} type="video/mp4" />
            </video>

            {/* Sophisticated Editorial Vignette Filters */}
            <div className="absolute inset-0 bg-linear-to-t from-aethera-black via-transparent to-aethera-black/90 z-10" />
            <div className="absolute inset-0 bg-linear-to-r from-aethera-black via-transparent to-aethera-black/40 z-10" />

            {/* Subtle Micro-Grid Matrix Overlay */}
            <div
                className="absolute inset-0 z-10 opacity-[0.02] pointer-events-none"
                style={{
                    backgroundImage: `linear-gradient(to right, #ffffff 1px, transparent 1px), linear-gradient(to bottom, #ffffff 1px, transparent 1px)`,
                    backgroundSize: '50px 50px',
                }}
            />

            {/* Bespoke Luxury Audio Control Interface Overlay */}
            {isVideoLoaded && (
                <motion.div
                    initial={{ opacity: 0 }}
                    animate={{ opacity: 1 }}
                    transition={{ delay: 1 }}
                    className="absolute bottom-8 right-6 sm:right-12 z-30 pointer-events-auto"
                >
                    <button
                        onClick={toggleAudio}
                        data-interactive="true"
                        aria-label="Toggle Environment Audio"
                        className="flex items-center gap-3 bg-transparent border-0 outline-none group cursor-none"
                    >
                        {/* Minimal Geometric Audio Frequency Waveform Indicator */}
                        <div className="flex items-end gap-[3px] h-3 w-4 justify-center">
                            <span className={`w-px bg-aethera-gold transition-all duration-300 ${isMuted ? 'h-1' : 'h-3 animate-pulse'}`} />
                            <span className={`w-px bg-aethera-gold transition-all duration-300 ${isMuted ? 'h-1' : 'h-2 animate-pulse [animation-delay:0.15s]'}`} />
                            <span className={`w-px bg-aethera-gold transition-all duration-300 ${isMuted ? 'h-1' : 'h-3 animate-pulse [animation-delay:0.3s]'}`} />
                        </div>

                        <Typography
                            variant="mono"
                            className="text-[10px] text-aethera-platinum/50 group-hover:text-aethera-gold transition-colors duration-300"
                        >
                            AMBIECE // {isMuted ? 'MUTED' : 'ACTIVE'}
                        </Typography>
                    </button>
                </motion.div>
            )}
        </div>
    );
}