<!-- packages/web/src/lib/components/Studio/Inspector.svelte -->
<script lang="ts">
  import { getContext } from 'svelte';
  import type { StudioStore } from '$lib/stores/studio.svelte.js';
  const studio = getContext<StudioStore>('studioStore');
</script>

<div class="inspector">
  <h3>Parameters</h3>
  {#each Object.entries(studio.schema) as [key, def]}
    {#if key !== 'seed'}
      <div class="param">
        <label for="inspector-{key}">{def.label}</label>
        {#if def.type === 'select' && def.options}
          <select id="inspector-{key}" value={String(studio.params[key])} onchange={(e) => studio.updateParam(key, e.currentTarget.value)}>
            {#each def.options as opt}
              <option value={opt.value}>{opt.label}</option>
            {/each}
          </select>
        {:else if def.type === 'range'}
          <input id="inspector-{key}" type="range" min={def.min ?? 0} max={def.max ?? 100} value={Number(studio.params[key])}
            oninput={(e) => studio.updateParam(key, Number(e.currentTarget.value))} />
          <span class="range-val">{studio.params[key]}</span>
        {:else}
          <input id="inspector-{key}" type="number" min={def.min} max={def.max} value={Number(studio.params[key])}
            oninput={(e) => studio.updateParam(key, Number(e.currentTarget.value))} />
        {/if}
      </div>
    {/if}
  {/each}

  <div class="param">
    <label for="inspector-seed">Seed</label>
    <div class="seed-row">
      <input id="inspector-seed" type="number" value={Number(studio.params['seed'] ?? 42)}
        oninput={(e) => studio.updateParam('seed', Number(e.currentTarget.value))} />
      <button onclick={() => studio.updateParam('seed', Math.floor(Math.random() * 99999) + 1)}>🎲</button>
    </div>
  </div>

  <div class="export-row">
    <button class="btn-accent" style="flex:1;">↓ PNG</button>
    <button>SVG</button>
  </div>
</div>

<style>
  .inspector { display: flex; flex-direction: column; gap: 10px; min-width: 160px; }
  h3 { color: var(--accent); font-size: 13px; font-weight: 500; }
  .param { display: flex; flex-direction: column; gap: 2px; }
  label { font-size: 11px; color: var(--text-muted); }
  .seed-row { display: flex; gap: 4px; }
  .seed-row input { flex: 1; min-width: 0; }
  .range-val { font-size: 10px; color: var(--text-muted); }
  .export-row { display: flex; gap: 6px; margin-top: 8px; }
</style>
