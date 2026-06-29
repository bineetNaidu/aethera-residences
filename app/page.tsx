// app/page.tsx
'use client';

import { useState } from 'react';
import { motion } from 'framer-motion';
import { Preloader } from '../components/ui/preloader';
import { Navbar } from '../components/ui/navbar';
import { BackdropEngine } from '../components/ui/backdrop-engine';
import { Typography } from '../components/ui/typography';
import { HeroPortal } from '@/components/sections/hero-portal';
import { SpecGrid } from '@/components/sections/spec-grid';
import { ConceptGallery } from '@/components/sections/concept-gallery';
import { ArchitectsPhilosophy } from '@/components/sections/architects-philosophy';
import { InquiryFooter } from '@/components/sections/inquiry-footer';

export default function Home() {
  const [loadingComplete, setLoadingComplete] = useState(false);

  return (
    <>
      {/* Absolute Layer Systems */}
      {!loadingComplete && <Preloader onComplete={() => setLoadingComplete(true)} />}
      {loadingComplete && <Navbar />}

      <div className="relative w-full bg-aethera-black">
        {/* Continuous Backdrop Visual Loop Context */}
        <BackdropEngine />

        {/* Structural Viewport Page Stack */}
        <HeroPortal />
        <SpecGrid />
        <ConceptGallery />
        <ArchitectsPhilosophy />
        <InquiryFooter />
      </div>
    </>
  );
}