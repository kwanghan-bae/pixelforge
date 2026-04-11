<!-- packages/web/src/lib/components/Explore/SubFilters.svelte -->
<script lang="ts">
  import { getContext } from 'svelte';
  import type { ExploreStore } from '$lib/stores/explore.svelte.js';
  const explore = getContext<ExploreStore>('exploreStore');
  const sizes = [16, 32, 64];
</script>

<div class="sub-filters">
  <span class="label">Size:</span>
  {#each sizes as size}
    <button class="chip" class:active={explore.activeSize === size} onclick={() => explore.setSize(size)}>
      {size}
    </button>
  {/each}
</div>

<style>
  .sub-filters {
    display: flex;
    gap: 4px;
    justify-content: center;
    align-items: center;
    padding: 2px 24px 8px;
  }
  .label { font-size: 10px; color: var(--text-muted); margin-right: 4px; }
</style>
