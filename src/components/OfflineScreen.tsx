import React, { useState } from 'react';
import { WifiOff, Radio, RotateCcw, Home, Loader2 } from 'lucide-react';
import { navigate } from '../router';

interface OfflineScreenProps {
  onRetry: () => Promise<boolean>;
}

export const OfflineScreen: React.FC<OfflineScreenProps> = React.memo(({ onRetry }) => {
  const [isRetrying, setIsRetrying] = useState<boolean>(false);
  const [retryFailed, setRetryFailed] = useState<boolean>(false);

  const handleRetry = async () => {
    if (isRetrying) return;
    setIsRetrying(true);
    setRetryFailed(false);
    try {
      const recovered = await onRetry();
      if (!recovered) {
        setRetryFailed(true);
        setTimeout(() => setRetryFailed(false), 3000);
      }
    } catch {
      setRetryFailed(true);
      setTimeout(() => setRetryFailed(false), 3000);
    } finally {
      setIsRetrying(false);
    }
  };

  const handleBackHome = () => {
    navigate('/');
  };

  return (
    <div 
      role="alertdialog"
      aria-modal="true"
      aria-labelledby="offline-title"
      aria-describedby="offline-desc"
      className="fixed inset-0 z-[150] flex flex-col items-center justify-center p-4 bg-zinc-950/98 text-white select-none backdrop-blur-2xl transition-all duration-300 animate-in fade-in"
      style={{
        paddingTop: 'max(1.5rem, env(safe-area-inset-top, 1.5rem))',
        paddingBottom: 'max(1.5rem, env(safe-area-inset-bottom, 1.5rem))',
        minHeight: '100dvh',
      }}
    >
      {/* Vintage CRT Scanlines & Ambient Grain Overlay */}
      <div 
        aria-hidden="true" 
        className="absolute inset-0 pointer-events-none opacity-25 bg-[radial-gradient(ellipse_at_center,rgba(245,158,11,0.15)_0%,rgba(9,9,11,0.95)_75%)]" 
      />
      <div 
        aria-hidden="true" 
        className="absolute inset-0 pointer-events-none opacity-20 bg-[repeating-linear-gradient(0deg,transparent,transparent_2px,rgba(0,0,0,0.6)_3px,rgba(0,0,0,0.6)_4px)]" 
      />

      {/* Retro Dial Tuning Indicator Window */}
      <div className="relative z-10 w-full max-w-md mx-auto flex flex-col items-center text-center px-4 py-8 rounded-3xl bg-zinc-900/80 border border-amber-500/25 shadow-[0_20px_50px_rgba(0,0,0,0.9),0_0_30px_rgba(245,158,11,0.12)] backdrop-blur-xl">
        
        {/* Antenna / Wifi-Off Glowing Emblem */}
        <div className="relative mb-6">
          <div className="absolute -inset-2 rounded-full bg-amber-500/20 blur-xl animate-pulse" />
          <div className="relative w-20 h-20 rounded-2xl bg-gradient-to-b from-amber-500/20 via-zinc-900 to-zinc-950 border border-amber-400/40 flex items-center justify-center shadow-inner">
            <WifiOff className="w-9 h-9 text-amber-300 stroke-[1.75]" />
          </div>
          <div className="absolute -bottom-2 left-1/2 -translate-x-1/2 px-2 py-0.5 rounded-full bg-zinc-950 border border-amber-400/30 text-[10px] font-mono font-bold text-amber-400 uppercase tracking-widest">
            Signal Lost
          </div>
        </div>

        {/* Semantic Title & Subtitle */}
        <h1 
          id="offline-title" 
          className="text-xl sm:text-2xl font-bold font-serif tracking-wider text-amber-100 drop-shadow-[0_2px_8px_rgba(0,0,0,0.8)]"
        >
          NO INTERNET CONNECTION
        </h1>

        <p className="text-sm font-serif italic text-amber-300/90 mt-1.5 mb-2">
          "Your radio signal has gone offline."
        </p>

        <p 
          id="offline-desc" 
          className="text-xs sm:text-sm text-zinc-300 max-w-xs leading-relaxed font-sans"
        >
          Check your connection and try again. Your current station and saved state will resume smoothly once signal returns.
        </p>

        {/* Transient Retry Feedback Notice */}
        {retryFailed && (
          <div className="mt-3 px-3 py-1.5 rounded-xl bg-red-950/80 border border-red-500/40 text-red-300 text-xs font-sans animate-in fade-in duration-200">
            Still offline. Please check your Wi-Fi or mobile data.
          </div>
        )}

        {/* Action Buttons */}
        <div className="flex flex-col sm:flex-row items-center justify-center gap-3 w-full mt-6 pt-2">
          {/* Try Again Button */}
          <button
            type="button"
            onClick={handleRetry}
            disabled={isRetrying}
            aria-label="Try reconnecting to internet"
            className="w-full sm:w-auto min-w-[130px] inline-flex items-center justify-center gap-2 px-5 py-3 rounded-xl bg-amber-500 hover:bg-amber-400 disabled:opacity-60 text-zinc-950 font-bold text-xs sm:text-sm font-serif transition-all shadow-[0_4px_14px_rgba(245,158,11,0.35)] cursor-pointer active:scale-95"
          >
            {isRetrying ? (
              <>
                <Loader2 className="w-4 h-4 animate-spin text-zinc-950" />
                <span>Checking...</span>
              </>
            ) : (
              <>
                <RotateCcw className="w-4 h-4 text-zinc-950" />
                <span>Try Again</span>
              </>
            )}
          </button>

          {/* Back Home Button */}
          <button
            type="button"
            onClick={handleBackHome}
            aria-label="Return to Radio Homepage"
            className="w-full sm:w-auto min-w-[130px] inline-flex items-center justify-center gap-2 px-5 py-3 rounded-xl bg-zinc-800/90 hover:bg-zinc-700 border border-white/10 hover:border-amber-400/40 text-zinc-200 font-semibold text-xs sm:text-sm font-serif transition-all shadow-md cursor-pointer active:scale-95"
          >
            <Home className="w-4 h-4 text-amber-300" />
            <span>Back Home</span>
          </button>
        </div>

        {/* Vintage Radio FM Brand Signature */}
        <div className="mt-8 pt-4 border-t border-white/10 w-full flex items-center justify-center gap-2 text-[11px] text-zinc-400 font-mono">
          <Radio className="w-3.5 h-3.5 text-amber-400/70" />
          <span>Yaadon Ka Karwaan • Vintage Radio</span>
        </div>
      </div>
    </div>
  );
});

OfflineScreen.displayName = 'OfflineScreen';
