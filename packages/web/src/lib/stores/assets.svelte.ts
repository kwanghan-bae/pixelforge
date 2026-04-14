// packages/web/src/lib/stores/assets.svelte.ts

import { assetUrl } from '$lib/config.js';

export type AssetType = 'characters' | 'tilesets' | 'objects' | 'ui' | 'icons' | 'backgrounds' | 'effects' | 'fonts';
export const ASSET_TYPES: AssetType[] = ['characters', 'tilesets', 'objects', 'ui', 'icons', 'backgrounds', 'effects', 'fonts'];

export interface PackFile {
  name: string;
  w: number;
  h: number;
}

export interface PackEntry {
  id: string;
  title: string;
  author: string;
  license: string;
  sourceUrl: string;
  sourceName: string;
  collectedAt: string;
  preview: string;
  files: PackFile[];
  fileCount: number;
  tags: string[];
  type: string;
  sprites: Array<{ filename: string; w: number; h: number }>;
}

export class AssetStore {
  private allPacks = $state<Record<string, PackEntry[]>>({});

  activeType = $state<AssetType>('characters');
  activeTags = $state<string[]>([]);
  searchQuery = $state('');
  visibleCount = $state(30);
  loading = $state(false);
  ready = $state(false);

  // Selected pack for detail overlay
  selectedPack = $state<PackEntry | null>(null);

  get filtered(): PackEntry[] {
    const pool = this.allPacks[this.activeType] ?? [];
    let result = pool;
    if (this.activeTags.length > 0) {
      result = result.filter(p => this.activeTags.every(t => p.tags.includes(t)));
    }
    if (this.searchQuery) {
      const q = this.searchQuery.toLowerCase();
      result = result.filter(p =>
        p.title.toLowerCase().includes(q) ||
        p.author.toLowerCase().includes(q) ||
        p.tags.some(t => t.includes(q))
      );
    }
    return result;
  }

  get visible(): PackEntry[] {
    return this.filtered.slice(0, this.visibleCount);
  }

  get totalForType(): number {
    return this.filtered.length;
  }

  get allTags(): string[] {
    const pool = this.allPacks[this.activeType] ?? [];
    const tagSet = new Set<string>();
    for (const p of pool) for (const t of p.tags) tagSet.add(t);
    return [...tagSet].sort();
  }

  countForType(type: AssetType): number {
    return (this.allPacks[type] ?? []).length;
  }

  setType(type: AssetType) { this.activeType = type; this.visibleCount = 30; this.activeTags = []; }
  toggleTag(tag: string) {
    this.activeTags = this.activeTags.includes(tag)
      ? this.activeTags.filter(t => t !== tag)
      : [...this.activeTags, tag];
    this.visibleCount = 30;
  }
  setSearch(q: string) { this.searchQuery = q; this.visibleCount = 30; }
  loadMore() { this.visibleCount += 30; }
  selectPack(pack: PackEntry) { this.selectedPack = pack; }
  closePack() { this.selectedPack = null; }

  async init() {
    this.loading = true;
    await this.loadType(this.activeType);
    this.ready = true;
    this.loading = false;
    for (const type of ASSET_TYPES) {
      if (type !== this.activeType) this.loadType(type);
    }
  }

  private async loadType(type: AssetType) {
    try {
      const res = await fetch(assetUrl(`index/${type}.json`));
      if (!res.ok) return;
      const raw = (await res.json()) as PackEntry[];
      const packs = raw.map(p => ({
        ...p,
        preview: p.preview.startsWith('/assets/') ? assetUrl(p.preview.slice('/assets/'.length)) : p.preview,
        sprites: p.sprites ?? []
      }));
      this.allPacks = { ...this.allPacks, [type]: packs };
    } catch { /* not collected yet */ }
  }
}
