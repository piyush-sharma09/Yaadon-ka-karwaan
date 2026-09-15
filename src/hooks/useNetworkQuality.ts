import { useState, useEffect, useCallback } from 'react';

export interface NetworkQualityState {
  isOffline: boolean;
  isSlowConnection: boolean;
  retryConnection: () => Promise<boolean>;
}

/**
 * Hook to conservatively monitor network connection states (online, slow connection, offline).
 * Relies strictly on native browser primitives (navigator.onLine, online/offline events).
 * Operates with ZERO recurring background polling to prevent battery or network strain.
 */
export function useNetworkQuality(): NetworkQualityState {
  const [isOffline, setIsOffline] = useState<boolean>(() => {
    if (typeof navigator !== 'undefined') {
      return !navigator.onLine;
    }
    return false;
  });

  const [isSlowConnection, setIsSlowConnection] = useState<boolean>(false);

  const checkConnectionQuality = useCallback(() => {
    if (typeof navigator === 'undefined') return;

    if (!navigator.onLine) {
      setIsOffline(true);
      setIsSlowConnection(false);
      return;
    }

    setIsOffline(false);

    // Conservative check using the standard Network Information API if available
    const conn = (navigator as any).connection || (navigator as any).mozConnection || (navigator as any).webkitConnection;
    if (conn) {
      const isSlow = 
        conn.effectiveType === 'slow-2g' || 
        (conn.effectiveType === '2g' && (
          (typeof conn.downlink === 'number' && conn.downlink > 0 && conn.downlink < 0.3) ||
          (typeof conn.rtt === 'number' && conn.rtt > 2000)
        ));

      setIsSlowConnection(Boolean(isSlow));
    } else {
      setIsSlowConnection(false);
    }
  }, []);

  useEffect(() => {
    if (typeof window === 'undefined') return;

    const handleOnline = () => {
      setIsOffline(false);
      checkConnectionQuality();
    };

    const handleOffline = () => {
      setIsOffline(true);
      setIsSlowConnection(false);
    };

    const handleVisibilityOrFocus = () => {
      if (!navigator.onLine) {
        setIsOffline(true);
        setIsSlowConnection(false);
      } else {
        setIsOffline(false);
        checkConnectionQuality();
      }
    };

    window.addEventListener('online', handleOnline);
    window.addEventListener('offline', handleOffline);
    window.addEventListener('focus', handleVisibilityOrFocus);
    document.addEventListener('visibilitychange', handleVisibilityOrFocus);

    const conn = (navigator as any).connection || (navigator as any).mozConnection || (navigator as any).webkitConnection;
    if (conn && typeof conn.addEventListener === 'function') {
      conn.addEventListener('change', checkConnectionQuality);
    }

    // Initial check
    checkConnectionQuality();

    return () => {
      window.removeEventListener('online', handleOnline);
      window.removeEventListener('offline', handleOffline);
      window.removeEventListener('focus', handleVisibilityOrFocus);
      document.removeEventListener('visibilitychange', handleVisibilityOrFocus);
      if (conn && typeof conn.removeEventListener === 'function') {
        conn.removeEventListener('change', checkConnectionQuality);
      }
    };
  }, [checkConnectionQuality]);

  /**
   * User-triggered retry action when on OfflineScreen.
   * 1. Immediately checks navigator.onLine.
   * 2. If browser reports online, attempts ONE lightweight probe to a static asset.
   * 3. Unmounts OfflineScreen without full page reload.
   */
  const retryConnection = useCallback(async (): Promise<boolean> => {
    if (typeof navigator !== 'undefined' && !navigator.onLine) {
      setIsOffline(true);
      return false;
    }

    // Browser indicates online; verify with a single non-blocking probe to a static asset
    try {
      const controller = new AbortController();
      const timeoutId = setTimeout(() => controller.abort(), 2500);

      const res = await fetch('/favicon-32x32.png', {
        method: 'HEAD',
        cache: 'no-store',
        signal: controller.signal,
      });
      clearTimeout(timeoutId);

      if (res.ok || res.status < 500) {
        setIsOffline(false);
        checkConnectionQuality();
        return true;
      }
    } catch {
      // If probe fails or times out while navigator.onLine is false, mark offline
      if (typeof navigator !== 'undefined' && !navigator.onLine) {
        setIsOffline(true);
        return false;
      }
      // If navigator is still reported as online (e.g. CORS or abort), accept browser online state
      setIsOffline(false);
      checkConnectionQuality();
      return true;
    }

    setIsOffline(false);
    return true;
  }, [checkConnectionQuality]);

  return { isOffline, isSlowConnection, retryConnection };
}
