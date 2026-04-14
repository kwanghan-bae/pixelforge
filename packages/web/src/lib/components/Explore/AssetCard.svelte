<!-- packages/web/src/lib/components/Explore/AssetCard.svelte -->
<script lang="ts">
  import type { AssetEntry } from '$lib/stores/assets.svelte.js';

  let { asset }: { asset: AssetEntry } = $props();

  function downloadPng(e: MouseEvent) {
    e.stopPropagation();
    const a = document.createElement('a');
    a.href = `/assets/${asset.type}/${asset.file}`;
    a.download = asset.file;
    a.click();
  }

  function handleCardClick() {
    const a = document.createElement('a');
    a.href = `/assets/${asset.type}/${asset.file}`;
    a.download = asset.file;
    a.click();
  }
</script>

<div
  class="card"
  onclick={handleCardClick}
  role="button"
  tabindex="0"
  onkeydown={(e) => e.key === 'Enter' && handleCardClick()}
  title="{asset.id} · by {asset.author}"
>
  <img
    src="/assets/{asset.type}/{asset.file}"
    alt="{asset.id}"
    loading="lazy"
    style="image-rendering: pixelated;"
  />
  <div class="badge">
    <span class="license">{asset.license === 'CC0' ? 'CC0' : 'CC-BY'}</span>
  </div>
  <div class="overlay">
    <div class="actions">
      <button class="btn-accent" style="font-size:11px;padding:4px 10px;" onclick={downloadPng}>↓ PNG</button>
    </div>
    <div class="meta">{asset.author}</div>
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
