import React from 'react';
import { Era } from '../types';
import { ERA_SEO_CONFIG } from '../config/eraSeoConfig';

interface HeroProps {
  era?: Era | null;
}

export const Hero: React.FC<HeroProps> = React.memo(({ era }) => {
  const eraData = era ? ERA_SEO_CONFIG[era] : null;

  return (
    <div className="relative z-10 flex flex-col items-center justify-center text-center px-4 py-2 sm:py-4 w-full max-w-[min(92vw,56rem)] mx-auto my-auto select-none pointer-events-none">
      {/* Semantic H1 heading structure for accessibility and search discoverability while preserving clean artwork */}
      <h1 className="sr-only">
        {eraData
          ? eraData.landing.h1
          : 'Yaadon Ka Karwaan (यादों का कारवाँ) — Vintage Hindi Songs & Retro Bollywood Radio (1950s–2000s)'}
      </h1>
      {/* Background artwork contains the primary logo; center stage kept clear and unblocked */}
    </div>
  );
});

Hero.displayName = 'Hero';

