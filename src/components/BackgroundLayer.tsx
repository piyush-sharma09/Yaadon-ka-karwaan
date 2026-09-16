import React, { useState, useEffect } from 'react';
import { themeManager } from '../services/themeManager';
import { ThemeConfig } from '../types';

export const BackgroundLayer: React.FC = React.memo(() => {
  const [activeTheme, setActiveTheme] = useState<ThemeConfig>(() => themeManager.getCurrentTheme());

  useEffect(() => {
    const unsubscribe = themeManager.subscribe((theme) => {
      setActiveTheme(theme);
    });
    return unsubscribe;
  }, []);

  return (
    <div
      id="main-background-layer"
      aria-hidden="true"
      className="fixed inset-0 w-full h-full z-0 overflow-hidden pointer-events-none select-none transition-colors duration-700"
      style={{ backgroundColor: activeTheme.fallbackBgColor }}
    >
      {/* Modern High-Performance Responsive Background Image with WebP & AVIF */}
      <picture className="w-full h-full pointer-events-none select-none">
        {/* Mobile Portrait (WebP -> AVIF -> PNG) */}
        {activeTheme.portraitWebpMobile && (
          <source
            media="(max-width: 768px) and (orientation: portrait)"
            type="image/webp"
            srcSet={activeTheme.portraitWebpMobile}
          />
        )}
        {activeTheme.portraitAvifMobile && (
          <source
            media="(max-width: 768px) and (orientation: portrait)"
            type="image/avif"
            srcSet={activeTheme.portraitAvifMobile}
          />
        )}
        {/* Desktop / Tablet Portrait */}
        {activeTheme.portraitWebp && (
          <source
            media="(orientation: portrait)"
            type="image/webp"
            srcSet={activeTheme.portraitWebp}
          />
        )}
        {activeTheme.portraitAvif && (
          <source
            media="(orientation: portrait)"
            type="image/avif"
            srcSet={activeTheme.portraitAvif}
          />
        )}
        <source
          media="(orientation: portrait)"
          srcSet={activeTheme.portraitBg}
        />

        {/* Mobile Landscape (WebP -> AVIF -> PNG) */}
        {activeTheme.landscapeWebpMobile && (
          <source
            media="(max-height: 600px) and (orientation: landscape)"
            type="image/webp"
            srcSet={activeTheme.landscapeWebpMobile}
          />
        )}
        {activeTheme.landscapeAvifMobile && (
          <source
            media="(max-height: 600px) and (orientation: landscape)"
            type="image/avif"
            srcSet={activeTheme.landscapeAvifMobile}
          />
        )}
        {/* Desktop Landscape */}
        {activeTheme.landscapeWebp && (
          <source
            media="(orientation: landscape)"
            type="image/webp"
            srcSet={activeTheme.landscapeWebp}
          />
        )}
        {activeTheme.landscapeAvif && (
          <source
            media="(orientation: landscape)"
            type="image/avif"
            srcSet={activeTheme.landscapeAvif}
          />
        )}
        <source
          media="(orientation: landscape)"
          srcSet={activeTheme.landscapeBg}
        />

        <img
          key={activeTheme.id}
          src={activeTheme.portraitWebpMobile || activeTheme.portraitWebp || activeTheme.portraitBg}
          alt=""
          aria-hidden="true"
          width={540}
          height={960}
          draggable={false}
          decoding="async"
          loading="eager"
          // @ts-ignore
          fetchPriority="low"
          referrerPolicy="no-referrer"
          onError={(e) => {
            // Gracefully hide broken image if custom file hasn't been uploaded yet
            (e.currentTarget as HTMLElement).style.display = 'none';
          }}
          className="absolute inset-0 w-full h-full object-cover object-center pointer-events-none select-none animate-in fade-in duration-700 transition-opacity"
        />
      </picture>

      {/* Subtle Atmospheric Enhancements (Kept minimal so theme artwork is 100% visible & vibrant) */}
      {activeTheme.id === 'monsoon-cafe' && (
        /* Very subtle soft rain mist */
        <div className="absolute inset-0 bg-[radial-gradient(ellipse_at_top,_var(--tw-gradient-stops))] from-blue-400/5 via-transparent to-transparent pointer-events-none" />
      )}

      {/* Gentle Edge Vignette for Top/Bottom Text Legibility (No heavy blackouts) */}
      <div className="absolute inset-0 bg-gradient-to-b from-black/30 via-transparent to-black/35 pointer-events-none" />
    </div>
  );
});

BackgroundLayer.displayName = 'BackgroundLayer';
