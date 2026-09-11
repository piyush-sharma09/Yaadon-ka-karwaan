import { ThemeConfig, ThemeId } from '../types';
import { RETRO_THEMES } from '../data/themeData';

const STORAGE_KEY = 'yaadon_retro_theme';
const DEFAULT_THEME_ID: ThemeId = 'street-sunset';

type ThemeChangeListener = (theme: ThemeConfig) => void;

class ThemeManager {
  private currentTheme: ThemeConfig;
  private listeners: Set<ThemeChangeListener> = new Set();
  private preloadedImages: Set<string> = new Set();

  constructor() {
    this.currentTheme = this.loadSavedTheme();
    this.preloadInitialImages();
  }

  private loadSavedTheme(): ThemeConfig {
    if (typeof window === 'undefined') return RETRO_THEMES[0];
    try {
      const savedId = localStorage.getItem(STORAGE_KEY) as ThemeId | null;
      if (savedId) {
        const found = RETRO_THEMES.find((t) => t.id === savedId);
        if (found) return found;
      }
    } catch {
      // Ignore localStorage exceptions
    }
    return RETRO_THEMES[0]; // 'street-sunset' is FIRST by default
  }

  public getThemes(): ThemeConfig[] {
    return RETRO_THEMES;
  }

  public getCurrentTheme(): ThemeConfig {
    return this.currentTheme;
  }

  public setTheme(themeId: ThemeId) {
    const target = RETRO_THEMES.find((t) => t.id === themeId);
    if (!target || target.id === this.currentTheme.id) return;

    this.currentTheme = target;
    try {
      localStorage.setItem(STORAGE_KEY, target.id);
    } catch {
      // Ignore
    }

    this.notify();
    this.preloadThemeImages(target);
  }

  public cycleNextTheme(): ThemeConfig {
    const currentIndex = RETRO_THEMES.findIndex((t) => t.id === this.currentTheme.id);
    const nextIndex = (currentIndex + 1) % RETRO_THEMES.length;
    const nextTheme = RETRO_THEMES[nextIndex];
    this.setTheme(nextTheme.id);
    return nextTheme;
  }

  public cyclePrevTheme(): ThemeConfig {
    const currentIndex = RETRO_THEMES.findIndex((t) => t.id === this.currentTheme.id);
    const prevIndex = (currentIndex - 1 + RETRO_THEMES.length) % RETRO_THEMES.length;
    const prevTheme = RETRO_THEMES[prevIndex];
    this.setTheme(prevTheme.id);
    return prevTheme;
  }

  public subscribe(listener: ThemeChangeListener): () => void {
    this.listeners.add(listener);
    return () => {
      this.listeners.delete(listener);
    };
  }

  private notify() {
    const currentTheme = this.currentTheme;
    queueMicrotask(() => {
      this.listeners.forEach((listener) => {
        try {
          listener(currentTheme);
        } catch {
          // Safe ignore subscriber error
        }
      });
    });
  }

  private preloadInitialImages() {
    if (typeof window === 'undefined') return;
    // Only preload the active theme initially to minimize mobile data usage on 2G/3G/4G
    this.preloadThemeImages(this.currentTheme);
  }

  public preloadThemeImages(theme: ThemeConfig) {
    if (typeof window === 'undefined') return;
    const isPortrait = window.matchMedia ? window.matchMedia('(orientation: portrait)').matches : true;
    const isSmallScreen = window.innerWidth <= 768;
    
    // Choose appropriate optimized format based on orientation and screen size
    const targets: (string | undefined)[] = isPortrait
      ? [
          isSmallScreen ? theme.portraitAvifMobile || theme.portraitWebpMobile || theme.portraitBg : theme.portraitAvif || theme.portraitWebp || theme.portraitBg,
        ]
      : [
          theme.landscapeAvif || theme.landscapeWebp || theme.landscapeBg,
        ];

    targets.forEach((url) => {
      if (url && !this.preloadedImages.has(url)) {
        const img = new Image();
        img.src = url;
        this.preloadedImages.add(url);
      }
    });
  }
}

export const themeManager = new ThemeManager();
