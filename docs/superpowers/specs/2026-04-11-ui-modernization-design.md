# UI Modernization Design

**Date:** 2026-04-11
**Status:** Approved

## Goals

1. Modern, premium UI that competes with PixelLab/Sprite AI in aesthetics
2. Two-mode UX: Explore (immersive gallery) + Studio (customization overlay)
3. Minimal UI chrome — content (pixel art assets) is the protagonist
4. Zero-friction asset acquisition: browse → click → download
5. Keyboard-first power user experience (⌘K, ESC, ←→)

## Competitive Research

| Site | Strength | Weakness | Lesson |
|------|----------|----------|--------|
| PixelLab | Dark theme, clear CTA, social proof | Generation process hidden behind docs | Show value immediately |
| Sprite AI | Game-ready dimensions, built-in editor | Generic AI tool feel | Specialize for pixel art |
| Lospec | Simple controls, procedural generation | Dated design, no modern aesthetics | Modernize interaction patterns |
| Piskel | Zero friction (no account needed) | Editor-only, no gallery | Gallery + editor hybrid |
| itch.io | Massive catalog, community | Cluttered, slow browsing | Clean grid, fast filtering |

## Design Decisions

| Decision | Choice |
|----------|--------|
| Layout approach | Immersive Grid (Concept A) + Floating Pill Filters |
| Asset detail | Studio Overlay (modal + magic move transition hybrid) |
| Navigation | Three modes: Explore / Studio / Packs |
| Color scheme | Dark gradient (#0a0a1a → #1a0a2e), accent #e94560, glassmorphism |
| Filtering | Floating pill buttons (categories) + chip sub-filters (size, palette) |
| Search | ⌘K Command Palette (Raycast-style) |
| Transitions | CSS View Transitions API for magic move card → studio morph |

## UX Flow

```
1. Landing → Immersive full-width asset grid
   - Minimal header: Logo + Explore/Studio/Packs nav + ⌘K
   - Floating pill filter row (category tabs)
   - Sub-filter chips (size: 16/32/64, palette)
   - Infinite scroll grid of pre-generated assets

2. Asset Hover → Glass overlay appears on card
   - Quick actions: ↓ PNG, ♡ Favorite, ✦ Customize
   - Asset name + category + dimensions shown

3. Asset Click → Magic Move Transition to Studio Overlay
   - Card animates/morphs into centered studio panel
   - Background grid dims with backdrop blur
   - Three-pane studio layout:
     Left: Category icon strip (switch generator type)
     Center: Large canvas preview + variation thumbnails + Regenerate
     Right: Parameter inspector (type, material, size, seed + dice)
   - Bottom bar: ESC hint, ←→ navigation, Download Pack button
   - ESC / backdrop click: reverse animation back to grid

4. ⌘K Command Palette (available from anywhere)
   - Search assets by name/category/tag
   - Filter shortcuts ("weapon 32x32 eastern")
   - Quick actions (generate batch, download pack)

5. Packs Page
   - Pre-composed asset packs (RPG Starter, Dungeon Kit, etc.)
   - One-click ZIP download with consistent style
```

## Component Architecture

```
packages/web/src/
├── routes/
│   ├── +layout.svelte          # Global layout, stores via context, ⌘K listener
│   ├── +page.svelte            # Explore mode (gallery)
│   └── packs/+page.svelte      # Packs page
├── lib/
│   ├── components/
│   │   ├── Explore/
│   │   │   ├── AssetGrid.svelte       # Infinite scroll masonry grid
│   │   │   ├── AssetCard.svelte       # Single card with hover overlay
│   │   │   ├── FilterBar.svelte       # Floating pill category filters
│   │   │   └── SubFilters.svelte      # Size/palette chip filters
│   │   ├── Studio/
│   │   │   ├── StudioOverlay.svelte   # Modal overlay with magic move
│   │   │   ├── StudioCanvas.svelte    # Large preview canvas
│   │   │   ├── VariationStrip.svelte  # Thumbnail variation row
│   │   │   └── Inspector.svelte       # Right-side parameter panel
│   │   ├── CommandPalette/
│   │   │   └── CommandPalette.svelte  # ⌘K search/filter modal
│   │   ├── Layout/
│   │   │   ├── Header.svelte          # Minimal top bar
│   │   │   └── Footer.svelte          # Minimal footer (if needed)
│   │   └── Shared/
│   │       ├── PillButton.svelte      # Reusable filter pill
│   │       ├── GlassPanel.svelte      # Glassmorphism container
│   │       └── IconButton.svelte      # Icon action button
│   ├── stores/
│   │   ├── explore.svelte.ts    # Grid state, filters, scroll position
│   │   ├── studio.svelte.ts     # Studio overlay state, current asset
│   │   ├── generator.svelte.ts  # Generator registry + palette (existing)
│   │   └── command.svelte.ts    # Command palette state
│   └── engine/
│       └── BrowserRenderContext.ts  # (existing)
```

## Visual Design System

### Colors
```css
--bg-deep: #0a0a1a;
--bg-gradient: linear-gradient(135deg, #0a0a1a, #1a0a2e);
--glass-bg: rgba(255, 255, 255, 0.04);
--glass-border: rgba(255, 255, 255, 0.08);
--glass-hover: rgba(255, 255, 255, 0.08);
--accent: #e94560;
--accent-soft: rgba(233, 69, 96, 0.15);
--accent-border: rgba(233, 69, 96, 0.25);
--text-primary: #ffffff;
--text-secondary: #888888;
--text-muted: #555555;
```

### Typography
- Logo: weight 200, letter-spacing 3px, uppercase
- Nav: 13px, weight 400
- Filters: 11px pills with 16px border-radius
- Body: system-ui font stack

### Effects
- Glassmorphism: `backdrop-filter: blur(20px)` + semi-transparent bg + subtle border
- Card hover: scale(1.02) + glow shadow + glass overlay fade-in
- Magic move: CSS View Transitions or FLIP animation (300ms ease-out)
- Pill active state: accent-soft bg + accent-border

### Responsive
- Desktop (>1024px): 6-7 column grid, full studio 3-pane
- Tablet (768-1024px): 4-5 column grid, studio 2-pane (canvas + inspector)
- Mobile (<768px): 2-3 column grid, studio fullscreen sheet

## Pre-Generated Asset Pool

For the Explore gallery to work, we need pre-generated assets on page load:
- Generate 100+ assets per category at build time or on first visit
- Store as PNG data URLs or pre-rendered to static files
- Infinite scroll loads more by generating on-the-fly with sequential seeds
- Each asset card stores: category, seed, params, thumbnail

## Key Interactions

### Card Hover
```
default → hover (150ms ease):
  - Scale 1.0 → 1.03
  - Box shadow: none → 0 0 20px rgba(233,69,96,0.15)
  - Glass overlay fades in with quick action buttons
```

### Magic Move Transition
```
card click → studio open (300ms ease-out):
  1. Card position captured (getBoundingClientRect)
  2. Clone created at card position
  3. Backdrop fades in (150ms)
  4. Clone animates to center studio position (FLIP)
  5. Studio content fades in (150ms delay)

studio close → card return (250ms ease-in):
  1. Studio content fades out (100ms)
  2. Panel animates back to card position
  3. Backdrop fades out
  4. Original card revealed
```

### ⌘K Command Palette
```
⌘K press → palette open (150ms):
  - Centered modal with search input auto-focused
  - Type to filter: categories, assets, actions
  - Arrow keys to navigate results
  - Enter to select
  - ESC to close
```
