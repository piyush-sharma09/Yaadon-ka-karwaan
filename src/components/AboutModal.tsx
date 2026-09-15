import React, { useEffect } from 'react';
import { 
  X, 
  Heart, 
  Sparkles, 
  Code2, 
  Mail, 
  ExternalLink,
  Smartphone
} from 'lucide-react';
import { Logo } from './Logo';
import { 
  InstagramLogo, 
  YouTubeMusicLogo, 
  SpotifyLogo 
} from './BrandIcons';
import { 
  DISPLAY_SUPPORT_EMAIL, 
  MAILTO_SUPPORT_EMAIL, 
  INSTAGRAM_HANDLE, 
  INSTAGRAM_URL,
  getGmailComposeUrl 
} from '../config/emailConfig';

interface AboutModalProps {
  isOpen: boolean;
  onClose: () => void;
  onOpenShare?: () => void;
}

export const AboutModal: React.FC<AboutModalProps> = React.memo(({ isOpen, onClose, onOpenShare }) => {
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

  if (!isOpen) return null;

  return (
    <div 
      role="dialog"
      aria-modal="true"
      aria-labelledby="about-modal-title"
      className="fixed inset-0 z-50 flex items-center justify-center p-3 sm:p-6 overflow-hidden pointer-events-auto select-none animate-in fade-in duration-300"
      style={{
        paddingTop: 'max(0.75rem, env(safe-area-inset-top, 0px))',
        paddingBottom: 'max(0.75rem, env(safe-area-inset-bottom, 0px))',
        paddingLeft: 'max(0.75rem, env(safe-area-inset-left, 0px))',
        paddingRight: 'max(0.75rem, env(safe-area-inset-right, 0px))',
      }}
    >
      {/* 1. Backdrop Atmosphere */}
      <div className="absolute inset-0 z-0 overflow-hidden" onClick={onClose}>
        <picture className="w-full h-full pointer-events-none">
          <source
            media="(orientation: portrait)"
            srcSet="/verticalbgi-mobile.webp"
            type="image/webp"
          />
          <img
            src="/horizontalbgi-mobile.webp"
            alt=""
            width={1080}
            height={608}
            loading="lazy"
            decoding="async"
            referrerPolicy="no-referrer"
            className="w-full h-full object-cover object-center filter blur-xl scale-105 opacity-40 brightness-50"
          />
        </picture>
        <div className="absolute inset-0 bg-zinc-950/85 backdrop-blur-md" />
        <div className="absolute inset-0 bg-amber-950/25" />
      </div>

      {/* 2. Main Content Dialog */}
      <div className="relative z-20 w-full max-w-2xl bg-zinc-950/90 backdrop-blur-2xl border border-amber-500/30 rounded-3xl p-5 sm:p-8 text-white max-h-[88vh] overflow-y-auto shadow-[0_25px_70px_rgba(0,0,0,0.9)] animate-in fade-in zoom-in-95 duration-200 custom-scrollbar">
        
        {/* Close Button */}
        <button
          onClick={onClose}
          aria-label="Close About Modal"
          className="absolute top-4 right-4 sm:top-6 sm:right-6 w-9 h-9 sm:w-10 sm:h-10 rounded-full bg-white/10 hover:bg-white/20 text-white/80 hover:text-white flex items-center justify-center transition-all shadow-md border border-white/10 active:scale-95 cursor-pointer z-30"
        >
          <X className="w-5 h-5" />
        </button>

        {/* Brand Logo & Tagline */}
        <div className="flex justify-center mb-1 mt-1">
          <Logo className="w-52 sm:w-64 max-w-full" />
        </div>
        <h2 id="about-modal-title" className="sr-only">About Yaadon Ka Karwaan</h2>

        <p className="text-center text-amber-300/90 text-sm sm:text-base font-serif italic tracking-wider mb-5">
          यादें जो, दिल के करीब हैं...
        </p>

        <div className="space-y-4 text-sm sm:text-base leading-relaxed text-white/90">

          {/* 1. ABOUT YAADON KA KARWAAN */}
          <div className="bg-white/[0.05] border border-white/10 rounded-2xl p-5 sm:p-6 space-y-3 shadow-lg backdrop-blur-md">
            <div className="flex items-center gap-2 text-amber-400 font-semibold text-base">
              <Heart className="w-4 h-4 fill-amber-400" />
              <span className="tracking-wide">About the Journey</span>
            </div>
            
            <div className="space-y-2.5 text-white/90 text-[14px] sm:text-[15px] leading-relaxed font-sans">
              <p>
                <b>Yaadon Ka Karwaan</b> is a minimalist retro music sanctuary dedicated to the timeless golden melodies of Indian cinema.
              </p>
              <p>
                Explore six glorious eras across the <b>1950s, 1960s, 1970s, 1980s, 1990s, and 2000s</b> — celebrating legendary voices including Lata Mangeshkar, Mohammed Rafi, Kishore Kumar, Mukesh, Asha Bhosle, Jagjit Singh, RD Burman, Sonu Nigam, KK, Shreya Ghoshal, Udit Narayan, Alka Yagnik, and Atif Aslam.
              </p>
              <p className="font-medium text-amber-300/90 pt-0.5">
                No intrusive ads, no clutter — just unadulterated nostalgia, warm vintage ambiance, and pure musical peace.
              </p>
            </div>
          </div>

          {/* 2. SPECIAL THANKS */}
          <div className="bg-white/[0.05] border border-white/10 rounded-2xl p-5 sm:p-6 space-y-3.5 shadow-lg backdrop-blur-md">
            <div className="flex items-center gap-2 text-amber-400 font-semibold text-base">
              <Sparkles className="w-4 h-4" />
              <span className="tracking-wide">Special Thanks &amp; Attribution</span>
            </div>

            <div className="space-y-3 text-white/80 text-[13.5px] sm:text-[14.5px] leading-relaxed font-sans">
              <div className="flex items-start gap-3">
                <YouTubeMusicLogo className="w-5 h-5 shrink-0 mt-0.5" />
                <div className="space-y-0.5 min-w-0">
                  <p className="font-semibold text-white">YouTube &amp; YouTube Music</p>
                  <p className="text-white/70 text-xs sm:text-[13px]">For powering the stream catalog that brings this vintage radio experience to life.</p>
                </div>
              </div>

              <div className="flex items-start gap-3 pt-1">
                <SpotifyLogo className="w-5 h-5 shrink-0 mt-0.5" />
                <div className="space-y-0.5 min-w-0">
                  <p className="font-semibold text-white">Spotify</p>
                  <p className="text-white/70 text-xs sm:text-[13px]">For playlist inspiration and global music discovery metadata.</p>
                </div>
              </div>

              <div className="flex items-start gap-3 pt-1">
                <div className="w-5 h-5 rounded-md bg-gradient-to-br from-blue-500 to-indigo-600 flex items-center justify-center text-[10px] font-bold text-white shrink-0 mt-0.5">
                  ✦
                </div>
                <div className="space-y-0.5 min-w-0">
                  <p className="font-semibold text-white">Google AI Studio &amp; Gemini</p>
                  <p className="text-white/70 text-xs sm:text-[13px]">For the development velocity and design assistance in building this responsive platform.</p>
                </div>
              </div>
            </div>
          </div>

          {/* 3. PLAYBACK NOTICE */}
          <div className="bg-amber-500/10 border border-amber-500/30 rounded-2xl p-5 sm:p-6 space-y-3 shadow-lg backdrop-blur-md">
            <div className="flex items-center gap-2 text-amber-300 font-semibold text-base">
              <Smartphone className="w-4 h-4 text-amber-400" />
              <span className="tracking-wide">Playback Notice</span>
            </div>
            <div className="space-y-2.5 text-white/80 text-[13px] sm:text-[14px] leading-relaxed font-sans">
              <p>
                Yaadon Ka Karwaan uses official YouTube embedded playback.
              </p>
              <p>
                Some browsers and mobile operating systems may pause embedded playback when the screen is locked or when the app moves to the background. This behavior depends on the browser, operating system, device, and YouTube's embedded playback policies.
              </p>
              <ul className="list-disc pl-5 space-y-1.5 text-white/90 text-xs sm:text-[13px]">
                <li>
                  Foreground playback is fully supported.
                </li>
                <li>
                  Background playback is not guaranteed on every browser or device.
                </li>
                <li>
                  Installing Yaadon Ka Karwaan using Add to Home Screen provides a more app-like experience, but it does not guarantee background playback.
                </li>
              </ul>
            </div>
          </div>

          {/* 4. DEVELOPED BY & CONTACT */}
          <div className="bg-white/[0.05] border border-white/10 rounded-2xl p-5 sm:p-6 space-y-3 shadow-lg backdrop-blur-md">
            <div className="flex items-center gap-2 text-amber-400 font-semibold text-base">
              <Code2 className="w-4 h-4" />
              <span className="tracking-wide">Developer &amp; Contact</span>
            </div>
            <p className="text-lg font-bold text-white tracking-wide">
              Piyush Sharma
            </p>
            <p className="text-xs sm:text-sm text-white/75 leading-relaxed font-sans">
              Curated and coded with love for vintage music connoisseurs across the globe.
            </p>

            <div className="grid grid-cols-1 sm:grid-cols-3 gap-2.5 pt-2">
              {/* Email (mailto) */}
              <a
                href={MAILTO_SUPPORT_EMAIL}
                title={`Email: ${DISPLAY_SUPPORT_EMAIL}`}
                aria-label={`Send email to ${DISPLAY_SUPPORT_EMAIL}`}
                className="flex items-center justify-between p-3 rounded-xl bg-white/[0.05] hover:bg-white/10 border border-white/10 text-white transition-all text-xs font-semibold group"
              >
                <div className="flex items-center gap-2 truncate">
                  <Mail className="w-4 h-4 text-red-400 shrink-0" />
                  <span className="truncate">{DISPLAY_SUPPORT_EMAIL}</span>
                </div>
                <ExternalLink className="w-3.5 h-3.5 text-white/50 group-hover:text-white shrink-0" />
              </a>

              {/* Desktop Gmail Web Fallback */}
              <a
                href={getGmailComposeUrl('Feedback for Yaadon Ka Karwaan')}
                target="_blank"
                rel="noopener noreferrer"
                title="Open in Gmail (Web compose fallback for desktop)"
                aria-label="Open support in Gmail web compose"
                className="flex items-center justify-between p-3 rounded-xl bg-white/[0.05] hover:bg-white/10 border border-white/10 text-white transition-all text-xs font-semibold group"
              >
                <div className="flex items-center gap-2 truncate">
                  <Mail className="w-4 h-4 text-amber-400 shrink-0" />
                  <span className="truncate">Open Gmail</span>
                </div>
                <ExternalLink className="w-3.5 h-3.5 text-white/50 group-hover:text-white shrink-0" />
              </a>

              {/* Instagram */}
              <a
                href={INSTAGRAM_URL}
                target="_blank"
                rel="noopener noreferrer"
                aria-label={`Visit Instagram profile ${INSTAGRAM_HANDLE}`}
                className="flex items-center justify-between p-3 rounded-xl bg-white/[0.05] hover:bg-white/10 border border-white/10 text-white transition-all text-xs font-semibold group"
              >
                <div className="flex items-center gap-2 truncate">
                  <InstagramLogo className="w-4.5 h-4.5 shrink-0" />
                  <span className="truncate">{INSTAGRAM_HANDLE}</span>
                </div>
                <ExternalLink className="w-3.5 h-3.5 text-white/50 group-hover:text-white shrink-0" />
              </a>
            </div>
          </div>

          {/* 5. CLOSING INVITATION */}
          <div className="bg-white/[0.05] border border-white/10 rounded-2xl p-5 text-center space-y-1.5 shadow-lg backdrop-blur-md">
            <p className="text-amber-200/90 text-sm font-serif italic">
              "Some songs are not just melodies; they are time machines to our fondest childhood memories."
            </p>
            <p className="text-xs text-white/60 font-sans">
              Thank you for keeping golden Indian cinema music alive. ❤️
            </p>
          </div>
        </div>

        {/* Minimal Footer */}
        <div className="mt-6 pt-3 border-t border-white/10 flex justify-center items-center">
          <Logo className="w-32 opacity-70" />
        </div>
      </div>
    </div>
  );
});

AboutModal.displayName = 'AboutModal';
