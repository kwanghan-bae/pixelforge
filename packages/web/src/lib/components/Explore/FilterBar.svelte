<!-- packages/web/src/lib/components/Explore/FilterBar.svelte -->
<script lang="ts">
  import { getContext } from 'svelte';
  import type { AssetStore } from '$lib/stores/assets.svelte.js';
  import { ASSET_TYPES, type AssetType } from '$lib/stores/assets.svelte.js';
  import PillButton from '$lib/components/Shared/PillButton.svelte';

  const store = getContext<AssetStore>('assetStore');

  const TYPE_LABELS: Record<AssetType, string> = {
    characters: 'Characters',
    tilesets: 'Tilesets',
    objects: 'Objects',
    ui: 'UI',
    icons: 'Icons',
    backgrounds: 'Backgrounds',
    effects: 'Effects',
    fonts: 'Fonts',
  };
</script>

<div class="filter-bar">
  {#each ASSET_TYPES as type}
    {@const count = store.countForType(type)}
    <PillButton
      label={count > 0 ? `${TYPE_LABELS[type]} (${count})` : TYPE_LABELS[type]}
      active={store.activeType === type}
      onclick={() => store.setType(type)}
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
