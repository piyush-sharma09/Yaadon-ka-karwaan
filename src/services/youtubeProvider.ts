import { PlaybackState } from '../types';

declare global {
  interface Window {
    onYouTubeIframeAPIReady?: () => void;
    YT?: any;
  }
}

export type YouTubeEventCallbacks = {
  onStateChange: (state: PlaybackState) => void;
  onTimeUpdate: (currentTime: number, duration: number) => void;
  onError: (errorMsg: string, failedVideoId?: string) => void;
  onEnded: () => void;
};

class YouTubeProvider {
  private player: any = null;
  private isPlayerReady = false;
  private isInitializing = false;
  private containerId = 'youtube-iframe-player-element';
  private callbacks: YouTubeEventCallbacks | null = null;
  private timeUpdateInterval: number | null = null;
  private bufferingWatchdogTimeout: number | null = null;
  private currentExpectedVideoId: string | null = null;
  private cuedVideoId: string | null = null;
  private pendingAutoplay = false;
  private loadGeneration = 0;
  private initRetryCount = 0;
  private currentVolume = 100;
  private isPlaybackUnlocked = false;

  public unlockPlaybackOnce() {
    if (this.isPlaybackUnlocked) return;
    this.isPlaybackUnlocked = true;
    try {
      this.player?.unMute?.();
      if (this.player && typeof this.player.setVolume === 'function') {
        this.player.setVolume(this.currentVolume);
      }
    } catch {
      // safe
    }
  }

  public init(containerId: string, callbacks: YouTubeEventCallbacks, initialVideoId?: string) {
    this.containerId = containerId;
    this.callbacks = callbacks;
    if (initialVideoId) {
      this.currentExpectedVideoId = initialVideoId;
    }

    // If player already exists, do not recreate or duplicate listeners
    if (this.player && this.isPlayerReady) {
      return;
    }

    if (this.isInitializing) {
      return;
    }

    if (window.YT && window.YT.Player) {
      this.createPlayer();
    } else {
      this.isInitializing = true;
      const existingCallback = window.onYouTubeIframeAPIReady;
      window.onYouTubeIframeAPIReady = () => {
        if (typeof existingCallback === 'function') {
          try { existingCallback(); } catch { /* ignore */ }
        }
        this.isInitializing = false;
        this.createPlayer();
      };

      // Fallback: If script tag is not already present in DOM, append single loader
      if (!document.querySelector('script[src*="youtube.com/iframe_api"]')) {
        const tag = document.createElement('script');
        tag.src = 'https://www.youtube.com/iframe_api';
        tag.async = true;
        document.head.appendChild(tag);
      }
    }
  }

  private createPlayer() {
    if (this.player || !window.YT || !window.YT.Player) return;

    const targetEl = document.getElementById(this.containerId);
    if (!targetEl) {
      if (this.initRetryCount < 10) {
        this.initRetryCount++;
        setTimeout(() => this.createPlayer(), 80);
      }
      return;
    }

    this.initRetryCount = 0;

    try {
      // Configure privacy-enhanced YouTube embed to eliminate third-party tracking cookies
      const playerConfig: any = {
        height: '1',
        width: '1',
        host: 'https://www.youtube-nocookie.com',
        playerVars: {
          autoplay: 1,
          controls: 0,
          disablekb: 1,
          fs: 0,
          modestbranding: 1,
          rel: 0,
          playsinline: 1,
          enablejsapi: 1,
          iv_load_policy: 3,
        },
        events: {
          onReady: (event: any) => {
            this.isPlayerReady = true;
            this.player = event.target;
            
            // Set required iframe attributes for in-app webviews & mobile browsers (Instagram, Facebook, WhatsApp, Telegram, etc.)
            try {
              if (this.player.getIframe && typeof this.player.getIframe === 'function') {
                const iframe = this.player.getIframe();
                if (iframe) {
                  iframe.setAttribute('allow', 'accelerometer; autoplay; clipboard-write; encrypted-media; gyroscope; picture-in-picture; web-share');
                  iframe.setAttribute('allowfullscreen', 'true');
                  iframe.setAttribute('playsinline', '1');
                  iframe.setAttribute('webkit-playsinline', '1');
                  iframe.setAttribute('title', 'Yaadon Ka Karwaan Audio Engine');
                  iframe.setAttribute('tabindex', '-1');
                  iframe.setAttribute('aria-hidden', 'true');
                  iframe.setAttribute('role', 'presentation');
                  iframe.style.position = 'fixed';
                  iframe.style.top = '0px';
                  iframe.style.left = '0px';
                  iframe.style.width = '1px';
                  iframe.style.height = '1px';
                  iframe.style.maxWidth = '1px';
                  iframe.style.maxHeight = '1px';
                  iframe.style.border = '0';
                  iframe.style.outline = 'none';
                  iframe.style.opacity = '0';
                  iframe.style.overflow = 'hidden';
                  iframe.style.clip = 'rect(0, 0, 0, 0)';
                  iframe.style.clipPath = 'inset(50%)';
                  iframe.style.pointerEvents = 'none';
                  iframe.style.zIndex = '-99999';
                  iframe.style.visibility = 'visible';
                }
              }
              this.player.unMute?.();
              if (this.currentVolume !== undefined && this.player.setVolume) {
                this.player.setVolume(this.currentVolume);
              }
            } catch {
              // Safe ignore
            }

            if (this.currentExpectedVideoId) {
              this.cuedVideoId = this.currentExpectedVideoId;
              if (this.pendingAutoplay) {
                this.pendingAutoplay = false;
                this.loadVideo(this.currentExpectedVideoId, true);
              } else if (typeof this.player.cueVideoById === 'function') {
                try {
                  this.player.cueVideoById(this.currentExpectedVideoId);
                } catch { /* ignore */ }
              }
            }
          },
          onStateChange: (event: any) => {
            this.handleStateChange(event.data);
          },
          onError: (event: any) => {
            this.handleError(event.data);
          },
        },
      };

      if (this.currentExpectedVideoId) {
        playerConfig.videoId = this.currentExpectedVideoId;
      }

      this.player = new window.YT.Player(this.containerId, playerConfig);
    } catch {
      // Safe ignore
    }
  }

  public loadVideo(videoId: string, autoplay = true, forceReload = false) {
    if (!videoId) return;

    this.loadGeneration++;
    const currentGen = this.loadGeneration;
    const isSameVideo = this.cuedVideoId === videoId || this.currentExpectedVideoId === videoId;
    this.currentExpectedVideoId = videoId;

    if (!this.isPlayerReady || !this.player) {
      if (autoplay) this.pendingAutoplay = true;
      return;
    }

    try {
      if (autoplay) {
        this.callbacks?.onStateChange('loading');
        this.startBufferingWatchdog(videoId);

        // Unmute and ensure volume before starting playback in WebViews
        try {
          this.player.unMute?.();
          if (this.currentVolume !== undefined && this.player.setVolume) {
            this.player.setVolume(this.currentVolume);
          }
        } catch { /* ignore */ }

        if (!forceReload && isSameVideo && this.cuedVideoId === videoId && typeof this.player.playVideo === 'function') {
          this.player.playVideo();
        } else if (typeof this.player.loadVideoById === 'function') {
          this.player.loadVideoById(videoId);
          this.cuedVideoId = videoId;
        } else if (typeof this.player.cueVideoById === 'function') {
          this.player.cueVideoById(videoId);
          this.cuedVideoId = videoId;
          this.player.playVideo?.();
        }
      } else {
        this.stopBufferingWatchdog();
        if ((forceReload || !isSameVideo) && typeof this.player.cueVideoById === 'function') {
          this.player.cueVideoById(videoId);
          this.cuedVideoId = videoId;
        }
      }
    } catch {
      if (currentGen === this.loadGeneration) {
        this.callbacks?.onError('Failed to load video on YouTube', videoId);
      }
    }
  }

  public play() {
    if (this.player && typeof this.player.playVideo === 'function') {
      try {
        this.player.unMute?.();
        if (this.currentVolume !== undefined && this.player.setVolume) {
          this.player.setVolume(this.currentVolume);
        }
        this.player.playVideo();
        this.startBufferingWatchdog(this.currentExpectedVideoId);
      } catch {
        // Safe ignore
      }
    } else if (this.currentExpectedVideoId) {
      this.loadVideo(this.currentExpectedVideoId, true);
    }
  }

  public pause() {
    this.pendingAutoplay = false;
    this.stopBufferingWatchdog();
    this.stopTimeUpdater();
    if (this.player && typeof this.player.pauseVideo === 'function') {
      try {
        this.player.pauseVideo();
      } catch {
        // Safe ignore
      }
    }
  }

  public stop() {
    this.pendingAutoplay = false;
    this.stopBufferingWatchdog();
    this.stopTimeUpdater();
    if (this.player) {
      try {
        if (typeof this.player.stopVideo === 'function') {
          this.player.stopVideo();
        }
        if (typeof this.player.pauseVideo === 'function') {
          this.player.pauseVideo();
        }
      } catch {
        // safe ignore
      }
    }
  }

  public seekTo(seconds: number) {
    if (this.player && typeof this.player.seekTo === 'function') {
      try {
        this.player.seekTo(seconds, true);
      } catch {
        // Safe ignore
      }
    }
  }

  public setVolume(vol: number) {
    if (this.player && typeof this.player.setVolume === 'function') {
      this.player.setVolume(Math.max(0, Math.min(100, vol)));
    }
  }

  public mute() {
    if (this.player && typeof this.player.mute === 'function') {
      this.player.mute();
    }
  }

  public unmute() {
    if (this.player && typeof this.player.unMute === 'function') {
      this.player.unMute();
    }
  }

  public dispose() {
    this.pendingAutoplay = false;
    this.stopBufferingWatchdog();
    this.stopTimeUpdater();
    if (this.player) {
      try {
        this.player.destroy?.();
      } catch {
        // safe fallback
      }
      this.player = null;
      this.isPlayerReady = false;
      this.isInitializing = false;
    }
  }

  private handleStateChange(stateCode: number) {
    if (!window.YT) return;

    // Check if the event belongs to an older video
    if (this.player && typeof this.player.getVideoData === 'function') {
      const data = this.player.getVideoData();
      if (data && data.video_id && this.currentExpectedVideoId && data.video_id !== this.currentExpectedVideoId) {
        // Stale event from older track: ignore
        return;
      }
    }

    switch (stateCode) {
      case window.YT.PlayerState.PLAYING:
        this.stopBufferingWatchdog();
        this.callbacks?.onStateChange('playing');
        this.startTimeUpdater();
        break;
      case window.YT.PlayerState.PAUSED:
        this.stopBufferingWatchdog();
        this.callbacks?.onStateChange('paused');
        this.stopTimeUpdater();
        break;
      case window.YT.PlayerState.BUFFERING:
        this.startBufferingWatchdog(this.currentExpectedVideoId);
        this.callbacks?.onStateChange('buffering');
        break;
      case window.YT.PlayerState.ENDED:
        this.stopBufferingWatchdog();
        this.callbacks?.onStateChange('ended');
        this.stopTimeUpdater();
        this.callbacks?.onEnded();
        break;
      case window.YT.PlayerState.CUED:
        this.stopBufferingWatchdog();
        this.callbacks?.onStateChange('ready');
        break;
      default:
        break;
    }
  }

  private handleError(errorCode: number) {
    this.stopBufferingWatchdog();
    this.stopTimeUpdater();

    // Determine actual failed video ID
    let failedVid = this.currentExpectedVideoId || undefined;
    if (this.player && typeof this.player.getVideoData === 'function') {
      const data = this.player.getVideoData();
      if (data && data.video_id) {
        failedVid = data.video_id;
      }
    }

    let msg = `Playback failed on YouTube (code: ${errorCode})`;
    if (errorCode === 2) {
      msg = 'Invalid YouTube video ID parameter.';
    } else if (errorCode === 5) {
      msg = 'HTML5 player error on YouTube.';
    } else if (errorCode === 100) {
      msg = 'Track not found or removed from YouTube.';
    } else if (errorCode === 101 || errorCode === 150) {
      msg = 'Owner disabled embedding for this video.';
    }

    this.callbacks?.onStateChange('unavailable');
    this.callbacks?.onError(msg, failedVid);
  }

  private startBufferingWatchdog(videoId: string | null) {
    this.stopBufferingWatchdog();
    if (!videoId) return;

    this.bufferingWatchdogTimeout = window.setTimeout(() => {
      // Step 1: Check if player actually started advancing time despite event delay
      if (this.player && typeof this.player.getCurrentTime === 'function') {
        const curTime = this.player.getCurrentTime();
        if (curTime > 0.05) {
          this.stopBufferingWatchdog();
          this.callbacks?.onStateChange('playing');
          this.startTimeUpdater();
          return;
        }
      }

      // Step 2: Attempt soft kick to play
      try {
        this.player?.unMute?.();
        if (this.currentVolume !== undefined && this.player?.setVolume) {
          this.player.setVolume(this.currentVolume);
        }
        this.player?.playVideo?.();
      } catch { /* ignore */ }

      // Step 3: Hard watchdog timer after 3.5 more seconds (6.3s total)
      this.bufferingWatchdogTimeout = window.setTimeout(() => {
        if (this.player && typeof this.player.getCurrentTime === 'function') {
          const curTime = this.player.getCurrentTime();
          if (curTime > 0.05) {
            this.stopBufferingWatchdog();
            this.callbacks?.onStateChange('playing');
            this.startTimeUpdater();
            return;
          }
        }

        this.stopBufferingWatchdog();
        this.handleError(150);
      }, 3500);
    }, 2800);
  }

  private stopBufferingWatchdog() {
    if (this.bufferingWatchdogTimeout !== null) {
      clearTimeout(this.bufferingWatchdogTimeout);
      this.bufferingWatchdogTimeout = null;
    }
  }

  private startTimeUpdater() {
    this.stopTimeUpdater();
    this.timeUpdateInterval = window.setInterval(() => {
      if (this.player && typeof this.player.getCurrentTime === 'function') {
        const cur = this.player.getCurrentTime() || 0;
        const dur = this.player.getDuration() || 0;
        this.callbacks?.onTimeUpdate(cur, dur);
      }
    }, 250);
  }

  private stopTimeUpdater() {
    if (this.timeUpdateInterval !== null) {
      clearInterval(this.timeUpdateInterval);
      this.timeUpdateInterval = null;
    }
  }
}

export const youtubeProvider = new YouTubeProvider();

