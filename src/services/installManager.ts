// PWA Installation & Milestone Manager
// Subtly triggers native browser Add to Home Screen prompt every 20 meaningful songs.

export interface BeforeInstallPromptEvent extends Event {
  prompt: () => Promise<void>;
  userChoice: Promise<{ outcome: 'accepted' | 'dismissed'; platform: string }>;
}

type InstallListener = () => void;

class InstallManager {
  private deferredPrompt: BeforeInstallPromptEvent | null = null;
  private listeners: InstallListener[] = [];
  private countedTrackIds = new Set<string>();

  constructor() {
    if (typeof window !== 'undefined') {
      // Listen for browser PWA install prompt
      window.addEventListener('beforeinstallprompt', (e: Event) => {
        e.preventDefault();
        this.deferredPrompt = e as BeforeInstallPromptEvent;
        this.notify();
      });

      window.addEventListener('appinstalled', () => {
        try {
          localStorage.setItem('ykk_pwa_installed', 'true');
        } catch {
          // safe
        }
        this.deferredPrompt = null;
        this.notify();
      });
    }
  }

  public subscribe(listener: InstallListener): () => void {
    this.listeners.push(listener);
    return () => {
      this.listeners = this.listeners.filter((l) => l !== listener);
    };
  }

  private notify() {
    this.listeners.forEach((l) => l());
  }

  public getDeferredPrompt(): BeforeInstallPromptEvent | null {
    return this.deferredPrompt;
  }

  public isStandalone(): boolean {
    if (typeof window === 'undefined') return false;
    return (
      window.matchMedia('(display-mode: standalone)').matches ||
      window.matchMedia('(display-mode: fullscreen)').matches ||
      window.matchMedia('(display-mode: minimal-ui)').matches ||
      (window.navigator as unknown as { standalone?: boolean }).standalone === true ||
      document.referrer.includes('android-app://')
    );
  }

  public isMobileOnly(): boolean {
    if (typeof window === 'undefined') return false;
    const ua = navigator.userAgent || '';
    const isTablet = /iPad|Tablet|(Android(?!.*Mobile))/i.test(ua) || (window.innerWidth >= 768 && (navigator.maxTouchPoints || 0) > 0 && !/iPhone|iPod|Android.*Mobile/i.test(ua));
    if (isTablet) return false;
    return /iPhone|iPod|Android.*Mobile|Mobile|Windows Phone|BlackBerry/i.test(ua) || (window.innerWidth < 768 && (navigator.maxTouchPoints || 0) > 0);
  }

  public isMobileOrTablet(): boolean {
    return this.isMobileOnly();
  }

  public isAppInstalled(): boolean {
    if (typeof window === 'undefined') return false;
    try {
      if (this.isStandalone()) return true;
      if (localStorage.getItem('ykk_pwa_installed') === 'true') return true;
      return false;
    } catch {
      return false;
    }
  }

  // Check if browser/OS reports the app is already installed
  public async checkInstalledState(): Promise<boolean> {
    if (this.isAppInstalled()) return true;
    if (typeof navigator !== 'undefined' && 'getInstalledRelatedApps' in navigator) {
      try {
        const relatedApps = await (navigator as unknown as { getInstalledRelatedApps: () => Promise<unknown[]> }).getInstalledRelatedApps();
        if (relatedApps && relatedApps.length > 0) {
          try {
            localStorage.setItem('ykk_pwa_installed', 'true');
          } catch {
            // safe
          }
          return true;
        }
      } catch {
        // safe ignore
      }
    }
    return false;
  }

  public getMeaningfulSongsCount(): number {
    if (typeof window === 'undefined') return 0;
    try {
      return parseInt(localStorage.getItem('ykk_meaningful_songs_listened') || '0', 10);
    } catch {
      return 0;
    }
  }

  // --- MEANINGFUL SONG LISTENING TRACKER ---
  // Counts only when user listens to a song for >= 20 seconds or completes it
  public recordMeaningfulSong(trackId: string) {
    if (!trackId || this.countedTrackIds.has(trackId)) return;
    this.countedTrackIds.add(trackId);

    const currentCount = this.getMeaningfulSongsCount() + 1;
    try {
      localStorage.setItem('ykk_meaningful_songs_listened', currentCount.toString());
    } catch {
      // safe fallback
    }

    // Every 20 meaningful songs (20, 40, 60, ...), subtly prompt native Chrome Add to Home Screen
    if (currentCount > 0 && currentCount % 20 === 0) {
      this.triggerSubtleNativePrompt();
    }
  }

  // Subtly invokes the native Chrome / Android Add to Home Screen sheet without disruptive modals
  public async triggerSubtleNativePrompt() {
    const isInstalled = await this.checkInstalledState();
    if (isInstalled || this.isStandalone() || this.isAppInstalled()) {
      return;
    }

    if (this.deferredPrompt) {
      try {
        await this.deferredPrompt.prompt();
        const choice = await this.deferredPrompt.userChoice;
        if (choice.outcome === 'accepted') {
          try {
            localStorage.setItem('ykk_pwa_installed', 'true');
          } catch {
            // safe
          }
          this.deferredPrompt = null;
        }
      } catch {
        // Safe ignore
      }
    }
  }

  // Direct trigger if invoked manually
  public async promptInstall(): Promise<'accepted' | 'dismissed' | 'manual_guide'> {
    if (this.deferredPrompt) {
      try {
        await this.deferredPrompt.prompt();
        const choice = await this.deferredPrompt.userChoice;
        if (choice.outcome === 'accepted') {
          try {
            localStorage.setItem('ykk_pwa_installed', 'true');
          } catch {
            // safe
          }
          this.deferredPrompt = null;
          return 'accepted';
        }
        return 'dismissed';
      } catch {
        return 'dismissed';
      }
    }
    return 'manual_guide';
  }
}

export const installManager = new InstallManager();
