import React, { useState, useEffect } from 'react';
import { ArrowLeft, Check, Sparkles } from 'lucide-react';
import { themeManager } from '../services/themeManager';
import { RETRO_THEMES } from '../data/themeData';
import { ThemeConfig, ThemeId } from '../types';
import { musicBrain } from '../services/MusicBrain';

interface ThemeModalProps {
  isOpen: boolean;
  onClose: () => void;
}

export const ThemeModal: React.FC<ThemeModalProps> = React.memo(({ isOpen, onClose }) => {
  const [activeTheme, setActiveTheme] = useState<ThemeConfig>(() => themeManager.getCurrentTheme());
  const [selectedThemeId, setSelectedThemeId] = useState<ThemeId>(() => themeManager.getCurrentTheme().id);

  // Sync active theme when modified externally or opened
  useEffect(() => {
    const current = themeManager.getCurrentTheme();
    setActiveTheme(current);
    if (isOpen) {
      setSelectedThemeId(current.id);
    }
    const unsubscribe = themeManager.subscribe((theme) => {
      setActiveTheme(theme);
    });
    return unsubscribe;
  }, [isOpen]);

  // Keyboard accessibility: Escape to go back
  useEffect(() => {
    if (!isOpen) return;
    const handleKeyDown = (e: KeyboardEvent) => {
      if (e.key === 'Escape') onClose();
    };
    window.addEventListener('keydown', handleKeyDown);
    return () => window.removeEventListener('keydown', handleKeyDown);
  }, [isOpen, onClose]);

  if (!isOpen) return null;

  const handleApplyTheme = () => {
    themeManager.setTheme(selectedThemeId);
    const chosen = RETRO_THEMES.find(t => t.id === selectedThemeId) || activeTheme;
    musicBrain.dismissNetworkNotice();
    setTimeout(() => {
      musicBrain.setNoticeAutoDismiss(`Applied theme: "${chosen.name}" ${chosen.emoji}`);
    }, 50);
    onClose();
  };

  const selectedThemeObj = RETRO_THEMES.find(t => t.id === selectedThemeId) || activeTheme;

  return (
    <div
      role="dialog"
      aria-modal="true"
      aria-labelledby="select-theme-title"
      className="fixed inset-0 z-50 flex flex-col bg-zinc-950 text-white select-none animate-in fade-in duration-200 overflow-hidden"
    >
      {/* Top Header Navigation Bar */}
      <header 
        className="sticky top-0 z-20 px-4 sm:px-8 py-3.5 sm:py-4 bg-zinc-900/90 backdrop-blur-xl border-b border-white/10 flex items-center justify-between shadow-lg"
        style={{
          paddingTop: 'max(0.9rem, env(safe-area-inset-top, 0px))',
        }}
      >
        <div className="flex items-center gap-3">
          <button
            onClick={onClose}
            aria-label="Back to Radio"
            className="flex items-center gap-2 px-3 py-1.5 rounded-full bg-white/10 hover:bg-white/20 text-white/90 hover:text-white transition-all cursor-pointer text-xs sm:text-sm font-serif group active:scale-95 border border-white/10"
          >
            <ArrowLeft className="w-4 h-4 group-hover:-translate-x-0.5 transition-transform" />
            <span>Back</span>
          </button>

          <div className="h-5 w-[1px] bg-white/15 hidden sm:block" />

          <div>
            <h1 id="select-theme-title" className="text-base sm:text-lg font-bold font-serif text-amber-100 flex items-center gap-2">
              <span>Visual Themes &amp; Atmosphere</span>
              <span className="text-[10px] px-2 py-0.5 rounded-full bg-amber-400/15 border border-amber-400/30 text-amber-300 font-mono font-semibold hidden xs:inline-block">
                5 Moods
              </span>
            </h1>
            <p className="text-[11px] text-amber-200/70 font-serif hidden sm:block">
              चुनें अपनी पसंद का माहौल • Select Your Nostalgic Retro Wallpaper
            </p>
          </div>
        </div>

        {/* Quick Apply Button on Top Bar */}
        <div className="flex items-center gap-2">
          <button
            onClick={handleApplyTheme}
            className="flex items-center gap-1.5 px-4 sm:px-5 py-1.5 sm:py-2 rounded-full bg-gradient-to-r from-amber-400 via-amber-500 to-amber-600 hover:from-amber-300 hover:to-amber-500 text-zinc-950 font-bold text-xs sm:text-sm font-serif shadow-[0_0_16px_rgba(245,158,11,0.4)] transition-all cursor-pointer active:scale-95"
          >
            <Check className="w-4 h-4 stroke-[3]" />
            <span>Apply</span>
          </button>
        </div>
      </header>

      {/* Main Scrollable Visual Cards Gallery */}
      <main className="flex-1 overflow-y-auto custom-scrollbar p-3.5 sm:p-6 max-w-5xl w-full mx-auto pb-28 sm:pb-32">
        <div className="mb-4 sm:mb-5">
          <p className="text-xs sm:text-sm text-amber-200/85 font-serif">
            Select an atmospheric visual background below and tap <strong className="text-amber-300">Apply Theme</strong> to transform your radio experience.
          </p>
        </div>

        {/* 2-Column / 3-Column Visual Theme Cards Grid */}
        <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-3 gap-4 sm:gap-5">
          {RETRO_THEMES.map((theme, index) => {
            const isSelected = selectedThemeId === theme.id;
            const isCurrentlyActive = activeTheme.id === theme.id;

            return (
              <div
                key={theme.id}
                onClick={() => setSelectedThemeId(theme.id)}
                className={`relative group rounded-2xl sm:rounded-3xl border transition-all duration-200 cursor-pointer overflow-hidden flex flex-col justify-between ${
                  isSelected
                    ? 'bg-zinc-900 border-amber-400 shadow-[0_0_30px_rgba(245,158,11,0.35)] ring-2 ring-amber-400/80 scale-[1.01]'
                    : 'bg-zinc-900/80 hover:bg-zinc-850 border-white/10 hover:border-amber-400/40 shadow-lg'
                }`}
              >
                {/* Visual Image Preview Box */}
                <div className="relative w-full h-44 sm:h-48 overflow-hidden bg-zinc-950">
                  <img
                    src={theme.landscapeWebpMobile || theme.landscapeWebp || theme.landscapeBg || theme.portraitBg}
                    alt={theme.name}
                    width={1080}
                    height={608}
                    loading="lazy"
                    decoding="async"
                    className={`w-full h-full object-cover transition-transform duration-500 ${
                      isSelected ? 'scale-105' : 'group-hover:scale-105'
                    }`}
                    referrerPolicy="no-referrer"
                    onError={(e) => {
                      const target = e.target as HTMLImageElement;
                      if (target.src !== theme.portraitBg) {
                        target.src = theme.portraitBg;
                      }
                    }}
                  />
                  {/* Subtle Gradient Overlay */}
                  <div className="absolute inset-0 bg-gradient-to-t from-zinc-950 via-zinc-950/40 to-transparent" />

                  {/* Top Floating Badge with Emoji */}
                  <div className="absolute top-3 left-3 flex items-center gap-1.5">
                    <span className="w-8 h-8 rounded-xl bg-black/60 backdrop-blur-md border border-white/20 flex items-center justify-center text-base shadow-md">
                      {theme.emoji}
                    </span>
                    {index === 0 && (
                      <span className="text-[10px] font-mono font-bold px-2 py-0.5 rounded-full bg-amber-500/80 text-zinc-950 border border-amber-300 shadow">
                        Default
                      </span>
                    )}
                  </div>

                  {/* Radio Selection Pill Top Right */}
                  <div className="absolute top-3 right-3">
                    {isSelected ? (
                      <div className="flex items-center gap-1 px-2.5 py-1 rounded-full bg-amber-400 text-zinc-950 font-bold text-xs font-serif shadow-[0_0_12px_rgba(245,158,11,0.6)]">
                        <Check className="w-3.5 h-3.5 stroke-[3]" />
                        <span>Selected</span>
                      </div>
                    ) : isCurrentlyActive ? (
                      <span className="text-[10px] px-2 py-0.5 rounded-full bg-black/60 backdrop-blur-md border border-white/30 text-white/90 font-mono font-medium">
                        Active
                      </span>
                    ) : (
                      <div className="w-6 h-6 rounded-full bg-black/50 backdrop-blur-md border-2 border-white/40 group-hover:border-amber-400 transition-colors" />
                    )}
                  </div>

                  {/* Bottom Title on Image */}
                  <div className="absolute bottom-2.5 inset-x-3">
                    <h2 className="text-base sm:text-lg font-bold font-serif text-amber-100 drop-shadow-[0_2px_4px_rgba(0,0,0,0.9)]">
                      {theme.name}
                    </h2>
                    <p className="text-xs text-amber-300 font-serif italic drop-shadow-[0_1px_3px_rgba(0,0,0,0.9)]">
                      {theme.hindiName}
                    </p>
                  </div>
                </div>

                {/* Description & Ambience Details */}
                <div className="p-3.5 sm:p-4 flex-1 flex flex-col justify-between">
                  <p className="text-xs text-stone-300 font-sans line-clamp-2">
                    {theme.description}
                  </p>

                  <div className="mt-3 pt-2.5 border-t border-white/10 flex items-center justify-between">
                    <span className="text-[11px] text-amber-200/80 font-serif">
                      {theme.tagline}
                    </span>
                    <button
                      type="button"
                      onClick={(e) => {
                        e.stopPropagation();
                        setSelectedThemeId(theme.id);
                      }}
                      className={`text-[11px] font-serif font-bold px-3 py-1 rounded-xl transition-all cursor-pointer ${
                        isSelected 
                          ? 'bg-amber-400 text-zinc-950 shadow'
                          : 'bg-white/10 hover:bg-white/20 text-white/90'
                      }`}
                    >
                      {isSelected ? 'Ready to Apply' : 'Select'}
                    </button>
                  </div>
                </div>
              </div>
            );
          })}
        </div>
      </main>

      {/* Bottom Sticky Action Bar */}
      <footer 
        className="fixed bottom-0 left-0 right-0 z-20 p-3.5 sm:p-4 bg-zinc-900/95 backdrop-blur-2xl border-t border-white/10 shadow-[0_-10px_30px_rgba(0,0,0,0.85)]"
        style={{
          paddingBottom: 'max(1rem, env(safe-area-inset-bottom, 0px))',
        }}
      >
        <div className="max-w-5xl mx-auto flex items-center justify-between gap-3 sm:gap-4">
          <div className="flex items-center gap-2.5 min-w-0">
            <span className="text-2xl sm:text-3xl shrink-0">{selectedThemeObj.emoji}</span>
            <div className="min-w-0">
              <span className="text-[11px] text-white/60 block font-sans">Selected Theme:</span>
              <span className="text-sm sm:text-base font-bold font-serif text-amber-200 truncate block">
                {selectedThemeObj.name} • <span className="italic font-normal">{selectedThemeObj.hindiName}</span>
              </span>
            </div>
          </div>

          <div className="flex items-center gap-2 sm:gap-3 shrink-0">
            <button
              onClick={onClose}
              className="px-3.5 sm:px-5 py-2 sm:py-2.5 rounded-full bg-white/10 hover:bg-white/20 text-white/90 hover:text-white text-xs sm:text-sm font-serif transition-colors cursor-pointer border border-white/10"
            >
              Cancel
            </button>
            <button
              onClick={handleApplyTheme}
              className="flex items-center gap-2 px-5 sm:px-7 py-2 sm:py-2.5 rounded-full bg-gradient-to-r from-amber-400 via-amber-500 to-amber-600 hover:from-amber-300 hover:to-amber-500 text-zinc-950 font-bold text-xs sm:text-sm font-serif shadow-[0_0_20px_rgba(245,158,11,0.5)] transition-all cursor-pointer active:scale-95"
            >
              <Check className="w-4 h-4 stroke-[3]" />
              <span>Apply Theme</span>
            </button>
          </div>
        </div>
      </footer>
    </div>
  );
});

ThemeModal.displayName = 'ThemeModal';
