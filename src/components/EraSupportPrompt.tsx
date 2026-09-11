import React, { useCallback } from 'react';
import { X, Heart, Sparkles } from 'lucide-react';

interface EraSupportPromptProps {
  isOpen: boolean;
  onConfirmSupport: () => void;
  onDismiss: () => void;
}

export const EraSupportPrompt: React.FC<EraSupportPromptProps> = React.memo(({
  isOpen,
  onConfirmSupport,
  onDismiss,
}) => {
  const handlePermanentDismiss = useCallback(() => {
    try {
      localStorage.setItem('ykk_support_dismissed_permanently', 'true');
    } catch {
      // Safe fallback
    }
    onDismiss();
  }, [onDismiss]);

  const handleSupportClick = useCallback(() => {
    try {
      localStorage.setItem('ykk_support_dismissed_permanently', 'true');
    } catch {
      // Safe fallback
    }
    onConfirmSupport();
  }, [onConfirmSupport]);

  if (!isOpen) return null;

  return (
    <div
      id="era-support-prompt"
      role="dialog"
      aria-label="Support Yaadon Ka Karwaan"
      className="fixed bottom-28 sm:bottom-32 left-1/2 -translate-x-1/2 z-50 w-[92%] max-w-sm pointer-events-auto select-none animate-in fade-in slide-in-from-bottom-4 duration-300"
      style={{
        paddingBottom: 'env(safe-area-inset-bottom, 0px)',
      }}
    >
      <div className="relative overflow-hidden bg-zinc-950/95 backdrop-blur-xl border border-amber-500/35 rounded-3xl p-4 sm:p-5 text-white shadow-[0_20px_50px_rgba(0,0,0,0.85)] ring-1 ring-amber-400/20">
        
        {/* Soft Ambient Rose/Amber Glow Header */}
        <div className="absolute top-0 left-1/2 -translate-x-1/2 w-3/4 h-1 bg-gradient-to-r from-transparent via-amber-400/60 to-transparent blur-sm" />

        {/* Top Header Row with Icon & Close (X) */}
        <div className="flex items-start justify-between gap-3 mb-2.5">
          <div className="flex items-center gap-2.5">
            <div className="w-10 h-10 rounded-2xl bg-amber-500/20 border border-amber-400/30 flex items-center justify-center text-amber-300 shadow-inner shrink-0">
              <Heart className="w-5 h-5 fill-amber-500/50 text-amber-300" />
            </div>
            <div>
              <h3 className="text-sm sm:text-base font-bold text-white tracking-wide font-serif">
                Enjoying the Nostalgia?
              </h3>
              <p className="text-xs text-amber-200/80 font-sans">
                Ad-Free Timeless Classics
              </p>
            </div>
          </div>

          <button
            onClick={handlePermanentDismiss}
            aria-label="Dismiss support prompt"
            className="w-7 h-7 rounded-full bg-white/10 hover:bg-white/20 text-white/80 hover:text-white flex items-center justify-center shrink-0 transition-colors active:scale-95 border border-white/10"
          >
            <X className="w-3.5 h-3.5" />
          </button>
        </div>

        {/* Supportive Text Message in Pure English */}
        <p className="text-xs text-white/80 leading-relaxed font-sans mb-3.5">
          Help us keep this ad-free retro music player streaming smoothly forever. Any small contribution keeps the server alive!
        </p>

        {/* Action Buttons: "Don't Show Again" & "Support Us" */}
        <div className="grid grid-cols-2 gap-2 pt-0.5">
          {/* Don't show again / Not Now */}
          <button
            type="button"
            onClick={handlePermanentDismiss}
            aria-label="Don't ask again"
            className="py-2.5 px-3 rounded-xl text-xs sm:text-[13px] font-medium bg-white/10 hover:bg-white/15 text-white/70 hover:text-white border border-white/15 transition-all duration-200 active:scale-95 flex items-center justify-center cursor-pointer"
          >
            Don't Ask Again
          </button>

          {/* Support Platform */}
          <button
            type="button"
            onClick={handleSupportClick}
            aria-label="Support Yaadon Ka Karwaan"
            className="py-2.5 px-3 rounded-xl text-xs sm:text-[13px] font-bold bg-gradient-to-r from-amber-400 via-amber-500 to-amber-600 hover:from-amber-300 hover:to-amber-500 text-zinc-950 shadow-[0_0_15px_rgba(245,158,11,0.3)] border border-amber-300/40 transition-all duration-200 active:scale-95 flex items-center justify-center gap-1.5 cursor-pointer whitespace-nowrap"
          >
            <Sparkles className="w-3.5 h-3.5" />
            <span>Support Us</span>
          </button>
        </div>

      </div>
    </div>
  );
});

EraSupportPrompt.displayName = 'EraSupportPrompt';
