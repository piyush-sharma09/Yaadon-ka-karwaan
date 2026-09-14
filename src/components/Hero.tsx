import React from 'react';

export const Hero: React.FC = React.memo(() => {
  return (
    <section 
      aria-label="Yaadon Ka Karwaan Hero Spotlight"
      className="relative z-10 w-full flex items-center justify-center pointer-events-none select-none my-auto"
    >
      {/* Semantic H1 heading structure for accessibility and search discoverability */}
      <h1 className="sr-only">
        Yaadon Ka Karwaan (यादों का कारवाँ) — Vintage Hindi Songs & Retro Bollywood Radio (1950s–2000s)
      </h1>

      {/* Hero Visual Container:
          - Mobile (<768px): visual height 68–75vh, rounded-[24px]
          - Tablet (768px–1023px): visual height ~72vh, rounded-[24px]
          - Desktop (>=1024px): maximum visual height 700px, max-w-[1440px], rounded-[28px]
          - Preserve full artwork without cropping (object-contain)
      */}
      <div className="relative w-full max-w-[1440px] mx-auto flex items-center justify-center animate-hero-enter">
        {/* Subtle Amber Ambient Glow Behind the Hero */}
        <div className="hero-amber-glow rounded-[24px] lg:rounded-[28px]" aria-hidden="true" />

        {/* Framing Container with Vignette & Film Grain */}
        <div className="relative w-full overflow-hidden rounded-[24px] lg:rounded-[28px] shadow-2xl shadow-black/80 flex items-center justify-center">
          <picture className="w-full flex items-center justify-center">
            {/* Desktop (>= 1024px): AVIF -> WebP -> JPG */}
            <source
              media="(min-width: 1024px)"
              type="image/avif"
              srcSet="/images/hero/hero-desktop.avif"
              sizes="(min-width:1024px) 1440px, 100vw"
            />
            <source
              media="(min-width: 1024px)"
              type="image/webp"
              srcSet="/images/hero/hero-desktop.webp"
              sizes="(min-width:1024px) 1440px, 100vw"
            />
            <source
              media="(min-width: 1024px)"
              type="image/jpeg"
              srcSet="/images/hero/hero-desktop.jpg"
              sizes="(min-width:1024px) 1440px, 100vw"
            />

            {/* Mobile / Tablet (< 1024px): AVIF -> WebP -> JPG */}
            <source
              type="image/avif"
              srcSet="/images/hero/hero-mobile.avif"
              sizes="(min-width:1024px) 1440px, 100vw"
            />
            <source
              type="image/webp"
              srcSet="/images/hero/hero-mobile.webp"
              sizes="(min-width:1024px) 1440px, 100vw"
            />

            {/* Fallback Image */}
            <img
              src="/images/hero/hero-mobile.jpg"
              alt="Yaadon Ka Karwaan nostalgic Hindi music collection featuring timeless Bollywood songs from the 1950s–2000s."
              width={1734}
              height={907}
              loading="eager"
              // @ts-ignore
              fetchPriority="high"
              decoding="async"
              sizes="(min-width:1024px) 1440px, 100vw"
              className="w-auto max-w-full h-[70vh] max-h-[74vh] md:h-[72vh] md:max-h-[72vh] lg:h-auto lg:max-h-[700px] object-contain hero-image-enhance rounded-[24px] lg:rounded-[28px]"
            />
          </picture>

          {/* Lightweight CSS Film-Grain Overlay (< 3% opacity) */}
          <div className="hero-film-grain" aria-hidden="true" />

          {/* Soft Edge Vignette Blending into Next Section */}
          <div className="hero-edge-vignette" aria-hidden="true" />
        </div>
      </div>
    </section>
  );
});

Hero.displayName = 'Hero';
