<!-- packages/web/src/lib/components/Gallery/AssetGrid.svelte -->
<script lang="ts">
  import { getContext } from 'svelte';
  import { RNG } from '@unipixel/core';
  import { BrowserRenderContext } from '$lib/engine/BrowserRenderContext.js';
  import type { GeneratorStore } from '$lib/stores/generator.svelte.js';

  const generatorStore = getContext<GeneratorStore>('generatorStore');

  let { count = 12, size = 64 }: {
    count?: number;
    size?: number;
  } = $props();

  let items = $state<string[]>([]);
  let generating = $state(false);

  export async function generateBatch() {
    if (!generatorStore.current) return;
    generating = true;
    items = [];
    const newItems: string[] = [];

    for (let i = 0; i < count; i++) {
      const offscreen = document.createElement('canvas');
      const ctx = new BrowserRenderContext(offscreen, size, size, generatorStore.palette);
      const seed = Math.floor(Math.random() * 99999) + 1;
      await generatorStore.current.generate(ctx, new RNG(seed), { seed });
      newItems.push(offscreen.toDataURL('image/png'));
    }

    items = newItems;
    generating = false;
  }
</script>

<div class="gallery">
  <div class="gallery-header">
    <h3>Batch Gallery</h3>
    <button onclick={generateBatch} disabled={generating || !generatorStore.current}>
      {generating ? 'Generating...' : `Generate ${count}`}
    </button>
  </div>

  {#if items.length > 0}
    <div class="grid">
      {#each items as src, i}
        <img {src} alt="asset-{i}" style="image-rendering: pixelated; width: {size * 3}px; height: {size * 3}px;" />
      {/each}
    </div>
  {/if}
</div>

<style>
  .gallery { padding: 12px; }
  .gallery-header {
    display: flex;
    justify-content: space-between;
    align-items: center;
    margin-bottom: 8px;
  }
  h3 { font-size: 14px; color: var(--text-secondary); }
  .grid {
    display: grid;
    grid-template-columns: repeat(auto-fill, minmax(120px, 1fr));
    gap: 8px;
  }
  .grid img {
    background: var(--canvas-bg);
    border: 1px solid var(--border);
    border-radius: 4px;
  }
</style>
