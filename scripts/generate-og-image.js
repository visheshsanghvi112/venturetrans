/**
 * OG Image Generator
 * 
 * Generates a 1200x630 Open Graph image for social media sharing
 * 
 * Requirements:
 * - sharp (already installed)
 * 
 * Usage:
 * - node scripts/generate-og-image.js
 */

import sharp from 'sharp';
import { join, dirname } from 'path';
import { fileURLToPath } from 'url';

const __filename = fileURLToPath(import.meta.url);
const __dirname = dirname(__filename);

const publicDir = join(__dirname, '..', 'public');
const logoPath = join(publicDir, 'logo.png');
const outputPath = join(publicDir, 'og-image.png');

async function generateOGImage() {
  console.log('🎨 Generating Open Graph image (1200x630)...\n');

  try {
    // Create a gradient background
    const width = 1200;
    const height = 630;

    // Create SVG with gradient background and logo
    const svg = `
      <svg width="${width}" height="${height}" xmlns="http://www.w3.org/2000/svg">
        <defs>
          <linearGradient id="grad" x1="0%" y1="0%" x2="100%" y2="100%">
            <stop offset="0%" style="stop-color:#2454c6;stop-opacity:1" />
            <stop offset="100%" style="stop-color:#1e40af;stop-opacity:1" />
          </linearGradient>
        </defs>
        <rect width="${width}" height="${height}" fill="url(#grad)"/>
        
        <!-- Title -->
        <text x="600" y="250" font-family="Arial, sans-serif" font-size="72" font-weight="bold" 
              fill="white" text-anchor="middle">Trans-Venture</text>
        
        <!-- Subtitle -->
        <text x="600" y="330" font-family="Arial, sans-serif" font-size="36" 
              fill="rgba(255,255,255,0.9)" text-anchor="middle">M&amp;A, Growth Advisory &amp; GCC Setup</text>
        
        <!-- Tagline -->
        <text x="600" y="400" font-family="Arial, sans-serif" font-size="28" 
              fill="rgba(255,255,255,0.8)" text-anchor="middle">10x Growth Marketplace for B2B Enterprises</text>
        
        <!-- URL -->
        <text x="600" y="550" font-family="Arial, sans-serif" font-size="24" 
              fill="rgba(255,255,255,0.7)" text-anchor="middle">transventure.in</text>
      </svg>
    `;

    await sharp(Buffer.from(svg))
      .png()
      .toFile(outputPath);

    console.log('✅ Generated og-image.png (1200x630)');
    console.log('\n📝 Next steps:');
    console.log('1. Review the OG image at /public/og-image.png');
    console.log('2. Customize colors, fonts, and layout as needed');
    console.log('3. Test at: https://www.opengraph.xyz/');
    console.log('4. Consider creating custom OG images for key pages');
    console.log('\n💡 Tip: Use design tools like Figma or Canva for more control');
  } catch (error) {
    console.error('❌ Error generating OG image:', error);
    process.exit(1);
  }
}

generateOGImage();
