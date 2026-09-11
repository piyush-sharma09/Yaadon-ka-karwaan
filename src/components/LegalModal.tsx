import React, { useState, useEffect } from 'react';
import { 
  X, 
  ShieldCheck, 
  Scale, 
  FileText, 
  Copyright, 
  Mail
} from 'lucide-react';
import { DISPLAY_SUPPORT_EMAIL, MAILTO_SUPPORT_EMAIL } from '../config/emailConfig';

interface LegalModalProps {
  isOpen: boolean;
  onClose: () => void;
  defaultTab?: 'privacy' | 'dmca' | 'terms';
}

export type LegalTabType = 'privacy' | 'dmca' | 'terms';

export const LegalModal: React.FC<LegalModalProps> = React.memo(({ isOpen, onClose, defaultTab = 'privacy' }) => {
  const [activeTab, setActiveTab] = useState<LegalTabType>(defaultTab);
  const [copiedEmail, setCopiedEmail] = useState<boolean>(false);

  useEffect(() => {
    if (defaultTab) {
      setActiveTab(defaultTab);
    }
  }, [defaultTab]);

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

  const handleCopyEmail = () => {
    navigator.clipboard.writeText(DISPLAY_SUPPORT_EMAIL);
    setCopiedEmail(true);
    setTimeout(() => setCopiedEmail(false), 2000);
  };

  if (!isOpen) return null;

  return (
    <div 
      role="dialog"
      aria-modal="true"
      aria-labelledby="legal-modal-title"
      className="fixed inset-0 z-50 flex items-center justify-center p-3 sm:p-6 overflow-hidden pointer-events-auto select-none animate-in fade-in duration-300"
      style={{
        paddingTop: 'max(0.75rem, env(safe-area-inset-top, 0px))',
        paddingBottom: 'max(0.75rem, env(safe-area-inset-bottom, 0px))',
      }}
    >
      {/* Backdrop */}
      <div 
        className="fixed inset-0 bg-black/85 backdrop-blur-md transition-opacity" 
        onClick={onClose}
        aria-hidden="true"
      />

      {/* Modal Dialog Card */}
      <div className="relative w-full max-w-2xl max-h-[85vh] bg-zinc-950/95 border border-amber-500/30 rounded-3xl shadow-[0_20px_60px_rgba(0,0,0,0.9)] flex flex-col overflow-hidden text-white z-10">
        
        {/* Top Decorative Border Highlight */}
        <div className="absolute top-0 inset-x-0 h-[2px] bg-gradient-to-r from-transparent via-amber-400 to-transparent pointer-events-none" />

        {/* Modal Header */}
        <div className="p-4 sm:p-5 border-b border-white/10 flex items-center justify-between gap-3 bg-zinc-900/80 shrink-0">
          <div className="flex items-center gap-3">
            <div className="w-10 h-10 rounded-2xl bg-amber-500/20 border border-amber-400/40 flex items-center justify-center text-amber-300 shadow-md">
              <Scale className="w-5 h-5" />
            </div>
            <div>
              <h2 id="legal-modal-title" className="text-base sm:text-lg font-bold font-serif text-amber-100">
                Legal &amp; Policy Information
              </h2>
              <p className="text-[11px] sm:text-xs text-white/60 font-sans">
                Yaadon Ka Karwaan • Ad-Free Cultural Archive
              </p>
            </div>
          </div>

          <button
            onClick={onClose}
            className="p-2 rounded-full bg-white/10 hover:bg-white/20 text-white/80 hover:text-white transition-colors cursor-pointer"
            aria-label="Close Legal Modal"
          >
            <X className="w-5 h-5" />
          </button>
        </div>

        {/* Navigation Tabs - Minimal & Clean */}
        <div className="px-4 py-2 bg-zinc-950/90 border-b border-white/10 shrink-0">
          <div className="flex items-center gap-2 overflow-x-auto py-1">
            <button
              onClick={() => setActiveTab('privacy')}
              className={`px-3 py-1.5 rounded-xl text-xs font-serif font-medium transition-all flex items-center gap-1.5 shrink-0 cursor-pointer ${
                activeTab === 'privacy'
                  ? 'bg-amber-400 text-zinc-950 font-bold shadow-md'
                  : 'bg-zinc-900 text-white/70 hover:text-white hover:bg-white/10'
              }`}
            >
              <ShieldCheck className="w-3.5 h-3.5" />
              <span>Privacy Policy</span>
            </button>

            <button
              onClick={() => setActiveTab('dmca')}
              className={`px-3 py-1.5 rounded-xl text-xs font-serif font-medium transition-all flex items-center gap-1.5 shrink-0 cursor-pointer ${
                activeTab === 'dmca'
                  ? 'bg-amber-400 text-zinc-950 font-bold shadow-md'
                  : 'bg-zinc-900 text-white/70 hover:text-white hover:bg-white/10'
              }`}
            >
              <Copyright className="w-3.5 h-3.5" />
              <span>DMCA &amp; Copyright</span>
            </button>

            <button
              onClick={() => setActiveTab('terms')}
              className={`px-3 py-1.5 rounded-xl text-xs font-serif font-medium transition-all flex items-center gap-1.5 shrink-0 cursor-pointer ${
                activeTab === 'terms'
                  ? 'bg-amber-400 text-zinc-950 font-bold shadow-md'
                  : 'bg-zinc-900 text-white/70 hover:text-white hover:bg-white/10'
              }`}
            >
              <FileText className="w-3.5 h-3.5" />
              <span>Terms of Use</span>
            </button>
          </div>
        </div>

        {/* Tab Content Body (Scrollable & Minimal) */}
        <div className="flex-1 overflow-y-auto custom-scrollbar p-4 sm:p-6 text-white/80 font-sans space-y-4 text-xs sm:text-sm leading-relaxed">
          
          {/* TAB 1: PRIVACY POLICY */}
          {activeTab === 'privacy' && (
            <div className="space-y-3.5 animate-in fade-in duration-200">
              <div className="p-3.5 rounded-2xl bg-amber-500/10 border border-amber-400/30 text-amber-200 text-xs">
                <p className="font-semibold font-serif text-sm text-amber-100 mb-0.5">
                  Zero Personal Tracking Guarantee
                </p>
                <p className="text-white/80">
                  Yaadon Ka Karwaan does not require accounts, does not collect or sell personal data, and uses zero advertising or tracking cookies.
                </p>
              </div>

              <div className="space-y-1">
                <h3 className="text-sm font-bold font-serif text-amber-100">
                  1. Local Preferences
                </h3>
                <p className="text-white/70">
                  Preferences like your active era and playback state are saved exclusively on your device via standard browser LocalStorage.
                </p>
              </div>

              <div className="space-y-1">
                <h3 className="text-sm font-bold font-serif text-amber-100">
                  2. Third-Party Embedded Player
                </h3>
                <p className="text-white/70">
                  Audio streaming operates via YouTube's official Embedded Player API, governed by YouTube's Terms of Service and Google's Privacy Policy.
                </p>
              </div>

              <div className="space-y-1">
                <h3 className="text-sm font-bold font-serif text-amber-100">
                  3. Contact
                </h3>
                <p className="text-white/70">
                  For privacy inquiries, email{' '}
                  <a
                    href={`mailto:${MAILTO_SUPPORT_EMAIL}`}
                    className="font-mono text-amber-300 hover:underline"
                    title={`Email ${DISPLAY_SUPPORT_EMAIL}`}
                    aria-label={`Send email to ${DISPLAY_SUPPORT_EMAIL}`}
                  >
                    {DISPLAY_SUPPORT_EMAIL}
                  </a>.
                </p>
              </div>
            </div>
          )}

          {/* TAB 2: DMCA & COPYRIGHT */}
          {activeTab === 'dmca' && (
            <div className="space-y-3.5 animate-in fade-in duration-200">
              <div className="p-3.5 rounded-2xl bg-amber-500/15 border border-amber-400/40 text-amber-200 text-xs">
                <p className="font-semibold font-serif text-sm text-amber-100 mb-0.5">
                  Fair Use &amp; Non-Commercial Cultural Tribute
                </p>
                <p className="text-white/80">
                  All songs, musical recordings, lyrics, and film artwork remain the exclusive intellectual property of their respective copyright holders, artists, and record labels (Saregama, HMV, T-Series, Venus, Tips, Universal Music).
                </p>
              </div>

              <div className="space-y-1">
                <h3 className="text-sm font-bold font-serif text-amber-100">
                  1. No Audio Files Stored
                </h3>
                <p className="text-white/70">
                  Yaadon Ka Karwaan does not host or distribute any media files on its servers. All audio is delivered via authorized public YouTube embeds.
                </p>
              </div>

              <div className="space-y-1">
                <h3 className="text-sm font-bold font-serif text-amber-100">
                  2. DMCA Takedown Notice
                </h3>
                <p className="text-white/70">
                  If you are a rights holder and wish to request removal of a track reference, please email us and we will promptly remove the listing within 24 to 48 hours.
                </p>
                
                <div className="mt-2 p-3 rounded-xl bg-zinc-900 border border-white/10 flex items-center justify-between gap-3">
                  <a
                    href={`mailto:${MAILTO_SUPPORT_EMAIL}`}
                    className="flex items-center gap-2 group hover:opacity-90 transition-opacity"
                    title={`Email DMCA contact at ${DISPLAY_SUPPORT_EMAIL}`}
                    aria-label={`Send email to DMCA contact ${DISPLAY_SUPPORT_EMAIL}`}
                  >
                    <Mail className="w-4 h-4 text-amber-400 shrink-0" />
                    <div>
                      <div className="text-xs font-semibold text-white">DMCA Contact</div>
                      <div className="text-[11px] text-amber-300 font-mono group-hover:underline">{DISPLAY_SUPPORT_EMAIL}</div>
                    </div>
                  </a>
                  <button
                    onClick={handleCopyEmail}
                    className="px-3 py-1.5 rounded-lg bg-amber-500/20 hover:bg-amber-500/30 text-amber-300 border border-amber-400/40 text-xs font-medium transition-colors cursor-pointer"
                  >
                    {copiedEmail ? 'Copied!' : 'Copy Email'}
                  </button>
                </div>
              </div>
            </div>
          )}

          {/* TAB 3: TERMS OF USE */}
          {activeTab === 'terms' && (
            <div className="space-y-3.5 animate-in fade-in duration-200">
              <div className="p-3.5 rounded-2xl bg-zinc-900/80 border border-white/10 text-xs">
                <p className="font-semibold font-serif text-sm text-amber-100 mb-0.5">
                  Terms of Service
                </p>
                <p className="text-white/70">
                  Yaadon Ka Karwaan is a free, non-commercial cultural radio player for personal nostalgic enjoyment.
                </p>
              </div>

              <div className="space-y-1">
                <h3 className="text-sm font-bold font-serif text-amber-100">
                  1. Acceptable Use
                </h3>
                <p className="text-white/70">
                  This service is for personal, non-commercial listening only. Automated scraping, commercial rebroadcasting, or extraction is not permitted.
                </p>
              </div>

              <div className="space-y-1">
                <h3 className="text-sm font-bold font-serif text-amber-100">
                  2. As-Is Availability
                </h3>
                <p className="text-white/70">
                  The service is provided on an "as is" basis without warranty. Broadcast availability depends on third-party network providers.
                </p>
              </div>
            </div>
          )}

        </div>

        {/* Modal Footer */}
        <div className="p-3 sm:p-4 bg-zinc-900/80 border-t border-white/10 flex items-center justify-between text-xs text-white/60 shrink-0">
          <div className="flex items-center gap-2">
            <ShieldCheck className="w-4 h-4 text-emerald-400" />
            <span className="font-mono text-[11px]">100% Ad-Free Non-Profit Radio</span>
          </div>
          <button
            onClick={onClose}
            className="px-4 py-1.5 rounded-xl bg-amber-500/20 hover:bg-amber-500/30 text-amber-300 border border-amber-400/40 text-xs font-medium transition-colors cursor-pointer"
          >
            Close
          </button>
        </div>

      </div>
    </div>
  );
});

LegalModal.displayName = 'LegalModal';
