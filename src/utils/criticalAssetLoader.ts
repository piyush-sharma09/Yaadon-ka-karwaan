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

    // Safety timeout per individual image probe (2200ms)
    setTimeout(done, 2200);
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
 * Loads all critical assets required for the main screen before splash screen dismissal:
 * 1. App logo icon (/appicon.png)
 * 2. Active background theme images
 * 3. Document typography / fonts ready promise
 */
export async function loadCriticalAppAssets(): Promise<void> {
  const tasks: Promise<any>[] = [];

  // 1. Logo (Optimized WebP for instant decoding)
  tasks.push(preloadImage('/appicon-256.webp'));

  // 2. Background images for active theme
  const bgUrls = getActiveThemeBackgroundUrls();
  bgUrls.forEach((url) => {
    tasks.push(preloadImage(url));
  });

  // Fonts use font-display: swap and load asynchronously without blocking critical rendering

  await Promise.all(tasks);
}
