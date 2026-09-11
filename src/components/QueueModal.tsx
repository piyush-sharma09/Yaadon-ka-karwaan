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
import { youtubeProvider } from '../services/youtubeProvider';
import { favoritesManager } from '../services/favoritesManager';
import { ERA_CATALOGS, ensureEraCatalogLoaded } from '../data/playlistData';

interface QueueModalProps {
  isOpen: boolean;
  onClose: () => void;
  initialTab?: Era | 'favorites';
}

const AVAILABLE_ERAS: { id: Era; label: string; subLabel: string; years: string }[] = [
  { id: '1950s', label: '1950s', subLabel: 'Early Golden Era', years: '1950 — 1959' },
  { id: '1960s', label: '1960s', subLabel: 'Melody & Romance', years: '1960 — 1969' },
  { id: '1970s', label: '1970s', subLabel: 'Evergreen Classics', years: '1970 — 1979' },
  { id: '1980s', label: '1980s', subLabel: 'Ghazals & Soul', years: '1980 — 1989' },
  { id: '1990s', label: '1990s', subLabel: '90s Nostalgia', years: '1990 — 1999' },
  { id: '2000s', label: '2000s', subLabel: '2000s Bollywood', years: '2000 — 2009' },
];

export const QueueModal: React.FC<QueueModalProps> = React.memo(({ isOpen, onClose, initialTab }) => {
  const [searchQuery, setSearchQuery] = useState<string>('');
  const [brainState, setBrainState] = useState(() => musicBrain.getState());
  const [activeTab, setActiveTab] = useState<Era | 'favorites'>(() => {
    if (initialTab) return initialTab;
    const s = musicBrain.getState();
    return s.isPlayingFavorites ? 'favorites' : s.selectedEra;
  });
  const [favoriteTracks, setFavoriteTracks] = useState<Track[]>(() => favoritesManager.getFavorites());
  const [catalogVersion, setCatalogVersion] = useState<number>(0);
  const activeTrackRef = useRef<HTMLDivElement | null>(null);

  // Ensure active tab's era catalog is loaded on demand
  useEffect(() => {
    if (!isOpen || activeTab === 'favorites') return;
    ensureEraCatalogLoaded(activeTab).then(() => {
      setCatalogVersion((v) => v + 1);
    });
  }, [isOpen, activeTab]);

  // Sync state from musicBrain and favoritesManager
  useEffect(() => {
    if (!isOpen) return;

    const currentBrain = musicBrain.getState();
    setBrainState(currentBrain);
    setFavoriteTracks(favoritesManager.getFavorites());

    // When modal opens, sync activeTab
    if (initialTab) {
      setActiveTab(initialTab);
    } else {
      setActiveTab(currentBrain.isPlayingFavorites ? 'favorites' : currentBrain.selectedEra);
    }

    const unsubscribeBrain = musicBrain.subscribe((s) => {
      setBrainState(s);
    });

    const unsubscribeFavs = favoritesManager.subscribe((favs) => {
      setFavoriteTracks(favs);
    });

    return () => {
      unsubscribeBrain();
      unsubscribeFavs();
    };
  }, [isOpen, initialTab]);

  // Keyboard accessibility: ESC to go back to radio
  useEffect(() => {
    if (!isOpen) return;
    const handleKeyDown = (e: KeyboardEvent) => {
      if (e.key === 'Escape') {
        onClose();
      }
    };
    window.addEventListener('keydown', handleKeyDown);
    return () => window.removeEventListener('keydown', handleKeyDown);
  }, [isOpen, onClose]);

  // Auto-scroll to currently playing track
  useEffect(() => {
    if (isOpen && activeTrackRef.current) {
      const timer = setTimeout(() => {
        activeTrackRef.current?.scrollIntoView({
          behavior: 'smooth',
          block: 'center',
        });
      }, 150);
      return () => clearTimeout(timer);
    }
  }, [isOpen, brainState.currentTrack?.id, activeTab]);

  const currentEra = brainState.selectedEra;
  const currentTrack = brainState.currentTrack;
  const currentTrackId = currentTrack?.id;
  const isPlaying = brainState.playbackState === 'playing';
  const isPlayingFavorites = brainState.isPlayingFavorites;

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

  // Find index of currently playing song in active catalog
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
    setActiveTab(tabId);
    if (tabId !== 'favorites') {
      musicBrain.selectEra(tabId);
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

  if (!isOpen) return null;

  return (
    <div 
      role="dialog"
      aria-modal="true"
      aria-labelledby="queue-screen-title"
      className="fixed inset-0 z-50 flex flex-col bg-zinc-950 text-white select-none pointer-events-auto overflow-hidden animate-in fade-in duration-200"
    >
      {/* 1. TOP HEADER NAVIGATION BAR */}
      <header 
        className="sticky top-0 z-20 px-3.5 sm:px-6 py-3 sm:py-3.5 bg-zinc-900/95 backdrop-blur-2xl border-b border-white/10 flex items-center justify-between shadow-lg shrink-0"
        style={{
          paddingTop: 'max(0.75rem, env(safe-area-inset-top, 0px))',
        }}
      >
        <div className="flex items-center gap-3">
          <button
            onClick={onClose}
            aria-label="Back to Radio"
            className="flex items-center gap-2 px-3.5 py-1.5 rounded-full bg-white/10 hover:bg-white/20 text-white hover:text-amber-200 transition-all cursor-pointer text-xs sm:text-sm font-serif group active:scale-95 border border-white/10 shadow-sm"
          >
            <ArrowLeft className="w-4 h-4 group-hover:-translate-x-1 transition-transform" />
            <span className="font-medium">Back to Radio</span>
          </button>

          <div className="h-5 w-[1px] bg-white/15 hidden sm:block" />

          <div>
            <h1 id="queue-screen-title" className="text-sm sm:text-base font-bold font-serif text-amber-100 flex items-center gap-2">
              <span>{activeTab === 'favorites' ? '💛 My Favorites & Collection' : `📻 ${activeTab} Golden Era Queue`}</span>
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
          {isPlayingFavorites ? (
            <div className="flex items-center gap-1.5 px-3 py-1 rounded-full bg-amber-400/20 border border-amber-400/40 text-amber-200 text-xs font-mono font-medium">
              <span className="w-2 h-2 rounded-full bg-amber-400 animate-pulse shadow-[0_0_8px_#f59e0b]" />
              <span>Playing Favs</span>
            </div>
          ) : (
            <div className="flex items-center gap-1.5 px-3 py-1 rounded-full bg-white/10 border border-white/15 text-stone-200 text-xs font-mono">
              <span className="w-2 h-2 rounded-full bg-emerald-400 animate-pulse shadow-[0_0_8px_#34d399]" />
              <span>Live {currentEra}</span>
            </div>
          )}
        </div>
      </header>

      {/* 2. ERA & FAVORITES HORIZONTAL SELECTOR TABS */}
      <nav 
        aria-label="Select Era or Favorites"
        className="px-3.5 sm:px-6 py-2.5 bg-black/60 backdrop-blur-xl border-b border-white/10 shrink-0"
      >
        <div className="max-w-5xl mx-auto flex items-center gap-1.5 sm:gap-2 overflow-x-auto no-scrollbar py-0.5">
          {AVAILABLE_ERAS.map((eraItem) => {
            const isSelected = activeTab === eraItem.id;
            const isLiveEra = !isPlayingFavorites && currentEra === eraItem.id;

            return (
              <button
                key={eraItem.id}
                onClick={() => handleTabSelect(eraItem.id)}
                className={`px-3.5 py-1.5 sm:px-4 sm:py-2 rounded-xl text-center transition-all duration-200 flex items-center gap-2 shrink-0 cursor-pointer text-xs sm:text-sm active:scale-95 ${
                  isSelected
                    ? 'bg-gradient-to-r from-amber-400 via-amber-500 to-amber-600 text-zinc-950 font-bold border border-amber-300 shadow-[0_0_16px_rgba(245,158,11,0.4)]'
                    : isLiveEra
                    ? 'bg-amber-500/20 text-amber-200 font-semibold border border-amber-400/40 hover:bg-amber-500/30'
                    : 'bg-white/[0.06] text-stone-200/90 hover:text-white hover:bg-white/15 border border-white/10'
                }`}
              >
                {isLiveEra && !isSelected && (
                  <span className="w-1.5 h-1.5 rounded-full bg-amber-400 animate-pulse shadow-[0_0_6px_#f59e0b]" />
                )}
                <span className="tracking-wide">{eraItem.label}</span>
                <span className={`text-[10px] font-mono hidden md:inline ${isSelected ? 'text-zinc-950/80 font-semibold' : 'text-stone-400'}`}>
                  • {eraItem.subLabel}
                </span>
              </button>
            );
          })}

          {/* 💛 Favorites Tab */}
          <button
            onClick={() => handleTabSelect('favorites')}
            className={`px-3.5 py-1.5 sm:px-4 sm:py-2 rounded-xl text-center transition-all duration-200 flex items-center gap-1.5 shrink-0 cursor-pointer text-xs sm:text-sm active:scale-95 ${
              activeTab === 'favorites'
                ? 'bg-gradient-to-r from-amber-400 via-amber-500 to-amber-600 text-zinc-950 font-bold border border-amber-300 shadow-[0_0_16px_rgba(245,158,11,0.4)]'
                : 'bg-white/[0.06] text-amber-300 hover:text-amber-200 hover:bg-amber-950/30 border border-amber-400/25'
            }`}
          >
            <Heart className={`w-3.5 h-3.5 sm:w-4 sm:h-4 ${activeTab === 'favorites' ? 'fill-zinc-950 text-zinc-950 stroke-[2.5]' : 'fill-amber-400/40 text-amber-400 stroke-[2]'}`} />
            <span className="tracking-wide">Favorites</span>
            <span className={`text-[10px] font-mono font-bold px-1.5 py-0.2 rounded-full ${activeTab === 'favorites' ? 'bg-zinc-950 text-amber-300' : 'bg-amber-400/20 text-amber-300 border border-amber-400/30'}`}>
              {favoriteTracks.length}
            </span>
          </button>
        </div>
      </nav>

      {/* 3. REALTIME NOW PLAYING CONTROL DECK EMBEDDED IN QUEUE */}
      {currentTrack && (
        <div className="bg-gradient-to-r from-zinc-900 via-black to-zinc-900 border-b border-amber-500/30 px-3.5 sm:px-6 py-2.5 shrink-0 shadow-md">
          <div className="max-w-5xl mx-auto flex items-center justify-between gap-3">
            
            {/* Left: Thumbnail & Real-time Song Info with Exact Track Number */}
            <div className="flex items-center gap-2.5 sm:gap-3.5 min-w-0 flex-1">
              <div 
                onClick={() => musicBrain.togglePlayPause()}
                className="w-10 h-10 sm:w-11 sm:h-11 rounded-xl bg-zinc-900 border border-amber-400/60 overflow-hidden flex items-center justify-center shrink-0 shadow cursor-pointer group"
                title={isPlaying ? "Pause" : "Play"}
              >
                {currentTrack.youtubeVideoId ? (
                  <img
                    src={`https://img.youtube.com/vi/${currentTrack.youtubeVideoId}/hqdefault.jpg`}
                    alt={currentTrack.title}
                    width={44}
                    height={44}
                    loading="lazy"
                    decoding="async"
                    className={`w-full h-full object-cover ${isPlaying ? 'brightness-110' : 'opacity-85'}`}
                    referrerPolicy="no-referrer"
                    onError={(e) => {
                      (e.target as HTMLImageElement).src = '/appicon-256.webp';
                    }}
                  />
                ) : (
                  <Disc3 className={`w-6 h-6 text-amber-400 ${isPlaying ? 'animate-spin' : ''}`} />
                )}
              </div>

              <div className="min-w-0 flex-1">
                <div className="flex items-center gap-2">
                  {isPlaying ? (
                    <div className="flex items-end gap-0.5 h-3 shrink-0" title="Playing Live">
                      <span className="w-0.5 bg-amber-400 h-full animate-[pulse_0.6s_ease-in-out_infinite]" />
                      <span className="w-0.5 bg-amber-300 h-2/3 animate-[pulse_0.4s_ease-in-out_infinite]" />
                      <span className="w-0.5 bg-amber-400 h-4/5 animate-[pulse_0.7s_ease-in-out_infinite]" />
                    </div>
                  ) : (
                    <span className="w-1.5 h-1.5 rounded-full bg-white/40 shrink-0" />
                  )}
                  <span className="text-xs sm:text-sm font-bold font-serif text-white truncate">
                    {currentTrack.title}
                  </span>
                  
                  {/* Realtime Track Index Pill */}
                  {currentTrackIndexInCatalog >= 0 && (
                    <span className="text-[10px] px-2 py-0.2 rounded-md bg-amber-400 text-zinc-950 font-bold font-mono shrink-0 shadow-sm">
                      Track #{String(currentTrackIndexInCatalog + 1).padStart(2, '0')} of {currentCatalog.length}
                    </span>
                  )}
                </div>

                <p className="text-[11px] sm:text-xs text-stone-300 truncate font-sans mt-0.5">
                  <span className="text-amber-300/90 font-medium">{currentTrack.artist}</span>
                  {currentTrack.album && <span className="text-white/50"> • Film: {currentTrack.album}</span>}
                </p>
              </div>
            </div>

            {/* Right: Quick Playback Controls */}
            <div className="flex items-center gap-1.5 sm:gap-2 shrink-0">
              <button
                onClick={() => musicBrain.playPrevious()}
                title="Previous Song"
                aria-label="Previous Track"
                className="p-1.5 sm:p-2 rounded-full hover:bg-white/10 text-white/80 hover:text-white transition-all cursor-pointer active:scale-95"
              >
                <SkipBack className="w-4 h-4 sm:w-5 sm:h-5" />
              </button>

              <button
                onClick={() => musicBrain.togglePlayPause()}
                title={isPlaying ? "Pause" : "Play"}
                aria-label={isPlaying ? "Pause" : "Play"}
                className="w-9 h-9 sm:w-10 sm:h-10 rounded-full bg-gradient-to-br from-amber-300 via-amber-400 to-amber-500 text-zinc-950 flex items-center justify-center font-bold shadow-[0_0_14px_rgba(245,158,11,0.5)] active:scale-95 cursor-pointer"
              >
                {isPlaying ? (
                  <Pause className="w-4 h-4 sm:w-4.5 sm:h-4.5 fill-current" />
                ) : (
                  <Play className="w-4 h-4 sm:w-4.5 sm:h-4.5 fill-current translate-x-0.5" />
                )}
              </button>

              <button
                onClick={() => musicBrain.playNext()}
                title="Next Song"
                aria-label="Next Track"
                className="p-1.5 sm:p-2 rounded-full hover:bg-white/10 text-white/80 hover:text-white transition-all cursor-pointer active:scale-95"
              >
                <SkipForward className="w-4 h-4 sm:w-5 sm:h-5" />
              </button>
            </div>

          </div>
        </div>
      )}

      {/* 4. SEARCH BAR & FAVORITES ACTION HEADER */}
      <div className="px-3.5 sm:px-6 py-2.5 bg-zinc-900/70 border-b border-white/10 shrink-0">
        <div className="max-w-5xl mx-auto flex flex-col sm:flex-row items-center gap-2.5">
          {/* Search Input */}
          <div className="relative w-full flex-1">
            <Search className="w-4 h-4 text-amber-400 absolute left-3 top-1/2 -translate-y-1/2" />
            <input
              type="text"
              value={searchQuery}
              onChange={(e) => setSearchQuery(e.target.value)}
              placeholder={`Search in ${activeTab === 'favorites' ? 'Favorites' : activeTab} (e.g. Lata, Kishore, Rafi, Sholay)...`}
              className="w-full bg-zinc-950 border border-white/15 focus:border-amber-400 rounded-xl pl-9 pr-8 py-2 text-xs sm:text-sm text-white placeholder-white/40 outline-none transition-colors shadow-inner"
            />
            {searchQuery && (
              <button
                onClick={() => setSearchQuery('')}
                className="absolute right-2.5 top-1/2 -translate-y-1/2 p-1 text-white/50 hover:text-white"
                aria-label="Clear Search"
              >
                <X className="w-3.5 h-3.5" />
              </button>
            )}
          </div>

          {/* If on Favorites tab, show Play All button */}
          {activeTab === 'favorites' && favoriteTracks.length > 0 && (
            <button
              onClick={handlePlayAllFavorites}
              className="w-full sm:w-auto flex items-center justify-center gap-2 px-4 py-2 rounded-xl bg-gradient-to-r from-amber-400 to-amber-500 hover:from-amber-300 hover:to-amber-400 text-zinc-950 font-bold text-xs sm:text-sm shadow-[0_0_14px_rgba(245,158,11,0.35)] transition-all cursor-pointer shrink-0 active:scale-95"
            >
              <Play className="w-4 h-4 fill-current" />
              <span>Play All {favoriteTracks.length} Favorites</span>
            </button>
          )}
        </div>
      </div>

      {/* 5. MAIN SCROLLABLE TRACKLIST */}
      <main className="flex-1 overflow-y-auto custom-scrollbar p-3.5 sm:p-6 max-w-5xl w-full mx-auto pb-20">
        {filteredTracks.length === 0 ? (
          <div className="py-16 text-center text-white/60 space-y-3">
            {activeTab === 'favorites' ? (
              <div className="max-w-md mx-auto p-6 rounded-3xl bg-zinc-900/60 border border-white/10 space-y-3">
                <Heart className="w-12 h-12 mx-auto text-amber-400/60 fill-amber-400/15" />
                <h3 className="text-base font-bold font-serif text-amber-100">No favorite melodies yet</h3>
                <p className="text-xs sm:text-sm text-stone-300 font-sans leading-relaxed">
                  Tap the <strong className="text-amber-300">❤️ heart icon</strong> on any song in the player or queue to curate your personal golden playlist!
                </p>
                <button
                  onClick={() => handleTabSelect(currentEra)}
                  className="px-4 py-2 rounded-xl bg-amber-400 text-zinc-950 font-bold text-xs font-serif shadow-md hover:bg-amber-300 transition-colors cursor-pointer"
                >
                  Explore {currentEra} Songs
                </button>
              </div>
            ) : (
              <div className="max-w-md mx-auto p-6 rounded-3xl bg-zinc-900/60 border border-white/10 space-y-2">
                <Music className="w-10 h-10 mx-auto text-amber-400/50" />
                <h3 className="text-sm sm:text-base font-bold font-serif text-white">No tracks match "{searchQuery}"</h3>
                <p className="text-xs text-stone-400">
                  Try searching with singer name (e.g. Lata, Rafi, Mukesh) or movie title.
                </p>
                <button
                  onClick={() => setSearchQuery('')}
                  className="px-3.5 py-1.5 rounded-lg bg-white/10 hover:bg-white/20 text-white text-xs font-medium transition-colors"
                >
                  Clear Search
                </button>
              </div>
            )}
          </div>
        ) : (
          <div className="space-y-2 sm:space-y-2.5">
            {filteredTracks.map((track, index) => {
              const isCurrent = currentTrackId === track.id;
              const isCurrentPlaying = isCurrent && isPlaying;
              const isFav = favoritesManager.isFavorite(track.id);

              return (
                <div
                  key={track.id || index}
                  ref={isCurrent ? (node) => { activeTrackRef.current = node; } : null}
                  role="button"
                  tabIndex={0}
                  onClick={() => handleTrackSelect(track)}
                  onKeyDown={(e) => {
                    if (e.key === 'Enter' || e.key === ' ') {
                      e.preventDefault();
                      handleTrackSelect(track);
                    }
                  }}
                  className={`w-full text-left p-3 sm:p-3.5 rounded-2xl transition-all duration-200 flex items-center justify-between gap-3 group active:scale-[0.99] cursor-pointer ${
                    isCurrent
                      ? 'bg-gradient-to-r from-amber-500/25 via-amber-600/15 to-zinc-900 border-2 border-amber-400 shadow-[0_0_24px_rgba(245,158,11,0.25)] text-amber-100'
                      : 'bg-zinc-900/70 hover:bg-zinc-850 border border-white/10 hover:border-amber-400/40 text-stone-200 hover:text-white shadow-sm'
                  }`}
                >
                  {/* Left: Serial Number / Equalizer Animation / Play Button */}
                  <div className="flex items-center gap-3 sm:gap-4 min-w-0 flex-1">
                    <div 
                      className={`w-10 h-10 sm:w-11 sm:h-11 rounded-xl flex items-center justify-center shrink-0 border transition-all ${
                        isCurrent
                          ? 'bg-amber-400 text-zinc-950 border-amber-300 shadow-[0_0_12px_rgba(245,158,11,0.6)] font-bold'
                          : 'bg-zinc-800 text-stone-300 border-white/10 group-hover:border-amber-400/50 group-hover:text-amber-300'
                      }`}
                    >
                      {isCurrentPlaying ? (
                        <div className="flex items-end gap-0.5 h-4">
                          <span className="w-1 bg-zinc-950 h-full animate-[pulse_0.6s_ease-in-out_infinite]" />
                          <span className="w-1 bg-zinc-950 h-2/3 animate-[pulse_0.4s_ease-in-out_infinite]" />
                          <span className="w-1 bg-zinc-950 h-4/5 animate-[pulse_0.8s_ease-in-out_infinite]" />
                        </div>
                      ) : isCurrent ? (
                        <Pause className="w-4.5 h-4.5 fill-current" />
                      ) : (
                        <>
                          <span className="text-xs sm:text-sm font-mono font-bold group-hover:hidden">
                            #{String(index + 1).padStart(2, '0')}
                          </span>
                          <Play className="w-4.5 h-4.5 fill-current hidden group-hover:block translate-x-0.5" />
                        </>
                      )}
                    </div>

                    {/* Middle Details: Song Title, Singer, Film Album, Year */}
                    <div className="min-w-0 flex-1">
                      <div className="flex items-center gap-2 flex-wrap">
                        <span className={`text-xs sm:text-sm md:text-base font-bold font-serif truncate ${isCurrent ? 'text-amber-200 drop-shadow' : 'text-white'}`}>
                          {track.title}
                        </span>
                        {isCurrent && (
                          <span className="text-[9px] px-2 py-0.5 rounded-full bg-amber-400 text-zinc-950 font-bold font-mono shrink-0 shadow">
                            NOW PLAYING
                          </span>
                        )}
                      </div>

                      <div className="flex items-center gap-2.5 text-[11px] sm:text-xs text-stone-300 truncate mt-1">
                        <span className="flex items-center gap-1 text-amber-300/90 font-medium truncate">
                          <Mic2 className="w-3 h-3 text-amber-400 shrink-0" />
                          <span className="truncate">{track.artist}</span>
                        </span>
                        {track.album && (
                          <span className="hidden sm:flex items-center gap-1 text-stone-400 truncate">
                            <span>•</span>
                            <Film className="w-3 h-3 text-stone-400 shrink-0" />
                            <span className="truncate">{track.album}</span>
                          </span>
                        )}
                        {track.year && (
                          <span className="hidden md:inline text-stone-400 font-mono">
                            ({track.year})
                          </span>
                        )}
                      </div>
                    </div>
                  </div>

                  {/* Right: Duration + Favorite Heart Action */}
                  <div className="flex items-center gap-2.5 sm:gap-3.5 shrink-0">
                    <span className="text-xs font-mono text-stone-400 font-medium">
                      {formatDuration(track.duration)}
                    </span>

                    {/* Favorite Heart Action */}
                    <button
                      type="button"
                      onClick={(e) => handleToggleFav(e, track)}
                      title={isFav ? "Remove from Favorites" : "Add to Favorites"}
                      aria-label={isFav ? "Remove from Favorites" : "Add to Favorites"}
                      className={`p-2 rounded-full transition-all cursor-pointer active:scale-125 ${
                        isFav 
                          ? 'text-amber-400 bg-amber-400/20 border border-amber-400/50 shadow-[0_0_10px_rgba(245,158,11,0.3)]' 
                          : 'text-stone-400 hover:text-amber-300 hover:bg-white/10 border border-white/10'
                      }`}
                    >
                      <Heart 
                        className={`w-4 h-4 sm:w-4.5 sm:h-4.5 transition-all ${
                          isFav 
                            ? 'fill-amber-400 text-amber-400 stroke-[2]' 
                            : 'stroke-stone-300 stroke-[2] fill-transparent'
                        }`} 
                      />
                    </button>
                  </div>
                </div>
              );
            })}
          </div>
        )}
      </main>
    </div>
  );
});

QueueModal.displayName = 'QueueModal';
