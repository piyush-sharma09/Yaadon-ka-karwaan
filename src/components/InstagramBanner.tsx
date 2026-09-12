import React, { useState, useEffect } from 'react';
import { isInstagramBrowser } from '../utils/browserDetection';
import { ExternalLink, X } from 'lucide-react';

const STORAGE_KEY = 'ykk_dismissed_ig_banner';

export const InstagramBanner: React.FC = React.memo(() => {
  const [isVisible, setIsVisible] = useState<boolean>(false);

  useEffect(() => {
    // Check if in Instagram and hasn't been dismissed in this session
    if (isInstagramBrowser()) {
      try {
        const dismissed = sessionStorage.getItem(STORAGE_KEY);
        if (!dismissed) {
          setIsVisible(true);
        }
      } catch {
        setIsVisible(true);
      }
    }
  }, []);

  const handleDismiss = () => {
    setIsVisible(false);
    try {
      sessionStorage.setItem(STORAGE_KEY, 'true');
    } catch {
      // Safe fallback
    }
  };

  if (!isVisible) return null;

  return (
    <div
      id="instagram-notice-banner"
      role="banner"
      aria-label="Instagram in-app browser notice"
      className="fixed top-12 sm:top-14 left-1/2 -translate-x-1/2 z-50 w-[min(94vw,560px)] px-3 py-2 sm:px-4 sm:py-2.5 rounded-full bg-zinc-950/90 border border-amber-500/40 shadow-[0_4px_24px_rgba(0,0,0,0.8),0_0_15px_rgba(245,158,11,0.2)] backdrop-blur-md flex items-center justify-between gap-2.5 animate-in fade-in slide-in-from-top-2 duration-300 pointer-events-auto"
    >
      <div className="flex items-center gap-2 min-w-0 text-amber-200 text-xs sm:text-[13px] font-medium leading-tight">
        <ExternalLink className="w-3.5 h-3.5 sm:w-4 sm:h-4 text-amber-400 shrink-0" />
        <span className="truncate">
          Best experience: <strong className="font-semibold text-amber-300">Open in Chrome</strong> from the Instagram menu.
        </span>
      </div>
      <button
        onClick={handleDismiss}
        aria-label="Dismiss banner"
        className="p-1 rounded-full text-zinc-400 hover:text-amber-200 hover:bg-white/10 active:scale-95 transition-all shrink-0 cursor-pointer"
      >
        <X className="w-3.5 h-3.5" />
      </button>
    </div>
  );
});

InstagramBanner.displayName = 'InstagramBanner';
