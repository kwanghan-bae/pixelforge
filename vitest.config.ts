import { defineConfig } from 'vitest/config';
import { resolve } from 'path';

export default defineConfig({
  resolve: {
    alias: {
      '@unipixel/core/testing': resolve(__dirname, 'packages/core/dist/testing/index.js'),
      '@unipixel/core': resolve(__dirname, 'packages/core/dist/index.js'),
      '@unipixel/generators': resolve(__dirname, 'packages/generators/dist/index.js'),
    },
  },
  test: {
    include: ['tests/integration/**/*.test.ts', 'tools/**/*.test.ts'],
  },
});
