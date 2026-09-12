import { Track, PlaybackState } from '../types';

export interface MediaSessionActions {
  onPlayPause: () => void;
  onPrevious: () => void;
  onNext: () => void;
  onStop: () => void;
  onSeekTo: (seconds: number) => void;
}

export class MediaSessionService {
  private static readonly APP_TITLE = 'Yaadon-ka-Karwaan';
  private storedActions: MediaSessionActions | null = null;
  private isHandlersActive = false;

  constructor() {
    this.enforceStaticTitle();
  }

  public enforceStaticTitle() {
    if (typeof document !== 'undefined') {
      document.title = MediaSessionService.APP_TITLE;
    }
  }

  public setupHandlers(actions: MediaSessionActions) {
    this.storedActions = actions;
    // Handlers are kept unregistered until active playback starts
  }

  public registerHandlers() {
    this.enforceStaticTitle();
    if (typeof window === 'undefined' || !('mediaSession' in navigator) || !this.storedActions) return;

    try {
      const actions = this.storedActions;

      navigator.mediaSession.setActionHandler('play', () => actions.onPlayPause());
      navigator.mediaSession.setActionHandler('pause', () => actions.onPlayPause());
      navigator.mediaSession.setActionHandler('previoustrack', () => actions.onPrevious());
      navigator.mediaSession.setActionHandler('nexttrack', () => actions.onNext());
      navigator.mediaSession.setActionHandler('stop', () => actions.onStop());
      navigator.mediaSession.setActionHandler('seekto', (details) => {
        if (details.seekTime !== undefined && details.seekTime !== null) {
          actions.onSeekTo(details.seekTime);
        }
      });
      this.isHandlersActive = true;
    } catch {
      // Safe ignore
    }
  }

  public unregisterHandlers() {
    if (typeof window === 'undefined' || !('mediaSession' in navigator)) return;

    const actionNames: MediaSessionAction[] = [
      'play',
      'pause',
      'previoustrack',
      'nexttrack',
      'stop',
      'seekto',
      'seekbackward',
      'seekforward',
      'skipad',
    ];

    actionNames.forEach((action) => {
      try {
        navigator.mediaSession.setActionHandler(action, null);
      } catch {
        // Safe ignore for unsupported action types in specific browser engines
      }
    });

    this.isHandlersActive = false;
  }

  public sync(playbackState: PlaybackState, track: Track | null, selectedEra = 'Golden Era') {
    this.enforceStaticTitle();

    if (typeof window === 'undefined' || !('mediaSession' in navigator)) return;

    try {
      if (!track || playbackState === 'idle' || playbackState === 'unavailable') {
        this.clear();
        return;
      }

      // Ensure action handlers are registered so Bluetooth car/speaker controls work
      if (!this.isHandlersActive) {
        this.registerHandlers();
      }

      // Set playback state accurately so Car / Bluetooth controls show correct Play/Pause state
      navigator.mediaSession.playbackState = playbackState === 'playing' ? 'playing' : 'paused';

      const artworkSrc = track.coverUrl || track.artworkUrl || '/appicon.png';
      // Format as absolute URL for automotive Car Bluetooth displays that require full URLs
      const absoluteArtwork = artworkSrc.startsWith('http')
        ? artworkSrc
        : (typeof window !== 'undefined' ? `${window.location.origin}${artworkSrc.startsWith('/') ? '' : '/'}${artworkSrc}` : artworkSrc);

      navigator.mediaSession.metadata = new MediaMetadata({
        title: track.title || 'यादों का कारवाँ',
        artist: track.artist || 'Golden Bollywood Legends',
        album: `Yaadon Ka Karwaan • ${track.era || selectedEra}`,
        artwork: [
          { src: absoluteArtwork, sizes: '96x96', type: 'image/png' },
          { src: absoluteArtwork, sizes: '128x128', type: 'image/png' },
          { src: absoluteArtwork, sizes: '192x192', type: 'image/png' },
          { src: absoluteArtwork, sizes: '256x256', type: 'image/png' },
          { src: absoluteArtwork, sizes: '512x512', type: 'image/png' },
        ],
      });
    } catch {
      // Safe fallback
    }
  }

  public clear() {
    this.enforceStaticTitle();
    if (typeof window === 'undefined' || !('mediaSession' in navigator)) return;
    try {
      navigator.mediaSession.playbackState = 'none';
      navigator.mediaSession.metadata = null;
      if ('setPositionState' in navigator.mediaSession && typeof navigator.mediaSession.setPositionState === 'function') {
        try {
          navigator.mediaSession.setPositionState();
        } catch {
          try {
            navigator.mediaSession.setPositionState(null as any);
          } catch {
            // Ignore unsupported implementations
          }
        }
      }
      this.unregisterHandlers();
    } catch {
      // Safe fallback
    }
  }

  public updatePosition(currentTime: number, duration: number) {
    if (
      typeof window === 'undefined' ||
      !('mediaSession' in navigator) ||
      !('setPositionState' in navigator.mediaSession) ||
      navigator.mediaSession.playbackState !== 'playing'
    ) {
      return;
    }
    try {
      if (duration > 0 && currentTime >= 0 && currentTime <= duration) {
        navigator.mediaSession.setPositionState({
          duration: duration,
          playbackRate: 1.0,
          position: Math.min(currentTime, duration),
        });
      }
    } catch {
      // Ignore unsupported browsers
    }
  }
}

export const mediaSessionService = new MediaSessionService();


