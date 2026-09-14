import fs from 'node:fs';
import path from 'node:path';
import { fileURLToPath } from 'node:url';
import sharp from 'sharp';

const __filename = fileURLToPath(import.meta.url);
const __dirname = path.dirname(__filename);
const rootDir = path.resolve(__dirname, '..');

const heroDir = path.join(rootDir, 'public', 'images', 'hero');
const publicDir = path.join(rootDir, 'public');
const cacheFile = path.join(heroDir, '.cache.json');

const desktopPng = path.join(heroDir, 'hero-desktop-16x9.png');
const mobilePng = path.join(heroDir, 'hero-mobile-9x16.png');

const isForce = process.argv.includes('--force');

function formatKb(bytes) {
  return (bytes / 1024).toFixed(1) + ' KB';
}

function getFileStat(filePath) {
  if (!fs.existsSync(filePath)) return null;
  const stat = fs.statSync(filePath);
  return { mtime: stat.mtimeMs, size: stat.size };
}

// Helper to binary-search or step-search exact quality to hit target range
async function compressToTargetRange({
  inputPath,
  outputPath,
  format,
  minBytes,
  maxBytes,
  initialQuality = 80,
  minQuality = 40,
  maxQuality = 98,
  options = {}
}) {
  let bestBuffer = null;
  let bestDiff = Infinity;
  const targetBytes = (minBytes + maxBytes) / 2;

  // Binary search for quality
  let low = minQuality;
  let high = maxQuality;
  let bestQuality = initialQuality;

  while (low <= high) {
    const q = Math.round((low + high) / 2);
    let pipeline = sharp(inputPath);

    if (format === 'avif') {
      pipeline = pipeline.avif({ quality: q, effort: 6, ...options });
    } else if (format === 'webp') {
      pipeline = pipeline.webp({ quality: q, effort: 6, ...options });
    } else if (format === 'jpeg' || format === 'jpg') {
      pipeline = pipeline.jpeg({ quality: q, mozjpeg: true, ...options });
    } else if (format === 'png') {
      pipeline = pipeline.png({ quality: q, compressionLevel: 9, ...options });
    }

    const buf = await pipeline.toBuffer();
    const size = buf.length;
    const diff = Math.abs(size - targetBytes);

    if (diff < bestDiff) {
      bestDiff = diff;
      bestBuffer = buf;
      bestQuality = q;
    }

    if (size >= minBytes && size <= maxBytes) {
      // Perfect match inside range
      break;
    }

    if (size < minBytes) {
      low = q + 1;
    } else {
      high = q - 1;
    }
  }

  fs.writeFileSync(outputPath, bestBuffer);
  return {
    path: outputPath,
    size: bestBuffer.length,
    quality: bestQuality,
    inRange: bestBuffer.length >= minBytes && bestBuffer.length <= maxBytes
  };
}

async function run() {
  console.log('=== Yaadon Ka Karwaan Hero Image Optimizer ===\n');

  if (!fs.existsSync(desktopPng) || !fs.existsSync(mobilePng)) {
    console.error(`Error: Source assets missing in ${heroDir}.`);
    console.error('Expected: hero-desktop-16x9.png and hero-mobile-9x16.png');
    process.exit(1);
  }

  const currentDesktopStat = getFileStat(desktopPng);
  const currentMobileStat = getFileStat(mobilePng);

  const outputs = [
    path.join(heroDir, 'hero-desktop.avif'),
    path.join(heroDir, 'hero-desktop.webp'),
    path.join(heroDir, 'hero-desktop.jpg'),
    path.join(heroDir, 'hero-mobile.avif'),
    path.join(heroDir, 'hero-mobile.webp'),
    path.join(heroDir, 'hero-mobile.jpg'),
    path.join(publicDir, 'poster.png'),
    path.join(publicDir, 'poster.webp'),
    path.join(publicDir, 'poster.avif')
  ];

  const allOutputsExist = outputs.every(f => fs.existsSync(f));

  // Check cache
  if (!isForce && allOutputsExist && fs.existsSync(cacheFile)) {
    try {
      const cache = JSON.parse(fs.readFileSync(cacheFile, 'utf8'));
      if (
        cache.desktop?.mtime === currentDesktopStat.mtime &&
        cache.desktop?.size === currentDesktopStat.size &&
        cache.mobile?.mtime === currentMobileStat.mtime &&
        cache.mobile?.size === currentMobileStat.size
      ) {
        console.log('✓ Source images unchanged and all outputs exist. Skipping regeneration.');
        console.log('  (Use --force to bypass cache and regenerate)\n');
        
        // Output existing file sizes
        console.log('Existing asset sizes:');
        for (const out of outputs) {
          const stat = fs.statSync(out);
          console.log(`  - ${path.basename(out)}: ${formatKb(stat.size)}`);
        }
        return;
      }
    } catch {
      // Ignore cache read error and regenerate
    }
  }

  console.log('Optimizing images to meet target specifications...\n');

  // 1. Desktop AVIF: target 150-170 KB
  console.log('1. Processing Desktop AVIF (Target: 150–170 KB)...');
  const dAvif = await compressToTargetRange({
    inputPath: desktopPng,
    outputPath: path.join(heroDir, 'hero-desktop.avif'),
    format: 'avif',
    minBytes: 150 * 1024,
    maxBytes: 170 * 1024,
    initialQuality: 75,
    minQuality: 60,
    maxQuality: 85
  });
  console.log(`   -> Generated hero-desktop.avif: ${formatKb(dAvif.size)} (quality: ${dAvif.quality}) [Target: 150–170 KB]\n`);

  // 2. Desktop WEBP: target 190-210 KB
  console.log('2. Processing Desktop WEBP (Target: 190–210 KB)...');
  const dWebp = await compressToTargetRange({
    inputPath: desktopPng,
    outputPath: path.join(heroDir, 'hero-desktop.webp'),
    format: 'webp',
    minBytes: 190 * 1024,
    maxBytes: 210 * 1024,
    initialQuality: 86,
    minQuality: 75,
    maxQuality: 92
  });
  console.log(`   -> Generated hero-desktop.webp: ${formatKb(dWebp.size)} (quality: ${dWebp.quality}) [Target: 190–210 KB]\n`);

  // 3. Desktop JPG fallback: target 280-320 KB
  console.log('3. Processing Desktop JPG Fallback (Target: 280–320 KB)...');
  const dJpg = await compressToTargetRange({
    inputPath: desktopPng,
    outputPath: path.join(heroDir, 'hero-desktop.jpg'),
    format: 'jpeg',
    minBytes: 280 * 1024,
    maxBytes: 320 * 1024,
    initialQuality: 89,
    minQuality: 75,
    maxQuality: 96
  });
  console.log(`   -> Generated hero-desktop.jpg: ${formatKb(dJpg.size)} (quality: ${dJpg.quality}) [Target: ~300 KB]\n`);

  // 4. Mobile AVIF: target 95-120 KB
  console.log('4. Processing Mobile AVIF (Target: 95–120 KB)...');
  const mAvif = await compressToTargetRange({
    inputPath: mobilePng,
    outputPath: path.join(heroDir, 'hero-mobile.avif'),
    format: 'avif',
    minBytes: 95 * 1024,
    maxBytes: 120 * 1024,
    initialQuality: 55,
    minQuality: 40,
    maxQuality: 70
  });
  console.log(`   -> Generated hero-mobile.avif: ${formatKb(mAvif.size)} (quality: ${mAvif.quality}) [Target: 95–120 KB]\n`);

  // 5. Mobile WEBP: target 130-150 KB
  console.log('5. Processing Mobile WEBP (Target: 130–150 KB)...');
  const mWebp = await compressToTargetRange({
    inputPath: mobilePng,
    outputPath: path.join(heroDir, 'hero-mobile.webp'),
    format: 'webp',
    minBytes: 130 * 1024,
    maxBytes: 150 * 1024,
    initialQuality: 72,
    minQuality: 60,
    maxQuality: 80
  });
  console.log(`   -> Generated hero-mobile.webp: ${formatKb(mWebp.size)} (quality: ${mWebp.quality}) [Target: 130–150 KB]\n`);

  // 6. Mobile JPG fallback: target 180-210 KB
  console.log('6. Processing Mobile JPG Fallback (Target: 180–210 KB)...');
  const mJpg = await compressToTargetRange({
    inputPath: mobilePng,
    outputPath: path.join(heroDir, 'hero-mobile.jpg'),
    format: 'jpeg',
    minBytes: 180 * 1024,
    maxBytes: 210 * 1024,
    initialQuality: 75,
    minQuality: 60,
    maxQuality: 85
  });
  console.log(`   -> Generated hero-mobile.jpg: ${formatKb(mJpg.size)} (quality: ${mJpg.quality}) [Target: ~200 KB]\n`);

  // 7. OpenGraph / WhatsApp Poster (1200x630 optimized copy of desktop hero)
  console.log('7. Generating 1200×630 OpenGraph / WhatsApp Poster (/public/poster.png)...');
  const posterBuffer = await sharp(desktopPng)
    .resize(1200, 630, { fit: 'cover', position: 'center' })
    .png({ quality: 90, compressionLevel: 8 })
    .toBuffer();
  fs.writeFileSync(path.join(publicDir, 'poster.png'), posterBuffer);
  console.log(`   -> Generated public/poster.png (1200×630): ${formatKb(posterBuffer.length)}`);

  const posterWebpBuffer = await sharp(desktopPng)
    .resize(1200, 630, { fit: 'cover', position: 'center' })
    .webp({ quality: 85, effort: 6 })
    .toBuffer();
  fs.writeFileSync(path.join(publicDir, 'poster.webp'), posterWebpBuffer);
  console.log(`   -> Generated public/poster.webp (1200×630): ${formatKb(posterWebpBuffer.length)}`);

  const posterAvifBuffer = await sharp(desktopPng)
    .resize(1200, 630, { fit: 'cover', position: 'center' })
    .avif({ quality: 80, effort: 6 })
    .toBuffer();
  fs.writeFileSync(path.join(publicDir, 'poster.avif'), posterAvifBuffer);
  console.log(`   -> Generated public/poster.avif (1200×630): ${formatKb(posterAvifBuffer.length)}\n`);

  // Write cache file
  const cacheData = {
    generatedAt: new Date().toISOString(),
    desktop: currentDesktopStat,
    mobile: currentMobileStat,
    files: {
      'hero-desktop.avif': dAvif.size,
      'hero-desktop.webp': dWebp.size,
      'hero-desktop.jpg': dJpg.size,
      'hero-mobile.avif': mAvif.size,
      'hero-mobile.webp': mWebp.size,
      'hero-mobile.jpg': mJpg.size,
      'poster.png': posterBuffer.length,
      'poster.webp': posterWebpBuffer.length
    }
  };
  fs.writeFileSync(cacheFile, JSON.stringify(cacheData, null, 2));

  console.log('✓ All hero assets successfully optimized and cached!');
}

run().catch((err) => {
  console.error('Optimization failed:', err);
  process.exit(1);
});
