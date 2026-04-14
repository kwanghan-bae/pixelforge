# Pack-Based Asset Collection Design

**Date:** 2026-04-14
**Status:** Approved

## Problem

Current collector splits spritesheets into 32x32 fragments, destroying usability:
- Characters get cut into arm/leg/torso pieces
- Walk cycle frames become separate meaningless cards
- 55,000 fragments instead of thousands of meaningful packs
- No grouping of related assets

## Solution

Asset unit = **Pack** (one OGA art page = one pack). No splitting. Original PNGs preserved. Full attribution metadata with collection timestamp.

## Pack Data Model

```json
{
  "id": "pack_oga_1234",
  "title": "Fantasy Character Sprites",
  "author": "ILIKESCIFI",
  "license": "CC0",
  "sourceUrl": "https://opengameart.org/content/fantasy-character-sprites",
  "sourceName": "OpenGameArt.org",
  "collectedAt": "2026-04-14T12:30:00Z",
  "preview": "/assets/packs/pack_oga_1234/preview.png",
  "files": [
    { "name": "walk_cycle.png", "w": 480, "h": 64 },
    { "name": "idle.png", "w": 64, "h": 64 }
  ],
  "fileCount": 2,
  "tags": ["character", "walk-cycle", "pixel-art", "rpg"],
  "type": "characters"
}
```

## File Structure

```
packages/web/static/assets/
├── packs/
│   ├── pack_oga_1234/
│   │   ├── meta.json
│   │   ├── preview.png      ← 280px max thumbnail of first/best image
│   │   ├── walk_cycle.png   ← original, untouched
│   │   └── idle.png
│   ├── pack_oga_1235/
│   │   └── ...
│   └── ...
├── index/
│   ├── characters.json     ← [{id, title, author, license, preview, fileCount, tags}]
│   ├── tilesets.json
│   ├── objects.json
│   ├── ui.json
│   ├── icons.json
│   ├── backgrounds.json
│   ├── effects.json
│   └── fonts.json
```

## Attribution Display

### Card (Gallery)
```
┌──────────────────┐
│                  │
│   [Preview]      │
│                  │
│ CC0 · ILIKESCIFI │
└──────────────────┘
```

### Detail Overlay
```
Fantasy Character Sprites
by ILIKESCIFI · CC0 License
Source: OpenGameArt.org (clickable link to original)
Collected: 2026-04-14

[file_1.png] [file_2.png] [file_3.png]

[↓ Download All ZIP]  [Copy Attribution]
```

### Copy Attribution (clipboard)
```
"Fantasy Character Sprites" by ILIKESCIFI (CC0)
Source: https://opengameart.org/content/fantasy-character-sprites
Via PixelForge
```

## Collection Pipeline

```
OGA Art Page → {
  1. Extract title, author, license, tags from HTML
  2. Download ALL PNGs from the page (no splitting)
  3. Generate preview thumbnail (first image, max 280px)
  4. Auto-classify type + tags via classifier rules
  5. Save all files to packs/{pack_id}/
  6. Write meta.json with full attribution + collectedAt timestamp
  7. Update category index
}

Kenney Pack → {
  1. Download ZIP, extract
  2. Each subfolder (Tiles/, Characters/) = separate pack
  3. Author = "Kenney", license = "CC0"
  4. Same flow as above
}

game-icons → {
  1. Each icon = individual pack (1 file)
  2. Author = icon creator, license = "CC-BY-3.0"
}
```

## Pack Detail Overlay (replaces old Studio)

Click a pack card → overlay shows:
- Title, author, license, source link, collection date
- Grid of all files in the pack (original size, scrollable)
- Click individual file → zoomed view
- Download buttons: individual file PNG, full pack ZIP
- "Copy Attribution" button
- "Report Issue" link (for wrong classification/license)

## Scale Estimate

| Source | Estimated Packs | Files per Pack |
|--------|----------------|----------------|
| OGA | 2,000-5,000 | 1-20 |
| Kenney | 20-50 | 50-200 |
| game-icons | 4,229 | 1 |
| **Total** | **~7,000-10,000 packs** | |

## What Changes from Current

| Remove | Add |
|--------|-----|
| 55,000 fragment PNGs | Pack-based storage |
| 32x32 tile splitting | Original file preservation |
| Flat index per category | Pack metadata with attribution |
| Simple img card | Pack card with preview + detail overlay |
| No attribution detail | Full attribution (author, license, source, date) |
| No download ZIP | Individual + ZIP download |
