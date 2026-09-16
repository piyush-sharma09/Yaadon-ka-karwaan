import React, { useState, useEffect, useRef, useCallback } from 'react';
import { 
  Play, 
  Pause, 
  SkipBack, 
  SkipForward, 
  ListMusic, 
  Loader2, 
  Disc3, 
  Mic2, 
  RotateCw,
  AlertCircle,
  Heart,
  Maximize2,
  Minimize2,
  ChevronUp,
  Eye,
  Music2
} from 'lucide-react';
import { MusicBrainState, Era, Track } from '../types';
import { musicBrain } from '../services/MusicBrain';
import { youtubeProvider } from '../services/youtubeProvider';
import { favoritesManager } from '../services/favoritesManager';
import { navigate } from '../router';

const ERAS_LIST: Era[] = ['1950s', '1960s', '1970s', '1980s', '1990s', '2000s'];

interface PlayerProps {
  onOpenQueue?: (tab?: Era | 'favorites') => void;
  state?: MusicBrainState;
  isFullScreenMode?: boolean;
  onToggleFullScreen?: () => void;
}

interface AutoMarqueeTextProps {
  text: string;
  className?: string;
  title?: string;
}

const AutoMarqueeText: React.FC<AutoMarqueeTextProps> = ({
  text,
  className = '',
  title,
}) => {
  const containerRef = useRef<HTMLDivElement>(null);
  const textRef = useRef<HTMLSpanElement>(null);
  const [shouldAnimate, setShouldAnimate] = useState(false);
  const [scrollDistance, setScrollDistance] = useState(0);

  const measure = useCallback(() => {
    if (typeof window === 'undefined') return;
    requestAnimationFrame(() => {
      if (containerRef.current && textRef.current) {
        const containerWidth = containerRef.current.clientWidth;
        const textWidth = textRef.current.scrollWidth;
        if (textWidth > containerWidth + 1) {
          setShouldAnimate(true);
          setScrollDistance(textWidth - containerWidth);
        } else {
          setShouldAnimate(false);
          setScrollDistance(0);
        }
      }
    });
  }, []);

  useEffect(() => {
    measure();

    let resizeObserver: ResizeObserver | null = null;
    if (typeof ResizeObserver !== 'undefined' && containerRef.current) {
      resizeObserver = new ResizeObserver(() => measure());
      resizeObserver.observe(containerRef.current);
    }

    let resizeTimeout: any = null;
    const handleResize = () => {
      clearTimeout(resizeTimeout);
      resizeTimeout = setTimeout(measure, 150);
    };

    window.addEventListener('resize', handleResize, { passive: true });
    return () => {
      clearTimeout(resizeTimeout);
      if (resizeObserver) resizeObserver.disconnect();
      window.removeEventListener('resize', handleResize);
    };
  }, [text, measure]);

  return (
    <div ref={containerRef} className="overflow-hidden whitespace-nowrap w-full relative">
      <span
        title={title || text}
        className={`inline-block ${className} ${shouldAnimate ? 'animate-marquee-text' : ''}`}
        style={
          shouldAnimate
            ? ({
                '--marquee-distance': `-${scrollDistance + 14}px`,
              } as React.CSSProperties)
            : undefined
        }
      >
        <span ref={textRef}>{text}</span>
      </span>
    </div>
  );
};

const PlayerProgressBar: React.FC = React.memo(() => {
  const [timeState, setTimeState] = useState(() => ({
    currentTime: musicBrain.getState().currentTime,
    duration: musicBrain.getState().duration,
  }));
  const [hoverPercent, setHoverPercent] = useState<number | null>(null);
  const barRef = useRef<HTMLDivElement>(null);

  useEffect(() => {
    let prevCurrent = musicBrain.getState().currentTime;
    let prevDuration = musicBrain.getState().duration;

    const unsubscribe = musicBrain.subscribe((s) => {
      if (s.currentTime !== prevCurrent || s.duration !== prevDuration) {
        prevCurrent = s.currentTime;
        prevDuration = s.duration;
        setTimeState({ currentTime: s.currentTime, duration: s.duration });
      }
    });
    return () => unsubscribe();
  }, []);

  const formatTime = (secs: number) => {
    if (isNaN(secs) || secs < 0) return '0:00';
    const m = Math.floor(secs / 60);
    const s = Math.floor(secs % 60);
    return `${m}:${s < 10 ? '0' : ''}${s}`;
  };

  const handleSeek = (e: React.ChangeEvent<HTMLInputElement>) => {
    const newTime = parseFloat(e.target.value);
    musicBrain.seekTo(newTime);
  };

  const handleMouseMove = (e: React.MouseEvent<HTMLDivElement>) => {
    if (barRef.current && timeState.duration > 0) {
      const rect = barRef.current.getBoundingClientRect();
      const pos = Math.max(0, Math.min(1, (e.clientX - rect.left) / rect.width));
      setHoverPercent(pos);
    }
  };

  const handleMouseLeave = () => {
    setHoverPercent(null);
  };

  const percent = timeState.duration > 0 ? (timeState.currentTime / timeState.duration) * 100 : 0;
  const hoverTime = hoverPercent !== null && timeState.duration > 0 ? hoverPercent * timeState.duration : null;

  return (
    <div className="flex items-center gap-2 text-[10px] sm:text-xs text-amber-200/75 px-1 pt-1 sm:pt-1.5 pb-0.5 w-full">
      <span className="w-7 sm:w-9 text-right font-mono font-semibold text-amber-300/90 text-[10px] sm:text-xs shrink-0 select-none">
        {formatTime(timeState.currentTime)}
      </span>

      <div 
        ref={barRef}
        onMouseMove={handleMouseMove}
        onMouseLeave={handleMouseLeave}
        className="relative flex-1 flex items-center group py-1.5 cursor-pointer"
      >
        {/* Track Groove */}
        <div className="absolute inset-x-0 h-1.5 bg-white/20 rounded-full overflow-hidden backdrop-blur-sm border border-white/5">
          <div 
            className="h-full bg-gradient-to-r from-amber-500 via-amber-400 to-amber-300 rounded-full shadow-[0_0_10px_rgba(245,158,11,0.45)] transition-all duration-100 ease-out"
            style={{ width: `${percent}%` }}
          />
        </div>

        {/* Hover Time Tooltip */}
        {hoverTime !== null && (
          <div 
            className="absolute -top-6 -translate-x-1/2 px-2 py-0.5 rounded-md bg-zinc-950/90 border border-amber-400/40 text-[10px] font-mono font-medium text-amber-200 shadow-md pointer-events-none z-30 backdrop-blur-md"
            style={{ left: `${(hoverPercent || 0) * 100}%` }}
          >
            {formatTime(hoverTime)}
          </div>
        )}

        {/* Native Range Seeker */}
        <input
          type="range"
          min={0}
          max={timeState.duration || 100}
          step={0.1}
          value={timeState.currentTime}
          onChange={handleSeek}
          aria-label="Seek playback position"
          className="relative z-10 w-full h-3 opacity-0 cursor-pointer"
        />

        {/* Playhead Pin with Gold Halo */}
        <div 
          className="absolute w-3 h-3 sm:w-3.5 sm:h-3.5 rounded-full bg-gradient-to-br from-amber-200 to-amber-400 border border-white shadow-[0_0_8px_rgba(245,158,11,0.6)] pointer-events-none -translate-x-1/2 transition-all duration-75 group-hover:scale-125"
          style={{ left: `${percent}%` }}
        />
      </div>

      <span className="w-7 sm:w-9 text-left font-mono font-medium text-amber-200/60 text-[10px] sm:text-xs shrink-0 select-none">
        {formatTime(timeState.duration)}
      </span>
    </div>
  );
});

PlayerProgressBar.displayName = 'PlayerProgressBar';

export const Player: React.FC<PlayerProps> = React.memo(({ 
  onOpenQueue, 
  state: propState,
  isFullScreenMode = false,
  onToggleFullScreen
}) => {
  const [internalState, setInternalState] = useState<MusicBrainState>(() => musicBrain.getState());

  useEffect(() => {
    if (!propState) {
      const unsubscribe = musicBrain.subscribe((s) => {
        setInternalState(s);
      });
      return () => unsubscribe();
    }
  }, [propState]);

  // Global Pro Shortcuts support (Space: Play/Pause, ArrowLeft/Right: Seek, Ctrl+N: Next, Ctrl+P: Prev, Ctrl+Q: Queue, F/H: FullScreen Toggle)
  useEffect(() => {
    const handleKeyDown = (e: KeyboardEvent) => {
      const target = e.target as HTMLElement;
      if (
        target &&
        (target.tagName === 'INPUT' ||
          target.tagName === 'TEXTAREA' ||
          target.isContentEditable)
      ) {
        return;
      }

      if (!e.ctrlKey && !e.metaKey && !e.altKey) {
        if (e.code === 'Space') {
          e.preventDefault();
          musicBrain.togglePlayPause();
          return;
        }
        if (e.code === 'KeyF' || e.code === 'KeyH') {
          e.preventDefault();
          onToggleFullScreen?.();
          return;
        }
        if (e.code === 'ArrowLeft') {
          e.preventDefault();
          const cur = musicBrain.getState().currentTime;
          musicBrain.seekTo(Math.max(0, cur - 5));
          return;
        }
        if (e.code === 'ArrowRight') {
          e.preventDefault();
          const cur = musicBrain.getState().currentTime;
          const dur = musicBrain.getState().duration;
          musicBrain.seekTo(Math.min(dur || 9999, cur + 5));
          return;
        }
      }

      const hasModifier = e.ctrlKey || e.metaKey;
      if (hasModifier) {
        if (e.code === 'KeyN') {
          e.preventDefault();
          musicBrain.playNext();
        } else if (e.code === 'KeyP') {
          e.preventDefault();
          musicBrain.playPrevious();
        } else if (e.code === 'KeyQ') {
          e.preventDefault();
          onOpenQueue();
        }
      }
    };

    window.addEventListener('keydown', handleKeyDown);
    return () => window.removeEventListener('keydown', handleKeyDown);
  }, [onOpenQueue, onToggleFullScreen]);

  const state = propState || internalState;
  const { currentTrack: rawTrack, queue, playbackState, selectedEra, isPlayingFavorites, error } = state;
  const currentTrack = rawTrack || queue[0] || null;

  const [favoriteTracks, setFavoriteTracks] = useState<Track[]>(() => favoritesManager.getFavorites());
  const isFavorite = currentTrack ? favoritesManager.isFavorite(currentTrack.id) : false;

  useEffect(() => {
    const unsubscribe = favoritesManager.subscribe((favs) => {
      setFavoriteTracks(favs);
    });
    return () => unsubscribe();
  }, []);

  const handleToggleFavorite = (e: React.MouseEvent) => {
    e.stopPropagation();
    if (!currentTrack) return;
    const isNowFav = favoritesManager.toggleFavorite(currentTrack);

    // Provide friendly toast message through musicBrain
    const songName = currentTrack.title || 'Track';
    if (isNowFav) {
      musicBrain.dismissNetworkNotice();
      setTimeout(() => {
        musicBrain.setNoticeAutoDismiss(`Added "${songName}" to Favorites`);
      }, 50);
    } else {
      musicBrain.dismissNetworkNotice();
      setTimeout(() => {
        musicBrain.setNoticeAutoDismiss(`Removed from Favorites`);
      }, 50);
    }
  };

  const handlePlayFavoritesTile = () => {
    const favs = favoritesManager.getFavorites();
    if (favs.length > 0) {
      musicBrain.playCustomTracklist(favs);
      musicBrain.setNoticeAutoDismiss(`Playing ${favs.length} Favorite Bollywood Classics`);
      navigate('/menu-favorites');
    } else {
      musicBrain.dismissNetworkNotice();
      setTimeout(() => {
        musicBrain.setNoticeAutoDismiss(`No favorite songs yet! Tap the golden heart icon on any song to add.`);
      }, 50);
      if (onOpenQueue) onOpenQueue('favorites');
      else navigate('/menu-favorites');
    }
  };

  const isPlaying = playbackState === 'playing';
  const isLoading = playbackState === 'loading' || playbackState === 'buffering';
  const isUnavailable = playbackState === 'unavailable' || playbackState === 'error';

  const artworkSrc = currentTrack ? (currentTrack.artwork || currentTrack.artworkUrl) : '';

  // FULL SCREEN IMMERSION MODE OR PLAYER DECK WITH SMOOTH CSS TRANSITION
  return (
    <>
      {isFullScreenMode ? (
        /* FULL SCREEN IMMERSION MODE (Era Tiles & Player Deck Hidden - Sleek Translucent Unhide Capsule) */
        <div 
          key="unhide-pill-capsule"
          className="fixed bottom-3 sm:bottom-5 left-1/2 -translate-x-1/2 z-40 pointer-events-auto select-none transition-all duration-300 animate-in fade-in slide-in-from-bottom-3"
          style={{
            paddingBottom: 'env(safe-area-inset-bottom, 0px)',
          }}
        >
          <button
            onClick={() => onToggleFullScreen?.()}
            aria-label="Unhide Era Tiles & Music Player"
            title="Unhide Music Player & Era Tiles (or press 'F')"
            className="flex items-center gap-2.5 px-4 py-2 sm:px-5 sm:py-2.5 rounded-full bg-black/45 hover:bg-black/65 backdrop-blur-xl border border-white/20 hover:border-amber-400/60 text-white/90 hover:text-amber-200 shadow-[0_8px_30px_rgba(0,0,0,0.5),0_0_15px_rgba(245,158,11,0.15)] hover:shadow-[0_8px_30px_rgba(0,0,0,0.6),0_0_24px_rgba(245,158,11,0.3)] hover:scale-105 active:scale-95 transition-all duration-300 cursor-pointer text-xs sm:text-sm font-sans group"
          >
            {isPlaying ? (
              <div className="flex items-end gap-[2.5px] h-3.5 shrink-0" title="Playing Live">
                <span className="w-0.5 bg-amber-400 h-full animate-[pulse_0.6s_ease-in-out_infinite] rounded-full shadow-[0_0_6px_#f59e0b]" />
                <span className="w-0.5 bg-amber-300 h-2/3 animate-[pulse_0.4s_ease-in-out_infinite] rounded-full shadow-[0_0_6px_#f59e0b]" />
                <span className="w-0.5 bg-amber-400 h-4/5 animate-[pulse_0.7s_ease-in-out_infinite] rounded-full shadow-[0_0_6px_#f59e0b]" />
              </div>
            ) : (
              <Eye className="w-4 h-4 text-white/80 group-hover:text-amber-300 transition-colors" />
            )}
            <span className="font-medium text-white/95 group-hover:text-white tracking-wide">
              Unhide Player
            </span>
            {currentTrack && (
              <span className="text-[11px] text-amber-300/90 max-w-[130px] sm:max-w-[220px] truncate hidden xs:inline font-mono">
                • {currentTrack.title}
              </span>
            )}
            <ChevronUp className="w-4 h-4 text-amber-300/80 group-hover:-translate-y-0.5 group-hover:text-amber-200 transition-transform duration-200" />
          </button>
        </div>
      ) : (
        <div 
          key="full-player-deck"
          className="fixed bottom-2 sm:bottom-4 left-2 right-2 sm:left-4 sm:right-4 z-40 max-w-2xl mx-auto pointer-events-auto select-none flex flex-col gap-1.5 sm:gap-2 transition-all duration-300 animate-in fade-in slide-in-from-bottom-4"
          style={{
            paddingBottom: 'env(safe-area-inset-bottom, 0px)',
          }}
        >
      {/* 📻 RETRO ERA TILES BAR (Subtle Translucent Glassmorphism with Golden Ember Accents) */}
      <div className="flex items-center justify-between gap-1 sm:gap-1.5 px-2 py-1.5 bg-black/35 sm:bg-black/40 backdrop-blur-xl border border-white/15 rounded-2xl shadow-[0_8px_32px_rgba(0,0,0,0.35)] overflow-x-auto no-scrollbar relative overflow-hidden">
        {/* Subtle Top Hairline Highlight */}
        <div className="absolute top-0 inset-x-4 h-[1px] bg-gradient-to-r from-transparent via-white/25 to-transparent pointer-events-none" />

        {ERAS_LIST.map((era) => {
          const isSelected = !isPlayingFavorites && selectedEra === era;
          return (
            <a
              key={era}
              href={`/${era}era`}
              onClick={(e) => {
                e.preventDefault();
                musicBrain.selectEra(era);
                navigate(`/${era}era`);
              }}
              aria-label={`Tune to ${era} Golden Era Radio Station`}
              title={`Tune to ${era} Golden Era Radio Station`}
              className={`flex-1 min-w-[50px] sm:min-w-[62px] py-1.5 px-1 sm:px-2 rounded-xl text-center transition-all duration-200 cursor-pointer flex items-center justify-center relative overflow-hidden backdrop-blur-md active:scale-95 ${
                isSelected
                  ? 'bg-gradient-to-b from-amber-400/25 via-amber-500/15 to-amber-600/10 border border-amber-300/60 text-amber-100 shadow-[0_0_15px_rgba(245,158,11,0.25),inset_0_1px_0_rgba(255,255,255,0.25)]'
                  : 'bg-white/[0.05] hover:bg-white/[0.12] border border-white/[0.08] hover:border-white/20 text-white/80 hover:text-white shadow-[inset_0_1px_0_rgba(255,255,255,0.08)]'
              }`}
            >
              <div className="flex items-center justify-center gap-1.5">
                {isSelected && (
                  <span className="w-1.5 h-1.5 rounded-full bg-amber-400 shadow-[0_0_8px_#f59e0b] shrink-0 animate-pulse" />
                )}
                <span className={`text-xs sm:text-sm tracking-wider transition-colors ${
                  isSelected 
                    ? 'font-bold text-amber-200 drop-shadow-[0_1px_2px_rgba(0,0,0,0.8)]' 
                    : 'font-medium text-stone-200/90 hover:text-white'
                }`}>
                  {era}
                </span>
              </div>
            </a>
          );
        })}

        {/* 💛 FAVORITES GRAPHIC HEART TILE */}
        {(() => {
          const isFavsSelected = !!isPlayingFavorites;
          return (
            <a
              href="/menu-favorites"
              onClick={(e) => {
                e.preventDefault();
                handlePlayFavoritesTile();
              }}
              aria-label={favoriteTracks.length > 0 ? `Favs: Play ${favoriteTracks.length} Favorites` : 'Favs: Play Favorites Collection'}
              title={favoriteTracks.length > 0 ? `Play all ${favoriteTracks.length} Favorite Songs in Queue` : 'Open Favorites Queue'}
              className={`flex-1 min-w-[54px] sm:min-w-[68px] py-1.5 px-1.5 sm:px-2.5 rounded-xl text-center transition-all duration-200 cursor-pointer flex items-center justify-center active:scale-95 relative overflow-hidden backdrop-blur-md ${
                isFavsSelected
                  ? 'bg-gradient-to-b from-amber-400/25 via-amber-500/15 to-amber-600/10 border border-amber-300/60 text-amber-100 shadow-[0_0_15px_rgba(245,158,11,0.25),inset_0_1px_0_rgba(255,255,255,0.25)]'
                  : 'bg-white/[0.05] hover:bg-white/[0.12] border border-white/[0.08] hover:border-white/20 text-white/80 hover:text-white shadow-[inset_0_1px_0_rgba(255,255,255,0.08)]'
              }`}
            >
              <div className="flex items-center justify-center gap-1.5">
                {isFavsSelected ? (
                  <>
                    <span className="w-1.5 h-1.5 rounded-full bg-amber-400 shadow-[0_0_8px_#f59e0b] shrink-0 animate-pulse" />
                    <Heart className="w-3.5 h-3.5 sm:w-4 sm:h-4 text-amber-300 fill-amber-400/60 drop-shadow-[0_0_6px_rgba(245,158,11,0.4)]" />
                  </>
                ) : (
                  <Heart className="w-3.5 h-3.5 sm:w-4 sm:h-4 text-amber-400/90 stroke-[2] fill-transparent" />
                )}
                <span className={`text-xs sm:text-sm tracking-wider hidden xs:inline transition-colors ${
                  isFavsSelected ? 'font-bold text-amber-200 drop-shadow-[0_1px_2px_rgba(0,0,0,0.8)]' : 'font-medium text-stone-200/90 hover:text-white'
                }`}>
                  Favs
                </span>
                <span className={`text-[10px] font-mono font-semibold px-1.5 py-0.2 rounded-full border transition-colors ${
                  isFavsSelected 
                    ? 'bg-amber-400/25 text-amber-200 border-amber-400/40 shadow-sm' 
                    : 'bg-white/10 text-white/80 border-white/15'
                }`}>
                  {favoriteTracks.length}
                </span>
              </div>
            </a>
          );
        })()}
      </div>

      {/* MAIN FLOATING RETRO FROSTED GLASS PLAYER DECK */}
      <div className="bg-gradient-to-b from-black/60 via-zinc-950/70 to-black/75 backdrop-blur-2xl border border-white/15 rounded-2xl sm:rounded-3xl p-3 sm:p-4 text-white shadow-[0_14px_45px_rgba(0,0,0,0.6)] relative overflow-hidden">
        
        {/* Top Champagne Hairline Shimmer */}
        <div className="absolute top-0 inset-x-6 sm:inset-x-12 h-[1px] bg-gradient-to-r from-transparent via-amber-400/60 to-transparent pointer-events-none" />

        {/* Row 1: Artwork + Realtime Track Meta (Music Name & Singer Name) + Controls */}
        <div className="flex items-center justify-between gap-2 sm:gap-3.5">
          
          {/* Left: Vinyl Artwork Thumbnail + Realtime Track Title & Singer Name */}
          <div className="flex items-center gap-2 sm:gap-3 min-w-0 flex-1">
            <div 
              className="relative w-10 h-10 sm:w-12 sm:h-12 rounded-full overflow-hidden bg-black/90 shrink-0 border border-amber-500/40 shadow-[0_4px_14px_rgba(0,0,0,0.8)] flex items-center justify-center cursor-pointer group"
              onClick={() => musicBrain.togglePlayPause()}
              title={isPlaying ? "Pause" : "Play"}
            >
              {artworkSrc ? (
                <img
                  src={artworkSrc}
                  alt={currentTrack?.title ? `${currentTrack.title} by ${currentTrack.artist || 'Classic Artist'} — Album Artwork` : 'Vinyl record spinning retro Hindi track'}
                  width={48}
                  height={48}
                  loading="lazy"
                  decoding="async"
                  className={`w-full h-full object-cover rounded-full transition-transform duration-300 ${isPlaying ? 'animate-vinyl-spin' : 'group-hover:scale-105'}`}
                  referrerPolicy="no-referrer"
                  onError={(e) => {
                    const target = e.target as HTMLImageElement;
                    const vid = currentTrack?.youtubeVideoId || currentTrack?.providerTrackId;
                    if (vid && !target.src.includes('img.youtube.com')) {
                      target.src = `https://img.youtube.com/vi/${vid}/hqdefault.jpg`;
                    } else {
                      target.src = '/appicon-256.webp';
                    }
                  }}
                />
              ) : (
                <Disc3 className={`w-6 h-6 sm:w-7 sm:h-7 text-amber-400 ${isPlaying ? 'animate-spin' : ''}`} />
              )}
              {/* Center Golden Spindle */}
              <div className="absolute w-2.5 h-2.5 sm:w-3 sm:h-3 rounded-full bg-gradient-to-br from-amber-300 to-amber-500 border border-zinc-950 shadow-inner" />
            </div>

            {/* Track Name & Singer Name */}
            <div className="min-w-0 flex-1 flex flex-col justify-center">
              {/* Music Name with Equalizer + Full Name AutoMarquee */}
              <div className="flex items-center gap-1.5 min-w-0">
                {/* Live Realtime Equalizer Mini Bars */}
                {isPlaying ? (
                  <div className="flex items-end gap-[2px] h-3.5 shrink-0" title="Playing Live">
                    <span className="w-0.5 bg-amber-400 h-full animate-[pulse_0.6s_ease-in-out_infinite] rounded-full shadow-[0_0_4px_#f59e0b]" />
                    <span className="w-0.5 bg-amber-300 h-2/3 animate-[pulse_0.4s_ease-in-out_infinite] rounded-full shadow-[0_0_4px_#f59e0b]" />
                    <span className="w-0.5 bg-amber-400 h-4/5 animate-[pulse_0.7s_ease-in-out_infinite] rounded-full shadow-[0_0_4px_#f59e0b]" />
                  </div>
                ) : (
                  <span className="w-1.5 h-1.5 rounded-full bg-white/40 shrink-0" />
                )}

                {/* Full Song Name */}
                <div className="min-w-0 flex-1">
                  <AutoMarqueeText
                    text={currentTrack ? currentTrack.title : 'Tuning frequency...'}
                    title={currentTrack ? `Song: ${currentTrack.title}` : 'Tuning frequency...'}
                    className="text-xs sm:text-sm font-bold text-white tracking-wide font-serif leading-tight"
                  />
                </div>

                {/* Era Badge */}
                <span className="text-[9px] px-1.5 py-0.2 rounded-md bg-amber-400/15 text-amber-300 font-bold border border-amber-400/30 shrink-0 font-mono hidden xs:inline-block">
                  {selectedEra}
                </span>
              </div>
              
              {/* Singer Name */}
              <div className="flex items-center gap-1.5 text-[11px] sm:text-xs mt-0.5 min-w-0 font-sans leading-tight">
                <Mic2 className="w-2.5 h-2.5 sm:w-3 sm:h-3 text-amber-400/90 shrink-0" />
                <div className="min-w-0 flex-1">
                  <AutoMarqueeText
                    text={
                      currentTrack
                        ? currentTrack.album 
                          ? `${currentTrack.artist} • ${currentTrack.album}` 
                          : currentTrack.artist
                        : 'Golden Bollywood Legend'
                    }
                    title={currentTrack ? `Singer: ${currentTrack.artist}${currentTrack.album ? ` • Movie: ${currentTrack.album}` : ''}` : 'Singer: Golden Bollywood Legend'}
                    className="text-white/80 font-medium"
                  />
                </div>
              </div>
            </div>
          </div>

          {/* Right Controls: Back, Playpause, Forward, [Yellow Outline Heart FAVORITES Button], Queue, FullScreen */}
          <div className="flex items-center gap-1 sm:gap-1.5 shrink-0">
            
            {/* 1. BACK (Previous Track) */}
            <button
              onClick={() => musicBrain.playPrevious()}
              aria-label="Back"
              title="Back (Previous Song)"
              className="p-1.5 sm:p-2 rounded-full text-white/80 hover:text-white hover:bg-white/10 active:scale-95 transition-all cursor-pointer border border-transparent hover:border-white/15"
            >
              <SkipBack className="w-4 h-4 sm:w-4.5 sm:h-4.5" />
            </button>

            {/* 2. PLAYPAUSE (Master Play/Pause Knob with Satin Amber Finish) */}
            <button
              onClick={() => musicBrain.togglePlayPause()}
              aria-label={isPlaying ? 'Pause' : 'Play'}
              title={isPlaying ? 'Pause (Space)' : 'Play (Space)'}
              className={`w-10 h-10 sm:w-11 sm:h-11 rounded-full bg-gradient-to-br from-amber-300 via-amber-400 to-amber-500 hover:from-amber-200 hover:to-amber-400 text-zinc-950 font-bold flex items-center justify-center active:scale-95 transition-all border border-amber-200/90 relative cursor-pointer ${
                isPlaying 
                  ? 'shadow-[0_0_20px_rgba(245,158,11,0.55),0_4px_12px_rgba(0,0,0,0.5)]' 
                  : 'shadow-[0_4px_14px_rgba(0,0,0,0.5)] hover:shadow-[0_0_15px_rgba(245,158,11,0.4)]'
              }`}
            >
              {isLoading ? (
                <Loader2 className="w-4.5 h-4.5 sm:w-5 sm:h-5 text-zinc-950 animate-spin" />
              ) : isPlaying ? (
                <Pause className="w-4.5 h-4.5 sm:w-5 sm:h-5 fill-current text-zinc-950" />
              ) : (
                <Play className="w-4.5 h-4.5 sm:w-5 sm:h-5 fill-current text-zinc-950 translate-x-0.5" />
              )}
            </button>

            {/* 3. FORWARD (Next Track) */}
            <button
              onClick={() => musicBrain.playNext()}
              aria-label="Forward"
              title="Forward (Next Song)"
              className="p-1.5 sm:p-2 rounded-full text-white/80 hover:text-white hover:bg-white/10 active:scale-95 transition-all cursor-pointer border border-transparent hover:border-white/15"
            >
              <SkipForward className="w-4 h-4 sm:w-4.5 sm:h-4.5" />
            </button>

            {/* 💛 4. YELLOW OUTLINE HEART BUTTON */}
            <button
              onClick={handleToggleFavorite}
              aria-label={isFavorite ? "Remove from Favorites" : "Add to Favorites"}
              title={isFavorite ? "Remove from Favorites" : "Add to Favorites"}
              disabled={!currentTrack}
              className={`p-1.5 sm:p-2 rounded-full transition-all cursor-pointer active:scale-125 ${
                isFavorite 
                  ? 'text-amber-400 bg-amber-400/20 border border-amber-400/50 shadow-[0_0_12px_rgba(245,158,11,0.3)]' 
                  : 'text-white/70 hover:text-amber-300 hover:bg-white/10 border border-white/15'
              }`}
            >
              <Heart 
                className={`w-3.5 h-3.5 sm:w-4 sm:h-4 transition-all ${
                  isFavorite 
                    ? 'fill-amber-400 text-amber-400 stroke-[2]' 
                    : 'stroke-white/80 stroke-[2] fill-transparent hover:stroke-amber-300'
                }`} 
              />
            </button>

            {/* 5. QUEUE (Open Queue / Tracklist) */}
            <a
              href={`/${selectedEra}`}
              onClick={(e) => {
                e.preventDefault();
                if (onOpenQueue) onOpenQueue();
                else navigate(`/${selectedEra}`);
              }}
              aria-label={`View ${selectedEra} Tracklist & Queue`}
              title={`View ${selectedEra} Tracklist & Queue (Ctrl+Q)`}
              className="flex items-center gap-1.5 p-1.5 sm:px-2.5 sm:py-1.5 rounded-full bg-white/10 hover:bg-white/20 border border-white/20 text-white/90 hover:text-white active:scale-95 transition-all cursor-pointer text-xs font-serif"
            >
              <ListMusic className="w-3.5 h-3.5 sm:w-4 sm:h-4 text-amber-300" />
              <span className="hidden sm:inline font-sans font-medium">
                Queue
              </span>
            </a>

            {/* 6. FULL SCREEN IMMERSION MODE */}
            {onToggleFullScreen && (
              <button
                onClick={() => onToggleFullScreen()}
                aria-label="Full Screen Mode (Hide Player & Era Tiles)"
                title="Full Screen Mode (Hide Player & Era Tiles - Press 'F')"
                className="p-1.5 sm:p-2 rounded-full text-white/70 hover:text-white hover:bg-white/10 active:scale-95 transition-all cursor-pointer border border-white/15"
              >
                <Maximize2 className="w-3.5 h-3.5 sm:w-4 sm:h-4" />
              </button>
            )}

          </div>
        </div>

        {/* Precision Seeker */}
        <PlayerProgressBar />

        {/* Fallback Notification if Track is Unavailable */}
        {isUnavailable && (
          <div className="mt-2 pt-2 border-t border-white/10 flex items-center justify-between gap-2 text-xs text-amber-200/90 bg-amber-500/10 px-2.5 py-1.5 rounded-xl border border-amber-400/20">
            <div className="flex items-center gap-1.5 min-w-0">
              <AlertCircle className="w-3.5 h-3.5 text-amber-400 shrink-0" />
              <div className="truncate text-[11px]">
                <span className="font-semibold text-amber-300">Track Unavailable</span>
                {error && <span className="text-white/60 ml-1 truncate">({error})</span>}
              </div>
            </div>
            <div className="flex items-center gap-1.5 shrink-0">
              <button
                onClick={() => musicBrain.retryCurrentTrack()}
                className="inline-flex items-center gap-1 px-2 py-0.5 rounded bg-white/15 hover:bg-white/25 text-white text-[10px] font-medium transition-colors active:scale-95 cursor-pointer"
              >
                <RotateCw className="w-2.5 h-2.5" />
                <span>Retry</span>
              </button>
              <button
                onClick={() => musicBrain.playNext()}
                className="inline-flex items-center gap-1 px-2 py-0.5 rounded bg-amber-500/30 hover:bg-amber-500/40 text-amber-200 text-[10px] font-medium transition-colors active:scale-95 border border-amber-400/30 cursor-pointer"
              >
                <SkipForward className="w-2.5 h-2.5" />
                <span>Next</span>
              </button>
            </div>
          </div>
        )}

      </div>
        </div>
      )}
    </>
  );
});

Player.displayName = 'Player';
