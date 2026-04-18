// tools/r2-sync.ts
//
// After the /data/packs relocation (2026-04-18), assets live in two
// places: the small index JSONs still inside the web package, and the
// bulk pack tree under /data/packs at the repo root. Upload both into
// distinct remote prefixes (index/..., packs/...) so the web app's
// assetUrl() calls land at the right R2 paths.
import { execSync } from 'child_process';
import fs from 'fs';
import path from 'path';

const INDEX_DIR = path.resolve('packages/web/static/assets/index');
const PACKS_DIR = path.resolve('data/packs');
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

interface SyncEntry {
  localPath: string;
  remoteKey: string;
}

async function main() {
  if (!fs.existsSync(INDEX_DIR)) {
    console.error(`Index directory not found: ${INDEX_DIR}`);
    process.exit(1);
  }
  if (!fs.existsSync(PACKS_DIR)) {
    console.error(`Packs directory not found: ${PACKS_DIR}`);
    process.exit(1);
  }

  // Collect index/*.json under remote key "index/..."
  const indexFiles: SyncEntry[] = getAllFiles(INDEX_DIR).map(rel => ({
    localPath: path.join(INDEX_DIR, rel),
    remoteKey: `index/${rel}`,
  }));
  // Collect pack tree under remote key "packs/..."
  const packFiles: SyncEntry[] = getAllFiles(PACKS_DIR).map(rel => ({
    localPath: path.join(PACKS_DIR, rel),
    remoteKey: `packs/${rel}`,
  }));

  const all = [...indexFiles, ...packFiles].filter(e =>
    e.remoteKey.endsWith('.png') || e.remoteKey.endsWith('.jpg') || e.remoteKey.endsWith('.json')
  );

  console.log(`Sync plan: ${indexFiles.length} from index/, ${packFiles.length} from data/packs/ → r2://${BUCKET}/`);
  console.log(`Syncable (png/jpg/json only): ${all.length}`);

  let uploaded = 0;
  let failed = 0;

  for (const entry of all) {
    if (DRY_RUN) {
      if (uploaded < 10 || uploaded % 1000 === 0) {
        console.log(`[DRY RUN] Would upload: ${entry.remoteKey}`);
      }
      uploaded++;
      continue;
    }

    try {
      execSync(
        `npx wrangler r2 object put "${BUCKET}/${entry.remoteKey}" --file="${entry.localPath}" --content-type="${getContentType(entry.remoteKey)}"`,
        { stdio: 'pipe' },
      );
      uploaded++;
      if (uploaded % 50 === 0) {
        console.log(`  Uploaded ${uploaded}/${all.length}...`);
      }
    } catch (err) {
      console.error(`  Failed to upload ${entry.remoteKey}: ${err}`);
      failed++;
    }
  }

  if (DRY_RUN) {
    console.log(`\n[DRY RUN] Done: ${uploaded} would upload, ${failed} failed`);
  } else {
    console.log(`\nDone: ${uploaded} uploaded, ${failed} failed`);
  }
}

main().catch(console.error);
