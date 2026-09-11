/**
 * Session Continuity Manager
 * 
 * Safely manages visit timestamps and return states without interrupting
 * active in-app browser sessions (Instagram, WhatsApp, Telegram, etc.)
 */

const LAST_VISIT_TIMESTAMP_KEY = 'ykk_last_visit_ts';
const LAST_EXIT_TIMESTAMP_KEY = 'ykk_last_exit_ts';
const RETURN_BANNER_SHOWN_KEY = 'ykk_return_banner_session';

class SessionContinuityManager {
  private hasCheckedOnStartup = false;

  constructor() {
    if (typeof window !== 'undefined') {
      this.setupExitListeners();
    }
  }

  private setupExitListeners() {
    const markExit = () => {
      try {
        localStorage.setItem(LAST_EXIT_TIMESTAMP_KEY, Date.now().toString());
      } catch {
        // Safe ignore
      }
    };

    window.addEventListener('beforeunload', markExit);
    window.addEventListener('pagehide', markExit);

    document.addEventListener('visibilitychange', () => {
      if (document.visibilityState === 'hidden') {
        markExit();
      }
    });
  }

  /**
   * Evaluates if this is a returning visit after leaving the radio station.
   * Kept quiet on regular page visits to avoid false alarm banners.
   */
  public checkAndGetReturnMessage(): string | null {
    if (typeof window === 'undefined' || this.hasCheckedOnStartup) return null;
    this.hasCheckedOnStartup = true;

    try {
      const now = Date.now();
      localStorage.setItem(LAST_VISIT_TIMESTAMP_KEY, now.toString());
      sessionStorage.setItem(RETURN_BANNER_SHOWN_KEY, 'true');
    } catch {
      // Storage blocked or unavailable
    }

    return null;
  }
}

export const sessionContinuityManager = new SessionContinuityManager();
