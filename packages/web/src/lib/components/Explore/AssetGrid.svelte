<!-- packages/web/src/lib/components/Explore/AssetGrid.svelte -->
<script lang="ts">
  import { getContext } from 'svelte';
  import type { AssetStore } from '$lib/stores/assets.svelte.js';
  import AssetCard from './AssetCard.svelte';

  const store = getContext<AssetStore>('assetStore');
</script>

<div class="count">
  {#if store.ready}
    Showing {store.visible.length} of {store.totalForType} packs
    {#if store.totalForType === 0}
      <span class="empty-hint">— no packs collected yet. Run <code>pnpm collect-assets</code></span>
    {/if}
  {:else}
    Loading...
  {/if}
</div>

<div class="grid">
  {#each store.visible as pack (pack.id)}
    <AssetCard {pack} />
  {/each}
</div>

{#if store.visible.length < store.totalForType}
  <div class="load-more">
    <button class="btn-accent" onclick={() => store.loadMore()}>
      Load More (+30)
    </button>
  </div>
{/if}

<style>
  .count {
    text-align: center;
    font-size: 11px;
    color: var(--text-muted);
    padding: 4px 24px 8px;
  }
  .empty-hint { color: var(--text-muted); font-style: italic; }
  code {
    background: var(--glass-bg);
    padding: 1px 4px;
    border-radius: 3px;
    font-size: 10px;
  }
  .grid {
    display: grid;
    grid-template-columns: repeat(auto-fill, minmax(150px, 1fr));
    gap: 8px;
    padding: 8px 24px 24px;
  }
  @media (min-width: 768px) {
    .grid { grid-template-columns: repeat(auto-fill, minmax(180px, 1fr)); gap: 10px; padding: 8px 32px 32px; }
  }
  .load-more { text-align: center; padding: 16px 0 32px; }
</style>
