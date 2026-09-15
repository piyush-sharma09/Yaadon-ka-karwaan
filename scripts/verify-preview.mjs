import fs from 'node:fs';
import path from 'node:path';
import { fileURLToPath } from 'node:url';
import sharp from 'sharp';

const __filename = fileURLToPath(import.meta.url);
const __dirname = path.dirname(__filename);
const rootDir = path.resolve(__dirname, '..');

console.log('====================================================');
console.log('YAADON KA KARWAAN — PRODUCTION PREVIEW VERIFICATION (v9.2)');
console.log('====================================================\n');

let allPassed = true;

function check(title, condition, extra = '') {
  if (condition) {
    console.log(`✓ [PASS] ${title} ${extra}`);
  } else {
    console.error(`✗ [FAIL] ${title} ${extra}`);
    allPassed = false;
  }
}

async function runVerification() {
  // 1. Production Build Files
  const distIndex = path.join(rootDir, 'dist', 'index.html');
  const distServer = path.join(rootDir, 'dist', 'server.cjs');
  const distAssets = path.join(rootDir, 'dist', 'assets');

  check('dist/index.html exists', fs.existsSync(distIndex));
  check('dist/server.cjs exists', fs.existsSync(distServer));
  check('dist/assets directory exists', fs.existsSync(distAssets));

  if (fs.existsSync(distAssets)) {
    const assets = fs.readdirSync(distAssets);
    const requiredScreens = ['ThemeScreen', 'AboutScreen', 'LegalScreen', 'MenuScreen', 'SupportScreen', 'QueueScreen'];
    for (const screen of requiredScreens) {
      const hasScreen = assets.some(f => f.startsWith(screen) && f.endsWith('.js'));
      check(`Dedicated code-split bundle for ${screen}`, hasScreen);
    }
  }

  // 2. OFFLINE TESTS
  const offlineScreenPath = path.join(rootDir, 'src', 'components', 'OfflineScreen.tsx');
  check('OfflineScreen exists at src/components/OfflineScreen.tsx', fs.existsSync(offlineScreenPath));
  const offlineScreenContent = fs.readFileSync(offlineScreenPath, 'utf-8');
  check('OfflineScreen has NO INTERNET CONNECTION title', offlineScreenContent.includes('NO INTERNET CONNECTION'));
  check('OfflineScreen has signal lost subtitle', offlineScreenContent.includes('"Your radio signal has gone offline."'));
  check('OfflineScreen has check connection description', offlineScreenContent.includes('Check your connection and try again.'));
  check('OfflineScreen has Try Again CTA', offlineScreenContent.includes('Try Again'));
  check('OfflineScreen has Back Home CTA', offlineScreenContent.includes('Back Home'));

  const useNetworkQualityPath = path.join(rootDir, 'src', 'hooks', 'useNetworkQuality.ts');
  check('useNetworkQuality.ts exists', fs.existsSync(useNetworkQualityPath));
  const useNetworkQualityContent = fs.readFileSync(useNetworkQualityPath, 'utf-8');
  check('useNetworkQuality handles online/offline window events', useNetworkQualityContent.includes("addEventListener('online'") && useNetworkQualityContent.includes("addEventListener('offline'"));
  check('useNetworkQuality checks navigator.onLine', useNetworkQualityContent.includes('navigator.onLine'));
  check('useNetworkQuality has NO mandatory /api/health dependency', !useNetworkQualityContent.includes('/api/health'));

  const appTsxContent = fs.readFileSync(path.join(rootDir, 'src', 'App.tsx'), 'utf-8');
  check('App.tsx wires useNetworkQuality', appTsxContent.includes('useNetworkQuality'));
  check('App.tsx renders OfflineScreen', appTsxContent.includes('<OfflineScreen'));
  check('App.tsx handles slow connection notice copy', appTsxContent.includes('Slow connection — Trying to load smoothly…'));

  // 3. OG / SOCIAL IMAGE TESTS
  const ogPngPath = path.join(rootDir, 'public', 'og', 'yaadon-ka-karwaan-og.png');
  const ogWebpPath = path.join(rootDir, 'public', 'og', 'yaadon-ka-karwaan-og.webp');
  check('OG image exists at public/og/yaadon-ka-karwaan-og.png', fs.existsSync(ogPngPath));
  check('OG webp exists at public/og/yaadon-ka-karwaan-og.webp', fs.existsSync(ogWebpPath));

  if (fs.existsSync(ogPngPath)) {
    const ogMeta = await sharp(ogPngPath).metadata();
    check('OG PNG dimensions are exactly 1200x630', ogMeta.width === 1200 && ogMeta.height === 630, `(${ogMeta.width}x${ogMeta.height})`);
  }

  const indexHtmlContent = fs.readFileSync(path.join(rootDir, 'index.html'), 'utf-8');
  check('index.html og:image points to /og/yaadon-ka-karwaan-og.png', indexHtmlContent.includes('https://yaadon-ka-karwaan.online/og/yaadon-ka-karwaan-og.png'));
  check('index.html twitter:image points to /og/yaadon-ka-karwaan-og.png', indexHtmlContent.includes('name="twitter:image" content="https://yaadon-ka-karwaan.online/og/yaadon-ka-karwaan-og.png"'));
  check('index.html has og:image:width 1200', indexHtmlContent.includes('property="og:image:width" content="1200"'));
  check('index.html has og:image:height 630', indexHtmlContent.includes('property="og:image:height" content="630"'));

  const heroTsxContent = fs.readFileSync(path.join(rootDir, 'src', 'components', 'Hero.tsx'), 'utf-8');
  const headerTsxContent = fs.readFileSync(path.join(rootDir, 'src', 'components', 'Header.tsx'), 'utf-8');
  check('Hero.tsx does not load or reference OG image', !heroTsxContent.includes('yaadon-ka-karwaan-og'));
  check('Header.tsx does not load or reference OG image', !headerTsxContent.includes('yaadon-ka-karwaan-og'));
  check('index.html does not preload OG image', !indexHtmlContent.includes('rel="preload" as="image" href="/og/yaadon-ka-karwaan-og.png"'));

  // 4. SHARING TESTS
  const shareUtilsContent = fs.readFileSync(path.join(rootDir, 'src', 'utils', 'shareUtils.ts'), 'utf-8');
  check('shareUtils has navigator.share() path', shareUtilsContent.includes('navigator.share'));
  check('shareUtils has fallback path', shareUtilsContent.includes('onFallback()'));
  check('shareUtils cancellation (AbortError) does not trigger fallback', shareUtilsContent.includes('AbortError'));

  const shareModalContent = fs.readFileSync(path.join(rootDir, 'src', 'components', 'ShareModal.tsx'), 'utf-8');
  check('ShareModal displays OG preview image', shareModalContent.includes('/og/yaadon-ka-karwaan-og.png'));
  check('ShareModal displays message', shareModalContent.includes('SHARE_DATA.text'));
  check('ShareModal has Copy Message button', shareModalContent.includes('Copy Message'));
  check('ShareModal has Copy Link button', shareModalContent.includes('Copy Link'));

  // 5. PERFORMANCE TESTS
  check('index.html has minimal fm-tuning-loader', indexHtmlContent.includes('fm-tuning-loader') && indexHtmlContent.includes('FM 98.4 MHz'));
  check('index.html has no heavy pre-splash-wrap', !indexHtmlContent.includes('pre-splash-wrap'));
  check('index.html has no appicon preload', !indexHtmlContent.includes('rel="preload" as="image" href="/appicon-256.webp"'));
  const splashLoaderContent = fs.readFileSync(path.join(rootDir, 'src', 'components', 'SplashLoader.tsx'), 'utf-8');
  check('SplashLoader has no artificial 2-3s delay timer', !splashLoaderContent.includes('pre-fill 3.1s'));
  check('index.html has no hero image preloads', !indexHtmlContent.includes('hero-desktop.avif') && !indexHtmlContent.includes('hero-mobile.avif'));
  check('index.html has no Shinchan GIF preload', !indexHtmlContent.includes('shinchain.gif'));

  // 6. SEO & CANONICAL TESTS
  const routerContent = fs.readFileSync(path.join(rootDir, 'src', 'router.ts'), 'utf-8');
  check('Router validates canonical era landings', routerContent.includes('era-landing'));
  check('Router validates canonical era queues', routerContent.includes('era-queue'));
  check('Router validates menu destinations', routerContent.includes('/menu-theme') && routerContent.includes('/menu-favorites'));
  check('Router isolates unknown routes as 404', routerContent.includes("return { type: '404' };"));
  check('Router title includes YKK Music brand', routerContent.includes('YKK Music'));

  const serverTsContent = fs.readFileSync(path.join(rootDir, 'server.ts'), 'utf-8');
  check('server.ts defines CANONICAL_ROUTES set', serverTsContent.includes('CANONICAL_ROUTES = new Set'));
  check('server.ts checks CANONICAL_ROUTES for 200 / 404 status', serverTsContent.includes('CANONICAL_ROUTES.has(normalizedPath)'));
  check('server.ts has no appicon preload link', !serverTsContent.includes('</appicon-256.webp>; rel=preload'));

  const sitemapContent = fs.readFileSync(path.join(rootDir, 'public', 'sitemap.xml'), 'utf-8');
  check('sitemap.xml has homepage /', sitemapContent.includes('<loc>https://yaadon-ka-karwaan.online/</loc>'));
  check('sitemap.xml has 1950sera', sitemapContent.includes('<loc>https://yaadon-ka-karwaan.online/1950sera</loc>'));
  check('sitemap.xml has 1950s queue', sitemapContent.includes('<loc>https://yaadon-ka-karwaan.online/1950s</loc>'));
  check('sitemap.xml has menu-about', sitemapContent.includes('<loc>https://yaadon-ka-karwaan.online/menu-about</loc>'));
  check('sitemap.xml has NO query parameter URLs', !sitemapContent.includes('?era=') && !sitemapContent.includes('?view='));
  check('sitemap.xml has NO /404 entry', !sitemapContent.includes('<loc>https://yaadon-ka-karwaan.online/404</loc>'));

  check('index.html structured data has NO nonexistent SearchAction route', !indexHtmlContent.includes('SearchAction'));

  // 7. PWA TESTS
  const manifestWebPath = path.join(rootDir, 'public', 'manifest.webmanifest');
  const manifestJsonPath = path.join(rootDir, 'public', 'manifest.json');
  check('manifest.webmanifest exists', fs.existsSync(manifestWebPath));
  check('manifest.json exists', fs.existsSync(manifestJsonPath));
  if (fs.existsSync(manifestWebPath)) {
    const parsedManifest = JSON.parse(fs.readFileSync(manifestWebPath, 'utf-8'));
    check('manifest short_name is YKK Music', parsedManifest.short_name === 'YKK Music');
    check('manifest display is standalone', parsedManifest.display === 'standalone');
    check('manifest orientation is portrait-primary', parsedManifest.orientation === 'portrait-primary');
  }

  const swContent = fs.readFileSync(path.join(rootDir, 'public', 'sw.js'), 'utf-8');
  check('sw.js cache version is current (ykk-static-v9.2)', swContent.includes("CACHE_NAME = 'ykk-static-v9.2'"));

  console.log('\n====================================================');
  if (allPassed) {
    console.log('✓ ALL PREVIEW VERIFICATIONS PASSED (100% READY FOR RELEASE)');
    console.log('====================================================\n');
    process.exit(0);
  } else {
    console.error('✗ PREVIEW VERIFICATIONS FAILED');
    console.log('====================================================\n');
    process.exit(1);
  }
}

runVerification().catch((err) => {
  console.error('Verification script crashed:', err);
  process.exit(1);
});

