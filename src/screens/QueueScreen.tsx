import React, { useState, useEffect, useMemo, useRef } from 'react';
import { 
  ArrowLeft, 
  Play, 
  Pause, 
  Search, 
  Music, 
  Disc3, 
  Sparkles, 
  Radio, 
  Mic2, 
  Film, 
  Heart,
  SkipBack,
  SkipForward,
  X,
  Volume2
} from 'lucide-react';
import { Track, Era } from '../types';
import { musicBrain } from '../services/MusicBrain';
import { favoritesManager } from '../services/favoritesManager';
import { ERA_CATALOGS, ensureEraCatalogLoaded } from '../data/playlistData';
import { navigate, goBack } from '../router';
import { ERA_SEO_CONFIG } from '../config/eraSeoConfig';

interface QueueScreenProps {
  activeTab: Era | 'favorites';
  onBack?: () => void;
}

const AVAILABLE_ERAS: { id: Era; label: string; subLabel: string; years: string }[] = [
  { id: '1950s', label: '1950s', subLabel: 'Early Golden Era', years: '1950 — 1959' },
  { id: '1960s', label: '1960s', subLabel: 'Melody & Romance', years: '1960 — 1969' },
  { id: '1970s', label: '1970s', subLabel: 'Evergreen Classics', years: '1970 — 1979' },
  { id: '1980s', label: '1980s', subLabel: 'Ghazals & Soul', years: '1980 — 1989' },
  { id: '1990s', label: '1990s', subLabel: '90s Nostalgia', years: '1990 — 1999' },
  { id: '2000s', label: '2000s', subLabel: '2000s Bollywood', years: '2000 — 2009' },
];

export const QueueScreen: React.FC<QueueScreenProps> = React.memo(({ activeTab, onBack }) => {
  const [searchQuery, setSearchQuery] = useState<string>('');
  const [brainState, setBrainState] = useState(() => musicBrain.getState());
  const [favoriteTracks, setFavoriteTracks] = useState<Track[]>(() => favoritesManager.getFavorites());
  const [catalogVersion, setCatalogVersion] = useState<number>(0);
  const activeTrackRef = useRef<HTMLDivElement | null>(null);

  const handleBack = () => {
    if (onBack) {
      onBack();
    } else {
      if (activeTab !== 'favorites') {
        goBack(`/${activeTab}era`);
      } else {
        goBack('/');
      }
    }
  };

  useEffect(() => {
    const handleKeyDown = (e: KeyboardEvent) => {
      if (e.key === 'Escape') handleBack();
    };
    window.addEventListener('keydown', handleKeyDown);
    return () => window.removeEventListener('keydown', handleKeyDown);
  }, [activeTab]);

  // Ensure active tab's era catalog is loaded on demand
  useEffect(() => {
    if (activeTab === 'favorites') return;
    ensureEraCatalogLoaded(activeTab).then(() => {
      setCatalogVersion((v) => v + 1);
    });
  }, [activeTab]);

  // Sync state from musicBrain and favoritesManager
  useEffect(() => {
    const currentBrain = musicBrain.getState();
    setBrainState(currentBrain);
    setFavoriteTracks(favoritesManager.getFavorites());

    const unsubscribeBrain = musicBrain.subscribe((newState) => {
      setBrainState(newState);
    });

    const unsubscribeFavs = favoritesManager.subscribe((favs) => {
      setFavoriteTracks(favs);
    });

    return () => {
      unsubscribeBrain();
      unsubscribeFavs();
    };
  }, []);

  const currentTrackId = brainState.currentTrack?.id;
  const isPlaying = brainState.playbackState === 'playing';
  const currentEra = brainState.selectedEra;

  // Active Catalog for current view tab
  const currentCatalog = useMemo(() => {
    if (activeTab === 'favorites') {
      return favoriteTracks;
    }
    const tabTracks = ERA_CATALOGS[activeTab];
    if (tabTracks && tabTracks.length > 0) return tabTracks;
    const eraTracks = ERA_CATALOGS[currentEra];
    if (eraTracks && eraTracks.length > 0) return eraTracks;
    return ERA_CATALOGS['1950s'] || [];
  }, [activeTab, currentEra, favoriteTracks, catalogVersion]);

  // Filtered tracks
  const filteredTracks = useMemo(() => {
    if (!searchQuery.trim()) return currentCatalog;
    const query = searchQuery.toLowerCase().trim();
    return currentCatalog.filter(
      (track) =>
        track.title.toLowerCase().includes(query) ||
        track.artist.toLowerCase().includes(query) ||
        (track.album && track.album.toLowerCase().includes(query)) ||
        (track.year && track.year.includes(query))
    );
  }, [currentCatalog, searchQuery]);

  const currentTrackIndexInCatalog = useMemo(() => {
    if (!currentTrackId) return -1;
    return currentCatalog.findIndex((t) => t.id === currentTrackId);
  }, [currentCatalog, currentTrackId]);

  const formatDuration = (secs: number) => {
    if (!secs || isNaN(secs)) return '3:30';
    const m = Math.floor(secs / 60);
    const s = Math.floor(secs % 60);
    return `${m}:${s < 10 ? '0' : ''}${s}`;
  };

  const handleTrackSelect = (track: Track) => {
    if (currentTrackId === track.id) {
      musicBrain.togglePlayPause();
    } else {
      if (activeTab === 'favorites') {
        musicBrain.playCustomTracklist(favoriteTracks, track);
      } else {
        if (activeTab !== currentEra) {
          musicBrain.selectEra(activeTab as Era);
        }
        musicBrain.playTrack(track);
      }
    }
  };

  const handlePlayAllFavorites = () => {
    if (favoriteTracks.length > 0) {
      musicBrain.playCustomTracklist(favoriteTracks);
    }
  };

  const handleTabSelect = (tabId: Era | 'favorites') => {
    if (tabId === 'favorites') {
      navigate('/menu-favorites');
    } else {
      musicBrain.selectEra(tabId);
      navigate(`/${tabId}`);
    }
    setSearchQuery('');
  };

  const handleToggleFav = (e: React.MouseEvent, track: Track) => {
    e.stopPropagation();
    const isNowFav = favoritesManager.toggleFavorite(track);
    const songName = track.title || 'Track';
    musicBrain.dismissNetworkNotice();
    setTimeout(() => {
      musicBrain.setNoticeAutoDismiss(isNowFav ? `Added "${songName}" to Favorites` : `Removed "${songName}" from Favorites`);
    }, 50);
  };

  return (
    <div 
      className="relative min-h-[100vh] min-h-[100dvh] w-full flex flex-col bg-zinc-950 text-white select-none pointer-events-auto overflow-hidden animate-in fade-in duration-200"
      style={{
        paddingTop: 'max(0.75rem, env(safe-area-inset-top, 0px))',
      }}
    >
      {/* 1. TOP HEADER NAVIGATION BAR */}
      <header className="sticky top-0 z-20 px-3.5 sm:px-6 py-3 sm:py-3.5 bg-zinc-950/95 backdrop-blur-2xl border-b border-white/10 flex items-center justify-between shadow-lg shrink-0">
        <div className="flex items-center gap-3">
          <button
            onClick={handleBack}
            aria-label="Back to Radio"
            className="flex items-center gap-2 px-3.5 py-1.5 rounded-full bg-white/10 hover:bg-white/20 text-white hover:text-amber-200 transition-all cursor-pointer text-xs sm:text-sm font-serif group active:scale-95 border border-white/10 shadow-sm"
          >
            <ArrowLeft className="w-4 h-4 group-hover:-translate-x-1 transition-transform" />
            <span className="font-medium">Back to Radio</span>
          </button>

          <div className="h-5 w-[1px] bg-white/15 hidden sm:block" />

          <div>
            <h1 className="text-sm sm:text-base font-bold font-serif text-amber-100 flex items-center gap-2">
              <span>
                {activeTab === 'favorites' 
                  ? '💛 My Favorites & Collection' 
                  : ERA_SEO_CONFIG[activeTab]?.queue.h1 || `📻 ${activeTab} Golden Era Queue`}
              </span>
              <span className="text-[10px] px-2 py-0.5 rounded-full bg-amber-400/20 border border-amber-400/30 text-amber-300 font-mono font-semibold">
                {currentCatalog.length} {currentCatalog.length === 1 ? 'Track' : 'Tracks'}
              </span>
            </h1>
            <p className="text-[11px] text-stone-300 font-sans hidden sm:block">
              {activeTab === 'favorites'
                ? 'Your personally bookmarked evergreen melodies'
                : `Playing all curated songs of the ${activeTab} Bollywood decade`}
            </p>
          </div>
        </div>

        {/* Real-time Status Badge on Top Right */}
        <div className="flex items-center gap-2">
          {isPlaying && (
            <div className="hidden xs:flex items-center gap-1.5 px-2.5 py-1 rounded-full bg-amber-500/15 border border-amber-400/30 text-amber-300 text-[11px] font-medium font-mono">
              <span className="w-1.5 h-1.5 rounded-full bg-amber-400 animate-pulse" />
              <span>LIVE</span>
            </div>
          )}
        </div>
      </header>

      {/* 2. ERA SELECTION TABS BAR (Horizontal Scrollable) */}
      <div className="bg-zinc-900/80 border-b border-white/10 px-3 sm:px-6 py-2.5 flex items-center gap-1.5 sm:gap-2 overflow-x-auto no-scrollbar shrink-0">
        {AVAILABLE_ERAS.map((era) => {
          const isSelected = activeTab === era.id;
          return (
            <a
              key={era.id}
              href={`/${era.id}`}
              onClick={(e) => {
                e.preventDefault();
                handleTabSelect(era.id);
              }}
              aria-label={`Explore ${era.label} Songs Queue`}
              className={`flex items-center gap-1.5 px-3 py-1.5 sm:px-4 sm:py-2 rounded-xl text-xs sm:text-sm font-serif font-medium whitespace-nowrap transition-all duration-200 cursor-pointer active:scale-95 ${
                isSelected
                  ? 'bg-gradient-to-r from-amber-400 to-amber-500 text-zinc-950 font-bold shadow-[0_0_15px_rgba(245,158,11,0.35)] border border-amber-300'
                  : 'bg-white/5 hover:bg-white/10 text-white/80 hover:text-white border border-white/10'
              }`}
            >
              <span>{era.label}</span>
              <span className={`text-[10px] hidden sm:inline ${isSelected ? 'text-zinc-950/80' : 'text-stone-400'}`}>
                ({ERA_CATALOGS[era.id]?.length || 0})
              </span>
            </a>
          );
        })}

        {/* Favorites Tab */}
        <a
          href="/menu-favorites"
          onClick={(e) => {
            e.preventDefault();
            handleTabSelect('favorites');
          }}
          aria-label="View Favorite Songs"
          className={`flex items-center gap-1.5 px-3 py-1.5 sm:px-4 sm:py-2 rounded-xl text-xs sm:text-sm font-serif font-medium whitespace-nowrap transition-all duration-200 cursor-pointer active:scale-95 ${
            activeTab === 'favorites'
              ? 'bg-gradient-to-r from-amber-400 to-amber-500 text-zinc-950 font-bold shadow-[0_0_15px_rgba(245,158,11,0.35)] border border-amber-300'
              : 'bg-white/5 hover:bg-white/10 text-white/80 hover:text-white border border-white/10'
          }`}
        >
          <Heart className={`w-3.5 h-3.5 ${activeTab === 'favorites' ? 'fill-zinc-950 text-zinc-950' : 'text-amber-400 fill-amber-400/40'}`} />
          <span>Favorites</span>
          <span className={`text-[10px] ${activeTab === 'favorites' ? 'text-zinc-950/80' : 'text-stone-400'}`}>
            ({favoriteTracks.length})
          </span>
        </a>
      </div>

      {/* 3. SEARCH & FILTER BAR */}
      <div className="px-3.5 sm:px-6 py-2.5 bg-zinc-950 border-b border-white/5 flex items-center justify-between gap-3 shrink-0">
        <div className="relative flex-1 max-w-md">
          <Search className="w-4 h-4 text-white/40 absolute left-3 top-1/2 -translate-y-1/2" />
          <input
            type="text"
            value={searchQuery}
            onChange={(e) => setSearchQuery(e.target.value)}
            placeholder={`Search songs, singers, films in ${activeTab === 'favorites' ? 'Favorites' : activeTab}...`}
            className="w-full bg-zinc-900/80 border border-white/10 rounded-xl pl-9 pr-8 py-2 text-xs sm:text-sm text-white placeholder:text-white/40 focus:outline-none focus:border-amber-400/60 focus:ring-1 focus:ring-amber-400/30 transition-all font-sans"
          />
          {searchQuery && (
            <button
              onClick={() => setSearchQuery('')}
              className="absolute right-2.5 top-1/2 -translate-y-1/2 text-white/40 hover:text-white cursor-pointer p-0.5"
            >
              <X className="w-3.5 h-3.5" />
            </button>
          )}
        </div>

        {activeTab === 'favorites' && favoriteTracks.length > 0 && (
          <button
            onClick={handlePlayAllFavorites}
            className="flex items-center gap-1.5 px-3 py-2 rounded-xl bg-amber-400 hover:bg-amber-300 text-zinc-950 text-xs font-bold font-serif transition-all cursor-pointer shadow-md shrink-0 active:scale-95"
          >
            <Play className="w-3.5 h-3.5 fill-current" />
            <span>Play All</span>
          </button>
        )}
      </div>

      {/* 3.5. ERA INTRODUCTORY CONTEXT & INTERNAL LINK TO RADIO LANDING */}
      {activeTab !== 'favorites' && ERA_SEO_CONFIG[activeTab] && (
        <div className="px-3.5 sm:px-6 py-2 bg-amber-500/5 border-b border-amber-500/10 flex flex-col sm:flex-row sm:items-center justify-between gap-1.5 text-xs text-stone-300 shrink-0">
          <p className="text-[11px] sm:text-xs text-stone-300 font-sans leading-relaxed">
            {ERA_SEO_CONFIG[activeTab].queue.intro}
          </p>
          <a
            href={`/${activeTab}era`}
            onClick={(e) => {
              e.preventDefault();
              navigate(`/${activeTab}era`);
            }}
            className="inline-flex items-center gap-1 text-amber-300 hover:text-amber-200 font-serif font-medium text-xs whitespace-nowrap underline underline-offset-2 shrink-0 transition-colors"
          >
            <Radio className="w-3.5 h-3.5" />
            <span>Tune to {activeTab} Retro Radio Station</span>
          </a>
        </div>
      )}

      {/* 4. TRACKLIST SCROLL CONTAINER */}
      <main className="flex-1 overflow-y-auto custom-scrollbar px-2 sm:px-6 py-3 space-y-1.5">
        {filteredTracks.length === 0 ? (
          <div className="flex flex-col items-center justify-center py-16 text-center text-white/50 space-y-3">
            <Disc3 className="w-12 h-12 text-white/20 animate-spin" style={{ animationDuration: '8s' }} />
            <p className="text-sm font-serif">
              {searchQuery ? 'No matching songs found' : activeTab === 'favorites' ? 'No favorite songs yet' : 'Loading era songs...'}
            </p>
            {activeTab === 'favorites' && !searchQuery && (
              <p className="text-xs text-white/40 max-w-xs">
                Tap the heart icon on any song while listening to add it to your custom playlist.
              </p>
            )}
          </div>
        ) : (
          filteredTracks.map((track, idx) => {
            const isThisTrackActive = currentTrackId === track.id;
            const isTrackPlaying = isThisTrackActive && isPlaying;
            const isFav = favoritesManager.isFavorite(track.id);

            return (
              <div
                key={track.id || `${track.title}-${idx}`}
                ref={isThisTrackActive ? activeTrackRef : null}
                onClick={() => handleTrackSelect(track)}
                className={`group flex items-center justify-between p-2.5 sm:p-3 rounded-2xl transition-all duration-200 cursor-pointer border ${
                  isThisTrackActive
                    ? 'bg-amber-500/15 border-amber-400/60 shadow-[0_0_20px_rgba(245,158,11,0.15)] ring-1 ring-amber-400/30'
                    : 'bg-zinc-900/40 hover:bg-zinc-850/80 border-white/5 hover:border-white/15'
                }`}
              >
                {/* Left: Track index & Play indicator & Track Info */}
                <div className="flex items-center gap-3 min-w-0 flex-1">
                  {/* Play Button Knob */}
                  <button
                    type="button"
                    onClick={(e) => {
                      e.stopPropagation();
                      handleTrackSelect(track);
                    }}
                    aria-label={isTrackPlaying ? `Pause ${track.title}` : `Play ${track.title}`}
                    className={`w-9 h-9 sm:w-10 sm:h-10 rounded-xl flex items-center justify-center shrink-0 transition-all ${
                      isThisTrackActive
                        ? 'bg-amber-400 text-zinc-950 shadow-md scale-105'
                        : 'bg-white/10 group-hover:bg-amber-400/20 text-white group-hover:text-amber-300'
                    }`}
                  >
                    {isTrackPlaying ? (
                      <Pause className="w-4 h-4 fill-current" />
                    ) : (
                      <Play className="w-4 h-4 fill-current translate-x-0.5" />
                    )}
                  </button>

                  {/* Track Details */}
                  <div className="min-w-0 flex-1">
                    <div className="flex items-center gap-2">
                      <h3 className={`text-xs sm:text-sm font-bold font-serif truncate ${
                        isThisTrackActive ? 'text-amber-200' : 'text-white group-hover:text-amber-100'
                      }`}>
                        {track.title}
                      </h3>
                      {track.era && (
                        <span className="text-[9px] px-1.5 py-0.2 rounded bg-white/10 text-white/70 font-mono hidden xs:inline-block shrink-0">
                          {track.era}
                        </span>
                      )}
                    </div>
                    <p className="text-[11px] sm:text-xs text-stone-300 font-sans truncate mt-0.5">
                      {track.artist} {track.album ? `• ${track.album}` : ''} {track.year ? `(${track.year})` : ''}
                    </p>
                  </div>
                </div>

                {/* Right: Duration & Favorite Heart */}
                <div className="flex items-center gap-2.5 shrink-0 ml-2">
                  <span className="text-[11px] font-mono text-stone-400 hidden xs:inline">
                    {formatDuration(track.duration || 210)}
                  </span>

                  <button
                    type="button"
                    onClick={(e) => handleToggleFav(e, track)}
                    aria-label={isFav ? `Remove ${track.title} from favorites` : `Add ${track.title} to favorites`}
                    className="p-1.5 rounded-full hover:bg-white/10 text-white/60 hover:text-amber-300 transition-colors cursor-pointer"
                  >
                    <Heart className={`w-4 h-4 transition-all ${
                      isFav ? 'fill-amber-400 text-amber-400 scale-110' : 'text-white/40 hover:text-amber-300'
                    }`} />
                  </button>
                </div>
              </div>
            );
          })
        )}
      </main>

      {/* 5. BOTTOM DOCKED NOW PLAYING BAR (Active inside Queue Screen) */}
      {brainState.currentTrack && (
        <footer className="sticky bottom-0 z-20 px-4 py-2.5 bg-zinc-950/95 backdrop-blur-xl border-t border-amber-500/20 flex items-center justify-between shadow-2xl shrink-0">
          <div className="flex items-center gap-3 min-w-0 flex-1">
            <div className="w-9 h-9 rounded-xl bg-amber-500/20 border border-amber-400/40 flex items-center justify-center text-amber-300 shrink-0">
              <Music className={`w-4 h-4 ${isPlaying ? 'animate-bounce' : ''}`} />
            </div>
            <div className="min-w-0 flex-1">
              <p className="text-xs sm:text-sm font-bold font-serif text-white truncate">
                {brainState.currentTrack.title}
              </p>
              <p className="text-[11px] text-amber-300/80 font-sans truncate">
                {brainState.currentTrack.artist}
              </p>
            </div>
          </div>

          <div className="flex items-center gap-2 shrink-0">
            <button
              onClick={() => musicBrain.playPrevious()}
              aria-label="Previous track"
              className="p-2 rounded-full hover:bg-white/10 text-white/80 hover:text-white transition-colors cursor-pointer"
            >
              <SkipBack className="w-4 h-4" />
            </button>
            <button
              onClick={() => musicBrain.togglePlayPause()}
              aria-label={isPlaying ? 'Pause' : 'Play'}
              className="w-9 h-9 rounded-full bg-amber-400 hover:bg-amber-300 text-zinc-950 flex items-center justify-center font-bold shadow-md transition-all cursor-pointer"
            >
              {isPlaying ? (
                <Pause className="w-4 h-4 fill-current" />
              ) : (
                <Play className="w-4 h-4 fill-current translate-x-0.5" />
              )}
            </button>
            <button
              onClick={() => musicBrain.playNext()}
              aria-label="Next track"
              className="p-2 rounded-full hover:bg-white/10 text-white/80 hover:text-white transition-colors cursor-pointer"
            >
              <SkipForward className="w-4 h-4" />
            </button>
          </div>
        </footer>
      )}
    </div>
  );
});

QueueScreen.displayName = 'QueueScreen';
export default QueueScreen;
