import React, { useState, useEffect } from 'react';
import { 
  ArrowLeft,
  ShieldCheck, 
  Scale, 
  FileText, 
  Mail,
  Copy,
  Check
} from 'lucide-react';
import { DISPLAY_SUPPORT_EMAIL, MAILTO_SUPPORT_EMAIL } from '../config/emailConfig';
import { goBack } from '../router';

export type LegalTabType = 'privacy' | 'dmca' | 'terms';

interface LegalScreenProps {
  defaultTab?: LegalTabType;
  onBack?: () => void;
}

export const LegalScreen: React.FC<LegalScreenProps> = React.memo(({ defaultTab = 'privacy', onBack }) => {
  const [activeTab, setActiveTab] = useState<LegalTabType>(defaultTab);
  const [copiedEmail, setCopiedEmail] = useState<boolean>(false);

  useEffect(() => {
    if (defaultTab) {
      setActiveTab(defaultTab);
    }
  }, [defaultTab]);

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

  const handleCopyEmail = () => {
    navigator.clipboard.writeText(DISPLAY_SUPPORT_EMAIL);
    setCopiedEmail(true);
    setTimeout(() => setCopiedEmail(false), 2000);
  };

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
              <span>Legal &amp; Compliance Center</span>
            </h1>
            <p className="text-[11px] text-amber-300/80 font-serif italic hidden sm:block">
              Privacy Policy • Terms of Use • DMCA Copyright Notice
            </p>
          </div>
        </div>
      </header>

      {/* Main Full-Screen Body */}
      <main className="flex-1 w-full max-w-4xl mx-auto px-4 sm:px-6 py-6 sm:py-8 flex flex-col gap-6">
        
        {/* Tab Navigation Chips */}
        <div className="flex items-center gap-2 p-1.5 rounded-2xl bg-zinc-900/80 border border-white/10 w-fit">
          <button
            onClick={() => setActiveTab('privacy')}
            className={`flex items-center gap-2 px-4 py-2 rounded-xl text-xs sm:text-sm font-serif font-medium transition-all cursor-pointer ${
              activeTab === 'privacy'
                ? 'bg-amber-500 text-zinc-950 font-bold shadow-md'
                : 'text-white/70 hover:text-white hover:bg-white/5'
            }`}
          >
            <ShieldCheck className="w-4 h-4" />
            <span>Privacy Policy</span>
          </button>

          <button
            onClick={() => setActiveTab('terms')}
            className={`flex items-center gap-2 px-4 py-2 rounded-xl text-xs sm:text-sm font-serif font-medium transition-all cursor-pointer ${
              activeTab === 'terms'
                ? 'bg-amber-500 text-zinc-950 font-bold shadow-md'
                : 'text-white/70 hover:text-white hover:bg-white/5'
            }`}
          >
            <Scale className="w-4 h-4" />
            <span>Terms of Use</span>
          </button>

          <button
            onClick={() => setActiveTab('dmca')}
            className={`flex items-center gap-2 px-4 py-2 rounded-xl text-xs sm:text-sm font-serif font-medium transition-all cursor-pointer ${
              activeTab === 'dmca'
                ? 'bg-amber-500 text-zinc-950 font-bold shadow-md'
                : 'text-white/70 hover:text-white hover:bg-white/5'
            }`}
          >
            <FileText className="w-4 h-4" />
            <span>DMCA Notice</span>
          </button>
        </div>

        {/* Tab 1: Privacy Policy */}
        {activeTab === 'privacy' && (
          <div className="p-6 sm:p-8 rounded-3xl bg-zinc-900/60 border border-white/10 shadow-lg space-y-4 text-xs sm:text-sm text-zinc-300 leading-relaxed">
            <h2 className="text-lg font-bold font-serif text-amber-200 flex items-center gap-2">
              <ShieldCheck className="w-5 h-5 text-amber-400" />
              <span>Privacy Policy</span>
            </h2>
            <p>
              Last updated: September 2026. Yaadon Ka Karwaan (&quot;we&quot;, &quot;our&quot;, or &quot;us&quot;) operates as a free, non-commercial nostalgic radio streaming application. We respect your privacy and are committed to protecting it.
            </p>
            <h3 className="text-white font-semibold pt-2">1. Information We Do Not Collect</h3>
            <p>
              We do not require user accounts, passwords, or personal identity profiles. We do not sell, rent, or trade your personal information.
            </p>
            <h3 className="text-white font-semibold pt-2">2. Local Browser Storage</h3>
            <p>
              We utilize browser localStorage exclusively to save your listening preferences: volume level, favorite tracks bookmark list, selected aesthetic theme, and muted state. This data resides entirely on your device and is never uploaded to our servers.
            </p>
            <h3 className="text-white font-semibold pt-2">3. Third-Party Services</h3>
            <p>
              Audio playback is streamed through the YouTube IFrame Player API in compliance with YouTube Terms of Service. Minimal anonymous telemetry is processed via Google Analytics 4 strictly to evaluate stream availability and interface stability.
            </p>
          </div>
        )}

        {/* Tab 2: Terms of Use */}
        {activeTab === 'terms' && (
          <div className="p-6 sm:p-8 rounded-3xl bg-zinc-900/60 border border-white/10 shadow-lg space-y-4 text-xs sm:text-sm text-zinc-300 leading-relaxed">
            <h2 className="text-lg font-bold font-serif text-amber-200 flex items-center gap-2">
              <Scale className="w-5 h-5 text-amber-400" />
              <span>Terms of Use</span>
            </h2>
            <p>
              By accessing and using Yaadon Ka Karwaan, you agree to comply with and be bound by the following terms.
            </p>
            <h3 className="text-white font-semibold pt-2">1. Personal Non-Commercial Use</h3>
            <p>
              Yaadon Ka Karwaan is provided strictly for personal, non-commercial, educational, and nostalgic enjoyment. You may not re-broadcast, capture, or commercially exploit any stream provided through this service.
            </p>
            <h3 className="text-white font-semibold pt-2">2. Playback &amp; Third-Party Rights</h3>
            <p>
              Audio streams originate via YouTube&apos;s standard embed API. All copyrights, musical works, sound recordings, and trademarks remain the property of their respective copyright owners, record labels, and artists.
            </p>
            <h3 className="text-white font-semibold pt-2">3. Availability</h3>
            <p>
              We strive for continuous, high-fidelity uptime, but cannot guarantee uninterrupted service due to network conditions, device capabilities, or third-party API availability.
            </p>
          </div>
        )}

        {/* Tab 3: DMCA Notice */}
        {activeTab === 'dmca' && (
          <div className="p-6 sm:p-8 rounded-3xl bg-zinc-900/60 border border-white/10 shadow-lg space-y-4 text-xs sm:text-sm text-zinc-300 leading-relaxed">
            <h2 className="text-lg font-bold font-serif text-amber-200 flex items-center gap-2">
              <FileText className="w-5 h-5 text-amber-400" />
              <span>Digital Millennium Copyright Act (DMCA) Notice</span>
            </h2>
            <p>
              Yaadon Ka Karwaan respects the intellectual property rights of artists, lyricists, composers, and record labels.
            </p>
            <p>
              We do not host, store, or re-encode copyrighted audio files on our servers. All audio playback is streamed directly from public third-party video hosts via their standard embed interfaces in accordance with their terms of service.
            </p>
            <h3 className="text-white font-semibold pt-2">Takedown Requests &amp; Inquiries</h3>
            <p>
              If you are a copyright owner or an authorized agent thereof and believe that any content referenced on Yaadon Ka Karwaan infringes upon your copyrights, please send a written notification to our designated compliance contact:
            </p>

            <div className="p-4 rounded-2xl bg-black/40 border border-white/10 flex flex-col sm:flex-row items-center justify-between gap-3 my-2">
              <div className="flex items-center gap-2 text-amber-300 font-mono text-xs sm:text-sm">
                <Mail className="w-4 h-4 text-amber-400" />
                <span>{DISPLAY_SUPPORT_EMAIL}</span>
              </div>
              <div className="flex items-center gap-2">
                <a
                  href={MAILTO_SUPPORT_EMAIL}
                  className="px-3 py-1.5 rounded-lg bg-amber-500 hover:bg-amber-400 text-zinc-950 font-bold text-xs transition-colors"
                >
                  Send Email
                </a>
                <button
                  type="button"
                  onClick={handleCopyEmail}
                  className="px-3 py-1.5 rounded-lg bg-white/10 hover:bg-white/20 text-white text-xs font-medium flex items-center gap-1 transition-colors"
                >
                  {copiedEmail ? (
                    <>
                      <Check className="w-3.5 h-3.5 text-emerald-400" />
                      <span className="text-emerald-300">Copied</span>
                    </>
                  ) : (
                    <>
                      <Copy className="w-3.5 h-3.5" />
                      <span>Copy</span>
                    </>
                  )}
                </button>
              </div>
            </div>

            <p className="text-[11px] text-white/50 pt-1">
              Please include: (1) identification of the copyrighted work claimed to have been infringed, (2) identification of the material to be removed, and (3) contact details so we may respond promptly.
            </p>
          </div>
        )}

      </main>
    </div>
  );
});

LegalScreen.displayName = 'LegalScreen';
export default LegalScreen;
