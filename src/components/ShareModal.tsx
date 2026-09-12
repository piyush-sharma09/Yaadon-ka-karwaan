import React, { useState, useEffect, useCallback, useMemo } from 'react';
import { 
  X, 
  Share2, 
  Copy, 
  Check, 
  Radio, 
  Music2, 
  Sparkles, 
  QrCode, 
  Disc3,
  ExternalLink,
  HeartHandshake
} from 'lucide-react';
import { musicBrain } from '../services/MusicBrain';
import { 
  WhatsAppLogo, 
  InstagramLogo, 
  XTwitterLogo, 
  TelegramLogo, 
  YouTubeLogo, 
  SpotifyLogo 
} from './BrandIcons';
import { getPublicOrigin } from '../config/siteConfig';

interface ShareModalProps {
  isOpen: boolean;
  onClose: () => void;
}

export const ShareModal: React.FC<ShareModalProps> = React.memo(({ isOpen, onClose }) => {
  const [copiedType, setCopiedType] = useState<'link' | 'snippet' | null>(null);
  const [activeTab, setActiveTab] = useState<'invite' | 'song' | 'dedicate' | 'qrcode'>('invite');
  const [customRecipient, setCustomRecipient] = useState<string>('');
  const [currentTrack, setCurrentTrack] = useState(() => musicBrain.getState().currentTrack);
  const [posterLoaded, setPosterLoaded] = useState<boolean>(true);

  useEffect(() => {
    const unsubscribe = musicBrain.subscribe((s) => {
      setCurrentTrack(s.currentTrack);
    });
    return () => unsubscribe();
  }, []);

  // ESC to close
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

  const siteUrl = useMemo(() => {
    return getPublicOrigin();
  }, []);

  const songTitle = currentTrack?.title || 'Evergreen Golden Classic';
  const songArtist = currentTrack?.artist || 'Legendary Bollywood Voices';
  const songAlbum = currentTrack?.album ? ` (Film: ${currentTrack.album})` : '';

  // Heartfelt messages
  const inviteMessage = useMemo(() => {
    return `🎙️ Found something really beautiful...\n\nIf you love classic Hindi songs, this is worth opening once. ❤️\n\nयादों का कारवाँ isn't just a music website — it's a nostalgic journey through Bollywood eras (1950s–2000s).\n\nWhat you'll find:\n\n✨ Era Safar — travel decade by decade through 6 golden eras.\n🎵 Timeless classics from Lata, Kishore, Rafi, Mukesh, Asha, Sonu, KK, and many more.\n🌆 Beautiful hand-painted nostalgic themes that change the entire vibe.\n📻 A retro music player made for pure nostalgia.\n\nTrust me, headphones laga ke open karna. 🎧\n\n👇 Visit the link below and experience it yourself.\n${siteUrl}`;
  }, [siteUrl]);

  const songMessage = useMemo(() => {
    return `🎶 *सदाबहार नग़मा:* "${songTitle}" — ${songArtist}${songAlbum}\n\n📻 यादों का कारवाँ रेट्रो रेडियो पर लाइव बज रहा है। सुनिए और पुरानी यादों में खो जाइए!\n\n🎧 यहाँ सुनें: ${siteUrl}`;
  }, [songTitle, songArtist, songAlbum, siteUrl]);

  const dedicationMessage = useMemo(() => {
    const toWhom = customRecipient.trim() ? ` *खास ${customRecipient.trim()} के लिए:* ` : ' ';
    return `💌 *सदाबहार नज़राना — दिल से दिल तक*${toWhom}\n\n"${songTitle}" — ${songArtist}${songAlbum}\n\n📻 यादों का कारवाँ रेट्रो रेडियो से आपके लिए एक प्यारा सा गीत।\n🎧 अभी सुनें: ${siteUrl}`;
  }, [customRecipient, songTitle, songArtist, songAlbum, siteUrl]);

  const currentMessage = useMemo(() => {
    if (activeTab === 'song') return songMessage;
    if (activeTab === 'dedicate') return dedicationMessage;
    return inviteMessage;
  }, [activeTab, songMessage, dedicationMessage, inviteMessage]);

  // Copy to clipboard
  const handleCopyLink = useCallback(() => {
    if (navigator.clipboard) {
      navigator.clipboard.writeText(siteUrl).then(() => {
        setCopiedType('link');
        setTimeout(() => setCopiedType(null), 2500);
      });
    }
  }, [siteUrl]);

  const handleCopySnippet = useCallback(() => {
    if (navigator.clipboard) {
      navigator.clipboard.writeText(currentMessage).then(() => {
        setCopiedType('snippet');
        setTimeout(() => setCopiedType(null), 2500);
      });
    }
  }, [currentMessage]);

  // Native Web Share API with Poster Image Attachment support
  const handleNativeShare = useCallback(async () => {
    if (typeof navigator !== 'undefined' && navigator.share) {
      try {
        let posterFile: File | null = null;
        try {
          const res = await fetch('/poster.png');
          if (res.ok) {
            const blob = await res.blob();
            if (blob && blob.size > 0) {
              posterFile = new File([blob], 'yaadon-ka-karwaan-poster.png', { type: 'image/png' });
            }
          }
        } catch {
          // fallback without file
        }

        const shareData: ShareData = {
          title: 'यादों का कारवाँ — Evergreen Retro Hindi Radio',
          text: currentMessage,
          url: siteUrl,
        };

        if (posterFile && navigator.canShare && navigator.canShare({ files: [posterFile] })) {
          shareData.files = [posterFile];
        }

        await navigator.share(shareData);
        return;
      } catch (err) {
        // User cancelled or share failed
      }
    }
    handleCopySnippet();
  }, [currentMessage, siteUrl, handleCopySnippet]);

  // Direct Social Share URLs
  const handleWhatsAppShare = useCallback(async () => {
    // Attempt native share with attached poster image first if available on mobile
    if (typeof navigator !== 'undefined' && navigator.share) {
      try {
        let posterFile: File | null = null;
        try {
          const res = await fetch('/poster.png');
          if (res.ok) {
            const blob = await res.blob();
            if (blob && blob.size > 0) {
              posterFile = new File([blob], 'yaadon-ka-karwaan-poster.png', { type: 'image/png' });
            }
          }
        } catch {
          // safe fallback
        }

        const shareData: ShareData = {
          title: 'यादों का कारवाँ — Evergreen Retro Hindi Radio',
          text: currentMessage,
          url: siteUrl,
        };

        if (posterFile && navigator.canShare && navigator.canShare({ files: [posterFile] })) {
          shareData.files = [posterFile];
          await navigator.share(shareData);
          return;
        }
      } catch {
        // continue to direct web link
      }
    }

    const url = `https://api.whatsapp.com/send?text=${encodeURIComponent(currentMessage)}`;
    window.open(url, '_blank', 'noopener,noreferrer');
  }, [currentMessage, siteUrl]);

  const handleTelegramShare = useCallback(() => {
    const url = `https://t.me/share/url?url=${encodeURIComponent(siteUrl)}&text=${encodeURIComponent(currentMessage)}`;
    window.open(url, '_blank', 'noopener,noreferrer');
  }, [siteUrl, currentMessage]);

  const handleInstagramShare = useCallback(() => {
    if (navigator.clipboard) {
      navigator.clipboard.writeText(currentMessage).then(() => {
        setCopiedType('snippet');
        setTimeout(() => setCopiedType(null), 2500);
      });
    }
    window.open('https://www.instagram.com/', '_blank', 'noopener,noreferrer');
  }, [currentMessage]);

  const handleTwitterShare = useCallback(() => {
    const tweet = activeTab === 'song'
      ? `📻 सुनिए सदाबहार नग़मा: "${songTitle}" — ${songArtist} on @YaadonKaKarwaan! 100% ad-free vintage Bollywood nostalgia:`
      : `📻 यादों का कारवाँ — 1950s to 1990s Golden Bollywood Classics on @YaadonKaKarwaan. 100% ad-free retro Hindi radio:`;
    const url = `https://twitter.com/intent/tweet?text=${encodeURIComponent(tweet)}&url=${encodeURIComponent(siteUrl)}`;
    window.open(url, '_blank', 'noopener,noreferrer');
  }, [activeTab, songTitle, songArtist, siteUrl]);

  if (!isOpen) return null;

  return (
    <div 
      role="dialog"
      aria-modal="true"
      aria-labelledby="share-modal-title"
      className="fixed inset-0 z-50 flex items-center justify-center p-3 sm:p-5 bg-black/85 backdrop-blur-md animate-in fade-in duration-200 select-none"
      style={{
        paddingTop: 'max(0.75rem, env(safe-area-inset-top, 0px))',
        paddingBottom: 'max(0.75rem, env(safe-area-inset-bottom, 0px))',
        paddingLeft: 'max(0.75rem, env(safe-area-inset-left, 0px))',
        paddingRight: 'max(0.75rem, env(safe-area-inset-right, 0px))',
      }}
      onClick={onClose}
    >
      <div 
        className="relative w-full max-w-xl bg-zinc-950 border border-amber-500/35 rounded-3xl p-5 sm:p-7 text-white shadow-[0_25px_80px_rgba(0,0,0,0.95)] flex flex-col overflow-hidden backdrop-blur-2xl ring-1 ring-amber-400/20 max-h-[92vh] overflow-y-auto custom-scrollbar"
        onClick={(e) => e.stopPropagation()}
      >
        {/* Soft Gold Glow Header Accent */}
        <div className="absolute top-0 left-1/4 right-1/4 h-[1px] bg-gradient-to-r from-transparent via-amber-400/80 to-transparent pointer-events-none" />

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
                सदाबहार गीतों की मिठास अपनों के साथ साझा करें
              </p>
            </div>
          </div>

          <button
            onClick={onClose}
            aria-label="Close Share Modal"
            className="p-2 rounded-full bg-white/10 hover:bg-white/20 text-white/80 hover:text-white transition-colors cursor-pointer"
          >
            <X className="w-5 h-5" />
          </button>
        </div>

        {/* POSTER PREVIEW BANNER */}
        <div className="mt-4 rounded-2xl overflow-hidden border border-amber-400/30 bg-zinc-900/90 relative shadow-lg">
          <div className="w-full h-32 sm:h-36 relative overflow-hidden bg-black flex items-center justify-center">
            <img
              src={posterLoaded ? '/poster.webp' : '/appicon-256.webp'}
              alt="Yaadon Ka Karwaan Poster"
              width={941}
              height={1672}
              loading="lazy"
              decoding="async"
              className={`w-full h-full object-cover transition-opacity ${posterLoaded ? 'opacity-90' : 'opacity-40 max-w-[90px] max-h-[90px] object-contain'}`}
              referrerPolicy="no-referrer"
              onError={() => {
                if (posterLoaded) {
                  setPosterLoaded(false);
                }
              }}
            />
            {/* Ambient Gradient on Poster */}
            <div className="absolute inset-0 bg-gradient-to-t from-zinc-950 via-zinc-950/40 to-transparent" />
            
            <div className="absolute bottom-2.5 left-3.5 right-3.5 flex items-center justify-between">
              <div>
                <span className="text-[10px] font-mono font-bold px-2 py-0.5 rounded bg-amber-500/80 text-zinc-950 uppercase tracking-wider">
                  Official Radio
                </span>
                <h3 className="text-sm sm:text-base font-bold font-serif text-amber-100 drop-shadow-md mt-0.5">
                  यादों का कारवाँ • 1950s to 1990s
                </h3>
              </div>
              <span className="text-[11px] font-mono text-amber-300/90 bg-black/60 px-2 py-0.5 rounded-md backdrop-blur-md border border-white/15 hidden xs:inline-block">
                100% Free &amp; Ad-Free
              </span>
            </div>
          </div>
        </div>

        {/* Navigation Tabs (Invite / Now Playing / Dedicate / QR Code) */}
        <div className="grid grid-cols-2 sm:grid-cols-4 gap-1 p-1 bg-zinc-900 rounded-2xl border border-white/10 mt-4 mb-4">
          <button
            type="button"
            onClick={() => setActiveTab('invite')}
            className={`py-2 px-2 rounded-xl text-xs font-semibold font-serif transition-all flex items-center justify-center gap-1.5 cursor-pointer ${
              activeTab === 'invite'
                ? 'bg-amber-400 text-zinc-950 shadow-md'
                : 'text-white/70 hover:text-white hover:bg-white/5'
            }`}
          >
            <Radio className="w-3.5 h-3.5" />
            <span>Invite</span>
          </button>

          <button
            type="button"
            onClick={() => setActiveTab('song')}
            className={`py-2 px-2 rounded-xl text-xs font-semibold font-serif transition-all flex items-center justify-center gap-1.5 cursor-pointer ${
              activeTab === 'song'
                ? 'bg-amber-400 text-zinc-950 shadow-md'
                : 'text-white/70 hover:text-white hover:bg-white/5'
            }`}
          >
            <Music2 className="w-3.5 h-3.5" />
            <span>Now Playing</span>
          </button>

          <button
            type="button"
            onClick={() => setActiveTab('dedicate')}
            className={`py-2 px-2 rounded-xl text-xs font-semibold font-serif transition-all flex items-center justify-center gap-1.5 cursor-pointer ${
              activeTab === 'dedicate'
                ? 'bg-amber-400 text-zinc-950 shadow-md'
                : 'text-white/70 hover:text-white hover:bg-white/5'
            }`}
          >
            <HeartHandshake className="w-3.5 h-3.5" />
            <span>Dedicate</span>
          </button>

          <button
            type="button"
            onClick={() => setActiveTab('qrcode')}
            className={`py-2 px-2 rounded-xl text-xs font-semibold font-serif transition-all flex items-center justify-center gap-1.5 cursor-pointer ${
              activeTab === 'qrcode'
                ? 'bg-amber-400 text-zinc-950 shadow-md'
                : 'text-white/70 hover:text-white hover:bg-white/5'
            }`}
          >
            <QrCode className="w-3.5 h-3.5" />
            <span>QR Code</span>
          </button>
        </div>

        {/* TAB 1: INVITE FRIENDS */}
        {activeTab === 'invite' && (
          <div className="space-y-3">
            <div className="p-4 rounded-2xl bg-gradient-to-br from-amber-950/40 via-zinc-900 to-black border border-amber-500/30">
              <p className="text-xs sm:text-sm text-stone-200 font-serif leading-relaxed whitespace-pre-line">
                {inviteMessage}
              </p>
            </div>
          </div>
        )}

        {/* TAB 2: NOW PLAYING TRACK SHARE */}
        {activeTab === 'song' && (
          <div className="space-y-3">
            <div className="p-4 rounded-2xl bg-gradient-to-br from-amber-950/50 via-zinc-900 to-zinc-950 border border-amber-400/40 shadow-lg">
              <div className="flex items-center gap-3">
                <div className="w-11 h-11 rounded-full bg-black/80 border border-amber-400/60 flex items-center justify-center text-amber-300 shrink-0 shadow-md">
                  <Disc3 className="w-6 h-6 animate-spin" />
                </div>
                <div className="min-w-0 flex-1">
                  <div className="text-[10px] uppercase font-mono font-bold text-amber-300/80">
                    Live Classic
                  </div>
                  <h3 className="text-sm sm:text-base font-bold text-amber-100 font-serif truncate">
                    {songTitle}
                  </h3>
                  <p className="text-xs text-white/75 truncate font-sans">
                    {songArtist} {songAlbum}
                  </p>
                </div>
              </div>
            </div>
            <p className="text-xs text-stone-300 font-serif leading-relaxed px-1">
              {songMessage}
            </p>
          </div>
        )}

        {/* TAB 3: DEDICATE SONG */}
        {activeTab === 'dedicate' && (
          <div className="space-y-3">
            <div>
              <label className="block text-xs font-semibold text-amber-200 font-serif mb-1.5">
                Recipient Name / रिश्तेदार या मित्र का नाम:
              </label>
              <input
                type="text"
                maxLength={35}
                value={customRecipient}
                onChange={(e) => setCustomRecipient(e.target.value)}
                placeholder="e.g. मम्मी-पापा, दादी माँ, प्रिय मित्र..."
                className="w-full px-3.5 py-2.5 rounded-xl bg-zinc-900 border border-white/20 focus:border-amber-400 focus:outline-none text-white text-xs sm:text-sm font-sans placeholder-white/35 transition-colors"
              />
            </div>
            <div className="p-3.5 rounded-2xl bg-amber-950/30 border border-amber-400/30 text-xs sm:text-sm text-stone-200 font-serif whitespace-pre-line leading-relaxed">
              {dedicationMessage}
            </div>
          </div>
        )}

        {/* TAB 4: QR CODE SHARE */}
        {activeTab === 'qrcode' && (
          <div className="flex flex-col items-center justify-center p-4 rounded-2xl bg-zinc-900 border border-amber-500/25 text-center space-y-3">
            <div className="p-3 bg-white rounded-2xl shadow-xl">
              <img
                src={`https://api.qrserver.com/v1/create-qr-code/?size=180x180&data=${encodeURIComponent(siteUrl)}&bgcolor=ffffff&color=09090b&margin=4`}
                alt="Scan to Listen on Mobile"
                width={160}
                height={160}
                loading="lazy"
                decoding="async"
                className="w-36 h-36 sm:w-40 sm:h-40 object-contain rounded-lg"
              />
            </div>
            <div className="space-y-1">
              <p className="text-xs font-bold text-amber-200 font-serif">
                Scan with any Phone Camera to Listen Instantly
              </p>
              <p className="text-[11px] text-white/60 font-sans">
                Works effortlessly on Android, iPhone, iPad &amp; Smart TV
              </p>
            </div>
          </div>
        )}

        {/* 1-TAP SOCIAL SHARING GRID */}
        <div className="mt-5 space-y-2.5">
          <div className="flex items-center justify-between text-[11px] font-semibold text-amber-300/80 uppercase tracking-wider font-mono">
            <span>Direct 1-Tap Share</span>
            {navigator.share && (
              <button
                onClick={handleNativeShare}
                className="text-[10px] text-amber-300 underline lowercase font-sans cursor-pointer hover:text-amber-200"
              >
                open app picker
              </button>
            )}
          </div>

          <div className="grid grid-cols-2 sm:grid-cols-4 gap-2">
            {/* WhatsApp */}
            <button
              type="button"
              onClick={handleWhatsAppShare}
              className="p-3 rounded-2xl bg-[#25D366]/15 hover:bg-[#25D366]/25 border border-[#25D366]/30 text-white font-medium text-xs flex flex-col items-center justify-center gap-1.5 transition-all active:scale-95 cursor-pointer shadow-sm group"
            >
              <WhatsAppLogo className="w-5 h-5 transition-transform group-hover:scale-110" />
              <span className="font-semibold text-emerald-100">WhatsApp</span>
            </button>

            {/* Telegram */}
            <button
              type="button"
              onClick={handleTelegramShare}
              className="p-3 rounded-2xl bg-[#229ED9]/15 hover:bg-[#229ED9]/25 border border-[#229ED9]/30 text-white font-medium text-xs flex flex-col items-center justify-center gap-1.5 transition-all active:scale-95 cursor-pointer shadow-sm group"
            >
              <TelegramLogo className="w-5 h-5 transition-transform group-hover:scale-110" />
              <span className="font-semibold text-sky-100">Telegram</span>
            </button>

            {/* X / Twitter */}
            <button
              type="button"
              onClick={handleTwitterShare}
              className="p-3 rounded-2xl bg-white/10 hover:bg-white/15 border border-white/20 text-white font-medium text-xs flex flex-col items-center justify-center gap-1.5 transition-all active:scale-95 cursor-pointer shadow-sm group"
            >
              <XTwitterLogo className="w-4 h-4 fill-white transition-transform group-hover:scale-110" />
              <span className="font-semibold text-white">X / Twitter</span>
            </button>

            {/* Instagram */}
            <button
              type="button"
              onClick={handleInstagramShare}
              className="p-3 rounded-2xl bg-gradient-to-br from-purple-600/15 via-pink-600/15 to-orange-500/15 hover:from-purple-600/25 hover:via-pink-600/25 hover:to-orange-500/25 border border-pink-500/30 text-white font-medium text-xs flex flex-col items-center justify-center gap-1.5 transition-all active:scale-95 cursor-pointer shadow-sm group"
            >
              <InstagramLogo className="w-5 h-5 transition-transform group-hover:scale-110" />
              <span className="font-semibold text-pink-100">Instagram</span>
            </button>
          </div>
        </div>

        {/* COMPANION STREAMING DESTINATIONS (YouTube Music & Spotify) */}
        <div className="mt-4 space-y-2">
          <div className="text-[11px] font-semibold text-amber-300/80 uppercase tracking-wider font-mono">
            Listen &amp; Discover On
          </div>

          <div className="grid grid-cols-1 sm:grid-cols-2 gap-2">
            {/* YouTube Music */}
            <a
              href={`https://music.youtube.com/search?q=${encodeURIComponent(songTitle + ' ' + songArtist)}`}
              target="_blank"
              rel="noopener noreferrer"
              className="p-2.5 rounded-xl bg-red-600/15 hover:bg-red-600/25 border border-red-500/30 flex items-center justify-between text-xs text-white transition-all group"
            >
              <div className="flex items-center gap-2.5 min-w-0">
                <YouTubeLogo className="w-5 h-5 shrink-0" />
                <div className="truncate text-left">
                  <p className="font-bold text-red-200">YouTube Music</p>
                  <p className="text-[11px] text-white/70 truncate">Search current classic</p>
                </div>
              </div>
              <ExternalLink className="w-3.5 h-3.5 text-white/50 group-hover:text-white shrink-0" />
            </a>

            {/* Spotify */}
            <a
              href={`https://open.spotify.com/search/${encodeURIComponent(songTitle + ' ' + songArtist)}`}
              target="_blank"
              rel="noopener noreferrer"
              className="p-2.5 rounded-xl bg-[#1DB954]/15 hover:bg-[#1DB954]/25 border border-[#1DB954]/30 flex items-center justify-between text-xs text-white transition-all group"
            >
              <div className="flex items-center gap-2.5 min-w-0">
                <SpotifyLogo className="w-5 h-5 shrink-0" />
                <div className="truncate text-left">
                  <p className="font-bold text-emerald-200">Spotify</p>
                  <p className="text-[11px] text-white/70 truncate">Search on Spotify</p>
                </div>
              </div>
              <ExternalLink className="w-3.5 h-3.5 text-white/50 group-hover:text-white shrink-0" />
            </a>
          </div>
        </div>

        {/* COPY ACTIONS BAR */}
        <div className="mt-4 pt-3.5 border-t border-white/10 flex flex-col sm:flex-row items-center gap-2.5">
          {/* Copy Direct Link */}
          <button
            type="button"
            onClick={handleCopyLink}
            className="w-full sm:flex-1 py-2.5 px-3.5 rounded-xl bg-white/10 hover:bg-white/15 border border-white/15 text-xs text-white/90 font-medium transition-all flex items-center justify-center gap-2 cursor-pointer active:scale-95"
          >
            {copiedType === 'link' ? (
              <>
                <Check className="w-4 h-4 text-emerald-400" />
                <span className="text-emerald-300 font-bold">Link Copied!</span>
              </>
            ) : (
              <>
                <Copy className="w-4 h-4 text-amber-300" />
                <span>Copy Website Link</span>
              </>
            )}
          </button>

          {/* Copy Full Message Snippet */}
          <button
            type="button"
            onClick={handleCopySnippet}
            className="w-full sm:flex-1 py-2.5 px-3.5 rounded-xl bg-gradient-to-r from-amber-400 to-amber-500 hover:from-amber-300 hover:to-amber-400 text-zinc-950 font-bold font-serif text-xs shadow-md transition-all flex items-center justify-center gap-2 cursor-pointer active:scale-95"
          >
            {copiedType === 'snippet' ? (
              <>
                <Check className="w-4 h-4 text-zinc-950" />
                <span>Message Copied!</span>
              </>
            ) : (
              <>
                <Sparkles className="w-4 h-4 text-zinc-950" />
                <span>Copy Share Message</span>
              </>
            )}
          </button>
        </div>

      </div>
    </div>
  );
});

ShareModal.displayName = 'ShareModal';
