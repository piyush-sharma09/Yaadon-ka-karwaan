import React, { useMemo, useEffect } from 'react';
import { ArrowLeft, Play, Radio, Music, Sparkles, Disc3, ExternalLink } from 'lucide-react';
import { getDiscoveryHub, getSongSlug, DiscoveryHubSlug } from '../data/catalogDirectory';
import { musicBrain } from '../services/MusicBrain';
import { goBack, navigate, setMetaTag } from '../router';
import { NotFoundView } from '../components/NotFoundView';

interface DiscoveryHubScreenProps {
  slug: DiscoveryHubSlug;
  onBack?: () => void;
}

function formatDuration(sec: number): string {
  const m = Math.floor(sec / 60);
  const s = Math.floor(sec % 60);
  return `${m}:${s < 10 ? '0' : ''}${s}`;
}

export const DiscoveryHubScreen: React.FC<DiscoveryHubScreenProps> = ({ slug, onBack }) => {
  const hub = useMemo(() => getDiscoveryHub(slug), [slug]);

  useEffect(() => {
    if (!hub) {
      setMetaTag('name', 'robots', 'noindex, nofollow');
      setMetaTag('name', 'googlebot', 'noindex, nofollow');
      const canonicalEl = document.querySelector('link[rel="canonical"]');
      if (canonicalEl) canonicalEl.remove();
    } else {
      setMetaTag('name', 'robots', 'index, follow, max-image-preview:large, max-snippet:-1, max-video-preview:-1');
      setMetaTag('name', 'googlebot', 'index, follow');
    }
  }, [hub]);

  if (!hub) {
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

  return (
    <div className="relative min-h-[100vh] min-h-[100dvh] w-full bg-zinc-950 text-white font-sans flex flex-col pb-32">
      {/* Sticky Navigation Header */}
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

      {/* Main Content Hub */}
      <main className="flex-1 max-w-4xl w-full mx-auto px-4 sm:px-6 pt-6 sm:pt-8 flex flex-col gap-8">
        {/* Hub Header Card */}
        <section className="relative p-6 sm:p-8 rounded-3xl bg-gradient-to-b from-zinc-900/90 to-zinc-900/50 border border-amber-500/20 shadow-2xl flex flex-col gap-4">
          <div className="flex flex-wrap items-center gap-2">
            <span className="inline-flex items-center gap-1.5 px-3 py-1 rounded-full bg-amber-500/15 border border-amber-500/30 text-amber-300 text-xs font-semibold uppercase tracking-wider">
              <Sparkles className="w-3.5 h-3.5" />
              Curated Discovery Hub
            </span>
            <span className="px-3 py-1 rounded-full bg-zinc-800 border border-white/10 text-zinc-300 text-xs font-mono">
              {hub.tracks.length} Iconic Classics
            </span>
          </div>

          <h1 className="text-2xl sm:text-4xl font-serif font-extrabold text-amber-200 tracking-tight leading-tight">
            {hub.h1}
          </h1>

          <p className="text-xs sm:text-sm font-medium text-amber-400/90 tracking-wide">
            {hub.tagline}
          </p>

          <div className="text-xs sm:text-sm text-zinc-300 leading-relaxed flex flex-col gap-3 pt-2 max-w-3xl">
            {hub.introParagraphs.map((para, idx) => (
              <p key={idx}>{para}</p>
            ))}
          </div>

          {/* Quick Era Links */}
          <div className="pt-3 border-t border-white/10 flex flex-wrap items-center gap-2">
            <span className="text-xs text-zinc-400 font-medium">Explore by Decade:</span>
            {hub.eras.map((item) => (
              <a
                key={item.era}
                href={`/${item.era}era`}
                onClick={(e) => {
                  e.preventDefault();
                  navigate(`/${item.era}era`);
                }}
                className="px-3 py-1 rounded-lg bg-zinc-800 hover:bg-amber-500/20 border border-white/10 hover:border-amber-500/40 text-xs font-medium text-zinc-300 hover:text-amber-300 transition-colors"
              >
                {item.label}
              </a>
            ))}
          </div>

          {/* Featured Artists Links */}
          <div className="flex flex-wrap items-center gap-2">
            <span className="text-xs text-zinc-400 font-medium">Spotlight Artists:</span>
            {hub.keyArtists.map((artist) => (
              <a
                key={artist.slug}
                href={`/artist/${artist.slug}`}
                onClick={(e) => {
                  e.preventDefault();
                  navigate(`/artist/${artist.slug}`);
                }}
                className="px-3 py-1 rounded-lg bg-zinc-800/80 hover:bg-zinc-700 border border-white/10 text-xs text-amber-300 hover:text-amber-200 transition-colors"
              >
                {artist.name}
              </a>
            ))}
          </div>
        </section>

        {/* Curated Tracklist */}
        <section className="flex flex-col gap-3">
          <div className="flex items-center justify-between pb-2 border-b border-white/10">
            <h2 className="text-lg sm:text-xl font-serif font-bold text-amber-200 flex items-center gap-2">
              <Disc3 className="w-5 h-5 text-amber-400" />
              Curated Tracklist ({hub.tracks.length} Songs)
            </h2>
            <span className="text-xs text-zinc-400">Click Play to Tune In</span>
          </div>

          <div className="divide-y divide-white/5 border border-white/10 rounded-2xl overflow-hidden bg-zinc-900/40 backdrop-blur-md">
            {hub.tracks.map((track, idx) => {
              const songSlug = getSongSlug(track);
              return (
                <article
                  key={track.id || idx}
                  className="group p-3.5 sm:p-4 hover:bg-white/5 transition-colors flex items-center justify-between gap-3"
                >
                  <div className="flex items-center gap-3.5 min-w-0 flex-1">
                    <button
                      type="button"
                      onClick={() => handlePlayTrack(track)}
                      aria-label={`Play ${track.title} on Retro Radio`}
                      className="w-10 h-10 shrink-0 rounded-xl bg-amber-500/10 hover:bg-amber-500 border border-amber-500/30 hover:border-amber-400 text-amber-400 hover:text-zinc-950 flex items-center justify-center transition-all cursor-pointer shadow-sm group-hover:scale-105 active:scale-95"
                    >
                      <Play className="w-4 h-4 fill-current ml-0.5" />
                    </button>

                    <div className="flex flex-col min-w-0">
                      <div className="flex items-center gap-2">
                        <a
                          href={`/song/${songSlug}`}
                          onClick={(e) => {
                            e.preventDefault();
                            navigate(`/song/${songSlug}`);
                          }}
                          className="text-sm sm:text-base font-semibold text-zinc-100 hover:text-amber-300 transition-colors truncate"
                        >
                          {track.title}
                        </a>
                        {track.year && (
                          <span className="shrink-0 text-[10px] sm:text-xs px-1.5 py-0.5 rounded bg-zinc-800 text-zinc-400 font-mono">
                            {track.year}
                          </span>
                        )}
                      </div>

                      <div className="flex items-center gap-2 text-xs text-zinc-400 truncate mt-0.5">
                        <span className="text-zinc-300 font-medium truncate">{track.artist}</span>
                        {track.album && (
                          <>
                            <span className="text-zinc-600">•</span>
                            <span className="italic truncate text-zinc-400">{track.album}</span>
                          </>
                        )}
                        {track.era && (
                          <>
                            <span className="text-zinc-600">•</span>
                            <a
                              href={`/${track.era}era`}
                              onClick={(e) => {
                                e.preventDefault();
                                navigate(`/${track.era}era`);
                              }}
                              className="text-amber-400/80 hover:text-amber-300 font-mono"
                            >
                              {track.era}
                            </a>
                          </>
                        )}
                      </div>
                    </div>
                  </div>

                  <div className="shrink-0 flex items-center gap-2">
                    {track.duration ? (
                      <span className="text-xs font-mono text-zinc-500">
                        {formatDuration(track.duration)}
                      </span>
                    ) : null}
                    <a
                      href={`/song/${songSlug}`}
                      onClick={(e) => {
                        e.preventDefault();
                        navigate(`/song/${songSlug}`);
                      }}
                      aria-label={`View details for ${track.title}`}
                      className="p-1.5 rounded-lg text-zinc-400 hover:text-white hover:bg-white/5 transition-colors"
                    >
                      <ExternalLink className="w-4 h-4" />
                    </a>
                  </div>
                </article>
              );
            })}
          </div>
        </section>

        {/* Radio Broadcast Footer Card */}
        <div className="p-6 rounded-2xl bg-zinc-900/60 border border-white/10 flex flex-col sm:flex-row items-center justify-between gap-4 text-center sm:text-left">
          <div>
            <h3 className="text-sm sm:text-base font-serif font-bold text-amber-200">
              Tune into 570+ Retro Bollywood Melodies
            </h3>
            <p className="text-xs text-zinc-400 mt-1 max-w-xl">
              Experience the authentic rotary tuner, analog warm sound, and 6 golden eras on the full Yaadon Ka Karwaan retro radio player.
            </p>
          </div>
          <button
            type="button"
            onClick={() => navigate('/')}
            className="shrink-0 px-5 py-2.5 rounded-xl bg-amber-500 hover:bg-amber-400 text-zinc-950 font-semibold text-xs sm:text-sm transition-all shadow-md active:scale-95 flex items-center gap-2 cursor-pointer"
          >
            <Radio className="w-4 h-4" />
            Open Retro Radio
          </button>
        </div>
      </main>
    </div>
  );
};

export default DiscoveryHubScreen;
