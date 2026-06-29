// app/page.tsx
'use client';

import { useState } from 'react';
import { motion } from 'framer-motion';
import { Preloader } from '../components/ui/preloader';
import { Navbar } from '../components/ui/navbar';
import { BackdropEngine } from '../components/ui/backdrop-engine';
import { Typography } from '../components/ui/typography';

export default function Home() {
  const [loadingComplete, setLoadingComplete] = useState(false);

  return (
    <>
      {!loadingComplete && <Preloader onComplete={() => setLoadingComplete(true)} />}

      {loadingComplete && <Navbar />}

      <div className="relative min-h-[180vh] w-full">
        <BackdropEngine />

        {/* Transient Viewport Hero Frame Overlays */}
        <section className="relative z-20 flex min-h-screen flex-col items-center justify-center px-6 text-center pt-24">
          <motion.div
            initial={{ opacity: 0, y: 40 }}
            animate={loadingComplete ? { opacity: 1, y: 0 } : {}}
            transition={{ type: 'spring', stiffness: 50, damping: 20, delay: 0.2 }}
            className="space-y-6 max-w-4xl"
          >
            <Typography variant="mono" className="block text-aethera-gold tracking-[0.5em]">
              VILLA MONOLITH ARCHITECTURE
            </Typography>
            <Typography variant="display" className="block text-aethera-platinum">
              Aethera
            </Typography>
            <Typography variant="body-large" className="max-w-xl mx-auto block text-aethera-platinum/80">
              Subterranean luxury spaces built within raw geological structures. Engineered for autonomous security and absolute architectural performance.
            </Typography>
          </motion.div>
        </section>
      </div>
    </>
  );
}