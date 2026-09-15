import fs from 'node:fs';
import path from 'node:path';
import { fileURLToPath } from 'node:url';

const __filename = fileURLToPath(import.meta.url);
const __dirname = path.dirname(__filename);
const rootDir = path.resolve(__dirname, '..');

console.log('====================================================');
console.log('YAADON KA KARWAAN — PRODUCTION PREVIEW VERIFICATION');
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

// 2. Asset Integrity: Shinchan GIF & Poster Removal
const shinchanPath = path.join(rootDir, 'public', '404', 'shinchain.gif');
check('Shinchan GIF exists at public/404/shinchain.gif', fs.existsSync(shinchanPath));
if (fs.existsSync(shinchanPath)) {
  const stat = fs.statSync(shinchanPath);
  check('Shinchan GIF size is valid (~358 KB)', stat.size > 350000 && stat.size < 400000, `(${stat.size} bytes)`);
}

const posterPath = path.join(rootDir, 'public', 'poster.png');
const posterWebpPath = path.join(rootDir, 'public', 'poster.webp');
const posterAvifPath = path.join(rootDir, 'public', 'poster.avif');
check('Poster removed: public/poster.png does not exist', !fs.existsSync(posterPath));
check('Poster removed: public/poster.webp does not exist', !fs.existsSync(posterWebpPath));
check('Poster removed: public/poster.avif does not exist', !fs.existsSync(posterAvifPath));

// 3. Homepage Purity & Poster Cleanliness
const indexHtmlContent = fs.readFileSync(path.join(rootDir, 'index.html'), 'utf-8');
const heroTsxContent = fs.readFileSync(path.join(rootDir, 'src', 'components', 'Hero.tsx'), 'utf-8');
const headerTsxContent = fs.readFileSync(path.join(rootDir, 'src', 'components', 'Header.tsx'), 'utf-8');
const shareModalContent = fs.readFileSync(path.join(rootDir, 'src', 'components', 'ShareModal.tsx'), 'utf-8');

check('Hero.tsx has no poster references', !heroTsxContent.includes('poster.png') && !heroTsxContent.includes('poster.webp'));
check('Hero.tsx has no hero-desktop/mobile references', !heroTsxContent.includes('hero-desktop') && !heroTsxContent.includes('hero-mobile'));
check('Header.tsx has no poster fetch', !headerTsxContent.includes('/poster.png'));
check('ShareModal.tsx has no poster fetch or image', !shareModalContent.includes('/poster.png') && !shareModalContent.includes('/poster.webp'));
check('index.html has no hero image preloads', !indexHtmlContent.includes('hero-desktop.avif') && !indexHtmlContent.includes('hero-mobile.avif'));
check('index.html has no poster preloads', !indexHtmlContent.includes('rel="preload" as="image" href="/poster.png"'));

// 4. Contact & Identity Configuration Integrity
const brandConfigPath = path.join(rootDir, 'src', 'config', 'brandConfig.ts');
check('brandConfig.ts exists', fs.existsSync(brandConfigPath));
const brandConfigContent = fs.readFileSync(brandConfigPath, 'utf-8');
check('brandConfig visible email is support@ykk.online', brandConfigContent.includes("visibleEmail: 'support@ykk.online'"));
check('brandConfig Instagram is @_piyush0609', brandConfigContent.includes("instagramHandle: '@_piyush0609'"));

const emailConfigContent = fs.readFileSync(path.join(rootDir, 'src', 'config', 'emailConfig.ts'), 'utf-8');
check('emailConfig provides getGmailComposeUrl', emailConfigContent.includes('export function getGmailComposeUrl'));
check('emailConfig provides getMailtoUrl', emailConfigContent.includes('export function getMailtoUrl'));

// Check that private Gmail is NEVER visible as UI display text
const supportScreenContent = fs.readFileSync(path.join(rootDir, 'src', 'screens', 'SupportScreen.tsx'), 'utf-8');
const aboutScreenContent = fs.readFileSync(path.join(rootDir, 'src', 'screens', 'AboutScreen.tsx'), 'utf-8');
const aboutModalContent = fs.readFileSync(path.join(rootDir, 'src', 'components', 'AboutModal.tsx'), 'utf-8');

check('SupportScreen displays support@ykk.online', supportScreenContent.includes('DISPLAY_SUPPORT_EMAIL'));
check('SupportScreen has Open Gmail fallback', supportScreenContent.includes('getGmailComposeUrl') && supportScreenContent.includes('Open Gmail'));
check('SupportScreen never exposes private Gmail in visible UI', !supportScreenContent.includes('>support.yaadonkakarvaan@gmail.com<'));

check('AboutScreen displays support@ykk.online', aboutScreenContent.includes('DISPLAY_SUPPORT_EMAIL'));
check('AboutScreen has Open Gmail fallback', aboutScreenContent.includes('getGmailComposeUrl') && aboutScreenContent.includes('Open Gmail'));
check('AboutScreen never exposes private Gmail in visible UI', !aboutScreenContent.includes('>support.yaadonkakarvaan@gmail.com<'));

check('AboutModal displays support@ykk.online', aboutModalContent.includes('DISPLAY_SUPPORT_EMAIL'));
check('AboutModal has Open Gmail fallback', aboutModalContent.includes('getGmailComposeUrl') && aboutModalContent.includes('Open Gmail'));

// 5. Network Quality: Offline UI & Slow-Network Handling
const offlineScreenPath = path.join(rootDir, 'src', 'components', 'OfflineScreen.tsx');
check('OfflineScreen.tsx exists', fs.existsSync(offlineScreenPath));
const offlineScreenContent = fs.readFileSync(offlineScreenPath, 'utf-8');
check('OfflineScreen has NO INTERNET CONNECTION title', offlineScreenContent.includes('NO INTERNET CONNECTION'));
check('OfflineScreen has signal lost subtitle', offlineScreenContent.includes('"Your radio signal has gone offline."'));
check('OfflineScreen has Try Again CTA', offlineScreenContent.includes('Try Again'));
check('OfflineScreen has Back Home CTA', offlineScreenContent.includes('Back Home'));

const useNetworkQualityPath = path.join(rootDir, 'src', 'hooks', 'useNetworkQuality.ts');
check('useNetworkQuality.ts exists', fs.existsSync(useNetworkQualityPath));

const appTsxContent = fs.readFileSync(path.join(rootDir, 'src', 'App.tsx'), 'utf-8');
check('App.tsx wires useNetworkQuality', appTsxContent.includes('useNetworkQuality'));
check('App.tsx renders OfflineScreen', appTsxContent.includes('<OfflineScreen'));
check('App.tsx handles slow connection notice', appTsxContent.includes('Slow connection — Trying to reconnect'));

// 6. Minimal Premium Loader
check('index.html has minimal fm-tuning-loader', indexHtmlContent.includes('fm-tuning-loader') && indexHtmlContent.includes('FM 98.4 MHz'));
check('index.html has no heavy pre-splash-wrap', !indexHtmlContent.includes('pre-splash-wrap'));
check('index.html has no appicon preload', !indexHtmlContent.includes('rel="preload" as="image" href="/appicon-256.webp"'));
const splashLoaderContent = fs.readFileSync(path.join(rootDir, 'src', 'components', 'SplashLoader.tsx'), 'utf-8');
check('SplashLoader has no artificial 2-3s delay timer', !splashLoaderContent.includes('pre-fill 3.1s'));

// 7. Canonical Routes & Unknown Route Handling
const routerContent = fs.readFileSync(path.join(rootDir, 'src', 'router.ts'), 'utf-8');
check('Router validates canonical era landings', routerContent.includes('era-landing'));
check('Router validates canonical era queues', routerContent.includes('era-queue'));
check('Router validates menu destinations', routerContent.includes('/menu-theme') && routerContent.includes('/menu-favorites'));
check('Router isolates unknown routes as 404', routerContent.includes("return { type: '404' };"));
check('Router title includes YKK Music brand', routerContent.includes('YKK Music'));

const serverTsContent = fs.readFileSync(path.join(rootDir, 'server.ts'), 'utf-8');
check('server.ts defines CANONICAL_ROUTES set', serverTsContent.includes('CANONICAL_ROUTES = new Set'));
check('server.ts checks CANONICAL_ROUTES for 200 / 404 status', serverTsContent.includes('CANONICAL_ROUTES.has(normalizedPath)'));

// 8. Sitemap & SEO Consistency
const sitemapContent = fs.readFileSync(path.join(rootDir, 'public', 'sitemap.xml'), 'utf-8');
check('sitemap.xml has homepage /', sitemapContent.includes('<loc>https://yaadon-ka-karwaan.online/</loc>'));
check('sitemap.xml has 1950sera', sitemapContent.includes('<loc>https://yaadon-ka-karwaan.online/1950sera</loc>'));
check('sitemap.xml has 1950s queue', sitemapContent.includes('<loc>https://yaadon-ka-karwaan.online/1950s</loc>'));
check('sitemap.xml has menu-about', sitemapContent.includes('<loc>https://yaadon-ka-karwaan.online/menu-about</loc>'));
check('sitemap.xml has NO query parameter URLs', !sitemapContent.includes('?era=') && !sitemapContent.includes('?view='));
check('sitemap.xml has NO /404 entry', !sitemapContent.includes('<loc>https://yaadon-ka-karwaan.online/404</loc>'));

// 9. SEO & Brand Search Intent Optimization
check('index.html has NO meta keywords tag', !indexHtmlContent.includes('<meta name="keywords"'));
check('index.html title covers Yaadon Ka Karwaan & YKK Music', indexHtmlContent.includes('Yaadon Ka Karwaan') && indexHtmlContent.includes('YKK Music'));
check('index.html structured data includes alternateName YKK Music', indexHtmlContent.includes('"YKK Music"'));

// 10. PWA Manifest Validity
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
