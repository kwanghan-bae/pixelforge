<!-- packages/web/src/lib/components/CommandPalette/CommandPalette.svelte -->
<script lang="ts">
  import { getContext } from 'svelte';
  import type { CommandStore } from '$lib/stores/command.svelte.js';
  import type { AssetStore } from '$lib/stores/assets.svelte.js';
  import { ASSET_TYPES, type AssetType } from '$lib/stores/assets.svelte.js';
  import { t } from '$lib/i18n/index.svelte.js';

  const command = getContext<CommandStore>('commandStore');
  const assetStore = getContext<AssetStore>('assetStore');

  let inputEl = $state<HTMLInputElement>(null!);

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

  type Result = { type: 'category' | 'asset' | 'tag'; label: string; action: () => void };

  const results = $derived(() => {
    const q = command.query.toLowerCase().trim();
    const out: Result[] = [];

    if (!q) {
      // Show all type tabs as navigation shortcuts
      for (const type of ASSET_TYPES) {
        const label = t(TYPE_KEY_MAP[type]);
        out.push({ type: 'category', label, action: () => { assetStore.setType(type); command.close(); } });
      }
      return out;
    }

    // Match type tabs
    for (const type of ASSET_TYPES) {
      const label = t(TYPE_KEY_MAP[type]);
      if (label.toLowerCase().includes(q)) {
        out.push({ type: 'category', label, action: () => { assetStore.setType(type); command.close(); } });
      }
    }

    // Match tags in current type
    for (const tag of assetStore.allTags) {
      if (tag.includes(q)) {
        out.push({ type: 'tag', label: tag, action: () => { assetStore.toggleTag(tag); command.close(); } });
      }
    }

    // Asset search
    assetStore.setSearch(q);
    if (assetStore.filtered.length > 0) {
      out.push({
        type: 'asset',
        label: t('cmd.results', q, assetStore.filtered.length),
        action: () => { command.close(); },
      });
    }

    return out;
  });

  function handleKeydown(e: KeyboardEvent) {
    if (e.key === 'Escape') {
      assetStore.setSearch('');
      command.close();
    }
    if (e.key === 'Enter' && results().length > 0) {
      results()[0]!.action();
    }
  }

  $effect(() => { if (command.isOpen && inputEl) inputEl.focus(); });
</script>

{#if command.isOpen}
  <div class="backdrop" onclick={() => { assetStore.setSearch(''); command.close(); }} role="presentation"></div>
  <div class="palette glass" role="dialog">
    <input
      bind:this={inputEl}
      type="text"
      placeholder={t('cmd.placeholder')}
      value={command.query}
      oninput={(e) => command.setQuery(e.currentTarget.value)}
      onkeydown={handleKeydown}
    />
    <div class="results">
      {#each results() as item}
        <button class="result-item" onclick={item.action}>
          <span class="result-type">{item.type}</span>
          <span>{item.label}</span>
        </button>
      {/each}
      {#if results().length === 0}
        <div class="empty">{t('cmd.noResults', command.query)}</div>
      {/if}
    </div>
  </div>
{/if}

<style>
  .backdrop {
    position: fixed;
    inset: 0;
    z-index: 200;
    background: rgba(0, 0, 0, 0.4);
  }
  .palette {
    position: fixed;
    top: 20%;
    left: 50%;
    transform: translateX(-50%);
    z-index: 300;
    width: 90vw;
    max-width: 480px;
    padding: 0;
    overflow: hidden;
    animation: palette-in 150ms ease-out;
  }
  @keyframes palette-in {
    from { opacity: 0; transform: translateX(-50%) translateY(-8px); }
    to { opacity: 1; transform: translateX(-50%) translateY(0); }
  }
  input {
    width: 100%;
    border: none;
    border-bottom: 1px solid var(--glass-border);
    border-radius: 0;
    padding: 14px 16px;
    font-size: 15px;
    background: transparent;
    color: var(--text-primary);
    outline: none;
    box-sizing: border-box;
  }
  .results { max-height: 300px; overflow-y: auto; }
  .result-item {
    display: flex;
    align-items: center;
    gap: 10px;
    width: 100%;
    padding: 10px 16px;
    border: none;
    background: transparent;
    color: var(--text-primary);
    font-size: 13px;
    text-align: left;
    border-radius: 0;
    cursor: pointer;
  }
  .result-item:hover { background: var(--glass-bg-hover); }
  .result-type {
    font-size: 10px;
    color: var(--accent);
    background: var(--accent-soft);
    padding: 1px 6px;
    border-radius: var(--radius-sm);
    flex-shrink: 0;
  }
  .empty { padding: 16px; text-align: center; color: var(--text-muted); font-size: 13px; }
</style>
