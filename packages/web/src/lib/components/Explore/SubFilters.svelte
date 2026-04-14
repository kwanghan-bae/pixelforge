<!-- packages/web/src/lib/components/Explore/SubFilters.svelte -->
<script lang="ts">
  import { getContext } from 'svelte';
  import type { AssetStore } from '$lib/stores/assets.svelte.js';
  import { t } from '$lib/i18n/index.svelte.js';

  const store = getContext<AssetStore>('assetStore');
</script>

{#if store.allTags.length > 0}
  <div class="sub-filters">
    <span class="label">{t('subfilter.tags')}</span>
    {#each store.allTags as tag}
      <button
        class="chip"
        class:active={store.activeTags.includes(tag)}
        onclick={() => store.toggleTag(tag)}
      >
        {tag}
      </button>
    {/each}
  </div>
{/if}

<style>
  .sub-filters {
    display: flex;
    gap: 4px;
    justify-content: center;
    align-items: center;
    flex-wrap: wrap;
    padding: 2px 24px 8px;
  }
  .label {
    font-size: 10px;
    color: var(--text-muted);
    margin-right: 4px;
    flex-shrink: 0;
  }
  .chip {
    font-size: 10px;
    padding: 2px 8px;
    border-radius: var(--radius-pill);
    border: 1px solid var(--glass-border);
    background: var(--glass-bg);
    color: var(--text-muted);
    cursor: pointer;
    transition: all var(--transition-fast);
  }
  .chip:hover {
    border-color: var(--accent);
    color: var(--text-primary);
  }
  .chip.active {
    background: var(--accent-soft);
    border-color: var(--accent);
    color: var(--accent);
  }
</style>
