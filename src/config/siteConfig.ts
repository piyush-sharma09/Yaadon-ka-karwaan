/**
 * Yaadon Ka Karwaan — Centralized Site Configuration & Production Origin
 * Single source of truth for all SEO, Canonical, Social, Sitemap, and PWA URLs.
 * 
 * Production custom domain:
 * https://yaadon-ka-karwaan.online
 * In the browser, it automatically resolves to window.location.origin.
 */

import { DISPLAY_SUPPORT_EMAIL, MAILTO_SUPPORT_EMAIL } from './emailConfig';

export { DISPLAY_SUPPORT_EMAIL, MAILTO_SUPPORT_EMAIL };

export const DEFAULT_PRODUCTION_ORIGIN = 'https://yaadon-ka-karwaan.online';
export const CANONICAL_URL = 'https://yaadon-ka-karwaan.online/';

/**
 * Resolves the strictly HTTPS canonical URL for any indexable public page.
 * Preserves canonical information architecture (eras, views, songs) while
 * stripping tracking garbage (utm_*, fbclid, si, etc.).
 */
const CANONICAL_PATHS = new Set([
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
]);

export function resolveCanonicalUrl(rawUrl?: string): string {
  const origin = DEFAULT_PRODUCTION_ORIGIN;
  const targetUrl = rawUrl || (typeof window !== 'undefined' ? window.location.href : '');
  if (!targetUrl) return `${origin}/`;
  try {
    const parsed = new URL(targetUrl, origin);
    const pathname = parsed.pathname.toLowerCase().replace(/\/+$/, '') || '/';

    if (pathname === '/' || pathname === '/index.html') return `${origin}/`;
    if (CANONICAL_PATHS.has(pathname)) {
      return `${origin}${pathname}`;
    }

    // Support legacy query param migration
    const era = parsed.searchParams.get('era');
    const view = parsed.searchParams.get('view');
    if (view && ['about', 'support', 'legal', 'favorites', 'theme'].includes(view)) {
      return `${origin}/menu-${view}`;
    }
    if (view === 'queue' && era && ['1950s', '1960s', '1970s', '1980s', '1990s', '2000s'].includes(era)) {
      return `${origin}/${era}`;
    }
    if (era && ['1950s', '1960s', '1970s', '1980s', '1990s', '2000s'].includes(era)) {
      return `${origin}/${era}era`;
    }

    return `${origin}/`;
  } catch {
    return `${origin}/`;
  }
}

/**
 * Resolves the active public canonical origin across browser and SSR/build contexts.
 * Strictly defaults to https://yaadon-ka-karwaan.online to preserve canonical consistency.
 */
export function getPublicOrigin(): string {
  return DEFAULT_PRODUCTION_ORIGIN;
}

export const SITE_CONFIG = {
  name: 'Yaadon Ka Karwaan',
  nameHi: 'यादों का कारवाँ',
  title: 'Yaadon-ka-Karwaan',
  tagline: 'यादें जो, दिल के करीब हैं...',
  taglineEn: '570 nostalgic Hindi songs from the 1950s–2000s.',
  defaultOrigin: DEFAULT_PRODUCTION_ORIGIN,
  supportEmailDisplay: DISPLAY_SUPPORT_EMAIL,
  supportEmailMailto: MAILTO_SUPPORT_EMAIL,
};

/**
 * Dynamically synchronizes document head SEO tags (Canonical, Open Graph, Twitter, JSON-LD)
 * to the centralized public origin without hardcoding.
 * Ensures:
 * - Strictly ONE canonical tag with HTTPS canonical URL
 * - Removes any duplicate or conflicting canonicals
 * - Ensures no 'noindex' or 'nofollow' on public pages
 */
export function updateDocumentSeoMetadata(): void {
  if (typeof document === 'undefined') return;

  try {
    const origin = DEFAULT_PRODUCTION_ORIGIN;
    const cleanOrigin = origin.replace(/\/$/, '');
    const fullUrl = resolveCanonicalUrl();

    // 1. Force HTTPS Canonical Link and remove duplicate/conflicting canonical tags
    const canonicalLinks = Array.from(document.querySelectorAll('link[rel="canonical"]')) as HTMLLinkElement[];
    if (canonicalLinks.length > 0) {
      const primaryCanonical = canonicalLinks[0];
      primaryCanonical.id = 'canonical-url';
      primaryCanonical.href = fullUrl;
      // Remove any duplicate or conflicting canonical links
      for (let i = 1; i < canonicalLinks.length; i++) {
        canonicalLinks[i].remove();
      }
    } else {
      const newCanonical = document.createElement('link');
      newCanonical.rel = 'canonical';
      newCanonical.id = 'canonical-url';
      newCanonical.href = fullUrl;
      document.head.appendChild(newCanonical);
    }

    // Ensure robots meta does not contain noindex or nofollow on public pages
    const robotsMeta = document.querySelector('meta[name="robots"]') as HTMLMetaElement | null;
    if (robotsMeta && (robotsMeta.content.includes('noindex') || robotsMeta.content.includes('nofollow'))) {
      robotsMeta.content = 'index, follow, max-image-preview:large, max-snippet:-1, max-video-preview:-1';
    }

    // 2. Update Open Graph URL
    const ogUrlMeta = document.querySelector('meta[property="og:url"]') as HTMLMetaElement | null;
    if (ogUrlMeta) {
      ogUrlMeta.content = fullUrl;
    }

    // 3. Update Open Graph Image absolute URLs
    const ogImageMeta = document.querySelector('meta[property="og:image"]') as HTMLMetaElement | null;
    if (ogImageMeta && ogImageMeta.content.startsWith('/')) {
      ogImageMeta.content = `${cleanOrigin}${ogImageMeta.content}`;
    }
    const ogImageSecureMeta = document.querySelector('meta[property="og:image:secure_url"]') as HTMLMetaElement | null;
    if (ogImageSecureMeta && ogImageSecureMeta.content.startsWith('/')) {
      ogImageSecureMeta.content = `${cleanOrigin}${ogImageSecureMeta.content}`;
    }

    // 4. Update Twitter URL & Image
    let twitterUrlMeta = document.querySelector('meta[name="twitter:url"]') as HTMLMetaElement | null;
    if (!twitterUrlMeta) {
      twitterUrlMeta = document.createElement('meta');
      twitterUrlMeta.setAttribute('name', 'twitter:url');
      document.head.appendChild(twitterUrlMeta);
    }
    twitterUrlMeta.content = fullUrl;

    const twitterImageMeta = document.querySelector('meta[name="twitter:image"]') as HTMLMetaElement | null;
    if (twitterImageMeta && twitterImageMeta.content.startsWith('/')) {
      twitterImageMeta.content = `${cleanOrigin}${twitterImageMeta.content}`;
    }

    // 5. Update JSON-LD Structured Data
    const jsonLdScript = document.querySelector('script[type="application/ld+json"]');
    if (jsonLdScript && jsonLdScript.textContent) {
      try {
        const parsed = JSON.parse(jsonLdScript.textContent);
        if (parsed && Array.isArray(parsed['@graph'])) {
          parsed['@graph'].forEach((node: any) => {
            if (node['@type'] === 'WebSite') {
              node['@id'] = `${cleanOrigin}/#website`;
              node.url = fullUrl;
              if (node.potentialAction && node.potentialAction.target) {
                node.potentialAction.target.urlTemplate = `${cleanOrigin}/?q={search_term_string}`;
              }
              if (node.publisher && typeof node.publisher['@id'] === 'string') {
                node.publisher['@id'] = node.publisher['@id'].replace('https://yaadon-ka-karwaan.online', cleanOrigin);
              }
            } else if (node['@type'] === 'Organization') {
              if (typeof node['@id'] === 'string') {
                node['@id'] = node['@id'].replace('https://yaadon-ka-karwaan.online', cleanOrigin);
              }
              if (typeof node.url === 'string') {
                node.url = fullUrl;
              }
              if (node.logo && typeof node.logo.url === 'string') {
                node.logo.url = `${cleanOrigin}/weblogo.png`;
              }
              if (typeof node.image === 'string' && node.image.includes('yaadon-ka-karwaan.online')) {
                node.image = `${cleanOrigin}/weblogo.png`;
              }
            } else if (node['@type'] === 'Person' || node['@type'] === 'MusicGroup') {
              if (typeof node['@id'] === 'string') {
                node['@id'] = node['@id'].replace('https://yaadon-ka-karwaan.online', cleanOrigin);
              }
            } else if (node['@type'] === 'BreadcrumbList') {
              node['@id'] = `${cleanOrigin}/#breadcrumb`;
              if (Array.isArray(node.itemListElement) && node.itemListElement[0]) {
                node.itemListElement[0].item = fullUrl;
              }
            } else if (node['@type'] === 'MusicPlaylist') {
              if (typeof node['@id'] === 'string') {
                node['@id'] = node['@id'].replace('https://yaadon-ka-karwaan.online', cleanOrigin);
              }
              if (typeof node.url === 'string') {
                node.url = node.url.replace('https://yaadon-ka-karwaan.online', cleanOrigin);
              }
              if (node.provider && typeof node.provider['@id'] === 'string') {
                node.provider['@id'] = node.provider['@id'].replace('https://yaadon-ka-karwaan.online', cleanOrigin);
              } else if (node.provider && typeof node.provider.url === 'string') {
                node.provider.url = node.provider.url.replace('https://yaadon-ka-karwaan.online', cleanOrigin);
              }
              if (Array.isArray(node.performer)) {
                node.performer.forEach((p: any) => {
                  if (p && typeof p['@id'] === 'string') {
                    p['@id'] = p['@id'].replace('https://yaadon-ka-karwaan.online', cleanOrigin);
                  }
                });
              }
              if (Array.isArray(node.composer)) {
                node.composer.forEach((c: any) => {
                  if (c && typeof c['@id'] === 'string') {
                    c['@id'] = c['@id'].replace('https://yaadon-ka-karwaan.online', cleanOrigin);
                  }
                });
              }
            } else if (node['@type'] === 'FAQPage') {
              node['@id'] = `${cleanOrigin}/#faq`;
            } else if (node['@type'] === 'MusicRecording') {
              if (typeof node['@id'] === 'string') {
                node['@id'] = node['@id'].replace('https://yaadon-ka-karwaan.online', cleanOrigin);
              }
              if (typeof node.url === 'string') {
                node.url = node.url.replace('https://yaadon-ka-karwaan.online', cleanOrigin);
              }
              if (Array.isArray(node.byArtist)) {
                node.byArtist.forEach((a: any) => {
                  if (a && typeof a['@id'] === 'string') {
                    a['@id'] = a['@id'].replace('https://yaadon-ka-karwaan.online', cleanOrigin);
                  }
                });
              }
            }
          });
          jsonLdScript.textContent = JSON.stringify(parsed);
        }
      } catch {
        // Safe ignore JSON parse error
      }
    }
  } catch {
    // Non-blocking
  }
}
