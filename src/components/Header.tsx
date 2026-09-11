import React, { useState, useEffect } from 'react';
import { 
  X, 
  Share2, 
  Heart, 
  Info, 
  ExternalLink, 
  Radio, 
  Clock, 
  Sparkles,
  Music2,
  Palette,
  Maximize2,
  Minimize2
} from 'lucide-react';
import { presenceService } from '../services/presenceService';
import { musicBrain } from '../services/MusicBrain';
import { favoritesManager } from '../services/favoritesManager';
import { themeManager } from '../services/themeManager';
import { SpotifyProvider } from '../services/spotifyProvider';
import { YOUTUBE_PLAYLIST_URL } from '../data/playlistData';
import { PresenceInfo, ThemeConfig } from '../types';
import { formatOnlineCount } from '../utils/formatters';
import { SpotifyLogo, YouTubeMusicLogo } from './BrandIcons';
import { getPublicOrigin } from '../config/siteConfig';

interface HeaderProps {
  onOpenAbout: () => void;
  onOpenSupport: () => void;
  onOpenShare: () => void;
  onOpenLegal: (tab?: 'privacy' | 'dmca' | 'terms') => void;
  onOpenFavorites?: () => void;
  onOpenTheme?: () => void;
  isFullScreenMode?: boolean;
  onToggleFullScreen?: () => void;
}

export const Header: React.FC<HeaderProps> = React.memo(({ 
  onOpenAbout, 
  onOpenSupport, 
  onOpenShare,
  onOpenLegal,
  onOpenFavorites,
  onOpenTheme,
  isFullScreenMode = false,
  onToggleFullScreen
}) => {
  const [timeString, setTimeString] = useState<string>('');
  const [presence, setPresence] = useState<PresenceInfo>(() => presenceService.getCurrentPresence());
  const [isMenuOpen, setIsMenuOpen] = useState<boolean>(false);
  const [favCount, setFavCount] = useState<number>(() => favoritesManager.getCount());
  const [currentTheme, setCurrentTheme] = useState<ThemeConfig>(() => themeManager.getCurrentTheme());

  useEffect(() => {
    // Live Browser Local Time update with state memoization
    const updateClock = () => {
      const now = new Date();
      const formatted = now.toLocaleTimeString([], {
        hour: 'numeric',
        minute: '2-digit',
        hour12: true,
      }).toLowerCase();
      setTimeString((prev) => (prev === formatted ? prev : formatted));
    };

    updateClock();
    const clockInterval = setInterval(updateClock, 10000);

    // Synchronize presence
    presenceService.start();
    const unsubscribePresence = presenceService.subscribe((info) => {
      setPresence(info);
    });

    const unsubscribeFavs = favoritesManager.subscribe((favs) => {
      setFavCount(favs.length);
    });

    const unsubscribeTheme = themeManager.subscribe((theme) => {
      setCurrentTheme(theme);
    });

    return () => {
      clearInterval(clockInterval);
      unsubscribePresence();
      unsubscribeFavs();
      unsubscribeTheme();
    };
  }, []);

  // ESC to close drawer
  useEffect(() => {
    if (!isMenuOpen) return;
    const handleKeyDown = (e: KeyboardEvent) => {
      if (e.key === 'Escape') {
        setIsMenuOpen(false);
      }
    };
    window.addEventListener('keydown', handleKeyDown);
    return () => window.removeEventListener('keydown', handleKeyDown);
  }, [isMenuOpen]);

  const handleOpenYouTube = () => {
    setIsMenuOpen(false);
    window.open(YOUTUBE_PLAYLIST_URL, '_blank', 'noopener,noreferrer');
  };

  const handleOpenSpotify = () => {
    setIsMenuOpen(false);
    SpotifyProvider.openExternalPlaylist();
  };

  const handleDirectShare = async () => {
    setIsMenuOpen(false);
    const shareUrl = getPublicOrigin();

    const shareTitle = 'यादों का कारवाँ — Evergreen Retro Hindi Radio';
    const shareText = `🎙️ Found something really beautiful...\n\nIf you love classic Hindi songs, this is worth opening once. ❤️\n\nयादों का कारवाँ isn't just a music website — it's a nostalgic journey through Bollywood eras (1950s–2000s).\n\nWhat you'll find:\n\n✨ Era Safar — travel decade by decade through 6 golden eras.\n🎵 Timeless classics from Lata, Kishore, Rafi, Mukesh, Asha, Sonu, KK, and many more.\n🌆 Beautiful hand-painted nostalgic themes that change the entire vibe.\n📻 A retro music player made for pure nostalgia.\n\nTrust me, headphones laga ke open karna. 🎧\n\n👇 Visit the link below and experience it yourself.\n${shareUrl}`;

    if (typeof navigator !== 'undefined' && navigator.share) {
      try {
        let posterFile: File | null = null;
        try {
          const res = await fetch('/poster.png');
          if (res.ok) {
            const blob = await res.blob();
            if (blob && blob.size > 0) {
              posterFile = new File([blob], 'poster.png', { type: 'image/png' });
            }
          }
        } catch {
          // safe fallback without file
        }

        const shareData: ShareData = {
          title: shareTitle,
          text: shareText,
          url: shareUrl,
        };

        if (posterFile && navigator.canShare && navigator.canShare({ files: [posterFile] })) {
          shareData.files = [posterFile];
        }

        await navigator.share(shareData);
        return;
      } catch (err: unknown) {
        if (err && typeof err === 'object' && 'name' in err && (err as { name: string }).name === 'AbortError') {
          return; // user simply closed picker
        }
      }
    }

    // If native share is not supported or failed, open the rich share modal
    onOpenShare();
  };

  return (
    <>
      <header 
        className="fixed top-0 left-0 right-0 z-40 px-3 py-2.5 sm:px-8 sm:py-5 flex items-center justify-between pointer-events-auto select-none"
        style={{
          paddingTop: 'max(0.65rem, env(safe-area-inset-top, 0px))',
          paddingLeft: 'max(0.75rem, env(safe-area-inset-left, 0px))',
          paddingRight: 'max(0.75rem, env(safe-area-inset-right, 0px))',
        }}
      >
        {/* LEFT: Live Browser Clock */}
        <div className="flex items-center text-white/80 text-xs sm:text-sm font-medium tracking-wide bg-black/35 backdrop-blur-md px-3 py-1.5 sm:px-3.5 sm:py-1.5 rounded-full border border-white/15 shadow-sm">
          <Clock className="w-3.5 h-3.5 mr-1.5 text-amber-300/80 hidden sm:inline-block" />
          <span className="font-mono">{timeString || '6:12 pm'}</span>
        </div>

        {/* CENTER: Online Count */}
        <div className="flex items-center gap-1.5 sm:gap-2 text-white/85 text-[11px] sm:text-xs font-medium tracking-wide bg-black/35 backdrop-blur-md px-3 py-1.5 sm:px-3.5 sm:py-1.5 rounded-full border border-white/15 shadow-sm">
          <span className="inline-block w-2 h-2 rounded-full bg-emerald-400 animate-pulse shrink-0" />
          <span className="whitespace-nowrap font-serif">{formatOnlineCount(presence.displayedListenerCount)} listening</span>
        </div>

        {/* RIGHT: Hamburger Menu */}
        <div className="flex items-center">
          <button
            onClick={() => setIsMenuOpen(true)}
            aria-label="Open Navigation Menu"
            title="Menu & Features"
            className="flex items-center gap-2 px-3 py-1.5 sm:px-3.5 sm:py-1.5 rounded-full bg-black/35 hover:bg-black/55 backdrop-blur-md border border-white/15 hover:border-amber-400/40 text-white/90 hover:text-white transition-all duration-200 active:scale-95 shadow-sm cursor-pointer group"
          >
            <div className="flex flex-col justify-center gap-1 w-4 h-3.5" aria-hidden="true">
              <span className="h-[2px] w-full bg-white/80 rounded-full group-hover:bg-amber-300 transition-colors" />
              <span className="h-[2px] w-3/4 bg-white/80 rounded-full group-hover:w-full group-hover:bg-amber-300 transition-all duration-200" />
              <span className="h-[2px] w-full bg-white/80 rounded-full group-hover:bg-amber-300 transition-colors" />
            </div>
            <span className="text-xs sm:text-sm font-serif font-medium tracking-wider text-white/90 group-hover:text-white">
              Menu
            </span>
          </button>
        </div>
      </header>

      {/* VINTAGE RETRO SLIDE-OVER DRAWER MENU (1-by-1 Vertical Stack) */}
      {isMenuOpen && (
        <div 
          role="dialog"
          aria-modal="true"
          aria-label="Yaadon Ka Karwaan Navigation Menu"
          className="fixed inset-0 z-50 flex justify-end bg-black/80 backdrop-blur-sm animate-in fade-in duration-200"
          onClick={() => setIsMenuOpen(false)}
        >
          <div 
            className="relative w-full max-w-sm sm:max-w-md h-full bg-zinc-950/95 border-l border-amber-500/30 p-4 sm:p-6 text-white shadow-[-20px_0_50px_rgba(0,0,0,0.9)] flex flex-col justify-between overflow-y-auto custom-scrollbar backdrop-blur-2xl animate-in slide-in-from-right duration-300"
            style={{
              paddingTop: 'max(1rem, env(safe-area-inset-top, 0px))',
              paddingBottom: 'max(1rem, env(safe-area-inset-bottom, 0px))',
              paddingRight: 'max(1rem, env(safe-area-inset-right, 0px))',
            }}
            onClick={(e) => e.stopPropagation()}
          >
            {/* Top Brand & Close Button */}
            <div className="space-y-4">
              <div className="flex items-center justify-between pb-3 border-b border-white/10">
                <div className="flex items-center gap-2.5">
                  <div className="w-9 h-9 rounded-2xl bg-amber-500/20 border border-amber-400/50 flex items-center justify-center shadow-md">
                    <Radio className="w-4.5 h-4.5 text-amber-300" />
                  </div>
                  <div>
                    <h2 className="text-base font-bold font-serif text-amber-100 tracking-wide">
                      Yaadon Ka Karwaan
                    </h2>
                    <p className="text-[11px] text-amber-300/80 font-serif italic">
                      यादें, जो दिल के करीब हैं
                    </p>
                  </div>
                </div>

                <button
                  onClick={() => setIsMenuOpen(false)}
                  className="p-1.5 rounded-full bg-white/10 hover:bg-white/20 text-white/80 hover:text-white transition-colors cursor-pointer"
                  aria-label="Close Menu"
                >
                  <X className="w-5 h-5" />
                </button>
              </div>

              {/* VERTICAL 1-BY-1 MENU ITEMS */}
              <div className="flex flex-col gap-2.5">
                {/* 1. SHARE RADIO / INVITE FRIENDS (Direct native share picker or fallback modal) */}
                <button
                  onClick={handleDirectShare}
                  className="w-full text-left p-3.5 rounded-2xl bg-gradient-to-r from-amber-500/20 via-amber-600/15 to-transparent border border-amber-400/50 hover:border-amber-300 text-white transition-all duration-200 group active:scale-98 cursor-pointer shadow-md"
                >
                  <div className="flex items-center justify-between">
                    <div className="flex items-center gap-3 min-w-0">
                      <div className="w-10 h-10 rounded-xl bg-gradient-to-br from-amber-400 to-amber-600 flex items-center justify-center text-zinc-950 font-bold shrink-0 shadow-md">
                        <Share2 className="w-5 h-5 stroke-[2.4]" />
                      </div>
                      <div className="min-w-0">
                        <div className="flex items-center gap-1.5">
                          <span className="text-xs sm:text-sm font-bold text-amber-100 font-serif">
                            Share &amp; Invite Friends
                          </span>
                        </div>
                        <p className="text-[11px] text-white/70 font-sans mt-0.5">
                          Share golden memories with family &amp; friends
                        </p>
                      </div>
                    </div>
                    <Sparkles className="w-4 h-4 text-amber-400 group-hover:rotate-12 transition-transform shrink-0 ml-2" />
                  </div>
                </button>

                {/* 2. FAVORITES TRACKLIST */}
                <button
                  onClick={() => {
                    setIsMenuOpen(false);
                    if (onOpenFavorites) onOpenFavorites();
                  }}
                  className="w-full text-left p-3.5 rounded-2xl bg-zinc-900/70 hover:bg-zinc-850 border border-white/10 hover:border-amber-400/40 text-white transition-all duration-200 group active:scale-98 cursor-pointer shadow-md"
                >
                  <div className="flex items-center justify-between">
                    <div className="flex items-center gap-3 min-w-0">
                      <div className="w-10 h-10 rounded-xl bg-amber-500/15 border border-amber-400/30 flex items-center justify-center text-amber-300 shrink-0">
                        <Heart className="w-5 h-5 fill-amber-400/40 text-amber-300 drop-shadow-[0_0_6px_rgba(245,158,11,0.6)]" />
                      </div>
                      <div className="min-w-0">
                        <div className="flex items-center gap-1.5">
                          <span className="text-xs sm:text-sm font-bold text-white font-serif block">
                            My Favorite Songs
                          </span>
                          <span className="text-[10px] px-1.5 py-0.2 rounded-full bg-amber-400/20 text-amber-300 font-mono font-bold border border-amber-400/30">
                            {favCount}
                          </span>
                        </div>
                        <p className="text-[11px] text-white/60 font-sans mt-0.5">
                          Your custom playlist of favorite Bollywood melodies
                        </p>
                      </div>
                    </div>
                  </div>
                </button>

                {/* 3. CHANGE THEME (5 RETRO MOODS) */}
                {onOpenTheme && (
                  <button
                    onClick={() => {
                      setIsMenuOpen(false);
                      onOpenTheme();
                    }}
                    className="w-full text-left p-3.5 rounded-2xl bg-zinc-900/70 hover:bg-zinc-850 border border-white/10 hover:border-amber-400/40 text-white transition-all duration-200 group active:scale-98 cursor-pointer shadow-md"
                  >
                    <div className="flex items-center justify-between">
                      <div className="flex items-center gap-3 min-w-0">
                        <div className="w-10 h-10 rounded-xl bg-amber-500/15 border border-amber-400/30 flex items-center justify-center text-amber-300 shrink-0">
                          <Palette className="w-5 h-5" />
                        </div>
                        <div className="min-w-0">
                          <div className="flex items-center gap-1.5">
                            <span className="text-xs sm:text-sm font-bold text-white font-serif block">
                              Change Theme
                            </span>
                            <span className="text-[10px] px-1.5 py-0.2 rounded-full bg-amber-400/20 text-amber-300 font-mono font-bold border border-amber-400/30 flex items-center gap-1">
                              <span>{currentTheme.emoji}</span>
                              <span className="hidden xs:inline">{currentTheme.name.split(' ')[0]}</span>
                            </span>
                          </div>
                          <p className="text-[11px] text-white/60 font-sans mt-0.5">
                            Select nostalgic visual atmosphere & background
                          </p>
                        </div>
                      </div>
                    </div>
                  </button>
                )}

                {/* 3.5 FULL SCREEN IMMERSIVE MODE */}
                {onToggleFullScreen && (
                  <button
                    onClick={() => {
                      setIsMenuOpen(false);
                      onToggleFullScreen();
                    }}
                    className={`w-full text-left p-3.5 rounded-2xl border transition-all duration-200 group active:scale-98 cursor-pointer shadow-md ${
                      isFullScreenMode
                        ? 'bg-amber-500/20 hover:bg-amber-500/25 border-amber-400/60 ring-1 ring-amber-400/30'
                        : 'bg-zinc-900/70 hover:bg-zinc-850 border-white/10 hover:border-amber-400/40'
                    }`}
                  >
                    <div className="flex items-center justify-between">
                      <div className="flex items-center gap-3 min-w-0">
                        <div className="w-10 h-10 rounded-xl bg-amber-400/15 border border-amber-400/30 flex items-center justify-center text-amber-300 shrink-0">
                          {isFullScreenMode ? (
                            <Minimize2 className="w-5 h-5" />
                          ) : (
                            <Maximize2 className="w-5 h-5" />
                          )}
                        </div>
                        <div className="min-w-0">
                          <div className="flex items-center gap-1.5">
                            <span className="text-xs sm:text-sm font-bold text-white font-serif block">
                              {isFullScreenMode ? 'Exit Full Screen' : 'Full Screen Mode'}
                            </span>
                            <span className="text-[10px] px-1.5 py-0.2 rounded-full bg-amber-400/15 text-amber-300 font-mono font-bold border border-amber-400/30">
                              {isFullScreenMode ? 'Active' : 'Ambiance View'}
                            </span>
                          </div>
                          <p className="text-[11px] text-white/60 font-sans mt-0.5">
                            {isFullScreenMode 
                              ? 'Unhide player deck and era tiles' 
                              : 'Hide player & era tiles for unobstructed visual view'}
                          </p>
                        </div>
                      </div>
                    </div>
                  </button>
                )}

                {/* 3. SUPPORT US */}
                <button
                  onClick={() => {
                    setIsMenuOpen(false);
                    onOpenSupport();
                  }}
                  className="w-full text-left p-3.5 rounded-2xl bg-zinc-900/70 hover:bg-zinc-850 border border-white/10 hover:border-rose-400/40 text-white transition-all duration-200 group active:scale-98 cursor-pointer shadow-md"
                >
                  <div className="flex items-center gap-3">
                    <div className="w-10 h-10 rounded-xl bg-rose-500/15 border border-rose-400/30 flex items-center justify-center text-rose-300 shrink-0">
                      <Heart className="w-5 h-5 fill-rose-500/30 text-rose-300" />
                    </div>
                    <div className="min-w-0">
                      <span className="text-xs sm:text-sm font-bold text-white font-serif block">
                        Support Us
                      </span>
                      <p className="text-[11px] text-white/60 font-sans mt-0.5">
                        Keep Yaadon Ka Karwaan 100% ad-free &amp; independent
                      </p>
                    </div>
                  </div>
                </button>

                {/* 4. ABOUT */}
                <button
                  onClick={() => {
                    setIsMenuOpen(false);
                    onOpenAbout();
                  }}
                  className="w-full text-left p-3.5 rounded-2xl bg-zinc-900/70 hover:bg-zinc-850 border border-white/10 hover:border-amber-400/40 text-white transition-all duration-200 group active:scale-98 cursor-pointer shadow-md"
                >
                  <div className="flex items-center gap-3">
                    <div className="w-10 h-10 rounded-xl bg-amber-500/15 border border-amber-400/30 flex items-center justify-center text-amber-300 shrink-0">
                      <Info className="w-5 h-5" />
                    </div>
                    <div className="min-w-0">
                      <span className="text-xs sm:text-sm font-bold text-white font-serif block">
                        About
                      </span>
                      <p className="text-[11px] text-white/60 font-sans mt-0.5">
                        Discover the golden era timeline (1950s — 1990s)
                      </p>
                    </div>
                  </div>
                </button>

                {/* 5. SPOTIFY PLAYLIST COMPANION */}
                <button
                  onClick={handleOpenSpotify}
                  className="w-full flex items-center gap-3 p-3.5 rounded-2xl bg-zinc-900/80 hover:bg-emerald-950/40 border border-white/10 hover:border-emerald-500/40 text-white/90 hover:text-emerald-300 transition-all text-xs font-medium cursor-pointer group shadow-md"
                >
                  <SpotifyLogo className="w-6 h-6 shrink-0 transition-transform group-hover:scale-110" />
                  <span className="font-medium font-serif text-xs sm:text-sm">Spotify Playlist Companion</span>
                  <ExternalLink className="w-3.5 h-3.5 ml-auto opacity-50 group-hover:opacity-100" />
                </button>

                {/* 6. YOUTUBE MUSIC COMPANION */}
                <button
                  onClick={handleOpenYouTube}
                  className="w-full flex items-center gap-3 p-3.5 rounded-2xl bg-zinc-900/80 hover:bg-red-950/40 border border-white/10 hover:border-red-500/40 text-white/90 hover:text-red-300 transition-all text-xs font-medium cursor-pointer group shadow-md"
                >
                  <YouTubeMusicLogo className="w-6 h-6 shrink-0 transition-transform group-hover:scale-110" />
                  <span className="font-medium font-serif text-xs sm:text-sm">YouTube Music Companion</span>
                  <ExternalLink className="w-3.5 h-3.5 ml-auto opacity-50 group-hover:opacity-100" />
                </button>
              </div>
            </div>

            {/* Bottom 1-1-1 Small Legal Footer Links */}
            <div className="pt-3 pb-1 mt-auto border-t border-white/10 flex flex-col items-center gap-2">
              <div className="flex items-center justify-center gap-3 text-[11px] font-sans text-white/50">
                <button
                  onClick={() => {
                    setIsMenuOpen(false);
                    onOpenLegal('privacy');
                  }}
                  className="hover:text-amber-300 transition-colors cursor-pointer"
                >
                  Privacy Policy
                </button>
                <span className="text-white/20">•</span>
                <button
                  onClick={() => {
                    setIsMenuOpen(false);
                    onOpenLegal('terms');
                  }}
                  className="hover:text-amber-300 transition-colors cursor-pointer"
                >
                  Terms of use
                </button>
                <span className="text-white/20">•</span>
                <button
                  onClick={() => {
                    setIsMenuOpen(false);
                    onOpenLegal('dmca');
                  }}
                  className="hover:text-amber-300 transition-colors cursor-pointer"
                >
                  DMCA
                </button>
              </div>

              <p className="text-[10px] text-white/30 font-sans">
                Yaadon Ka Karwaan • 100% Free Nostalgic Radio
              </p>
            </div>
          </div>
        </div>
      )}
    </>
  );
});

Header.displayName = 'Header';
