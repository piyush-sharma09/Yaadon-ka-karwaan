/**
 * Yaadon Ka Karwaan — Centralized Brand & Identity Source of Truth
 * 
 * Defines official brand names, public contact identifiers, and social endpoints.
 * All UI components, metadata generators, and screen views must reference these
 * constants to ensure 100% entity consistency across the application.
 */

export const BRAND_CONFIG = {
  brandName: 'Yaadon Ka Karwaan',
  hindiBrandName: 'यादों का कारवाँ',
  shortBrandName: 'YKK Music',
  taglineHi: 'यादें जो, दिल के करीब हैं...',
  taglineEn: '570+ timeless Hindi songs across 6 golden eras (1950s–2000s).',
  visibleEmail: 'support@ykk.online',
  mailToEmail: 'support.yaadonkakarvaan@gmail.com',
  instagramHandle: '@_piyush0609',
  instagramUrl: 'https://instagram.com/_piyush0609',
  origin: 'https://yaadon-ka-karwaan.online',
} as const;

export const {
  brandName,
  hindiBrandName,
  shortBrandName,
  visibleEmail,
  mailToEmail,
  instagramHandle,
  instagramUrl,
} = BRAND_CONFIG;
