import React, { useState, useEffect } from 'react';

interface NotFoundViewProps {
  onGoHome: () => void;
  onPlayRandomEra: () => void;
}

export const NotFoundView: React.FC<NotFoundViewProps> = ({
  onGoHome,
  onPlayRandomEra,
}) => {
  const [statusText, setStatusText] = useState<string>('SEARCHING...');

  useEffect(() => {
    // Check if user prefers reduced motion
    const prefersReducedMotion =
      typeof window !== 'undefined' &&
      window.matchMedia('(prefers-reduced-motion: reduce)').matches;

    if (prefersReducedMotion) {
      setStatusText('404.0 MHz • LOST');
      return;
    }

    // Match the 2.4s needle sweep animation before settling on LOST
    const timer = setTimeout(() => {
      setStatusText('404.0 MHz • LOST');
    }, 2400);

    return () => clearTimeout(timer);
  }, []);

  return (
    <div className="relative w-full max-w-lg mx-auto my-auto flex flex-col items-center justify-center p-6 sm:p-8 rounded-3xl bg-zinc-950/80 border border-amber-500/20 backdrop-blur-md shadow-2xl text-center overflow-hidden animate-hero-enter">
      {/* Ambient background glow & film grain */}
      <div className="hero-amber-glow" aria-hidden="true" />
      <div className="hero-film-grain" aria-hidden="true" />

      {/* Status Signal Badge */}
      <div className="inline-flex items-center gap-2 px-3.5 py-1.5 rounded-full bg-amber-500/10 border border-amber-500/30 mb-5 animate-signal-glow">
        <span className="w-2 h-2 rounded-full bg-amber-400 animate-ping" />
        <span className="text-[11px] sm:text-xs font-mono font-bold tracking-widest text-amber-300 uppercase">
          SIGNAL LOST
        </span>
      </div>

      {/* Main 404 FM Heading with Vinyl 0 */}
      <h1
        id="not-found-heading"
        className="text-6xl sm:text-7xl lg:text-8xl font-black text-amber-100 flex items-center justify-center gap-2 tracking-tight drop-shadow-md"
      >
        <span>4</span>
        <div
          className="tuner-vinyl-disc w-14 h-14 sm:w-16 sm:h-16 lg:w-20 lg:h-20 rounded-full border border-amber-500/40 relative flex items-center justify-center shadow-inner select-none"
          aria-hidden="true"
        >
          <div className="w-3.5 h-3.5 sm:w-4 sm:h-4 rounded-full bg-amber-400 shadow-[0_0_8px_#f59e0b]" />
        </div>
        <span>4</span>
        <span className="text-xl sm:text-2xl font-mono text-amber-400 font-bold ml-1 self-start pt-1 sm:pt-2">
          FM
        </span>
      </h1>

      {/* Narrative Subtitle */}
      <p className="mt-3 text-sm sm:text-base text-zinc-300 max-w-md font-medium leading-relaxed">
        Looks like this page tuned into the wrong frequency.
      </p>

      {/* Analog Vintage Frequency Tuner Box */}
      <div className="mt-6 w-full max-w-md p-3.5 sm:p-4 rounded-2xl bg-black/60 border border-zinc-800/90 shadow-inner flex flex-col gap-3">
        {/* Frequency Dial Scale & Sweep Needle */}
        <div className="relative h-10 w-full bg-zinc-900/90 rounded-lg border border-zinc-800/80 overflow-hidden flex items-center px-3 sm:px-4">
          {/* Ticks and frequency numbers */}
          <div className="w-full flex justify-between items-center text-[10px] sm:text-xs font-mono text-zinc-400 select-none z-0">
            <span>88.1</span>
            <span>90.4</span>
            <span>94.3</span>
            <span>98.7</span>
            <span>101.2</span>
          </div>
          {/* Subtle tick markers */}
          <div className="absolute inset-x-3 sm:inset-x-4 top-1 flex justify-between items-center pointer-events-none opacity-40">
            {Array.from({ length: 25 }).map((_, i) => (
              <div
                key={i}
                className={`w-px bg-amber-400/70 ${i % 6 === 0 ? 'h-3 bg-amber-400' : 'h-1.5'}`}
              />
            ))}
          </div>
          {/* Sweeping Tuner Needle */}
          <div
            className="animate-tuner-needle absolute top-0 bottom-0 w-0.5 bg-amber-400 shadow-[0_0_10px_#f59e0b] z-10"
            aria-hidden="true"
          />
        </div>

        {/* Tuner Status & Rotary Knob */}
        <div className="flex items-center justify-between px-1">
          <div className="flex items-center gap-2">
            <div className="w-2 h-2 rounded-full bg-amber-400" />
            <span className="font-mono text-xs text-amber-400 font-semibold tracking-wider">
              {statusText}
            </span>
          </div>
          {/* Tactile Rotary Knob */}
          <div className="flex items-center gap-2">
            <span className="text-[10px] font-mono text-zinc-400 uppercase tracking-wider">
              TUNE
            </span>
            <div
              className="animate-knob-turn w-7 h-7 rounded-full bg-gradient-to-br from-zinc-700 via-zinc-800 to-zinc-950 border border-zinc-600 shadow-md relative flex items-center justify-center select-none"
              aria-hidden="true"
            >
              <div className="absolute top-0.5 w-1 h-2 bg-amber-400 rounded-sm" />
            </div>
          </div>
        </div>
      </div>

      {/* Action Buttons (CTAs) */}
      <div className="mt-6 w-full flex flex-col sm:flex-row items-center justify-center gap-3">
        <button
          type="button"
          onClick={onGoHome}
          className="w-full sm:w-auto px-6 py-3 rounded-xl bg-amber-500 hover:bg-amber-400 active:scale-95 text-zinc-950 font-bold text-sm sm:text-base tracking-wide shadow-lg shadow-amber-500/20 transition-all duration-200 flex items-center justify-center gap-2 cursor-pointer focus-visible:ring-2 focus-visible:ring-amber-300"
        >
          <span>Tune Me Back Home</span>
          <span aria-hidden="true">→</span>
        </button>
        <button
          type="button"
          onClick={onPlayRandomEra}
          className="w-full sm:w-auto px-6 py-3 rounded-xl bg-zinc-800/80 hover:bg-zinc-700 active:scale-95 text-amber-200 hover:text-white border border-amber-500/30 font-semibold text-sm sm:text-base tracking-wide transition-all duration-200 flex items-center justify-center gap-2 cursor-pointer focus-visible:ring-2 focus-visible:ring-amber-300"
        >
          <span>Play a Random Era</span>
          <span aria-hidden="true">→</span>
        </button>
      </div>

      {/* Nostalgic Tagline */}
      <p className="mt-6 text-xs text-zinc-400 italic">
        "Every great song deserves to be heard."
      </p>
    </div>
  );
};

export default NotFoundView;
