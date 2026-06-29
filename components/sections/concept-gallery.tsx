// components/sections/concept-gallery.tsx
'use client';

import { useRef } from 'react';
import { motion, useScroll, useTransform } from 'framer-motion';
import { MOUNT_VOLUME_DATA } from '../../config/assets';
import { Typography } from '../ui/typography';

export function ConceptGallery() {
  const containerRef = useRef<HTMLDivElement>(null);
  
  // Track vertical progress across the 400vh scroll zone
  const { scrollYProgress } = useScroll({
    target: containerRef
  });

  // Map vertical downward scrolling to wide structural lateral movement
  const lateralTrackX = useTransform(scrollYProgress, [0, 1], ['0vw', '-220vw']);
  
  // Dynamic color flip parameters driven by scrolling track positions
  const typographyGlitchX = useTransform(scrollYProgress, [0, 0.5, 1], ['0px', '-40px', '20px']);

  return (
    <section 
      id="gallery" 
      ref={containerRef} 
      className="relative w-full h-[400vh] bg-aethera-black z-20"
    >
      {/* Fixed Viewport Interlock Window */}
      <div className="sticky top-0 h-screen w-full overflow-hidden bg-aethera-black flex items-center">
        
        {/* Massive Fixed Typographic Axis Layer - Pierces through moving media */}
        <div className="absolute inset-0 z-30 flex items-center pl-12 md:pl-24 pointer-events-none select-none mix-blend-difference">
          <motion.div style={{ x: typographyGlitchX }} className="flex flex-col">
            <Typography variant="mono" className="text-aethera-gold tracking-[0.8em] mb-4 text-xs">
              EXHIBITION // STRUCTURAL PANELS
            </Typography>
            <Typography variant="display" className="text-aethera-platinum text-[11vw] font-black tracking-tighter leading-[0.8]">
              SPATIAL<br />CONCEPT
            </Typography>
          </motion.div>
        </div>

        {/* Desktop View Engine: Continuous Towering Pillar Wall */}
        <motion.div 
          style={{ x: lateralTrackX }}
          className="hidden md:flex h-full items-center pl-[55vw] w-[350vw]"
        >
          {MOUNT_VOLUME_DATA.map((volume, index) => {
            // Track localized transformations relative to the track progress
            const startRange = index * 0.28;
            const endRange = startRange + 0.35;
            
            // Generate customized kinetic momentum arrays for each specific pillar
            const frameWidth = useTransform(scrollYProgress, [startRange, (startRange + endRange)/2, endRange], ['45vw', '60vw', '45vw']);
            const imageScale = useTransform(scrollYProgress, [startRange, (startRange + endRange)/2, endRange], [1.15, 1.0, 1.15]);

            return (
              <motion.div
                key={volume.id}
                style={{ width: frameWidth }}
                className="h-screen shrink-0 relative border-r border-aethera-black/40 overflow-hidden group"
              >
                {/* Towering Panoramic Frame Window */}
                <motion.img
                  src={volume.imageSrc}
                  alt={volume.headline}
                  style={{ scale: imageScale }}
                  className="absolute inset-0 w-full h-full object-cover object-center origin-center transition-transform duration-1000"
                  loading="lazy"
                />

                {/* Micro Dark Vignette Mask Layer */}
                <div className="absolute inset-0 bg-linear-to-t from-aethera-black via-transparent to-transparent opacity-80" />

                {/* Minimalist Micro Ticker Overlay - Anchored to absolute bottom edge */}
                <div className="absolute bottom-12 left-12 right-12 z-40 flex justify-between items-end transition-opacity duration-500 opacity-60 group-hover:opacity-100">
                  <div className="flex flex-col gap-2 max-w-xs text-left">
                    <Typography variant="mono" className="text-aethera-gold text-[10px]">
                      // DATA BLOCK {volume.id}
                    </Typography>
                    <Typography variant="h3" className="text-sm font-bold text-aethera-platinum tracking-widest uppercase">
                      {volume.headline}
                    </Typography>
                    <Typography variant="body" className="text-[11px] text-aethera-gray-400 leading-relaxed">
                      {volume.narrative}
                    </Typography>
                  </div>

                  <div className="flex flex-col gap-1 text-right">
                    <Typography variant="mono" className="text-aethera-platinum text-[11px]">
                      {volume.specCode}
                    </Typography>
                    <Typography variant="caption" className="text-aethera-gray-400/70 text-[9px] tracking-widest">
                      {volume.coordinates}
                    </Typography>
                  </div>
                </div>

                {/* Technical Boundary Indicator Lines */}
                <div className="absolute top-0 bottom-0 left-0 w-px bg-white/5" />
                <div className="absolute top-0 bottom-0 right-0 w-px bg-white/5" />
              </motion.div>
            );
          })}
        </motion.div>

        {/* Mobile View Engine: High-End Fluid Digital Magazine Stack */}
        <div className="md:hidden w-full h-full overflow-y-auto px-6 py-32 flex flex-col gap-24 relative z-40 bg-aethera-black/90 backdrop-blur-md">
          <div className="space-y-3">
            <Typography variant="mono" className="text-aethera-gold tracking-[0.5em]">
              VOLUME OVERVIEW
            </Typography>
            <Typography variant="h1" className="text-4xl font-bold tracking-tight text-aethera-platinum">
              Spatial Concept
            </Typography>
          </div>

          {MOUNT_VOLUME_DATA.map((volume) => (
            <div key={volume.id} className="flex flex-col gap-6 border-b border-aethera-gray-900 pb-12 w-full text-left">
              <div className="w-full h-[35vh] overflow-hidden border border-aethera-gray-800/20">
                <img 
                  src={volume.imageSrc} 
                  alt={volume.headline} 
                  className="w-full h-full object-cover object-center"
                  loading="lazy"
                />
              </div>
              <div className="flex justify-between items-start gap-4">
                <div className="space-y-1">
                  <Typography variant="mono" className="text-aethera-gold text-[10px]">
                    // {volume.specCode}
                  </Typography>
                  <Typography variant="h2" className="text-xl font-bold text-aethera-platinum">
                    {volume.headline}
                  </Typography>
                  <Typography variant="body" className="text-xs text-aethera-gray-400 mt-1">
                    {volume.narrative}
                  </Typography>
                </div>
                <Typography variant="mono" className="text-aethera-gray-500 text-[10px] shrink-0 pt-1">
                  {volume.id}
                </Typography>
              </div>
            </div>
          ))}
        </div>

      </div>
    </section>
  );
}