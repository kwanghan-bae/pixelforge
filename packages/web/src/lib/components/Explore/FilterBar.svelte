<!-- packages/web/src/lib/components/Explore/FilterBar.svelte -->
<script lang="ts">
  import { getContext } from 'svelte';
  import type { AssetStore } from '$lib/stores/assets.svelte.js';
  import { ASSET_TYPES, type AssetType } from '$lib/stores/assets.svelte.js';
  import PillButton from '$lib/components/Shared/PillButton.svelte';
  import { t } from '$lib/i18n/index.svelte.js';

  const store = getContext<AssetStore>('assetStore');

  const TYPE_KEY_MAP: Record<AssetType, string> = {
    characters: 'filter.characters',
    tilesets: 'filter.tilesets',
    objects: 'filter.objects',
    ui: 'filter.ui',
    icons: 'filter.icons',
    backgrounds: 'filter.backgrounds',
    effects: 'filter.effects',
    fonts: 'filter.fonts',
  };
</script>

<div class="filter-bar">
  {#each ASSET_TYPES as type}
    {@const count = store.countForType(type)}
    {@const label = t(TYPE_KEY_MAP[type])}
    <PillButton
      label={count > 0 ? `${label} (${count})` : label}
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
