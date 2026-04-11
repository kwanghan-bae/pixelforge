// packages/web/vite.config.ts
import { sveltekit } from '@sveltejs/kit/vite';
import { defineConfig } from 'vite';

export default defineConfig({
  plugins: [sveltekit()],
  build: {
    rollupOptions: {
      // @unipixel/rust-core is an optional WASM/NAPI peer dep — not installed in browser builds
      external: ['@unipixel/rust-core', '@unipixel/rust-core/wasm'],
    },
  },
});
