import fs from 'fs';
import path from 'path';
import { fileURLToPath } from 'url';

const __filename = fileURLToPath(import.meta.url);
const __dirname = path.dirname(__filename);

const masksDir = path.join(__dirname, '..', 'src', 'data', 'masks');
const outPath = path.join(__dirname, '..', 'public', 'mask_manifest.json');

const manifest = [];

function scanDir(dir) {
    const files = fs.readdirSync(dir);
    for (const file of files) {
        const fullPath = path.join(dir, file);
        if (fs.statSync(fullPath).isDirectory()) {
            scanDir(fullPath);
        } else if (file.endsWith('.json')) {
            const relativePath = path.relative(masksDir, fullPath).replace(/\\/g, '/');
            
            // Generate ID
            const id = relativePath.replace(/\.json$/i, '').replace(/\//g, '.');
            const data = JSON.parse(fs.readFileSync(fullPath, 'utf-8'));
            
            const parts = id.split('.');
            let tags = {
                category: parts[0],
                type: parts[1],
                region: data?.meta?.region || 'common',
                style: data?.meta?.style || 'standard'
            };

            manifest.push({
                path: relativePath,
                tags: tags
            });
        }
    }
}

scanDir(masksDir);
fs.writeFileSync(outPath, JSON.stringify(manifest, null, 2));
console.log(`Wrote ${manifest.length} masks to ${outPath}`);
