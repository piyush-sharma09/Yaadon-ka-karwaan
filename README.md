# यादों का कारवां (Yaadon Ka Karwaan)

> **यादें, जो दिल के करीब हैं** — A nostalgic Indian music experience inspired by vintage memories, timeless Hindi melodies, old streets, and warm evening light.

---

## 📻 Overview & Philosophy

**यादों का कारवां** is a dedicated, ambient listening experience that curates golden eras of Indian cinema and classical nostalgia across 6 iconic decades: **1950s, 1960s, 1970s, 1980s, 1990s, and 2000s**.

The application is engineered as a single-screen, immersive visual and auditory journey featuring:
- High-definition Indian street aesthetic backgrounds (adaptive portrait/landscape composition).
- Dedicated vinyl playback engine powered by the YouTube IFrame API.
- Complete 570+ master song catalog spanning 1950s through 2000s with verified artist, movie, and year metadata.
- Seamless continuous queue playback with automatic fallbacks, shuffle, and repeat modes.
- Nostalgic radio tuner era selector (1950s – 2000s).
- Isolated high-performance progress bar updates (250ms interval with zero full-page re-renders).
- Real-time active listener presence backed by 100% client-side Indian Standard Time (IST) model.
- Direct external links to official YouTube Music and Spotify playlists.
- Era Safar journey explorer, About dialog, Special Thanks, and UPI/QR support.
- Fully offline-capable Progressive Web App (PWA) with manifest and service worker.

---

## 🏛 Architecture & Tech Stack

- **Frontend**: React 19, TypeScript, Tailwind CSS v4, Motion, Lucide Icons
- **Backend / Production Server**: Express 4 with TypeScript compilation via `esbuild` (`dist/server.cjs`)
- **Audio Engine**: `MusicBrain` state machine & persistent `YouTubeProvider` with user volume persistence
- **Listener Activity Indicator**: Lightweight client-side IST-based simulation (zero network requests, zero backend dependencies)
- **Deployment Compatibility**: 100% ready for Cloudflare Pages (static SPA) + Cloudflare Workers / Express custom server / Docker containers
- **Security**: Strict Content Security Policy (CSP with `frame-ancestors 'self'`), per-client token-bucket rate limiting, IP-level volumetric flood guard, 10kb request body bounds, X-Content-Type-Options, Referrer-Policy, Permissions-Policy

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

## 📦 Production Build & Deployment

### 1. Build
```bash
npm run build
```
This performs a two-stage build:
1. `vite build` $\rightarrow$ Outputs optimized, hashed static frontend bundles to `dist/`.
2. `esbuild server.ts` $\rightarrow$ Compiles the Express production server to CommonJS at `dist/server.cjs`.

### 2. Run Production Server
```bash
npm start
```
Starts the production server on `http://0.0.0.0:3000` (or `PORT` environment variable).

---

## ⚙️ Environment Variables

All variables are optional. The application boots and runs in local dev and preview without any variables set.

| Variable | Default | Description |
| :--- | :--- | :--- |
| `PORT` | `3000` | Port on which the Express server listens. |
| `NODE_ENV` | `development` | Environment mode (`production` or `development`). |
| `VITE_PUBLIC_ORIGIN` | `(optional)` | Public canonical origin URL for dynamic sitemap and metadata when deployed to a custom domain. |

---

## 📡 API Endpoints

- `GET /api/health` — Lightweight health check endpoint returning server status and timestamp.
- `GET /sitemap.xml` — Dynamic canonical sitemap XML respecting `VITE_PUBLIC_ORIGIN`.

---

## 🛡️ Production & Scalability Notes

1. **Client-Side Live Listener Indicator**:
   - 100% client-side Indian Standard Time (IST) based activity indicator.
   - Operates with zero network requests and zero backend dependencies.
   - Dynamically adapts ranges across morning, afternoon, evening, and night with natural small fluctuations.

2. **Reverse Proxy & HTTPS**:
   - The server enables `app.set('trust proxy', 1)`. When deploying behind Nginx, Caddy, Cloudflare, or Cloud Run, ensure HTTPS termination passes standard `X-Forwarded-For` and `X-Forwarded-Proto` headers.

3. **YouTube IFrame API Playback**:
   - Audio is streamed through an authorized offscreen YouTube IFrame.
   - Embedded videos that restrict third-party playback (Error 150/101) are automatically filtered and skipped to ensure uninterrupted listening.


