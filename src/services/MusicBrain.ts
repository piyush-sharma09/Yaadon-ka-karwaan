import { MusicBrainState, Track, PlaybackState, Era } from '../types';
import { ERA_CATALOGS, ensureEraCatalogLoaded, prefetchAllRemainingCatalogs, INITIAL_SEED_TRACK } from '../data/playlistData';
import { youtubeProvider } from './youtubeProvider';
import { installManager } from './installManager';
import { mediaSessionService } from './mediaSessionService';
import { queueManager } from './queueManager';

type StateListener = (state: MusicBrainState) => void;

class MusicBrainService {
  private state: MusicBrainState;
  private listeners: StateListener[] = [];
  private networkTimeoutId: number | null = null;
  private noticeAutoDismissId: number | null = null;
  private sourceCatalog: Track[] = [];
  private listenedHalfTrackIds = new Set<string>();
  private countedMeaningfulTrackIds = new Set<string>();
  private meaningfulSongsCount = 0;
  private sleepTimerIntervalId: number | null = null;
  private isYouTubeInitialized = false;

  constructor() {
    const initialEra: Era = '1950s';
    this.sourceCatalog = [...(ERA_CATALOGS[initialEra] && ERA_CATALOGS[initialEra].length > 0 ? ERA_CATALOGS[initialEra] : [INITIAL_SEED_TRACK])];
    const initialQueue = queueManager.buildCleanQueue(this.sourceCatalog);
    const firstTrack = initialQueue[0] || INITIAL_SEED_TRACK;

    // Asynchronously load the full 1950s era catalog and prefetch remaining eras in browser idle
    ensureEraCatalogLoaded(initialEra).then((tracks) => {
      if (tracks && tracks.length > 1 && this.state.selectedEra === '1950s' && !this.state.isPlayingFavorites) {
        this.sourceCatalog = [...tracks];
        const updatedQueue = queueManager.buildCleanQueue(this.sourceCatalog);
        this.updateState({
          queue: updatedQueue,
          totalQueueDuration: queueManager.calculateTotalDuration(updatedQueue),
        });
      }
    });
    prefetchAllRemainingCatalogs();

    let initialVolume = 100;
    try {
      const savedVol = localStorage.getItem('ykk_user_volume');
      if (savedVol !== null) {
        const parsed = parseInt(savedVol, 10);
        if (!isNaN(parsed) && parsed >= 0 && parsed <= 100) {
          initialVolume = parsed;
        }
      }
    } catch {
      // safe ignore
    }

    this.state = {
      currentTrack: firstTrack,
      playbackState: 'idle',
      currentTime: 0,
      duration: firstTrack ? firstTrack.duration : 185,
      volume: initialVolume,
      isMuted: initialVolume === 0,
      queue: initialQueue,
      playedHistory: [],
      recentlyPlayedIds: firstTrack ? [firstTrack.id] : [],
      shuffleEnabled: false,
      repeatMode: 'off',
      selectedEra: initialEra,
      isPlayingFavorites: false,
      eraCyclingMode: false,
      activeProvider: 'youtube',
      error: null,
      networkNotice: null,
      totalQueueDuration: queueManager.calculateTotalDuration(initialQueue),
      tracksCompletedCount: 0,
      meaningfulSongsListenedCount: 0,
      eraSwitchCount: 0,
      sleepTimerDurationMinutes: null,
      sleepTimerRemainingSeconds: null,
    };
  }

  public ensureYouTubeProviderInitialized(containerId = 'youtube-iframe-player-element') {
    if (this.isYouTubeInitialized) return;
    this.isYouTubeInitialized = true;
    this.initYouTubeProvider(containerId);
  }

  public initYouTubeProvider(containerId = 'youtube-iframe-player-element') {
    this.isYouTubeInitialized = true;
    const initialVideoId = this.state.currentTrack?.youtubeVideoId;
    youtubeProvider.setVolume(this.state.volume);

    mediaSessionService.setupHandlers({
      onPlayPause: () => this.togglePlayPause(),
      onPrevious: () => this.playPrevious(),
      onNext: () => this.playNext(),
      onStop: () => this.stopMusic(),
      onSeekTo: (seconds) => this.seekTo(seconds),
    });

    youtubeProvider.init(
      containerId,
      {
        onStateChange: (playbackState: PlaybackState) => {
          this.updateState({ playbackState });
          mediaSessionService.sync(playbackState, this.state.currentTrack, this.state.selectedEra);
          if (playbackState === 'playing') {
            this.clearNetworkTimeout();
            this.dismissNetworkNotice();
          }
        },
        onTimeUpdate: (currentTime: number, duration: number) => {
          if (this.state.currentTrack) {
            const trackId = this.state.currentTrack.id;
            if (currentTime >= 20 || (duration > 0 && currentTime >= duration * 0.5)) {
              this.listenedHalfTrackIds.add(trackId);
              if (!this.countedMeaningfulTrackIds.has(trackId)) {
                this.countedMeaningfulTrackIds.add(trackId);
                this.meaningfulSongsCount++;
                installManager.recordMeaningfulSong(trackId);
              }
            }
          }
          this.updateState({
            currentTime: Math.floor(currentTime),
            duration: duration > 0 ? duration : (this.state.currentTrack?.duration || 180),
            meaningfulSongsListenedCount: this.meaningfulSongsCount,
          });
          mediaSessionService.updatePosition(currentTime, duration);
        },
        onError: (_errorMsg: string, failedVideoId?: string) => {
          this.clearNetworkTimeout();
          const currentTrack = this.state.currentTrack;
          if (currentTrack) {
            queueManager.markFailed(currentTrack.id, currentTrack.youtubeVideoId);
          }
          if (failedVideoId) {
            queueManager.markFailed(failedVideoId, failedVideoId);
          }

          // Rule out any failed tracks from the active queue immediately
          const cleanedQueue = this.state.queue.filter((t) => queueManager.isPlayable(t));
          this.updateState({
            queue: cleanedQueue,
            totalQueueDuration: queueManager.calculateTotalDuration(cleanedQueue),
          });

          const nextPlayable = queueManager.findNextPlayable(cleanedQueue, this.state.currentTrack);

          if (nextPlayable) {
            this.playTrack(nextPlayable);
          } else {
            if (this.state.eraCyclingMode) {
              this.advanceToNextEra();
            } else {
              this.updateState({
                playbackState: 'unavailable',
                error: 'No playable songs available from this era right now.',
                networkNotice: null,
              });
            }
          }
        },
        onEnded: () => {
          this.handleTrackEnded();
        },
      },
      initialVideoId
    );
  }

  public pauseForBackground() {
    // Strict Background Playback Block:
    // The instant the website/tab/webview becomes hidden or backgrounded,
    // immediately pause YouTube, stop all timers, clean up MediaSession metadata/state/handlers, and ensure zero background audio.
    this.clearNetworkTimeout();
    youtubeProvider.pause();
    if (this.state.playbackState === 'playing' || this.state.playbackState === 'buffering' || this.state.playbackState === 'loading') {
      this.updateState({ playbackState: 'paused' });
    }
    mediaSessionService.clear();
  }

  public stopMusic() {
    youtubeProvider.stop();
    this.clearNetworkTimeout();
    this.dismissNetworkNotice();
    this.updateState({
      playbackState: 'idle',
      currentTime: 0,
    });
    mediaSessionService.clear();
  }

  public closePlayer() {
    this.stopMusic();
    this.setNoticeAutoDismiss('Radio turned off');
  }

  public subscribe(listener: StateListener): () => void {
    this.listeners.push(listener);
    return () => {
      this.listeners = this.listeners.filter((l) => l !== listener);
    };
  }

  public getState(): MusicBrainState {
    return this.state;
  }

  private updateState(partial: Partial<MusicBrainState>) {
    this.state = { ...this.state, ...partial };
    if (partial.queue) {
      this.state.totalQueueDuration = queueManager.calculateTotalDuration(this.state.queue);
    }
    this.notifyListeners();
  }

  private notifyListeners() {
    const currentState = this.state;
    queueMicrotask(() => {
      this.listeners.forEach((listener) => {
        try {
          listener(currentState);
        } catch {
          // Safe ignore listener error
        }
      });
    });
  }

  public async selectEra(era: Era) {
    const loadedTracks = await ensureEraCatalogLoaded(era);
    this.sourceCatalog = [...(loadedTracks && loadedTracks.length > 0 ? loadedTracks : (ERA_CATALOGS[era] || ERA_CATALOGS['1950s']))];
    let newQueue = queueManager.buildCleanQueue(this.sourceCatalog);

    if (this.state.shuffleEnabled) {
      newQueue = queueManager.shuffle([...newQueue]);
    }

    const firstPlayableTrack = queueManager.findNextPlayable(newQueue, null) || newQueue[0] || null;
    const nextSwitchCount = (this.state.eraSwitchCount || 0) + 1;

    if (firstPlayableTrack) {
      this.updateState({
        selectedEra: era,
        isPlayingFavorites: false,
        queue: newQueue,
        currentTrack: firstPlayableTrack,
        playedHistory: [],
        playbackState: 'loading',
        currentTime: 0,
        duration: firstPlayableTrack.duration,
        error: null,
        networkNotice: null,
        eraSwitchCount: nextSwitchCount,
      });
      this.playTrack(firstPlayableTrack);
    }
  }

  public playCustomTracklist(tracks: Track[], initialTrack?: Track, isFavs: boolean = true) {
    if (!tracks || tracks.length === 0) return;
    this.sourceCatalog = [...tracks];
    const newQueue = [...tracks];
    const targetTrack = initialTrack || queueManager.findNextPlayable(newQueue, null) || newQueue[0];

    this.updateState({
      isPlayingFavorites: isFavs,
      queue: newQueue,
      currentTrack: targetTrack,
      playedHistory: [],
      playbackState: 'loading',
      currentTime: 0,
      duration: targetTrack ? targetTrack.duration : 185,
      error: null,
      networkNotice: null,
    });

    if (targetTrack) {
      this.playTrack(targetTrack);
    }
  }

  public toggleEraCyclingMode() {
    const nextMode = !this.state.eraCyclingMode;
    this.updateState({ eraCyclingMode: nextMode });
  }

  public playTrack(track: Track) {
    // Lazy initialize YouTube provider on first track play
    this.ensureYouTubeProviderInitialized();

    const isNewTrack = !this.state.currentTrack || this.state.currentTrack.id !== track.id;

    if (isNewTrack) {
      const history = [...this.state.playedHistory];
      if (this.state.currentTrack) {
        const departingId = this.state.currentTrack.id;
        if (this.listenedHalfTrackIds.has(departingId) && !this.countedMeaningfulTrackIds.has(departingId)) {
          this.countedMeaningfulTrackIds.add(departingId);
          this.meaningfulSongsCount++;
          installManager.recordMeaningfulSong(departingId);
        }
        history.unshift(this.state.currentTrack);
      }

      const recent = [track.id, ...this.state.recentlyPlayedIds.filter((id) => id !== track.id)].slice(0, 50);

      this.updateState({
        currentTrack: track,
        playedHistory: history,
        recentlyPlayedIds: recent,
        currentTime: 0,
        duration: track.duration,
        playbackState: 'loading',
        error: null,
        meaningfulSongsListenedCount: this.meaningfulSongsCount,
      });
    } else {
      this.updateState({ playbackState: 'loading', error: null });
    }

    mediaSessionService.sync('loading', track, this.state.selectedEra);
    this.scheduleNetworkCheck();

    const videoId = track.youtubeVideoId;
    if (videoId) {
      youtubeProvider.loadVideo(videoId, true);
    } else {
      this.clearNetworkTimeout();
      this.updateState({
        playbackState: 'unavailable',
        error: 'No YouTube stream available for this track',
      });
      mediaSessionService.sync('unavailable', null, this.state.selectedEra);
    }
  }

  public togglePlayPause() {
    if (!this.state.currentTrack) {
      const playable = queueManager.findNextPlayable(this.state.queue, null) || this.state.queue[0];
      if (playable) {
        this.playTrack(playable);
      }
      return;
    }

    if (this.state.playbackState === 'playing') {
      youtubeProvider.pause();
      mediaSessionService.sync('paused', this.state.currentTrack, this.state.selectedEra);
    } else {
      if (this.state.playbackState === 'paused') {
        youtubeProvider.play();
        mediaSessionService.sync('playing', this.state.currentTrack, this.state.selectedEra);
      } else {
        this.playTrack(this.state.currentTrack);
      }
    }
  }

  public playNext() {
    if (this.state.queue.length === 0) return;

    if (this.state.repeatMode === 'one' && this.state.currentTrack) {
      this.playTrack(this.state.currentTrack);
      return;
    }

    const currentIndex = this.state.currentTrack
      ? this.state.queue.findIndex((t) => t.id === this.state.currentTrack?.id)
      : -1;

    if (currentIndex >= this.state.queue.length - 1 && this.state.eraCyclingMode) {
      this.advanceToNextEra();
      return;
    }

    const nextTrack = queueManager.findNextPlayable(this.state.queue, this.state.currentTrack);

    if (nextTrack) {
      this.playTrack(nextTrack);
    } else if (this.state.eraCyclingMode) {
      this.advanceToNextEra();
    } else {
      this.updateState({
        playbackState: 'unavailable',
        error: 'No more songs in queue for this era.',
      });
    }
  }

  public playPrevious() {
    if (this.state.currentTime > 4 && this.state.currentTrack) {
      this.seekTo(0);
      return;
    }

    if (this.state.queue.length === 0) return;

    const targetTrack = queueManager.findPreviousPlayable(this.state.queue, this.state.currentTrack);

    if (targetTrack) {
      this.playTrack(targetTrack);
    } else {
      this.seekTo(0);
    }
  }

  public seekTo(seconds: number) {
    youtubeProvider.seekTo(seconds);
    this.updateState({ currentTime: Math.floor(seconds) });
  }

  public setVolume(vol: number) {
    const clamped = Math.max(0, Math.min(100, vol));
    youtubeProvider.setVolume(clamped);
    try {
      localStorage.setItem('ykk_user_volume', clamped.toString());
    } catch {
      // safe ignore
    }
    this.updateState({ volume: clamped, isMuted: clamped === 0 });
  }

  public toggleMute() {
    const nextMute = !this.state.isMuted;
    if (nextMute) {
      youtubeProvider.mute();
    } else {
      youtubeProvider.unmute();
      youtubeProvider.setVolume(this.state.volume);
    }
    this.updateState({ isMuted: nextMute });
  }

  public toggleShuffle() {
    const nextShuffle = !this.state.shuffleEnabled;
    if (nextShuffle && this.state.currentTrack) {
      const current = this.state.currentTrack;
      const rest = this.state.queue.filter((t) => t.id !== current.id);
      const shuffledRest = queueManager.shuffle(rest);
      this.updateState({
        shuffleEnabled: true,
        queue: [current, ...shuffledRest],
      });
    } else {
      const catalog = this.sourceCatalog;
      const reordered = [...this.state.queue].sort((a, b) => {
        const idxA = catalog.findIndex((t) => t.id === a.id);
        const idxB = catalog.findIndex((t) => t.id === b.id);
        return (idxA >= 0 ? idxA : 999) - (idxB >= 0 ? idxB : 999);
      });
      this.updateState({ shuffleEnabled: false, queue: reordered });
    }
  }

  public toggleRepeat() {
    const modes: ('off' | 'all' | 'one')[] = ['off', 'all', 'one'];
    const nextIdx = (modes.indexOf(this.state.repeatMode) + 1) % modes.length;
    this.updateState({ repeatMode: modes[nextIdx] });
  }

  public retryCurrentTrack() {
    if (this.state.currentTrack) {
      queueManager.clearFailed(this.state.currentTrack.id, this.state.currentTrack.youtubeVideoId);
      this.updateState({ playbackState: 'loading', error: null });
      this.scheduleNetworkCheck();
      youtubeProvider.loadVideo(this.state.currentTrack.youtubeVideoId, true, true);
    }
  }

  private advanceToNextEra() {
    const eras: Era[] = ['1950s', '1960s', '1970s', '1980s', '1990s', '2000s'];
    const nextEra = eras[(eras.indexOf(this.state.selectedEra) + 1) % eras.length];
    const toastMsg = `Era finished! Now journeying into the ${nextEra}.`;

    this.updateState({ networkNotice: toastMsg });

    if (this.noticeAutoDismissId) clearTimeout(this.noticeAutoDismissId);
    this.noticeAutoDismissId = window.setTimeout(() => {
      this.dismissNetworkNotice();
    }, 4500);

    this.selectEra(nextEra);
  }

  private scheduleNetworkCheck() {
    this.clearNetworkTimeout();
    // In-app webviews (Instagram, etc.) take time to buffer and initialize audio.
    // Avoid false alarm "Trying Hard to play" spam toasts.
  }

  private clearNetworkTimeout() {
    if (this.networkTimeoutId) {
      clearTimeout(this.networkTimeoutId);
      this.networkTimeoutId = null;
    }
  }

  public dismissNetworkNotice() {
    if (this.noticeAutoDismissId) {
      clearTimeout(this.noticeAutoDismissId);
      this.noticeAutoDismissId = null;
    }
    this.updateState({ networkNotice: null });
  }

  public setSleepTimer(minutes: number | 'end_of_track' | null) {
    if (this.sleepTimerIntervalId) {
      clearInterval(this.sleepTimerIntervalId);
      this.sleepTimerIntervalId = null;
    }

    if (minutes === null) {
      this.updateState({
        sleepTimerDurationMinutes: null,
        sleepTimerRemainingSeconds: null,
      });
      return;
    }

    if (minutes === 'end_of_track') {
      this.updateState({
        sleepTimerDurationMinutes: 0,
        sleepTimerRemainingSeconds: Math.max(0, this.state.duration - this.state.currentTime),
      });

      this.updateState({ networkNotice: '🌙 Sleep Timer: Audio will turn off after current song ends' });
      if (this.noticeAutoDismissId) clearTimeout(this.noticeAutoDismissId);
      this.noticeAutoDismissId = window.setTimeout(() => this.dismissNetworkNotice(), 3500);
      return;
    }

    const totalSecs = minutes * 60;
    this.updateState({
      sleepTimerDurationMinutes: minutes,
      sleepTimerRemainingSeconds: totalSecs,
    });

    this.updateState({ networkNotice: `🌙 Sleep Timer set for ${minutes} minutes` });
    if (this.noticeAutoDismissId) clearTimeout(this.noticeAutoDismissId);
    this.noticeAutoDismissId = window.setTimeout(() => this.dismissNetworkNotice(), 3500);

    this.sleepTimerIntervalId = window.setInterval(() => {
      const remaining = this.state.sleepTimerRemainingSeconds;
      if (remaining === null || remaining <= 1) {
        if (this.sleepTimerIntervalId) {
          clearInterval(this.sleepTimerIntervalId);
          this.sleepTimerIntervalId = null;
        }
        this.updateState({
          sleepTimerDurationMinutes: null,
          sleepTimerRemainingSeconds: null,
          networkNotice: '🌙 Sleep Timer expired. Good night! ✨',
        });
        if (this.noticeAutoDismissId) clearTimeout(this.noticeAutoDismissId);
        this.noticeAutoDismissId = window.setTimeout(() => this.dismissNetworkNotice(), 5000);
        this.stopMusic();
      } else {
        this.updateState({
          sleepTimerRemainingSeconds: remaining - 1,
        });
      }
    }, 1000);
  }

  public clearSleepTimer() {
    this.setSleepTimer(null);
  }

  public async playSurpriseTrack() {
    const allEras: Era[] = ['1950s', '1960s', '1970s', '1980s', '1990s', '2000s'];
    const randomEra = allEras[Math.floor(Math.random() * allEras.length)];
    const eraTracks = await ensureEraCatalogLoaded(randomEra);

    if (eraTracks.length === 0) return;

    await this.selectEra(randomEra);

    const randomTrack = eraTracks[Math.floor(Math.random() * eraTracks.length)];
    this.playTrack(randomTrack);

    this.updateState({
      networkNotice: `🎲 Surprise Classic: "${randomTrack.title}" (${randomEra})`,
    });
    if (this.noticeAutoDismissId) clearTimeout(this.noticeAutoDismissId);
    this.noticeAutoDismissId = window.setTimeout(() => this.dismissNetworkNotice(), 3500);
  }

  public setNoticeAutoDismiss(msg: string, durationMs: number = 3000) {
    this.updateState({ networkNotice: msg });
    if (this.noticeAutoDismissId) clearTimeout(this.noticeAutoDismissId);
    this.noticeAutoDismissId = window.setTimeout(() => this.dismissNetworkNotice(), durationMs);
  }

  private handleTrackEnded() {
    const nextCompleted = (this.state.tracksCompletedCount || 0) + 1;
    if (this.state.currentTrack) {
      const curId = this.state.currentTrack.id;
      if (!this.countedMeaningfulTrackIds.has(curId)) {
        this.countedMeaningfulTrackIds.add(curId);
        this.meaningfulSongsCount++;
      }
    }

    this.updateState({
      tracksCompletedCount: nextCompleted,
      meaningfulSongsListenedCount: this.meaningfulSongsCount,
    });

    if (this.state.sleepTimerDurationMinutes === 0) {
      this.setSleepTimer(null);
      this.stopMusic();
      this.updateState({ networkNotice: '🌙 Sleep Timer: Song ended. Good night! ✨' });
      if (this.noticeAutoDismissId) clearTimeout(this.noticeAutoDismissId);
      this.noticeAutoDismissId = window.setTimeout(() => this.dismissNetworkNotice(), 4000);
      return;
    }

    if (this.state.repeatMode === 'one' && this.state.currentTrack) {
      this.seekTo(0);
      youtubeProvider.play();
      return;
    }
    this.playNext();
  }
}

export const musicBrain = new MusicBrainService();
