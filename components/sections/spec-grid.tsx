// components/sections/spec-grid.tsx
'use client';

import React from 'react';
import { motion } from 'framer-motion';
import { Typography } from '../ui/typography';

interface SpecItem {
  id: string;
  metric: string;
  label: string;
  description: string;
}

const SPEC_DATA: SpecItem[] = [
  { id: '01', metric: '42,450 SQ FT', label: 'Internal Footprint', description: 'Monolithic continuous volume slab programming.' },
  { id: '02', metric: '24° 51’ N', label: 'Geographic Vector', description: 'Subterranean coastal integration grid points.' },
  { id: '03', metric: 'MATTE CHARCOAL', label: 'Material Archetype', description: 'Raw poured aggregate mixed with obsidian shards.' },
  { id: '04', metric: '900 TONS', label: 'Structural Shell Weight', description: 'Reinforced seismic-damped structural armor frames.' }
];

export function SpecGrid() {
  return (
    <section id="concept" className="relative w-full min-h-screen bg-aethera-dark z-20 px-6 sm:px-12 py-32 border-t border-aethera-gray-900/50 flex flex-col justify-center">
      <div className="w-full max-w-[1800px] mx-auto grid grid-cols-1 lg:grid-cols-12 gap-16 lg:gap-12 items-start">
        
        {/* Section Heading Metadata - Expanded to 5 Columns to Guarantee Space */}
        <div className="lg:col-span-5 flex flex-col gap-6 lg:sticky lg:top-32 h-fit text-left">
          <Typography variant="mono" className="text-aethera-gold tracking-[0.4em]">
            METRIC DEFINITIONS
          </Typography>
          <Typography variant="h1" className="text-aethera-platinum wrap-break-word">
            Structural <br />
            Parameters
          </Typography>
          <Typography variant="body" className="max-w-md mt-2">
            Every geometric vertex complies with strict structural calculations, guaranteeing continuous structural stability against extreme subterranean environmental wear vectors.
          </Typography>
        </div>

        {/* Specification Metrics Grid - Adjusted to 7 Columns */}
        <div className="lg:col-span-7 grid grid-cols-1 sm:grid-cols-2 gap-x-12 gap-y-16 w-full text-left">
          {SPEC_DATA.map((spec, index) => (
            <motion.div
              key={spec.id}
              initial={{ opacity: 0, y: 30 }}
              whileInView={{ opacity: 1, y: 0 }}
              viewport={{ once: true, margin: '-10% 0px' }}
              transition={{ type: 'spring', stiffness: 60, damping: 20, delay: index * 0.1 }}
              className="group border-b border-aethera-gray-800/40 pb-8 flex flex-col gap-6 justify-between transition-colors duration-500 hover:border-aethera-gold/40"
            >
              <div className="flex justify-between items-baseline gap-4">
                <Typography variant="mono" className="text-aethera-gray-400/50 group-hover:text-aethera-gold transition-colors duration-500">
                  // {spec.id}
                </Typography>
                <Typography variant="mono" className="text-aethera-platinum font-semibold tracking-normal whitespace-nowrap">
                  {spec.metric}
                </Typography>
              </div>
              
              <div className="space-y-2">
                <Typography variant="h3" className="text-sm font-medium tracking-widest text-aethera-platinum">
                  {spec.label}
                </Typography>
                <Typography variant="body" className="text-xs text-aethera-gray-400/70 leading-relaxed">
                  {spec.description}
                </Typography>
              </div>
            </motion.div>
          ))}
        </div>

      </div>
    </section>
  );
}