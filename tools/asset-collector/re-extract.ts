// tools/asset-collector/re-extract.ts
// One-shot migration: re-run sprite extraction and rebuild previews on every
// existing pack using the current (post-fix) logic. No network I/O.
import fs from 'fs';
import path from 'path';
import sharp from 'sharp';
import { extractSprites, type ExtractedSprite } from './sprite-extractor.js';
import { classifyType } from './classify.js';

const PACKS_DIR = path.resolve('packages/web/static/assets/packs');
const INDEX_DIR = path.resolve('packages/web/static/assets/index');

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

function pickPreviewSource(files: Array<{ name: string; w: number; h: number }>): string | null {
  const ranked = [...files]
    .filter(f => !(f.name.toLowerCase().includes('font') && f.w / Math.max(f.h, 1) > 4))
    .sort((a, b) => (b.w * b.h) - (a.w * a.h));
  return ranked[0]?.name ?? files[0]?.name ?? null;
}

async function reExtractPack(packId: string): Promise<{ id: string; before: number; after: number } | null> {
  const packDir = path.join(PACKS_DIR, packId);
  const metaPath = path.join(packDir, 'meta.json');
  if (!fs.existsSync(metaPath)) return null;

  const meta: PackMeta = JSON.parse(fs.readFileSync(metaPath, 'utf-8'));
  const spritesDir = path.join(packDir, 'sprites');
  const before = fs.existsSync(spritesDir) ? fs.readdirSync(spritesDir).length : 0;

  // Clear previous sprites
  if (fs.existsSync(spritesDir)) fs.rmSync(spritesDir, { recursive: true });

  // Re-extract on every file
  const sprites: ExtractedSprite[] = [];
  for (const file of meta.files) {
    const filePath = path.join(packDir, file.name);
    if (!fs.existsSync(filePath)) continue;
    try {
      const prefix = `${path.parse(file.name).name.replace(/[^a-zA-Z0-9_-]/g, '_')}_`;
      // See pack-collector.ts for rationale on 2000.
      const extracted = await extractSprites(filePath, spritesDir, 2000, prefix);
      sprites.push(...extracted);
    } catch { /* skip */ }
  }

  // Rebuild preview using new strategy — real file first, existing og:image fallback
  const previewFile = pickPreviewSource(meta.files);
  const previewOut = path.join(packDir, 'preview.png');
  try {
    let srcBuf: Buffer | null = null;
    if (previewFile) {
      const p = path.join(packDir, previewFile);
      if (fs.existsSync(p)) srcBuf = fs.readFileSync(p);
    }
    if (!srcBuf && fs.existsSync(previewOut)) {
      // Keep whatever preview.png existed — it was the OGA og:image downloaded before.
      // But we only keep it if no file was usable. Re-saving with resize ensures 280x280.
      srcBuf = fs.readFileSync(previewOut);
    }
    if (srcBuf) {
      await sharp(srcBuf)
        .resize(280, 280, { fit: 'contain', background: { r: 0, g: 0, b: 0, alpha: 0 } })
        .png()
        .toFile(previewOut);
    }
  } catch { /* keep old preview if anything went wrong */ }

  // Persist updated meta — re-run classification in case the rules changed
  // since this pack was first collected. `searchCategory` is already baked
  // into `tags` at collection time, so we pass '' here.
  meta.sprites = sprites;
  meta.type = classifyType(meta.title, meta.tags.join(' '), '');
  fs.writeFileSync(metaPath, JSON.stringify(meta, null, 2));

  return { id: packId, before, after: sprites.length };
}

async function rebuildIndices(): Promise<void> {
  // Walk every pack, regroup by type, write indices with fresh meta.
  const allPacks: PackMeta[] = [];
  for (const packId of fs.readdirSync(PACKS_DIR)) {
    const metaPath = path.join(PACKS_DIR, packId, 'meta.json');
    if (!fs.existsSync(metaPath)) continue;
    try { allPacks.push(JSON.parse(fs.readFileSync(metaPath, 'utf-8'))); } catch { /* skip */ }
  }
  const byType: Record<string, PackMeta[]> = {};
  for (const p of allPacks) {
    (byType[p.type] ??= []).push(p);
  }
  // Wipe stale type indices: any existing index file whose type has no packs
  // in this run must be emptied, not left with yesterday's data. Overwrite
  // with an empty array so the web UI's fetch still resolves (vs deleting,
  // which would 404).
  for (const f of fs.readdirSync(INDEX_DIR)) {
    if (!f.endsWith('.json')) continue;
    const type = f.slice(0, -'.json'.length);
    if (!byType[type]) {
      fs.writeFileSync(path.join(INDEX_DIR, f), JSON.stringify([]));
      console.log(`  Index ${type}: 0 packs (cleared)`);
    }
  }
  for (const [type, packs] of Object.entries(byType)) {
    fs.writeFileSync(path.join(INDEX_DIR, `${type}.json`), JSON.stringify(packs));
    console.log(`  Index ${type}: ${packs.length} packs`);
  }
}

async function main() {
  const packIds = fs.readdirSync(PACKS_DIR).filter(n => fs.statSync(path.join(PACKS_DIR, n)).isDirectory());
  console.log(`Re-extracting ${packIds.length} packs...`);

  let improved = 0, worsened = 0, unchanged = 0;
  let totalBefore = 0, totalAfter = 0;
  let i = 0;

  for (const id of packIds) {
    i++;
    const r = await reExtractPack(id);
    if (!r) continue;
    totalBefore += r.before;
    totalAfter += r.after;
    if (r.after > r.before) improved++;
    else if (r.after < r.before) worsened++;
    else unchanged++;
    if (i % 20 === 0) {
      process.stdout.write(`  [${i}/${packIds.length}] improved=${improved} worsened=${worsened} unchanged=${unchanged}\n`);
    }
  }

  console.log(`\n=== Re-extract complete ===`);
  console.log(`  total sprites: ${totalBefore} → ${totalAfter} (${totalAfter - totalBefore >= 0 ? '+' : ''}${totalAfter - totalBefore})`);
  console.log(`  improved: ${improved}, worsened: ${worsened}, unchanged: ${unchanged}`);

  console.log(`\nRebuilding indices...`);
  await rebuildIndices();
}

main().catch(e => { console.error(e); process.exit(1); });
