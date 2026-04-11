<!-- packages/web/src/lib/components/CommandPalette/CommandPalette.svelte -->
<script lang="ts">
  import { getContext } from 'svelte';
  import type { CommandStore } from '$lib/stores/command.svelte.js';
  import type { ExploreStore } from '$lib/stores/explore.svelte.js';
  import type { GeneratorStore } from '$lib/stores/generator.svelte.js';

  const command = getContext<CommandStore>('commandStore');
  const explore = getContext<ExploreStore>('exploreStore');
  const genStore = getContext<GeneratorStore>('generatorStore');

  let inputEl = $state<HTMLInputElement>(null!);

  const categories = $derived(genStore.registry.getCategories().map(c => c.toLowerCase()));
  const results = $derived(() => {
    const q = command.query.toLowerCase();
    if (!q) return categories.map(c => ({ type: 'category' as const, label: c, action: () => explore.setCategory(c) }));
    return categories
      .filter(c => c.includes(q))
      .map(c => ({ type: 'category' as const, label: c, action: () => explore.setCategory(c) }));
  });

  function handleKeydown(e: KeyboardEvent) {
    if (e.key === 'Escape') command.close();
    if (e.key === 'Enter' && results().length > 0) {
      results()[0]!.action();
      command.close();
    }
  }

  $effect(() => { if (command.isOpen && inputEl) inputEl.focus(); });
</script>

{#if command.isOpen}
  <div class="backdrop" onclick={() => command.close()} role="presentation"></div>
  <div class="palette glass" role="dialog">
    <input
      bind:this={inputEl}
      type="text"
      placeholder="Search categories, assets..."
      value={command.query}
      oninput={(e) => command.setQuery(e.currentTarget.value)}
      onkeydown={handleKeydown}
    />
    <div class="results">
      {#each results() as item}
        <button class="result-item" onclick={() => { item.action(); command.close(); }}>
          <span class="result-type">{item.type}</span>
          <span>{item.label}</span>
        </button>
      {/each}
      {#if results().length === 0}
        <div class="empty">No results for "{command.query}"</div>
      {/if}
    </div>
  </div>
{/if}

<style>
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
  }
  .result-item:hover { background: var(--glass-bg-hover); }
  .result-type {
    font-size: 10px;
    color: var(--accent);
    background: var(--accent-soft);
    padding: 1px 6px;
    border-radius: var(--radius-sm);
  }
  .empty { padding: 16px; text-align: center; color: var(--text-muted); font-size: 13px; }
</style>
