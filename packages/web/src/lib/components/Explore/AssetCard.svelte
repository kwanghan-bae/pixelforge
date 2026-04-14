<!-- packages/web/src/lib/components/Explore/AssetCard.svelte -->
<script lang="ts">
  import { getContext } from 'svelte';
  import type { AssetStore, PackEntry } from '$lib/stores/assets.svelte.js';
  import { t } from '$lib/i18n/index.svelte.js';

  let { pack }: { pack: PackEntry } = $props();

  const store = getContext<AssetStore>('assetStore');

  function handleClick() {
    store.selectPack(pack);
  }
</script>

<div
  class="card"
  onclick={handleClick}
  role="button"
  tabindex="0"
  onkeydown={(e) => e.key === 'Enter' && handleClick()}
  title="{pack.title} · by {pack.author}"
>
  <img
    src={pack.preview}
    alt={pack.title}
    loading="lazy"
    style="image-rendering: pixelated; object-fit: contain;"
  />
  <div class="info">
    <div class="title">{pack.title}</div>
    <div class="meta">
      <span class="license">{pack.license}</span>
      <span class="sep">·</span>
      <span class="author">{pack.author}</span>
      <span class="sep">·</span>
      <span class="count">{t('card.files', pack.fileCount)}</span>
    </div>
  </div>
</div>

<style>
  .card {
    position: relative;
    border-radius: var(--radius-md);
    overflow: hidden;
    cursor: pointer;
    background: #0d0d1a;
    border: 1px solid rgba(255, 255, 255, 0.06);
    transition: transform var(--transition-fast), box-shadow var(--transition-fast), border-color var(--transition-fast);
    display: flex;
    flex-direction: column;
  }
  .card:hover {
    transform: scale(1.02);
    box-shadow: 0 0 20px rgba(233, 69, 96, 0.15);
    border-color: rgba(233, 69, 96, 0.3);
  }
  .card img {
    width: 100%;
    aspect-ratio: 1;
    display: block;
    padding: 8px;
    background: #0d0d1a;
  }
  .info {
    padding: 6px 8px 8px;
    border-top: 1px solid rgba(255, 255, 255, 0.04);
    display: flex;
    flex-direction: column;
    gap: 3px;
  }
  .title {
    font-size: 11px;
    font-weight: 600;
    color: var(--text-primary);
    white-space: nowrap;
    overflow: hidden;
    text-overflow: ellipsis;
  }
  .meta {
    font-size: 9px;
    color: var(--text-muted);
    display: flex;
    align-items: center;
    gap: 3px;
    flex-wrap: nowrap;
    overflow: hidden;
  }
  .license {
    background: rgba(233, 69, 96, 0.15);
    color: #e94560;
    padding: 1px 4px;
    border-radius: 3px;
    font-weight: 600;
    flex-shrink: 0;
  }
  .author {
    white-space: nowrap;
    overflow: hidden;
    text-overflow: ellipsis;
    min-width: 0;
  }
  .count {
    flex-shrink: 0;
    color: var(--text-muted);
    opacity: 0.7;
  }
  .sep {
    flex-shrink: 0;
    opacity: 0.4;
  }
</style>
