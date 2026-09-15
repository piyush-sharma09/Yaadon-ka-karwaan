import fs from 'node:fs';
import path from 'node:path';
import { fileURLToPath } from 'node:url';
import sharp from 'sharp';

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

// 2. Asset Integrity: Shinchan GIF
const shinchanPath = path.join(rootDir, 'public', '404', 'shinchain.gif');
check('Shinchan GIF exists at public/404/shinchain.gif', fs.existsSync(shinchanPath));
if (fs.existsSync(shinchanPath)) {
  const stat = fs.statSync(shinchanPath);
  check('Shinchan GIF size is valid (~358 KB)', stat.size > 350000 && stat.size < 400000, `(${stat.size} bytes)`);
}

// 3. Asset Integrity: Removal of Promotional Poster System
const posterPath = path.join(rootDir, 'public', 'poster.png');
const posterWebpPath = path.join(rootDir, 'public', 'poster.webp');
const posterAvifPath = path.join(rootDir, 'public', 'poster.avif');
check('Poster removed: public/poster.png does not exist', !fs.existsSync(posterPath));
check('Poster removed: public/poster.webp does not exist', !fs.existsSync(posterWebpPath));
check('Poster removed: public/poster.avif does not exist', !fs.existsSync(posterAvifPath));

// 4. Homepage Purity & Social Metadata Check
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
check('index.html og:image points to /weblogo.png', indexHtmlContent.includes('property="og:image" content="https://yaadon-ka-karwaan.online/weblogo.png"'));
check('index.html schema uses support@ykk.online', indexHtmlContent.includes('"email":"support@ykk.online"'));

// 5. 404 View Isolation Check
const notFoundViewContent = fs.readFileSync(path.join(rootDir, 'src', 'components', 'NotFoundView.tsx'), 'utf-8');
check('NotFoundView uses local /404/shinchain.gif', notFoundViewContent.includes('/404/shinchain.gif'));
check('NotFoundView has image error fallback', notFoundViewContent.includes('onError=') && notFoundViewContent.includes('setGifError'));
check('NotFoundView sets robots noindex, nofollow', notFoundViewContent.includes('noindex, nofollow'));
check('NotFoundView has Tune Me Back Home CTA', notFoundViewContent.includes('Tune Me Back Home'));
check('NotFoundView has Play a Random Era CTA', notFoundViewContent.includes('Play a Random Era'));

// 6. Router Canonical and Unknown Rules Check
const routerContent = fs.readFileSync(path.join(rootDir, 'src', 'router.ts'), 'utf-8');
check('Router validates canonical era landings', routerContent.includes('era-landing'));
check('Router validates canonical era queues', routerContent.includes('era-queue'));
check('Router validates menu destinations', routerContent.includes('/menu-theme') && routerContent.includes('/menu-favorites'));
check('Router isolates unknown routes as 404', routerContent.includes("return { type: '404' };"));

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
