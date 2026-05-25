/**
 * Favicon Generation Script
 * 
 * This script generates all required favicon sizes from the source logo.
 * 
 * Requirements:
 * - Install sharp: npm install --save-dev sharp
 * 
 * Usage:
 * - node scripts/generate-favicons.js
 * 
 * Generates:
 * - favicon.ico (32x32)
 * - favicon-16x16.png
 * - favicon-32x32.png
 * - apple-touch-icon.png (180x180)
 * - android-chrome-192x192.png
 * - android-chrome-512x512.png
 */

import sharp from 'sharp';
import { readFileSync, writeFileSync } from 'fs';
import { join, dirname } from 'path';
import { fileURLToPath } from 'url';

const __filename = fileURLToPath(import.meta.url);
const __dirname = dirname(__filename);

const publicDir = join(__dirname, '..', 'public');
const sourceLogo = join(publicDir, 'logo.png');

const sizes = [
  { name: 'favicon-16x16.png', size: 16 },
  { name: 'favicon-32x32.png', size: 32 },
  { name: 'apple-touch-icon.png', size: 180 },
  { name: 'android-chrome-192x192.png', size: 192 },
  { name: 'android-chrome-512x512.png', size: 512 },
];

async function generateFavicons() {
  console.log('🎨 Generating favicons from logo.png...\n');

  try {
    // Generate PNG favicons
    for (const { name, size } of sizes) {
      await sharp(sourceLogo)
        .resize(size, size, {
          fit: 'contain',
          background: { r: 255, g: 255, b: 255, alpha: 0 },
        })
        .png()
        .toFile(join(publicDir, name));
      
      console.log(`✅ Generated ${name} (${size}x${size})`);
    }

    // Generate favicon.ico (32x32)
    await sharp(sourceLogo)
      .resize(32, 32, {
        fit: 'contain',
        background: { r: 255, g: 255, b: 255, alpha: 0 },
      })
      .toFormat('png')
      .toFile(join(publicDir, 'favicon.ico'));
    
    console.log('✅ Generated favicon.ico (32x32)');

    console.log('\n✨ All favicons generated successfully!');
    console.log('\n📝 Next steps:');
    console.log('1. Review the generated favicons in /public/');
    console.log('2. Test favicons at: https://realfavicongenerator.net/favicon_checker');
    console.log('3. Create an OG image (1200x630) for social sharing');
    console.log('4. Update site.webmanifest if needed');
  } catch (error) {
    console.error('❌ Error generating favicons:', error);
    process.exit(1);
  }
}

generateFavicons();
