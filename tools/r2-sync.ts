// tools/r2-sync.ts
import { execSync } from 'child_process';
import fs from 'fs';
import path from 'path';

const ASSETS_DIR = path.resolve('packages/web/static/assets');
const BUCKET = 'pixelforge-assets';
const DRY_RUN = process.argv.includes('--dry-run');

function getAllFiles(dir: string, base: string = ''): string[] {
  const entries = fs.readdirSync(dir, { withFileTypes: true });
  const files: string[] = [];
  for (const entry of entries) {
    const rel = path.join(base, entry.name);
    if (entry.isDirectory()) {
      files.push(...getAllFiles(path.join(dir, entry.name), rel));
    } else {
      files.push(rel);
    }
  }
  return files;
}

function getContentType(file: string): string {
  if (file.endsWith('.png')) return 'image/png';
  if (file.endsWith('.jpg') || file.endsWith('.jpeg')) return 'image/jpeg';
  if (file.endsWith('.json')) return 'application/json';
  return 'application/octet-stream';
}

async function main() {
  if (!fs.existsSync(ASSETS_DIR)) {
    console.error(`Assets directory not found: ${ASSETS_DIR}`);
    process.exit(1);
  }

  const files = getAllFiles(ASSETS_DIR);
  const syncable = files.filter(f =>
    f.endsWith('.png') || f.endsWith('.jpg') || f.endsWith('.json')
  );
  console.log(`Found ${syncable.length} files to sync`);

  let uploaded = 0;
  let failed = 0;

  for (const file of syncable) {
    const localPath = path.join(ASSETS_DIR, file);
    const r2Key = file;

    if (DRY_RUN) {
      console.log(`[DRY RUN] Would upload: ${r2Key}`);
      uploaded++;
      continue;
    }

    try {
      execSync(
        `npx wrangler r2 object put "${BUCKET}/${r2Key}" --file="${localPath}" --content-type="${getContentType(file)}"`,
        { stdio: 'pipe' }
      );
      uploaded++;
      if (uploaded % 50 === 0) {
        console.log(`  Uploaded ${uploaded}/${syncable.length}...`);
      }
    } catch (err) {
      console.error(`  Failed to upload ${r2Key}: ${err}`);
      failed++;
    }
  }

  console.log(`\nDone: ${uploaded} uploaded, ${failed} failed`);
}

main().catch(console.error);
