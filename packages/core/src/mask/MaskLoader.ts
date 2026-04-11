import { BinaryCodec } from '../data/BinaryCodec.js';
import type { MaskFile, MaskIndex } from '../types/mask.js';

export interface MaskFetcher {
  fetchIndex(): Promise<MaskIndex>;
  fetchMask(category: string, variant: string): Promise<Uint8Array>;
}

export interface MaskLoaderConfig {
  fetcher: MaskFetcher;
  maxCacheMB?: number;
}

export class MaskLoader {
  private cache = new Map<string, MaskFile>();
  private index: MaskIndex = {};
  private fetcher: MaskFetcher;
  private maxCacheBytes: number;

  constructor(config: MaskLoaderConfig) {
    this.fetcher = config.fetcher;
    this.maxCacheBytes = (config.maxCacheMB ?? 50) * 1024 * 1024;
  }

  async init(): Promise<void> {
    this.index = await this.fetcher.fetchIndex();
  }

  getCategories(): string[] {
    return Object.keys(this.index);
  }

  getVariants(category: string): string[] {
    return this.index[category]?.variants ?? [];
  }

  async getMask(category: string, variant: string): Promise<MaskFile> {
    const key = `${category}/${variant}`;
    const cached = this.cache.get(key);
    if (cached) return cached;

    const buf = await this.fetcher.fetchMask(category, variant);
    const mask = BinaryCodec.decode(buf);
    this.cache.set(key, mask);
    this.evictIfNeeded();
    return mask;
  }

  async preloadCategory(category: string): Promise<void> {
    const variants = this.getVariants(category);
    await Promise.all(variants.map((v) => this.getMask(category, v)));
  }

  private evictIfNeeded(): void {
    while (this.estimateCacheSize() > this.maxCacheBytes && this.cache.size > 1) {
      const oldest = this.cache.keys().next().value;
      if (oldest) this.cache.delete(oldest);
    }
  }

  private estimateCacheSize(): number {
    let total = 0;
    for (const mask of this.cache.values()) {
      total += mask.pixels.byteLength + 200;
    }
    return total;
  }
}
