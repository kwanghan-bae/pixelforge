import { describe, it, expect, vi, beforeEach } from 'vitest';
import { MaskLoader } from './MaskLoader.js';
import { BinaryCodec } from '../data/BinaryCodec.js';
import type { MaskFile, MaskIndex } from '../types/mask.js';

const testMask: MaskFile = {
  meta: { category: 'terrain', variant: 'grass_01', width: 4, height: 4 },
  pixels: new Uint8Array(16).fill(1),
};

const testIndex: MaskIndex = {
  terrain: { variants: ['grass_01', 'dirt_01'], count: 2, totalSize: 1000 },
  building: { variants: ['house_01'], count: 1, totalSize: 500 },
};

function createMockFetcher() {
  const encoded = BinaryCodec.encode(testMask);
  return {
    fetchIndex: vi.fn().mockResolvedValue(testIndex),
    fetchMask: vi.fn().mockResolvedValue(encoded),
  };
}

describe('MaskLoader', () => {
  let loader: MaskLoader;
  let fetcher: ReturnType<typeof createMockFetcher>;

  beforeEach(async () => {
    fetcher = createMockFetcher();
    loader = new MaskLoader({ fetcher, maxCacheMB: 1 });
    await loader.init();
  });

  it('loads index on init', () => {
    expect(fetcher.fetchIndex).toHaveBeenCalledOnce();
  });

  it('returns categories from index', () => {
    expect(loader.getCategories()).toEqual(['terrain', 'building']);
  });

  it('returns variants for a category', () => {
    expect(loader.getVariants('terrain')).toEqual(['grass_01', 'dirt_01']);
  });

  it('loads a mask on demand', async () => {
    const mask = await loader.getMask('terrain', 'grass_01');
    expect(mask.meta.category).toBe('terrain');
    expect(mask.pixels.length).toBe(16);
    expect(fetcher.fetchMask).toHaveBeenCalledWith('terrain', 'grass_01');
  });

  it('caches loaded masks', async () => {
    await loader.getMask('terrain', 'grass_01');
    await loader.getMask('terrain', 'grass_01');
    expect(fetcher.fetchMask).toHaveBeenCalledTimes(1);
  });

  it('preloads an entire category', async () => {
    await loader.preloadCategory('terrain');
    expect(fetcher.fetchMask).toHaveBeenCalledTimes(2);
  });
});
