import type { AssetSource } from './types.js';
import fs from 'fs';
import path from 'path';
import { execSync } from 'child_process';

// Verified working Kenney pixel art asset page slugs (tested 2026-04-11)
const KENNEY_PIXEL_PACKS = [
  'tiny-dungeon', 'tiny-town', 'pixel-platformer', 'pixel-shmup',
  '1-bit-platformer-pack', 'monochrome-rpg',
];

async function getZipUrl(assetSlug: string): Promise<string | null> {
  try {
    const res = await fetch(`https://kenney.nl/assets/${assetSlug}`, {
      headers: { 'User-Agent': 'Mozilla/5.0' },
    });
    if (!res.ok) return null;
    const html = await res.text();
    const match = html.match(/https:\/\/kenney\.nl\/media\/pages\/assets\/[^"]*\.zip/);
    return match ? match[0]! : null;
  } catch { return null; }
}

function findPngs(dir: string): string[] {
  const results: string[] = [];
  try {
    for (const entry of fs.readdirSync(dir, { withFileTypes: true })) {
      const full = path.join(dir, entry.name);
      // Skip Tilemap/Tiled folders (contain spritesheets, not individual sprites)
      if (entry.isDirectory() && !['Tilemap', 'Tiled', 'tilemap', 'tiled'].includes(entry.name)) {
        results.push(...findPngs(full));
      } else if (entry.name.endsWith('.png') && !entry.name.startsWith('.')
        && !entry.name.toLowerCase().includes('preview')
        && !entry.name.toLowerCase().includes('sample')
        && !entry.name.toLowerCase().includes('tilemap')) {
        results.push(full);
      }
    }
  } catch { /* skip */ }
  return results;
}

export const kenney: AssetSource = {
  name: 'kenney',
  async *collect(_category: string, limit: number) {
    let count = 0;

    for (const slug of KENNEY_PIXEL_PACKS) {
      if (count >= limit) return;

      const zipUrl = await getZipUrl(slug);
      if (!zipUrl) { console.warn(`  [Kenney] No ZIP for ${slug}`); continue; }

      const tmpDir = path.join('/tmp', `kenney-${Date.now()}-${slug}`);
      const zipPath = path.join(tmpDir, 'pack.zip');

      try {
        fs.mkdirSync(tmpDir, { recursive: true });
        execSync(`curl -sL "${zipUrl}" -o "${zipPath}"`, { timeout: 60000 });
        if (!fs.existsSync(zipPath) || fs.statSync(zipPath).size < 200) continue;

        execSync(`unzip -qo "${zipPath}" -d "${tmpDir}"`, { timeout: 30000 });
        const pngs = findPngs(tmpDir);

        for (const png of pngs) {
          if (count >= limit) break;
          const buffer = fs.readFileSync(png);
          if (buffer.length > 1024 * 1024 || buffer.length < 50) continue;
          yield { buffer, filename: path.basename(png) };
          count++;
        }
      } catch (e) {
        console.warn(`  [Kenney] ${slug}: ${(e as Error).message?.slice(0, 80)}`);
      } finally {
        fs.rmSync(tmpDir, { recursive: true, force: true });
      }
    }
  },
};
