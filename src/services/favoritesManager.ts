import { Track } from '../types';
import { musicBrain } from './MusicBrain';

const FAVORITES_STORAGE_KEY = 'yk_favourite_tracks_v1';

type FavoritesListener = (favorites: Track[]) => void;

class FavoritesManager {
  private favorites: Track[] = [];
  private favoriteIds: Set<string> = new Set();
  private listeners: FavoritesListener[] = [];

  constructor() {
    this.loadFavorites();
  }

  private loadFavorites() {
    if (typeof window === 'undefined') return;
    try {
      const raw = localStorage.getItem(FAVORITES_STORAGE_KEY);
      if (raw) {
        const parsed: Track[] = JSON.parse(raw);
        if (Array.isArray(parsed)) {
          this.favorites = parsed.filter(t => t && t.id && t.title);
          this.favoriteIds = new Set(this.favorites.map(t => t.id));
        }
      }
    } catch {
      this.favorites = [];
      this.favoriteIds = new Set();
    }
  }

  private persistFavorites() {
    if (typeof window === 'undefined') return;
    try {
      localStorage.setItem(FAVORITES_STORAGE_KEY, JSON.stringify(this.favorites));
    } catch {
      // Safe ignore storage write failure
    }
    this.notifyListeners();
  }

  public getFavorites(): Track[] {
    return [...this.favorites];
  }

  public getFavoriteCount(): number {
    return this.favorites.length;
  }

  public getCount(): number {
    return this.favorites.length;
  }

  public isFavorite(trackId?: string | null): boolean {
    if (!trackId) return false;
    return this.favoriteIds.has(trackId);
  }

  public toggleFavorite(track: Track): boolean {
    if (!track || !track.id) return false;

    if (this.favoriteIds.has(track.id)) {
      this.removeFavorite(track.id);
      return false;
    } else {
      this.addFavorite(track);
      return true;
    }
  }

  public addFavorite(track: Track) {
    if (!track || !track.id) return;
    if (this.favoriteIds.has(track.id)) return;

    this.favoriteIds.add(track.id);
    this.favorites.unshift(track);
    this.persistFavorites();
  }

  public removeFavorite(trackId: string) {
    if (!trackId || !this.favoriteIds.has(trackId)) return;

    this.favoriteIds.delete(trackId);
    this.favorites = this.favorites.filter((t) => t.id !== trackId);
    this.persistFavorites();
  }

  public clearAllFavorites() {
    this.favorites = [];
    this.favoriteIds.clear();
    this.persistFavorites();
  }

  public playAllFavorites(startTrack?: Track) {
    if (this.favorites.length === 0) return;
    musicBrain.playCustomTracklist(this.favorites, startTrack || this.favorites[0]);
  }

  public subscribe(listener: FavoritesListener): () => void {
    this.listeners.push(listener);
    return () => {
      this.listeners = this.listeners.filter((l) => l !== listener);
    };
  }

  private notifyListeners() {
    const current = this.getFavorites();
    queueMicrotask(() => {
      this.listeners.forEach((l) => {
        try {
          l(current);
        } catch {
          // Safe ignore subscriber error
        }
      });
    });
  }
}

export const favoritesManager = new FavoritesManager();
