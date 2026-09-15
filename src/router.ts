import { Era } from './types';

export const VALID_ERAS: readonly Era[] = ['1950s', '1960s', '1970s', '1980s', '1990s', '2000s'] as const;

export type RouteType =
  | { type: 'home' }
  | { type: 'era-landing'; era: Era }
  | { type: 'era-queue'; era: Era }
  | { type: 'menu' }
  | { type: 'menu-favorites' }
  | { type: 'menu-theme' }
  | { type: 'menu-support' }
  | { type: 'menu-about' }
  | { type: 'menu-legal'; tab: 'privacy' | 'dmca' | 'terms' }
  | { type: '404' };

export const HOMEPAGE_TITLE = 'Yaadon Ka Karwaan | Vintage Hindi Songs & Retro Radio — यादों का कारवाँ (YKK Music)';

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
      return `Yaadon Ka Karwaan | ${route.era} Era`;
    case 'era-queue':
      return `Yaadon Ka Karwaan | ${route.era} Queue`;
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
    case 'era-landing': {
      const descriptions: Record<Era, string> = {
        '1950s': '1950s The Golden Dawn — 94 acoustic Hindi classics from Lata Mangeshkar, Mohammed Rafi, Talat Mahmood, and Naushad on Yaadon Ka Karwaan.',
        '1960s': '1960s Romantic Symphony — 92 timeless Hindi classics featuring Mukesh, Asha Bhosle, S.D. Burman, and Madan Mohan on Yaadon Ka Karwaan.',
        '1970s': '1970s Evergreen Classics — 95 iconic Hindi film tracks featuring Kishore Kumar, R.D. Burman, and Laxmikant-Pyarelal on Yaadon Ka Karwaan.',
        '1980s': '1980s Ghazals & Soul — 96 soulful Hindi tracks by Jagjit Singh, Khayyam, Suresh Wadkar, and Shiv-Hari on Yaadon Ka Karwaan.',
        '1990s': '1990s Cassette Romance — 97 nostalgic 90s melodies by Kumar Sanu, Alka Yagnik, Udit Narayan, and Nadeem-Shravan on Yaadon Ka Karwaan.',
        '2000s': '2000s Millennial Classics — 96 golden Bollywood tracks by Sonu Nigam, KK, Shaan, Shreya Ghoshal, and A.R. Rahman on Yaadon Ka Karwaan.',
      };
      return descriptions[route.era];
    }
    case 'era-queue':
      return `Browse, search, and queue 570 timeless Hindi classics from the ${route.era} on Yaadon Ka Karwaan retro radio.`;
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

/**
 * Dynamically updates document.title, <link rel="canonical">, meta description,
 * OpenGraph, and Twitter tags on route changes.
 */
export function updateRouteSeo(route: RouteType): void {
  if (typeof document === 'undefined') return;

  const title = getRouteTitle(route);
  const description = getRouteDescription(route);
  const canonicalUrl = getCanonicalUrl(route);

  // Document title
  document.title = title;

  // Canonical link tag
  let canonicalEl = document.querySelector('link[rel="canonical"]') as HTMLLinkElement | null;
  if (!canonicalEl) {
    canonicalEl = document.createElement('link');
    canonicalEl.rel = 'canonical';
    document.head.appendChild(canonicalEl);
  }
  canonicalEl.href = canonicalUrl;

  // Meta description
  const metaDesc = document.querySelector('meta[name="description"]');
  if (metaDesc) metaDesc.setAttribute('content', description);

  // OpenGraph Tags
  const ogTitle = document.querySelector('meta[property="og:title"]');
  if (ogTitle) ogTitle.setAttribute('content', title);

  const ogDesc = document.querySelector('meta[property="og:description"]');
  if (ogDesc) ogDesc.setAttribute('content', description);

  const ogUrl = document.querySelector('meta[property="og:url"]');
  if (ogUrl) ogUrl.setAttribute('content', canonicalUrl);

  const ogType = document.querySelector('meta[property="og:type"]');
  if (ogType) ogType.setAttribute('content', 'website');

  const ogImage = document.querySelector('meta[property="og:image"]');
  if (ogImage) ogImage.setAttribute('content', 'https://yaadon-ka-karwaan.online/og/yaadon-ka-karwaan-og.png');

  // Twitter Card Tags
  const twitterCard = document.querySelector('meta[name="twitter:card"]');
  if (twitterCard) twitterCard.setAttribute('content', 'summary_large_image');

  const twitterTitle = document.querySelector('meta[name="twitter:title"]');
  if (twitterTitle) twitterTitle.setAttribute('content', title);

  const twitterDesc = document.querySelector('meta[name="twitter:description"]');
  if (twitterDesc) twitterDesc.setAttribute('content', description);

  const twitterUrl = document.querySelector('meta[name="twitter:url"]');
  if (twitterUrl) twitterUrl.setAttribute('content', canonicalUrl);

  const twitterImage = document.querySelector('meta[name="twitter:image"]');
  if (twitterImage) twitterImage.setAttribute('content', 'https://yaadon-ka-karwaan.online/og/yaadon-ka-karwaan-og.png');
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
