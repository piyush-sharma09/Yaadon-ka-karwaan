/**
 * Centralized Native-First Web Share Utility
 * 
 * Primary: Immediate native system share picker via navigator.share().
 * Fallback: Beautiful Share Screen / bottom sheet modal if unsupported or failed.
 * NOTE: Never attaches poster.png.
 */

export const SHARE_DATA = {
  title: 'Yaadon Ka Karwaan — Vintage Hindi Songs & Retro Radio',
  text: `🎙️ Yaadon Ka Karwaan\n570+ timeless Hindi songs from the 1950s–2000s.\nRelive golden memories through India's nostalgic retro radio.`,
  url: 'https://yaadon-ka-karwaan.online',
};

/**
 * Executes native Web Share API immediately without opening custom modal first.
 * If unsupported or encounters an error (excluding user cancellation AbortError),
 * smoothly invokes the fallback callback to present the Share Screen.
 */
export async function triggerShare(onFallback: () => void): Promise<void> {
  if (typeof navigator !== 'undefined' && typeof navigator.share === 'function') {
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
