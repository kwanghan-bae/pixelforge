// tools/asset-collector/pack-collector.ts
import fs from 'fs';
import path from 'path';
import sharp from 'sharp';
import { Deduplicator } from './dedup.js';
import { CATEGORY_SEARCH_TERMS } from './sources/types.js';
import { extractSprites, type ExtractedSprite } from './sprite-extractor.js';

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

function extractPngUrls(html: string): string[] {
  const urls: string[] = [];
  const pattern = /href="(https:\/\/opengameart\.org\/sites\/default\/files\/[^"]+\.png)"/gi;
  let m: RegExpExecArray | null;
  while ((m = pattern.exec(html)) !== null) {
    const url = m[1]!;
    if (!url.includes('license') && !url.includes('styles/') && !urls.includes(url)) {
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

function classifyType(title: string, tags: string, searchCategory: string): string {
  const text = `${title} ${tags} ${searchCategory}`.toLowerCase();
  if (/character|hero|player|npc|walk|idle|attack|sprite/i.test(text)) return 'characters';
  if (/tile|tileset|tilemap|ground|platform/i.test(text)) return 'tilesets';
  if (/icon|skill|ability|item icon/i.test(text)) return 'icons';
  if (/ui|gui|button|frame|menu|hud/i.test(text)) return 'ui';
  if (/background|bg|sky|parallax/i.test(text)) return 'backgrounds';
  if (/effect|fx|particle|explo|fire|magic/i.test(text)) return 'effects';
  if (/font|typeface/i.test(text)) return 'fonts';
  return 'objects';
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
  searchCategory: string, ogaTags: string[],
): Promise<PackMeta | null> {
  if (pngBuffers.length === 0) return null;
  if (license === 'unknown') return null;

  const packDir = path.join(PACKS_DIR, packId);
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

  // Generate preview thumbnail from first image
  try {
    const firstFile = path.join(packDir, files[0]!.name);
    await sharp(firstFile)
      .resize(280, 280, { fit: 'contain', background: { r: 0, g: 0, b: 0, alpha: 0 } })
      .png()
      .toFile(path.join(packDir, 'preview.png'));
  } catch {
    // If preview fails, still save the pack
  }

  // Extract sprites from images large enough to be spritesheets
  const sprites: ExtractedSprite[] = [];
  const spritesDir = path.join(packDir, 'sprites');
  for (const file of files) {
    const filePath = path.join(packDir, file.name);
    if (file.w > 128 || file.h > 128) {
      try {
        const extracted = await extractSprites(filePath, spritesDir, 100);
        sprites.push(...extracted);
      } catch { /* skip failed extractions */ }
    }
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
  let packCount = 0;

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
          if (visited.has(artPath) || newVisited.has(artPath)) continue;
          newVisited.add(artPath);

          const artUrl = `${BASE}${artPath}`;
          const artHtml = await fetchText(artUrl);
          if (!artHtml) continue;

          const license = extractLicense(artHtml);
          if (license === 'unknown') continue;

          const title = extractTitle(artHtml, artPath);
          const author = extractAuthor(artHtml);
          const ogaTags = extractTags(artHtml);
          const pngUrls = extractPngUrls(artHtml);

          if (pngUrls.length === 0) continue;

          // Download all PNGs from this art page
          const pngBuffers: Array<{ buffer: Buffer; filename: string }> = [];
          for (const pngUrl of pngUrls) {
            try {
              const res = await fetch(pngUrl);
              if (!res.ok) continue;
              const buffer = Buffer.from(await res.arrayBuffer());
              if (buffer.length < 100 || buffer.length > 10 * 1024 * 1024) continue;
              if (!dedup.isNew(buffer)) continue;
              const filename = pngUrl.split('/').pop() ?? 'image.png';
              pngBuffers.push({ buffer, filename });
            } catch { /* skip */ }
          }

          if (pngBuffers.length === 0) continue;

          const packId = `pack_oga_${packCount}`;
          const pack = await savePack(packId, title, author, license, artUrl, pngBuffers, searchCat, ogaTags);
          if (pack) {
            allPacks.push(pack);
            packCount++;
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

    console.log(`  → ${catPacks} packs for "${searchCat}"`);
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

  console.log(`\n=== Total: ${packCount} new packs ===`);
}

// CLI
const args = process.argv.slice(2);
const getArg = (name: string, def: string) => {
  const idx = args.indexOf(`--${name}`);
  return idx >= 0 && args[idx + 1] ? args[idx + 1]! : def;
};
const search = getArg('search', 'weapon,character,creature,building,terrain,nature,item,armor').split(',');
const limit = parseInt(getArg('limit', '50'), 10);

collectPacks(search, limit).catch(console.error);
