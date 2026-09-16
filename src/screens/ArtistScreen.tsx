import React, { useMemo, useEffect } from 'react';
import { ArrowLeft, Play, Disc3, Radio, ExternalLink, Music, Sparkles } from 'lucide-react';
import { getArtistBySlug, getSongSlug } from '../data/catalogDirectory';
import { musicBrain } from '../services/MusicBrain';
import { goBack, navigate, setMetaTag } from '../router';
import { NotFoundView } from '../components/NotFoundView';

interface ArtistScreenProps {
  slug: string;
  onBack?: () => void;
}

function formatDuration(sec: number): string {
  const m = Math.floor(sec / 60);
  const s = Math.floor(sec % 60);
  return `${m}:${s < 10 ? '0' : ''}${s}`;
}

export const ArtistScreen: React.FC<ArtistScreenProps> = ({ slug, onBack }) => {
  const artist = useMemo(() => getArtistBySlug(slug), [slug]);

  useEffect(() => {
    if (!artist) {
      setMetaTag('name', 'robots', 'noindex, nofollow');
      setMetaTag('name', 'googlebot', 'noindex, nofollow');
      const canonicalEl = document.querySelector('link[rel="canonical"]');
      if (canonicalEl) canonicalEl.remove();
    } else if (artist.tracks.length < 2) {
      setMetaTag('name', 'robots', 'noindex, follow');
      setMetaTag('name', 'googlebot', 'noindex, follow');
    } else {
      setMetaTag('name', 'robots', 'index, follow, max-image-preview:large, max-snippet:-1, max-video-preview:-1');
      setMetaTag('name', 'googlebot', 'index, follow');
    }
  }, [artist]);

  if (!artist) {
    return (
      <NotFoundView
        onGoHome={() => navigate('/')}
        onPlayRandomEra={() => navigate('/1970sera')}
      />
    );
  }

  const handlePlayTrack = (track: import('../types').Track) => {
    if (track.era && musicBrain.getState().selectedEra !== track.era) {
      musicBrain.selectEra(track.era);
    }
    musicBrain.playTrack(track);
  };

  const sortedTracks = useMemo(() => {
    return [...artist.tracks].sort((a, b) => {
      const yearA = parseInt(a.year || '0', 10);
      const yearB = parseInt(b.year || '0', 10);
      if (yearA && yearB) return yearA - yearB;
      return 0;
    });
  }, [artist.tracks]);

  return (
    <div className="relative min-h-[100vh] min-h-[100dvh] w-full bg-zinc-950 text-white font-sans flex flex-col pb-32">
      {/* Sticky Header */}
      <header className="sticky top-0 z-40 backdrop-blur-xl bg-zinc-950/85 border-b border-white/10 px-4 sm:px-6 py-3.5 flex items-center justify-between shadow-lg">
        <button
          type="button"
          onClick={() => (onBack ? onBack() : goBack('/menu'))}
          aria-label="Go Back"
          className="flex items-center gap-2 text-zinc-300 hover:text-white transition-colors cursor-pointer py-1 px-2.5 rounded-lg hover:bg-white/5 active:scale-95"
        >
          <ArrowLeft className="w-5 h-5 text-amber-400" />
          <span className="text-xs sm:text-sm font-medium">Back</span>
        </button>

        <a
          href="/"
          onClick={(e) => {
            e.preventDefault();
            navigate('/');
          }}
          className="flex items-center gap-2 text-xs text-amber-400/90 hover:text-amber-300 transition-colors"
        >
          <Radio className="w-4 h-4 text-amber-400" />
          <span className="font-serif font-bold tracking-wide">Yaadon Ka Karwaan</span>
        </a>
      </header>

      {/* Main Content Area */}
      <main className="flex-1 max-w-4xl w-full mx-auto px-4 sm:px-6 pt-6 sm:pt-8 flex flex-col gap-6">
        {/* Artist Profile Header Card */}
        <div className="relative p-6 sm:p-8 rounded-3xl bg-gradient-to-b from-zinc-900/90 to-zinc-900/50 border border-amber-500/20 shadow-2xl flex flex-col gap-4">
          <div className="flex flex-wrap items-center gap-2">
            <span className="inline-flex items-center gap-1.5 px-3 py-1 rounded-full bg-amber-500/15 border border-amber-500/30 text-amber-300 text-xs font-semibold uppercase tracking-wider">
              <Sparkles className="w-3.5 h-3.5" />
              Legendary Playback Artist
            </span>
            <span className="px-3 py-1 rounded-full bg-zinc-800 border border-white/10 text-zinc-300 text-xs font-mono">
              {artist.tracks.length} Songs in Archive
            </span>
          </div>

          <h1 className="text-2xl sm:text-4xl font-serif font-extrabold text-amber-200 tracking-tight">
            {artist.name}
          </h1>

          <p className="text-xs sm:text-sm text-zinc-300 leading-relaxed max-w-3xl">
            Explore authentic timeless classic recordings by <strong className="text-amber-300">{artist.name}</strong> curated from our six golden eras of Indian cinema. Spanning {artist.eras.join(', ')}, this collection brings you nostalgic melodies from landmark films including{' '}
            <span className="italic text-zinc-200">{artist.topAlbums.slice(0, 6).join(', ')}</span>.
          </p>

          {/* Active Era Links */}
          <div className="pt-2 flex flex-wrap items-center gap-2">
            <span className="text-xs text-zinc-400 font-medium">Musical Eras:</span>
            {artist.eras.map((era) => (
              <a
                key={era}
                href={`/${era}era`}
                onClick={(e) => {
                  e.preventDefault();
                  navigate(`/${era}era`);
                }}
                className="inline-flex items-center gap-1 px-2.5 py-1 rounded-lg bg-black/60 border border-amber-500/30 hover:border-amber-400 text-amber-300 hover:text-amber-200 text-xs font-medium transition-colors"
              >
                <Radio className="w-3 h-3 text-amber-400" />
                <span>{era} Station</span>
              </a>
            ))}
          </div>
        </div>

        {/* Tracklist Section */}
        <section className="flex flex-col gap-3">
          <div className="flex items-center justify-between pb-1">
            <h2 className="text-base sm:text-lg font-serif font-bold text-amber-300 flex items-center gap-2">
              <Disc3 className="w-5 h-5 text-amber-400" />
              <span>Songs by {artist.name} ({artist.tracks.length})</span>
            </h2>
            <span className="text-xs text-zinc-400 font-mono">Sorted Chronologically</span>
          </div>

          <div className="flex flex-col gap-2">
            {sortedTracks.map((track, idx) => {
              const songSlug = getSongSlug(track);
              return (
                <div
                  key={track.id}
                  className="p-3.5 sm:p-4 rounded-2xl bg-zinc-900/60 hover:bg-zinc-900/90 border border-white/5 hover:border-amber-500/30 transition-all flex items-center justify-between gap-3 group"
                >
                  <div className="flex items-center gap-3 min-w-0 flex-1">
                    <button
                      type="button"
                      onClick={() => handlePlayTrack(track)}
                      aria-label={`Play ${track.title} on Radio`}
                      className="w-9 h-9 sm:w-10 sm:h-10 rounded-full bg-amber-500/10 group-hover:bg-amber-500 text-amber-400 group-hover:text-zinc-950 flex items-center justify-center shrink-0 border border-amber-500/30 transition-all cursor-pointer"
                    >
                      <Play className="w-4 h-4 fill-current ml-0.5" />
                    </button>

                    <div className="flex flex-col min-w-0 flex-1">
                      <a
                        href={`/song/${songSlug}`}
                        onClick={(e) => {
                          e.preventDefault();
                          navigate(`/song/${songSlug}`);
                        }}
                        className="text-xs sm:text-sm font-semibold text-zinc-100 hover:text-amber-300 transition-colors truncate"
                      >
                        {track.title}
                      </a>
                      <div className="flex flex-wrap items-center gap-x-2 gap-y-0.5 text-[11px] text-zinc-400">
                        {track.album && <span className="truncate italic">Film: {track.album}</span>}
                        {track.year && <span className="font-mono">({track.year})</span>}
                        {track.era && (
                          <a
                            href={`/${track.era}era`}
                            onClick={(e) => {
                              e.preventDefault();
                              navigate(`/${track.era}era`);
                            }}
                            className="text-amber-400/80 hover:text-amber-300 font-medium"
                          >
                            • {track.era}
                          </a>
                        )}
                      </div>
                    </div>
                  </div>

                  <div className="flex items-center gap-3 shrink-0">
                    <span className="text-[11px] font-mono text-zinc-400 hidden sm:inline-block">
                      {formatDuration(track.duration)}
                    </span>

                    {track.spotifyUrl && (
                      <a
                        href={track.spotifyUrl}
                        target="_blank"
                        rel="noopener noreferrer"
                        aria-label={`Open ${track.title} on Spotify`}
                        className="text-zinc-400 hover:text-green-400 transition-colors p-1"
                        title="Open on Spotify"
                      >
                        <ExternalLink className="w-3.5 h-3.5" />
                      </a>
                    )}
                  </div>
                </div>
              );
            })}
          </div>
        </section>

        {/* Internal Linking & Retro Radio Navigation Footer */}
        <section className="mt-4 p-5 rounded-2xl bg-zinc-900/40 border border-white/5 flex flex-col gap-3">
          <h2 className="text-xs sm:text-sm font-semibold text-zinc-300">
            Explore More Golden Era Radio Stations
          </h2>
          <div className="grid grid-cols-2 sm:grid-cols-3 gap-2">
            {(['1950s', '1960s', '1970s', '1980s', '1990s', '2000s'] as const).map((era) => (
              <a
                key={era}
                href={`/${era}era`}
                onClick={(e) => {
                  e.preventDefault();
                  navigate(`/${era}era`);
                }}
                className="p-2.5 rounded-xl bg-zinc-950/70 hover:bg-amber-500/10 border border-white/5 hover:border-amber-500/30 text-xs text-zinc-300 hover:text-amber-300 transition-colors flex items-center justify-between"
              >
                <span>{era} Hindi Songs</span>
                <Radio className="w-3.5 h-3.5 text-amber-400/70" />
              </a>
            ))}
          </div>
        </section>
      </main>
    </div>
  );
};

export default ArtistScreen;
