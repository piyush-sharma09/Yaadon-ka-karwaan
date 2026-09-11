/**
 * Browser & WebView Environment Detection Utilities
 * Detects Instagram, Facebook, WhatsApp, Telegram, Android WebView, and other In-App WebViews safely.
 */

export function isInstagramBrowser(): boolean {
  if (typeof window === 'undefined' || !window.navigator) return false;
  const ua = window.navigator.userAgent || window.navigator.vendor || '';
  return /Instagram/i.test(ua);
}

export function isFacebookBrowser(): boolean {
  if (typeof window === 'undefined' || !window.navigator) return false;
  const ua = window.navigator.userAgent || window.navigator.vendor || '';
  return /(FBAN|FBAV|FB_IAB|FB4A|FBIOS|Messenger)/i.test(ua);
}

export function isWhatsAppBrowser(): boolean {
  if (typeof window === 'undefined' || !window.navigator) return false;
  const ua = window.navigator.userAgent || window.navigator.vendor || '';
  return /WhatsApp/i.test(ua);
}

export function isTelegramBrowser(): boolean {
  if (typeof window === 'undefined' || !window.navigator) return false;
  const ua = window.navigator.userAgent || window.navigator.vendor || '';
  return /Telegram/i.test(ua);
}

export function isAndroidWebView(): boolean {
  if (typeof window === 'undefined' || !window.navigator) return false;
  const ua = window.navigator.userAgent || window.navigator.vendor || '';
  return /;\s*wv\b|Android.*Version\/[0-9.]+/i.test(ua);
}

export function isInAppBrowser(): boolean {
  if (typeof window === 'undefined' || !window.navigator) return false;
  const ua = window.navigator.userAgent || window.navigator.vendor || '';
  return /(Instagram|FBAN|FBAV|FB_IAB|FB4A|FBIOS|Messenger|Line|Twitter|Snapchat|WhatsApp|Telegram|;\s*wv\b)/i.test(ua);
}

