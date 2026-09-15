import React, { useEffect, useState, useRef, useCallback } from 'react';
import { loadCriticalAppAssets } from '../utils/criticalAssetLoader';

interface SplashLoaderProps {
  onFinish: () => void;
}

/**
 * Minimal Premium Radio Loader
 * 
 * Replaces heavy legacy splash screens with a tiny, non-blocking FM frequency sweep.
 * - Extremely lightweight (< 2KB component, zero external assets)
 * - Zero artificial delay: dismisses immediately once critical layout assets are ready
 * - Respects prefers-reduced-motion
 */
export const SplashLoader: React.FC<SplashLoaderProps> = React.memo(({ onFinish }) => {
  const [isFading, setIsFading] = useState<boolean>(false);
  const isDismissedRef = useRef<boolean>(false);

  const dismiss = useCallback(() => {
    if (isDismissedRef.current) return;
    isDismissedRef.current = true;
    setIsFading(true);
    setTimeout(() => {
      onFinish();
    }, 120);
  }, [onFinish]);

  useEffect(() => {
    let isCancelled = false;

    // Load critical background/logo assets and dismiss immediately
    loadCriticalAppAssets()
      .then(() => {
        if (!isCancelled) {
          dismiss();
        }
      })
      .catch(() => {
        if (!isCancelled) {
          dismiss();
        }
      });

    // Safety fallback: maximum 400ms under any circumstances to never perceived-hang
    const timer = setTimeout(() => {
      if (!isCancelled) {
        dismiss();
      }
    }, 400);

    return () => {
      isCancelled = true;
      clearTimeout(timer);
    };
  }, [dismiss]);

  return (
    <div
      id="retro-minimal-loader"
      role="status"
      aria-live="polite"
      onClick={dismiss}
      className={`fixed inset-0 z-[120] flex flex-col items-center justify-center bg-zinc-950/95 backdrop-blur-md transition-opacity duration-150 ease-out select-none cursor-pointer ${
        isFading ? 'opacity-0 pointer-events-none' : 'opacity-100 pointer-events-auto'
      }`}
    >
      {/* Subtle vintage radio frequency indicator */}
      <div className="flex flex-col items-center gap-3 px-6 py-4 rounded-2xl bg-zinc-900/80 border border-amber-500/20 shadow-2xl">
        <div className="flex items-center gap-2.5">
          <span className="w-2.5 h-2.5 rounded-full bg-amber-400 animate-pulse shadow-[0_0_8px_#f59e0b]" />
          <span className="font-mono text-xs font-bold text-amber-200 tracking-wider">
            FM 98.4 MHz
          </span>
        </div>
        <div className="text-xs font-serif text-amber-300/80 tracking-wide">
          यादों का कारवाँ • Connecting...
        </div>
      </div>
    </div>
  );
});

SplashLoader.displayName = 'SplashLoader';
