import React, { useEffect, useState, useCallback, Suspense } from 'react';
import { BackgroundLayer } from './components/BackgroundLayer';
import { Header } from './components/Header';
import { Hero } from './components/Hero';
import { NotFoundView } from './components/NotFoundView';
import { Player } from './components/Player';
import { NetworkSnackbar } from './components/NetworkSnackbar';
import { SplashLoader } from './components/SplashLoader';
import { InstagramBanner } from './components/InstagramBanner';
import { ErrorBoundary } from './components/ErrorBoundary';
import { musicBrain } from './services/MusicBrain';
import { youtubeProvider } from './services/youtubeProvider';
import { sessionContinuityManager } from './services/sessionContinuityManager';
import { themeManager } from './services/themeManager';
import { ensureEraCatalogLoaded } from './data/playlistData';
import { lazyWithRetry } from './utils/lazyRetry';

// Dynamic code-splitting with automatic retry for dialogs to prevent transient dynamic import failures
const QueueModal = lazyWithRetry(() => import('./components/QueueModal'), 'QueueModal');
const LegalModal = lazyWithRetry(() => import('./components/LegalModal'), 'LegalModal');
const AboutModal = lazyWithRetry(() => import('./components/AboutModal'), 'AboutModal');
const SupportModal = lazyWithRetry(() => import('./components/SupportModal'), 'SupportModal');
const ShareModal = lazyWithRetry(() => import('./components/ShareModal'), 'ShareModal');
const ThemeModal = lazyWithRetry(() => import('./components/ThemeModal'), 'ThemeModal');

// Bulletproof, multi-layered visually hidden YouTube audio engine host.
// The wrapper maintains non-zero dimensions and active DOM attachment with 'visibility: visible'
// to ensure uninterrupted playback and autoplay across Android Chrome, iOS Safari, and WebViews,
// while multi-layer clipping, strict overflow containment, zero-pixel rendering, and negative z-index
// guarantee the iframe NEVER visually leaks under any network, theme, layout, or error state.
const YouTubeHost = React.memo(() => (
  <div
    aria-hidden="true"
    role="presentation"
    tabIndex={-1}
    id="youtube-player-host-container"
    className="fixed top-0 left-0 w-px h-px pointer-events-none overflow-hidden select-none"
    style={{
      position: 'fixed',
      top: 0,
      left: 0,
      width: '1px',
      height: '1px',
      maxWidth: '1px',
      maxHeight: '1px',
      overflow: 'hidden',
      clip: 'rect(0, 0, 0, 0)',
      clipPath: 'inset(50%)',
      WebkitClipPath: 'inset(50%)',
      opacity: 0,
      zIndex: -9999,
      pointerEvents: 'none',
      border: '0 none transparent',
      margin: '-1px',
      padding: 0,
      contain: 'strict',
      userSelect: 'none',
      WebkitUserSelect: 'none',
      visibility: 'visible',
    }}
  >
    {/* Inner dedicated clipping shield layer */}
    <div
      aria-hidden="true"
      role="presentation"
      tabIndex={-1}
      id="youtube-player-clip-shield"
      style={{
        position: 'absolute',
        top: 0,
        left: 0,
        width: '1px',
        height: '1px',
        maxWidth: '1px',
        maxHeight: '1px',
        overflow: 'hidden',
        clip: 'rect(0, 0, 0, 0)',
        clipPath: 'polygon(0px 0px, 0px 0px, 0px 0px, 0px 0px)',
        WebkitClipPath: 'polygon(0px 0px, 0px 0px, 0px 0px, 0px 0px)',
        pointerEvents: 'none',
        border: '0 none transparent',
        margin: 0,
        padding: 0,
        contain: 'strict',
      }}
    >
      <div
        id="youtube-iframe-player-element"
        tabIndex={-1}
        aria-hidden="true"
        style={{
          width: '1px',
          height: '1px',
          maxWidth: '1px',
          maxHeight: '1px',
          border: '0 none transparent',
          outline: 'none',
          pointerEvents: 'none',
          overflow: 'hidden',
          clip: 'rect(0, 0, 0, 0)',
          clipPath: 'inset(50%)',
          WebkitClipPath: 'inset(50%)',
          opacity: 0,
        }}
      />
    </div>
  </div>
));
YouTubeHost.displayName = 'YouTubeHost';

/**
 * Full Yaadon Ka Karwaan Radio Application Shell
 * Only mounted for valid application routes (/, /index.html).
 * Encapsulates playback engine, YouTubeHost, Header, BackgroundLayer, Player, and audio lifecycle.
 */
const RadioApp: React.FC = React.memo(() => {
  const [networkNotice, setNetworkNotice] = useState<string | null>(() => musicBrain.getState().networkNotice);
  const [isQueueOpen, setIsQueueOpen] = useState<boolean>(false);
  const [queueTab, setQueueTab] = useState<import('./types').Era | 'favorites' | undefined>(undefined);
  const [isLegalOpen, setIsLegalOpen] = useState<boolean>(false);
  const [legalTab, setLegalTab] = useState<'privacy' | 'dmca' | 'terms'>('privacy');
  const [isAboutOpen, setIsAboutOpen] = useState<boolean>(false);
  const [isSupportOpen, setIsSupportOpen] = useState<boolean>(false);
  const [isShareOpen, setIsShareOpen] = useState<boolean>(false);
  const [isThemeOpen, setIsThemeOpen] = useState<boolean>(false);
  const [isSplashDone, setIsSplashDone] = useState<boolean>(false);
  const [isFullScreenMode, setIsFullScreenMode] = useState<boolean>(false);

  useEffect(() => {
    // Global user gesture unlock listener for mobile autoplay policies (iOS Safari / in-app browsers)
    // Prepares YouTube provider and unlocks playback audio context exactly once on user interaction
    const handleFirstUserTouch = () => {
      musicBrain.ensureYouTubeProviderInitialized('youtube-iframe-player-element');
      youtubeProvider.unlockPlaybackOnce();
      window.removeEventListener('touchstart', handleFirstUserTouch);
      window.removeEventListener('click', handleFirstUserTouch);
      window.removeEventListener('pointerdown', handleFirstUserTouch);
    };

    window.addEventListener('touchstart', handleFirstUserTouch, { passive: true, once: true });
    window.addEventListener('click', handleFirstUserTouch, { passive: true, once: true });
    window.addEventListener('pointerdown', handleFirstUserTouch, { passive: true, once: true });

    // Smooth Background Playback & Car Bluetooth:
    // Continuous audio allowed across background tabs, minimized windows, and car Bluetooth.
    // Only clean up when the user closes the window or navigates away.
    const handleUnloadCleanup = () => {
      musicBrain.pauseForBackground();
    };

    window.addEventListener('beforeunload', handleUnloadCleanup);

    // Track visit timestamp cleanly without showing intrusive banners
    sessionContinuityManager.checkAndGetReturnMessage();

    // Deep Linking Support: Handle incoming canonical URL parameters (era, song, playlist, view, theme)
    if (typeof window !== 'undefined' && window.location.search) {
      try {
        const params = new URLSearchParams(window.location.search);

        // 1. Era navigation (?era=1960s)
        const eraParam = params.get('era') as import('./types').Era | null;
        if (eraParam && ['1950s', '1960s', '1970s', '1980s', '1990s', '2000s'].includes(eraParam)) {
          musicBrain.selectEra(eraParam);
        }

        // 2. View / Dialog navigation (?view=about, ?view=support, ?view=legal, ?view=queue, ?view=favorites, ?view=theme)
        const viewParam = params.get('view');
        if (viewParam === 'about') setIsAboutOpen(true);
        else if (viewParam === 'support') setIsSupportOpen(true);
        else if (viewParam === 'legal') setIsLegalOpen(true);
        else if (viewParam === 'queue') setIsQueueOpen(true);
        else if (viewParam === 'favorites') { setQueueTab('favorites'); setIsQueueOpen(true); }
        else if (viewParam === 'theme') setIsThemeOpen(true);

        // 3. Theme selection (?theme=railway-sunset)
        const themeParam = params.get('theme') as import('./types').ThemeId | null;
        if (themeParam) {
          themeManager.setTheme(themeParam);
        }

        // 4. Track deep linking (?song=1970s-01)
        const songParam = params.get('song');
        if (songParam) {
          const eraPrefix = songParam.split('-')[0] as import('./types').Era;
          if (['1950s', '1960s', '1970s', '1980s', '1990s', '2000s'].includes(eraPrefix)) {
            ensureEraCatalogLoaded(eraPrefix).then((tracks) => {
              const found = tracks.find((t) => t.id === songParam);
              if (found) {
                musicBrain.playTrack(found);
              }
            });
          }
        }
      } catch {
        // Safe failover for malformed URL parameters
      }
    }

    // Subscribe to MusicBrain state updates for network notices and status
    let prevNotice = musicBrain.getState().networkNotice;
    const unsubscribe = musicBrain.subscribe((newState) => {
      if (newState.networkNotice !== prevNotice) {
        prevNotice = newState.networkNotice;
        setNetworkNotice(newState.networkNotice);
      }
    });

    return () => {
      window.removeEventListener('touchstart', handleFirstUserTouch);
      window.removeEventListener('click', handleFirstUserTouch);
      window.removeEventListener('pointerdown', handleFirstUserTouch);
      window.removeEventListener('beforeunload', handleUnloadCleanup);
      unsubscribe();
    };
  }, []);

  const handleOpenQueue = useCallback((tab?: import('./types').Era | 'favorites') => {
    setQueueTab(tab);
    setIsQueueOpen(true);
  }, []);

  const handleOpenFavorites = useCallback(() => {
    setQueueTab('favorites');
    setIsQueueOpen(true);
  }, []);

  const handleCloseQueue = useCallback(() => {
    setIsQueueOpen(false);
  }, []);

  const handleOpenLegal = useCallback((tab: 'privacy' | 'dmca' | 'terms' = 'privacy') => {
    setLegalTab(tab);
    setIsLegalOpen(true);
  }, []);

  const handleCloseLegal = useCallback(() => {
    setIsLegalOpen(false);
  }, []);

  const handleOpenAbout = useCallback(() => {
    setIsAboutOpen(true);
  }, []);

  const handleCloseAbout = useCallback(() => {
    setIsAboutOpen(false);
  }, []);

  const handleOpenSupport = useCallback(() => {
    setIsSupportOpen(true);
  }, []);

  const handleCloseSupport = useCallback(() => {
    setIsSupportOpen(false);
  }, []);

  const handleOpenShare = useCallback(() => {
    setIsShareOpen(true);
  }, []);

  const handleCloseShare = useCallback(() => {
    setIsShareOpen(false);
  }, []);

  const handleOpenTheme = useCallback(() => {
    setIsThemeOpen(true);
  }, []);

  const handleCloseTheme = useCallback(() => {
    setIsThemeOpen(false);
  }, []);

  const handleDismissNotice = useCallback(() => {
    musicBrain.dismissNetworkNotice();
  }, []);

  const handleFinishSplash = useCallback(() => {
    setIsSplashDone(true);
  }, []);

  const handleToggleFullScreen = useCallback(() => {
    setIsFullScreenMode((prev) => {
      const nextState = !prev;
      if (nextState) {
        musicBrain.dismissNetworkNotice();
        setTimeout(() => {
          musicBrain.setNoticeAutoDismiss(`Full Screen Mode: Era tiles & Player hidden. Tap "Unhide Player" to restore.`);
        }, 50);
      }
      return nextState;
    });
  }, []);

  return (
    <div className="relative min-h-[100vh] min-h-[100dvh] w-full overflow-x-hidden font-sans text-white select-none flex flex-col justify-between bg-zinc-950">
      {/* 0. RETRO VINTAGE RADIO SPLASH SCREEN */}
      {!isSplashDone && <SplashLoader onFinish={handleFinishSplash} />}

      {/* 0.5 INSTAGRAM IN-APP BROWSER NOTICE (Conditional & Dismissible) */}
      <InstagramBanner />

      {/* 1. VISUAL INDIAN STREET ATMOSPHERE BACKGROUND LAYER (MULTI-THEME) */}
      <BackgroundLayer />

      {/* 2. TOP NETWORK / BUFFERING ALERT TOAST */}
      <NetworkSnackbar
        message={networkNotice}
        onDismiss={handleDismissNotice}
      />

      {/* 4. REAL AUDIO ENGINE: YOUTUBE PLAYER CONTAINER (Active Dom Viewport) */}
      <YouTubeHost />

      {/* 5. MINIMAL FLOATING TOP HEADER (Always Visible: Time, Listener Count, Menu) */}
      <Header 
        onOpenAbout={handleOpenAbout} 
        onOpenSupport={handleOpenSupport}
        onOpenShare={handleOpenShare}
        onOpenLegal={handleOpenLegal}
        onOpenFavorites={handleOpenFavorites}
        onOpenTheme={handleOpenTheme}
        isFullScreenMode={isFullScreenMode}
        onToggleFullScreen={handleToggleFullScreen}
      />

      {/* 6. MAIN HERO SECTION (Restored authentic retro radio experience) */}
      <main className="relative z-10 flex-1 flex flex-col items-center justify-center px-3 sm:px-4 pt-14 sm:pt-16 pb-24 sm:pb-32 min-h-[calc(100vh-120px)] min-h-[calc(100dvh-120px)]">
        <Hero />
      </main>

      {/* 7. REFINED FLOATING PLAYER (With Full Screen Immersion & Realtime Unhide Button) */}
      <Player 
        onOpenQueue={handleOpenQueue} 
        isFullScreenMode={isFullScreenMode}
        onToggleFullScreen={handleToggleFullScreen}
      />

      {/* 8. DYNAMICALLY LOADED DIALOGS (Loaded on-demand to preserve peak LCP & minimal TBT) */}
      <Suspense fallback={null}>
        {isQueueOpen && (
          <QueueModal
            isOpen={isQueueOpen}
            onClose={handleCloseQueue}
            initialTab={queueTab}
          />
        )}

        {isThemeOpen && (
          <ThemeModal
            isOpen={isThemeOpen}
            onClose={handleCloseTheme}
          />
        )}

        {isLegalOpen && (
          <LegalModal
            isOpen={isLegalOpen}
            onClose={handleCloseLegal}
            defaultTab={legalTab}
          />
        )}

        {isAboutOpen && (
          <AboutModal
            isOpen={isAboutOpen}
            onClose={handleCloseAbout}
            onOpenShare={handleOpenShare}
          />
        )}

        {isSupportOpen && (
          <SupportModal
            isOpen={isSupportOpen}
            onClose={handleCloseSupport}
          />
        )}

        {isShareOpen && (
          <ShareModal
            isOpen={isShareOpen}
            onClose={handleCloseShare}
          />
        )}
      </Suspense>
    </div>
  );
});
RadioApp.displayName = 'RadioApp';

/**
 * Validates whether the incoming pathname is an authentic application route.
 * In Yaadon Ka Karwaan, all deep links (eras, songs, views, themes) are query parameters on / or /index.html.
 */
const isKnownRoute = (pathname: string): boolean => {
  return pathname === '/' || pathname === '/index.html';
};

export function App() {
  const [isNotFound, setIsNotFound] = useState<boolean>(() => {
    if (typeof window === 'undefined') return false;
    return !isKnownRoute(window.location.pathname);
  });

  useEffect(() => {
    const handlePopState = () => {
      setIsNotFound(!isKnownRoute(window.location.pathname));
    };
    window.addEventListener('popstate', handlePopState);
    return () => window.removeEventListener('popstate', handlePopState);
  }, []);

  const handleGoHome = useCallback(() => {
    if (typeof window !== 'undefined') {
      window.history.pushState({}, '', '/');
    }
    setIsNotFound(false);
  }, []);

  const handlePlayRandomEra = useCallback(() => {
    const allEras: import('./types').Era[] = ['1950s', '1960s', '1970s', '1980s', '1990s', '2000s'];
    const randomEra = allEras[Math.floor(Math.random() * allEras.length)];
    if (typeof window !== 'undefined') {
      window.history.pushState({}, '', `/?era=${randomEra}`);
    }
    musicBrain.selectEra(randomEra);
    setIsNotFound(false);
  }, []);

  return (
    <ErrorBoundary>
      {isNotFound ? (
        <NotFoundView
          onGoHome={handleGoHome}
          onPlayRandomEra={handlePlayRandomEra}
        />
      ) : (
        <RadioApp />
      )}
    </ErrorBoundary>
  );
}

export default App;
