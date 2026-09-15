# Release Notes — Yaadon Ka Karwaan

## Version 9.2.0 — Production Fixes, Social Previews, Sharing & Performance Optimization (v9.2.0)

### Highlights & Major Upgrades

1. **Reliable Offline Detection & Restoration**:
   - Eliminated mandatory `/api/health` dependency for basic offline detection.
   - Built robust offline detection on native browser primitives (`navigator.onLine`, `window.onoffline`, `window.ononline`, and `document.onvisibilitychange`).
   - "Try Again" immediately verifies `navigator.onLine` and performs an optional single lightweight probe only when explicitly clicked, smoothly restoring the app, route, and audio state without page reload.
   - Preserves player deck, volume, selected era, and queue.

2. **Refined Slow Connection UX**:
   - Conservative network assessment via Network Information API without repetitive probing.
   - Non-blocking notice: *"Slow connection — Trying to load smoothly…"*, automatically dismissing when network quality recovers.

3. **Restored 1200×630 Social Preview Artwork (OG & Twitter)**:
   - Recovered exact approved vintage radio artwork from repository history.
   - Created dedicated production assets at `/public/og/yaadon-ka-karwaan-og.png` and `/public/og/yaadon-ka-karwaan-og.webp` (1200×630).
   - Synchronized `og:image`, `og:image:secure_url`, `og:image:type`, `og:image:width`, `og:image:height`, and `twitter:image` tags.
   - Social artwork is strictly for metadata and link preview—never requested or preloaded by the radio homepage runtime.

4. **Refined Native & Fallback Sharing Flow**:
   - Native system share (`navigator.share()`) remains instant first priority.
   - Treats image file sharing as a non-blocking progressive enhancement that never delays native share.
   - User cancellation of native share does not trigger fallback.
   - Fallback share dialog features the 1200×630 social preview card, descriptive text, *"Copy Message"*, and *"Copy Link"* buttons alongside social messaging shortcuts.

5. **SearchAction Schema Correction**:
   - Removed nonexistent `SearchAction` from JSON-LD structured data to eliminate search console schema warnings.

6. **PWA & Cache Synchronization**:
   - Service worker cache version cleanly bumped to `ykk-static-v9.2`.
   - Removed obsolete `appicon-256.webp` preload link header from server configuration.

---

## Version 9.1.0 — Production Refinements, SaaS Network Experience & Performance Release (v9.1.0)

### Highlights & Major Upgrades

1. **Progressive Desktop Email Handling & Fallback**:
   - Maintained official visual identity `support@ykk.online` across all client UI strings while keeping `mailto:support.yaadonkakarvaan@gmail.com` as the active destination.
   - Introduced a user-friendly "Open Gmail" web compose fallback (`https://mail.google.com/mail/?view=cm&fs=1&to=support.yaadonkakarvaan@gmail.com...`) for desktop PC users without a configured default desktop email client.
   - Preserves subject and body parameters without ever visually exposing the private Gmail address in the client interface.
   - Never interferes with mobile mail app behavior.

2. **SaaS-Quality Network Experience (Offline & Slow Connection States)**:
   - **Dedicated Offline Screen**: Beautiful retro radio "No Internet Connection" interface featuring CRT scanline aesthetics, amber antenna signal indicator, and "Try Again" and "Back Home" action controls.
   - **Non-Destructive Restoration**: When connectivity is restored, the offline screen unmounts and resumes the user's active screen and playback state without triggering a full page reload.
   - **Subtle Slow Connection Notice**: Non-blocking notification alerts users when their network degrades (`"Slow connection — Trying to reconnect / load smoothly…"`), disappearing automatically once connection improves without obstructing player deck or controls.
   - **Conservative Zero-Request Monitoring**: Uses native browser `online`/`offline` events and the Network Information API (`navigator.connection`) without wasteful polling loops.

3. **Minimal Premium FM Tuning Loader & Zero-Delay Startup**:
   - Replaced heavy 15KB splash animation (with 120px app icon, 3.5s zoom animation, and artificial 3.1s progress bar delay) with an ultra-lightweight (<1KB CSS) FM radio tuning indicator (`FM 98.4 MHz • Tuning Radio...`).
   - Eliminated artificial startup delays in `SplashLoader.tsx` so the radio application is interactive and visible immediately upon hydration.
   - Removed `/appicon-256.webp` preload link from `index.html`.
   - Full support for `@media (prefers-reduced-motion: reduce)`.

4. **SEO & Semantic Entity Optimization**:
   - Removed obsolete `<meta name="keywords">` tag.
   - Expanded homepage title to naturally cover primary and secondary brand names: `Yaadon Ka Karwaan | Vintage Hindi Songs & Retro Radio — यादों का कारवाँ (YKK Music)`.
   - Updated meta description and JSON-LD structured data to index brand variations (`Yaadon Ka Karwaan`, `यादों का कारवाँ`, `YKK Music`, `Yaadonkakarwaan`, `Yaadon Ka Karwaan YKK`) without keyword stuffing.
   - Updated manifest `short_name` to `"YKK Music"`.

5. **Entity & Brand Consistency**:
   - Established single source of truth in `brandConfig.ts` and `emailConfig.ts`.
   - Synchronized across UI components, `llms.txt`, and `.well-known/ai-plugin.json`.

6. **Expanded Automated Preview Verification Suite**:
   - Added automated tests in `scripts/verify-preview.mjs` verifying canonical routes, offline UI, slow network UI, Gmail web fallback, minimal loader constraints, PWA manifest validity, and absence of stale query-based canonical URLs.

---

## Version 9.0.0 — Final Production Polish & Master Architecture Release (v9.0.0)

### Highlights & Major Upgrades

1. **Global Contact System Fix**:
   - Standardized the official display support email globally to `support@ykk.online`.
   - Wired backend `mailto:` destination to `mailto:support.yaadonkakarvaan@gmail.com` without ever exposing the Gmail address visually in the client UI.
   - Updated creator Instagram presence to `@_piyush0609` (`https://instagram.com/_piyush0609`).
   - Synchronized across About Screen, Support Screen, Contact Section, Footer, Share Screen, Schema JSON-LD, `llms.txt`, and `.well-known/ai-plugin.json`.

2. **Complete Storytelling About Screen Rebuild**:
   - **Hero Header**: Vintage vinyl and brand logo display, warm wooden texture backdrop, and tagline *"यादें, जो दिल के करीब हैं..."*.
   - **Section 1 (The Genesis)**: Narrative on why Yaadon Ka Karwaan was created — reviving the warmth of radio, family evenings, and analogue soul.
   - **Section 2 (Decades of Melody)**: Six interactive vintage timeline cards (1950s The Golden Dawn through 2000s Millennial Classics) with signature artists and mood descriptions.
   - **Section 3 (Crafted with Care)**: Highlights showcasing 570+ curated songs, the authentic interactive radio experience, vintage atmosphere, zero advertisements, and uninterrupted streaming.
   - **Section 4 (Credits & Creator)**: Created by Piyush Sharma with quick contact and Instagram links.
   - **Footer**: Centered vintage logo with copyright and nostalgic closure.

3. **Native-First Sharing Architecture**:
   - Prioritizes `navigator.share()` for immediate system share dialog on mobile devices.
   - Elegant bottom-sheet / modal fallback for desktop or unsupported environments.
   - Quick one-tap copy button with instant toast feedback (*"Copied to clipboard."*).
   - Direct share channels: WhatsApp, Telegram, X (Twitter), and Instagram profile copy.
   - Zero marketing poster attachments.

4. **Complete Elimination of Promotional Poster System**:
   - Deleted `poster.png`, `poster.webp`, and `poster.avif`.
   - Removed all marketing hero scripts and build pipeline references.
   - Replaced OpenGraph and Twitter social cards with `weblogo.png` (512x512).

5. **Canonical SEO Architecture**:
   - Rebuilt all canonical URLs to strictly use clean pathnames rather than query parameters.
   - 19 indexed canonical URLs: `/`, 6 era landings (`/1950sera`–`/2000sera`), 6 era queues (`/1950s`–`/2000s`), and 6 menu screens (`/menu`, `/menu-favorites`, `/menu-theme`, `/menu-support`, `/menu-about`, `/menu-legal`).
   - Dynamic client and server synchronization of document title, meta descriptions, canonical link, and OpenGraph/Twitter cards.
   - Explicit `noindex, nofollow` on `/404` and unknown routes.

6. **Sitemap & Search Engine Metadata Rebuild**:
   - Rebuilt `sitemap.xml` to include exactly the 19 canonical routes with appropriate priority weights.
   - Updated `robots.txt` with `Disallow: /404`.
   - Synchronized `llms.txt`, `.well-known/ai-plugin.json`, and `openapi.yaml`.

7. **Real 404 FM Signal Lost Experience**:
   - Dedicated retro 404 screen featuring CRT scanlines, vintage radio static background, and lazy-loaded Shinchan companion animation.
   - Action controls: *"Tune Me Back Home"*, *"Play Random Era"*, and *"Go Back"*.
   - Emits HTTP 404 status on server-side requests and sets `noindex, nofollow`.

8. **PWA Standalone & Offline Resilience**:
   - Set manifest orientation to `portrait-primary` and display to `standalone`.
   - Theme and background colors set to `#120b08`.
   - Service Worker cache bumped to `ykk-static-v9.0`.
   - Custom retro-styled offline fallback page with *"Retry Connection"* and *"Return to Radio"* buttons.

9. **History & Navigation Hardening**:
   - Strict `window.history.pushState` navigation across all screens.
   - Automatic scroll restoration to top on route navigation.
   - Full browser back and forward button support.

---

## Previous Releases

### Version 6.2.0 — Media Manager Final Cleanup Patch
- Instant background media session and notification teardown upon `visibilitychange`.
- Cache version updated to `ykk-static-v6.2`.
- Pure static build artifacts for Cloudflare Pages and Express.
