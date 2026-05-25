/**
 * Generates favicon and OG image assets from existing source files.
 * Run once: node scripts/generate-assets.mjs
 */
import sharp from 'sharp';
import fs from 'fs';
import path from 'path';
import { fileURLToPath } from 'url';

const __dirname = path.dirname(fileURLToPath(import.meta.url));
const publicDir = path.join(__dirname, '..', 'public');
const svgPath = path.join(publicDir, 'favicon.svg');
const logoPngPath = path.join(publicDir, 'logo.png');

const svgBuffer = fs.readFileSync(svgPath);

async function run() {
  // favicon.ico (32x32 PNG saved as .ico — browsers accept this)
  await sharp(svgBuffer)
    .resize(32, 32)
    .png()
    .toFile(path.join(publicDir, 'favicon.ico'));
  console.log('✓ favicon.ico');

  // favicon-16x16.png
  await sharp(svgBuffer)
    .resize(16, 16)
    .png()
    .toFile(path.join(publicDir, 'favicon-16x16.png'));
  console.log('✓ favicon-16x16.png');

  // favicon-32x32.png
  await sharp(svgBuffer)
    .resize(32, 32)
    .png()
    .toFile(path.join(publicDir, 'favicon-32x32.png'));
  console.log('✓ favicon-32x32.png');

  // apple-touch-icon.png (180x180)
  await sharp(svgBuffer)
    .resize(180, 180, { fit: 'contain', background: { r: 36, g: 84, b: 198, alpha: 1 } })
    .png()
    .toFile(path.join(publicDir, 'apple-touch-icon.png'));
  console.log('✓ apple-touch-icon.png');

  // safari-pinned-tab.svg — just copy the existing favicon.svg
  fs.copyFileSync(svgPath, path.join(publicDir, 'safari-pinned-tab.svg'));
  console.log('✓ safari-pinned-tab.svg');

  // og-image.png (1200x630) — use logo on a branded background
  const ogWidth = 1200;
  const ogHeight = 630;
  const bgColor = { r: 10, g: 10, b: 20, alpha: 1 };

  // Load logo and resize it to fit nicely
  const logoResized = await sharp(logoPngPath)
    .resize({ height: 120, fit: 'inside' })
    .toBuffer();

  const logoMeta = await sharp(logoResized).metadata();
  const logoW = logoMeta.width ?? 300;
  const logoH = logoMeta.height ?? 120;

  // Build a simple branded OG image
  const textSvg = `
    <svg width="${ogWidth}" height="${ogHeight}" xmlns="http://www.w3.org/2000/svg">
      <rect width="${ogWidth}" height="${ogHeight}" fill="#0a0a14"/>
      <!-- Subtle grid lines -->
      <line x1="0" y1="${ogHeight/2}" x2="${ogWidth}" y2="${ogHeight/2}" stroke="#ffffff08" stroke-width="1"/>
      <line x1="${ogWidth/2}" y1="0" x2="${ogWidth/2}" y2="${ogHeight}" stroke="#ffffff08" stroke-width="1"/>
      <!-- Accent bar -->
      <rect x="0" y="0" width="${ogWidth}" height="4" fill="#2454c6"/>
      <!-- Tagline -->
      <text x="${ogWidth/2}" y="${ogHeight - 80}" text-anchor="middle" font-family="Georgia, serif" font-size="22" fill="#94a3b8" letter-spacing="4">10x GROWTH MARKETPLACE FOR B2B ENTERPRISES</text>
      <!-- Domain -->
      <text x="${ogWidth/2}" y="${ogHeight - 44}" text-anchor="middle" font-family="monospace" font-size="16" fill="#475569" letter-spacing="2">trans-venture.in</text>
    </svg>
  `;

  await sharp({
    create: {
      width: ogWidth,
      height: ogHeight,
      channels: 4,
      background: bgColor,
    },
  })
    .composite([
      { input: Buffer.from(textSvg), top: 0, left: 0 },
      {
        input: logoResized,
        top: Math.round((ogHeight - logoH) / 2) - 40,
        left: Math.round((ogWidth - logoW) / 2),
      },
    ])
    .png()
    .toFile(path.join(publicDir, 'og-image.png'));
  console.log('✓ og-image.png');

  console.log('\nAll assets generated successfully.');
}

run().catch((err) => {
  console.error('Error generating assets:', err);
  process.exit(1);
});
