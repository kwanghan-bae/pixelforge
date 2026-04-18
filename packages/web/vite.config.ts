// packages/web/vite.config.ts
import { sveltekit } from '@sveltejs/kit/vite';
import { defineConfig } from 'vite';
import path from 'path';
import { fileURLToPath } from 'url';
import { servePacks } from './vite-plugin-serve-packs.js';

// Repo root is two levels up from this file (packages/web/ → repo).
const __dirname = path.dirname(fileURLToPath(import.meta.url));
const REPO_ROOT = path.resolve(__dirname, '..', '..');
const DATA_PACKS = path.join(REPO_ROOT, 'data', 'packs');

export default defineConfig({
  plugins: [sveltekit(), servePacks(DATA_PACKS)],
  server: {
    watch: {
      ignored: [
        '**/static/assets/packs/**', // legacy path — kept for safety even though empty now
        '**/data/packs/**',
      ],
    },
  },
  build: {
    rollupOptions: {
      external: ['@pixelforge/rust-core', '@pixelforge/rust-core/wasm'],
    },
  },
});
