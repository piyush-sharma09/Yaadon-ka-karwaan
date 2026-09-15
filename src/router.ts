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

export const HOMEPAGE_TITLE = 'Yaadon Ka Karwaan (यादों का कारवाँ) — Evergreen Retro Hindi Radio (1950s–2000s)';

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
