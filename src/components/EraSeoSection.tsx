import React from 'react';
import { ListMusic, ArrowRight, ArrowLeft, Radio } from 'lucide-react';
import { Era } from '../types';
import { navigate } from '../router';

interface NeighbourEra {
  era: Era;
  path: string;
  label: string;
  direction: 'prev' | 'next';
}

interface EraDetails {
  h2: string;
  hindiLabel: string;
  subheading: string;
  content: string;
  queueLink: string;
  queueLabel: string;
  neighbours: NeighbourEra[];
}

export const ERA_SECTION_DATA: Record<Era, EraDetails> = {
  '1950s': {
    h2: '1950s Era Melody & Acoustic Foundations',
    hindiLabel: 'शुरुआती दौर',
    subheading: 'The Acoustic Dawn of Hindi Cinema Music (1950–1959)',
    content: 'The 1950s marked the foundational golden dawn (शुरुआती दौर) of Hindi cinema music. Acoustic perfection took center stage through traditional Indian instruments—harmonium, sitar, tabla, and sarangi—masterfully arranged by pioneers Naushad, Shankar-Jaikishan, and S.D. Burman. Poetic ghazals and folk-rooted melodies were given life by the pristine voices of Lata Mangeshkar, Mohammed Rafi, Talat Mahmood, Geeta Dutt, and Suraiya. This was an era where every lyric carried profound literary depth penned by masters like Majrooh Sultanpuri and Shakeel Badayuni, capturing innocence, longing, and nascent national hope. Tune in to experience pure analog craftsmanship where natural acoustics reigned supreme without electronic synthesis.',
    queueLink: '/1950s',
    queueLabel: 'Explore 1950s Tracklist & Queue (94 Classics)',
    neighbours: [
      { era: '1960s', path: '/1960sera', label: '1960s Romantic Symphony', direction: 'next' },
    ],
  },
  '1960s': {
    h2: '1960s Golden Symphony & Romantic Harmonies',
    hindiLabel: 'स्वर्ण युग',
    subheading: 'Peak Orchestral Romance & Timeless Duets (1960–1969)',
    content: 'The 1960s represents the romantic symphony (स्वर्ण युग) of Bollywood. As Indian cinema embraced vibrant Eastmancolor, music directors like Madan Mohan, Roshan, and Shankar-Jaikishan elevated orchestrations with sweeping string sections, Spanish guitars, and piano cadences. Evergreen duets and soul-stirring solos from Kishore Kumar, Mohammed Rafi, Mukesh, Lata Mangeshkar, and Asha Bhosle defined an entire generation of romance. From haunting ragas to carefree hillside serenades, the decade produced unforgettable harmonies that continue to echo through timeless cinema reels. It remains the pinnacle of melody-first songwriting, where poetry met orchestral grandeur.',
    queueLink: '/1960s',
    queueLabel: 'Explore 1960s Tracklist & Queue (92 Classics)',
    neighbours: [
      { era: '1950s', path: '/1950sera', label: '1950s Golden Dawn', direction: 'prev' },
      { era: '1970s', path: '/1970sera', label: '1970s Evergreen Classics', direction: 'next' },
    ],
  },
  '1970s': {
    h2: '1970s Evergreen Grooves & Musical Revolution',
    hindiLabel: 'सदाबहार',
    subheading: 'Pancham Magic, Brass Grooves & Iconic Melodies (1970–1979)',
    content: 'The 1970s unleashed an exhilarating wave of rhythmic reinvention (सदाबहार क्रांति). Spearheaded by the genius of R.D. Burman (पंचम दा), alongside Laxmikant-Pyarelal and Kalyanji-Anandji, Hindi film music adopted punchy brass horn arrangements, groovy basslines, cabaret jazz, and psychedelic rock accents. Yet amid the uptempo revolution, delicate Kishore-Lata duets and reflective ghazals flourished with equal brilliance. From the midnight highways of Amar Prem to the infectious energy of Yaadon Ki Baaraat, this decade broke classical boundaries while cementing melodies that feel as fresh and electrifying today as when first spun on vinyl.',
    queueLink: '/1970s',
    queueLabel: 'Explore 1970s Tracklist & Queue (95 Classics)',
    neighbours: [
      { era: '1960s', path: '/1960sera', label: '1960s Romantic Symphony', direction: 'prev' },
      { era: '1980s', path: '/1980sera', label: '1980s Ghazals & Soul', direction: 'next' },
    ],
  },
  '1980s': {
    h2: '1980s Soulful Melodies & Filmi Ghazals',
    hindiLabel: 'ग़ज़ल व धुन',
    subheading: 'Intimate Ghazals, Poetic Depth & Twilight Ballads (1980–1989)',
    content: 'The 1980s was a decade of heartfelt poetic revival and intimate melodies (ग़ज़ल व धुन). While disco ruled dancefloors, Hindi cinema found its emotional sanctuary in soulful filmi ghazals, gentle acoustic guitars, and meditative twilight ballads. Masters like Khayyam and Shiv-Hari crafted haunting soundtracks for classics such as Umrao Jaan, Silsila, and Chandni, elevated by the profound expressions of Jagjit Singh, Suresh Wadkar, Asha Bhosle, and Kishore Kumar. Toward the decade\'s close, fresh romantic melodies by Anand-Milind heralded a new sunrise. It remains a cherished decade for quiet, introspective listening.',
    queueLink: '/1980s',
    queueLabel: 'Explore 1980s Tracklist & Queue (96 Classics)',
    neighbours: [
      { era: '1970s', path: '/1970sera', label: '1970s Evergreen Classics', direction: 'prev' },
      { era: '1990s', path: '/1990sera', label: '1990s Romantic Wave', direction: 'next' },
    ],
  },
  '1990s': {
    h2: '1990s Cassette Era Romance & Melodic Renaissance',
    hindiLabel: 'रोमांटिक 90s',
    subheading: 'The Cassette Wave, Dholak Rhythms & Pure Romance (1990–1999)',
    content: 'The 1990s heralded the beloved cassette era (रोमांटिक 90s), a golden decade of unadulterated melodic romance. Handcrafted by composers Nadeem-Shravan, Jatin-Lalit, and Anand-Milind, soundtracks became cultural phenomena powered by infectious dholak beats, melodic acoustic strums, and unforgettable refrains. The iconic vocal pairings of Kumar Sanu, Alka Yagnik, Udit Narayan, and Kavita Krishnamurthy defined quintessential 90s Bollywood warmth. Every track evoked rain-soaked windows, rewind buttons, and handwritten letters. It remains the most nostalgic soundtrack for millions across the globe who grew up with magnetic tape and radio countdowns.',
    queueLink: '/1990s',
    queueLabel: 'Explore 1990s Tracklist & Queue (97 Classics)',
    neighbours: [
      { era: '1980s', path: '/1980sera', label: '1980s Ghazals & Soul', direction: 'prev' },
      { era: '2000s', path: '/2000sera', label: '2000s Millennial Bollywood', direction: 'next' },
    ],
  },
  '2000s': {
    h2: '2000s Millennial Classics & Contemporary Resonance',
    hindiLabel: 'नई सदी के नगमे',
    subheading: 'World Fusion, Sufi Melodies & Millennial Nostalgia (2000–2009)',
    content: 'The 2000s ushered in a fresh millennial soundscape (नई सदी के नगमे) blending symphonic world music, acoustic pop, and deep Sufi emotional resonance. Visionary composers like A.R. Rahman, Shankar-Ehsaan-Loy, and Pritam redefined Bollywood audio production, giving rise to versatile expressions by Sonu Nigam, KK, Shaan, Mohit Chauhan, and Shreya Ghoshal. From soul-stirring unplugged ballads to breezy road-trip anthems, the millennium era created timeless companions for a modern generation navigating love, distance, and dreams. These songs carry the warm, contemporary nostalgia of early digital playlists and college days.',
    queueLink: '/2000s',
    queueLabel: 'Explore 2000s Tracklist & Queue (96 Classics)',
    neighbours: [
      { era: '1990s', path: '/1990sera', label: '1990s Romantic Wave', direction: 'prev' },
    ],
  },
};

interface EraSeoSectionProps {
  era: Era;
}

export const EraSeoSection: React.FC<EraSeoSectionProps> = React.memo(({ era }) => {
  const data = ERA_SECTION_DATA[era];
  if (!data) return null;

  return (
    <section
      aria-label={`${era} Era Historical Context & Music Heritage`}
      className="relative z-20 w-full max-w-3xl mx-auto px-4 sm:px-6 pb-36 sm:pb-40 pt-4 animate-in fade-in duration-300"
    >
      <div className="bg-zinc-950/85 backdrop-blur-xl border border-amber-500/25 rounded-3xl p-5 sm:p-7 shadow-2xl relative overflow-hidden">
        {/* Ambient subtle warm glow */}
        <div
          aria-hidden="true"
          className="absolute -top-12 -right-12 w-48 h-48 bg-amber-500/10 rounded-full blur-3xl pointer-events-none"
        />

        {/* Header Badge */}
        <div className="flex items-center gap-2 mb-2.5">
          <span className="inline-flex items-center gap-1.5 px-3 py-0.5 rounded-full bg-amber-400/15 border border-amber-400/30 text-amber-300 text-[11px] sm:text-xs font-mono font-bold tracking-wider">
            <Radio className="w-3.5 h-3.5" />
            <span>{era} CHRONICLE</span>
          </span>
          <span className="text-xs font-serif font-medium text-amber-200/70">
            {data.hindiLabel}
          </span>
        </div>

        {/* Visible H2 & Subheading */}
        <h2 className="text-base sm:text-lg md:text-xl font-bold font-serif text-amber-100 tracking-wide mb-1">
          {data.h2}
        </h2>
        <p className="text-xs sm:text-sm text-amber-300/80 font-serif italic mb-3.5">
          {data.subheading}
        </p>

        {/* Era Context (Natural narrative, 80-150 words) */}
        <p className="text-xs sm:text-sm text-stone-300 font-sans leading-relaxed tracking-normal mb-5">
          {data.content}
        </p>

        {/* Action Links: Matching Queue + Neighbouring Eras */}
        <div className="flex flex-col sm:flex-row sm:items-center justify-between gap-3 pt-3.5 border-t border-white/10">
          {/* Direct Matching Queue Link */}
          <a
            href={data.queueLink}
            onClick={(e) => {
              e.preventDefault();
              navigate(data.queueLink);
            }}
            className="inline-flex items-center justify-center gap-2 px-4 py-2 rounded-xl bg-gradient-to-r from-amber-400 to-amber-500 hover:from-amber-300 hover:to-amber-400 text-zinc-950 font-serif font-bold text-xs sm:text-sm transition-all shadow-md active:scale-95 cursor-pointer shrink-0"
          >
            <ListMusic className="w-4 h-4" />
            <span>{data.queueLabel}</span>
          </a>

          {/* Neighbouring Era Links */}
          <div className="flex items-center gap-2 flex-wrap">
            {data.neighbours.map((n) => (
              <a
                key={n.path}
                href={n.path}
                onClick={(e) => {
                  e.preventDefault();
                  navigate(n.path);
                }}
                className="inline-flex items-center gap-1.5 px-3 py-1.5 rounded-xl bg-white/10 hover:bg-white/15 border border-white/10 hover:border-amber-400/30 text-stone-300 hover:text-white font-serif text-xs transition-all cursor-pointer active:scale-95"
              >
                {n.direction === 'prev' && <ArrowLeft className="w-3.5 h-3.5 text-amber-400/80" />}
                <span>{n.label}</span>
                {n.direction === 'next' && <ArrowRight className="w-3.5 h-3.5 text-amber-400/80" />}
              </a>
            ))}
          </div>
        </div>
      </div>
    </section>
  );
});

EraSeoSection.displayName = 'EraSeoSection';
