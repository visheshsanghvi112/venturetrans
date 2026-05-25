# Hero Section Consistency Update

## Problem
Hero sections across pages had multiple inconsistencies:
- Different spacing (pt-32, pt-44, pt-48)
- Different backgrounds (gradients, overlays, brand-secondary)
- Different typography sizes and styles
- Too much decoration (multiple gradients, radial overlays)
- No unified component usage

## Solution
Created a single, minimal `PageHeader` component used across all pages (except homepage).

### PageHeader Component
**Location**: `src/components/PageHeader.tsx`

**Structure**:
```tsx
<PageHeader
  category="Category Label"
  title="Main Heading"
  description="Optional description" // can be omitted
/>
```

**Design Principles**:
1. **Consistent spacing**: `pt-32 md:pt-40 pb-20 md:pb-28`
2. **Clean background**: Pure `background` color, no gradients
3. **Simple border**: Single `border-b border-border`
4. **Typography hierarchy**:
   - Category: `text-xs font-bold uppercase tracking-wider text-accent`
   - Title: `text-4xl md:text-6xl lg:text-7xl font-bold`
   - Description: `text-lg md:text-xl text-muted-foreground`
5. **Animation**: Subtle fade-up on mount
6. **Max width**: `max-w-7xl` container with `px-6 md:px-10`

## Updated Pages

### 1. About Us (`src/site/AboutUs.tsx`)
- **Before**: Custom hero with gradient overlays, pt-32/pt-44 spacing
- **After**: PageHeader with category "Our Identity"
- **Removed**: Gradient backgrounds, excessive spacing

### 2. What We Do (`src/site/WhatWeDo.tsx`)
- **Before**: Custom hero with brand-secondary background, gradients
- **After**: PageHeader with category "Capabilities"
- **Removed**: Background colors, gradient overlays

### 3. Our Team (`src/site/Team.tsx`)
- **Before**: Complex hero with radial gradients, centered layout, stats badge
- **After**: PageHeader with category "Leadership & Advisory"
- **Removed**: Radial gradient overlays, centered text, Users2 badge, stats section

### 4. Blog (`src/site/Blog.tsx`)
- **Before**: Custom hero with brand-secondary background
- **After**: PageHeader with category "Insights"
- **Removed**: Background color, custom spacing

### 5. Contact Us (`src/site/ContactUs.tsx`)
- **Already using PageHeader** ✓
- No changes needed

## Benefits

1. **Visual consistency**: All pages now have identical hero structure
2. **Easier maintenance**: Single component to update
3. **Cleaner code**: Removed 100+ lines of duplicate hero markup
4. **Better performance**: Less DOM complexity, fewer animations
5. **Minimal aesthetic**: Matches premium VC/M&A firm design patterns
6. **Responsive**: Consistent mobile/desktop behavior

## Design System Alignment

The new hero system follows these principles from top VC/M&A firms:
- **Pure backgrounds**: White or near-black, no gradients
- **Clear hierarchy**: Category → Title → Description
- **Generous whitespace**: Breathing room around content
- **Subtle animation**: Fade-up on mount, no excessive motion
- **Typography focus**: Let the words do the work

## Next Steps

- ✅ All page heroes now consistent
- ✅ Removed all gradient overlays
- ✅ Unified spacing and typography
- ⏭️ Consider adding optional `actions` prop to PageHeader for CTA buttons
- ⏭️ Add optional `image` or `visual` prop for pages that need it
