# Favicon Setup Guide

## Required Favicon Files

The following favicon files need to be generated and placed in the `/public` folder:

### Standard Favicons
- `favicon.ico` (32x32, multi-size ICO file)
- `favicon-16x16.png` (16x16 PNG)
- `favicon-32x32.png` (32x32 PNG)

### Apple Touch Icons
- `apple-touch-icon.png` (180x180 PNG)

### Android Chrome Icons
- `android-chrome-192x192.png` (192x192 PNG)
- `android-chrome-512x512.png` (512x512 PNG)

### Safari Pinned Tab
- `safari-pinned-tab.svg` (Monochrome SVG)

### Open Graph Image
- `og-image.png` (1200x630 PNG for social media previews)

---

## How to Generate Favicons

### Option 1: Using RealFaviconGenerator (Recommended)

1. Go to https://realfavicongenerator.net/
2. Upload your logo file: `/public/logo.png`
3. Customize settings:
   - **iOS**: Use a solid background color (#2454c6)
   - **Android**: Use a solid background color (#2454c6)
   - **Windows**: Use accent color (#2454c6)
   - **macOS Safari**: Use monochrome icon
4. Generate and download the favicon package
5. Extract all files to `/public` folder
6. The `site.webmanifest` is already created, so skip that file

### Option 2: Using Favicon.io

1. Go to https://favicon.io/favicon-converter/
2. Upload `/public/logo.png`
3. Download the generated package
4. Extract files to `/public` folder

### Option 3: Manual Creation with ImageMagick

If you have ImageMagick installed:

```bash
# Navigate to public folder
cd public

# Generate PNG favicons from logo
magick logo.png -resize 16x16 favicon-16x16.png
magick logo.png -resize 32x32 favicon-32x32.png
magick logo.png -resize 180x180 apple-touch-icon.png
magick logo.png -resize 192x192 android-chrome-192x192.png
magick logo.png -resize 512x512 android-chrome-512x512.png

# Generate ICO file (multi-size)
magick logo.png -define icon:auto-resize=16,32,48 favicon.ico

# Generate OG image (1200x630 with padding)
magick logo.png -resize 800x800 -gravity center -extent 1200x630 -background "#f8fafc" og-image.png
```

---

## Current Logo Location

The source logo is located at:
- `/public/logo.png` (main logo)
- `/public/logo-dark.png` (dark mode variant)

Use the **main logo** (`logo.png`) as the source for favicon generation.

---

## Brand Colors

Use these colors when generating favicons:

- **Primary (Light Mode)**: `#2454c6` (Blue)
- **Primary (Dark Mode)**: `#60a5fa` (Light Blue)
- **Background (Light)**: `#f8fafc`
- **Background (Dark)**: `#080c14`

---

## Verification

After generating and placing the favicons, verify them:

1. **Browser Tab**: Check if favicon appears in browser tabs
2. **Bookmarks**: Add site to bookmarks and verify icon
3. **Mobile Home Screen**: Add to home screen on iOS/Android
4. **Social Media**: Share a link and check OG image preview
5. **Favicon Checker**: Use https://realfavicongenerator.net/favicon_checker

---

## Files Already Created

✅ `/public/site.webmanifest` - PWA manifest  
✅ `/public/robots.txt` - Search engine directives  
✅ `/src/lib/metadata.ts` - SEO metadata configuration  
✅ `/src/app/sitemap.ts` - Dynamic sitemap generator  

---

## Next Steps

1. Generate all favicon files using one of the methods above
2. Place them in `/public` folder
3. Test the site in different browsers and devices
4. Verify social media previews with OG image

---

## Quick Command (if you have the files ready)

If you already have favicon files generated, just copy them to `/public`:

```bash
# Copy all favicon files to public folder
cp favicon.ico favicon-16x16.png favicon-32x32.png apple-touch-icon.png android-chrome-192x192.png android-chrome-512x512.png safari-pinned-tab.svg og-image.png public/
```
