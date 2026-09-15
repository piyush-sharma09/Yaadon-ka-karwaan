// Service Worker for Yaadon Ka Karwaan PWA
const CACHE_NAME = 'ykk-static-v9.0';

// Core shell assets pre-cached on install (strictly static UI shell, icons, manifest)
const STATIC_ASSETS = [
  '/',
  '/index.html',
  '/manifest.webmanifest',
  '/favicon.ico',
  '/favicon-32x32.png',
  '/apple-touch-icon.png',
  '/icon-192.png',
  '/icon-512.png',
  '/appicon-256.webp',
  '/weblogo.png'
];

/**
 * Determine if a request must strictly bypass the Service Worker.
 * Never intercepts non-GET, APIs, YouTube, video/audio streams, or media CDNs.
 */
function shouldBypass(url, request) {
  // 1. Bypass all non-GET requests
  if (request.method !== 'GET') {
    return true;
  }

  const hostname = url.hostname.toLowerCase();
  const pathname = url.pathname.toLowerCase();

  // 2. Never cache API routes
  if (pathname.startsWith('/api/') || pathname === '/api') {
    return true;
  }

  // 3. Never cache YouTube, Google Video, or YTIMG domains
  if (
    hostname.includes('youtube.com') ||
    hostname.includes('youtube-nocookie.com') ||
    hostname.includes('googlevideo.com') ||
    hostname.includes('ytimg.com')
  ) {
    return true;
  }

  // 4. Never cache audio/video streams or byte-range requests
  if (
    request.destination === 'video' ||
    request.destination === 'audio' ||
    request.headers.get('range') ||
    /\.(mp3|mp4|webm|m4a|ogg|wav|aac|flac|m3u8|mpd|ts)$/i.test(pathname)
  ) {
    return true;
  }

  // 5. Never intercept SEO meta documents, sitemaps, robots, or well-known machine manifests
  if (
    pathname === '/sitemap.xml' ||
    pathname === '/sitemap.xsl' ||
    pathname === '/robots.txt' ||
    pathname === '/llms.txt' ||
    pathname === '/openapi.yaml' ||
    pathname.startsWith('/.well-known/') ||
    pathname.endsWith('.xml') ||
    pathname.endsWith('.xsl')
  ) {
    return true;
  }

  return false;
}

/**
 * Determine if a request qualifies as an eligible static asset to cache.
 * Whitelist:
 * - /assets/*.js
 * - /assets/*.css
 * - .webp, .avif, .png, .jpg/.jpeg, .svg, .ico
 * - Fonts (.woff2, .ttf)
 * - Web App Manifest
 */
function isStaticAsset(url, request) {
  const pathname = url.pathname.toLowerCase();
  const hostname = url.hostname.toLowerCase();

  // 1. Bundled / Fingerprinted scripts & stylesheets: /assets/*.js, /assets/*.css
  if (pathname.startsWith('/assets/') && (pathname.endsWith('.js') || pathname.endsWith('.css'))) {
    return true;
  }

  // 2. Static images: .webp, .avif, .png, .jpg, .jpeg, .svg, .ico
  if (
    request.destination === 'image' ||
    /\.(webp|avif|png|jpe?g|svg|ico)$/i.test(pathname)
  ) {
    return true;
  }

  // 3. Fonts: .woff2, .ttf, .eot, .otf (and Google Fonts CDN woff2 & CSS)
  if (
    request.destination === 'font' ||
    /\.(woff2?|ttf|eot|otf)$/i.test(pathname) ||
    hostname === 'fonts.gstatic.com' ||
    hostname.endsWith('.gstatic.com') ||
    hostname === 'fonts.googleapis.com'
  ) {
    return true;
  }

  // 4. Web App Manifest
  if (pathname.endsWith('manifest.webmanifest') || pathname.endsWith('manifest.json')) {
    return true;
  }

  return false;
}

// Install Event: Pre-cache core app shell assets and skip waiting immediately
self.addEventListener('install', (event) => {
  self.skipWaiting();
  event.waitUntil(
    caches.open(CACHE_NAME).then((cache) => {
      return cache.addAll(STATIC_ASSETS).catch(() => {
        // Graceful fallback if network is weak during installation
      });
    })
  );
});

// Activate Event: Clean up outdated cache stores and claim clients immediately
self.addEventListener('activate', (event) => {
  event.waitUntil(
    caches.keys().then((cacheNames) => {
      return Promise.all(
        cacheNames
          .filter((name) => name !== CACHE_NAME)
          .map((name) => caches.delete(name))
      );
    }).then(() => self.clients.claim())
  );
});

// Fetch Event: Handles Network-First for HTML navigation and Cache-First for static assets
self.addEventListener('fetch', (event) => {
  const request = event.request;
  const url = new URL(request.url);

  // 1. Strictly bypass prohibited destinations, APIs, and streaming media
  if (shouldBypass(url, request)) {
    return;
  }

  // 2. HTML / Navigation requests: Strict Network-First strategy
  // Always attempts network first; does NOT cache arbitrary visited HTML pages.
  // Falls back to pre-cached app shell ('/index.html') only when offline.
  const isHtmlNavigation =
    request.mode === 'navigate' ||
    request.destination === 'document' ||
    (request.headers.get('accept') && request.headers.get('accept').includes('text/html'));

  if (isHtmlNavigation) {
    event.respondWith(
      fetch(request).catch(async () => {
        // Offline fallback: serve cached app shell (index.html)
        try {
          const cached = (await caches.match('/index.html')) || (await caches.match('/'));
          if (cached) {
            return cached;
          }
        } catch {
          // Ignore cache match errors during fallback
        }
        return new Response(
          '<!DOCTYPE html><html lang="hi"><head><meta charset="utf-8"><meta name="viewport" content="width=device-width,initial-scale=1.0"><title>Radio Signal Offline | Yaadon Ka Karwaan</title><style>*{box-sizing:border-box;margin:0;padding:0}body{background:#120b08;color:#fef3c7;font-family:-apple-system,BlinkMacSystemFont,"Segoe UI",Roboto,sans-serif;min-height:100vh;display:flex;align-items:center;justify-content:center;padding:1.5rem;text-align:center}.card{background:rgba(24,15,10,.95);border:1px solid rgba(245,158,11,.3);border-radius:1.5rem;padding:2.5rem 2rem;max-width:440px;width:100%;box-shadow:0 20px 50px rgba(0,0,0,.8)}.badge{display:inline-block;padding:.25rem .75rem;background:rgba(245,158,11,.15);border:1px solid rgba(245,158,11,.4);color:#fbbf24;font-size:.75rem;font-weight:700;letter-spacing:.05em;border-radius:9999px;margin-bottom:1rem;text-transform:uppercase}h1{font-size:1.5rem;font-weight:700;color:#fef3c7;margin-bottom:.5rem;font-family:Georgia,serif}p{font-size:.875rem;color:#d1d5db;line-height:1.6;margin-bottom:1.5rem}.btn-group{display:flex;gap:.75rem;justify-content:center;flex-wrap:wrap}.btn{padding:.75rem 1.5rem;border-radius:.75rem;font-size:.875rem;font-weight:700;cursor:pointer;text-decoration:none;transition:all .2s;border:none}.btn-primary{background:linear-gradient(135deg,#fbbf24,#f59e0b);color:#120b08}.btn-secondary{background:rgba(255,255,255,.1);color:#fef3c7;border:1px solid rgba(255,255,255,.2)}</style></head><body><div class="card"><div class="badge">Radio Signal Lost</div><h1>यादों का कारवाँ</h1><p>Radio broadcast is currently unavailable offline. Please check your internet connection to tune back into timeless Bollywood memories.</p><div class="btn-group"><button class="btn btn-primary" onclick="window.location.reload()">Retry Connection</button><a class="btn btn-secondary" href="/">Go Home</a></div></div></body></html>',
          {
            status: 503,
            statusText: 'Service Unavailable',
            headers: { 'Content-Type': 'text/html; charset=utf-8' },
          }
        );
      })
    );
    return;
  }

  // 3. Non-static assets: do NOT cache arbitrary GET requests; pass directly to network
  if (!isStaticAsset(url, request)) {
    return;
  }

  // 4. Static Assets: Cache-First strategy
  // Checks cache first; if absent, fetches from network, stores in cache, and returns response.
  event.respondWith(
    caches
      .match(request)
      .catch(() => null)
      .then((cachedResponse) => {
        if (cachedResponse) {
          return cachedResponse;
        }

        return fetch(request)
          .then((networkResponse) => {
            if (!networkResponse) {
              return new Response(null, { status: 404, statusText: 'Not Found' });
            }

            if (
              networkResponse.status === 200 &&
              (networkResponse.type === 'basic' || networkResponse.type === 'cors')
            ) {
              const responseToCache = networkResponse.clone();
              caches.open(CACHE_NAME).then((cache) => {
                cache.put(request, responseToCache).catch(() => {
                  // Ignore cache quota or storage write errors
                });
              });
            }

            return networkResponse;
          })
          .catch(async () => {
            // Offline fallback for static assets: return cached copy if available
            try {
              const fallback = await caches.match(request);
              if (fallback) {
                return fallback;
              }
            } catch {
              // Ignore cache match errors during fallback
            }

            // Return a safe HTTP error response instead of Response.error().
            // Response.error() reports a synthesized network failure that logs "blocked fetch request" in DevTools.
            // A clean 504 allows natural browser font fallback and prevents console errors.
            return new Response(null, {
              status: 504,
              statusText: 'Gateway Timeout',
            });
          });
      })
  );
});
