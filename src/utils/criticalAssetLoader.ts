import { themeManager } from '../services/themeManager';
import { ThemeConfig } from '../types';

/**
 * Preloads and decodes an image resource into browser memory.
 * Resolves safely on load, decode, or error so it never hangs.
 */
export function preloadImage(src: string): Promise<void> {
  return new Promise((resolve) => {
    if (!src || typeof window === 'undefined') {
      resolve();
      return;
    }

    const img = new Image();
    let isResolved = false;

    const done = () => {
      if (isResolved) return;
      isResolved = true;
      resolve();
    };

    img.src = src;

    if (img.complete && img.naturalWidth > 0) {
      if (typeof img.decode === 'function') {
        img.decode().then(done).catch(done);
      } else {
        done();
      }
      return;
    }

    img.onload = () => {
      if (typeof img.decode === 'function') {
        img.decode().then(done).catch(done);
      } else {
        done();
      }
    };

    img.onerror = () => done();

    // Safety timeout per individual image probe (600ms)
    setTimeout(done, 600);
  });
}

/**
 * Identifies the exact single optimal background image for the currently active theme
 * based on viewport dimensions and orientation. Prevents duplicate downloads.
 */
export function getActiveThemeBackgroundUrls(theme?: ThemeConfig): string[] {
  const currentTheme = theme || themeManager.getCurrentTheme();
  if (!currentTheme) return [];

  const isPortrait =
    typeof window !== 'undefined'
      ? window.matchMedia && window.matchMedia('(orientation: portrait)').matches
      : true;
  const isMobile =
    typeof window !== 'undefined'
      ? window.innerWidth <= 768 || window.innerHeight <= 600
      : true;

  let optimalUrl: string | undefined;

  if (isPortrait) {
    if (isMobile) {
      optimalUrl =
        currentTheme.portraitWebpMobile ||
        currentTheme.portraitAvifMobile ||
        currentTheme.portraitBg;
    } else {
      optimalUrl =
        currentTheme.portraitWebp ||
        currentTheme.portraitAvif ||
        currentTheme.portraitBg;
    }
  } else {
    if (isMobile) {
      optimalUrl =
        currentTheme.landscapeWebpMobile ||
        currentTheme.landscapeAvifMobile ||
        currentTheme.landscapeBg;
    } else {
      optimalUrl =
        currentTheme.landscapeWebp ||
        currentTheme.landscapeAvif ||
        currentTheme.landscapeBg;
    }
  }

  return optimalUrl ? [optimalUrl] : [];
}

/**
 * Prepares critical assets required for the main screen before splash screen dismissal.
 * 1. The universal app icon is already preloaded by index.html and decoded instantly.
 * 2. The active background theme image is warmed up with a race timeout so slow networks
 *    never freeze the splash screen.
 */
export async function loadCriticalAppAssets(): Promise<void> {
  const bgUrls = getActiveThemeBackgroundUrls();
  if (bgUrls.length === 0) return;

  const bgPreloadPromise = Promise.all(bgUrls.map((url) => preloadImage(url)));
  const timeoutPromise = new Promise<void>((resolve) => setTimeout(resolve, 450));

  await Promise.race([bgPreloadPromise, timeoutPromise]);
}

