// packages/web/vite.config.ts
import { sveltekit } from '@sveltejs/kit/vite';
import { defineConfig } from 'vite';

export default defineConfig({
  plugins: [sveltekit()],
  build: {
    rollupOptions: {
      // @pixelforge/rust-core is an optional WASM/NAPI peer dep — not installed in browser builds
      external: ['@pixelforge/rust-core', '@pixelforge/rust-core/wasm'],
    },
  },
});
