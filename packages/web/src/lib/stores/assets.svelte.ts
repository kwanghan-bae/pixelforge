// packages/web/src/lib/stores/assets.svelte.ts

export type AssetType = 'characters' | 'tilesets' | 'objects' | 'ui' | 'icons' | 'backgrounds' | 'effects' | 'fonts';

export const ASSET_TYPES: AssetType[] = ['characters', 'tilesets', 'objects', 'ui', 'icons', 'backgrounds', 'effects', 'fonts'];

export interface AssetEntry {
  id: string;
  file: string;
  license: string;
  author: string;
  source: string;
  sourceUrl: string;
  tags: string[];
  w: number;
  h: number;
  type: AssetType; // added at load time
}

export class AssetStore {
  // All loaded assets by type
  private allAssets = $state<Record<string, AssetEntry[]>>({});

  // UI state
  activeType = $state<AssetType>('characters');
  activeTags = $state<string[]>([]);
  searchQuery = $state('');
  visibleCount = $state(40); // how many to show
  loading = $state(false);
  ready = $state(false);

  // Filtered view
  get filtered(): AssetEntry[] {
    const pool = this.allAssets[this.activeType] ?? [];
    let result = pool;

    if (this.activeTags.length > 0) {
      result = result.filter(a => this.activeTags.every(t => a.tags.includes(t)));
    }
    if (this.searchQuery) {
      const q = this.searchQuery.toLowerCase();
      result = result.filter(a =>
        a.tags.some(t => t.includes(q)) || a.id.includes(q) || a.author.toLowerCase().includes(q)
      );
    }
    return result;
  }

  get visible(): AssetEntry[] {
    return this.filtered.slice(0, this.visibleCount);
  }

  get totalForType(): number {
    return this.filtered.length;
  }

  get allTags(): string[] {
    const pool = this.allAssets[this.activeType] ?? [];
    const tagSet = new Set<string>();
    for (const a of pool) {
      for (const t of a.tags) tagSet.add(t);
    }
    return [...tagSet].sort();
  }

  countForType(type: AssetType): number {
    return (this.allAssets[type] ?? []).length;
  }

  setType(type: AssetType) {
    this.activeType = type;
    this.visibleCount = 40;
    this.activeTags = [];
  }

  toggleTag(tag: string) {
    if (this.activeTags.includes(tag)) {
      this.activeTags = this.activeTags.filter(t => t !== tag);
    } else {
      this.activeTags = [...this.activeTags, tag];
    }
    this.visibleCount = 40;
  }

  setSearch(q: string) {
    this.searchQuery = q;
    this.visibleCount = 40;
  }

  loadMore() {
    this.visibleCount += 60;
  }

  // Progressive loading
  async init() {
    this.loading = true;
    // Load active type first (fast)
    await this.loadType(this.activeType);
    this.ready = true;
    this.loading = false;
    // Background: load all other types
    for (const type of ASSET_TYPES) {
      if (type !== this.activeType) {
        this.loadType(type); // no await — background
      }
    }
  }

  private async loadType(type: AssetType) {
    try {
      const res = await fetch(`/assets/${type}/index.json`);
      if (!res.ok) return;
      const entries = (await res.json()) as Omit<AssetEntry, 'type'>[];
      this.allAssets = {
        ...this.allAssets,
        [type]: entries.map(e => ({ ...e, type })),
      };
    } catch { /* category not collected yet */ }
  }
}
