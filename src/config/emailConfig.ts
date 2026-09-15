/**
 * Centralized Email & Social Configuration Constants & Progressive Desktop Helpers
 * 
 * - DISPLAY_SUPPORT_EMAIL: Visible text displayed across the website UI ("support@ykk.online").
 * - MAILTO_SUPPORT_EMAIL: The active destination address opened when clicking mailto: links ("mailto:support.yaadonkakarvaan@gmail.com").
 *   NOTE: Never visually expose the Gmail address in the user interface.
 * - INSTAGRAM_HANDLE: Official Instagram handle ("@_piyush0609").
 * - INSTAGRAM_URL: Official Instagram profile link ("https://instagram.com/_piyush0609").
 */

import { BRAND_CONFIG } from './brandConfig';

export const DISPLAY_SUPPORT_EMAIL = BRAND_CONFIG.visibleEmail;
export const RAW_DESTINATION_EMAIL = BRAND_CONFIG.mailToEmail;
export const MAILTO_SUPPORT_EMAIL = `mailto:${BRAND_CONFIG.mailToEmail}`;

export const INSTAGRAM_HANDLE = BRAND_CONFIG.instagramHandle;
export const INSTAGRAM_URL = BRAND_CONFIG.instagramUrl;

/**
 * Builds a desktop-friendly Gmail web compose URL pre-addressed to the support inbox.
 * Never exposes the private Gmail address in visible UI strings.
 */
export function getGmailComposeUrl(
  subject = 'Yaadon Ka Karwaan Feedback & Inquiry',
  body = ''
): string {
  const params = new URLSearchParams();
  params.set('view', 'cm');
  params.set('fs', '1');
  params.set('to', RAW_DESTINATION_EMAIL);
  if (subject) params.set('su', subject);
  if (body) params.set('body', body);
  return `https://mail.google.com/mail/?${params.toString()}`;
}

/**
 * Builds a standard mailto: URL preserving optional subject and body parameters.
 */
export function getMailtoUrl(subject?: string, body?: string): string {
  if (!subject && !body) return MAILTO_SUPPORT_EMAIL;
  const params = new URLSearchParams();
  if (subject) params.set('subject', subject);
  if (body) params.set('body', body);
  return `mailto:${RAW_DESTINATION_EMAIL}?${params.toString()}`;
}
