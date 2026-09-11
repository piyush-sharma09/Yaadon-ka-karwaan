import React from 'react';
import { WifiOff, X, Heart, AlertTriangle, Sparkles, CheckCircle2, Music2 } from 'lucide-react';

interface NetworkSnackbarProps {
  message: string | null;
  onDismiss: () => void;
}

export const NetworkSnackbar: React.FC<NetworkSnackbarProps> = React.memo(({ message, onDismiss }) => {
  if (!message) return null;

  // Determine notice type based on content
  const isReturnWelcome = message.toLowerCase().includes('lost connection') || message.toLowerCase().includes('welcome back');
  const isThemeSwitch = !isReturnWelcome && (message.toLowerCase().includes('theme') || message.toLowerCase().includes('switched to'));
  const isFavAdded = !isReturnWelcome && !isThemeSwitch && (message.toLowerCase().includes('added to favorites') || message.includes('❤️') || message.toLowerCase().includes('added "'));
  const isFavRemoved = !isReturnWelcome && !isThemeSwitch && message.toLowerCase().includes('removed from favorites');
  const isInternetError = !isReturnWelcome && !isThemeSwitch && (message.toLowerCase().includes('network') || message.toLowerCase().includes('internet') || message.toLowerCase().includes('offline') || message.toLowerCase().includes('connection') || message.toLowerCase().includes('wifi'));
  const isError = !isReturnWelcome && !isThemeSwitch && (message.toLowerCase().includes('error') || message.toLowerCase().includes('failed') || message.toLowerCase().includes('unavailable') || message.toLowerCase().includes('cannot'));

  return (
    <div
      id="top-network-snackbar"
      className="fixed top-4 sm:top-6 left-1/2 -translate-x-1/2 z-50 w-[92%] sm:w-auto max-w-lg pointer-events-auto select-none animate-in fade-in slide-in-from-top-4 duration-300"
    >
      <div 
        className={`flex items-center justify-between gap-3 px-4 py-3 bg-zinc-950/90 backdrop-blur-xl rounded-2xl shadow-[0_15px_35px_rgba(0,0,0,0.85)] border transition-all ${
          isReturnWelcome
            ? 'border-amber-400 text-amber-100 shadow-[0_0_24px_rgba(245,158,11,0.35)] ring-1 ring-amber-400/40'
            : isThemeSwitch
            ? 'border-amber-400/70 text-amber-100 shadow-[0_0_20px_rgba(245,158,11,0.3)] ring-1 ring-amber-400/30'
            : isFavAdded
            ? 'border-amber-400/80 text-amber-100 shadow-[0_0_25px_rgba(245,158,11,0.35)] ring-1 ring-amber-400/40'
            : isFavRemoved
            ? 'border-zinc-700 text-zinc-300'
            : isInternetError
            ? 'border-amber-500/60 text-amber-200 shadow-[0_0_20px_rgba(245,158,11,0.25)]'
            : isError
            ? 'border-rose-500/70 text-rose-200 shadow-[0_0_20px_rgba(244,63,94,0.3)]'
            : 'border-amber-500/40 text-amber-200'
        }`}
      >
        <div className="flex items-center gap-2.5 min-w-0">
          {/* Custom graphic badge based on notification type */}
          {isReturnWelcome ? (
            <div className="w-8 h-8 rounded-full bg-gradient-to-tr from-amber-500/30 to-amber-300/20 border border-amber-400/80 flex items-center justify-center shrink-0 shadow-[0_0_12px_rgba(245,158,11,0.5)]">
              <Music2 className="w-4 h-4 text-amber-300 animate-bounce" />
            </div>
          ) : isThemeSwitch ? (
            <div className="w-8 h-8 rounded-full bg-gradient-to-tr from-amber-500/30 to-amber-300/20 border border-amber-400/60 flex items-center justify-center shrink-0 shadow-md">
              <Sparkles className="w-4 h-4 text-amber-300 animate-spin-slow" />
            </div>
          ) : isFavAdded ? (
            <div className="w-8 h-8 rounded-full bg-gradient-to-tr from-amber-500/30 to-amber-300/20 border border-amber-400/70 flex items-center justify-center shrink-0 shadow-[0_0_12px_rgba(245,158,11,0.5)]">
              <Heart className="w-4 h-4 text-amber-400 fill-amber-400/40 drop-shadow-[0_0_8px_rgba(245,158,11,0.8)] animate-pulse" />
            </div>
          ) : isFavRemoved ? (
            <div className="w-8 h-8 rounded-full bg-zinc-800 border border-zinc-700 flex items-center justify-center shrink-0">
              <Heart className="w-4 h-4 text-zinc-400 stroke-zinc-400 stroke-[1.8]" />
            </div>
          ) : isInternetError ? (
            <div className="w-8 h-8 rounded-full bg-amber-500/20 border border-amber-400/40 flex items-center justify-center shrink-0">
              <WifiOff className="w-4 h-4 text-amber-400 animate-pulse" />
            </div>
          ) : isError ? (
            <div className="w-8 h-8 rounded-full bg-rose-500/20 border border-rose-400/50 flex items-center justify-center shrink-0">
              <AlertTriangle className="w-4 h-4 text-rose-400" />
            </div>
          ) : (
            <div className="w-8 h-8 rounded-full bg-amber-500/20 border border-amber-400/40 flex items-center justify-center shrink-0">
              <Sparkles className="w-4 h-4 text-amber-300" />
            </div>
          )}

          <p className="text-xs sm:text-sm font-serif font-medium leading-snug line-clamp-2">
            {message}
          </p>
        </div>

        <button
          onClick={onDismiss}
          aria-label="Dismiss Notification"
          className="w-7 h-7 rounded-full bg-white/10 hover:bg-white/20 text-white/80 hover:text-white flex items-center justify-center shrink-0 transition-colors cursor-pointer"
        >
          <X className="w-3.5 h-3.5" />
        </button>
      </div>
    </div>
  );
});

NetworkSnackbar.displayName = 'NetworkSnackbar';
