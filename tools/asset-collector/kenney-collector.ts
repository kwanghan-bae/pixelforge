// tools/asset-collector/kenney-collector.ts
// Kenney.nl CC0 pack collector.
//
// Each pack is downloaded as a ZIP, extracted into memory, and its PNGs
// are saved under /data/packs/pack_kenney_<hash>/ using the same layout
// as the OGA collector.  classifyType + sprite-extractor handle the rest.
import crypto from 'crypto';
import fs from 'fs';
import path from 'path';
import AdmZip from 'adm-zip';
import sharp from 'sharp';
import { Deduplicator } from './dedup.js';
import { extractSprites, type ExtractedSprite } from './sprite-extractor.js';
import { classifyType } from './classify.js';
import { PACKS_DIR, INDEX_DIR, HASH_FILE } from './paths.js';

const BASE = 'https://kenney.nl';
const HEADERS = { 'User-Agent': 'PixelForge-Collector/5.0 (asset-hub; open-source)' };
const DELAY_MS = 500;

// Curated list of verified pixel-art Kenney pack slugs. Extend as needed.
// Each entry must be tested (pack page resolves, ZIP link extractable).
export const KENNEY_PACKS: string[] = [
  'tiny-dungeon',
  'tiny-town',
  'pixel-platformer',
  'pixel-shmup',
  '1-bit-platformer-pack',
  'monochrome-rpg',
  'pixel-ui-pack',
  'pixel-line-platformer',
  'pixel-platformer-industrial-expansion',
  'pixel-platformer-food-expansion',
];

export function kenneyPackId(slug: string): string {
  return `pack_kenney_${crypto.createHash('md5').update(slug).digest('hex').slice(0, 8)}`;
}

export function extractZipUrl(html: string): string | null {
  const m = html.match(/https:\/\/kenney\.nl\/media\/pages\/assets\/[^"'\s]+\.zip/);
  return m ? m[0] : null;
}

async function fetchText(url: string): Promise<string | null> {
  try {
    const res = await fetch(url, { headers: HEADERS });
    if (!res.ok) return null;
    return await res.text();
  } catch { return null; }
}

async function fetchBytes(url: string): Promise<Buffer | null> {
  try {
    const res = await fetch(url, { headers: HEADERS });
    if (!res.ok) return null;
    return Buffer.from(await res.arrayBuffer());
  } catch { return null; }
}

interface KenneyFile { name: string; w: number; h: number }

async function savePack(
  slug: string,
  pngBuffers: Array<{ buffer: Buffer; filename: string }>,
): Promise<{ id: string; type: string; fileCount: number; spriteCount: number } | null> {
  if (pngBuffers.length === 0) return null;
  const packId = kenneyPackId(slug);
  const packDir = path.join(PACKS_DIR, packId);
  if (fs.existsSync(packDir)) fs.rmSync(packDir, { recursive: true });
  fs.mkdirSync(packDir, { recursive: true });

  const files: KenneyFile[] = [];
  for (const { buffer, filename } of pngBuffers) {
    const safe = filename.replace(/[^a-zA-Z0-9._-]/g, '_');
    try {
      fs.writeFileSync(path.join(packDir, safe), buffer);
      const meta = await sharp(buffer).metadata();
      files.push({ name: safe, w: meta.width ?? 0, h: meta.height ?? 0 });
    } catch { /* skip bad */ }
  }
  if (files.length === 0) return null;

  // Preview: biggest non-font file.
  try {
    const previewFile = [...files]
      .filter(f => !(f.name.toLowerCase().includes('font') && f.w / Math.max(f.h, 1) > 4))
      .sort((a, b) => (b.w * b.h) - (a.w * a.h))[0];
    if (previewFile) {
      const buf = fs.readFileSync(path.join(packDir, previewFile.name));
      await sharp(buf)
        .resize(280, 280, { fit: 'contain', background: { r: 0, g: 0, b: 0, alpha: 0 } })
        .png()
        .toFile(path.join(packDir, 'preview.png'));
    }
  } catch { /* keep pack without preview */ }

  // Extract sprites on every file using the shared extractor.
  const sprites: ExtractedSprite[] = [];
  const spritesDir = path.join(packDir, 'sprites');
  for (const file of files) {
    const filePath = path.join(packDir, file.name);
    try {
      const prefix = `${path.parse(file.name).name.replace(/[^a-zA-Z0-9_-]/g, '_')}_`;
      sprites.push(...await extractSprites(filePath, spritesDir, 2000, prefix));
    } catch { /* skip */ }
  }

  const title = slug.replace(/-/g, ' ');
  const type = classifyType(title, '', 'kenney');
  const meta = {
    id: packId,
    title,
    author: 'Kenney',
    license: 'CC0',
    sourceUrl: `${BASE}/assets/${slug}`,
    sourceName: 'Kenney.nl',
    collectedAt: new Date().toISOString(),
    preview: `/assets/packs/${packId}/preview.png`,
    files,
    fileCount: files.length,
    tags: ['kenney', 'cc0'],
    type,
    sprites,
  };
  fs.writeFileSync(path.join(packDir, 'meta.json'), JSON.stringify(meta, null, 2));
  return { id: packId, type, fileCount: files.length, spriteCount: sprites.length };
}

async function collectOne(slug: string, dedup: Deduplicator): Promise<Awaited<ReturnType<typeof savePack>>> {
  // 1. Pack page → ZIP URL.
  const html = await fetchText(`${BASE}/assets/${slug}`);
  if (!html) return null;
  const zipUrl = extractZipUrl(html);
  if (!zipUrl) return null;

  // 2. Download ZIP.
  const zipBuf = await fetchBytes(zipUrl);
  if (!zipBuf) return null;

  // 3. Extract PNGs in-memory.
  const zip = new AdmZip(zipBuf);
  const pngBuffers: Array<{ buffer: Buffer; filename: string }> = [];
  for (const entry of zip.getEntries()) {
    if (entry.isDirectory) continue;
    const name = entry.entryName.toLowerCase();
    if (!name.endsWith('.png')) continue;
    // Skip obvious mockups + Tilemap pre-baked sheets (we extract from sheets ourselves).
    if (/(preview|sample|tilemap|tiled)/.test(name)) continue;
    const buf = entry.getData();
    if (buf.length < 50 || buf.length > 5 * 1024 * 1024) continue;
    if (!dedup.isNew(buf)) continue;
    pngBuffers.push({ buffer: buf, filename: path.basename(entry.entryName) });
  }

  return savePack(slug, pngBuffers);
}

async function main() {
  fs.mkdirSync(PACKS_DIR, { recursive: true });
  fs.mkdirSync(INDEX_DIR, { recursive: true });

  const dedup = new Deduplicator(HASH_FILE);
  const args = process.argv.slice(2);
  const getArg = (name: string, def: string) => {
    const idx = args.indexOf(`--${name}`);
    return idx >= 0 && args[idx + 1] ? args[idx + 1]! : def;
  };
  const limit = parseInt(getArg('limit', String(KENNEY_PACKS.length)), 10);

  console.log(`\nPixelForge Kenney Collector`);
  console.log(`  Slugs: ${KENNEY_PACKS.length} · Limit: ${limit}\n`);

  let done = 0, skipped = 0, failed = 0;
  for (const slug of KENNEY_PACKS.slice(0, limit)) {
    const packId = kenneyPackId(slug);
    const packDir = path.join(PACKS_DIR, packId);
    if (fs.existsSync(path.join(packDir, 'meta.json'))) {
      skipped++;
      process.stdout.write(`  [skip] ${slug}\n`);
      continue;
    }
    const r = await collectOne(slug, dedup);
    if (r) {
      done++;
      process.stdout.write(`  [${done}] ${slug}: ${r.fileCount} files, ${r.spriteCount} sprites, type=${r.type}\n`);
    } else {
      failed++;
      process.stdout.write(`  [fail] ${slug}\n`);
    }
    await new Promise(res => setTimeout(res, DELAY_MS));
  }

  dedup.save();
  console.log(`\n=== Kenney run: ${done} new, ${skipped} existing-skip, ${failed} failed ===`);
}

// CLI — only when invoked directly.
if (import.meta.url === `file://${process.argv[1]}`) {
  main().catch(e => { console.error(e); process.exit(1); });
}
