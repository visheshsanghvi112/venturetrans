# Typography System Guide

## Font Stack (2026 Best Practice)

Our typography system uses **4 carefully selected fonts** proven effective for B2B/enterprise websites:

### 1. **Inter** — Body & UI Text
- **Usage**: All body text, paragraphs, form inputs, navigation, UI elements
- **Why**: Industry-standard for screen readability, designed specifically for digital interfaces
- **Class**: `font-sans` (default)
- **Weights**: 300-700

### 2. **Space Grotesk** — Display & Headings  
- **Usage**: Section headings, card titles, CTAs, subheadings
- **Why**: Modern geometric sans-serif with excellent contrast and personality
- **Class**: `font-display`
- **Weights**: 300-700

### 3. **Fraunces** — Editorial & Hero
- **Usage**: Large hero headlines, landing page titles, editorial content
- **Why**: Distinctive serif that adds warmth and sophistication
- **Class**: `font-editorial` or `font-serif`
- **Weights**: 100-900 (variable)

### 4. **Geist Mono** — Technical & Labels
- **Usage**: Small labels, badges, eyebrows, code snippets, technical data
- **Why**: Clean monospace designed by Vercel, perfect for technical precision
- **Class**: `font-mono` or `font-label`
- **Weights**: 100-900 (variable)

---

## Quick Reference Classes

### Pre-built Typography Utilities

```tsx
// Hero headlines (Fraunces, 4xl-7xl, light weight)
<h1 className="type-hero">Transform your business.</h1>

// Section headings (Space Grotesk, 3xl-5xl, semibold)
<h2 className="type-section">Our Solutions</h2>

// Small labels/badges (Geist Mono, 10px, uppercase, tracked)
<span className="type-eyebrow">Technology // Capabilities</span>

// Body text (Inter, default)
<p className="text-base text-muted-foreground">
  Regular paragraph content uses Inter by default.
</p>

// Card titles (Space Grotesk)
<h3 className="text-2xl font-display font-semibold">
  Growth Advisory
</h3>

// Technical labels (Geist Mono)
<span className="text-xs font-mono font-bold uppercase tracking-wider">
  01 // Feature
</span>
```

---

## Usage Rules

### ✅ DO

- Use **Inter** for all body text and UI elements (it's the default)
- Use **Space Grotesk** (`font-display`) for section headings and card titles
- Use **Fraunces** (`type-hero`) for large hero headlines only
- Use **Geist Mono** (`font-mono`) for small labels, badges, and technical text
- Stick to the pre-built utility classes (`.type-hero`, `.type-section`, `.type-eyebrow`)

### ❌ DON'T

- Don't mix multiple display fonts in the same section
- Don't use Fraunces for small text (it's designed for large sizes)
- Don't use monospace fonts for body paragraphs
- Don't create custom font combinations without checking this guide
- Don't use font weights outside the recommended ranges

---

## Examples from the Site

### Hero Section
```tsx
<h1 className="type-hero italic">
  Let's talk growth.
</h1>
<p className="text-lg text-muted-foreground font-light">
  Body text uses Inter automatically.
</p>
```

### Section Heading
```tsx
<span className="type-eyebrow">Solutions // Overview</span>
<h2 className="type-section">
  What We Do.
</h2>
```

### Card Component
```tsx
<div className="glass-panel p-8">
  <span className="type-eyebrow mb-2">Feature 01</span>
  <h3 className="text-2xl font-display font-semibold mb-3">
    Growth Advisory
  </h3>
  <p className="text-sm text-muted-foreground leading-relaxed">
    Description text in Inter.
  </p>
</div>
```

### Technical Label
```tsx
<span className="text-xs font-mono font-bold uppercase tracking-wider text-accent">
  API // v2.0
</span>
```

---

## Font Loading

All fonts are loaded via Google Fonts with `display=swap` for optimal performance:

```css
@import url('https://fonts.googleapis.com/css2?family=Inter:ital,opsz,wght@0,14..32,100..900;1,14..32,100..900&family=Space+Grotesk:wght@300..700&family=Fraunces:ital,opsz,wght@0,9..144,100..900;1,9..144,100..900&family=Geist+Mono:wght@100..900&display=swap');
```

---

## Research & Rationale

This font system is based on 2026 industry best practices for B2B/enterprise websites:

- **Inter** is the most widely used UI font in modern web applications (used by GitHub, Vercel, Linear)
- **Space Grotesk** provides excellent contrast and readability for headings
- **Fraunces** adds editorial warmth without sacrificing professionalism
- **Geist Mono** is a modern monospace designed specifically for digital interfaces

**Sources**: Research from usevisuals.com, maxibestof.one, fontpair.co, and analysis of top B2B SaaS websites in 2026.

---

## Questions?

If you're unsure which font to use:
1. **Body text?** → Use default (Inter)
2. **Section heading?** → Use `.type-section` or `font-display`
3. **Hero headline?** → Use `.type-hero`
4. **Small label?** → Use `.type-eyebrow` or `font-mono`

When in doubt, check existing pages for patterns.
