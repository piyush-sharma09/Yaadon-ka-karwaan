import React, { useEffect } from 'react';
import { 
  ArrowLeft,
  Heart, 
  Sparkles, 
  Code2, 
  Mail, 
  ExternalLink,
  Radio,
  Clock,
  Disc3
} from 'lucide-react';
import { Logo } from '../components/Logo';
import { 
  InstagramLogo, 
  YouTubeMusicLogo, 
  SpotifyLogo 
} from '../components/BrandIcons';
import { DISPLAY_SUPPORT_EMAIL, MAILTO_SUPPORT_EMAIL } from '../config/emailConfig';
import { goBack } from '../router';

interface AboutScreenProps {
  onBack?: () => void;
  onOpenShare?: () => void;
}

export const AboutScreen: React.FC<AboutScreenProps> = React.memo(({ onBack, onOpenShare }) => {
  const handleBack = () => {
    if (onBack) {
      onBack();
    } else {
      goBack('/');
    }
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
        paddingBottom: 'max(2rem, env(safe-area-inset-bottom, 0px))',
      }}
    >
      {/* Top Header Navigation Bar */}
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

          <div>
            <h1 className="text-base sm:text-lg font-bold font-serif text-amber-100 flex items-center gap-2">
              <span>About Yaadon Ka Karwaan</span>
            </h1>
            <p className="text-[11px] text-amber-300/80 font-serif italic hidden sm:block">
              A Nostalgic Journey Through Timeless Bollywood Eras
            </p>
          </div>
        </div>

        {onOpenShare && (
          <button
            onClick={onOpenShare}
            className="flex items-center gap-1.5 px-3.5 py-1.5 rounded-full bg-amber-400/20 hover:bg-amber-400/30 text-amber-300 border border-amber-400/40 text-xs sm:text-sm font-serif transition-all cursor-pointer active:scale-95"
          >
            <Sparkles className="w-3.5 h-3.5" />
            <span>Share Radio</span>
          </button>
        )}
      </header>

      {/* Main Full-Screen Body */}
      <main className="flex-1 w-full max-w-3xl mx-auto px-4 sm:px-6 py-6 sm:py-8 flex flex-col gap-6">
        
        {/* Brand Banner */}
        <div className="p-6 rounded-3xl bg-zinc-900/70 border border-amber-500/20 shadow-xl flex flex-col sm:flex-row items-center gap-5 text-center sm:text-left">
          <div className="w-20 h-20 rounded-2xl bg-amber-500/15 border border-amber-400/30 flex items-center justify-center shrink-0 shadow-lg">
            <Radio className="w-10 h-10 text-amber-300" />
          </div>
          <div>
            <h2 className="text-xl sm:text-2xl font-bold font-serif text-amber-100">
              यादों का कारवाँ (Yaadon Ka Karwaan)
            </h2>
            <p className="text-xs sm:text-sm text-amber-300/80 font-serif italic mt-0.5">
              Evergreen Retro Hindi Radio (1950s–2000s)
            </p>
            <p className="text-xs sm:text-sm text-zinc-300 font-sans mt-2 leading-relaxed">
              An ambient, authentic listening sanctuary dedicated to the pure romance, poetry, and timeless melodies of golden Hindi cinema. Built for headphones, late evenings, and heartfelt memories.
            </p>
          </div>
        </div>

        {/* 6 Eras Timeline */}
        <div className="p-6 rounded-3xl bg-zinc-900/60 border border-white/10 shadow-lg">
          <div className="flex items-center gap-2 mb-4">
            <Clock className="w-5 h-5 text-amber-400" />
            <h2 className="text-base sm:text-lg font-bold font-serif text-white">
              The Golden Decades of Hindi Cinema
            </h2>
          </div>

          <div className="grid grid-cols-1 sm:grid-cols-2 gap-3 text-xs">
            <div className="p-3 rounded-xl bg-zinc-950/60 border border-white/5">
              <span className="font-bold text-amber-300 font-mono">1950s</span>
              <h3 className="font-semibold text-white mt-0.5">The Golden Dawn (शुरुआती दौर)</h3>
              <p className="text-zinc-400 text-[11px] mt-1">Lata Mangeshkar, Mohammed Rafi, Talat Mahmood, Geeta Dutt.</p>
            </div>
            <div className="p-3 rounded-xl bg-zinc-950/60 border border-white/5">
              <span className="font-bold text-amber-300 font-mono">1960s</span>
              <h3 className="font-semibold text-white mt-0.5">Romantic Symphony (स्वर्ण युग)</h3>
              <p className="text-zinc-400 text-[11px] mt-1">Mukesh, Asha Bhosle, Shankar-Jaikishan, Madan Mohan.</p>
            </div>
            <div className="p-3 rounded-xl bg-zinc-950/60 border border-white/5">
              <span className="font-bold text-amber-300 font-mono">1970s</span>
              <h3 className="font-semibold text-white mt-0.5">Evergreen Classics (सदाबहार)</h3>
              <p className="text-zinc-400 text-[11px] mt-1">Kishore Kumar, R.D. Burman, Anand Bakshi, Laxmikant-Pyarelal.</p>
            </div>
            <div className="p-3 rounded-xl bg-zinc-950/60 border border-white/5">
              <span className="font-bold text-amber-300 font-mono">1980s</span>
              <h3 className="font-semibold text-white mt-0.5">Ghazals &amp; Soul (ग़ज़ल व धुन)</h3>
              <p className="text-zinc-400 text-[11px] mt-1">Jagjit Singh, Ghulam Ali, Pankaj Udhas, Bappi Lahiri.</p>
            </div>
            <div className="p-3 rounded-xl bg-zinc-950/60 border border-white/5">
              <span className="font-bold text-amber-300 font-mono">1990s</span>
              <h3 className="font-semibold text-white mt-0.5">Cassette Romance (रोमांटिक 90s)</h3>
              <p className="text-zinc-400 text-[11px] mt-1">Kumar Sanu, Udit Narayan, Alka Yagnik, Nadeem-Shravan.</p>
            </div>
            <div className="p-3 rounded-xl bg-zinc-950/60 border border-white/5">
              <span className="font-bold text-amber-300 font-mono">2000s</span>
              <h3 className="font-semibold text-white mt-0.5">Millennial Classics (नई सदी के नगमे)</h3>
              <p className="text-zinc-400 text-[11px] mt-1">Sonu Nigam, KK, Shaan, Shreya Ghoshal, A.R. Rahman.</p>
            </div>
          </div>
        </div>

        {/* Community & Contact */}
        <div className="p-6 rounded-3xl bg-zinc-900/60 border border-white/10 shadow-lg flex flex-col gap-4">
          <div className="flex items-center gap-2">
            <Mail className="w-5 h-5 text-amber-400" />
            <h2 className="text-base sm:text-lg font-bold font-serif text-white">
              Connect &amp; Inquiries
            </h2>
          </div>
          <p className="text-xs sm:text-sm text-zinc-300 font-sans leading-relaxed">
            Have a song request, a memory to share, or feedback on audio quality? We would love to hear from you.
          </p>
          <div className="flex items-center gap-3">
            <a
              href={MAILTO_SUPPORT_EMAIL}
              className="inline-flex items-center gap-2 px-4 py-2 rounded-xl bg-amber-400/15 hover:bg-amber-400/25 border border-amber-400/30 text-amber-300 text-xs sm:text-sm font-mono transition-colors"
            >
              <Mail className="w-4 h-4" />
              <span>{DISPLAY_SUPPORT_EMAIL}</span>
            </a>
          </div>
        </div>

      </main>
    </div>
  );
});

AboutScreen.displayName = 'AboutScreen';
export default AboutScreen;
