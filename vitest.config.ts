import { defineConfig } from 'vitest/config';
import { resolve } from 'path';

export default defineConfig({
  resolve: {
    alias: {
      '@pixelforge/core/testing': resolve(__dirname, 'packages/core/src/testing/index.ts'),
      '@pixelforge/core': resolve(__dirname, 'packages/core/src/index.ts'),
      '@pixelforge/generators': resolve(__dirname, 'packages/generators/src/index.ts'),
    },
  },
  test: {
    include: ['tests/integration/**/*.test.ts', 'tools/**/*.test.ts'],
  },
});
