// components/ui/backdrop-engine.tsx
'use client';

import React, { useState, useEffect, useRef } from 'react';
import { HERO_BACKDROP_ASSET } from '../../config/assets';

export function BackdropEngine() {
    const [isVideoLoaded, setIsVideoLoaded] = useState(false);
    const videoRef = useRef<HTMLVideoElement>(null);

    useEffect(() => {
        if (videoRef.current && videoRef.current.readyState >= 3) {
            setIsVideoLoaded(true);
        }
    }, []);

    return (
        <div className="absolute inset-0 w-full h-full overflow-hidden bg-aethera-black z-0 select-none pointer-events-none">
            {/* Editorial Structural Image Fallback */}
            <img
                src={HERO_BACKDROP_ASSET.fallbackImage}
                alt="Aethera Space Concept"
                className={`w-full h-full object-cover transition-opacity duration-1000 object-center absolute inset-0 ${isVideoLoaded ? 'opacity-0' : 'opacity-40'
                    }`}
                loading="eager"
            />

            {/* High-Performance HTML5 Streaming Stream */}
            <video
                ref={videoRef}
                autoPlay
                loop
                muted
                playsInline
                onCanPlayThrough={() => setIsVideoLoaded(true)}
                className={`absolute inset-0 w-full h-full object-cover object-center transition-opacity duration-1000 ${isVideoLoaded ? 'opacity-30' : 'opacity-0'
                    }`}
            >
                <source src={HERO_BACKDROP_ASSET.videoUrl} type="video/mp4" />
            </video>

            {/* Cyber-Luxury Layer Mask Matrices */}
            <div className="absolute inset-0 bg-linear-to-t from-aethera-black via-transparent to-aethera-black/80 z-10" />
            <div className="absolute inset-0 bg-linear-to-r from-aethera-black via-transparent to-aethera-black/40 z-10" />

            {/* Digital Precision Grid Line Overlay */}
            <div
                className="absolute inset-0 z-10 opacity-[0.03] pointer-events-none"
                style={{
                    backgroundImage: `linear-gradient(to right, #ffffff 1px, transparent 1px), linear-gradient(to bottom, #ffffff 1px, transparent 1px)`,
                    backgroundSize: '40px 40px',
                }}
            />
        </div>
    );
}