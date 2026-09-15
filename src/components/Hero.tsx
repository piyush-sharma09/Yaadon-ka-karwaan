import React from 'react';
import { ListMusic } from 'lucide-react';
import { Era } from '../types';
import { ERA_SEO_CONFIG } from '../config/eraSeoConfig';
import { navigate } from '../router';

interface HeroProps {
  era?: Era | null;
}

export const Hero: React.FC<HeroProps> = React.memo(({ era }) => {
  const eraData = era ? ERA_SEO_CONFIG[era] : null;

  if (!eraData) {
    return (
      <div className="relative z-10 flex flex-col items-center justify-center text-center px-4 py-2 sm:py-4 w-full max-w-[min(92vw,56rem)] mx-auto my-auto select-none pointer-events-none">
        {/* Semantic H1 heading structure for accessibility and search discoverability while preserving clean artwork */}
        <h1 className="sr-only">
          Yaadon Ka Karwaan (यादों का कारवाँ) — Vintage Hindi Songs & Retro Bollywood Radio (1950s–2000s)
        </h1>
        {/* Background artwork contains the primary logo; center stage kept clear and unblocked */}
      </div>
    );
  }

  return (
    <div className="relative z-10 flex flex-col items-center justify-center text-center px-3 sm:px-4 py-2 w-full max-w-[min(92vw,38rem)] mx-auto my-auto select-none">
      <div className="bg-zinc-950/80 backdrop-blur-md border border-amber-500/25 rounded-2xl px-4 py-3.5 sm:px-6 sm:py-4 shadow-2xl flex flex-col items-center gap-2 pointer-events-auto transition-all">
        <div className="flex items-center gap-2">
          <span className="text-[10px] sm:text-xs font-mono font-semibold px-2.5 py-0.5 rounded-full bg-amber-400/20 text-amber-300 border border-amber-400/30">
            {eraData.years}
          </span>
          <span className="text-[10px] sm:text-xs font-serif font-medium text-amber-200/80">
            {eraData.hindiLabel} • {eraData.englishSubLabel}
          </span>
        </div>

        <h1 className="text-sm sm:text-base md:text-lg font-bold font-serif text-amber-100 tracking-wide">
          {eraData.landing.h1}
        </h1>

        <p className="text-xs sm:text-sm text-stone-300 max-w-lg font-sans leading-relaxed">
          {eraData.landing.intro}
        </p>

        <div className="mt-1 flex items-center justify-center gap-2 pt-2 border-t border-white/10 w-full">
          <a
            href={`/${era}`}
            onClick={(e) => {
              e.preventDefault();
              navigate(`/${era}`);
            }}
            className="inline-flex items-center gap-1.5 px-3.5 py-1.5 rounded-full bg-gradient-to-r from-amber-400 to-amber-500 hover:from-amber-300 hover:to-amber-400 text-zinc-950 font-serif font-bold text-xs transition-all shadow-md active:scale-95 cursor-pointer"
          >
            <ListMusic className="w-3.5 h-3.5" />
            <span>View {era} Songs Queue & Tracklist ({eraData.trackCount} Classics)</span>
          </a>
        </div>
      </div>
    </div>
  );
});

Hero.displayName = 'Hero';
