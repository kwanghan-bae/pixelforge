import fs from 'fs';
import path from 'path';
import { decode } from '@msgpack/msgpack';

const TEMPLATES_DIR = path.resolve('data/templates');
const OUTPUT = path.resolve('packages/web/static/template-manifest.json');

interface ManifestEntry {
  id: string;
  category: string;
  size: number;
  pixels: number[];
}

const manifest: Record<string, ManifestEntry[]> = {};

if (!fs.existsSync(TEMPLATES_DIR)) {
  console.log('No templates directory found. Run pnpm collect-templates first.');
  process.exit(0);
}

for (const category of fs.readdirSync(TEMPLATES_DIR)) {
  const catDir = path.join(TEMPLATES_DIR, category);
  if (!fs.statSync(catDir).isDirectory() || category.startsWith('.')) continue;

  for (const sizeDir of fs.readdirSync(catDir)) {
    const fullDir = path.join(catDir, sizeDir);
    if (!fs.statSync(fullDir).isDirectory()) continue;

    const key = `${category}/${sizeDir}`;
    manifest[key] = [];

    for (const file of fs.readdirSync(fullDir)) {
      if (!file.endsWith('.msgpack')) continue;
      try {
        const data = decode(fs.readFileSync(path.join(fullDir, file))) as {
          id: string; category: string; size: number; pixels: Uint8Array;
        };
        manifest[key]!.push({
          id: data.id,
          category: data.category,
          size: data.size,
          pixels: Array.from(data.pixels),
        });
      } catch { /* skip bad files */ }
    }
  }
}

fs.mkdirSync(path.dirname(OUTPUT), { recursive: true });
fs.writeFileSync(OUTPUT, JSON.stringify(manifest));
const totalTemplates = Object.values(manifest).reduce((s, arr) => s + arr.length, 0);
console.log(`Manifest: ${totalTemplates} templates across ${Object.keys(manifest).length} category/size combos`);
console.log(`Written to: ${OUTPUT}`);
