import React, { useState, useEffect } from 'react';

interface NotFoundViewProps {
  onGoHome: () => void;
  onPlayRandomEra: () => void;
}

export const NotFoundView: React.FC<NotFoundViewProps> = ({
  onGoHome,
  onPlayRandomEra,
}) => {
  const [gifError, setGifError] = useState<boolean>(false);
  const [statusText, setStatusText] = useState<string>('404 FM');

  useEffect(() => {
    // Inject noindex, nofollow for strict SEO compliance on 404 page
    let metaRobots = document.querySelector('meta[name="robots"]') as HTMLMetaElement | null;
    const prevRobotsContent = metaRobots ? metaRobots.content : null;
    const prevTitle = typeof document !== 'undefined' ? document.title : '';

    if (!metaRobots) {
      metaRobots = document.createElement('meta');
      metaRobots.name = 'robots';
      document.head.appendChild(metaRobots);
    }
    metaRobots.content = 'noindex, nofollow';
    document.title = '404 FM • Signal Lost | Yaadon Ka Karwaan';

    return () => {
      if (metaRobots) {
        metaRobots.content = prevRobotsContent || 'index, follow, max-image-preview:large, max-snippet:-1, max-video-preview:-1';
      }
      if (prevTitle) {
        document.title = prevTitle;
      }
    };
  }, []);

  const handleGoBack = () => {
    if (typeof window !== 'undefined' && window.history.length > 1) {
      window.history.back();
    } else {
      onGoHome();
    }
  };

  return (
    <div className="relative min-h-[100vh] min-h-[100dvh] w-full flex flex-col items-center justify-center p-3 sm:p-6 bg-zinc-950 text-white selection:bg-amber-500 selection:text-black overflow-hidden select-none">
      {/* Subtle Ambient CSS Atmosphere (radial gradient + film grain) */}
      <div
        className="absolute inset-0 pointer-events-none z-0"
        style={{
          background: 'radial-gradient(ellipse at 50% 45%, rgba(245, 158, 11, 0.08) 0%, rgba(20, 20, 23, 0.6) 50%, rgba(9, 9, 11, 1) 90%)',
        }}
        aria-hidden="true"
      />
      <div className="hero-film-grain" aria-hidden="true" />

      {/* Main Vintage Radio 404 Card */}
      <main className="relative z-10 w-full max-w-lg mx-auto flex flex-col items-center justify-center p-5 sm:p-7 rounded-3xl bg-zinc-950/90 border border-amber-500/25 backdrop-blur-md shadow-2xl shadow-black/90 text-center overflow-hidden animate-hero-enter">
        {/* Amber Ambient Glow behind card */}
        <div className="hero-amber-glow" aria-hidden="true" />

        {/* Status Signal Badge */}
        <div className="inline-flex items-center gap-2 px-3 py-1 rounded-full bg-amber-500/10 border border-amber-500/30 mb-3 animate-signal-glow">
          <span className="w-2 h-2 rounded-full bg-amber-400 animate-ping" />
          <span className="text-[10px] sm:text-xs font-mono font-bold tracking-widest text-amber-300 uppercase">
            SIGNAL LOST
          </span>
        </div>

        {/* Main 404 FM Heading with Vinyl 0 */}
        <h1
          id="not-found-heading"
          aria-label="404 FM"
          className="text-5xl sm:text-6xl font-black text-amber-100 flex items-center justify-center gap-2 tracking-tight drop-shadow-md"
        >
          <span className="sr-only">404 FM</span>
          <span aria-hidden="true">4</span>
          <div
            className="tuner-vinyl-disc w-12 h-12 sm:w-14 sm:h-14 rounded-full border border-amber-500/40 relative flex items-center justify-center shadow-inner select-none"
            aria-hidden="true"
          >
            <div className="w-3 h-3 rounded-full bg-amber-400 shadow-[0_0_8px_#f59e0b]" />
          </div>
          <span aria-hidden="true">4</span>
          <span aria-hidden="true" className="text-lg sm:text-xl font-mono text-amber-400 font-bold ml-1 self-start pt-1">
            FM
          </span>
        </h1>

        {/* Narrative Subtitle */}
        <p className="mt-2 text-xs sm:text-sm text-zinc-300 max-w-md font-medium leading-relaxed">
          Looks like this page tuned into the wrong frequency.
        </p>

        {/* Personality Element: Shinchan GIF with Lightweight Static Radio Fallback */}
        {!gifError ? (
          <div className="mt-4 w-full max-w-[280px] sm:max-w-[320px] aspect-[16/9] rounded-2xl overflow-hidden border border-amber-500/30 shadow-lg bg-black/60 mx-auto flex items-center justify-center relative">
            <img
              src="/404/shinchain.gif"
              alt="Shinchan lost frequency animation"
              width={480}
              height={270}
              loading="eager"
              decoding="async"
              onError={() => setGifError(true)}
              className="w-full h-full object-cover select-none"
            />
          </div>
        ) : (
          /* Graceful Fallback: Analog Vintage Frequency Tuner Box */
          <div className="mt-4 w-full max-w-md p-3.5 sm:p-4 rounded-2xl bg-black/70 border border-zinc-800/90 shadow-inner flex flex-col gap-2.5">
            <div className="relative h-10 w-full bg-zinc-900/90 rounded-lg border border-zinc-800/80 overflow-hidden flex items-center px-3 sm:px-4">
              <div className="w-full flex justify-between items-center text-[10px] sm:text-xs font-mono text-zinc-400 select-none z-0">
                <span>88.1</span>
                <span>90.4</span>
                <span>94.3</span>
                <span>98.7</span>
                <span>101.2</span>
              </div>
              <div className="absolute inset-x-3 sm:inset-x-4 top-1 flex justify-between items-center pointer-events-none opacity-40">
                {Array.from({ length: 25 }).map((_, i) => (
                  <div
                    key={i}
                    className={`w-px bg-amber-400/70 ${i % 6 === 0 ? 'h-3 bg-amber-400' : 'h-1.5'}`}
                  />
                ))}
              </div>
              <div
                className="animate-tuner-needle absolute top-0 bottom-0 w-0.5 bg-amber-400 shadow-[0_0_10px_#f59e0b] z-10"
                aria-hidden="true"
              />
            </div>
            <div className="flex items-center justify-between px-1">
              <div className="flex items-center gap-2">
                <div className="w-2 h-2 rounded-full bg-amber-400" />
                <span className="font-mono text-xs text-amber-400 font-semibold tracking-wider">
                  {statusText}
                </span>
              </div>
              <div className="flex items-center gap-2">
                <span className="text-[10px] font-mono text-zinc-400 uppercase tracking-wider">
                  STATIC
                </span>
              </div>
            </div>
          </div>
        )}

        {/* Out of broadcast frequency indicator */}
        <div className="flex items-center justify-center gap-1.5 mt-2.5 text-[11px] font-mono text-amber-400/80">
          <span className="w-1.5 h-1.5 rounded-full bg-amber-400 animate-pulse" />
          <span>404.0 MHz • Out of Broadcast Range</span>
        </div>

        {/* Action Buttons (CTAs) */}
        <div className="mt-5 w-full flex flex-col sm:flex-row items-center justify-center gap-2.5">
          <button
            type="button"
            onClick={onGoHome}
            className="w-full sm:w-auto px-4 sm:px-5 py-2.5 rounded-xl bg-amber-500 hover:bg-amber-400 active:scale-95 text-zinc-950 font-bold text-xs sm:text-sm tracking-wide shadow-lg shadow-amber-500/20 transition-all duration-200 flex items-center justify-center gap-2 cursor-pointer focus-visible:ring-2 focus-visible:ring-amber-300"
          >
            <span>Tune Me Back Home</span>
            <span aria-hidden="true">→</span>
          </button>
          <button
            type="button"
            onClick={onPlayRandomEra}
            className="w-full sm:w-auto px-4 sm:px-5 py-2.5 rounded-xl bg-zinc-850 hover:bg-zinc-750 active:scale-95 text-amber-200 hover:text-white border border-amber-500/30 font-semibold text-xs sm:text-sm tracking-wide transition-all duration-200 flex items-center justify-center gap-2 cursor-pointer focus-visible:ring-2 focus-visible:ring-amber-300"
          >
            <span>Play a Random Era</span>
            <span aria-hidden="true">→</span>
          </button>
          <button
            type="button"
            onClick={handleGoBack}
            className="w-full sm:w-auto px-3.5 py-2.5 rounded-xl bg-zinc-900 hover:bg-zinc-800 active:scale-95 text-zinc-300 hover:text-white border border-zinc-700/80 font-medium text-xs sm:text-sm tracking-wide transition-all duration-200 flex items-center justify-center gap-1.5 cursor-pointer focus-visible:ring-2 focus-visible:ring-amber-300"
          >
            <span aria-hidden="true">←</span>
            <span>Go Back</span>
          </button>
        </div>

        {/* Nostalgic Supporting Line */}
        <p className="mt-4 text-[11px] text-zinc-400 italic">
          Every great song deserves to be heard.
        </p>
      </main>
    </div>
  );
};

export default NotFoundView;
