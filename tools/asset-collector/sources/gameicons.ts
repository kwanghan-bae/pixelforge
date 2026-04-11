import type { AssetSource } from './types.js';
import fs from 'fs';
import path from 'path';
import { execSync } from 'child_process';

const GITHUB_ZIP = 'https://github.com/game-icons/icons/archive/refs/heads/master.zip';

// Category → icon path keywords mapping
const ICON_KEYWORDS: Record<string, string[]> = {
  weapon: ['sword', 'axe', 'dagger', 'bow', 'spear', 'mace', 'blade', 'hammer'],
  armor: ['shield', 'helmet', 'armor', 'chest', 'gauntlet', 'breastplate'],
  character: ['person', 'ninja', 'knight', 'wizard', 'archer', 'warrior'],
  creature: ['dragon', 'beast', 'wolf', 'spider', 'snake', 'demon', 'ghost'],
  item: ['potion', 'scroll', 'gem', 'ring', 'key', 'bottle', 'crystal'],
  nature: ['tree', 'leaf', 'flower', 'mushroom', 'plant', 'oak'],
  building: ['tower', 'castle', 'house', 'door', 'gate', 'wall', 'fortress'],
  equipment: ['ring', 'amulet', 'necklace', 'bracelet', 'pendant'],
  props: ['barrel', 'chest', 'crate', 'torch', 'candle', 'anvil', 'cauldron'],
  vfx: ['fire', 'lightning', 'explosion', 'magic', 'spark', 'flame'],
  terrain: ['mountain', 'hill', 'river', 'island', 'cliff'],
  ui: ['heart', 'star', 'arrow', 'cross', 'circle', 'square'],
  // New 8
  vehicle: ['horse', 'ship', 'cart', 'wagon', 'boat', 'chariot'],
  food: ['apple', 'meat', 'fish', 'bread', 'grapes', 'cheese'],
  portrait: ['face', 'head', 'skull', 'mask', 'eye', 'crown'],
  animation: ['run', 'jump', 'walk', 'sprint', 'dodge'],
  dungeon: ['door', 'key', 'lock', 'trap', 'lever', 'gate', 'stairs'],
  clothing: ['hat', 'cape', 'hood', 'crown', 'robe', 'gloves'],
  tool: ['hammer', 'pickaxe', 'shovel', 'wrench', 'saw', 'bucket'],
  decoration: ['flag', 'banner', 'candle', 'vase', 'mirror', 'painting'],
};

function findSvgs(dir: string): string[] {
  const results: string[] = [];
  try {
    for (const entry of fs.readdirSync(dir, { withFileTypes: true })) {
      const full = path.join(dir, entry.name);
      if (entry.isDirectory()) results.push(...findSvgs(full));
      else if (entry.name.endsWith('.svg')) results.push(full);
    }
  } catch { /* skip */ }
  return results;
}

let cachedSvgDir: string | null = null;

async function ensureDownloaded(): Promise<string> {
  if (cachedSvgDir && fs.existsSync(cachedSvgDir)) return cachedSvgDir;

  const tmpDir = path.join('/tmp', `gameicons-${Date.now()}`);
  fs.mkdirSync(tmpDir, { recursive: true });
  console.log('  [game-icons] Downloading SVG archive...');
  execSync(`curl -sL "${GITHUB_ZIP}" -o "${tmpDir}/icons.zip"`, { timeout: 120000 });
  execSync(`unzip -qo "${tmpDir}/icons.zip" -d "${tmpDir}"`, { timeout: 30000 });
  cachedSvgDir = tmpDir;
  return tmpDir;
}

export const gameIcons: AssetSource = {
  name: 'gameicons',
  async *collect(category: string, limit: number) {
    const sharp = (await import('sharp')).default;
    const tmpDir = await ensureDownloaded();
    const allSvgs = findSvgs(tmpDir);
    const keywords = ICON_KEYWORDS[category] ?? [category];

    let count = 0;
    for (const svgPath of allSvgs) {
      if (count >= limit) return;
      const name = path.basename(svgPath, '.svg').toLowerCase();
      const dirName = path.basename(path.dirname(svgPath)).toLowerCase();

      // Filter by category keywords
      if (!keywords.some(kw => name.includes(kw) || dirName.includes(kw))) continue;

      try {
        const svgBuf = fs.readFileSync(svgPath);
        const pngBuf = await sharp(svgBuf)
          .resize(32, 32)
          .flatten({ background: { r: 0, g: 0, b: 0, alpha: 0 } })
          .png()
          .toBuffer();

        yield { buffer: pngBuf, filename: `${name}.png` };
        count++;
      } catch { /* skip failed SVG conversions */ }
    }
  },
};

/** Clean up temp directory (call after all categories processed) */
export function cleanupGameIcons(): void {
  if (cachedSvgDir) {
    fs.rmSync(cachedSvgDir, { recursive: true, force: true });
    cachedSvgDir = null;
  }
}
