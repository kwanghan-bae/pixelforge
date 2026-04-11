import type { AssetSource } from './types.js';
import fs from 'fs';
import path from 'path';
import { execSync } from 'child_process';

const KENNEY_PACKS: Record<string, string[]> = {
  weapon: ['https://kenney.nl/media/pages/assets/weapon-pack/weapons.zip'],
  character: ['https://kenney.nl/media/pages/assets/pixel-shmup/characters.zip'],
  ui: ['https://kenney.nl/media/pages/assets/ui-pack-pixel-adventure/ui.zip'],
  terrain: ['https://kenney.nl/media/pages/assets/pixel-platformer/tiles.zip'],
};

export const kenney: AssetSource = {
  name: 'kenney',
  async *collect(category: string, limit: number) {
    const urls = KENNEY_PACKS[category] ?? [];
    let count = 0;

    for (const url of urls) {
      if (count >= limit) return;
      const tmpDir = path.join('/tmp', `kenney-${Date.now()}`);
      const zipPath = path.join(tmpDir, 'pack.zip');

      try {
        fs.mkdirSync(tmpDir, { recursive: true });
        execSync(`curl -sL "${url}" -o "${zipPath}"`, { timeout: 30000 });
        execSync(`unzip -qo "${zipPath}" -d "${tmpDir}"`, { timeout: 10000 });

        const pngs = findPngs(tmpDir);
        for (const png of pngs) {
          if (count >= limit) break;
          const buffer = fs.readFileSync(png);
          yield { buffer, filename: path.basename(png) };
          count++;
        }
      } catch (e) {
        console.warn(`[Kenney] Failed for ${url}:`, e);
      } finally {
        fs.rmSync(tmpDir, { recursive: true, force: true });
      }
    }
  },
};

function findPngs(dir: string): string[] {
  const results: string[] = [];
  for (const entry of fs.readdirSync(dir, { withFileTypes: true })) {
    const full = path.join(dir, entry.name);
    if (entry.isDirectory()) results.push(...findPngs(full));
    else if (entry.name.endsWith('.png')) results.push(full);
  }
  return results;
}
