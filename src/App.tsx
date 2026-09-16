import React, { useEffect, useState, useCallback, Suspense } from 'react';
import { BackgroundLayer } from './components/BackgroundLayer';
import { Header } from './components/Header';
import { Hero } from './components/Hero';
import { EraSeoSection } from './components/EraSeoSection';
import { NotFoundView } from './components/NotFoundView';
import { Player } from './components/Player';
import { NetworkSnackbar } from './components/NetworkSnackbar';
import { OfflineScreen } from './components/OfflineScreen';
import { SplashLoader } from './components/SplashLoader';
import { InstagramBanner } from './components/InstagramBanner';
import { ErrorBoundary } from './components/ErrorBoundary';
import { useNetworkQuality } from './hooks/useNetworkQuality';
import { musicBrain } from './services/MusicBrain';
import { youtubeProvider } from './services/youtubeProvider';
import { sessionContinuityManager } from './services/sessionContinuityManager';
import { themeManager } from './services/themeManager';
import { ensureEraCatalogLoaded } from './data/playlistData';
import { lazyWithRetry } from './utils/lazyRetry';
import { 
  RouteType, 
  parseRoute, 
  getRouteTitle, 
  getCanonicalUrl,
  updateRouteSeo,
  navigate, 
  replaceRoute, 
  VALID_ERAS 
} from './router';

// Lazy-loaded dedicated screen components to preserve lightweight initial homepage load
const QueueScreen = lazyWithRetry(() => import('./screens/QueueScreen'), 'QueueScreen');
const ThemeScreen = lazyWithRetry(() => import('./screens/ThemeScreen'), 'ThemeScreen');
const SupportScreen = lazyWithRetry(() => import('./screens/SupportScreen'), 'SupportScreen');
const AboutScreen = lazyWithRetry(() => import('./screens/AboutScreen'), 'AboutScreen');
const LegalScreen = lazyWithRetry(() => import('./screens/LegalScreen'), 'LegalScreen');
const MenuScreen = lazyWithRetry(() => import('./screens/MenuScreen'), 'MenuScreen');
const ArtistScreen = lazyWithRetry(() => import('./screens/ArtistScreen'), 'ArtistScreen');
const SongScreen = lazyWithRetry(() => import('./screens/SongScreen'), 'SongScreen');
const DiscoveryHubScreen = lazyWithRetry(() => import('./screens/DiscoveryHubScreen'), 'DiscoveryHubScreen');
const ShareModal = lazyWithRetry(() => import('./components/ShareModal'), 'ShareModal');

// Bulletproof, multi-layered visually hidden YouTube audio engine host.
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

interface RadioAppProps {
  route: RouteType;
}

/**
 * Full Yaadon Ka Karwaan Radio Application Shell
 * Only mounted for valid application routes (/, /<era>era, /<era>, /menu*).
 * Encapsulates persistent playback engine, YouTubeHost, and smooth screen transitions.
 */
const RadioApp: React.FC<RadioAppProps> = React.memo(({ route }) => {
  const { isOffline, isSlowConnection, retryConnection } = useNetworkQuality();
  const [networkNotice, setNetworkNotice] = useState<string | null>(() => musicBrain.getState().networkNotice);
  const [isShareOpen, setIsShareOpen] = useState<boolean>(false);
  const [isSplashDone, setIsSplashDone] = useState<boolean>(false);
  const [isFullScreenMode, setIsFullScreenMode] = useState<boolean>(false);

  const activeNetworkNotice = isSlowConnection
    ? 'Slow connection — Trying to load smoothly…'
    : networkNotice;

  // Initialize playback unlock and deep link handling
  useEffect(() => {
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

    const handleUnloadCleanup = () => {
      musicBrain.pauseForBackground();
    };
    window.addEventListener('beforeunload', handleUnloadCleanup);

    sessionContinuityManager.checkAndGetReturnMessage();

    // Legacy query parameter migration on startup (non-destructive URL canonicalization)
    if (typeof window !== 'undefined' && window.location.search) {
      try {
        const params = new URLSearchParams(window.location.search);

        const viewParam = params.get('view');
        if (viewParam === 'about') {
          replaceRoute('/menu-about');
        } else if (viewParam === 'support') {
          replaceRoute('/menu-support');
        } else if (viewParam === 'legal') {
          replaceRoute('/menu-legal');
        } else if (viewParam === 'theme') {
          replaceRoute('/menu-theme');
        } else if (viewParam === 'favorites') {
          replaceRoute('/menu-favorites');
        } else if (viewParam === 'queue') {
          replaceRoute(`/${musicBrain.getState().selectedEra}`);
        }

        const eraParam = params.get('era') as import('./types').Era | null;
        if (eraParam && VALID_ERAS.includes(eraParam)) {
          musicBrain.selectEra(eraParam);
          if (!viewParam) {
            replaceRoute(`/${eraParam}era`);
          }
        }

        const themeParam = params.get('theme') as import('./types').ThemeId | null;
        if (themeParam) {
          themeManager.setTheme(themeParam);
        }

        // Track deep linking (?song=1970s-01) is state, not a screen route
        const songParam = params.get('song');
        if (songParam) {
          const eraPrefix = songParam.split('-')[0] as import('./types').Era;
          if (VALID_ERAS.includes(eraPrefix)) {
            ensureEraCatalogLoaded(eraPrefix).then((tracks) => {
              const found = tracks.find((t) => t.id === songParam);
              if (found) {
                musicBrain.playTrack(found);
              }
            });
          }
        }
      } catch {
        // Safe failover
      }
    }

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

  // Synchronize active era state when route changes
  useEffect(() => {
    if (route.type === 'era-landing' || route.type === 'era-queue') {
      const current = musicBrain.getState().selectedEra;
      if (current !== route.era) {
        musicBrain.selectEra(route.era);
      }
    }
  }, [route]);

  const handleOpenShare = useCallback(() => {
    setIsShareOpen(true);
  }, []);

  const handleCloseShare = useCallback(() => {
    setIsShareOpen(false);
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

  // Determine which screen view is currently active
  const isHomeOrEraLanding = route.type === 'home' || route.type === 'era-landing';

  return (
    <div className="relative min-h-[100vh] min-h-[100dvh] w-full overflow-x-hidden font-sans text-white select-none flex flex-col justify-between bg-zinc-950">
      {/* 0. RETRO VINTAGE RADIO SPLASH SCREEN */}
      {!isSplashDone && <SplashLoader onFinish={handleFinishSplash} />}

      {/* 0.5 INSTAGRAM IN-APP BROWSER NOTICE */}
      <InstagramBanner />

      {/* 1. VISUAL INDIAN STREET ATMOSPHERE BACKGROUND LAYER (MULTI-THEME) */}
      <BackgroundLayer />

      {/* OFFLINE SCREEN (Non-destructive, auto-restores when reconnected) */}
      {isOffline && <OfflineScreen onRetry={retryConnection} />}

      {/* 2. TOP NETWORK / BUFFERING ALERT TOAST */}
      <NetworkSnackbar
        message={activeNetworkNotice}
        onDismiss={handleDismissNotice}
      />

      {/* 3. REAL AUDIO ENGINE: PERSISTENT YOUTUBE PLAYER CONTAINER (Active DOM) */}
      <YouTubeHost />

      {/* 4. MAIN ACTIVE SCREEN VIEW */}
      {isHomeOrEraLanding ? (
        <>
          {/* FLOATING TOP HEADER */}
          <Header 
            onOpenShare={handleOpenShare}
            isFullScreenMode={isFullScreenMode}
            onToggleFullScreen={handleToggleFullScreen}
          />

          {/* MAIN HERO SECTION (Radio home & era landing experience) */}
          <main className={`relative z-10 flex-1 flex flex-col items-center justify-center px-3 sm:px-4 pt-14 sm:pt-16 pb-24 sm:pb-32 ${
            route.type === 'era-landing' 
              ? 'min-h-[100vh] min-h-[100dvh]' 
              : 'min-h-[calc(100vh-120px)] min-h-[calc(100dvh-120px)]'
          }`}>
            <Hero era={route.type === 'era-landing' ? route.era : null} />
          </main>

          {/* COMPACT SEMANTIC SEO CONTENT SECTION (Only for era landing routes, cleanly below the radio stage) */}
          {route.type === 'era-landing' && (
            <EraSeoSection era={route.era} />
          )}

          {/* FLOATING PLAYER DECK */}
          <Player 
            isFullScreenMode={isFullScreenMode}
            onToggleFullScreen={handleToggleFullScreen}
          />
        </>
      ) : (
        /* DEDICATED FULL-SCREEN DESTINATIONS (Real screens, no modal overlays) */
        <div className="relative z-30 flex-1 w-full flex flex-col">
          <Suspense fallback={null}>
            {route.type === 'era-queue' && (
              <QueueScreen activeTab={route.era} onBack={() => navigate(`/${route.era}era`)} />
            )}

            {route.type === 'menu-favorites' && (
              <QueueScreen activeTab="favorites" onBack={() => navigate('/')} />
            )}

            {route.type === 'menu-theme' && (
              <ThemeScreen onBack={() => navigate('/')} />
            )}

            {route.type === 'menu-support' && (
              <SupportScreen onBack={() => navigate('/')} />
            )}

            {route.type === 'menu-about' && (
              <AboutScreen onBack={() => navigate('/')} onOpenShare={handleOpenShare} />
            )}

            {route.type === 'menu-legal' && (
              <LegalScreen defaultTab={route.tab} onBack={() => navigate('/')} />
            )}

            {route.type === 'menu' && (
              <MenuScreen 
                onOpenShare={handleOpenShare} 
                isFullScreenMode={isFullScreenMode}
                onToggleFullScreen={handleToggleFullScreen}
                onBack={() => navigate('/')} 
              />
            )}

            {route.type === 'artist' && (
              <ArtistScreen slug={route.slug} onBack={() => navigate('/menu')} />
            )}

            {route.type === 'song' && (
              <SongScreen slug={route.slug} onBack={() => navigate('/')} />
            )}

            {route.type === 'hub' && (
              <DiscoveryHubScreen slug={route.slug} onBack={() => navigate('/menu')} />
            )}
          </Suspense>
        </div>
      )}

      {/* 5. SHARE ACTION DIALOG (Remains a transient action dialog) */}
      <Suspense fallback={null}>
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

export function App() {
  const [route, setRoute] = useState<RouteType>(() => {
    if (typeof window === 'undefined') return { type: 'home' };
    return parseRoute(window.location.pathname);
  });

  useEffect(() => {
    const handlePopState = () => {
      const nextRoute = parseRoute(window.location.pathname);
      setRoute(nextRoute);
      updateRouteSeo(nextRoute);
    };

    // Set initial document title and canonical URL
    updateRouteSeo(route);

    window.addEventListener('popstate', handlePopState);
    return () => window.removeEventListener('popstate', handlePopState);
  }, []);

  // Synchronize document title and canonical URL on route changes
  useEffect(() => {
    updateRouteSeo(route);
  }, [route]);

  const handleGoHome = useCallback(() => {
    navigate('/');
  }, []);

  const handlePlayRandomEra = useCallback(() => {
    const randomEra = VALID_ERAS[Math.floor(Math.random() * VALID_ERAS.length)];
    musicBrain.selectEra(randomEra);
    navigate(`/${randomEra}era`);
  }, []);

  // Strict 404 Isolation: Unknown paths render ONLY NotFoundView
  // YouTubeHost, Player, Header, BackgroundLayer, Hero, SplashLoader are NEVER mounted
  if (route.type === '404') {
    return (
      <ErrorBoundary>
        <NotFoundView
          onGoHome={handleGoHome}
          onPlayRandomEra={handlePlayRandomEra}
        />
      </ErrorBoundary>
    );
  }

  // Valid application routes mount RadioApp
  return (
    <ErrorBoundary>
      <RadioApp route={route} />
    </ErrorBoundary>
  );
}

export default App;
