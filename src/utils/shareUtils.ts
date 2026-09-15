/**
 * Centralized Native-First Web Share Utility
 * 
 * Primary: Immediate native system share picker via navigator.share().
 * Progressive Enhancement: Uses /og/yaadon-ka-karwaan-og.png if cached and supported without blocking.
 * Fallback: Beautiful Share Screen / bottom sheet modal if unsupported or failed.
 */

export const SHARE_DATA = {
  title: 'Yaadon Ka Karwaan — Vintage Hindi Songs & Retro Radio',
  text: `🎙️ Yaadon Ka Karwaan\n570+ timeless Hindi songs from the 1950s–2000s.\nRelive golden memories through India's nostalgic retro radio.`,
  url: 'https://yaadon-ka-karwaan.online',
  ogImage: '/og/yaadon-ka-karwaan-og.png',
};

// Optional pre-instantiated share file for platforms supporting files in navigator.share()
let cachedShareFile: File | null = null;
let isFetchingShareFile = false;

/**
 * Optimistically prepares the share file in idle time without blocking or delaying share action.
 */
export function preloadShareFile(): void {
  if (typeof window === 'undefined' || cachedShareFile || isFetchingShareFile) return;
  if (typeof navigator === 'undefined' || typeof navigator.share !== 'function' || typeof navigator.canShare !== 'function') return;

  isFetchingShareFile = true;
  fetch(SHARE_DATA.ogImage, { cache: 'force-cache' })
    .then((res) => {
      if (res.ok) return res.blob();
      throw new Error('Failed to load share image');
    })
    .then((blob) => {
      cachedShareFile = new File([blob], 'yaadon-ka-karwaan-og.png', { type: 'image/png' });
    })
    .catch(() => {
      // Ignore background preload error
    })
    .finally(() => {
      isFetchingShareFile = false;
    });
}

/**
 * Executes native Web Share API immediately without opening custom modal first.
 * Never delays or blocks waiting for image files.
 * If unsupported or encounters an error (excluding user cancellation AbortError),
 * smoothly invokes the fallback callback to present the Share Screen.
 */
export async function triggerShare(onFallback: () => void): Promise<void> {
  if (typeof navigator !== 'undefined' && typeof navigator.share === 'function') {
    // 1. Optional progressive enhancement: file sharing if file is already available and supported
    if (cachedShareFile && typeof navigator.canShare === 'function') {
      try {
        const sharePayloadWithFile = {
          title: SHARE_DATA.title,
          text: SHARE_DATA.text,
          url: SHARE_DATA.url,
          files: [cachedShareFile],
        };
        if (navigator.canShare(sharePayloadWithFile)) {
          await navigator.share(sharePayloadWithFile);
          return;
        }
      } catch (err: unknown) {
        const error = err as { name?: string; code?: number };
        if (error && (error.name === 'AbortError' || error.code === 20)) {
          return; // User explicitly cancelled
        }
        // Fall through to standard text share
      }
    }

    // 2. Standard native title + text + URL share (instant, zero delay)
    try {
      await navigator.share({
        title: SHARE_DATA.title,
        text: SHARE_DATA.text,
        url: SHARE_DATA.url,
      });
      return;
    } catch (err: unknown) {
      const error = err as { name?: string; code?: number };
      // User explicitly closed/cancelled the native share sheet
      if (error && (error.name === 'AbortError' || error.code === 20)) {
        return;
      }
      // System error or permission failure -> fallback to Share Screen
      onFallback();
      return;
    }
  }

  // Unsupported browser / desktop -> fallback to Share Screen
  onFallback();
}
