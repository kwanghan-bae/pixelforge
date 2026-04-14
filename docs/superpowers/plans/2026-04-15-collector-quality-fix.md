# Pack Collector Quality Fix Plan

> **For agentic workers:** REQUIRED SUB-SKILL: Use superpowers:subagent-driven-development (recommended) or superpowers:executing-plans to implement this plan task-by-task. Steps use checkbox (`- [ ]`) syntax for tracking.

**Goal:** Fix two root causes of poor asset quality: (A) pack ID collisions causing file contamination across runs, and (B) PNG scraping grabbing sidebar/unrelated images instead of actual download files.

**Architecture:** Generate stable content-hash-based pack IDs from the OGA art path to prevent collisions. Replace the broad PNG URL regex with a targeted parser that only extracts files from the `field-name-field-art-files` section. Clean pack directory before writing. Add preview image from OGA's `og:image` meta tag. Expand sprite-extractor skip patterns.

**Tech Stack:** TypeScript, sharp, node:crypto

---

## Root Causes (from systematic debugging)

**Root Cause A — Pack ID collision:** `packCount` starts at 0 every run (line 191). On re-run, `pack_oga_0` overwrites a different pack's directory but old PNG files remain on disk, contaminating the new pack.

**Root Cause B — Broad PNG scraping:** `extractPngUrls()` (line 39) matches ALL `href` links to `/sites/default/files/*.png` on the entire HTML page. OGA pages include sidebar images, related art previews, logo, and comment images — all matching this pattern. The actual download files are inside a specific `field-name-field-art-files` section with `download="filename"` attributes.

---

## File Structure

| File | Change |
|------|--------|
| `tools/asset-collector/pack-collector.ts` | Fix pack ID generation, PNG extraction, directory cleanup, preview source |
| `tools/asset-collector/sprite-extractor.ts` | Expand skip patterns |

---

### Task 1: Fix Pack ID Generation (Root Cause A)

**Files:**
- Modify: `tools/asset-collector/pack-collector.ts:184-258`

- [ ] **Step 1: Replace counter-based pack ID with content-hash-based ID**

In `tools/asset-collector/pack-collector.ts`, add crypto import at the top of the file (after the existing imports):

```typescript
import crypto from 'crypto';
```

Then find `collectPacks` function (line 184). Remove the `let packCount = 0;` line (line 191).

Replace lines 258-259:
```typescript
          const packId = `pack_oga_${packCount}`;
          const pack = await savePack(packId, title, author, license, artUrl, pngBuffers, searchCat, ogaTags);
```

With:
```typescript
          // Stable pack ID from OGA art path — survives re-runs
          const packId = `pack_oga_${crypto.createHash('md5').update(artPath).digest('hex').slice(0, 8)}`;
          const pack = await savePack(packId, title, author, license, artUrl, pngBuffers, searchCat, ogaTags);
```

Also update the counter increments. Find (around line 261-263):
```typescript
          if (pack) {
            allPacks.push(pack);
            packCount++;
            catPacks++;
            process.stdout.write(`  [${catPacks}] ${title.slice(0, 40)} (${pack.fileCount} files)\n`);
          }
```

Remove `packCount++;`. Replace with:
```typescript
          if (pack) {
            allPacks.push(pack);
            catPacks++;
            process.stdout.write(`  [${catPacks}] ${title.slice(0, 40)} (${pack.fileCount} files)\n`);
          }
```

Update the final log line (around line 303) from `packCount` to `allPacks.length`:
```typescript
  console.log(`\n=== Total: ${allPacks.length} new packs ===`);
```

- [ ] **Step 2: Clean pack directory before writing files**

In the `savePack` function (line 111), after `fs.mkdirSync(packDir, { recursive: true });` (line 120), add directory cleanup:

```typescript
  const packDir = path.join(PACKS_DIR, packId);
  // Clean existing directory to prevent file contamination from prior runs
  if (fs.existsSync(packDir)) {
    fs.rmSync(packDir, { recursive: true });
  }
  fs.mkdirSync(packDir, { recursive: true });
```

This replaces the existing `fs.mkdirSync(packDir, { recursive: true });` on line 120.

- [ ] **Step 3: Verify the fix logic**

```bash
cd /Users/joel/Desktop/git/tools/asset-generator
# Test that the same OGA path always produces the same pack ID
node -e "
const crypto = require('crypto');
const path1 = '/content/rpg-items-2';
const path2 = '/content/simple-rpg-inventory-icons';
console.log('rpg-items-2:', 'pack_oga_' + crypto.createHash('md5').update(path1).digest('hex').slice(0, 8));
console.log('simple-rpg:', 'pack_oga_' + crypto.createHash('md5').update(path2).digest('hex').slice(0, 8));
console.log('rpg-items-2 again:', 'pack_oga_' + crypto.createHash('md5').update(path1).digest('hex').slice(0, 8));
"
```

Expected: same path → same ID, different paths → different IDs. Third line matches first line.

- [ ] **Step 4: Commit**

```bash
git add tools/asset-collector/pack-collector.ts
git commit -m "fix(collector): use content-hash pack IDs and clean dirs to prevent file contamination"
```

---

### Task 2: Fix PNG URL Extraction (Root Cause B)

**Files:**
- Modify: `tools/asset-collector/pack-collector.ts:39-50`

- [ ] **Step 1: Replace broad regex with targeted file-section parser**

Replace the entire `extractPngUrls` function (lines 39-50) with a precise parser that only finds files inside OGA's attachment section:

```typescript
function extractFileUrls(html: string): string[] {
  const urls: string[] = [];

  // OGA wraps actual download files in: <div class="field-name-field-art-files">
  // Each file link has: <a href="...url..." ... download="filename"> 
  const fileSection = html.match(/field-name-field-art-files[\s\S]*?<\/div>\s*<\/div>\s*<\/div>/);
  if (!fileSection) return urls;

  const section = fileSection[0];
  const linkPattern = /href="(https:\/\/opengameart\.org\/sites\/default\/files\/[^"]+)"/gi;
  let m: RegExpExecArray | null;
  while ((m = linkPattern.exec(section)) !== null) {
    const url = m[1]!;
    // Only accept image and archive files
    if (/\.(png|jpg|jpeg|gif|zip)$/i.test(url) && !urls.includes(url)) {
      urls.push(url);
    }
  }

  return urls;
}
```

- [ ] **Step 2: Update call site to use new function name**

Find line 238 where `extractPngUrls` is called:
```typescript
          const pngUrls = extractPngUrls(artHtml);
```

Change to:
```typescript
          const fileUrls = extractFileUrls(artHtml);
```

And update line 240:
```typescript
          if (fileUrls.length === 0) continue;
```

And the download loop starting at line 244:
```typescript
          for (const fileUrl of fileUrls) {
```

Also update the filename extraction inside the loop (line 251) to handle URL-encoded names properly:
```typescript
              const filename = decodeURIComponent(fileUrl.split('/').pop() ?? 'image.png');
```

- [ ] **Step 3: Add OGA preview image from og:image meta tag**

Add a new function after `extractTags`:

```typescript
function extractOgImage(html: string): string | null {
  const match = html.match(/property="og:image"\s+content="([^"]+)"/);
  return match ? match[1]! : null;
}
```

- [ ] **Step 4: Use OGA preview for pack thumbnail instead of first file**

In `savePack` function, add `ogPreviewUrl` parameter. Update the function signature (line 111):

```typescript
async function savePack(
  packId: string, title: string, author: string, license: string,
  sourceUrl: string, pngBuffers: Array<{ buffer: Buffer; filename: string }>,
  searchCategory: string, ogaTags: string[], ogPreviewUrl: string | null,
): Promise<PackMeta | null> {
```

Replace the preview generation block (lines 136-145):

```typescript
  // Generate preview: prefer OGA's og:image, fall back to first file
  try {
    let previewBuffer: Buffer | null = null;
    if (ogPreviewUrl) {
      try {
        const res = await fetch(ogPreviewUrl);
        if (res.ok) previewBuffer = Buffer.from(await res.arrayBuffer());
      } catch { /* fall back */ }
    }
    if (!previewBuffer) {
      previewBuffer = fs.readFileSync(path.join(packDir, files[0]!.name));
    }
    await sharp(previewBuffer)
      .resize(280, 280, { fit: 'contain', background: { r: 0, g: 0, b: 0, alpha: 0 } })
      .png()
      .toFile(path.join(packDir, 'preview.png'));
  } catch {
    // If preview fails, still save the pack
  }
```

Update the call site in collectPacks (around line 259) to pass the preview URL:

```typescript
          const ogPreviewUrl = extractOgImage(artHtml);
          const packId = `pack_oga_${crypto.createHash('md5').update(artPath).digest('hex').slice(0, 8)}`;
          const pack = await savePack(packId, title, author, license, artUrl, pngBuffers, searchCat, ogaTags, ogPreviewUrl);
```

- [ ] **Step 5: Test with a real OGA page**

```bash
cd /Users/joel/Desktop/git/tools/asset-generator
node -e "
const html = require('child_process').execSync(
  'curl -s \"https://opengameart.org/content/rpg-items-2\" -H \"User-Agent: test\"'
).toString();

// Test extractFileUrls
const fileSection = html.match(/field-name-field-art-files[\s\S]*?<\/div>\s*<\/div>\s*<\/div>/);
const linkPattern = /href=\"(https:\/\/opengameart\.org\/sites\/default\/files\/[^\"]+)\"/gi;
let m;
const urls = [];
while ((m = linkPattern.exec(fileSection?.[0] ?? '')) !== null) {
  if (/\.(png|jpg|jpeg|gif|zip)$/i.test(m[1])) urls.push(m[1]);
}
console.log('File URLs found:', urls.length);
urls.forEach(u => console.log(' ', decodeURIComponent(u.split('/').pop())));

// Test og:image
const ogMatch = html.match(/property=\"og:image\"\s+content=\"([^\"]+)\"/);
console.log('OG preview:', ogMatch ? ogMatch[1] : 'none');
"
```

Expected: Only actual download files (RPG Items.png, RPG Items_0.png, RPG Items Palette.png), NOT sidebar images.

- [ ] **Step 6: Commit**

```bash
git add tools/asset-collector/pack-collector.ts
git commit -m "fix(collector): extract only actual download files from OGA art-files section"
```

---

### Task 3: Expand Sprite Extractor Skip Patterns

**Files:**
- Modify: `tools/asset-collector/sprite-extractor.ts:28`

- [ ] **Step 1: Add more skip patterns**

In `tools/asset-collector/sprite-extractor.ts`, find the SKIP_PATTERNS array (line 28):

```typescript
  const SKIP_PATTERNS = ['sample', 'preview', 'mockup', 'screenshot', 'example', 'demo', 'mockup', 'scene', 'bump', 'bum.', 'grayscale', 'heightmap', 'normal_map'];
```

Replace with an expanded list:

```typescript
  const SKIP_PATTERNS = [
    'sample', 'preview', 'mockup', 'screenshot', 'example', 'demo',
    'scene', 'bump', 'grayscale', 'heightmap', 'normal_map',
    'cover', 'banner', 'logo', 'icon_preview', 'thumb',
    'labeled', 'watermark', 'credit', 'licence', 'license',
  ];
```

- [ ] **Step 2: Commit**

```bash
git add tools/asset-collector/sprite-extractor.ts
git commit -m "fix(extractor): expand skip patterns to avoid processing previews and labels"
```

---

### Task 4: Clean Existing Data and Re-collect

- [ ] **Step 1: Delete all existing pack data**

```bash
cd /Users/joel/Desktop/git/tools/asset-generator
rm -rf packages/web/static/assets/packs/*
rm -rf packages/web/static/assets/index/*
rm -f packages/web/static/assets/.dedup.json
```

- [ ] **Step 2: Clear visited cache so we re-visit pages**

```bash
rm -f data/reference-rules/.visited/packs_*.json
```

- [ ] **Step 3: Run a small test collection**

```bash
pnpm collect-assets --search weapon --limit 3
```

Verify:
- Each pack directory has ONLY files from that OGA page (no contamination)
- meta.json file count matches actual directory file count
- Preview image is the OGA page's actual preview, not first random file
- Pack IDs are hash-based (e.g., `pack_oga_a3f7c2b1`)

- [ ] **Step 4: Check a pack manually**

```bash
# Pick any collected pack and verify
PACK=$(ls -d packages/web/static/assets/packs/pack_oga_*/ | head -1)
echo "Pack: $PACK"
echo "Files in meta.json:"
python3 -c "import json; [print(f'  {f[\"name\"]}') for f in json.load(open('${PACK}meta.json'))['files']]"
echo "Files on disk:"
ls ${PACK}*.png ${PACK}*.zip 2>/dev/null | while read f; do echo "  $(basename $f)"; done
echo "Source: $(python3 -c "import json; print(json.load(open('${PACK}meta.json'))['sourceUrl'])")"
```

Expected: Files in meta.json == files on disk (excluding preview.png). All files belong to the stated OGA source page.

- [ ] **Step 5: Run full collection**

```bash
pnpm collect-assets --search weapon,character,creature,building,terrain,nature,item,armor --limit 20
```

- [ ] **Step 6: Build and verify**

```bash
pnpm build
```

- [ ] **Step 7: Commit**

```bash
git add packages/web/static/assets/ data/reference-rules/.visited/
git commit -m "data: re-collect packs with fixed collector (hash IDs, precise file extraction)"
```
