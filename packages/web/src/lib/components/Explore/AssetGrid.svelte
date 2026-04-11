<!-- packages/web/src/lib/components/Explore/AssetGrid.svelte -->
<script lang="ts">
  import { getContext, onMount } from 'svelte';
  import type { ExploreStore, AssetEntry } from '$lib/stores/explore.svelte.js';
  import type { GeneratorStore } from '$lib/stores/generator.svelte.js';
  import { RNG } from '@pixelforge/core';
  import { BrowserRenderContext } from '$lib/engine/BrowserRenderContext.js';
  import AssetCard from './AssetCard.svelte';

  const explore = getContext<ExploreStore>('exploreStore');
  const genStore = getContext<GeneratorStore>('generatorStore');

  let generating = $state(false);

  async function generateBatch(count = 60) {
    if (generating) return;
    generating = true;
    const generators = genStore.registry.getAll();
    const entries: AssetEntry[] = [];

    for (let i = 0; i < count; i++) {
      const gen = generators[i % generators.length]!;
      const seed = Math.floor(Math.random() * 99999) + 1;
      const canvas = document.createElement('canvas');
      const size = explore.activeSize;
      const ctx = new BrowserRenderContext(canvas, size, size, genStore.palette);
      const params = Object.fromEntries(
        Object.entries(gen.getSchema()).map(([k, v]) => [k, v.value]),
      );
      params['seed'] = seed;
      try {
        await gen.generate(ctx, new RNG(seed), params);
      } catch { /* skip failures */ }
      entries.push({
        id: `${gen.meta.category.toLowerCase()}-${seed}`,
        category: gen.meta.category.toLowerCase(),
        seed,
        params,
        thumbnail: canvas.toDataURL('image/png'),
        generator: gen,
      });
    }

    explore.addAssets(entries);
    generating = false;
  }

  async function loadCatalog() {
    const categories = ['weapon','character','creature','building','terrain','nature',
      'armor','item','vfx','ui','equipment','props'];
    for (const cat of categories) {
      try {
        const res = await fetch(`/catalog/${cat}.json`);
        if (!res.ok) continue;
        const entries = await res.json() as Array<{
          id: string; category: string; thumbnail: string;
          license: string; author: string; sourceUrl: string; title: string;
        }>;
        const assetEntries = entries.slice(0, 20).map(e => ({
          id: e.id,
          category: e.category,
          seed: 0,
          params: {},
          thumbnail: e.thumbnail,
          generator: null,
          isCatalog: true as const,
          license: e.license,
          author: e.author,
          sourceUrl: e.sourceUrl,
          title: e.title,
        }));
        explore.addAssets(assetEntries);
      } catch { /* no catalog for this category */ }
    }
  }

  onMount(() => {
    // Load catalog assets first, then wait for template manifest to load
    loadCatalog();
    const check = setInterval(() => {
      if (genStore.ready) {
        clearInterval(check);
        generateBatch(120);
      }
    }, 100);
  });
</script>

<div class="grid">
  {#each explore.filtered as asset (asset.id)}
    <AssetCard {asset} />
  {/each}
</div>

{#if explore.filtered.length > 0}
  <div class="load-more">
    <button class="btn-accent" onclick={() => generateBatch(24)} disabled={generating}>
      {generating ? 'Generating...' : 'Load More'}
    </button>
  </div>
{/if}

<style>
  .grid {
    display: grid;
    grid-template-columns: repeat(auto-fill, minmax(140px, 1fr));
    gap: 8px;
    padding: 8px 24px 24px;
  }
  @media (min-width: 768px) {
    .grid { grid-template-columns: repeat(auto-fill, minmax(160px, 1fr)); gap: 10px; padding: 8px 32px 32px; }
  }
  .load-more { text-align: center; padding: 16px 0 32px; }
</style>
