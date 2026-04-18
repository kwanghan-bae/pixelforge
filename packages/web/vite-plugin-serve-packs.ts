// packages/web/vite-plugin-serve-packs.ts
//
// Dev-only Vite plugin: serve /assets/packs/* from the repo-root
// /data/packs/ directory so the web app can load pack sprites without
// them living inside static/ (which would explode dev and build cost).
//
// In production build, this plugin is a no-op — adapter-static does not
// process packs at all. Prod deployments use VITE_ASSET_BASE_URL to
// point at a remote (e.g. Cloudflare R2) sync.

import fs from 'fs';
import path from 'path';
import type { Plugin } from 'vite';

const MIME: Record<string, string> = {
  '.png': 'image/png',
  '.jpg': 'image/jpeg',
  '.jpeg': 'image/jpeg',
  '.gif': 'image/gif',
  '.json': 'application/json; charset=utf-8',
};

export function servePacks(packsDirAbs: string): Plugin {
  return {
    name: 'serve-packs-from-data-dir',
    apply: 'serve',
    configureServer(server) {
      server.middlewares.use((req, res, next) => {
        if (!req.url) return next();
        // Match /assets/packs/...
        const prefix = '/assets/packs/';
        const idx = req.url.indexOf(prefix);
        if (idx === -1) return next();

        // Strip any query string and decode.
        const rel = decodeURIComponent(req.url.slice(idx + prefix.length).split('?')[0]!);
        // Basic path-traversal guard: no .. segments, no absolute paths.
        if (rel.includes('..') || rel.startsWith('/')) {
          res.statusCode = 400;
          return res.end('bad path');
        }

        const abs = path.join(packsDirAbs, rel);
        fs.stat(abs, (err, stat) => {
          if (err || !stat.isFile()) { res.statusCode = 404; return res.end('not found'); }
          const ext = path.extname(abs).toLowerCase();
          res.setHeader('Content-Type', MIME[ext] ?? 'application/octet-stream');
          res.setHeader('Content-Length', String(stat.size));
          // Dev-only: weak cache so file updates are visible without manual reload.
          res.setHeader('Cache-Control', 'no-cache');
          fs.createReadStream(abs).pipe(res);
        });
      });
    },
  };
}
