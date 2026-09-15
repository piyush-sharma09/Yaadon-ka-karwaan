import { useState, useEffect, useCallback } from 'react';

export interface NetworkQualityState {
  isOffline: boolean;
  isSlowConnection: boolean;
  retryConnection: () => Promise<boolean>;
}

/**
 * Hook to conservatively monitor network connection states (online, slow connection, offline).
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
        conn.effectiveType === '2g' || 
        conn.effectiveType === 'slow-2g' || 
        (typeof conn.downlink === 'number' && conn.downlink > 0 && conn.downlink < 0.35) ||
        (typeof conn.rtt === 'number' && conn.rtt > 1800);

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

    window.addEventListener('online', handleOnline);
    window.addEventListener('offline', handleOffline);

    const conn = (navigator as any).connection || (navigator as any).mozConnection || (navigator as any).webkitConnection;
    if (conn && typeof conn.addEventListener === 'function') {
      conn.addEventListener('change', checkConnectionQuality);
    }

    // Initial check
    checkConnectionQuality();

    return () => {
      window.removeEventListener('online', handleOnline);
      window.removeEventListener('offline', handleOffline);
      if (conn && typeof conn.removeEventListener === 'function') {
        conn.removeEventListener('change', checkConnectionQuality);
      }
    };
  }, [checkConnectionQuality]);

  const retryConnection = useCallback(async (): Promise<boolean> => {
    if (typeof navigator !== 'undefined' && !navigator.onLine) {
      setIsOffline(true);
      return false;
    }

    try {
      const res = await fetch('/api/health', {
        method: 'HEAD',
        cache: 'no-store',
      });
      if (res.ok || res.status < 500) {
        setIsOffline(false);
        checkConnectionQuality();
        return true;
      }
    } catch {
      setIsOffline(true);
      return false;
    }
    return false;
  }, [checkConnectionQuality]);

  return { isOffline, isSlowConnection, retryConnection };
}
