/**
 * Better Favicon Generator
 * Creates favicons from the actual logo with proper sizing
 */

import sharp from 'sharp';
import { join, dirname } from 'path';
import { fileURLToPath } from 'url';

const __filename = fileURLToPath(import.meta.url);
const __dirname = dirname(__filename);

const publicDir = join(__dirname, '..', 'public');
const sourceLogo = join(publicDir, 'logo.png');

const sizes = [
  { name: 'favicon-16x16.png', size: 16 },
  { name: 'favicon-32x32.png', size: 32 },
  { name: 'favicon-48x48.png', size: 48 },
  { name: 'apple-touch-icon.png', size: 180 },
  { name: 'android-chrome-192x192.png', size: 192 },
  { name: 'android-chrome-512x512.png', size: 512 },
];

async function generateFavicons() {
  console.log('🎨 Generating better favicons from your logo...\n');

  try {
    // Get logo metadata
    const metadata = await sharp(sourceLogo).metadata();
    console.log(`📐 Source logo: ${metadata.width}x${metadata.height}\n`);

    // Generate each size with proper quality
    for (const { name, size } of sizes) {
      await sharp(sourceLogo)
        .resize(size, size, {
          fit: 'contain',
          background: { r: 255, g: 255, b: 255, alpha: 0 },
          kernel: sharp.kernel.lanczos3, // Better quality
        })
        .png({ quality: 100, compressionLevel: 9 })
        .toFile(join(publicDir, name));
      
      console.log(`✅ Generated ${name} (${size}x${size})`);
    }

    // Generate favicon.ico from 32x32
    await sharp(sourceLogo)
      .resize(32, 32, {
        fit: 'contain',
        background: { r: 255, g: 255, b: 255, alpha: 0 },
        kernel: sharp.kernel.lanczos3,
      })
      .png({ quality: 100 })
      .toFile(join(publicDir, 'favicon.ico'));
    
    console.log('✅ Generated favicon.ico (32x32)');

    console.log('\n✨ Better favicons generated!');
    console.log('\n📝 Next: Create a better SVG favicon for modern browsers');
  } catch (error) {
    console.error('❌ Error:', error);
    process.exit(1);
  }
}

generateFavicons();
