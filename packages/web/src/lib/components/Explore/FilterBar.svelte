<!-- packages/web/src/lib/components/Explore/FilterBar.svelte -->
<script lang="ts">
  import { getContext } from 'svelte';
  import type { ExploreStore } from '$lib/stores/explore.svelte.js';
  import type { GeneratorStore } from '$lib/stores/generator.svelte.js';
  import PillButton from '$lib/components/Shared/PillButton.svelte';

  const explore = getContext<ExploreStore>('exploreStore');
  const genStore = getContext<GeneratorStore>('generatorStore');
  const categories = $derived(['all', ...genStore.registry.getCategories().map(c => c.toLowerCase())]);
</script>

<div class="filter-bar">
  {#each categories as cat}
    <PillButton
      label={cat === 'all' ? 'All' : cat}
      icon={cat === 'all' ? '' : ''}
      active={explore.activeCategory === cat}
      onclick={() => explore.setCategory(cat)}
    />
  {/each}
</div>

<style>
  .filter-bar {
    display: flex;
    gap: 6px;
    justify-content: center;
    flex-wrap: wrap;
    padding: 8px 24px;
  }
</style>
