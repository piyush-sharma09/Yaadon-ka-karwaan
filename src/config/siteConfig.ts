/**
 * Yaadon Ka Karwaan — Centralized Site Configuration & Production Origin
 * Single source of truth for branding, contacts, and production origin.
 * Route SEO and canonical resolution delegate to the authoritative router system.
 */

import { DISPLAY_SUPPORT_EMAIL, MAILTO_SUPPORT_EMAIL } from './emailConfig';
import { parseRoute, getCanonicalUrl, updateRouteSeo } from '../router';

export { DISPLAY_SUPPORT_EMAIL, MAILTO_SUPPORT_EMAIL };

export const DEFAULT_PRODUCTION_ORIGIN = 'https://yaadon-ka-karwaan.online';
export const CANONICAL_URL = 'https://yaadon-ka-karwaan.online/';

/**
 * Resolves the canonical URL using the authoritative router system.
 */
export function resolveCanonicalUrl(rawUrl?: string): string {
  const origin = DEFAULT_PRODUCTION_ORIGIN;
  const targetUrl = rawUrl || (typeof window !== 'undefined' ? window.location.href : '');
  if (!targetUrl) return `${origin}/`;
  try {
    const parsed = new URL(targetUrl, origin);
    return getCanonicalUrl(parseRoute(parsed.pathname));
  } catch {
    return `${origin}/`;
  }
}

/**
 * Resolves the active public canonical origin across browser and SSR/build contexts.
 */
export function getPublicOrigin(): string {
  return DEFAULT_PRODUCTION_ORIGIN;
}

export const SITE_CONFIG = {
  name: 'Yaadon Ka Karwaan',
  nameHi: 'यादों का कारवाँ',
  title: 'Yaadon Ka Karwaan',
  tagline: 'यादें जो, दिल के करीब हैं...',
  taglineEn: '570 timeless Hindi songs across 6 golden eras (1950s–2000s).',
  defaultOrigin: DEFAULT_PRODUCTION_ORIGIN,
  supportEmailDisplay: DISPLAY_SUPPORT_EMAIL,
  supportEmailMailto: MAILTO_SUPPORT_EMAIL,
};

/**
 * Synchronizes document SEO metadata by delegating directly to the
 * single authoritative router SEO system.
 */
export function updateDocumentSeoMetadata(): void {
  if (typeof document === 'undefined') return;
  const route = parseRoute(window.location.pathname);
  updateRouteSeo(route);
}
