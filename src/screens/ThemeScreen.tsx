import React, { useState, useEffect } from 'react';
import { ArrowLeft, Check, Sparkles, CheckCircle2 } from 'lucide-react';
import { themeManager } from '../services/themeManager';
import { RETRO_THEMES } from '../data/themeData';
import { ThemeConfig, ThemeId } from '../types';
import { musicBrain } from '../services/MusicBrain';
import { goBack } from '../router';

interface ThemeScreenProps {
  onBack?: () => void;
}

export const ThemeScreen: React.FC<ThemeScreenProps> = React.memo(({ onBack }) => {
  const [activeTheme, setActiveTheme] = useState<ThemeConfig>(() => themeManager.getCurrentTheme());
  const [selectedThemeId, setSelectedThemeId] = useState<ThemeId>(() => themeManager.getCurrentTheme().id);

  useEffect(() => {
    const current = themeManager.getCurrentTheme();
    setActiveTheme(current);
    setSelectedThemeId(current.id);
    const unsubscribe = themeManager.subscribe((theme) => {
      setActiveTheme(theme);
    });
    return unsubscribe;
  }, []);

  const handleBack = () => {
    if (onBack) {
      onBack();
    } else {
      goBack('/');
    }
  };

  useEffect(() => {
    const handleKeyDown = (e: KeyboardEvent) => {
      if (e.key === 'Escape') handleBack();
    };
    window.addEventListener('keydown', handleKeyDown);
    return () => window.removeEventListener('keydown', handleKeyDown);
  }, []);

  const handleApplyTheme = () => {
    themeManager.setTheme(selectedThemeId);
    const chosen = RETRO_THEMES.find((t) => t.id === selectedThemeId) || activeTheme;
    musicBrain.dismissNetworkNotice();
    setTimeout(() => {
      musicBrain.setNoticeAutoDismiss(`Applied theme: "${chosen.name}" ${chosen.emoji}`);
    }, 50);
    handleBack();
  };

  return (
    <div
      className="relative min-h-[100vh] min-h-[100dvh] w-full flex flex-col bg-zinc-950 text-white select-none pointer-events-auto overflow-hidden animate-in fade-in duration-200"
      style={{
        paddingTop: 'max(0.75rem, env(safe-area-inset-top, 0px))',
      }}
    >
      {/* Top Header Navigation Bar */}
      <header className="sticky top-0 z-20 px-4 sm:px-8 py-3.5 sm:py-4 bg-zinc-950/90 backdrop-blur-xl border-b border-white/10 flex items-center justify-between shadow-lg shrink-0">
        <div className="flex items-center gap-3">
          <button
            onClick={handleBack}
            aria-label="Back to Radio"
            className="flex items-center gap-2 px-3 py-1.5 rounded-full bg-white/10 hover:bg-white/20 text-white/90 hover:text-white transition-all cursor-pointer text-xs sm:text-sm font-serif group active:scale-95 border border-white/10"
          >
            <ArrowLeft className="w-4 h-4 group-hover:-translate-x-0.5 transition-transform" />
            <span>Back to Radio</span>
          </button>

          <div className="h-5 w-[1px] bg-white/15 hidden sm:block" />

          <div>
            <h1 className="text-base sm:text-lg font-bold font-serif text-amber-100 flex items-center gap-2">
              <span>Visual Atmosphere &amp; Themes</span>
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
            <span>Apply Theme</span>
          </button>
        </div>
      </header>

      {/* Main Content: Theme Cards Grid */}
      <main className="flex-1 overflow-y-auto custom-scrollbar px-4 sm:px-8 py-6 max-w-5xl mx-auto w-full">
        <div className="grid grid-cols-1 md:grid-cols-2 gap-4 sm:gap-6 pb-12">
          {RETRO_THEMES.map((theme) => {
            const isSelected = selectedThemeId === theme.id;
            const isCurrentlyActive = activeTheme.id === theme.id;

            return (
              <div
                key={theme.id}
                onClick={() => setSelectedThemeId(theme.id)}
                className={`relative rounded-2xl overflow-hidden border transition-all duration-200 cursor-pointer group flex flex-col justify-between ${
                  isSelected
                    ? 'border-amber-400 ring-2 ring-amber-400/50 shadow-[0_0_25px_rgba(245,158,11,0.25)] bg-zinc-900/90'
                    : 'border-white/10 hover:border-white/30 bg-zinc-900/60 hover:bg-zinc-900/80'
                }`}
              >
                {/* Visual Thumbnail Preview Container */}
                <div className="relative h-44 sm:h-52 w-full overflow-hidden bg-zinc-950">
                  <img
                    src={theme.landscapeWebpMobile || theme.landscapeWebp || theme.landscapeBg || theme.portraitBg}
                    alt={`${theme.name} (${theme.hindiName}) — Nostalgic Radio Ambiance Artwork`}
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

                  {/* Top Gradient Overlay */}
                  <div className="absolute inset-0 bg-gradient-to-t from-zinc-950 via-zinc-950/40 to-transparent" />

                  {/* Active / Selected Badge */}
                  <div className="absolute top-3 right-3 flex items-center gap-1.5">
                    {isCurrentlyActive && (
                      <span className="px-2.5 py-1 rounded-full bg-emerald-500/20 border border-emerald-400/50 text-emerald-300 text-[10px] font-bold tracking-wider backdrop-blur-md flex items-center gap-1">
                        <CheckCircle2 className="w-3 h-3 text-emerald-400" />
                        ACTIVE
                      </span>
                    )}
                    {isSelected && (
                      <span className="px-2.5 py-1 rounded-full bg-amber-400 text-zinc-950 text-[10px] font-bold tracking-wider shadow-lg flex items-center gap-1">
                        <Check className="w-3 h-3 stroke-[3]" />
                        SELECTED
                      </span>
                    )}
                  </div>
                </div>

                {/* Theme Description & Action */}
                <div className="p-4 sm:p-5 flex flex-col justify-between flex-1 gap-3">
                  <div>
                    <div className="flex items-center gap-2">
                      <span className="text-xl" role="img" aria-hidden="true">{theme.emoji}</span>
                      <h2 className="text-base sm:text-lg font-bold font-serif text-white group-hover:text-amber-200 transition-colors">
                        {theme.name}
                      </h2>
                    </div>
                    <p className="text-xs sm:text-sm text-white/70 font-sans mt-1 leading-relaxed">
                      {theme.description}
                    </p>
                  </div>

                  <div className="flex items-center justify-between pt-2 border-t border-white/5">
                    <span className="text-[11px] text-amber-400/80 font-mono">
                      {theme.name}
                    </span>
                    <button
                      type="button"
                      onClick={(e) => {
                        e.stopPropagation();
                        setSelectedThemeId(theme.id);
                        themeManager.setTheme(theme.id);
                        musicBrain.dismissNetworkNotice();
                        setTimeout(() => {
                          musicBrain.setNoticeAutoDismiss(`Applied theme: "${theme.name}" ${theme.emoji}`);
                        }, 50);
                      }}
                      className={`px-3 py-1 rounded-lg text-xs font-serif transition-colors ${
                        isSelected 
                          ? 'bg-amber-400/20 text-amber-300 border border-amber-400/40' 
                          : 'bg-white/10 hover:bg-white/20 text-white/80'
                      }`}
                    >
                      {isCurrentlyActive ? 'Current' : 'Select'}
                    </button>
                  </div>
                </div>
              </div>
            );
          })}
        </div>
      </main>
    </div>
  );
});

ThemeScreen.displayName = 'ThemeScreen';
export default ThemeScreen;
