// tools/asset-collector/pack-collector.ts
import crypto from 'crypto';
import fs from 'fs';
import path from 'path';
import sharp from 'sharp';
import { Deduplicator } from './dedup.js';
import { CATEGORY_SEARCH_TERMS, ALL_CATEGORIES } from './sources/types.js';
import { extractSprites, type ExtractedSprite } from './sprite-extractor.js';
import { classifyType } from './classify.js';

const PACKS_DIR = path.resolve('packages/web/static/assets/packs');
const INDEX_DIR = path.resolve('packages/web/static/assets/index');
const HASH_FILE = path.resolve('packages/web/static/assets/.dedup.json');
const VISITED_DIR = path.resolve('data/reference-rules/.visited');

const BASE = 'https://opengameart.org';
const HEADERS = { 'User-Agent': 'PixelForge-Collector/4.0 (asset-hub; open-source)' };
const DELAY_MS = 500;

// --- OGA HTML Parsing ---

async function fetchText(url: string): Promise<string | null> {
  try {
    const res = await fetch(url, { headers: HEADERS });
    if (!res.ok) return null;
    return await res.text();
  } catch { return null; }
}

function extractArtLinks(html: string): string[] {
  const links: string[] = [];
  const pattern = /href="(\/content\/[^"]+)"/g;
  let m: RegExpExecArray | null;
  while ((m = pattern.exec(html)) !== null) {
    const link = m[1]!;
    if (!links.includes(link) && !link.includes('/faq')) links.push(link);
  }
  return links;
}

function extractFileUrls(html: string): string[] {
  const urls: string[] = [];

  // OGA wraps actual download files in: <div class="field-name-field-art-files">
  // Each file has href to /sites/default/files/... with download attribute
  const fileSection = html.match(/field-name-field-art-files[\s\S]*?<\/div>\s*<\/div>\s*<\/div>/);
  if (!fileSection) return urls;

  const section = fileSection[0];
  const linkPattern = /href="(https:\/\/opengameart\.org\/sites\/default\/files\/[^"]+)"/gi;
  let m: RegExpExecArray | null;
  while ((m = linkPattern.exec(section)) !== null) {
    const url = m[1]!;
    if (/\.(png|jpg|jpeg|gif)$/i.test(url) && !urls.includes(url)) {
      urls.push(url);
    }
  }

  return urls;
}

function extractTitle(html: string, artPath: string): string {
  const match = html.match(/<h1[^>]*>([^<]+)<\/h1>/);
  return match ? match[1]!.trim() : artPath.split('/').pop()?.replace(/-/g, ' ') ?? 'Untitled';
}

function extractLicense(html: string): string {
  if (html.includes('CC0') || html.includes('Public Domain')) return 'CC0';
  if (html.includes('CC-BY-SA 4')) return 'CC-BY-SA-4.0';
  if (html.includes('CC-BY-SA 3') || html.includes('CC-BY-SA')) return 'CC-BY-SA-3.0';
  if (html.includes('CC-BY 4')) return 'CC-BY-4.0';
  if (html.includes('CC-BY 3') || html.includes('CC-BY ')) return 'CC-BY-3.0';
  return 'unknown';
}

function extractAuthor(html: string): string {
  const match = html.match(/class="username"[^>]*>([^<]+)</);
  return match ? match[1]!.trim() : 'unknown';
}


function extractTags(html: string): string[] {
  const tags: string[] = [];
  const tagPattern = /class="tag"[^>]*>([^<]+)</g;
  let m: RegExpExecArray | null;
  while ((m = tagPattern.exec(html)) !== null) {
    tags.push(m[1]!.trim().toLowerCase());
  }
  return tags;
}

function extractOgImage(html: string): string | null {
  const match = html.match(/property="og:image"\s+content="([^"]+)"/);
  return match ? match[1]! : null;
}

export function packIdForArtPath(artPath: string): string {
  return `pack_oga_${crypto.createHash('md5').update(artPath).digest('hex').slice(0, 8)}`;
}

export function isPackAlreadyCollected(packsDir: string, packId: string): boolean {
  return fs.existsSync(path.join(packsDir, packId, 'meta.json'));
}

function pickPreviewSource(files: Array<{ name: string; w: number; h: number }>): string | null {
  // Prefer the largest raw image that isn't obviously a font/text-only sheet.
  // Fonts: wide and short (aspect > 4) AND name contains 'font'.
  const ranked = [...files]
    .filter(f => !(f.name.toLowerCase().includes('font') && f.w / Math.max(f.h, 1) > 4))
    .sort((a, b) => (b.w * b.h) - (a.w * a.h));
  return ranked[0]?.name ?? files[0]?.name ?? null;
}

// --- Pack saving ---

interface PackMeta {
  id: string;
  title: string;
  author: string;
  license: string;
  sourceUrl: string;
  sourceName: string;
  collectedAt: string;
  preview: string;
  files: Array<{ name: string; w: number; h: number }>;
  fileCount: number;
  tags: string[];
  type: string;
  sprites: Array<{ filename: string; w: number; h: number }>;
}

async function savePack(
  packId: string, title: string, author: string, license: string,
  sourceUrl: string, pngBuffers: Array<{ buffer: Buffer; filename: string }>,
  searchCategory: string, ogaTags: string[], ogPreviewUrl: string | null,
): Promise<PackMeta | null> {
  if (pngBuffers.length === 0) return null;
  if (license === 'unknown') return null;

  const packDir = path.join(PACKS_DIR, packId);
  if (fs.existsSync(packDir)) {
    fs.rmSync(packDir, { recursive: true });
  }
  fs.mkdirSync(packDir, { recursive: true });

  const files: Array<{ name: string; w: number; h: number }> = [];

  for (const { buffer, filename } of pngBuffers) {
    const safeName = filename.replace(/[^a-zA-Z0-9._-]/g, '_');
    const filePath = path.join(packDir, safeName);
    try {
      fs.writeFileSync(filePath, buffer);
      const meta = await sharp(buffer).metadata();
      files.push({ name: safeName, w: meta.width ?? 0, h: meta.height ?? 0 });
    } catch { /* skip bad files */ }
  }

  if (files.length === 0) return null;

  // Generate preview.
  //
  // Previously we preferred OGA's og:image, but that's often a usage mockup
  // the author made — it doesn't represent what the pack actually contains
  // (R7). Now: prefer the largest real file; use og:image only as a last
  // resort when no file is large enough to look like a preview.
  try {
    let previewBuffer: Buffer | null = null;
    const previewFile = pickPreviewSource(files);
    if (previewFile) {
      try {
        previewBuffer = fs.readFileSync(path.join(packDir, previewFile));
      } catch { /* fall through to og:image */ }
    }
    if (!previewBuffer && ogPreviewUrl) {
      try {
        const res = await fetch(ogPreviewUrl);
        if (res.ok) previewBuffer = Buffer.from(await res.arrayBuffer());
      } catch { /* no preview */ }
    }
    if (previewBuffer) {
      await sharp(previewBuffer)
        .resize(280, 280, { fit: 'contain', background: { r: 0, g: 0, b: 0, alpha: 0 } })
        .png()
        .toFile(path.join(packDir, 'preview.png'));
    }
  } catch {
    // If preview fails, still save the pack
  }

  // Attempt extraction on every file. sprite-extractor.ts itself decides what
  // is too small or skippable (R3, R4). The 128px gate here was over-filtering.
  const sprites: ExtractedSprite[] = [];
  const spritesDir = path.join(packDir, 'sprites');
  for (const file of files) {
    const filePath = path.join(packDir, file.name);
    try {
      const prefix = `${path.parse(file.name).name.replace(/[^a-zA-Z0-9_-]/g, '_')}_`;
      // Large sprite atlases (dungeon-crawl style, 2048×3000+) hold thousands
      // of distinct sprites. 2000 per file is generous without being unlimited.
      const extracted = await extractSprites(filePath, spritesDir, 2000, prefix);
      sprites.push(...extracted);
    } catch { /* skip failed extractions */ }
  }

  const type = classifyType(title, ogaTags.join(' '), searchCategory);

  const meta: PackMeta = {
    id: packId,
    title,
    author,
    license,
    sourceUrl,
    sourceName: 'OpenGameArt.org',
    collectedAt: new Date().toISOString(),
    preview: `/assets/packs/${packId}/preview.png`,
    files,
    fileCount: files.length,
    tags: [...ogaTags, searchCategory].filter((v, i, a) => a.indexOf(v) === i).slice(0, 10),
    type,
    sprites,
  };

  fs.writeFileSync(path.join(packDir, 'meta.json'), JSON.stringify(meta, null, 2));
  return meta;
}

// --- Main collection loop ---

async function collectPacks(searchCategories: string[], limit: number) {
  fs.mkdirSync(PACKS_DIR, { recursive: true });
  fs.mkdirSync(INDEX_DIR, { recursive: true });
  fs.mkdirSync(VISITED_DIR, { recursive: true });

  const dedup = new Deduplicator(HASH_FILE);
  const allPacks: PackMeta[] = [];

  console.log(`\nPixelForge Pack Collector v4`);
  console.log(`  Search: ${searchCategories.join(', ')}`);
  console.log(`  Limit: ${limit} packs per search category\n`);

  for (const searchCat of searchCategories) {
    console.log(`\n--- ${searchCat} ---`);
    let catPacks = 0;

    // Load visited pages for this category
    const visitedPath = path.join(VISITED_DIR, `packs_${searchCat}.json`);
    const visited = new Set<string>(
      fs.existsSync(visitedPath) ? JSON.parse(fs.readFileSync(visitedPath, 'utf-8')) as string[] : []
    );
    const newVisited = new Set<string>();

    const terms = CATEGORY_SEARCH_TERMS[searchCat] ?? [searchCat];
    let skippedExisting = 0;
    let skippedVisited = 0;

    for (const term of terms) {
      if (catPacks >= limit) break;

      for (let page = 0; page < 10; page++) {
        if (catPacks >= limit) break;

        const searchUrl = `${BASE}/art-search-advanced?keys=${encodeURIComponent('pixel art ' + term)}&field_art_type_tid%5B%5D=9&sort_by=count&sort_order=DESC&page=${page}`;
        const searchHtml = await fetchText(searchUrl);
        if (!searchHtml) break;

        const artLinks = extractArtLinks(searchHtml);
        if (artLinks.length === 0) break;

        for (const artPath of artLinks) {
          if (catPacks >= limit) break;
          if (visited.has(artPath) || newVisited.has(artPath)) {
            skippedVisited++;
            continue;
          }
          newVisited.add(artPath);

          // Pack-dir fast path: if we've already collected this art page in a
          // previous run (possibly under a different search category), skip
          // every network call. `packId` is stable per-artPath so the on-disk
          // directory identifies prior completion.
          const packId = packIdForArtPath(artPath);
          if (isPackAlreadyCollected(PACKS_DIR, packId)) {
            skippedExisting++;
            continue;
          }

          const artUrl = `${BASE}${artPath}`;
          const artHtml = await fetchText(artUrl);
          if (!artHtml) continue;

          const license = extractLicense(artHtml);
          if (license === 'unknown') continue;

          const title = extractTitle(artHtml, artPath);
          const author = extractAuthor(artHtml);
          const ogaTags = extractTags(artHtml);
          const fileUrls = extractFileUrls(artHtml);

          if (fileUrls.length === 0) continue;

          // Download all files from this art page
          const pngBuffers: Array<{ buffer: Buffer; filename: string }> = [];
          for (const fileUrl of fileUrls) {
            try {
              const res = await fetch(fileUrl);
              if (!res.ok) continue;
              const buffer = Buffer.from(await res.arrayBuffer());
              if (buffer.length < 100 || buffer.length > 10 * 1024 * 1024) continue;
              if (!dedup.isNew(buffer)) continue;
              const filename = decodeURIComponent(fileUrl.split('/').pop() ?? 'image.png');
              pngBuffers.push({ buffer, filename });
            } catch { /* skip */ }
          }

          if (pngBuffers.length === 0) continue;

          const ogPreviewUrl = extractOgImage(artHtml);
          const pack = await savePack(packId, title, author, license, artUrl, pngBuffers, searchCat, ogaTags, ogPreviewUrl);
          if (pack) {
            allPacks.push(pack);
            catPacks++;
            process.stdout.write(`  [${catPacks}] ${title.slice(0, 40)} (${pack.fileCount} files)\n`);
          }

          await new Promise(r => setTimeout(r, DELAY_MS));
        }
      }
    }

    // Save visited pages
    for (const v of newVisited) visited.add(v);
    fs.writeFileSync(visitedPath, JSON.stringify([...visited]));

    console.log(`  → "${searchCat}": ${catPacks} new, ${skippedExisting} existing-skip, ${skippedVisited} visited-skip`);
  }

  dedup.save();

  // Build indices per type
  const byType: Record<string, PackMeta[]> = {};
  for (const pack of allPacks) {
    if (!byType[pack.type]) byType[pack.type] = [];
    byType[pack.type]!.push(pack);
  }

  // Merge with existing indices
  for (const [type, packs] of Object.entries(byType)) {
    const indexPath = path.join(INDEX_DIR, `${type}.json`);
    let existing: PackMeta[] = [];
    if (fs.existsSync(indexPath)) {
      try { existing = JSON.parse(fs.readFileSync(indexPath, 'utf-8')); } catch { /* fresh */ }
    }
    const merged = [...existing, ...packs];
    // Dedup by id
    const seen = new Set<string>();
    const unique = merged.filter(p => { if (seen.has(p.id)) return false; seen.add(p.id); return true; });
    fs.writeFileSync(indexPath, JSON.stringify(unique));
    console.log(`  Index ${type}: ${unique.length} packs`);
  }

  const totalOnDisk = fs.readdirSync(PACKS_DIR).filter(n => fs.existsSync(path.join(PACKS_DIR, n, 'meta.json'))).length;
  console.log(`\n=== Run: ${allPacks.length} new packs  |  On disk total: ${totalOnDisk} ===`);
}

// CLI — only run when invoked directly, not when imported as a module
if (import.meta.url === `file://${process.argv[1]}`) {
  const args = process.argv.slice(2);
  const getArg = (name: string, def: string) => {
    const idx = args.indexOf(`--${name}`);
    return idx >= 0 && args[idx + 1] ? args[idx + 1]! : def;
  };
  // Default: every category defined in CATEGORY_SEARCH_TERMS. Override with
  // --search weapon,creature,... for a narrower run.
  const search = getArg('search', ALL_CATEGORIES.join(',')).split(',');
  const limit = parseInt(getArg('limit', '50'), 10);
  collectPacks(search, limit).catch(console.error);
}
