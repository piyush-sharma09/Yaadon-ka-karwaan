import { Era } from './types';
import { ERA_SEO_CONFIG } from './config/eraSeoConfig';

export const VALID_ERAS: readonly Era[] = ['1950s', '1960s', '1970s', '1980s', '1990s', '2000s'] as const;

export type RouteType =
  | { type: 'home' }
  | { type: 'era-landing'; era: Era }
  | { type: 'era-queue'; era: Era }
  | { type: 'artist'; slug: string }
  | { type: 'song'; slug: string }
  | { type: 'hub'; slug: 'purane-hindi-gane' | 'evergreen-hindi-songs' | 'classic-hindi-duets' }
  | { type: 'menu' }
  | { type: 'menu-favorites' }
  | { type: 'menu-theme' }
  | { type: 'menu-support' }
  | { type: 'menu-about' }
  | { type: 'menu-legal'; tab: 'privacy' | 'dmca' | 'terms' }
  | { type: '404' };

export const HOMEPAGE_TITLE = 'Yaadon Ka Karwaan | Vintage Hindi Songs & Retro Radio — यादों का कारवाँ (YKK Music)';

export function formatSlugToName(slug: string): string {
  return slug
    .split('-')
    .filter(Boolean)
    .map(word => word.charAt(0).toUpperCase() + word.slice(1))
    .join(' ');
}

export function parseRoute(pathname: string): RouteType {
  // Normalize pathname: remove trailing slash unless root, convert to lowercase
  const cleanPath = pathname.length > 1 && pathname.endsWith('/') 
    ? pathname.slice(0, -1).toLowerCase() 
    : pathname.toLowerCase();

  // Root or index.html
  if (cleanPath === '' || cleanPath === '/' || cleanPath === '/index.html') {
    return { type: 'home' };
  }

  // Era Landing Screens: /1950sera, /1960sera, etc.
  for (const era of VALID_ERAS) {
    if (cleanPath === `/${era}era`) {
      return { type: 'era-landing', era };
    }
  }

  // Era Queue Screens: /1950s, /1960s, etc.
  for (const era of VALID_ERAS) {
    if (cleanPath === `/${era}`) {
      return { type: 'era-queue', era };
    }
  }

  // Artist Screens: /artist/:slug
  if (cleanPath.startsWith('/artist/')) {
    const slug = cleanPath.slice('/artist/'.length).trim();
    if (slug && /^[a-z0-9-]+$/.test(slug)) {
      return { type: 'artist', slug };
    }
  }

  // Song Screens: /song/:slug
  if (cleanPath.startsWith('/song/')) {
    const slug = cleanPath.slice('/song/'.length).trim();
    if (slug && /^[a-z0-9-]+$/.test(slug)) {
      return { type: 'song', slug };
    }
  }

  // Discovery Hub Screens: /purane-hindi-gane, /evergreen-hindi-songs, /classic-hindi-duets
  if (
    cleanPath === '/purane-hindi-gane' ||
    cleanPath === '/evergreen-hindi-songs' ||
    cleanPath === '/classic-hindi-duets'
  ) {
    return {
      type: 'hub',
      slug: cleanPath.slice(1) as 'purane-hindi-gane' | 'evergreen-hindi-songs' | 'classic-hindi-duets',
    };
  }

  // Menu Screens
  if (cleanPath === '/menu') {
    return { type: 'menu' };
  }
  if (cleanPath === '/menu-favorites') {
    return { type: 'menu-favorites' };
  }
  if (cleanPath === '/menu-theme') {
    return { type: 'menu-theme' };
  }
  if (cleanPath === '/menu-support') {
    return { type: 'menu-support' };
  }
  if (cleanPath === '/menu-about') {
    return { type: 'menu-about' };
  }
  if (cleanPath === '/menu-legal') {
    return { type: 'menu-legal', tab: 'privacy' };
  }

  // Strict unknown route handling -> 404
  return { type: '404' };
}

export function getRouteTitle(route: RouteType): string {
  switch (route.type) {
    case 'home':
      return HOMEPAGE_TITLE;
    case 'era-landing':
      return ERA_SEO_CONFIG[route.era]?.landing.title || `Yaadon Ka Karwaan | ${route.era} Era`;
    case 'era-queue':
      return ERA_SEO_CONFIG[route.era]?.queue.title || `Yaadon Ka Karwaan | ${route.era} Queue`;
    case 'artist':
      return `${formatSlugToName(route.slug)} Retro Hindi Songs & Classics | Yaadon Ka Karwaan (YKK Music)`;
    case 'song':
      return `${formatSlugToName(route.slug)} | Classic Hindi Song — Yaadon Ka Karwaan (YKK Music)`;
    case 'hub': {
      const hubTitles: Record<string, string> = {
        'purane-hindi-gane': 'Purane Hindi Gane (पुराने हिंदी गाने) — Golden Era Bollywood Classics | Yaadon Ka Karwaan (YKK Music)',
        'evergreen-hindi-songs': 'Evergreen Hindi Songs (सदाबहार गाने) — Timeless Bollywood Melodies Across 6 Decades | Yaadon Ka Karwaan (YKK Music)',
        'classic-hindi-duets': 'Classic Hindi Duets (क्लासिक युगल गीत) — Legendary Bollywood Pairings | Yaadon Ka Karwaan (YKK Music)',
      };
      return hubTitles[route.slug] || 'Classic Hindi Songs Discovery Hub | Yaadon Ka Karwaan';
    }
    case 'menu':
      return 'Yaadon Ka Karwaan | Menu';
    case 'menu-favorites':
      return 'Yaadon Ka Karwaan | Favorites';
    case 'menu-theme':
      return 'Yaadon Ka Karwaan | Themes';
    case 'menu-support':
      return 'Yaadon Ka Karwaan | Support';
    case 'menu-about':
      return 'Yaadon Ka Karwaan | About';
    case 'menu-legal':
      return 'Yaadon Ka Karwaan | Legal';
    case '404':
      return '404 FM • Signal Lost | Yaadon Ka Karwaan';
  }
}

export function getCanonicalUrl(route: RouteType): string {
  const base = 'https://yaadon-ka-karwaan.online';
  switch (route.type) {
    case 'home':
      return `${base}/`;
    case 'era-landing':
      return `${base}/${route.era}era`;
    case 'era-queue':
      return `${base}/${route.era}`;
    case 'artist':
      return `${base}/artist/${route.slug}`;
    case 'song':
      return `${base}/song/${route.slug}`;
    case 'hub':
      return `${base}/${route.slug}`;
    case 'menu':
      return `${base}/menu`;
    case 'menu-favorites':
      return `${base}/menu-favorites`;
    case 'menu-theme':
      return `${base}/menu-theme`;
    case 'menu-support':
      return `${base}/menu-support`;
    case 'menu-about':
      return `${base}/menu-about`;
    case 'menu-legal':
      return `${base}/menu-legal`;
    case '404':
      return `${base}/404`;
  }
}

export function getRouteDescription(route: RouteType): string {
  switch (route.type) {
    case 'home':
      return 'यादें जो, दिल के करीब हैं... — 570 timeless Hindi songs across 6 golden eras (1950s–2000s). Stream nostalgic Bollywood cinema classics on Yaadon Ka Karwaan (यादों का कारवाँ / YKK Music) retro radio player.';
    case 'era-landing':
      return ERA_SEO_CONFIG[route.era]?.landing.description || `Experience the ${route.era} golden era of retro Bollywood radio on Yaadon Ka Karwaan.`;
    case 'era-queue':
      return ERA_SEO_CONFIG[route.era]?.queue.description || `Browse, search, and queue timeless Hindi classics from the ${route.era} on Yaadon Ka Karwaan retro radio.`;
    case 'artist':
      return `Listen to timeless classic Hindi songs by ${formatSlugToName(route.slug)} across golden Bollywood eras on Yaadon Ka Karwaan (यादों का कारवाँ / YKK Music) retro radio player.`;
    case 'song':
      return `Listen to ${formatSlugToName(route.slug)} and nostalgic Hindi film classics on Yaadon Ka Karwaan (यादों का कारवाँ / YKK Music) retro radio player.`;
    case 'hub': {
      const hubDescs: Record<string, string> = {
        'purane-hindi-gane': 'Listen to timeless purane Hindi gane (पुराने गाने) from the 1950s, 1960s, and 1970s golden age of Indian cinema. Stream vintage Bollywood classics by Rafi, Lata, Kishore, and Mukesh on Yaadon Ka Karwaan retro radio.',
        'evergreen-hindi-songs': 'Discover evergreen Hindi songs (सदाबहार नगमे) spanning 1950s to 2000s. Stream unforgettable Bollywood melodies by legendary playback singers on Yaadon Ka Karwaan retro radio player.',
        'classic-hindi-duets': 'Celebrate the most romantic and iconic classic Hindi duets (युगल गीत) in Bollywood history. Stream timeless duets by Rafi & Lata, Kishore & Asha, and Mukesh & Lata on Yaadon Ka Karwaan retro radio.',
      };
      return hubDescs[route.slug] || 'Explore curated retro Hindi songs and golden era Indian cinema classics on Yaadon Ka Karwaan.';
    }
    case 'menu':
      return 'Navigation and destinations for Yaadon Ka Karwaan — themes, favorites, timeline, support, and radio settings.';
    case 'menu-favorites':
      return 'Your curated collection of favorite Bollywood classics saved on Yaadon Ka Karwaan retro radio.';
    case 'menu-theme':
      return 'Handcrafted nostalgic visual themes and atmospheres for Yaadon Ka Karwaan retro radio player.';
    case 'menu-support':
      return 'Support Yaadon Ka Karwaan — Keep India\'s nostalgic retro Bollywood radio 100% ad-free and independent.';
    case 'menu-about':
      return 'The story, timeline, and cultural mission behind Yaadon Ka Karwaan — India\'s nostalgic retro radio for timeless Hindi music.';
    case 'menu-legal':
      return 'Privacy Policy, Terms of Use, and DMCA copyright compliance information for Yaadon Ka Karwaan.';
    case '404':
      return 'Signal lost. The requested radio frequency could not be tuned on Yaadon Ka Karwaan.';
  }
}

export function setMetaTag(attrName: 'name' | 'property', attrValue: string, content: string): void {
  let el = document.querySelector(`meta[${attrName}="${attrValue}"]`) as HTMLMetaElement | null;
  if (!el) {
    el = document.createElement('meta');
    el.setAttribute(attrName, attrValue);
    document.head.appendChild(el);
  }
  el.setAttribute('content', content);
}

/**
 * Dynamically updates document.title, <link rel="canonical">, meta description,
 * OpenGraph, Twitter tags, and route-specific structured data on route changes.
 * Single authoritative source of truth for runtime SEO.
 */
export function updateRouteSeo(route: RouteType): void {
  if (typeof document === 'undefined') return;

  const title = getRouteTitle(route);
  const description = getRouteDescription(route);
  const canonicalUrl = getCanonicalUrl(route);

  // 1. Document title
  document.title = title;

  // 2. Robots and Canonical management
  if (route.type === '404') {
    setMetaTag('name', 'robots', 'noindex, nofollow');
    setMetaTag('name', 'googlebot', 'noindex, nofollow');
    const existingCanonicals = document.querySelectorAll('link[rel="canonical"]');
    existingCanonicals.forEach((el) => el.remove());
  } else {
    if (route.type !== 'artist' && route.type !== 'song') {
      setMetaTag('name', 'robots', 'index, follow, max-image-preview:large, max-snippet:-1, max-video-preview:-1');
      setMetaTag('name', 'googlebot', 'index, follow');
    }

    // Canonical link tag (ensure single canonical element)
    let canonicalEl = document.querySelector('link[rel="canonical"]') as HTMLLinkElement | null;
    if (!canonicalEl) {
      canonicalEl = document.createElement('link');
      canonicalEl.rel = 'canonical';
      document.head.appendChild(canonicalEl);
    }
    canonicalEl.id = 'canonical-url';
    canonicalEl.href = canonicalUrl;

    // Clean up any duplicate canonical links in DOM
    const allCanonicals = document.querySelectorAll('link[rel="canonical"]');
    if (allCanonicals.length > 1) {
      for (let i = 1; i < allCanonicals.length; i++) {
        allCanonicals[i].remove();
      }
    }
  }

  // 3. Meta description
  setMetaTag('name', 'description', description);

  // 4. OpenGraph Tags
  setMetaTag('property', 'og:site_name', 'Yaadon Ka Karwaan | यादों का कारवाँ (YKK Music)');
  setMetaTag('property', 'og:title', title);
  setMetaTag('property', 'og:description', description);
  setMetaTag('property', 'og:url', canonicalUrl);
  setMetaTag('property', 'og:type', 'website');
  setMetaTag('property', 'og:image', 'https://yaadon-ka-karwaan.online/og/yaadon-ka-karwaan-og.png');

  // 5. Twitter Card Tags
  setMetaTag('name', 'twitter:card', 'summary_large_image');
  setMetaTag('name', 'twitter:title', title);
  setMetaTag('name', 'twitter:description', description);
  setMetaTag('name', 'twitter:url', canonicalUrl);
  setMetaTag('name', 'twitter:image', 'https://yaadon-ka-karwaan.online/og/yaadon-ka-karwaan-og.png');

  // 6. Route-Specific Structured Data (Breadcrumbs & Entity Schema)
  if (route.type === 'era-landing') {
    const eraData = ERA_SEO_CONFIG[route.era];
    if (eraData) {
      injectJsonLd('route-breadcrumb-schema', {
        '@context': 'https://schema.org',
        '@graph': [
          {
            '@type': 'BreadcrumbList',
            '@id': `${canonicalUrl}#breadcrumb`,
            'itemListElement': eraData.landing.breadcrumb.map((b, i) => ({
              '@type': 'ListItem',
              'position': i + 1,
              'name': b.name,
              'item': b.item,
            })),
          },
          {
            '@type': 'RadioStation',
            '@id': `${canonicalUrl}#station`,
            'name': eraData.landing.h1,
            'url': canonicalUrl,
            'description': eraData.landing.description,
            'genre': ['Retro Bollywood', `${route.era} Hindi Songs`, 'Vintage Indian Cinema'],
            'inLanguage': ['hi', 'en'],
          },
        ],
      });
    }
  } else if (route.type === 'era-queue') {
    const eraData = ERA_SEO_CONFIG[route.era];
    if (eraData) {
      injectJsonLd('route-breadcrumb-schema', {
        '@context': 'https://schema.org',
        '@graph': [
          {
            '@type': 'BreadcrumbList',
            '@id': `${canonicalUrl}#breadcrumb`,
            'itemListElement': eraData.queue.breadcrumb.map((b, i) => ({
              '@type': 'ListItem',
              'position': i + 1,
              'name': b.name,
              'item': b.item,
            })),
          },
          {
            '@type': 'CollectionPage',
            '@id': `${canonicalUrl}#collection`,
            'name': eraData.queue.h1,
            'url': canonicalUrl,
            'description': eraData.queue.description,
            'genre': ['Retro Bollywood', `${route.era} Hindi Songs`, 'Vintage Classics'],
            'inLanguage': ['hi', 'en'],
          },
        ],
      });
    }
  } else if (route.type.startsWith('menu')) {
    const menuNames: Record<string, string> = {
      'menu': 'Menu & Destinations',
      'menu-favorites': 'Favorite Songs',
      'menu-theme': 'Themes & Ambiance',
      'menu-support': 'Support Yaadon Ka Karwaan',
      'menu-about': 'About Yaadon Ka Karwaan',
      'menu-legal': 'Legal & Privacy Policy',
    };
    const pageName = menuNames[route.type] || 'Menu';
    injectJsonLd('route-breadcrumb-schema', {
      '@context': 'https://schema.org',
      '@graph': [
        {
          '@type': 'BreadcrumbList',
          '@id': `${canonicalUrl}#breadcrumb`,
          'itemListElement': [
            {
              '@type': 'ListItem',
              'position': 1,
              'name': 'Home',
              'item': 'https://yaadon-ka-karwaan.online/',
            },
            {
              '@type': 'ListItem',
              'position': 2,
              'name': pageName,
              'item': canonicalUrl,
            },
          ],
        },
      ],
    });
  } else if (route.type === 'artist') {
    const artistName = formatSlugToName(route.slug);
    injectJsonLd('route-breadcrumb-schema', {
      '@context': 'https://schema.org',
      '@graph': [
        {
          '@type': 'BreadcrumbList',
          '@id': `${canonicalUrl}#breadcrumb`,
          'itemListElement': [
            {
              '@type': 'ListItem',
              'position': 1,
              'name': 'Home',
              'item': 'https://yaadon-ka-karwaan.online/',
            },
            {
              '@type': 'ListItem',
              'position': 2,
              'name': 'Artists',
              'item': 'https://yaadon-ka-karwaan.online/menu',
            },
            {
              '@type': 'ListItem',
              'position': 3,
              'name': artistName,
              'item': canonicalUrl,
            },
          ],
        },
        {
          '@type': 'MusicGroup',
          '@id': `${canonicalUrl}#artist`,
          'name': artistName,
          'url': canonicalUrl,
          'description': `Timeless Hindi film classics and playback recordings by ${artistName} on Yaadon Ka Karwaan retro radio.`,
          'genre': ['Retro Bollywood', 'Hindi Film Music', 'Vintage Indian Cinema'],
          'inLanguage': ['hi', 'en'],
        },
      ],
    });
  } else if (route.type === 'song') {
    const songName = formatSlugToName(route.slug);
    injectJsonLd('route-breadcrumb-schema', {
      '@context': 'https://schema.org',
      '@graph': [
        {
          '@type': 'BreadcrumbList',
          '@id': `${canonicalUrl}#breadcrumb`,
          'itemListElement': [
            {
              '@type': 'ListItem',
              'position': 1,
              'name': 'Home',
              'item': 'https://yaadon-ka-karwaan.online/',
            },
            {
              '@type': 'ListItem',
              'position': 2,
              'name': 'Vintage Hindi Songs',
              'item': 'https://yaadon-ka-karwaan.online/1950sera',
            },
            {
              '@type': 'ListItem',
              'position': 3,
              'name': songName,
              'item': canonicalUrl,
            },
          ],
        },
        {
          '@type': 'MusicRecording',
          '@id': `${canonicalUrl}#recording`,
          'name': songName,
          'url': canonicalUrl,
          'genre': ['Retro Bollywood', 'Hindi Film Music'],
          'inLanguage': ['hi', 'en'],
        },
      ],
    });
  } else if (route.type === 'hub') {
    const hubNames: Record<string, string> = {
      'purane-hindi-gane': 'Purane Hindi Gane (पुराने हिंदी गाने)',
      'evergreen-hindi-songs': 'Evergreen Hindi Songs (सदाबहार गाने)',
      'classic-hindi-duets': 'Classic Hindi Duets (क्लासिक युगल गीत)',
    };
    const hubName = hubNames[route.slug] || 'Discovery Hub';
    injectJsonLd('route-breadcrumb-schema', {
      '@context': 'https://schema.org',
      '@graph': [
        {
          '@type': 'BreadcrumbList',
          '@id': `${canonicalUrl}#breadcrumb`,
          'itemListElement': [
            {
              '@type': 'ListItem',
              'position': 1,
              'name': 'Home',
              'item': 'https://yaadon-ka-karwaan.online/',
            },
            {
              '@type': 'ListItem',
              'position': 2,
              'name': 'Discoveries',
              'item': 'https://yaadon-ka-karwaan.online/menu',
            },
            {
              '@type': 'ListItem',
              'position': 3,
              'name': hubName,
              'item': canonicalUrl,
            },
          ],
        },
        {
          '@type': 'CollectionPage',
          '@id': `${canonicalUrl}#collection`,
          'name': title,
          'url': canonicalUrl,
          'description': description,
          'inLanguage': ['hi', 'en'],
        },
      ],
    });
  } else {
    const existing = document.getElementById('route-breadcrumb-schema');
    if (existing) existing.remove();
  }
}

export function injectJsonLd(id: string, data: object): void {
  let scriptEl = document.getElementById(id) as HTMLScriptElement | null;
  if (!scriptEl) {
    scriptEl = document.createElement('script');
    scriptEl.id = id;
    scriptEl.type = 'application/ld+json';
    document.head.appendChild(scriptEl);
  }
  scriptEl.textContent = JSON.stringify(data);
}

/**
 * Normal user navigation between screens. Always creates an entry in browser history (pushState).
 */
export function navigate(path: string): void {
  if (typeof window === 'undefined') return;
  if (window.location.pathname === path && !window.location.search) return;

  window.history.pushState({}, '', path);
  window.dispatchEvent(new Event('popstate'));
}

/**
 * Replaces the current history entry without pushing a new one.
 * Strictly used for legacy query param migration and URL canonicalization.
 */
export function replaceRoute(path: string): void {
  if (typeof window === 'undefined') return;
  window.history.replaceState({}, '', path);
  window.dispatchEvent(new Event('popstate'));
}

/**
 * Returns to previous screen in history if available, else navigates to fallback.
 */
export function goBack(fallback = '/'): void {
  if (typeof window !== 'undefined' && window.history.length > 1) {
    window.history.back();
  } else {
    navigate(fallback);
  }
}
