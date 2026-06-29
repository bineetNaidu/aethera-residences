// components/sections/spec-grid.tsx
'use client';

import { useState } from 'react';
import { motion, AnimatePresence } from 'framer-motion';
import { Typography } from '../ui/typography';

interface NewSpecItem {
  id: string;
  metric: string;
  label: string;
  description: string;
  imageSrc: string;
}

const BRAND_SPEC_DATA: NewSpecItem[] = [
  {
    id: '01',
    metric: '42,450 SQ FT',
    label: 'Internal Footprint',
    description: 'Monolithic continuous volume slab programming mapped via laser grids.',
    imageSrc: '/assets/spec_footprint_blueprint.jpg',
  },
  {
    id: '02',
    metric: '24° 51’ N',
    label: 'Geographic Vector',
    description: 'Subterranean coastal integration coordinates built into volcanic rock walls.',
    imageSrc: '/assets/spec_coastline_vector.jpg',
  },
  {
    id: '03',
    metric: 'MATTE CHARCOAL',
    label: 'Material Archetype',
    description: 'Raw poured aggregate mixed with crushed obsidian and diamond facets.',
    imageSrc: '/assets/spec_concrete_macro.jpg',
  },
  {
    id: '04',
    metric: '900 TONS',
    label: 'Structural Shell Weight',
    description: 'Reinforced seismic-damped titanium frames protecting core volumes.',
    imageSrc: '/assets/spec_titanium_joint.jpg',
  }
];

export function SpecGrid() {
  const [hoveredIndex, setHoveredIndex] = useState<number | null>(null);

  return (
    <section id="concept" className="relative w-full min-h-screen bg-aethera-black z-20 py-24 md:py-32 border-t border-aethera-gray-900/50 flex flex-col justify-between">

      {/* Top Editorial Descriptive Section Layout Bar */}
      <div className="w-full max-w-[1800px] mx-auto px-6 sm:px-12 grid grid-cols-1 md:grid-cols-12 gap-8 mb-16 items-end text-left">
        <div className="md:col-span-6 space-y-3">
          <Typography variant="mono" className="text-aethera-gold tracking-[0.5em] block">
            SPECIFICATION INDEX // ARCHITECTURAL SYSTEM
          </Typography>
          <Typography variant="h1" className="text-aethera-platinum text-3xl sm:text-5xl lg:text-6xl font-black uppercase tracking-tighter leading-none">
            Structural <br /> Metrics
          </Typography>
        </div>
        <div className="md:col-span-6 lg:col-span-5 lg:col-start-8">
          <Typography variant="body-large" className="text-aethera-gray-400 text-sm sm:text-base leading-relaxed">
            Every geometric profile complies with absolute industrial tolerance levels, securing spatial stability against heavy geological shift vectors.
          </Typography>
        </div>
      </div>

      {/* Main Interactive Interface: The Architectural Tactile Slats */}
      <div className="w-full border-t border-aethera-gray-900/40 flex flex-col z-10 relative">
        {BRAND_SPEC_DATA.map((spec, index) => {
          const isCurrent = hoveredIndex === index;

          return (
            <div
              key={spec.id}
              onMouseEnter={() => setHoveredIndex(index)}
              onMouseLeave={() => setHoveredIndex(null)}
              className="w-full relative border-b border-aethera-gray-900/40 group overflow-hidden transition-colors duration-500 hover:bg-aethera-dark/20 text-left"
            >
              {/* Dynamic Expandable Artwork Layer - Hidden on mobile, pure performance tracking on desktop */}
              <motion.div
                initial={{ height: 0 }}
                animate={{ height: isCurrent ? '65vh' : '0px' }}
                transition={{ type: 'spring', stiffness: 120, damping: 22 }}
                className="hidden md:block w-full overflow-hidden relative bg-aethera-black"
              >
                <img
                  src={spec.imageSrc}
                  alt={spec.label}
                  className="w-full h-[65vh] object-cover object-center scale-105 opacity-40 group-hover:opacity-70 transition-all duration-[1.5s]"
                />
                <div className="absolute inset-0 bg-linear-to-r from-aethera-black via-transparent to-aethera-black/60" />
                <div className="absolute inset-0 bg-linear-to-b from-aethera-black/40 via-transparent to-aethera-black/20" />
              </motion.div>

              {/* Core Text Info Strip Row */}
              <div className="w-full max-w-[1800px] mx-auto px-6 sm:px-12 py-8 flex flex-col md:flex-row md:items-center justify-between gap-6 relative z-10">

                {/* ID & Base Descriptions */}
                <motion.div
                  animate={{ x: isCurrent ? 15 : 0 }}
                  transition={{ type: 'spring', stiffness: 150, damping: 20 }}
                  className="flex items-center gap-8 md:w-1/3"
                >
                  <Typography variant="mono" className="text-aethera-gray-500 group-hover:text-aethera-gold transition-colors duration-500">
                    // {spec.id}
                  </Typography>
                  <div className="space-y-1">
                    <Typography variant="h3" className="text-base font-bold text-aethera-platinum tracking-wider uppercase">
                      {spec.label}
                    </Typography>
                    <Typography variant="body" className="text-xs text-aethera-gray-400 max-w-xs block leading-relaxed opacity-60 group-hover:opacity-100 transition-opacity duration-500">
                      {spec.description}
                    </Typography>
                  </div>
                </motion.div>

                {/* Mobile View Background Image Injector Panel — Activates natively on small viewports */}
                <div className="md:hidden w-full h-[20vh] my-2 overflow-hidden border border-aethera-gray-900 relative">
                  <img src={spec.imageSrc} alt={spec.label} className="w-full h-full object-cover opacity-50" />
                  <div className="absolute inset-0 bg-linear-to-t from-aethera-black to-transparent" />
                </div>

                {/* Core Technical Variable Metrics */}
                <div className="text-left md:text-right flex flex-col justify-center">
                  <Typography
                    variant="mono"
                    className="text-xl sm:text-2xl md:text-3xl font-bold tracking-tight text-aethera-platinum transition-colors duration-500 group-hover:text-aethera-gold"
                  >
                    {spec.metric}
                  </Typography>
                </div>

              </div>

              {/* Edge Accents Indicators */}
              <div className="absolute top-0 left-0 w-1 h-0 bg-aethera-gold transition-all duration-500 group-hover:h-full" />
            </div>
          );
        })}
      </div>

      {/* Bottom Structural Indicator Lines Footer */}
      <div className="w-full max-w-[1800px] mx-auto px-6 sm:px-12 mt-16 flex justify-between items-center text-left">
        <Typography variant="mono" className="text-aethera-gray-600 text-[10px]">
          INDEX MATRIX RE-CALIBRATED // 2026
        </Typography>
        <span className="w-16 h-px bg-aethera-gray-900" />
      </div>

    </section>
  );
}