import React, { useEffect } from 'react';
import { 
  ArrowLeft,
  Share2, 
  Heart, 
  Info, 
  ExternalLink, 
  Radio, 
  Sparkles,
  Palette,
  Maximize2,
  Minimize2
} from 'lucide-react';
import { favoritesManager } from '../services/favoritesManager';
import { themeManager } from '../services/themeManager';
import { SpotifyProvider } from '../services/spotifyProvider';
import { YOUTUBE_PLAYLIST_URL } from '../data/playlistData';
import { ThemeConfig } from '../types';
import { SpotifyLogo, YouTubeMusicLogo } from '../components/BrandIcons';
import { triggerShare } from '../utils/shareUtils';
import { navigate, goBack } from '../router';

interface MenuScreenProps {
  onOpenShare: () => void;
  isFullScreenMode?: boolean;
  onToggleFullScreen?: () => void;
  onBack?: () => void;
}

export const MenuScreen: React.FC<MenuScreenProps> = React.memo(({
  onOpenShare,
  isFullScreenMode = false,
  onToggleFullScreen,
  onBack
}) => {
  const [favCount, setFavCount] = React.useState<number>(() => favoritesManager.getCount());
  const [currentTheme, setCurrentTheme] = React.useState<ThemeConfig>(() => themeManager.getCurrentTheme());

  useEffect(() => {
    const unsubFavs = favoritesManager.subscribe((favs) => setFavCount(favs.length));
    const unsubTheme = themeManager.subscribe((theme) => setCurrentTheme(theme));
    return () => {
      unsubFavs();
      unsubTheme();
    };
  }, []);

  const handleBack = () => {
    if (onBack) {
      onBack();
    } else {
      goBack('/');
    }
  };

  // Keyboard accessibility: ESC to return to radio
  useEffect(() => {
    const handleKeyDown = (e: KeyboardEvent) => {
      if (e.key === 'Escape') handleBack();
    };
    window.addEventListener('keydown', handleKeyDown);
    return () => window.removeEventListener('keydown', handleKeyDown);
  }, []);

  const handleOpenYouTube = () => {
    window.open(YOUTUBE_PLAYLIST_URL, '_blank', 'noopener,noreferrer');
  };

  const handleOpenSpotify = () => {
    SpotifyProvider.openExternalPlaylist();
  };

  return (
    <div 
      className="relative min-h-[100vh] min-h-[100dvh] w-full flex flex-col bg-zinc-950 text-white select-none pointer-events-auto overflow-y-auto custom-scrollbar animate-in fade-in duration-200"
      style={{
        paddingTop: 'max(0.75rem, env(safe-area-inset-top, 0px))',
        paddingBottom: 'max(1.5rem, env(safe-area-inset-bottom, 0px))',
      }}
    >
      {/* Top Header Bar */}
      <header className="sticky top-0 z-20 px-4 sm:px-8 py-3.5 sm:py-4 bg-zinc-950/90 backdrop-blur-xl border-b border-white/10 flex items-center justify-between shadow-lg">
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

          <div className="flex items-center gap-2">
            <div className="w-8 h-8 rounded-xl bg-amber-500/20 border border-amber-400/50 flex items-center justify-center shadow-md">
              <Radio className="w-4 h-4 text-amber-300" />
            </div>
            <div>
              <h1 className="text-sm sm:text-base font-bold font-serif text-amber-100">
                Menu &amp; Destinations
              </h1>
              <p className="text-[10px] sm:text-[11px] text-amber-300/80 font-serif italic hidden xs:block">
                यादें, जो दिल के करीब हैं
              </p>
            </div>
          </div>
        </div>
      </header>

      {/* Main Full-Screen Menu Container */}
      <main className="flex-1 w-full max-w-2xl mx-auto px-4 py-6 flex flex-col justify-between">
        <div className="flex flex-col gap-3">
          {/* 1. SHARE RADIO / INVITE FRIENDS */}
          <button
            onClick={() => triggerShare(onOpenShare)}
            className="w-full text-left p-4 rounded-2xl bg-gradient-to-r from-amber-500/20 via-amber-600/15 to-transparent border border-amber-400/50 hover:border-amber-300 text-white transition-all duration-200 group active:scale-98 cursor-pointer shadow-md"
          >
            <div className="flex items-center justify-between">
              <div className="flex items-center gap-3.5 min-w-0">
                <div className="w-11 h-11 rounded-xl bg-gradient-to-br from-amber-400 to-amber-600 flex items-center justify-center text-zinc-950 font-bold shrink-0 shadow-md">
                  <Share2 className="w-5 h-5 stroke-[2.4]" />
                </div>
                <div className="min-w-0">
                  <div className="flex items-center gap-1.5">
                    <span className="text-sm sm:text-base font-bold text-amber-100 font-serif">
                      Share &amp; Invite Friends
                    </span>
                  </div>
                  <p className="text-xs text-white/70 font-sans mt-0.5">
                    Share golden melodies and retro memories with family &amp; friends
                  </p>
                </div>
              </div>
              <Sparkles className="w-5 h-5 text-amber-400 group-hover:rotate-12 transition-transform shrink-0 ml-2" />
            </div>
          </button>

          {/* 2. FAVORITES TRACKLIST */}
          <a
            href="/menu-favorites"
            onClick={(e) => {
              e.preventDefault();
              navigate('/menu-favorites');
            }}
            className="w-full text-left p-4 rounded-2xl bg-zinc-900/80 hover:bg-zinc-850 border border-white/10 hover:border-amber-400/40 text-white transition-all duration-200 group active:scale-98 cursor-pointer shadow-md block"
          >
            <div className="flex items-center justify-between">
              <div className="flex items-center gap-3.5 min-w-0">
                <div className="w-11 h-11 rounded-xl bg-amber-500/15 border border-amber-400/30 flex items-center justify-center text-amber-300 shrink-0">
                  <Heart className="w-5 h-5 fill-amber-400/40 text-amber-300 drop-shadow-[0_0_6px_rgba(245,158,11,0.6)]" />
                </div>
                <div className="min-w-0">
                  <div className="flex items-center gap-2">
                    <span className="text-sm sm:text-base font-bold text-white font-serif block">
                      My Favorite Songs
                    </span>
                    <span className="text-[10px] px-2 py-0.5 rounded-full bg-amber-400/20 text-amber-300 font-mono font-bold border border-amber-400/30">
                      {favCount}
                    </span>
                  </div>
                  <p className="text-xs text-white/60 font-sans mt-0.5">
                    Your custom playlist of favorite Bollywood melodies
                  </p>
                </div>
              </div>
            </div>
          </a>

          {/* 3. CHANGE THEME */}
          <a
            href="/menu-theme"
            onClick={(e) => {
              e.preventDefault();
              navigate('/menu-theme');
            }}
            className="w-full text-left p-4 rounded-2xl bg-zinc-900/80 hover:bg-zinc-850 border border-white/10 hover:border-amber-400/40 text-white transition-all duration-200 group active:scale-98 cursor-pointer shadow-md block"
          >
            <div className="flex items-center justify-between">
              <div className="flex items-center gap-3.5 min-w-0">
                <div className="w-11 h-11 rounded-xl bg-amber-500/15 border border-amber-400/30 flex items-center justify-center text-amber-300 shrink-0">
                  <Palette className="w-5 h-5" />
                </div>
                <div className="min-w-0">
                  <div className="flex items-center gap-2">
                    <span className="text-sm sm:text-base font-bold text-white font-serif block">
                      Visual Atmosphere &amp; Themes
                    </span>
                    <span className="text-[10px] px-2 py-0.5 rounded-full bg-amber-400/20 text-amber-300 font-mono font-bold border border-amber-400/30 flex items-center gap-1">
                      <span>{currentTheme.emoji}</span>
                      <span>{currentTheme.name.split(' ')[0]}</span>
                    </span>
                  </div>
                  <p className="text-xs text-white/60 font-sans mt-0.5">
                    Select nostalgic visual atmosphere &amp; hand-painted retro backgrounds
                  </p>
                </div>
              </div>
            </div>
          </a>

          {/* 4. GOLDEN ERA RADIO STATIONS */}
          <div className="p-4 rounded-2xl bg-zinc-900/80 border border-white/10 shadow-md flex flex-col gap-2.5">
            <div className="flex items-center gap-2">
              <Radio className="w-4 h-4 text-amber-300" />
              <span className="text-xs sm:text-sm font-bold text-amber-100 font-serif">
                Golden Era Radio Stations
              </span>
            </div>
            <div className="grid grid-cols-3 sm:grid-cols-6 gap-1.5 sm:gap-2">
              {[
                { era: '1950s', label: '1950s Dawn', path: '/1950sera' },
                { era: '1960s', label: '1960s Romance', path: '/1960sera' },
                { era: '1970s', label: '1970s Groove', path: '/1970sera' },
                { era: '1980s', label: '1980s Ghazals', path: '/1980sera' },
                { era: '1990s', label: '1990s Nostalgia', path: '/1990sera' },
                { era: '2000s', label: '2000s Millennial', path: '/2000sera' },
              ].map((item) => (
                <a
                  key={item.era}
                  href={item.path}
                  onClick={(e) => {
                    e.preventDefault();
                    navigate(item.path);
                  }}
                  className="py-2 px-1 rounded-xl bg-white/5 hover:bg-white/10 border border-white/10 hover:border-amber-400/40 text-center text-xs font-serif text-stone-200 hover:text-amber-200 transition-all cursor-pointer active:scale-95"
                >
                  <span className="font-bold block text-amber-300/90 font-mono text-[11px] sm:text-xs">{item.era}</span>
                  <span className="text-[10px] text-stone-400 block truncate">{item.label.split(' ')[1]}</span>
                </a>
              ))}
            </div>
          </div>

          {/* 5. FULL SCREEN MODE */}
          {onToggleFullScreen && (
            <button
              onClick={onToggleFullScreen}
              className={`w-full text-left p-4 rounded-2xl border transition-all duration-200 group active:scale-98 cursor-pointer shadow-md ${
                isFullScreenMode
                  ? 'bg-amber-500/20 hover:bg-amber-500/25 border-amber-400/60 ring-1 ring-amber-400/30'
                  : 'bg-zinc-900/80 hover:bg-zinc-850 border-white/10 hover:border-amber-400/40'
              }`}
            >
              <div className="flex items-center justify-between">
                <div className="flex items-center gap-3.5 min-w-0">
                  <div className="w-11 h-11 rounded-xl bg-amber-400/15 border border-amber-400/30 flex items-center justify-center text-amber-300 shrink-0">
                    {isFullScreenMode ? (
                      <Minimize2 className="w-5 h-5" />
                    ) : (
                      <Maximize2 className="w-5 h-5" />
                    )}
                  </div>
                  <div className="min-w-0">
                    <div className="flex items-center gap-2">
                      <span className="text-sm sm:text-base font-bold text-white font-serif block">
                        {isFullScreenMode ? 'Exit Full Screen' : 'Full Screen Mode'}
                      </span>
                      <span className="text-[10px] px-2 py-0.5 rounded-full bg-amber-400/15 text-amber-300 font-mono font-bold border border-amber-400/30">
                        {isFullScreenMode ? 'Active' : 'Ambiance View'}
                      </span>
                    </div>
                    <p className="text-xs text-white/60 font-sans mt-0.5">
                      {isFullScreenMode 
                        ? 'Unhide player deck and era tiles' 
                        : 'Hide player & era tiles for unobstructed visual immersion'}
                    </p>
                  </div>
                </div>
              </div>
            </button>
          )}

          {/* 6. SUPPORT US */}
          <a
            href="/menu-support"
            onClick={(e) => {
              e.preventDefault();
              navigate('/menu-support');
            }}
            className="w-full text-left p-4 rounded-2xl bg-zinc-900/80 hover:bg-zinc-850 border border-white/10 hover:border-rose-400/40 text-white transition-all duration-200 group active:scale-98 cursor-pointer shadow-md block"
          >
            <div className="flex items-center gap-3.5">
              <div className="w-11 h-11 rounded-xl bg-rose-500/15 border border-rose-400/30 flex items-center justify-center text-rose-300 shrink-0">
                <Heart className="w-5 h-5 fill-rose-500/30 text-rose-300" />
              </div>
              <div className="min-w-0">
                <span className="text-sm sm:text-base font-bold text-white font-serif block">
                  Support Yaadon Ka Karwaan
                </span>
                <p className="text-xs text-white/60 font-sans mt-0.5">
                  Keep this nostalgic radio 100% ad-free &amp; independent via UPI contribution
                </p>
              </div>
            </div>
          </a>

          {/* 7. ABOUT */}
          <a
            href="/menu-about"
            onClick={(e) => {
              e.preventDefault();
              navigate('/menu-about');
            }}
            className="w-full text-left p-4 rounded-2xl bg-zinc-900/80 hover:bg-zinc-850 border border-white/10 hover:border-amber-400/40 text-white transition-all duration-200 group active:scale-98 cursor-pointer shadow-md block"
          >
            <div className="flex items-center gap-3.5">
              <div className="w-11 h-11 rounded-xl bg-amber-500/15 border border-amber-400/30 flex items-center justify-center text-amber-300 shrink-0">
                <Info className="w-5 h-5" />
              </div>
              <div className="min-w-0">
                <span className="text-sm sm:text-base font-bold text-white font-serif block">
                  About the Project
                </span>
                <p className="text-xs text-white/60 font-sans mt-0.5">
                  Discover the golden era timeline (1950s — 2000s) and project history
                </p>
              </div>
            </div>
          </a>

          {/* 8. SPOTIFY PLAYLIST COMPANION */}
          <button
            onClick={handleOpenSpotify}
            className="w-full flex items-center gap-3.5 p-4 rounded-2xl bg-zinc-900/80 hover:bg-emerald-950/40 border border-white/10 hover:border-emerald-500/40 text-white/90 hover:text-emerald-300 transition-all text-xs font-medium cursor-pointer group shadow-md"
          >
            <SpotifyLogo className="w-6 h-6 shrink-0 transition-transform group-hover:scale-110" />
            <span className="font-medium font-serif text-sm">Spotify Playlist Companion</span>
            <ExternalLink className="w-4 h-4 ml-auto opacity-50 group-hover:opacity-100" />
          </button>

          {/* 9. YOUTUBE MUSIC COMPANION */}
          <button
            onClick={handleOpenYouTube}
            className="w-full flex items-center gap-3.5 p-4 rounded-2xl bg-zinc-900/80 hover:bg-red-950/40 border border-white/10 hover:border-red-500/40 text-white/90 hover:text-red-300 transition-all text-xs font-medium cursor-pointer group shadow-md"
          >
            <YouTubeMusicLogo className="w-6 h-6 shrink-0 transition-transform group-hover:scale-110" />
            <span className="font-medium font-serif text-sm">YouTube Music Companion</span>
            <ExternalLink className="w-4 h-4 ml-auto opacity-50 group-hover:opacity-100" />
          </button>

          {/* 10. FEATURED LEGENDARY ARTISTS NAVIGATION GRID */}
          <div className="p-4 rounded-2xl bg-zinc-900/60 border border-white/10 flex flex-col gap-3 shadow-md mt-1">
            <div className="flex items-center justify-between">
              <span className="text-xs sm:text-sm font-bold text-amber-200 font-serif">
                Legendary Playback Artists
              </span>
              <span className="text-[10px] text-zinc-400 font-mono">Catalog Archive</span>
            </div>
            <div className="grid grid-cols-2 sm:grid-cols-3 gap-2 text-xs">
              {[
                { name: 'Lata Mangeshkar', slug: 'lata-mangeshkar' },
                { name: 'Kishore Kumar', slug: 'kishore-kumar' },
                { name: 'Mohammed Rafi', slug: 'mohammed-rafi' },
                { name: 'Asha Bhosle', slug: 'asha-bhosle' },
                { name: 'Alka Yagnik', slug: 'alka-yagnik' },
                { name: 'Kumar Sanu', slug: 'kumar-sanu' },
                { name: 'Udit Narayan', slug: 'udit-narayan' },
                { name: 'Mukesh', slug: 'mukesh' },
                { name: 'Sonu Nigam', slug: 'sonu-nigam' },
                { name: 'KK', slug: 'kk' },
                { name: 'Shaan', slug: 'shaan' },
                { name: 'Shreya Ghoshal', slug: 'shreya-ghoshal' },
              ].map((artist) => (
                <a
                  key={artist.slug}
                  href={`/artist/${artist.slug}`}
                  onClick={(e) => {
                    e.preventDefault();
                    navigate(`/artist/${artist.slug}`);
                  }}
                  className="p-2 rounded-xl bg-black/40 hover:bg-amber-500/15 border border-white/5 hover:border-amber-400/40 text-zinc-300 hover:text-amber-200 transition-colors truncate text-left"
                >
                  {artist.name}
                </a>
              ))}
            </div>
          </div>

          {/* 11. CURATED MUSIC DISCOVERIES */}
          <div className="p-4 rounded-2xl bg-zinc-900/60 border border-white/10 flex flex-col gap-3 shadow-md mt-1">
            <div className="flex items-center justify-between">
              <span className="text-xs sm:text-sm font-bold text-amber-200 font-serif flex items-center gap-1.5">
                <Sparkles className="w-3.5 h-3.5 text-amber-400" />
                Curated Music Discoveries
              </span>
              <span className="text-[10px] text-amber-400/80 font-mono">Special Collections</span>
            </div>
            <div className="grid grid-cols-1 sm:grid-cols-3 gap-2">
              <a
                href="/purane-hindi-gane"
                onClick={(e) => {
                  e.preventDefault();
                  navigate('/purane-hindi-gane');
                }}
                className="p-3 rounded-xl bg-white/5 hover:bg-amber-500/10 border border-white/10 hover:border-amber-400/40 text-left transition-all"
              >
                <span className="text-xs font-bold text-amber-200 block font-serif">Purane Hindi Gane</span>
                <span className="text-[10px] text-zinc-400 block mt-0.5">1950s–1970s Golden Dawn Classics</span>
              </a>
              <a
                href="/evergreen-hindi-songs"
                onClick={(e) => {
                  e.preventDefault();
                  navigate('/evergreen-hindi-songs');
                }}
                className="p-3 rounded-xl bg-white/5 hover:bg-amber-500/10 border border-white/10 hover:border-amber-400/40 text-left transition-all"
              >
                <span className="text-xs font-bold text-amber-200 block font-serif">Evergreen Hindi Songs</span>
                <span className="text-[10px] text-zinc-400 block mt-0.5">Timeless Cross-Decade Melodies</span>
              </a>
              <a
                href="/classic-hindi-duets"
                onClick={(e) => {
                  e.preventDefault();
                  navigate('/classic-hindi-duets');
                }}
                className="p-3 rounded-xl bg-white/5 hover:bg-amber-500/10 border border-white/10 hover:border-amber-400/40 text-left transition-all"
              >
                <span className="text-xs font-bold text-amber-200 block font-serif">Classic Hindi Duets</span>
                <span className="text-[10px] text-zinc-400 block mt-0.5">Iconic Vocal Chemistry & Pairings</span>
              </a>
            </div>
          </div>
        </div>

        {/* Bottom Legal Footer Links */}
        <div className="pt-8 pb-4 mt-8 border-t border-white/10 flex flex-col items-center gap-2.5">
          <div className="flex items-center justify-center gap-4 text-xs font-sans text-white/60">
            <a
              href="/menu-legal"
              onClick={(e) => {
                e.preventDefault();
                navigate('/menu-legal');
              }}
              className="hover:text-amber-300 transition-colors cursor-pointer"
            >
              Privacy Policy
            </a>
            <span className="text-white/20">•</span>
            <a
              href="/menu-legal"
              onClick={(e) => {
                e.preventDefault();
                navigate('/menu-legal');
              }}
              className="hover:text-amber-300 transition-colors cursor-pointer"
            >
              Terms of Use
            </a>
            <span className="text-white/20">•</span>
            <a
              href="/menu-legal"
              onClick={(e) => {
                e.preventDefault();
                navigate('/menu-legal');
              }}
              className="hover:text-amber-300 transition-colors cursor-pointer"
            >
              DMCA Notice
            </a>
          </div>

          <p className="text-[11px] text-white/40 font-sans">
            Yaadon Ka Karwaan • 100% Free Nostalgic Radio (1950s–2000s)
          </p>
        </div>
      </main>
    </div>
  );
});

MenuScreen.displayName = 'MenuScreen';
export default MenuScreen;
