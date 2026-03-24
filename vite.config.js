import { defineConfig } from 'vite';

export default defineConfig({
  test: {
    environment: 'jsdom',
    globals: true,
    coverage: {
      provider: 'v8',
      reporter: ['text', 'json', 'html', 'lcov', 'clover', 'json-summary'],
      include: ['src/core/Layer.js', 'src/core/HexCodec.js', 'src/core/AssetRegistry.js', 'src/core/MaskManager.js', 'src/core/PaletteManager.js', 'src/generators/WeaponGenerator.js', 'src/generators/TerrainGenerator.js', 'src/utils/RNG.js', 'src/utils/Perlin.js'],
    },
  },
});
