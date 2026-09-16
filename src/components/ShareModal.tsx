import React, { useState, useEffect, useCallback } from 'react';
import { 
  X, 
  Share2, 
  Copy, 
  Check, 
  ExternalLink,
  Sparkles
} from 'lucide-react';
import { Logo } from './Logo';
import { 
  WhatsAppLogo, 
  InstagramLogo, 
  XTwitterLogo, 
  TelegramLogo 
} from './BrandIcons';
import { SHARE_DATA } from '../utils/shareUtils';

interface ShareModalProps {
  isOpen: boolean;
  onClose: () => void;
}

export const ShareModal: React.FC<ShareModalProps> = React.memo(({ isOpen, onClose }) => {
  const [toastMessage, setToastMessage] = useState<string | null>(null);

  // Close on ESC key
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

  const showToast = useCallback((msg: string) => {
    setToastMessage(msg);
    setTimeout(() => {
      setToastMessage(null);
    }, 2800);
  }, []);

  const formattedShareMessage = `${SHARE_DATA.text}\n\n${SHARE_DATA.url}`;

  // Copy formatted message to clipboard
  const handleCopyMessage = useCallback(() => {
    if (navigator.clipboard && navigator.clipboard.writeText) {
      navigator.clipboard.writeText(formattedShareMessage).then(() => {
        showToast('Message copied to clipboard.');
      }).catch(() => {
        fallbackCopy(formattedShareMessage);
      });
    } else {
      fallbackCopy(formattedShareMessage);
    }
  }, [formattedShareMessage, showToast]);

  // Copy link to clipboard
  const handleCopyLink = useCallback(() => {
    if (navigator.clipboard && navigator.clipboard.writeText) {
      navigator.clipboard.writeText(SHARE_DATA.url).then(() => {
        showToast('Link copied to clipboard.');
      }).catch(() => {
        fallbackCopy(SHARE_DATA.url);
      });
    } else {
      fallbackCopy(SHARE_DATA.url);
    }
  }, [showToast]);

  const fallbackCopy = (text: string) => {
    try {
      const input = document.createElement('textarea');
      input.value = text;
      input.style.position = 'fixed';
      input.style.opacity = '0';
      document.body.appendChild(input);
      input.focus();
      input.select();
      document.execCommand('copy');
      document.body.removeChild(input);
      showToast('Copied to clipboard.');
    } catch {
      // Ignore
    }
  };

  // WhatsApp share
  const handleWhatsAppShare = useCallback(() => {
    const url = `https://api.whatsapp.com/send?text=${encodeURIComponent(formattedShareMessage)}`;
    window.open(url, '_blank', 'noopener,noreferrer');
  }, [formattedShareMessage]);

  // Telegram share
  const handleTelegramShare = useCallback(() => {
    const url = `https://t.me/share/url?url=${encodeURIComponent(SHARE_DATA.url)}&text=${encodeURIComponent(SHARE_DATA.text)}`;
    window.open(url, '_blank', 'noopener,noreferrer');
  }, []);

  // X (Twitter) share
  const handleTwitterShare = useCallback(() => {
    const tweetText = `🎙️ Yaadon Ka Karwaan — 570+ timeless Hindi songs across 6 golden eras (1950s–2000s). Relive nostalgic memories:`;
    const url = `https://twitter.com/intent/tweet?text=${encodeURIComponent(tweetText)}&url=${encodeURIComponent(SHARE_DATA.url)}`;
    window.open(url, '_blank', 'noopener,noreferrer');
  }, []);

  // Instagram share
  const handleInstagramShare = useCallback(() => {
    if (navigator.clipboard && navigator.clipboard.writeText) {
      navigator.clipboard.writeText(formattedShareMessage).then(() => {
        showToast('Copied to clipboard.');
      }).catch(() => {
        fallbackCopy(formattedShareMessage);
      });
    } else {
      fallbackCopy(formattedShareMessage);
    }
    window.open('https://www.instagram.com/', '_blank', 'noopener,noreferrer');
  }, [formattedShareMessage, showToast]);

  if (!isOpen) return null;

  return (
    <div 
      role="dialog"
      aria-modal="true"
      aria-labelledby="share-modal-title"
      className="fixed inset-0 z-50 flex items-end sm:items-center justify-center p-0 sm:p-4 bg-black/80 backdrop-blur-md animate-in fade-in duration-200 select-none"
      onClick={onClose}
    >
      {/* Toast Notification */}
      {toastMessage && (
        <div 
          role="status" 
          aria-live="polite"
          className="fixed top-5 left-1/2 -translate-x-1/2 z-60 px-4 py-2 rounded-full bg-amber-400 text-zinc-950 font-bold text-xs sm:text-sm shadow-2xl flex items-center gap-2 animate-in fade-in slide-in-from-top-3 duration-200"
        >
          <Check className="w-4 h-4 stroke-[3]" />
          <span>{toastMessage}</span>
        </div>
      )}

      {/* Smooth Bottom-Sheet on Mobile / Centered Modal on Desktop */}
      <div 
        className="relative w-full max-w-lg bg-zinc-950 border border-amber-500/30 rounded-t-3xl sm:rounded-3xl p-5 sm:p-7 text-white shadow-[0_25px_80px_rgba(0,0,0,0.95)] flex flex-col overflow-hidden backdrop-blur-2xl ring-1 ring-amber-400/20 max-h-[88vh] overflow-y-auto custom-scrollbar animate-in slide-in-from-bottom-5 sm:zoom-in-95 duration-200"
        onClick={(e) => e.stopPropagation()}
      >
        {/* Soft Golden Header Accent */}
        <div className="absolute top-0 left-1/4 right-1/4 h-[1px] bg-gradient-to-r from-transparent via-amber-400/80 to-transparent pointer-events-none" />

        {/* Mobile Pull Handle Indicator */}
        <div className="w-12 h-1.5 bg-white/20 rounded-full mx-auto mb-3 sm:hidden" />

        {/* Modal Top Header */}
        <div className="flex items-center justify-between pb-3.5 border-b border-white/10 shrink-0">
          <div className="flex items-center gap-3">
            <div className="w-10 h-10 rounded-2xl bg-gradient-to-br from-amber-400 to-amber-600 border border-amber-300 flex items-center justify-center text-zinc-950 shadow-md">
              <Share2 className="w-5 h-5 stroke-[2.5]" />
            </div>
            <div>
              <h2 id="share-modal-title" className="text-base sm:text-lg font-bold font-serif text-amber-100 tracking-wide">
                Share Yaadon Ka Karwaan
              </h2>
              <p className="text-xs text-amber-300/80 font-serif italic">
                Relive golden retro Bollywood memories with friends
              </p>
            </div>
          </div>

          <button
            onClick={onClose}
            aria-label="Close Share Modal"
            className="p-2 rounded-full bg-white/10 hover:bg-white/20 text-white/80 hover:text-white transition-colors cursor-pointer active:scale-95"
          >
            <X className="w-5 h-5" />
          </button>
        </div>

        {/* Visual Social Preview Artwork Card */}
        <div className="mt-4 rounded-2xl border border-white/10 overflow-hidden bg-zinc-900 shadow-md">
          <img 
            src="/og/yaadon-ka-karwaan-og.png" 
            alt="Yaadon Ka Karwaan (यादों का कारवाँ) — Retro Bollywood Radio Social Preview Artwork" 
            width="1200" 
            height="630" 
            className="w-full h-auto aspect-[1200/630] object-cover" 
            loading="lazy" 
          />
        </div>

        {/* Branding & Description Card */}
        <div className="mt-3 p-4 rounded-2xl bg-gradient-to-b from-zinc-900/90 to-zinc-900/60 border border-white/10 flex flex-col items-center text-center gap-2.5 shadow-inner">
          <p className="text-xs sm:text-sm text-zinc-300 font-sans leading-relaxed max-w-sm whitespace-pre-line">
            {SHARE_DATA.text}
          </p>

          <div className="px-3 py-1 rounded-full bg-black/50 border border-amber-400/30 text-amber-300 font-mono text-xs select-all">
            {SHARE_DATA.url}
          </div>
        </div>

        {/* Primary Actions: Copy Message & Copy Link */}
        <div className="mt-4 grid grid-cols-1 sm:grid-cols-2 gap-2.5">
          <button
            type="button"
            onClick={handleCopyMessage}
            className="py-3 px-4 rounded-xl bg-gradient-to-r from-amber-400 via-amber-500 to-amber-600 hover:from-amber-300 hover:to-amber-500 text-zinc-950 font-bold text-xs sm:text-sm flex items-center justify-center gap-2 transition-all shadow-[0_4px_20px_rgba(245,158,11,0.25)] hover:scale-[1.01] active:scale-[0.99] border border-amber-300/50 cursor-pointer"
          >
            <Copy className="w-4 h-4" />
            <span>Copy Message</span>
          </button>

          <button
            type="button"
            onClick={handleCopyLink}
            className="py-3 px-4 rounded-xl bg-zinc-800 hover:bg-zinc-700 text-amber-300 hover:text-white font-bold text-xs sm:text-sm flex items-center justify-center gap-2 transition-all border border-amber-400/30 hover:border-amber-400/60 cursor-pointer active:scale-95"
          >
            <ExternalLink className="w-4 h-4" />
            <span>Copy Link</span>
          </button>
        </div>

        {/* Social Share Buttons Grid */}
        <div className="mt-4 grid grid-cols-2 gap-2.5">
          {/* WhatsApp */}
          <button
            type="button"
            onClick={handleWhatsAppShare}
            className="p-3 rounded-xl bg-[#25D366]/15 hover:bg-[#25D366]/25 border border-[#25D366]/30 text-[#25D366] flex items-center justify-center gap-2 text-xs font-semibold transition-all cursor-pointer active:scale-95 group"
          >
            <WhatsAppLogo className="w-4.5 h-4.5 transition-transform group-hover:scale-110" />
            <span>WhatsApp</span>
          </button>

          {/* Telegram */}
          <button
            type="button"
            onClick={handleTelegramShare}
            className="p-3 rounded-xl bg-[#229ED9]/15 hover:bg-[#229ED9]/25 border border-[#229ED9]/30 text-[#229ED9] flex items-center justify-center gap-2 text-xs font-semibold transition-all cursor-pointer active:scale-95 group"
          >
            <TelegramLogo className="w-4.5 h-4.5 transition-transform group-hover:scale-110" />
            <span>Telegram</span>
          </button>

          {/* X / Twitter */}
          <button
            type="button"
            onClick={handleTwitterShare}
            className="p-3 rounded-xl bg-white/10 hover:bg-white/15 border border-white/20 text-white flex items-center justify-center gap-2 text-xs font-semibold transition-all cursor-pointer active:scale-95 group"
          >
            <XTwitterLogo className="w-4.5 h-4.5 transition-transform group-hover:scale-110" />
            <span>X (Twitter)</span>
          </button>

          {/* Instagram Copy */}
          <button
            type="button"
            onClick={handleInstagramShare}
            className="p-3 rounded-xl bg-gradient-to-r from-pink-500/15 via-purple-500/15 to-amber-500/15 hover:from-pink-500/25 hover:to-amber-500/25 border border-pink-500/30 text-pink-300 flex items-center justify-center gap-2 text-xs font-semibold transition-all cursor-pointer active:scale-95 group"
          >
            <InstagramLogo className="w-4.5 h-4.5 transition-transform group-hover:scale-110" />
            <span>Instagram Copy</span>
          </button>
        </div>

        {/* Bottom Helper Note */}
        <p className="mt-4 text-center text-[11px] text-white/50 flex items-center justify-center gap-1.5 font-sans">
          <Sparkles className="w-3 h-3 text-amber-400/70" />
          <span>Zero ads • 100% free retro web radio</span>
        </p>
      </div>
    </div>
  );
});

ShareModal.displayName = 'ShareModal';
export default ShareModal;
