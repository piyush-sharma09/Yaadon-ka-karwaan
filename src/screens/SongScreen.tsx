import React, { useMemo, useEffect } from 'react';
import { ArrowLeft, Play, Radio, ExternalLink, Music, Calendar, Clock, Film, User, Disc3, Sparkles } from 'lucide-react';
import { getSongBySlug, getArtistSlug, getSongSlug, getAllSongs, getLandmarkSongs } from '../data/catalogDirectory';
import { musicBrain } from '../services/MusicBrain';
import { goBack, navigate, setMetaTag } from '../router';
import { NotFoundView } from '../components/NotFoundView';

interface SongScreenProps {
  slug: string;
  onBack?: () => void;
}

function formatDuration(sec: number): string {
  const m = Math.floor(sec / 60);
  const s = Math.floor(sec % 60);
  return `${m}:${s < 10 ? '0' : ''}${s}`;
}

export const SongScreen: React.FC<SongScreenProps> = ({ slug, onBack }) => {
  const track = useMemo(() => getSongBySlug(slug), [slug]);

  const isLandmark = useMemo(() => {
    if (!track) return false;
    return getLandmarkSongs().some((s) => s.id === track.id);
  }, [track]);

  useEffect(() => {
    if (!track) {
      setMetaTag('name', 'robots', 'noindex, nofollow');
      setMetaTag('name', 'googlebot', 'noindex, nofollow');
      const canonicalEl = document.querySelector('link[rel="canonical"]');
      if (canonicalEl) canonicalEl.remove();
    } else if (!isLandmark) {
      setMetaTag('name', 'robots', 'noindex, follow');
      setMetaTag('name', 'googlebot', 'noindex, follow');
    } else {
      setMetaTag('name', 'robots', 'index, follow, max-image-preview:large, max-snippet:-1, max-video-preview:-1');
      setMetaTag('name', 'googlebot', 'index, follow');
    }
  }, [track, isLandmark]);

  const relatedTracks = useMemo(() => {
    if (!track) return [];
    const all = getAllSongs();
    return all
      .filter((t) => t.id !== track.id && t.era === track.era)
      .slice(0, 8);
  }, [track]);

  if (!track) {
    return (
      <NotFoundView
        onGoHome={() => navigate('/')}
        onPlayRandomEra={() => navigate('/1970sera')}
      />
    );
  }

  const artistsList = track.artist.split(/,\s*|\s*&\s*|\s*ft\.\s*|\s*feat\.\s*/i).filter(Boolean);

  const handleTuneIn = () => {
    if (track.era && musicBrain.getState().selectedEra !== track.era) {
      musicBrain.selectEra(track.era);
    }
    musicBrain.playTrack(track);
  };

  return (
    <div className="relative min-h-[100vh] min-h-[100dvh] w-full bg-zinc-950 text-white font-sans flex flex-col pb-32">
      {/* Sticky Header */}
      <header className="sticky top-0 z-40 backdrop-blur-xl bg-zinc-950/85 border-b border-white/10 px-4 sm:px-6 py-3.5 flex items-center justify-between shadow-lg">
        <button
          type="button"
          onClick={() => (onBack ? onBack() : goBack(`/${track.era || '1970s'}era`))}
          aria-label="Go Back"
          className="flex items-center gap-2 text-zinc-300 hover:text-white transition-colors cursor-pointer py-1 px-2.5 rounded-lg hover:bg-white/5 active:scale-95"
        >
          <ArrowLeft className="w-5 h-5 text-amber-400" />
          <span className="text-xs sm:text-sm font-medium">Back to Radio</span>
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

      {/* Main Content Container */}
      <main className="flex-1 max-w-3xl w-full mx-auto px-4 sm:px-6 pt-6 sm:pt-8 flex flex-col gap-6">
        {/* Breadcrumb Navigation */}
        <nav aria-label="Breadcrumb" className="flex items-center gap-1.5 text-xs text-zinc-400 overflow-x-auto">
          <a
            href="/"
            onClick={(e) => {
              e.preventDefault();
              navigate('/');
            }}
            className="hover:text-amber-300 transition-colors"
          >
            Home
          </a>
          <span>/</span>
          {track.era && (
            <>
              <a
                href={`/${track.era}era`}
                onClick={(e) => {
                  e.preventDefault();
                  navigate(`/${track.era}era`);
                }}
                className="hover:text-amber-300 transition-colors"
              >
                {track.era} Golden Era
              </a>
              <span>/</span>
            </>
          )}
          <span className="text-amber-200 font-medium truncate max-w-[200px]">{track.title}</span>
        </nav>

        {/* Primary Track Showcase Card */}
        <div className="relative p-6 sm:p-8 rounded-3xl bg-gradient-to-b from-zinc-900/90 to-zinc-900/50 border border-amber-500/20 shadow-2xl flex flex-col gap-5">
          {/* Era & Quality Badge */}
          <div className="flex flex-wrap items-center gap-2">
            {track.era && (
              <a
                href={`/${track.era}era`}
                onClick={(e) => {
                  e.preventDefault();
                  navigate(`/${track.era}era`);
                }}
                className="inline-flex items-center gap-1.5 px-3 py-1 rounded-full bg-amber-500/15 border border-amber-500/30 text-amber-300 text-xs font-semibold hover:border-amber-400 transition-colors"
              >
                <Radio className="w-3.5 h-3.5" />
                {track.era} Golden Era Radio
              </a>
            )}
            {track.year && (
              <span className="px-3 py-1 rounded-full bg-zinc-800 border border-white/10 text-zinc-300 text-xs font-mono">
                Released {track.year}
              </span>
            )}
          </div>

          {/* Song Title (H1) */}
          <h1 className="text-2xl sm:text-4xl font-serif font-extrabold text-amber-100 tracking-tight leading-snug">
            {track.title}
          </h1>

          {/* Metadata Grid */}
          <div className="grid grid-cols-1 sm:grid-cols-2 gap-3 pt-2 text-xs sm:text-sm">
            <div className="p-3 rounded-xl bg-black/40 border border-white/5 flex items-start gap-3">
              <User className="w-4 h-4 text-amber-400 mt-0.5 shrink-0" />
              <div className="flex flex-col min-w-0">
                <span className="text-[11px] text-zinc-400 font-medium">Playback Singers</span>
                <div className="flex flex-wrap items-center gap-1.5 pt-0.5">
                  {artistsList.map((artistName, i) => {
                    const artistSlug = getArtistSlug(artistName);
                    return (
                      <span key={artistName} className="inline-flex items-center">
                        <a
                          href={`/artist/${artistSlug}`}
                          onClick={(e) => {
                            e.preventDefault();
                            navigate(`/artist/${artistSlug}`);
                          }}
                          className="text-amber-300 hover:text-amber-200 font-semibold underline decoration-amber-500/40 hover:decoration-amber-400 transition-colors"
                        >
                          {artistName.trim()}
                        </a>
                        {i < artistsList.length - 1 && <span className="text-zinc-500 mr-1">,</span>}
                      </span>
                    );
                  })}
                </div>
              </div>
            </div>

            <div className="p-3 rounded-xl bg-black/40 border border-white/5 flex items-start gap-3">
              <Film className="w-4 h-4 text-amber-400 mt-0.5 shrink-0" />
              <div className="flex flex-col min-w-0">
                <span className="text-[11px] text-zinc-400 font-medium">Movie / Album</span>
                <span className="text-zinc-200 font-semibold italic truncate pt-0.5">
                  {track.album || 'Classic Bollywood'}
                </span>
              </div>
            </div>

            <div className="p-3 rounded-xl bg-black/40 border border-white/5 flex items-start gap-3">
              <Clock className="w-4 h-4 text-amber-400 mt-0.5 shrink-0" />
              <div className="flex flex-col">
                <span className="text-[11px] text-zinc-400 font-medium">Duration</span>
                <span className="text-zinc-200 font-mono font-medium pt-0.5">
                  {formatDuration(track.duration)}
                </span>
              </div>
            </div>

            <div className="p-3 rounded-xl bg-black/40 border border-white/5 flex items-start gap-3">
              <Radio className="w-4 h-4 text-amber-400 mt-0.5 shrink-0" />
              <div className="flex flex-col">
                <span className="text-[11px] text-zinc-400 font-medium">Archive Identifier</span>
                <span className="text-zinc-300 font-mono text-xs pt-0.5">
                  {track.id}
                </span>
              </div>
            </div>
          </div>

          {/* Action CTAs */}
          <div className="flex flex-wrap items-center gap-3 pt-3">
            <button
              type="button"
              onClick={handleTuneIn}
              aria-label={`Tune into ${track.title} on Radio`}
              className="flex-1 sm:flex-none px-6 py-3.5 rounded-2xl bg-gradient-to-r from-amber-400 via-amber-500 to-amber-600 hover:from-amber-300 hover:to-amber-500 text-zinc-950 font-bold text-sm flex items-center justify-center gap-2 shadow-[0_4px_20px_rgba(245,158,11,0.35)] transition-all cursor-pointer hover:scale-[1.02] active:scale-[0.98]"
            >
              <Play className="w-4 h-4 fill-current" />
              <span>Tune In on Retro Radio</span>
            </button>

            {track.spotifyUrl && (
              <a
                href={track.spotifyUrl}
                target="_blank"
                rel="noopener noreferrer"
                className="px-4 py-3 rounded-2xl bg-zinc-800 hover:bg-zinc-700 text-white text-xs font-semibold flex items-center gap-2 border border-white/10 hover:border-green-500/50 transition-colors"
              >
                <span>Spotify</span>
                <ExternalLink className="w-3.5 h-3.5 text-zinc-400" />
              </a>
            )}

            {track.youtubeUrl && (
              <a
                href={track.youtubeUrl}
                target="_blank"
                rel="noopener noreferrer"
                className="px-4 py-3 rounded-2xl bg-zinc-800 hover:bg-zinc-700 text-white text-xs font-semibold flex items-center gap-2 border border-white/10 hover:border-red-500/50 transition-colors"
              >
                <span>YouTube</span>
                <ExternalLink className="w-3.5 h-3.5 text-zinc-400" />
              </a>
            )}
          </div>
        </div>

        {/* Explore Era Queue / Tracklist CTA Banner */}
        {track.era && (
          <section className="p-5 rounded-2xl bg-zinc-900/40 border border-amber-500/20 flex flex-col sm:flex-row items-start sm:items-center justify-between gap-3">
            <div className="flex flex-col gap-0.5">
              <h2 className="text-xs sm:text-sm font-bold text-amber-200">
                More Timeless Songs from the {track.era}
              </h2>
              <p className="text-xs text-zinc-400">
                Explore the complete tracklist or stream the continuous retro radio broadcast.
              </p>
            </div>
            <div className="flex items-center gap-2 shrink-0">
              <a
                href={`/${track.era}`}
                onClick={(e) => {
                  e.preventDefault();
                  navigate(`/${track.era}`);
                }}
                className="px-3.5 py-2 rounded-xl bg-zinc-800 hover:bg-zinc-700 text-xs font-medium text-zinc-200 hover:text-white border border-white/10 transition-colors"
              >
                {track.era} Tracklist
              </a>
              <a
                href={`/${track.era}era`}
                onClick={(e) => {
                  e.preventDefault();
                  navigate(`/${track.era}era`);
                }}
                className="px-3.5 py-2 rounded-xl bg-amber-500/20 hover:bg-amber-500/30 text-xs font-semibold text-amber-300 border border-amber-500/30 transition-colors"
              >
                {track.era} Radio
              </a>
            </div>
          </section>
        )}

        {/* Related Songs from Same Era */}
        {relatedTracks.length > 0 && (
          <section className="flex flex-col gap-3 pt-2">
            <h2 className="text-sm font-serif font-bold text-amber-300 flex items-center gap-2">
              <Disc3 className="w-4 h-4 text-amber-400" />
              <span>Related {track.era} Hindi Film Classics</span>
            </h2>

            <div className="grid grid-cols-1 sm:grid-cols-2 gap-2">
              {relatedTracks.map((relTrack) => {
                const relSlug = getSongSlug(relTrack);
                return (
                  <a
                    key={relTrack.id}
                    href={`/song/${relSlug}`}
                    onClick={(e) => {
                      e.preventDefault();
                      navigate(`/song/${relSlug}`);
                    }}
                    className="p-3 rounded-xl bg-zinc-900/60 hover:bg-zinc-900 border border-white/5 hover:border-amber-500/30 transition-all flex items-center justify-between gap-2 group"
                  >
                    <div className="flex flex-col min-w-0 flex-1">
                      <span className="text-xs font-semibold text-zinc-200 group-hover:text-amber-300 transition-colors truncate">
                        {relTrack.title}
                      </span>
                      <span className="text-[11px] text-zinc-400 truncate">
                        {relTrack.artist}
                      </span>
                    </div>
                    <span className="text-[10px] font-mono text-zinc-500 shrink-0">
                      {formatDuration(relTrack.duration)}
                    </span>
                  </a>
                );
              })}
            </div>
          </section>
        )}
      </main>
    </div>
  );
};

export default SongScreen;
