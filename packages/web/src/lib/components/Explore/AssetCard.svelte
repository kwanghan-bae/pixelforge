<!-- packages/web/src/lib/components/Explore/AssetCard.svelte -->
<script lang="ts">
  import { getContext } from 'svelte';
  import type { StudioStore } from '$lib/stores/studio.svelte.js';
  import type { AssetEntry } from '$lib/stores/explore.svelte.js';

  const studio = getContext<StudioStore>('studioStore');
  let { asset }: { asset: AssetEntry } = $props();

  function openStudio() {
    if (!asset.generator) return;
    studio.open({ id: asset.id, category: asset.category, seed: asset.seed, generator: asset.generator });
  }

  function downloadPng(e: MouseEvent) {
    e.stopPropagation();
    const a = document.createElement('a');
    a.href = asset.thumbnail;
    a.download = asset.isCatalog
      ? `${asset.title ?? asset.category}.png`
      : `${asset.category}-${asset.seed}.png`;
    a.click();
  }

  function handleCardClick() {
    if (asset.isCatalog) {
      const a = document.createElement('a');
      a.href = asset.thumbnail;
      a.download = `${asset.title ?? asset.category}.png`;
      a.click();
    } else {
      openStudio();
    }
  }

  function editAsset(e: MouseEvent) {
    e.stopPropagation();
    openStudio();
  }
</script>

<div
  class="card"
  onclick={handleCardClick}
  role="button"
  tabindex="0"
  onkeydown={(e) => e.key === 'Enter' && handleCardClick()}
>
  <img src={asset.thumbnail} alt="{asset.category}-{asset.seed}" style="image-rendering: pixelated;" />
  {#if asset.isCatalog && asset.license}
    <div class="badge">
      <span class="license">{asset.license === 'CC0' ? 'CC0' : 'CC-BY'}</span>
    </div>
  {/if}
  <div class="overlay">
    <div class="actions">
      <button class="btn-accent" style="font-size:11px;padding:4px 10px;" onclick={downloadPng}>↓ PNG</button>
      {#if !asset.isCatalog}
        <button style="font-size:11px;padding:4px 10px;" onclick={editAsset}>✦ Edit</button>
      {/if}
    </div>
    <div class="meta">
      {#if asset.isCatalog}
        {asset.title ?? asset.category} · by {asset.author}
      {:else}
        {asset.category} · #{asset.seed}
      {/if}
    </div>
  </div>
</div>

<style>
  .card {
    position: relative;
    aspect-ratio: 1;
    border-radius: var(--radius-md);
    overflow: hidden;
    cursor: pointer;
    background: #0d0d1a;
    border: 1px solid rgba(255, 255, 255, 0.04);
    transition: transform var(--transition-fast), box-shadow var(--transition-fast);
  }
  .card:hover {
    transform: scale(1.03);
    box-shadow: 0 0 20px rgba(233, 69, 96, 0.15);
    border-color: rgba(233, 69, 96, 0.2);
  }
  .card img {
    width: 100%;
    height: 100%;
    object-fit: contain;
    display: block;
    padding: 8px;
  }
  .overlay {
    position: absolute;
    inset: 0;
    background: rgba(0, 0, 0, 0.7);
    backdrop-filter: blur(4px);
    display: flex;
    flex-direction: column;
    align-items: center;
    justify-content: center;
    gap: 8px;
    opacity: 0;
    transition: opacity var(--transition-fast);
  }
  .card:hover .overlay { opacity: 1; }
  .actions { display: flex; gap: 6px; }
  .meta { font-size: 10px; color: var(--text-muted); }
  .badge {
    position: absolute;
    bottom: 4px;
    right: 4px;
    z-index: 2;
  }
  .license {
    font-size: 8px;
    padding: 1px 4px;
    border-radius: 3px;
    background: rgba(0,0,0,0.7);
    color: #aaa;
  }
</style>
