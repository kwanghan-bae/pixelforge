// packages/web/vite.config.ts
import { sveltekit } from '@sveltejs/kit/vite';
import { defineConfig } from 'vite';

export default defineConfig({
  plugins: [sveltekit()],
  server: {
    watch: {
      // 1.8 GB / 364 k-file pack tree must not enter Vite's watcher or chokidar
      // spends 15+ seconds just traversing it on dev startup.
      ignored: [
        '**/static/assets/packs/**',
        '**/data/packs/**',
      ],
    },
  },
  build: {
    rollupOptions: {
      // @pixelforge/rust-core is an optional WASM/NAPI peer dep — not installed in browser builds
      external: ['@pixelforge/rust-core', '@pixelforge/rust-core/wasm'],
    },
  },
});
