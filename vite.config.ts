import tailwindcss from '@tailwindcss/vite';
import react from '@vitejs/plugin-react';
import fs from 'fs';
import path from 'path';
import {defineConfig, Plugin} from 'vite';
import { getFeaturedArtists, getLandmarkSongs, getSongSlug } from './src/data/catalogDirectory';

/**
 * Derives accurate lastmod dynamically from the newest music catalog modification date,
 * falling back dynamically to the current release date rather than hardcoded dates.
 */
function getContentLastmod(): string {
  try {
    const catalogDir = path.resolve(__dirname, 'src/data');
    if (fs.existsSync(catalogDir)) {
      const files = fs.readdirSync(catalogDir).filter(f => f.startsWith('catalog') && f.endsWith('.ts'));
      let maxMtime = 0;
      for (const file of files) {
        const stat = fs.statSync(path.join(catalogDir, file));
        if (stat.mtimeMs > maxMtime) maxMtime = stat.mtimeMs;
      }
      if (maxMtime > 0) {
        return new Date(maxMtime).toISOString().split('T')[0];
      }
    }
  } catch {
    // Graceful fallback
  }
  return new Date().toISOString().split('T')[0];
}

function escapeXml(unsafe: string): string {
  return String(unsafe || '').replace(/[<>&'"]/g, (c) => {
    switch (c) {
      case '<': return '&lt;';
      case '>': return '&gt;';
      case '&': return '&amp;';
      case '\'': return '&apos;';
      case '"': return '&quot;';
      default: return c;
    }
  });
}

interface SitemapUrl {
  loc: string;
  lastmod: string;
  changefreq: 'daily' | 'weekly' | 'monthly' | 'yearly';
  priority: string;
  image?: {
    loc: string;
    title: string;
  };
}

function generateSitemapContent(_origin: string, lastmod: string): string {
  const canonicalOrigin = 'https://yaadon-ka-karwaan.online';
  const urls: SitemapUrl[] = [
    // 1. Canonical Homepage
    {
      loc: `${canonicalOrigin}/`,
      lastmod,
      changefreq: 'daily',
      priority: '1.0',
      image: {
        loc: `${canonicalOrigin}/weblogo.png`,
        title: 'Yaadon Ka Karwaan (यादों का कारवाँ) - Evergreen Retro Hindi Radio',
      },
    },
    // 2. Canonical Era Landing Screens (/<era>era)
    {
      loc: `${canonicalOrigin}/1950sera`,
      lastmod,
      changefreq: 'weekly',
      priority: '0.9',
      image: {
        loc: `${canonicalOrigin}/weblogo.png`,
        title: '1950s The Golden Dawn Hindi Film Classics (शुरुआती दौर)',
      },
    },
    {
      loc: `${canonicalOrigin}/1960sera`,
      lastmod,
      changefreq: 'weekly',
      priority: '0.9',
      image: {
        loc: `${canonicalOrigin}/weblogo.png`,
        title: '1960s Romantic Symphony & Evergreen Melodies (स्वर्ण युग)',
      },
    },
    {
      loc: `${canonicalOrigin}/1970sera`,
      lastmod,
      changefreq: 'weekly',
      priority: '0.9',
      image: {
        loc: `${canonicalOrigin}/weblogo.png`,
        title: '1970s Evergreen Classics & Pancham RD Burman Era (सदाबहार)',
      },
    },
    {
      loc: `${canonicalOrigin}/1980sera`,
      lastmod,
      changefreq: 'weekly',
      priority: '0.9',
      image: {
        loc: `${canonicalOrigin}/weblogo.png`,
        title: '1980s Golden Ghazals & Soulful Melodies (ग़ज़ल व धुन)',
      },
    },
    {
      loc: `${canonicalOrigin}/1990sera`,
      lastmod,
      changefreq: 'weekly',
      priority: '0.9',
      image: {
        loc: `${canonicalOrigin}/weblogo.png`,
        title: '1990s Cassette Era Romance & Golden Nostalgia (रोमांटिक 90s)',
      },
    },
    {
      loc: `${canonicalOrigin}/2000sera`,
      lastmod,
      changefreq: 'weekly',
      priority: '0.9',
      image: {
        loc: `${canonicalOrigin}/weblogo.png`,
        title: '2000s Millennial Bollywood Classics (नई सदी के नगमे)',
      },
    },
    // 3. Canonical Era Queue Screens (/<era>)
    {
      loc: `${canonicalOrigin}/1950s`,
      lastmod,
      changefreq: 'weekly',
      priority: '0.8',
      image: {
        loc: `${canonicalOrigin}/weblogo.png`,
        title: '1950s Queue & Tracklist — Yaadon Ka Karwaan',
      },
    },
    {
      loc: `${canonicalOrigin}/1960s`,
      lastmod,
      changefreq: 'weekly',
      priority: '0.8',
      image: {
        loc: `${canonicalOrigin}/weblogo.png`,
        title: '1960s Queue & Tracklist — Yaadon Ka Karwaan',
      },
    },
    {
      loc: `${canonicalOrigin}/1970s`,
      lastmod,
      changefreq: 'weekly',
      priority: '0.8',
      image: {
        loc: `${canonicalOrigin}/weblogo.png`,
        title: '1970s Queue & Tracklist — Yaadon Ka Karwaan',
      },
    },
    {
      loc: `${canonicalOrigin}/1980s`,
      lastmod,
      changefreq: 'weekly',
      priority: '0.8',
      image: {
        loc: `${canonicalOrigin}/weblogo.png`,
        title: '1980s Queue & Tracklist — Yaadon Ka Karwaan',
      },
    },
    {
      loc: `${canonicalOrigin}/1990s`,
      lastmod,
      changefreq: 'weekly',
      priority: '0.8',
      image: {
        loc: `${canonicalOrigin}/weblogo.png`,
        title: '1990s Queue & Tracklist — Yaadon Ka Karwaan',
      },
    },
    {
      loc: `${canonicalOrigin}/2000s`,
      lastmod,
      changefreq: 'weekly',
      priority: '0.8',
      image: {
        loc: `${canonicalOrigin}/weblogo.png`,
        title: '2000s Queue & Tracklist — Yaadon Ka Karwaan',
      },
    },
    // 4. Canonical Dedicated Screens
    {
      loc: `${canonicalOrigin}/menu`,
      lastmod,
      changefreq: 'weekly',
      priority: '0.8',
      image: {
        loc: `${canonicalOrigin}/weblogo.png`,
        title: 'Menu & Destinations — Yaadon Ka Karwaan',
      },
    },
    {
      loc: `${canonicalOrigin}/menu-favorites`,
      lastmod,
      changefreq: 'weekly',
      priority: '0.7',
      image: {
        loc: `${canonicalOrigin}/weblogo.png`,
        title: 'Favorite Bollywood Songs — Yaadon Ka Karwaan',
      },
    },
    {
      loc: `${canonicalOrigin}/menu-theme`,
      lastmod,
      changefreq: 'weekly',
      priority: '0.7',
      image: {
        loc: `${canonicalOrigin}/weblogo.png`,
        title: 'Nostalgic Themes & Ambience — Yaadon Ka Karwaan',
      },
    },
    {
      loc: `${canonicalOrigin}/menu-about`,
      lastmod,
      changefreq: 'monthly',
      priority: '0.8',
      image: {
        loc: `${canonicalOrigin}/weblogo.png`,
        title: 'About Yaadon Ka Karwaan — Retro Bollywood Radio',
      },
    },
    {
      loc: `${canonicalOrigin}/menu-support`,
      lastmod,
      changefreq: 'monthly',
      priority: '0.8',
      image: {
        loc: `${canonicalOrigin}/weblogo.png`,
        title: 'Support & Contributions — Yaadon Ka Karwaan',
      },
    },
    {
      loc: `${canonicalOrigin}/menu-legal`,
      lastmod,
      changefreq: 'monthly',
      priority: '0.5',
      image: {
        loc: `${canonicalOrigin}/weblogo.png`,
        title: 'Legal, Privacy & DMCA — Yaadon Ka Karwaan',
      },
    },
    // 5. Canonical Search Discovery Hubs
    {
      loc: `${canonicalOrigin}/purane-hindi-gane`,
      lastmod,
      changefreq: 'weekly' as const,
      priority: '0.85',
      image: {
        loc: `${canonicalOrigin}/weblogo.png`,
        title: 'Purane Hindi Gane (पुराने हिंदी गाने) — Golden Era Bollywood Classics',
      },
    },
    {
      loc: `${canonicalOrigin}/evergreen-hindi-songs`,
      lastmod,
      changefreq: 'weekly' as const,
      priority: '0.85',
      image: {
        loc: `${canonicalOrigin}/weblogo.png`,
        title: 'Evergreen Hindi Songs (सदाबहार गाने) — Timeless Bollywood Melodies',
      },
    },
    {
      loc: `${canonicalOrigin}/classic-hindi-duets`,
      lastmod,
      changefreq: 'weekly' as const,
      priority: '0.85',
      image: {
        loc: `${canonicalOrigin}/weblogo.png`,
        title: 'Classic Hindi Duets (क्लासिक युगल गीत) — Romantic & Playful Vintage Pairings',
      },
    },
    // 6. Canonical Featured Artist Screens (/artist/<slug>)
    ...getFeaturedArtists().map((artist) => ({
      loc: `${canonicalOrigin}/artist/${artist.slug}`,
      lastmod,
      changefreq: 'weekly' as const,
      priority: '0.7',
      image: {
        loc: `${canonicalOrigin}/weblogo.png`,
        title: `${artist.name} Retro Hindi Songs & Classics — Yaadon Ka Karwaan`,
      },
    })),
    // 6. Canonical Landmark Song Screens (/song/<slug>)
    ...getLandmarkSongs().map((song) => ({
      loc: `${canonicalOrigin}/song/${getSongSlug(song)}`,
      lastmod,
      changefreq: 'monthly' as const,
      priority: '0.6',
      image: {
        loc: `${canonicalOrigin}/weblogo.png`,
        title: `${song.title} (${song.year || song.era}) by ${song.artist} — Yaadon Ka Karwaan`,
      },
    })),
  ];

  const xmlEntries = urls.map((u) => {
    let entry = `  <url>\n    <loc>${escapeXml(u.loc)}</loc>\n    <lastmod>${u.lastmod}</lastmod>\n    <changefreq>${u.changefreq}</changefreq>\n    <priority>${u.priority}</priority>`;
    if (u.image) {
      entry += `\n    <image:image>\n      <image:loc>${escapeXml(u.image.loc)}</image:loc>\n      <image:title>${escapeXml(u.image.title)}</image:title>\n    </image:image>`;
    }
    entry += `\n  </url>`;
    return entry;
  }).join('\n');

  return `<?xml version="1.0" encoding="UTF-8"?>\n<?xml-stylesheet type="text/xsl" href="/sitemap.xsl"?>\n<urlset xmlns="http://www.sitemaps.org/schemas/sitemap/0.9"\n        xmlns:image="http://www.google.com/schemas/sitemap-image/1.1">\n${xmlEntries}\n</urlset>\n`;
}

function dynamicSeoPlugin(): Plugin {
  const origin = 'https://yaadon-ka-karwaan.online';

  const writeSeoFiles = (dirPath: string) => {
    if (!fs.existsSync(dirPath)) return;
    const lastmod = getContentLastmod();
    const sitemapContent = generateSitemapContent(origin, lastmod);
    fs.writeFileSync(path.join(dirPath, 'sitemap.xml'), sitemapContent, 'utf-8');

    const robotsContent = `# https://www.robotstxt.org/robotstxt.html
User-agent: *
Allow: /
Allow: /.well-known/
Allow: /llms.txt
Allow: /openapi.yaml
Disallow: /api/

User-agent: GPTBot
Allow: /

User-agent: Google-Extended
Allow: /

User-agent: ClaudeBot
Allow: /

User-agent: meta-externalagent
Allow: /

User-agent: PerplexityBot
Allow: /

User-agent: Applebot-Extended
Allow: /

User-agent: Bytespider
Allow: /

User-agent: CCBot
Allow: /

Sitemap: ${origin}/sitemap.xml
`;
    fs.writeFileSync(path.join(dirPath, 'robots.txt'), robotsContent, 'utf-8');

    // Guarantee .well-known and openapi.yaml are reliably preserved in output
    const wellKnownDir = path.join(dirPath, '.well-known');
    if (!fs.existsSync(wellKnownDir)) {
      fs.mkdirSync(wellKnownDir, { recursive: true });
    }
    const publicAiPlugin = path.resolve(__dirname, 'public', '.well-known', 'ai-plugin.json');
    if (fs.existsSync(publicAiPlugin)) {
      fs.copyFileSync(publicAiPlugin, path.join(wellKnownDir, 'ai-plugin.json'));
    }
    const publicOpenApi = path.resolve(__dirname, 'public', 'openapi.yaml');
    if (fs.existsSync(publicOpenApi)) {
      fs.copyFileSync(publicOpenApi, path.join(dirPath, 'openapi.yaml'));
    }
  };

  return {
    name: 'dynamic-seo-plugin',
    buildStart() {
      // Synchronize public/ source assets dynamically at build/release start
      writeSeoFiles(path.resolve(__dirname, 'public'));
    },
    closeBundle() {
      // Guarantee dist/ output contains the exact canonical sitemap and robots
      writeSeoFiles(path.resolve(__dirname, 'dist'));
    }
  };
}

// Eliminate render-blocking CSS by loading the production bundle asynchronously while
// critical above-the-fold styling is preserved in index.html inline CSS
function asyncCssPlugin(): Plugin {
  return {
    name: 'async-css-plugin',
    enforce: 'post',
    transformIndexHtml(html) {
      return html.replace(
        /<link rel="stylesheet" crossorigin(="")? href="([^"]+\.css)">/g,
        '<link rel="stylesheet" href="$2" media="print" onload="this.media=\'all\'"><noscript><link rel="stylesheet" href="$2"></noscript>'
      );
    }
  };
}

export default defineConfig(() => {
  return {
    publicDir: path.resolve(__dirname, 'public'),
    plugins: [react(), tailwindcss(), dynamicSeoPlugin(), asyncCssPlugin()],
    resolve: {
      dedupe: ['react', 'react-dom'],
      alias: {
        '@': path.resolve(__dirname, '.'),
      },
    },
    esbuild: {
      drop: ['debugger'],
      legalComments: 'none',
      treeShaking: true,
    },
    build: {
      target: 'es2020',
      cssCodeSplit: true,
      minify: 'esbuild',
      sourcemap: false,
      reportCompressedSize: false,
      rollupOptions: {
        output: {
          manualChunks(id) {
            if (id.includes('node_modules')) {
              if (id.includes('react') || id.includes('react-dom')) {
                return 'vendor-react';
              }
              if (id.includes('lucide-react')) {
                return 'vendor-icons';
              }
            }
          },
        },
      },
      modulePreload: {
        polyfill: false,
        resolveDependencies: (filename, deps) => {
          return deps.filter((dep) => !dep.includes('catalog') && !dep.includes('ArtistScreen') && !dep.includes('SongScreen') && !dep.includes('DiscoveryHubScreen'));
        },
      },
    },
    server: {
      allowedHosts: true,
      // HMR is disabled in AI Studio via DISABLE_HMR env var.
      // Do not modify—file watching is disabled to prevent flickering during agent edits.
      hmr: process.env.DISABLE_HMR !== 'true',
      // Disable file watching when DISABLE_HMR is true to save CPU during agent edits.
      watch: process.env.DISABLE_HMR === 'true' ? null : {},
    },
  };
});
