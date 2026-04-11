// packages/web/src/lib/stores/explore.svelte.ts
import type { IGenerator } from '@pixelforge/core';

export interface AssetEntry {
  id: string;
  category: string;
  seed: number;
  params: Record<string, unknown>;
  thumbnail: string; // data URL
  generator: IGenerator | null;
  // Catalog fields:
  isCatalog?: boolean;
  license?: string;
  author?: string;
  sourceUrl?: string;
  title?: string;
}

export class ExploreStore {
  assets = $state<AssetEntry[]>([]);
  activeCategory = $state<string>('all');
  activeSize = $state<number>(32);
  isLoading = $state(false);
  searchQuery = $state('');

  get filtered(): AssetEntry[] {
    let result = this.assets;
    if (this.activeCategory !== 'all') {
      result = result.filter(a => a.category === this.activeCategory);
    }
    if (this.searchQuery) {
      const q = this.searchQuery.toLowerCase();
      result = result.filter(a => a.category.includes(q) || a.id.includes(q));
    }
    return result;
  }

  setCategory(cat: string) { this.activeCategory = cat; }
  setSize(size: number) { this.activeSize = size; }
  setSearch(q: string) { this.searchQuery = q; }

  addAssets(entries: AssetEntry[]) {
    this.assets = [...this.assets, ...entries];
  }

  clear() { this.assets = []; }
}
