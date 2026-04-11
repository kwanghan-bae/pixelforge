<!-- packages/web/src/lib/components/Generator/ParamControl.svelte -->
<script lang="ts">
  import type { ParamDef } from '@unipixel/core';

  let { name, def, value, onchange }: {
    name: string;
    def: ParamDef;
    value: unknown;
    onchange: (key: string, val: unknown) => void;
  } = $props();
</script>

<div class="param">
  <label for={name}>{def.label}</label>

  {#if def.type === 'select' && def.options}
    <select id={name} value={String(value)} onchange={(e) => onchange(name, e.currentTarget.value)}>
      {#each def.options as opt}
        <option value={opt.value}>{opt.label}</option>
      {/each}
    </select>
  {:else if def.type === 'range'}
    <input
      id={name} type="range"
      min={def.min ?? 0} max={def.max ?? 100} step={def.step ?? 1}
      value={Number(value)}
      oninput={(e) => onchange(name, Number(e.currentTarget.value))}
    />
    <span class="range-val">{value}</span>
  {:else if def.type === 'boolean'}
    <input
      id={name} type="checkbox"
      checked={Boolean(value)}
      onchange={(e) => onchange(name, e.currentTarget.checked)}
    />
  {:else}
    <input
      id={name} type="number"
      min={def.min} max={def.max} step={def.step ?? 1}
      value={Number(value)}
      oninput={(e) => onchange(name, Number(e.currentTarget.value))}
    />
  {/if}
</div>

<style>
  .param {
    display: flex;
    flex-direction: column;
    gap: 2px;
  }
  .range-val {
    font-size: 11px;
    color: var(--text-secondary);
  }
</style>
