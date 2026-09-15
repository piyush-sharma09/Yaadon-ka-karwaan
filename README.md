# यादों का कारवां (Yaadon Ka Karwaan / YKK Music) — v9.2.0

> **यादें, जो दिल के करीब हैं** — A nostalgic Indian music experience inspired by vintage memories, timeless Hindi melodies, old streets, and warm evening light.

---

## 📻 Overview & Philosophy

**यादों का कारवां (YKK Music)** is a dedicated, ambient listening experience that curates golden eras of Indian cinema and classical nostalgia across 6 iconic decades: **1950s, 1960s, 1970s, 1980s, 1990s, and 2000s**.

The application is engineered as an authentic retro radio experience with dedicated, screen-level destinations:
- **Interactive Retro Radio Engine**: Authentic vintage dial tuner, amber glow, frequency display, cassette deck animations, and vinyl playback powered by the YouTube IFrame API.
- **570+ Master Hindi Song Catalog**: Complete timeless collection across 6 decades with verified metadata (singers, composers, lyricists, films, and release years).
- **Pure Dedicated Screen Architecture**: Real full-screen routing with browser history pushState, back/forward restoration, and zero disruptive popups.
- **Reliable SaaS Connection States**:
  - **Offline Screen**: Dedicated retro radio "NO INTERNET CONNECTION" display with "Try Again" and "Back Home" CTAs that reliably auto-restores without page reload when connection returns (zero mandatory /api/health dependency).
  - **Conservative Slow Connection Notice**: Non-blocking subtle notification: *"Slow connection — Trying to load smoothly…"*, auto-dismissing when quality improves.
- **Minimal FM Tuning Loader**: Zero artificial startup delays; ultra-lightweight (<1KB CSS) FM frequency sweep indicator that disappears the instant the UI is ready.
- **Restored 1200×630 Social Preview Artwork**: Authentic approved social card at `/og/yaadon-ka-karwaan-og.png` for rich social link previews.
- **Native-First Sharing with Fallback**: Immediate system-native share dialog with fallback preview displaying social artwork, *"Copy Message"*, and *"Copy Link"* actions.
- **Real 404 FM Signal Lost Screen**: Authentic CRT scanlines, vintage static noise, Shinchan companion GIF, and instant tuner recovery controls.
- **Storytelling About Screen**: Immersive journey detailing why the project exists, decade timelines, craft highlights, and creator credits.
- **Progressive Web App (PWA)**: Standalone portrait-primary mobile experience with offline resilience and `ykk-static-v9.2` service worker caching.

---

## 🗺️ Canonical Routing Architecture

Yaadon Ka Karwaan features **19 canonical, clean URLs** (without query parameters) indexed for search engines:

| Category | Canonical URL | Description |
| :--- | :--- | :--- |
| **Homepage** | `/` | Interactive Radio Experience (1950s Golden Dawn default) |
| **Era Landings** | `/1950sera` | 1950s The Golden Dawn (Lata, Rafi, Talat, Naushad) |
| | `/1960sera` | 1960s Romantic Symphony (Mukesh, Asha, S.D. Burman) |
| | `/1970sera` | 1970s Evergreen Classics (Kishore, R.D. Burman) |
| | `/1980sera` | 1980s Ghazals & Soul (Jagjit Singh, Khayyam, Shiv-Hari) |
| | `/1990sera` | 1990s Cassette Romance (Kumar Sanu, Alka, Udit) |
| | `/2000sera` | 2000s Millennial Classics (Sonu Nigam, KK, Shreya, Rahman) |
| **Era Queues** | `/1950s` | 1950s Master Queue & Track Browser |
| | `/1960s` | 1960s Master Queue & Track Browser |
| | `/1970s` | 1970s Master Queue & Track Browser |
| | `/1980s` | 1980s Master Queue & Track Browser |
| | `/1990s` | 1990s Master Queue & Track Browser |
| | `/2000s` | 2000s Master Queue & Track Browser |
| **Menu Screens** | `/menu` | Navigation Hub & Settings |
| | `/menu-favorites` | Saved Personal Classics & Heart Collection |
| | `/menu-theme` | Retro Atmospheric Lighting & Street Themes |
| | `/menu-support` | Contact, Feedback, & Community Support |
| | `/menu-about` | Story, Mission, Vintage Decade Timelines, & Credits |
| | `/menu-legal` | Disclaimer, Copyright, & Fair Use Terms |
| **404 FM** | `/404` | 404 FM Signal Lost Screen (noindex, nofollow) |

---

## 🏛 Architecture & Tech Stack

- **Frontend**: React 19, TypeScript, Tailwind CSS v4, Motion, Lucide Icons
- **Backend / Production Server**: Express 4 with TypeScript compilation via `esbuild` (`dist/server.cjs`)
- **Audio Engine**: `MusicBrain` state machine & persistent `YouTubeProvider` with user volume persistence
- **Listener Presence**: Client-side Indian Standard Time (IST) model (zero network requests, zero tracking)
- **Deployment Compatibility**: Cloudflare Pages (static SPA) + Cloudflare Workers / Express custom server / Docker
- **Security**: Strict Content Security Policy (CSP with `frame-ancestors 'self'`), IP volumetric flood guard, 10kb request body bounds, X-Content-Type-Options, Referrer-Policy, Permissions-Policy

---

## 🚀 Quick Start & Local Development

### 1. Prerequisites
- Node.js 20+ (or Node.js 22 LTS)
- npm 10+

### 2. Installation
```bash
npm install
```

### 3. Start Development Server
```bash
npm run dev
```
The server will boot on `http://localhost:3000` with Vite middleware.

---

## 📦 Production Verification & Build

To verify and produce a release build:
```bash
npm run lint
npm run build
npm run optimize:hero
npm run verify:preview
```

Start the production server:
```bash
npm start
```
Listens on `http://0.0.0.0:3000` (or the configured `PORT` environment variable).

---

## 📬 Contact & Creator

- **Developer**: Piyush Sharma
- **Instagram**: [@_piyush0609](https://instagram.com/_piyush0609)
- **Support & Inquiries**: [support@ykk.online](mailto:support.yaadonkakarvaan@gmail.com)
- **Official Website**: [https://yaadon-ka-karwaan.online](https://yaadon-ka-karwaan.online)
