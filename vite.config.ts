import tailwindcss from '@tailwindcss/vite';
import react from '@vitejs/plugin-react';
import fs from 'fs';
import path from 'path';
import {defineConfig, Plugin} from 'vite';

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
    caption?: string;
  };
}

function generateSitemapContent(_origin: string, lastmod: string): string {
  const canonicalOrigin = 'https://yaadon-ka-karwaan.online';
  const urls: SitemapUrl[] = [
    {
      loc: `${canonicalOrigin}/`,
      lastmod,
      changefreq: 'daily',
      priority: '1.0',
    },
  ];

  const xmlEntries = urls.map((u) => {
    return `  <url>\n    <loc>${escapeXml(u.loc)}</loc>\n    <lastmod>${u.lastmod}</lastmod>\n    <changefreq>${u.changefreq}</changefreq>\n    <priority>${u.priority}</priority>\n  </url>`;
  }).join('\n');

  return `<?xml version="1.0" encoding="UTF-8"?>\n<?xml-stylesheet type="text/xsl" href="/sitemap.xsl"?>\n<urlset xmlns="http://www.sitemaps.org/schemas/sitemap/0.9">\n${xmlEntries}\n</urlset>\n`;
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
              if (id.includes('motion')) return 'vendor-motion';
              if (id.includes('lucide-react')) return 'vendor-icons';
              if (id.includes('qrcode')) return 'vendor-qrcode';
            }
          },
        },
      },
      modulePreload: {
        polyfill: false,
        resolveDependencies: (filename, deps) => {
          return deps.filter((dep) => !dep.includes('catalog'));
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
