// app/page.tsx
'use client';

import { useState } from 'react';
import { Preloader } from '../components/ui/preloader';
import { Typography } from '../components/ui/typography';
import { Magnetic } from '../components/ui/magnetic';

export default function Home() {
  const [loadingComplete, setLoadingComplete] = useState(false);

  return (
    <>
      {!loadingComplete && <Preloader onComplete={() => setLoadingComplete(true)} />}
      
      <section className="flex min-h-screen flex-col items-center justify-center px-8 py-24 text-center">
        <div className="space-y-4 mb-12">
          <Typography variant="mono" className="block text-center text-aethera-gold">
            System Operational // Interaction Module Initialized
          </Typography>
          <Typography variant="display" className="block text-aethera-platinum">
            Aethera
          </Typography>
          <Typography variant="h1" className="block text-aethera-gray-800">
            Residences
          </Typography>
        </div>

        {/* Proximity Interaction Testing Anchor */}
        <Magnetic range={80} strength={0.4}>
          <button 
            data-interactive="true"
            className="px-8 py-4 border border-aethera-gold text-aethera-gold uppercase font-mono text-xs tracking-widest bg-transparent transition-colors duration-300 hover:bg-aethera-gold hover:text-aethera-black focus:outline-none focus:ring-1 focus:ring-aethera-gold focus:ring-offset-2 focus:ring-offset-aethera-black"
          >
            Enter Residence Portal
          </button>
        </Magnetic>
      </section>
    </>
  );
}