import React, { useEffect, useState, useRef, useCallback } from 'react';
import { youtubeProvider } from '../services/youtubeProvider';
import { loadCriticalAppAssets } from '../utils/criticalAssetLoader';

interface SplashLoaderProps {
  onFinish: () => void;
}

const MIN_SPLASH_DURATION_MS = 250; // Snappy minimum duration for rapid LCP while maintaining smooth fade
const MAX_SPLASH_DURATION_MS = 800; // Calibrated maximum duration preventing perceived hang

export const SplashLoader: React.FC<SplashLoaderProps> = React.memo(({ onFinish }) => {
  const [fadeState, setFadeState] = useState<'visible' | 'fading' | 'gone'>('visible');
  const [progress, setProgress] = useState<number>(0);
  const isDismissingRef = useRef<boolean>(false);

  const dismiss = useCallback(() => {
    if (isDismissingRef.current) return;
    isDismissingRef.current = true;

    setProgress(100);
    setFadeState('fading');
    setTimeout(() => {
      setFadeState('gone');
      onFinish();
    }, 250);
  }, [onFinish]);

  useEffect(() => {
    const startTime = Date.now();
    let assetsLoaded = false;
    let isCancelled = false;
    let rafId: number;

    // 1. Kick off critical asset loading (Logo, Active Theme Background)
    loadCriticalAppAssets().then(() => {
      assetsLoaded = true;
      const elapsed = Date.now() - startTime;
      if (elapsed >= MIN_SPLASH_DURATION_MS && !isCancelled) {
        dismiss();
      }
    });

    // 2. High-precision requestAnimationFrame ticker
    const tick = () => {
      if (isCancelled || isDismissingRef.current) return;

      const elapsed = Date.now() - startTime;

      if (assetsLoaded) {
        if (elapsed >= MIN_SPLASH_DURATION_MS) {
          dismiss();
          return;
        }
        const progressVal = Math.min(
          99,
          Math.floor(70 + (30 * (elapsed / MIN_SPLASH_DURATION_MS)))
        );
        setProgress((prev) => Math.max(prev, progressVal));
      } else {
        if (elapsed >= MAX_SPLASH_DURATION_MS) {
          dismiss();
          return;
        }
        const progressVal = Math.min(
          85,
          Math.floor((elapsed / MAX_SPLASH_DURATION_MS) * 85)
        );
        setProgress((prev) => Math.max(prev, progressVal));
      }

      rafId = requestAnimationFrame(tick);
    };

    rafId = requestAnimationFrame(tick);

    // 3. Fallback hard maximum timer
    const maxTimerId = setTimeout(() => {
      if (!isCancelled && !isDismissingRef.current) {
        dismiss();
      }
    }, MAX_SPLASH_DURATION_MS);

    return () => {
      isCancelled = true;
      cancelAnimationFrame(rafId);
      clearTimeout(maxTimerId);
    };
  }, [dismiss]);

  const handleSkip = () => {
    youtubeProvider.unlockPlaybackOnce();
    dismiss();
  };

  if (fadeState === 'gone') return null;

  return (
    <div
      id="retro-splash-screen"
      role="status"
      aria-live="polite"
      onClick={handleSkip}
      className={`fixed inset-0 z-[100] flex flex-col justify-between items-center px-4 py-8 sm:py-12 select-none cursor-pointer transition-all duration-500 ease-out bg-zinc-950 ${fadeState === 'fading' ? 'opacity-0 scale-[1.02] pointer-events-none' : 'opacity-100 scale-100 pointer-events-auto'
        }`}
      style={{
        paddingTop: 'max(2rem, env(safe-area-inset-top, 2rem))',
        paddingBottom: 'max(2.5rem, env(safe-area-inset-bottom, 2.5rem))',
        minHeight: '100dvh',
      }}
    >
      {/* Ambient Warm Golden Vignette Background */}
      <div className="absolute inset-0 bg-radial from-amber-950/35 via-zinc-950/95 to-zinc-950 pointer-events-none" />
      <div className="absolute top-1/2 left-1/2 -translate-x-1/2 -translate-y-1/2 w-[min(90vw,600px)] h-[min(90vw,600px)] rounded-full bg-amber-500/10 blur-3xl pointer-events-none" />

      {/* Top Spacer for perfect vertical balance across all screen heights */}
      <div className="w-full h-2 sm:h-6" />

      {/* CENTRE: ONLY SINGLE APP ICON (appicon.png) WITH PROGRESSIVE ZOOM-IN OVER TIME */}
      <div className="relative z-10 flex flex-col items-center justify-center text-center my-auto w-full max-w-sm px-4">
        {/* The App Icon Emblem */}
        <div className="relative animate-splash-zoom">
          {/* Subtle Outer Glow Ring */}
          <div className="absolute -inset-1.5 rounded-[30px] sm:rounded-[38px] bg-gradient-to-b from-amber-400/30 to-amber-600/10 blur-md" />

          <div className="relative w-28 h-28 xs:w-32 xs:h-32 sm:w-36 sm:h-36 md:w-40 md:h-40 rounded-[26px] sm:rounded-[34px] p-1 bg-gradient-to-b from-amber-300/40 via-white/10 to-amber-900/20 border border-amber-300/40 shadow-[0_16px_40px_rgba(0,0,0,0.85),0_0_25px_rgba(245,158,11,0.25)] flex items-center justify-center overflow-hidden">
            <img
              src="/appicon-256.webp"
              alt="Yaadon Ka Karwaan"
              width={160}
              height={160}
              referrerPolicy="no-referrer"
              decoding="async"
              fetchPriority="high"
              className="w-full h-full object-cover rounded-[22px] sm:rounded-[30px] pointer-events-none select-none shadow-inner"
              onError={(e) => {
                const target = e.target as HTMLImageElement;
                if (target.src !== '/appicon.webp') {
                  target.src = '/appicon.webp';
                } else {
                  target.style.display = 'none';
                }
              }}
            />
          </div>
        </div>

        {/* Brand Name */}
        <h1 className="mt-6 font-serif text-2xl xs:text-3xl sm:text-4xl font-bold tracking-wide bg-gradient-to-r from-amber-100 via-amber-200 to-amber-400 bg-clip-text text-transparent drop-shadow-[0_2px_10px_rgba(0,0,0,0.8)]">
          यादों का कारवाँ
        </h1>
        <p className="mt-1 text-xs xs:text-sm text-amber-200/70 font-sans tracking-[0.2em] uppercase font-medium">
          Yaadon Ka Karwaan
        </p>
      </div>

      {/* BOTTOM: Tagline & Realtime Loading Percentage % Filling Line */}
      <div className="relative z-10 w-full max-w-[290px] xs:max-w-[330px] sm:max-w-[380px] flex flex-col items-center text-center gap-3.5 sm:gap-4">

        {/* Professional Tagline */}
        <div className="space-y-1">
          <p className="text-sm xs:text-base sm:text-lg font-serif font-medium text-amber-200/95 tracking-wide drop-shadow-[0_2px_4px_rgba(0,0,0,0.8)]">
            यादें जो, दिल के करीब हैं...
          </p>
          <p className="text-[11px] xs:text-xs sm:text-sm text-stone-300/70 font-sans tracking-wider">
            1950s to 2000s — Over 5 decades of Bollywood nostalgia.
          </p>
        </div>

        {/* Loading Bar with Upside Realtime Percentage % */}
        <div className="w-full flex flex-col items-center gap-2 pt-1">

          {/* Top Label & Dynamic Percentage % */}
          <div className="w-full flex items-center justify-between text-xs font-mono px-0.5">
            <span className="text-amber-300 font-sans font-medium tracking-wide flex items-center gap-1.5 text-[11px] xs:text-xs">
              <span className="w-1.5 h-1.5 rounded-full bg-amber-400 animate-pulse shadow-[0_0_6px_#f59e0b]" />
              Loading
            </span>
            <span className="text-amber-200 font-semibold tabular-nums text-xs sm:text-sm">
              {progress}%
            </span>
          </div>

          {/* Golden Line Filling */}
          <div className="w-full h-1.5 sm:h-2 bg-white/10 rounded-full overflow-hidden border border-white/15 p-[1px] shadow-inner backdrop-blur-sm">
            <div
              className="h-full bg-gradient-to-r from-amber-500 via-amber-400 to-amber-300 rounded-full transition-all duration-75 ease-out shadow-[0_0_12px_rgba(245,158,11,0.75)]"
              style={{ width: `${progress}%` }}
            />
          </div>
        </div>

      </div>
    </div>
  );
});

SplashLoader.displayName = 'SplashLoader';
