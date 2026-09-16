import React, { useEffect } from 'react';
import { 
  ArrowLeft,
  ArrowRight,
  Heart, 
  Sparkles, 
  Mail, 
  Radio,
  Clock,
  Music,
  Sliders,
  VolumeX,
  Repeat,
  ShieldCheck,
  ExternalLink
} from 'lucide-react';
import { Logo } from '../components/Logo';
import { InstagramLogo } from '../components/BrandIcons';
import { 
  DISPLAY_SUPPORT_EMAIL, 
  MAILTO_SUPPORT_EMAIL, 
  INSTAGRAM_HANDLE, 
  INSTAGRAM_URL,
  getGmailComposeUrl
} from '../config/emailConfig';
import { triggerShare } from '../utils/shareUtils';
import { goBack, navigate } from '../router';

interface AboutScreenProps {
  onBack?: () => void;
  onOpenShare?: () => void;
}

interface TimelineEra {
  decade: string;
  hindiTitle: string;
  englishTitle: string;
  description: string;
  icons: string;
}

const TIMELINE_ERAS: readonly TimelineEra[] = [
  {
    decade: '1950s',
    hindiTitle: 'शुरुआती दौर',
    englishTitle: 'The Golden Dawn',
    description: 'Acoustic orchestration, poetic lyricism, and the foundational voices of playback cinema.',
    icons: 'Lata Mangeshkar, Mohammed Rafi, Talat Mahmood, Geeta Dutt, Naushad, Shankar-Jaikishan',
  },
  {
    decade: '1960s',
    hindiTitle: 'स्वर्ण युग',
    englishTitle: 'Romantic Symphony',
    description: 'Grand orchestral violins, evergreen romantic duets, and iconic compositions that defined an era.',
    icons: 'Mukesh, Asha Bhosle, S.D. Burman, Madan Mohan, Roshan, O.P. Nayyar',
  },
  {
    decade: '1970s',
    hindiTitle: 'सदाबहार',
    englishTitle: 'Evergreen Classics',
    description: 'The golden acoustic-electric transition, brass grooves, cabaret rhythms, and timeless playback energy.',
    icons: 'Kishore Kumar, R.D. Burman, Anand Bakshi, Laxmikant-Pyarelal, Kalyanji-Anandji',
  },
  {
    decade: '1980s',
    hindiTitle: 'ग़ज़ल व धुन',
    englishTitle: 'Ghazals & Soul',
    description: 'Deeply expressive ghazals, gentle acoustic melodies, and heartfelt poetic stillness.',
    icons: 'Jagjit Singh, Suresh Wadkar, Khayyam, Shiv-Hari, Bappi Lahiri, Alka Yagnik',
  },
  {
    decade: '1990s',
    hindiTitle: 'रोमांटिक 90s',
    englishTitle: 'Cassette Romance',
    description: 'The golden cassette era of pure melody, memorable dholak beats, and iconic soundtracks.',
    icons: 'Kumar Sanu, Udit Narayan, Alka Yagnik, Nadeem-Shravan, Jatin-Lalit',
  },
  {
    decade: '2000s',
    hindiTitle: 'नई सदी के नगमे',
    englishTitle: 'Millennial Classics',
    description: 'Contemporary acoustic richness, soul-stirring ballads, and sweeping cinematic melodies.',
    icons: 'Sonu Nigam, KK, Shaan, Shreya Ghoshal, Sunidhi Chauhan, A.R. Rahman',
  },
] as const;

interface FeatureCard {
  title: string;
  description: string;
  icon: React.ComponentType<{ className?: string }>;
}

const FEATURES: readonly FeatureCard[] = [
  {
    title: '570+ Timeless Songs',
    description: 'Carefully curated, verified golden tracks across six decades with rich historical details and lyrics.',
    icon: Music,
  },
  {
    title: 'Real Radio Experience',
    description: 'Rotary frequency dial, tactile clicks, analog needle VU meters, and authentic valve tube acoustics.',
    icon: Sliders,
  },
  {
    title: 'Vintage Ambience',
    description: 'Handcrafted nostalgic aesthetics, warm amber glow, and acoustic background atmospheres.',
    icon: Radio,
  },
  {
    title: 'Zero Ads',
    description: '100% non-commercial, completely free, zero interruptions, and no sponsor banner clutter.',
    icon: VolumeX,
  },
  {
    title: 'Continuous Listening',
    description: 'Uninterrupted audio stream, lock-screen media notification controls, and seamless background playback.',
    icon: Repeat,
  },
] as const;

export const AboutScreen: React.FC<AboutScreenProps> = React.memo(({ onBack, onOpenShare }) => {
  const handleBack = () => {
    if (onBack) {
      onBack();
    } else {
      goBack('/');
    }
  };

  const handleShareClick = () => {
    triggerShare(() => {
      if (onOpenShare) {
        onOpenShare();
      }
    });
  };

  useEffect(() => {
    const handleKeyDown = (e: KeyboardEvent) => {
      if (e.key === 'Escape') handleBack();
    };
    window.addEventListener('keydown', handleKeyDown);
    return () => window.removeEventListener('keydown', handleKeyDown);
  }, []);

  return (
    <div 
      className="relative min-h-[100vh] min-h-[100dvh] w-full flex flex-col bg-zinc-950 text-white select-none pointer-events-auto overflow-y-auto custom-scrollbar animate-in fade-in duration-200"
      style={{
        paddingTop: 'max(0.75rem, env(safe-area-inset-top, 0px))',
        paddingBottom: 'max(1.5rem, env(safe-area-inset-bottom, 0px))',
      }}
    >
      {/* Top Sticky Header Navigation Bar */}
      <header className="sticky top-0 z-30 px-4 sm:px-8 py-3.5 sm:py-4 bg-zinc-950/90 backdrop-blur-xl border-b border-white/10 flex items-center justify-between shadow-lg">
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

          <div>
            <h1 className="text-base sm:text-lg font-bold font-serif text-amber-100 flex items-center gap-2">
              <span>About Yaadon Ka Karwaan</span>
            </h1>
            <p className="text-[11px] text-amber-300/80 font-serif italic hidden sm:block">
              India&apos;s Nostalgic Retro Radio (1950s–2000s)
            </p>
          </div>
        </div>

        <button
          onClick={handleShareClick}
          aria-label="Share Yaadon Ka Karwaan"
          className="flex items-center gap-1.5 px-3.5 py-1.5 rounded-full bg-amber-400/20 hover:bg-amber-400/30 text-amber-300 border border-amber-400/40 text-xs sm:text-sm font-serif transition-all cursor-pointer active:scale-95 shadow-sm"
        >
          <Sparkles className="w-3.5 h-3.5" />
          <span>Share Radio</span>
        </button>
      </header>

      {/* Main Full-Screen Body */}
      <main className="flex-1 w-full max-w-4xl mx-auto px-4 sm:px-6 py-6 sm:py-8 flex flex-col gap-8">
        
        {/* HERO HEADER: Official Logo + Warm Wooden Radio Background */}
        <section 
          aria-label="About Hero"
          className="relative rounded-3xl p-6 sm:p-10 border border-amber-500/30 shadow-2xl overflow-hidden flex flex-col items-center text-center bg-gradient-to-b from-[#24140b] via-[#1a0e07] to-[#120804]"
        >
          {/* Wooden Radio Texture & Ambient Glow Overlay */}
          <div 
            className="absolute inset-0 opacity-25 pointer-events-none mix-blend-overlay"
            style={{
              backgroundImage: 'radial-gradient(ellipse at center, rgba(251,191,36,0.3) 0%, rgba(120,53,15,0.2) 60%, rgba(0,0,0,0.8) 100%)',
            }}
          />
          <div className="absolute inset-0 bg-[radial-gradient(#fbbf24_1px,transparent_1px)] [background-size:24px_24px] opacity-10 pointer-events-none" />

          {/* Official Yaadon Ka Karwaan Logo at Top */}
          <div className="relative z-10 flex justify-center mb-3">
            <Logo className="w-56 sm:w-72" />
          </div>

          {/* Small Subtitle */}
          <p className="relative z-10 text-xs sm:text-sm text-amber-300/90 font-serif italic tracking-wide max-w-lg mt-1">
            &ldquo;India&apos;s nostalgic retro radio for timeless Hindi music.&rdquo;
          </p>
        </section>

        {/* SECTION 1: Why Yaadon Ka Karwaan Exists (Emotional Story) */}
        <section 
          aria-label="Why Yaadon Ka Karwaan Exists"
          className="p-6 sm:p-8 rounded-3xl bg-zinc-900/70 border border-amber-500/20 shadow-xl space-y-3.5"
        >
          <div className="flex items-center gap-2.5">
            <div className="w-8 h-8 rounded-xl bg-amber-400/15 border border-amber-400/30 flex items-center justify-center shrink-0">
              <Radio className="w-4 h-4 text-amber-300" />
            </div>
            <h2 className="text-lg sm:text-xl font-bold font-serif text-amber-200">
              Why Yaadon Ka Karwaan Exists
            </h2>
          </div>

          <div className="space-y-3 text-xs sm:text-sm text-zinc-300 font-sans leading-relaxed">
            <p>
              In a fast-paced digital world dominated by algorithms, short-form clips, and endless noise, the quiet magic of vintage Hindi music was slipping away. We remembered peaceful childhood evenings when a vintage valve radio sat in the corner, its warm amber dial glowing softly as evergreen melodies filled the room with genuine poetry and heart.
            </p>
            <p>
              <strong className="text-amber-200 font-serif">यादों का कारवाँ (Yaadon Ka Karwaan)</strong> was created to protect and celebrate that nostalgia. It is an ad-free cultural sanctuary where you can turn back the dial, close your eyes, and relive six golden decades of Indian cinema music — from acoustic 1950s dawn to soulful 2000s classics — exactly as they were meant to be felt.
            </p>
          </div>
        </section>

        {/* SECTION 2: Timeline (1950s to 2000s Vintage Timeline Cards) */}
        <section 
          aria-label="The Golden Eras Timeline"
          className="p-6 sm:p-8 rounded-3xl bg-zinc-900/60 border border-white/10 shadow-xl space-y-5"
        >
          <div className="flex items-center gap-2.5">
            <div className="w-8 h-8 rounded-xl bg-amber-400/15 border border-amber-400/30 flex items-center justify-center shrink-0">
              <Clock className="w-4 h-4 text-amber-300" />
            </div>
            <div>
              <h2 className="text-lg sm:text-xl font-bold font-serif text-white">
                The Golden Decades Timeline
              </h2>
              <p className="text-xs text-amber-300/80 font-serif italic">
                Six golden chapters of Hindi film music (1950s–2000s)
              </p>
            </div>
          </div>

          <div className="grid grid-cols-1 md:grid-cols-2 gap-3.5">
            {TIMELINE_ERAS.map((era) => (
              <div 
                key={era.decade}
                className="p-4 rounded-2xl bg-zinc-950/70 border border-white/10 hover:border-amber-400/40 transition-colors flex flex-col justify-between gap-2.5 shadow-md"
              >
                <div>
                  <div className="flex items-center justify-between gap-2">
                    <span className="font-mono font-bold text-amber-300 text-sm px-2.5 py-0.5 rounded-full bg-amber-400/15 border border-amber-400/30">
                      {era.decade}
                    </span>
                    <span className="text-xs text-amber-200/80 font-serif font-semibold">
                      {era.hindiTitle}
                    </span>
                  </div>
                  <h3 className="text-sm font-semibold text-white font-serif mt-2">
                    {era.englishTitle}
                  </h3>
                  <p className="text-xs text-zinc-300 mt-1 leading-relaxed">
                    {era.description}
                  </p>
                </div>
                <div className="flex items-center justify-between border-t border-white/5 pt-2 gap-2">
                  <div className="flex flex-wrap items-center gap-x-1 text-[11px] text-amber-300/80 italic">
                    {era.icons.split(',').map((name, idx, arr) => {
                      const cleanName = name.trim();
                      const slug = cleanName.toLowerCase().replace(/[^a-z0-9]+/g, '-').replace(/^-+|-+$/g, '');
                      return (
                        <span key={cleanName} className="inline-flex items-center">
                          <a
                            href={`/artist/${slug}`}
                            onClick={(e) => {
                              e.preventDefault();
                              navigate(`/artist/${slug}`);
                            }}
                            className="hover:text-amber-200 hover:underline transition-colors"
                          >
                            {cleanName}
                          </a>
                          {idx < arr.length - 1 && <span className="text-zinc-500 mr-0.5">,</span>}
                        </span>
                      );
                    })}
                  </div>
                  <a
                    href={`/${era.decade}era`}
                    onClick={(e) => {
                      e.preventDefault();
                      navigate(`/${era.decade}era`);
                    }}
                    className="inline-flex items-center gap-1 text-[11px] text-amber-300 hover:text-amber-200 font-serif underline underline-offset-2 shrink-0 transition-colors cursor-pointer"
                  >
                    <span>Tune to {era.decade}</span>
                    <ArrowRight className="w-3 h-3" />
                  </a>
                </div>
              </div>
            ))}
          </div>
        </section>

        {/* SECTION 3: What Makes This Radio Different */}
        <section 
          aria-label="What Makes This Radio Different"
          className="p-6 sm:p-8 rounded-3xl bg-zinc-900/60 border border-white/10 shadow-xl space-y-5"
        >
          <div className="flex items-center gap-2.5">
            <div className="w-8 h-8 rounded-xl bg-amber-400/15 border border-amber-400/30 flex items-center justify-center shrink-0">
              <Sparkles className="w-4 h-4 text-amber-300" />
            </div>
            <div>
              <h2 className="text-lg sm:text-xl font-bold font-serif text-white">
                What Makes This Radio Different
              </h2>
              <p className="text-xs text-amber-300/80 font-serif italic">
                Thoughtfully crafted for pure listening pleasure
              </p>
            </div>
          </div>

          <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-3 gap-3.5">
            {FEATURES.map((feat) => {
              const IconComp = feat.icon;
              return (
                <div 
                  key={feat.title}
                  className="p-4 rounded-2xl bg-zinc-950/70 border border-white/10 flex flex-col gap-2 shadow-md hover:border-amber-400/30 transition-all"
                >
                  <div className="w-9 h-9 rounded-xl bg-amber-400/10 border border-amber-400/25 flex items-center justify-center shrink-0">
                    <IconComp className="w-4.5 h-4.5 text-amber-300" />
                  </div>
                  <h3 className="text-sm font-bold font-serif text-amber-100">
                    {feat.title}
                  </h3>
                  <p className="text-xs text-zinc-300 leading-relaxed">
                    {feat.description}
                  </p>
                </div>
              );
            })}
          </div>
        </section>

        {/* SECTION 4: Credits & Developer Contact */}
        <section 
          aria-label="Project Credits & Contact"
          className="p-6 sm:p-8 rounded-3xl bg-zinc-900/70 border border-amber-500/20 shadow-xl flex flex-col sm:flex-row items-center justify-between gap-6 text-center sm:text-left"
        >
          <div className="space-y-1.5">
            <div className="flex items-center justify-center sm:justify-start gap-2 text-xs text-amber-300 font-serif">
              <span>Built with</span>
              <Heart className="w-3.5 h-3.5 text-red-500 fill-red-500 inline" />
              <span>in India</span>
            </div>
            <h2 className="text-lg sm:text-xl font-bold font-serif text-white">
              Developer: Piyush Sharma
            </h2>
            <p className="text-xs text-zinc-300 max-w-md">
              A tribute to the golden heritage of Hindi cinema. For inquiries, feedback, or collaborations:
            </p>
          </div>

          <div className="flex flex-wrap items-center justify-center sm:justify-end gap-3 shrink-0">
            {/* Contact Button */}
            <a
              href={MAILTO_SUPPORT_EMAIL}
              aria-label={`Send email to ${DISPLAY_SUPPORT_EMAIL}`}
              className="inline-flex items-center gap-2 px-4 py-2.5 rounded-xl bg-amber-500 hover:bg-amber-400 text-zinc-950 font-bold text-xs sm:text-sm font-serif transition-colors shadow-md cursor-pointer active:scale-95"
            >
              <Mail className="w-4 h-4 text-zinc-950" />
              <span>Contact ({DISPLAY_SUPPORT_EMAIL})</span>
            </a>

            {/* Desktop Web Gmail Fallback */}
            <a
              href={getGmailComposeUrl('Feedback for Yaadon Ka Karwaan')}
              target="_blank"
              rel="noopener noreferrer"
              aria-label="Open contact email in Gmail web compose"
              title="Open in Gmail (Web compose fallback for desktop)"
              className="inline-flex items-center gap-1.5 px-3.5 py-2.5 rounded-xl bg-zinc-800/80 hover:bg-zinc-700/80 border border-white/10 hover:border-amber-400/30 text-zinc-200 text-xs sm:text-sm font-serif transition-colors shadow-md cursor-pointer active:scale-95"
            >
              <Mail className="w-4 h-4 text-red-400" />
              <span>Open Gmail</span>
              <ExternalLink className="w-3.5 h-3.5 text-white/40" />
            </a>

            {/* Instagram Link */}
            <a
              href={INSTAGRAM_URL}
              target="_blank"
              rel="noopener noreferrer"
              aria-label={`Visit Instagram profile ${INSTAGRAM_HANDLE}`}
              className="inline-flex items-center gap-2 px-4 py-2.5 rounded-xl bg-pink-500/15 hover:bg-pink-500/25 border border-pink-500/30 text-pink-300 text-xs sm:text-sm font-serif transition-colors shadow-md cursor-pointer active:scale-95"
            >
              <InstagramLogo className="w-4 h-4" />
              <span>{INSTAGRAM_HANDLE}</span>
            </a>
          </div>
        </section>

        {/* ENDING FOOTER: Large Centered Official Logo & Copyright */}
        <footer 
          aria-label="About Ending Footer"
          className="pt-4 pb-2 border-t border-white/10 flex flex-col items-center justify-center text-center gap-3.5"
        >
          {/* Official Logo Appears Again at Bottom */}
          <div className="flex justify-center">
            <Logo className="w-48 sm:w-60" />
          </div>

          <p className="text-xs text-white/70 font-sans max-w-md leading-relaxed">
            Preserving and celebrating 570+ evergreen Hindi songs across 6 golden eras. Free, non-commercial, and forever nostalgic.
          </p>

          <p className="text-[11px] text-white/40 font-mono">
            &copy; {new Date().getFullYear()} Yaadon Ka Karwaan. Dedicated to the golden legends of Indian cinema.
          </p>
        </footer>

      </main>
    </div>
  );
});

AboutScreen.displayName = 'AboutScreen';
export default AboutScreen;
