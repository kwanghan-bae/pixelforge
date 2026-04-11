import fs from 'fs';
import path from 'path';
import { encode } from '@msgpack/msgpack';

const MASKS_DIR = path.resolve('src/data/masks');
const OUTPUT_DIR = path.resolve('data/masks');

interface MaskMeta {
  category: string;
  variant: string;
  width: number;
  height: number;
}

interface IndexEntry {
  variants: string[];
  count: number;
  totalSize: number;
}

function scanJsonFiles(dir: string): string[] {
  const files: string[] = [];
  if (!fs.existsSync(dir)) return files;
  for (const entry of fs.readdirSync(dir, { withFileTypes: true })) {
    const fullPath = path.join(dir, entry.name);
    if (entry.isDirectory()) {
      files.push(...scanJsonFiles(fullPath));
    } else if (entry.name.endsWith('.json')) {
      files.push(fullPath);
    }
  }
  return files;
}

function convert() {
  if (!fs.existsSync(MASKS_DIR)) {
    console.error(`Source directory not found: ${MASKS_DIR}`);
    console.error('Run this from the project root where src/data/masks/ exists.');
    process.exit(1);
  }

  const jsonFiles = scanJsonFiles(MASKS_DIR);
  console.log(`Found ${jsonFiles.length} JSON mask files`);

  const index: Record<string, IndexEntry> = {};
  let totalJsonSize = 0;
  let totalMsgpackSize = 0;

  for (const file of jsonFiles) {
    const relativePath = path.relative(MASKS_DIR, file);
    const parts = relativePath.split(path.sep);
    const category = parts[0] ?? 'unknown';
    const variant = path.basename(file, '.json');

    const jsonContent = fs.readFileSync(file, 'utf-8');
    totalJsonSize += Buffer.byteLength(jsonContent);

    let data: Record<string, unknown>;
    try {
      data = JSON.parse(jsonContent);
    } catch {
      console.warn(`  Skipping invalid JSON: ${file}`);
      continue;
    }

    const pixelSource = (data['pixels'] ?? data['data'] ?? []) as number[];
    const pixels = new Uint8Array(pixelSource);

    const meta: MaskMeta = {
      category,
      variant,
      width: (data['width'] as number) ?? (data['meta'] as Record<string, number>)?.['width'] ?? 32,
      height: (data['height'] as number) ?? (data['meta'] as Record<string, number>)?.['height'] ?? 32,
    };

    const encoded = encode({ meta, pixels });
    totalMsgpackSize += encoded.length;

    const outDir = path.join(OUTPUT_DIR, category);
    fs.mkdirSync(outDir, { recursive: true });
    fs.writeFileSync(path.join(outDir, `${variant}.msgpack`), encoded);

    if (!index[category]) {
      index[category] = { variants: [], count: 0, totalSize: 0 };
    }
    const entry = index[category]!;
    entry.variants.push(variant);
    entry.count++;
    entry.totalSize += encoded.length;
  }

  const indexEncoded = encode(index);
  fs.mkdirSync(OUTPUT_DIR, { recursive: true });
  fs.writeFileSync(path.join(OUTPUT_DIR, 'index.msgpack'), indexEncoded);

  const reduction = totalJsonSize > 0 ? ((1 - totalMsgpackSize / totalJsonSize) * 100).toFixed(1) : '0';
  console.log(`\nConversion complete:`);
  console.log(`  JSON total:     ${(totalJsonSize / 1024 / 1024).toFixed(1)} MB`);
  console.log(`  MsgPack total:  ${(totalMsgpackSize / 1024 / 1024).toFixed(1)} MB`);
  console.log(`  Reduction:      ${reduction}%`);
  console.log(`  Categories:     ${Object.keys(index).length}`);
  console.log(`  Index size:     ${(indexEncoded.length / 1024).toFixed(1)} KB`);
}

convert();
