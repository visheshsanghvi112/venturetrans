# Open Graph Image Specification

## Required File
`/public/og-image.png` (1200x630 pixels)

## Design Specifications

### Dimensions
- **Width**: 1200px
- **Height**: 630px
- **Format**: PNG (for transparency support)
- **File Size**: < 1MB (ideally < 300KB)

### Layout

```
┌─────────────────────────────────────────────────────────┐
│                                                         │
│  [Background: Gradient #f8fafc → #edf3f8]              │
│                                                         │
│         ┌──────────────────────────────┐               │
│         │  [Trans-Venture Logo]        │               │
│         │  (Centered, ~200px width)    │               │
│         └──────────────────────────────┘               │
│                                                         │
│              Trans-Venture                              │
│         (Space Grotesk, 72px, Bold)                     │
│                                                         │
│     10x Growth Marketplace for B2B Enterprises          │
│         (Inter, 32px, Regular, #475569)                 │
│                                                         │
│  ─────────────────────────────────────────────────     │
│                                                         │
│   M&A Advisory  •  GCC Setup  •  Growth Advisory        │
│         (Inter, 24px, Medium, #2454c6)                  │
│                                                         │
│                                                         │
│  [Subtle grid pattern overlay, opacity 0.05]           │
│                                                         │
└─────────────────────────────────────────────────────────┘
```

### Colors
- **Background**: Linear gradient from `#f8fafc` (top) to `#edf3f8` (bottom)
- **Logo**: Use full-color logo from `/public/logo.png`
- **Title Text**: `#101827` (foreground)
- **Subtitle Text**: `#475569` (muted-foreground)
- **Services Text**: `#2454c6` (accent)
- **Grid Overlay**: `rgba(16, 24, 39, 0.05)`

### Typography
- **Main Title**: Space Grotesk, 72px, Bold, #101827
- **Subtitle**: Inter, 32px, Regular, #475569
- **Services**: Inter, 24px, Medium, #2454c6

### Elements
1. **Logo**: Centered at top, 200px width (maintain aspect ratio)
2. **Title**: "Trans-Venture" centered below logo
3. **Subtitle**: "10x Growth Marketplace for B2B Enterprises"
4. **Divider**: Thin horizontal line, 400px width, centered
5. **Services**: "M&A Advisory • GCC Setup • Growth Advisory"
6. **Background**: Subtle grid pattern (56px × 56px)

---

## How to Create

### Option 1: Figma (Recommended)

1. Create new frame: 1200 × 630px
2. Add gradient background (#f8fafc → #edf3f8)
3. Add grid pattern overlay (opacity 5%)
4. Import logo from `/public/logo.png`
5. Add text layers with specified fonts and colors
6. Export as PNG (2x resolution for sharpness)

**Figma Template**: Use the layout above as reference

### Option 2: Canva

1. Go to Canva.com
2. Create custom size: 1200 × 630px
3. Use "Gradient" background
4. Upload logo
5. Add text elements
6. Download as PNG

### Option 3: Photoshop/GIMP

1. New document: 1200 × 630px, 72 DPI
2. Create gradient background layer
3. Add grid pattern (optional)
4. Place logo (centered, ~200px width)
5. Add text layers with proper fonts
6. Export as PNG-24

### Option 4: Code-Based (HTML + Puppeteer)

If you want to generate programmatically:

```html
<!DOCTYPE html>
<html>
<head>
  <style>
    @import url('https://fonts.googleapis.com/css2?family=Inter:wght@400;500&family=Space+Grotesk:wght@700&display=swap');
    
    body {
      margin: 0;
      width: 1200px;
      height: 630px;
      background: linear-gradient(180deg, #f8fafc 0%, #edf3f8 100%);
      display: flex;
      flex-direction: column;
      align-items: center;
      justify-content: center;
      font-family: 'Inter', sans-serif;
      position: relative;
      overflow: hidden;
    }
    
    .grid {
      position: absolute;
      inset: 0;
      background-size: 56px 56px;
      background-image:
        linear-gradient(to right, rgba(16, 24, 39, 0.05) 1px, transparent 1px),
        linear-gradient(to bottom, rgba(16, 24, 39, 0.05) 1px, transparent 1px);
    }
    
    .content {
      position: relative;
      z-index: 1;
      text-align: center;
    }
    
    .logo {
      width: 200px;
      margin-bottom: 40px;
    }
    
    .title {
      font-family: 'Space Grotesk', sans-serif;
      font-size: 72px;
      font-weight: 700;
      color: #101827;
      margin: 0 0 20px 0;
    }
    
    .subtitle {
      font-size: 32px;
      font-weight: 400;
      color: #475569;
      margin: 0 0 40px 0;
    }
    
    .divider {
      width: 400px;
      height: 1px;
      background: rgba(16, 24, 39, 0.12);
      margin: 0 auto 40px;
    }
    
    .services {
      font-size: 24px;
      font-weight: 500;
      color: #2454c6;
    }
  </style>
</head>
<body>
  <div class="grid"></div>
  <div class="content">
    <img src="logo.png" alt="Trans-Venture" class="logo">
    <h1 class="title">Trans-Venture</h1>
    <p class="subtitle">10x Growth Marketplace for B2B Enterprises</p>
    <div class="divider"></div>
    <p class="services">M&A Advisory • GCC Setup • Growth Advisory</p>
  </div>
</body>
</html>
```

Then use Puppeteer to screenshot at 1200×630.

---

## Testing

After creating the OG image:

1. **Preview**: https://www.opengraph.xyz/
2. **Facebook**: https://developers.facebook.com/tools/debug/
3. **Twitter**: https://cards-dev.twitter.com/validator
4. **LinkedIn**: Share the URL and check preview

---

## Alternative: Use Existing Logo

If you don't have time to create a custom OG image, you can:

1. Take `/public/logo.png`
2. Add 300px padding on all sides
3. Center it on a 1200×630 canvas with gradient background
4. Export as `og-image.png`

This is a quick solution but a custom design is better for social sharing.
