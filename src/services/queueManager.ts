import { Track } from '../types';

export class QueueManager {
  private failedTrackIds = new Set<string>();

  public markFailed(trackId: string, videoId?: string) {
    this.failedTrackIds.add(trackId);
    if (videoId) {
      this.failedTrackIds.add(videoId);
    }
  }

  public clearFailed(trackId: string, videoId?: string) {
    this.failedTrackIds.delete(trackId);
    if (videoId) {
      this.failedTrackIds.delete(videoId);
    }
  }

  public isPlayable(track: Track): boolean {
    return (
      !this.failedTrackIds.has(track.id) &&
      (!track.youtubeVideoId || !this.failedTrackIds.has(track.youtubeVideoId))
    );
  }

  public buildCleanQueue(catalog: Track[]): Track[] {
    const valid = catalog.filter((t) => this.isPlayable(t));
    return valid.length > 0 ? valid : [...catalog];
  }

  public shuffle(array: Track[]): Track[] {
    const arr = [...array];
    for (let i = arr.length - 1; i > 0; i--) {
      const j = Math.floor(Math.random() * (i + 1));
      [arr[i], arr[j]] = [arr[j], arr[i]];
    }
    return arr;
  }

  public findNextPlayable(queue: Track[], currentTrack: Track | null): Track | null {
    if (queue.length === 0) return null;

    const currentIndex = currentTrack
      ? queue.findIndex((t) => t.id === currentTrack.id)
      : -1;

    // Search forward
    for (let i = currentIndex + 1; i < queue.length; i++) {
      if (this.isPlayable(queue[i])) return queue[i];
    }

    // Wrap around from beginning
    for (let i = 0; i <= currentIndex && i < queue.length; i++) {
      if (this.isPlayable(queue[i])) return queue[i];
    }

    return null;
  }

  public findPreviousPlayable(queue: Track[], currentTrack: Track | null): Track | null {
    if (queue.length === 0) return null;

    const currentIndex = currentTrack
      ? queue.findIndex((t) => t.id === currentTrack.id)
      : -1;

    if (currentIndex > 0) {
      for (let i = currentIndex - 1; i >= 0; i--) {
        if (this.isPlayable(queue[i])) return queue[i];
      }
    } else if (currentIndex === 0) {
      // Wrap to end
      for (let i = queue.length - 1; i >= 0; i--) {
        if (this.isPlayable(queue[i])) return queue[i];
      }
    }

    return queue[0] || null;
  }

  public calculateTotalDuration(queue: Track[]): number {
    return queue.reduce((acc, t) => acc + (t.duration || 0), 0);
  }
}

export const queueManager = new QueueManager();
