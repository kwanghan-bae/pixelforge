<!-- packages/web/src/lib/components/Generator/GeneratorPanel.svelte -->
<script lang="ts">
  import { getContext } from 'svelte';
  import type { GeneratorStore } from '$lib/stores/generator.svelte.js';
  import ParamControl from './ParamControl.svelte';

  const store = getContext<GeneratorStore>('generatorStore');

  const generators = $derived(store.registry.getAll());
</script>

<div class="panel">
  <h3>Generators</h3>

  <div class="gen-list">
    {#each generators as gen}
      <button
        class:active={store.current?.meta.id === gen.meta.id}
        onclick={() => store.select(gen)}
      >
        {gen.meta.icon} {gen.meta.name.replace('generators.', '')}
      </button>
    {/each}
  </div>

  <hr />

  <h3>Parameters</h3>

  {#each Object.entries(store.schema) as [key, def]}
    {#if key !== 'seed'}
      <ParamControl
        name={key}
        {def}
        value={store.params[key]}
        onchange={(k, v) => store.updateParam(k, v)}
      />
    {/if}
  {/each}

  <hr />

  <div class="seed-row">
    <label for="seed-input">Seed</label>
    <input
      id="seed-input" type="number" value={store.seed}
      oninput={(e) => { store.seed = Number(e.currentTarget.value); store.updateParam('seed', store.seed); }}
    />
    <button onclick={() => store.randomizeSeed()}>Dice</button>
  </div>

  {#if store.isGenerating}
    <p class="status">Generating...</p>
  {/if}
</div>

<style>
  .panel {
    padding: 12px;
    display: flex;
    flex-direction: column;
    gap: 8px;
    overflow-y: auto;
    max-height: 100vh;
  }
  h3 { font-size: 14px; color: var(--text-secondary); }
  hr { border: none; border-top: 1px solid var(--border); }
  .gen-list {
    display: flex;
    flex-wrap: wrap;
    gap: 4px;
  }
  .gen-list button { font-size: 12px; padding: 4px 8px; }
  .gen-list button.active {
    background: var(--accent);
    border-color: var(--accent);
  }
  .seed-row {
    display: flex;
    align-items: center;
    gap: 6px;
  }
  .seed-row input { width: 80px; }
  .status { font-size: 12px; color: var(--accent); }
</style>
