import 'dotenv/config';
import express, { Request, Response, NextFunction } from 'express';
import compression from 'compression';
import path from 'path';
import fs from 'fs';
import { createServer as createViteServer } from 'vite';
import { emailRouter } from './server/emailRouter';
import { 
  parseRoute, 
  getRouteTitle, 
  getRouteDescription, 
  getCanonicalUrl, 
  VALID_ERAS 
} from './src/router';
import {
  getArtistBySlug,
  getSongBySlug,
  getFeaturedArtists,
  getLandmarkSongs,
  getSongSlug,
  VALID_HUBS,
} from './src/data/catalogDirectory';

const app = express();
const rawPort = process.env.PORT ? parseInt(process.env.PORT, 10) : 3000;
const PORT = Number.isFinite(rawPort) && rawPort > 0 ? rawPort : 3000;
const isProduction = process.env.NODE_ENV === 'production' || (typeof __filename !== 'undefined' && __filename.includes('dist'));

export const CANONICAL_ROUTES = new Set([
  '/',
  '/index.html',
  '/1950sera',
  '/1960sera',
  '/1970sera',
  '/1980sera',
  '/1990sera',
  '/2000sera',
  '/1950s',
  '/1960s',
  '/1970s',
  '/1980s',
  '/1990s',
  '/2000s',
  '/menu',
  '/menu-favorites',
  '/menu-theme',
  '/menu-support',
  '/menu-about',
  '/menu-legal',
  ...VALID_HUBS.map((h) => `/${h}`),
  ...getFeaturedArtists().map((a) => `/artist/${a.slug}`),
  ...getLandmarkSongs().map((s) => `/song/${getSongSlug(s)}`),
]);

// Trust reverse proxy (Cloud Run, Nginx, Caddy, Load Balancers)
app.set('trust proxy', 1);

// Force HTTPS in production environments
if (isProduction) {
  app.use((req: Request, res: Response, next: NextFunction) => {
    const proto = req.headers['x-forwarded-proto'];
    if (proto && proto === 'http') {
      const host = req.headers.host || 'yaadon-ka-karwaan.online';
      return res.redirect(301, `https://${host}${req.originalUrl}`);
    }
    next();
  });
}

// Gzip & Brotli HTTP compression for rapid network transfer
app.use(compression({
  threshold: 1024,
  level: 6,
}) as unknown as express.RequestHandler);

// Security Headers Middleware
app.use((_req: Request, res: Response, next: NextFunction) => {
  const scriptSrc = isProduction
    ? "script-src 'self' 'unsafe-inline' https://static.cloudflareinsights.com https://www.googletagmanager.com https://www.youtube.com https://www.youtube-nocookie.com https://s.ytimg.com https://*.youtube.com https://*.ytimg.com;"
    : "script-src 'self' 'unsafe-inline' 'unsafe-eval' https://static.cloudflareinsights.com https://www.googletagmanager.com https://www.youtube.com https://www.youtube-nocookie.com https://s.ytimg.com https://*.youtube.com https://*.ytimg.com;";

  const scriptSrcElem = isProduction
    ? "script-src-elem 'self' 'unsafe-inline' https://static.cloudflareinsights.com https://www.googletagmanager.com https://www.youtube.com https://www.youtube-nocookie.com https://s.ytimg.com https://*.youtube.com https://*.ytimg.com;"
    : "script-src-elem 'self' 'unsafe-inline' 'unsafe-eval' https://static.cloudflareinsights.com https://www.googletagmanager.com https://www.youtube.com https://www.youtube-nocookie.com https://s.ytimg.com https://*.youtube.com https://*.ytimg.com;";

  const defaultSrc = isProduction
    ? "default-src 'self';"
    : "default-src 'self' https: data: blob: 'unsafe-inline' 'unsafe-eval';";

  // Frame ancestors: In production lock strictly to 'self' (zero third parties allowed)
  // In development/preview allow AI Studio and Codespaces preview containers
  let frameAncestors = isProduction
    ? "frame-ancestors 'self';"
    : "frame-ancestors 'self' https://ai.studio https://*.google.com https://*.run.app https://*.googleusercontent.com https://*.github.dev https://*.githubpreview.dev;";
  if (process.env.FRAME_ANCESTORS) {
    const raw = process.env.FRAME_ANCESTORS.trim();
    frameAncestors = raw.startsWith('frame-ancestors') ? raw : `frame-ancestors ${raw}`;
    if (!frameAncestors.endsWith(';')) frameAncestors += ';';
  }

  const connectSrc = isProduction
    ? "connect-src 'self' https://www.google-analytics.com https://*.google-analytics.com https://*.analytics.google.com https://www.googletagmanager.com https://www.youtube.com https://*.youtube.com https://*.googlevideo.com https://fonts.googleapis.com https://fonts.gstatic.com https://*.gstatic.com https://cloudflareinsights.com https://*.cloudflareinsights.com https://static.cloudflareinsights.com https://api.qrserver.com https://yaadon-ka-karwaan.online;"
    : "connect-src 'self' https: wss: ws:;";

  res.setHeader(
    'Content-Security-Policy',
    `${defaultSrc} ` +
    `${scriptSrc} ` +
    `${scriptSrcElem} ` +
    "style-src 'self' 'unsafe-inline' https://fonts.googleapis.com; " +
    "style-src-elem 'self' 'unsafe-inline' https://fonts.googleapis.com; " +
    "font-src 'self' https://fonts.gstatic.com https://*.gstatic.com data:; " +
    "img-src 'self' data: blob: https://*.ytimg.com https://*.google.com https://*.googleusercontent.com https://api.qrserver.com https://yaadon-ka-karwaan.online https://www.google-analytics.com; " +
    "media-src 'self' data: blob: https://*.googlevideo.com https://*.youtube.com; " +
    "frame-src 'self' https://www.youtube.com https://www.youtube-nocookie.com https://*.youtube.com; " +
    "worker-src 'self' blob:; " +
    `${frameAncestors} ` +
    `${connectSrc} ` +
    "base-uri 'self'; " +
    "form-action 'self';"
  );
  res.setHeader('X-Content-Type-Options', 'nosniff');
  res.setHeader('X-Frame-Options', 'SAMEORIGIN');
  res.setHeader('X-XSS-Protection', '0');
  res.setHeader('Referrer-Policy', 'strict-origin-when-cross-origin');
  res.setHeader('Cross-Origin-Opener-Policy', 'same-origin-allow-popups');
  res.setHeader('Permissions-Policy', 'camera=(), microphone=(), geolocation=(), autoplay=*');
  res.setHeader('Content-Signal', 'search=yes, ai-input=yes, ai-train=no, use=reference');
  if (isProduction) {
    res.setHeader('Strict-Transport-Security', 'max-age=31536000; includeSubDomains; preload');
  }
  next();
});

// JSON and Text Body Parsers with strict limit
app.use(express.json({ limit: '10kb' }));
app.use(express.text({ type: ['text/plain', 'application/json'], limit: '10kb' }));

// Serve Public Static Files
const publicDir = path.join(process.cwd(), 'public');

// Helper function to set explicit content types and CORS headers for static files
const setStaticFileHeaders = (res: Response, filePath: string) => {
  // Broad CORS headers to allow loading in Codespaces, iframes, preview domains & PWA install
  res.setHeader('Access-Control-Allow-Origin', '*');
  res.setHeader('Access-Control-Allow-Methods', 'GET, HEAD, OPTIONS');
  res.setHeader('Access-Control-Allow-Headers', '*');
  res.setHeader('Timing-Allow-Origin', '*');

  // Enforce correct MIME types for modern formats and assets unrecognized by older MIME packages
  if (filePath.endsWith('.avif')) {
    res.setHeader('Content-Type', 'image/avif');
  } else if (filePath.endsWith('.webp')) {
    res.setHeader('Content-Type', 'image/webp');
  } else if (filePath.endsWith('.png')) {
    res.setHeader('Content-Type', 'image/png');
  } else if (filePath.endsWith('.jpg') || filePath.endsWith('.jpeg')) {
    res.setHeader('Content-Type', 'image/jpeg');
  } else if (filePath.endsWith('.svg')) {
    res.setHeader('Content-Type', 'image/svg+xml');
  } else if (filePath.endsWith('.ico')) {
    res.setHeader('Content-Type', 'image/x-icon');
  } else if (filePath.endsWith('.webmanifest')) {
    res.setHeader('Content-Type', 'application/manifest+json; charset=utf-8');
  } else if (filePath.endsWith('.json')) {
    res.setHeader('Content-Type', 'application/json; charset=utf-8');
  } else if (filePath.endsWith('.xml')) {
    res.setHeader('Content-Type', 'application/xml; charset=utf-8');
  } else if (filePath.endsWith('.xsl')) {
    res.setHeader('Content-Type', 'text/xsl; charset=utf-8');
  } else if (filePath.endsWith('.txt')) {
    res.setHeader('Content-Type', 'text/plain; charset=utf-8');
  } else if (filePath.endsWith('.yaml') || filePath.endsWith('.yml')) {
    res.setHeader('Content-Type', 'text/yaml; charset=utf-8');
  } else if (filePath.endsWith('.csv')) {
    res.setHeader('Content-Type', 'text/csv; charset=utf-8');
  } else if (filePath.endsWith('.js') || filePath.endsWith('.mjs')) {
    res.setHeader('Content-Type', 'application/javascript; charset=utf-8');
  } else if (filePath.endsWith('.css')) {
    res.setHeader('Content-Type', 'text/css; charset=utf-8');
  } else if (filePath.endsWith('.woff2')) {
    res.setHeader('Content-Type', 'font/woff2');
  } else if (filePath.endsWith('.woff')) {
    res.setHeader('Content-Type', 'font/woff');
  } else if (filePath.endsWith('.ttf')) {
    res.setHeader('Content-Type', 'font/ttf');
  }

  // Caching and critical preloads
  if (filePath.endsWith('.html')) {
    res.setHeader('Cache-Control', 'public, max-age=0, s-maxage=3600, must-revalidate, stale-while-revalidate=86400');
    res.setHeader('Link', '<https://fonts.googleapis.com>; rel=preconnect, <https://fonts.gstatic.com>; rel=preconnect; crossorigin');
  } else if (filePath.endsWith('sw.js')) {
    res.setHeader('Cache-Control', 'no-cache, no-store, must-revalidate');
    res.setHeader('Service-Worker-Allowed', '/');
  } else if (filePath.endsWith('sitemap.xml') || filePath.endsWith('robots.txt') || filePath.endsWith('llms.txt') || filePath.endsWith('ai-plugin.json') || filePath.endsWith('openapi.yaml')) {
    res.setHeader('Cache-Control', 'public, max-age=86400, stale-while-revalidate=86400');
  } else if (/\.(webp|avif|png|jpg|jpeg|svg|ico)$/i.test(filePath)) {
    res.setHeader('Cache-Control', 'public, max-age=86400, stale-while-revalidate=604800');
  } else if (/\.(txt|xml|csv|yaml|yml)$/i.test(filePath)) {
    res.setHeader('Cache-Control', 'public, max-age=86400, stale-while-revalidate=86400');
  }
};

const staticOptions = {
  maxAge: isProduction ? '30d' : 0,
  etag: true,
  dotfiles: 'allow' as const,
  setHeaders: setStaticFileHeaders,
};

// Handle CORS preflight options for static assets
app.options(['/public/*', '/*'], (_req: Request, res: Response, next: NextFunction) => {
  res.setHeader('Access-Control-Allow-Origin', '*');
  res.setHeader('Access-Control-Allow-Methods', 'GET, HEAD, OPTIONS');
  res.setHeader('Access-Control-Allow-Headers', '*');
  if (_req.method === 'OPTIONS') {
    return res.sendStatus(204);
  }
  next();
});

// Serve PWA Manifest with explicit application/manifest+json MIME type
app.get(['/manifest.webmanifest', '/manifest.json', '/public/manifest.webmanifest', '/public/manifest.json'], (_req: Request, res: Response) => {
  const manifestPath = path.join(publicDir, 'manifest.webmanifest');
  if (fs.existsSync(manifestPath)) {
    res.setHeader('Access-Control-Allow-Origin', '*');
    res.setHeader('Content-Type', 'application/manifest+json; charset=utf-8');
    res.setHeader('Cache-Control', isProduction ? 'public, max-age=86400, stale-while-revalidate=86400' : 'no-cache');
    return res.sendFile(manifestPath);
  }
  return res.status(404).send('Manifest not found');
});

// Serve Service Worker with root scope permission and no-cache policy
app.get(['/sw.js', '/public/sw.js'], (_req: Request, res: Response) => {
  const swPath = path.join(publicDir, 'sw.js');
  if (fs.existsSync(swPath)) {
    res.setHeader('Access-Control-Allow-Origin', '*');
    res.setHeader('Content-Type', 'application/javascript; charset=utf-8');
    res.setHeader('Service-Worker-Allowed', '/');
    res.setHeader('Cache-Control', 'no-cache, no-store, must-revalidate');
    return res.sendFile(swPath);
  }
  return res.status(404).send('Service Worker not found');
});

// Explicit SEO endpoints to prevent SPA fallback or MIME-type misinterpretations
app.get(['/sitemap.xml', '/Sitemap.xml', '/public/sitemap.xml', '/public/Sitemap.xml'], (_req: Request, res: Response) => {
  const distSitemap = path.join(process.cwd(), 'dist', 'sitemap.xml');
  const publicSitemap = path.join(publicDir, 'sitemap.xml');
  const sitemapPath = isProduction && fs.existsSync(distSitemap) ? distSitemap : (fs.existsSync(publicSitemap) ? publicSitemap : distSitemap);
  if (fs.existsSync(sitemapPath)) {
    res.setHeader('Access-Control-Allow-Origin', '*');
    res.setHeader('Content-Type', 'application/xml; charset=utf-8');
    res.setHeader('X-Content-Type-Options', 'nosniff');
    res.setHeader('Cache-Control', isProduction ? 'public, max-age=86400, stale-while-revalidate=86400' : 'no-cache');
    return res.sendFile(sitemapPath);
  }
  return res.status(404).send('Sitemap not found');
});

app.get(['/sitemap.xsl', '/Sitemap.xsl', '/public/sitemap.xsl', '/public/Sitemap.xsl'], (_req: Request, res: Response) => {
  const distXsl = path.join(process.cwd(), 'dist', 'sitemap.xsl');
  const publicXsl = path.join(publicDir, 'sitemap.xsl');
  const xslPath = isProduction && fs.existsSync(distXsl) ? distXsl : (fs.existsSync(publicXsl) ? publicXsl : distXsl);
  if (fs.existsSync(xslPath)) {
    res.setHeader('Access-Control-Allow-Origin', '*');
    res.setHeader('Content-Type', 'text/xsl; charset=utf-8');
    res.setHeader('X-Content-Type-Options', 'nosniff');
    res.setHeader('Cache-Control', isProduction ? 'public, max-age=604800' : 'no-cache');
    return res.sendFile(xslPath);
  }
  return res.status(404).send('Stylesheet not found');
});

app.get(['/robots.txt', '/public/robots.txt'], (_req: Request, res: Response) => {
  const distRobots = path.join(process.cwd(), 'dist', 'robots.txt');
  const publicRobots = path.join(publicDir, 'robots.txt');
  const robotsPath = fs.existsSync(distRobots) ? distRobots : publicRobots;
  if (fs.existsSync(robotsPath)) {
    res.setHeader('Access-Control-Allow-Origin', '*');
    res.setHeader('Content-Type', 'text/plain; charset=utf-8');
    res.setHeader('Cache-Control', isProduction ? 'public, max-age=86400, stale-while-revalidate=86400' : 'no-cache');
    return res.sendFile(robotsPath);
  }
  return res.status(404).send('Robots file not found');
});

app.get(['/llms.txt', '/public/llms.txt'], (_req: Request, res: Response) => {
  const distLlms = path.join(process.cwd(), 'dist', 'llms.txt');
  const publicLlms = path.join(publicDir, 'llms.txt');
  const llmsPath = fs.existsSync(distLlms) ? distLlms : publicLlms;
  if (fs.existsSync(llmsPath)) {
    res.setHeader('Access-Control-Allow-Origin', '*');
    res.setHeader('Content-Type', 'text/plain; charset=utf-8');
    res.setHeader('Content-Signal', 'search=yes, ai-input=yes, ai-train=no, use=reference');
    res.setHeader('Cache-Control', isProduction ? 'public, max-age=86400, stale-while-revalidate=86400' : 'no-cache');
    return res.sendFile(llmsPath);
  }
  return res.status(404).send('llms.txt not found');
});

// Explicit AI Plugin manifest endpoint (Guarantees JSON MIME type and avoids SPA fallback)
app.get(['/.well-known/ai-plugin.json', '/public/.well-known/ai-plugin.json'], (_req: Request, res: Response) => {
  const distAi = path.join(process.cwd(), 'dist', '.well-known', 'ai-plugin.json');
  const publicAi = path.join(publicDir, '.well-known', 'ai-plugin.json');
  const aiPath = fs.existsSync(distAi) ? distAi : publicAi;
  if (fs.existsSync(aiPath)) {
    res.setHeader('Access-Control-Allow-Origin', '*');
    res.setHeader('Content-Type', 'application/json; charset=utf-8');
    res.setHeader('X-Content-Type-Options', 'nosniff');
    res.setHeader('Cache-Control', isProduction ? 'public, max-age=86400, stale-while-revalidate=86400' : 'no-cache');
    return res.sendFile(aiPath);
  }
  return res.status(404).json({ error: 'AI plugin manifest not found' });
});

// Explicit OpenAPI Specification endpoint
app.get(['/openapi.yaml', '/public/openapi.yaml'], (_req: Request, res: Response) => {
  const distOpenApi = path.join(process.cwd(), 'dist', 'openapi.yaml');
  const publicOpenApi = path.join(publicDir, 'openapi.yaml');
  const openApiPath = fs.existsSync(distOpenApi) ? distOpenApi : publicOpenApi;
  if (fs.existsSync(openApiPath)) {
    res.setHeader('Access-Control-Allow-Origin', '*');
    res.setHeader('Content-Type', 'text/yaml; charset=utf-8');
    res.setHeader('X-Content-Type-Options', 'nosniff');
    res.setHeader('Cache-Control', isProduction ? 'public, max-age=86400, stale-while-revalidate=86400' : 'no-cache');
    return res.sendFile(openApiPath);
  }
  return res.status(404).send('OpenAPI specification not found');
});

// Serve Public Static Files (Accessible both with /public prefix and directly at root)
app.use('/public', express.static(publicDir, staticOptions));
app.use(express.static(publicDir, staticOptions));

// Strictly prevent caching of API endpoints
app.use('/api', (_req: Request, res: Response, next: NextFunction) => {
  res.setHeader('Cache-Control', 'no-store, no-cache, must-revalidate, proxy-revalidate');
  res.setHeader('Pragma', 'no-cache');
  res.setHeader('Expires', '0');
  next();
});

// Lightweight Health Endpoint
app.get('/api/health', (_req: Request, res: Response) => {
  res.setHeader('Cache-Control', 'no-store, no-cache, must-revalidate');
  return res.json({ 
    status: 'ok', 
    time: new Date().toISOString(),
  });
});

// Email Routing API (Keeps internal destinations hidden server-side)
app.use('/api/email', emailRouter);

// Generic 404 for unknown API routes ONLY
app.all('/api/*', (_req: Request, res: Response) => {
  res.setHeader('Cache-Control', 'no-store');
  return res.status(404).json({ error: 'Endpoint not found' });
});

// Global Error Handler for API routes
app.use((_err: any, _req: Request, res: Response, _next: NextFunction) => {
  if (res.headersSent) return;
  res.status(500).json({ error: 'Internal server error' });
});

function escapeHtml(str: string): string {
  return str
    .replace(/&/g, '&amp;')
    .replace(/"/g, '&quot;')
    .replace(/</g, '&lt;')
    .replace(/>/g, '&gt;');
}

async function startServer() {
  if (!isProduction) {
    const vite = await createViteServer({
      server: { middlewareMode: true, allowedHosts: true },
      appType: 'spa',
    });
    app.use(vite.middlewares);
  } else {
    const distPath = path.join(process.cwd(), 'dist');
    
    // Serve hashed assets with immutable 1-year cache
    app.use('/assets', express.static(path.join(distPath, 'assets'), {
      maxAge: '1y',
      immutable: true,
    }));

    // Serve other dist static files (with index: false so navigation requests reach app.get('*') for canonical tag resolution)
    app.use('/public', express.static(distPath, staticOptions));
    app.use(express.static(distPath, { ...staticOptions, index: false }));

    // 301 Permanent Redirect for legacy query parameter URLs to canonical pathnames
    app.use((req: Request, res: Response, next: NextFunction) => {
      if (req.method !== 'GET' && req.method !== 'HEAD') return next();
      const era = typeof req.query.era === 'string' ? req.query.era : undefined;
      const view = typeof req.query.view === 'string' ? req.query.view : undefined;
      const q = typeof req.query.q === 'string' ? req.query.q : undefined;

      if (view && ['about', 'support', 'legal', 'favorites', 'theme'].includes(view)) {
        return res.redirect(301, `/menu-${view}`);
      }
      if (view === 'queue' && era && (VALID_ERAS as readonly string[]).includes(era)) {
        return res.redirect(301, `/${era}`);
      }
      if (era && (VALID_ERAS as readonly string[]).includes(era)) {
        return res.redirect(301, `/${era}era`);
      }
      if (q !== undefined) {
        // Strip obsolete query param and redirect to canonical pathname
        const cleanPath = req.path.toLowerCase().replace(/\/+$/, '') || '/';
        return res.redirect(301, cleanPath);
      }
      next();
    });

    // Express 4 standard SPA fallback wildcard handler
    app.get('*', (req: Request, res: Response) => {
      res.setHeader('Cache-Control', 'public, max-age=0, s-maxage=3600, must-revalidate, stale-while-revalidate=86400');
      res.setHeader('Link', '<https://fonts.googleapis.com>; rel=preconnect, <https://fonts.gstatic.com>; rel=preconnect; crossorigin');

      const normalizedPath = req.path.toLowerCase().replace(/\/+$/, '') || '/';
      const parsedRoute = parseRoute(normalizedPath);
      const artistData = parsedRoute.type === 'artist' ? getArtistBySlug(parsedRoute.slug) : null;
      const songData = parsedRoute.type === 'song' ? getSongBySlug(parsedRoute.slug) : null;
      const isKnown = (CANONICAL_ROUTES.has(normalizedPath) || artistData !== null || songData !== null) && parsedRoute.type !== '404';
      const indexPath = path.join(distPath, 'index.html');
      if (fs.existsSync(indexPath)) {
        let html = fs.readFileSync(indexPath, 'utf-8');
        if (isKnown) {
          const isIndexable = CANONICAL_ROUTES.has(normalizedPath);
          if (isIndexable) {
            res.setHeader('X-Robots-Tag', 'index, follow');
          } else {
            res.setHeader('X-Robots-Tag', 'noindex, follow');
            html = html.replace(/<meta\s+name="robots"\s+content="[^"]*"\s*\/?>/i, '<meta name="robots" content="noindex, follow" />');
            html = html.replace(/<meta\s+name="googlebot"\s+content="[^"]*"\s*\/?>/i, '<meta name="googlebot" content="noindex, follow" />');
          }
          const canonicalUrl = getCanonicalUrl(parsedRoute);
          let routeTitle = getRouteTitle(parsedRoute);
          let routeDesc = getRouteDescription(parsedRoute);

          if (artistData) {
            routeTitle = `${artistData.name} Retro Hindi Songs & Classics | Yaadon Ka Karwaan (YKK Music)`;
            routeDesc = `Listen to ${artistData.tracks.length} timeless classic Hindi songs by ${artistData.name} across ${artistData.eras.join(', ')} on Yaadon Ka Karwaan retro radio.`;
          } else if (songData) {
            routeTitle = `${songData.title} (${songData.year || songData.era || 'Classic'}) - ${songData.artist} | Yaadon Ka Karwaan (YKK Music)`;
            routeDesc = `Listen to ${songData.title} by ${songData.artist} from the film ${songData.album} (${songData.year || songData.era}) on Yaadon Ka Karwaan retro radio player.`;
          }

          // Remove duplicate or conflicting canonical tags and inject single resolved HTTPS canonical
          html = html.replace(/<link rel="canonical"[^>]*\/?>/gi, '');
          html = html.replace('</head>', `  <link rel="canonical" id="canonical-url" href="${canonicalUrl}" />\n  </head>`);

          // Update title and description if not homepage to preserve exact homepage SEO
          if (parsedRoute.type !== 'home') {
            html = html.replace(/<title>[^<]*<\/title>/i, `<title>${escapeHtml(routeTitle)}</title>`);
            html = html.replace(/<meta\s+name="description"\s+content="[^"]*"/i, `<meta name="description" content="${escapeHtml(routeDesc)}"`);
            html = html.replace(/<meta\s+property="og:title"\s+content="[^"]*"/i, `<meta property="og:title" content="${escapeHtml(routeTitle)}"`);
            html = html.replace(/<meta\s+property="og:description"\s+content="[^"]*"/i, `<meta property="og:description" content="${escapeHtml(routeDesc)}"`);
            html = html.replace(/<meta\s+property="og:url"\s+content="[^"]*"/i, `<meta property="og:url" content="${canonicalUrl}"`);
            html = html.replace(/<meta\s+name="twitter:title"\s+content="[^"]*"/i, `<meta name="twitter:title" content="${escapeHtml(routeTitle)}"`);
            html = html.replace(/<meta\s+name="twitter:description"\s+content="[^"]*"/i, `<meta name="twitter:description" content="${escapeHtml(routeDesc)}"`);
            html = html.replace(/<meta\s+name="twitter:url"\s+content="[^"]*"/i, `<meta name="twitter:url" content="${canonicalUrl}"`);
          }

          res.setHeader('Content-Type', 'text/html; charset=utf-8');
          res.status(200).send(html);
        } else {
          // Return proper 404 HTTP status code & noindex header for unknown routes in SPA
          res.setHeader('X-Robots-Tag', 'noindex, nofollow');
          html = html.replace(/<link rel="canonical"[^>]*\/?>/gi, '');
          html = html.replace(/<meta\s+name="robots"\s+content="[^"]*"\s*\/?>/i, '<meta name="robots" content="noindex, nofollow" />');
          html = html.replace(/<meta\s+name="googlebot"\s+content="[^"]*"\s*\/?>/i, '<meta name="googlebot" content="noindex, nofollow" />');
          res.setHeader('Content-Type', 'text/html; charset=utf-8');
          res.status(404).send(html);
        }
      } else {
        res.status(500).send('Production build missing index.html. Run npm run build first.');
      }
    });
  }

  const server = app.listen(PORT, '0.0.0.0', () => {});

  // Graceful shutdown handling (SIGTERM & SIGINT)
  const shutdown = () => {
    server.close(() => {
      process.exit(0);
    });
    setTimeout(() => {
      process.exit(1);
    }, 5000);
  };

  process.on('SIGTERM', () => shutdown());
  process.on('SIGINT', () => shutdown());
}

startServer().catch(() => {
  process.exit(1);
});
