# UI Modernization Implementation Plan

> **For agentic workers:** REQUIRED SUB-SKILL: Use superpowers:subagent-driven-development (recommended) or superpowers:executing-plans to implement this plan task-by-task. Steps use checkbox (`- [ ]`) syntax for tracking.

**Goal:** Replace the current basic sidebar+canvas UI with a modern immersive gallery (Explore mode) + magic-move studio overlay, using dark glassmorphism design, floating pill filters, command palette, and smooth transitions.

**Architecture:** Complete rewrite of `packages/web/src/`. New design system (CSS custom properties + glassmorphism utilities), new component tree (Explore/Studio/CommandPalette), new stores (explore, studio, command). Existing `BrowserRenderContext` and `generator.svelte.ts` reused. Old components replaced entirely.

**Tech Stack:** SvelteKit, Svelte 5 (runes), CSS View Transitions, CSS backdrop-filter

**Depends on:** Existing core + generators packages, BrowserRenderContext

---

### Task 1: Design System — CSS Variables + Utility Classes

**Files:**
- Rewrite: `packages/web/src/app.css`

Replace the entire CSS file with the new design system.

- [ ] **Step 1: Rewrite app.css**

```css
/* packages/web/src/app.css */

/* === Design System === */
:root {
  /* Backgrounds */
  --bg-deep: #0a0a1a;
  --bg-gradient: linear-gradient(135deg, #0a0a1a, #1a0a2e);
  --bg-surface: rgba(255, 255, 255, 0.03);

  /* Glass */
  --glass-bg: rgba(255, 255, 255, 0.04);
  --glass-bg-hover: rgba(255, 255, 255, 0.08);
  --glass-border: rgba(255, 255, 255, 0.08);
  --glass-blur: blur(20px);

  /* Accent */
  --accent: #e94560;
  --accent-soft: rgba(233, 69, 96, 0.15);
  --accent-border: rgba(233, 69, 96, 0.25);
  --accent-gradient: linear-gradient(135deg, #e94560, #c62a4a);

  /* Text */
  --text-primary: #ffffff;
  --text-secondary: #888888;
  --text-muted: #555555;

  /* Spacing */
  --radius-sm: 4px;
  --radius-md: 8px;
  --radius-lg: 12px;
  --radius-pill: 16px;
  --radius-full: 9999px;

  /* Transitions */
  --transition-fast: 150ms ease;
  --transition-normal: 250ms ease-out;
  --transition-slow: 350ms ease-out;

  font-family: 'Inter', system-ui, -apple-system, sans-serif;
  color-scheme: dark;
}

/* === Reset === */
*, *::before, *::after { margin: 0; padding: 0; box-sizing: border-box; }

body {
  background: var(--bg-deep);
  color: var(--text-primary);
  min-height: 100vh;
  overflow-x: hidden;
}

/* === Glass Components === */
.glass {
  background: var(--glass-bg);
  backdrop-filter: var(--glass-blur);
  -webkit-backdrop-filter: var(--glass-blur);
  border: 1px solid var(--glass-border);
  border-radius: var(--radius-lg);
}

.glass-hover:hover {
  background: var(--glass-bg-hover);
}

/* === Pill Buttons === */
.pill {
  display: inline-flex;
  align-items: center;
  gap: 4px;
  padding: 4px 12px;
  border-radius: var(--radius-pill);
  border: 1px solid var(--glass-border);
  background: var(--glass-bg);
  color: var(--text-secondary);
  font-size: 12px;
  cursor: pointer;
  transition: all var(--transition-fast);
  user-select: none;
}
.pill:hover { background: var(--glass-bg-hover); color: var(--text-primary); }
.pill.active {
  background: var(--accent-soft);
  border-color: var(--accent-border);
  color: var(--accent);
}

/* === Chip (smaller pill) === */
.chip {
  padding: 2px 8px;
  border-radius: var(--radius-md);
  background: var(--glass-bg);
  font-size: 11px;
  color: var(--text-secondary);
  cursor: pointer;
  transition: all var(--transition-fast);
}
.chip:hover { background: var(--glass-bg-hover); }
.chip.active {
  background: var(--accent-soft);
  border: 1px solid var(--accent-border);
  color: var(--accent);
}

/* === Buttons === */
button, .btn {
  cursor: pointer;
  border: 1px solid var(--glass-border);
  background: var(--glass-bg);
  color: var(--text-primary);
  padding: 6px 14px;
  border-radius: var(--radius-md);
  font-size: 13px;
  transition: all var(--transition-fast);
}
button:hover, .btn:hover { background: var(--glass-bg-hover); }

.btn-accent {
  background: var(--accent-gradient);
  border: none;
  color: white;
  font-weight: 500;
}
.btn-accent:hover { opacity: 0.9; transform: translateY(-1px); }

/* === Inputs === */
select, input[type="number"], input[type="text"] {
  background: var(--glass-bg);
  color: var(--text-primary);
  border: 1px solid var(--glass-border);
  padding: 6px 10px;
  border-radius: var(--radius-md);
  font-size: 13px;
  outline: none;
  transition: border-color var(--transition-fast);
}
select:focus, input:focus { border-color: var(--accent-border); }

/* === Backdrop Overlay === */
.backdrop {
  position: fixed;
  inset: 0;
  background: rgba(0, 0, 0, 0.6);
  backdrop-filter: blur(8px);
  -webkit-backdrop-filter: blur(8px);
  z-index: 100;
}

/* === Scrollbar === */
::-webkit-scrollbar { width: 6px; }
::-webkit-scrollbar-track { background: transparent; }
::-webkit-scrollbar-thumb { background: rgba(255,255,255,0.1); border-radius: 3px; }
::-webkit-scrollbar-thumb:hover { background: rgba(255,255,255,0.2); }

/* === Utility === */
.sr-only { position:absolute;width:1px;height:1px;padding:0;margin:-1px;overflow:hidden;clip:rect(0,0,0,0);border:0; }
```

- [ ] **Step 2: Build to verify**

```bash
cd packages/web && pnpm build
```

- [ ] **Step 3: Commit**

```bash
git add packages/web/src/app.css
git commit -m "feat(web): replace CSS with modern glassmorphism design system"
```

---

### Task 2: New Stores — Explore, Studio, Command

**Files:**
- Create: `packages/web/src/lib/stores/explore.svelte.ts`
- Create: `packages/web/src/lib/stores/studio.svelte.ts`
- Create: `packages/web/src/lib/stores/command.svelte.ts`

- [ ] **Step 1: Create explore store**

```typescript
// packages/web/src/lib/stores/explore.svelte.ts
import type { IGenerator } from '@unipixel/core';

export interface AssetEntry {
  id: string;
  category: string;
  seed: number;
  params: Record<string, unknown>;
  thumbnail: string; // data URL
  generator: IGenerator;
}

export class ExploreStore {
  assets = $state<AssetEntry[]>([]);
  activeCategory = $state<string>('all');
  activeSize = $state<number>(32);
  isLoading = $state(false);
  searchQuery = $state('');

  get filtered(): AssetEntry[] {
    let result = this.assets;
    if (this.activeCategory !== 'all') {
      result = result.filter(a => a.category === this.activeCategory);
    }
    if (this.searchQuery) {
      const q = this.searchQuery.toLowerCase();
      result = result.filter(a => a.category.includes(q) || a.id.includes(q));
    }
    return result;
  }

  setCategory(cat: string) { this.activeCategory = cat; }
  setSize(size: number) { this.activeSize = size; }
  setSearch(q: string) { this.searchQuery = q; }

  addAssets(entries: AssetEntry[]) {
    this.assets = [...this.assets, ...entries];
  }

  clear() { this.assets = []; }
}
```

- [ ] **Step 2: Create studio store**

```typescript
// packages/web/src/lib/stores/studio.svelte.ts
import type { IGenerator, ParamSchema } from '@unipixel/core';

export class StudioStore {
  isOpen = $state(false);
  currentAsset = $state<{ id: string; category: string; seed: number; generator: IGenerator } | null>(null);
  params = $state<Record<string, unknown>>({});
  schema = $state<ParamSchema>({});
  variations = $state<string[]>([]); // thumbnail data URLs

  open(asset: { id: string; category: string; seed: number; generator: IGenerator }) {
    this.currentAsset = asset;
    this.schema = asset.generator.getSchema();
    this.params = Object.fromEntries(
      Object.entries(this.schema).map(([k, v]) => [k, v.value]),
    );
    this.params['seed'] = asset.seed;
    this.variations = [];
    this.isOpen = true;
  }

  close() {
    this.isOpen = false;
    this.currentAsset = null;
  }

  updateParam(key: string, value: unknown) {
    this.params = { ...this.params, [key]: value };
  }

  setVariations(thumbs: string[]) {
    this.variations = thumbs;
  }
}
```

- [ ] **Step 3: Create command store**

```typescript
// packages/web/src/lib/stores/command.svelte.ts
export class CommandStore {
  isOpen = $state(false);
  query = $state('');

  toggle() { this.isOpen = !this.isOpen; this.query = ''; }
  open() { this.isOpen = true; this.query = ''; }
  close() { this.isOpen = false; this.query = ''; }
  setQuery(q: string) { this.query = q; }
}
```

- [ ] **Step 4: Commit**

```bash
git add packages/web/src/lib/stores/
git commit -m "feat(web): add explore, studio, command stores for new UI"
```

---

### Task 3: Shared Components — PillButton, GlassPanel

**Files:**
- Create: `packages/web/src/lib/components/Shared/PillButton.svelte`
- Create: `packages/web/src/lib/components/Shared/GlassPanel.svelte`

- [ ] **Step 1: Create PillButton**

```svelte
<!-- packages/web/src/lib/components/Shared/PillButton.svelte -->
<script lang="ts">
  let { label, icon = '', active = false, onclick }: {
    label: string; icon?: string; active?: boolean; onclick?: () => void;
  } = $props();
</script>

<button class="pill" class:active onclick={onclick}>
  {#if icon}<span>{icon}</span>{/if}
  {label}
</button>
```

- [ ] **Step 2: Create GlassPanel**

```svelte
<!-- packages/web/src/lib/components/Shared/GlassPanel.svelte -->
<script lang="ts">
  import type { Snippet } from 'svelte';
  let { children, class: className = '' }: { children: Snippet; class?: string } = $props();
</script>

<div class="glass {className}">
  {@render children()}
</div>
```

- [ ] **Step 3: Commit**

```bash
git add packages/web/src/lib/components/Shared/
git commit -m "feat(web): add PillButton and GlassPanel shared components"
```

---

### Task 4: Header + FilterBar + SubFilters

**Files:**
- Create: `packages/web/src/lib/components/Layout/Header.svelte`
- Create: `packages/web/src/lib/components/Explore/FilterBar.svelte`
- Create: `packages/web/src/lib/components/Explore/SubFilters.svelte`

- [ ] **Step 1: Create Header**

```svelte
<!-- packages/web/src/lib/components/Layout/Header.svelte -->
<script lang="ts">
  import { getContext } from 'svelte';
  import type { CommandStore } from '$lib/stores/command.svelte.js';
  const command = getContext<CommandStore>('commandStore');
</script>

<header>
  <div class="logo">UNIPIXEL</div>
  <nav>
    <a href="/" class="nav-link active">Explore</a>
    <a href="/packs" class="nav-link">Packs</a>
  </nav>
  <button class="cmd-trigger" onclick={() => command.open()}>
    <span class="kbd">⌘K</span>
  </button>
</header>

<style>
  header {
    display: flex;
    align-items: center;
    justify-content: space-between;
    padding: 12px 24px;
    position: sticky;
    top: 0;
    z-index: 50;
    background: rgba(10, 10, 26, 0.8);
    backdrop-filter: blur(12px);
    -webkit-backdrop-filter: blur(12px);
  }
  .logo {
    font-size: 18px;
    font-weight: 200;
    letter-spacing: 4px;
    color: var(--text-primary);
  }
  nav { display: flex; gap: 20px; }
  .nav-link {
    color: var(--text-muted);
    text-decoration: none;
    font-size: 13px;
    transition: color var(--transition-fast);
  }
  .nav-link:hover, .nav-link.active { color: var(--accent); }
  .cmd-trigger {
    background: var(--glass-bg);
    border: 1px solid var(--glass-border);
    padding: 4px 12px;
    border-radius: var(--radius-pill);
    font-size: 12px;
    color: var(--text-muted);
  }
  .kbd { font-size: 11px; }
</style>
```

- [ ] **Step 2: Create FilterBar**

```svelte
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
```

- [ ] **Step 3: Create SubFilters**

```svelte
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
```

- [ ] **Step 4: Commit**

```bash
git add packages/web/src/lib/components/Layout/Header.svelte packages/web/src/lib/components/Explore/
git commit -m "feat(web): add Header, FilterBar, SubFilters components"
```

---

### Task 5: AssetCard + AssetGrid (Immersive Gallery)

**Files:**
- Create: `packages/web/src/lib/components/Explore/AssetCard.svelte`
- Rewrite: `packages/web/src/lib/components/Explore/AssetGrid.svelte` (new file, replaces Gallery/AssetGrid)

- [ ] **Step 1: Create AssetCard with hover overlay**

```svelte
<!-- packages/web/src/lib/components/Explore/AssetCard.svelte -->
<script lang="ts">
  import { getContext } from 'svelte';
  import type { StudioStore } from '$lib/stores/studio.svelte.js';
  import type { AssetEntry } from '$lib/stores/explore.svelte.js';

  const studio = getContext<StudioStore>('studioStore');
  let { asset }: { asset: AssetEntry } = $props();

  function openStudio() {
    studio.open({ id: asset.id, category: asset.category, seed: asset.seed, generator: asset.generator });
  }
</script>

<div class="card" onclick={openStudio} role="button" tabindex="0" onkeydown={(e) => e.key === 'Enter' && openStudio()}>
  <img src={asset.thumbnail} alt="{asset.category}-{asset.seed}" style="image-rendering: pixelated;" />
  <div class="overlay">
    <div class="actions">
      <button class="btn-accent" style="font-size:11px;padding:4px 10px;" onclick|stopPropagation={() => {
        const a = document.createElement('a');
        a.href = asset.thumbnail;
        a.download = `${asset.category}-${asset.seed}.png`;
        a.click();
      }}>↓ PNG</button>
      <button style="font-size:11px;padding:4px 10px;" onclick|stopPropagation={openStudio}>✦ Edit</button>
    </div>
    <div class="meta">{asset.category} · #{asset.seed}</div>
  </div>
</div>

<style>
  .card {
    position: relative;
    aspect-ratio: 1;
    border-radius: var(--radius-md);
    overflow: hidden;
    cursor: pointer;
    background: var(--glass-bg);
    transition: transform var(--transition-fast), box-shadow var(--transition-fast);
  }
  .card:hover {
    transform: scale(1.03);
    box-shadow: 0 0 24px rgba(233, 69, 96, 0.12);
  }
  .card img {
    width: 100%;
    height: 100%;
    object-fit: contain;
    display: block;
  }
  .overlay {
    position: absolute;
    inset: 0;
    background: rgba(0, 0, 0, 0.7);
    backdrop-filter: blur(4px);
    display: flex;
    flex-direction: column;
    align-items: center;
    justify-content: center;
    gap: 8px;
    opacity: 0;
    transition: opacity var(--transition-fast);
  }
  .card:hover .overlay { opacity: 1; }
  .actions { display: flex; gap: 6px; }
  .meta { font-size: 10px; color: var(--text-muted); }
</style>
```

- [ ] **Step 2: Create new AssetGrid**

```svelte
<!-- packages/web/src/lib/components/Explore/AssetGrid.svelte -->
<script lang="ts">
  import { getContext, onMount } from 'svelte';
  import type { ExploreStore } from '$lib/stores/explore.svelte.js';
  import type { GeneratorStore } from '$lib/stores/generator.svelte.js';
  import { RNG } from '@unipixel/core';
  import { BrowserRenderContext } from '$lib/engine/BrowserRenderContext.js';
  import AssetCard from './AssetCard.svelte';
  import type { AssetEntry } from '$lib/stores/explore.svelte.js';

  const explore = getContext<ExploreStore>('exploreStore');
  const genStore = getContext<GeneratorStore>('generatorStore');

  let generating = $state(false);

  async function generateBatch(count = 24) {
    if (generating) return;
    generating = true;
    const generators = genStore.registry.getAll();
    const entries: AssetEntry[] = [];

    for (let i = 0; i < count; i++) {
      const gen = generators[i % generators.length]!;
      const seed = Math.floor(Math.random() * 99999) + 1;
      const canvas = document.createElement('canvas');
      const size = explore.activeSize;
      const ctx = new BrowserRenderContext(canvas, size, size, genStore.palette);
      const params = Object.fromEntries(
        Object.entries(gen.getSchema()).map(([k, v]) => [k, v.value]),
      );
      params['seed'] = seed;
      try {
        await gen.generate(ctx, new RNG(seed), params);
      } catch { /* skip failures */ }
      entries.push({
        id: `${gen.meta.category.toLowerCase()}-${seed}`,
        category: gen.meta.category.toLowerCase(),
        seed,
        params,
        thumbnail: canvas.toDataURL('image/png'),
        generator: gen,
      });
    }

    explore.addAssets(entries);
    generating = false;
  }

  onMount(() => { generateBatch(48); });
</script>

<div class="grid">
  {#each explore.filtered as asset (asset.id)}
    <AssetCard {asset} />
  {/each}
</div>

{#if explore.filtered.length > 0}
  <div class="load-more">
    <button class="btn-accent" onclick={() => generateBatch(24)} disabled={generating}>
      {generating ? 'Generating...' : 'Load More'}
    </button>
  </div>
{/if}

<style>
  .grid {
    display: grid;
    grid-template-columns: repeat(auto-fill, minmax(100px, 1fr));
    gap: 4px;
    padding: 0 16px 24px;
  }
  @media (min-width: 768px) {
    .grid { grid-template-columns: repeat(auto-fill, minmax(120px, 1fr)); gap: 6px; padding: 0 24px 24px; }
  }
  .load-more { text-align: center; padding: 16px 0 32px; }
</style>
```

- [ ] **Step 3: Commit**

```bash
git add packages/web/src/lib/components/Explore/
git commit -m "feat(web): add AssetCard with hover overlay and immersive AssetGrid"
```

---

### Task 6: Studio Overlay with Magic Move

**Files:**
- Create: `packages/web/src/lib/components/Studio/StudioOverlay.svelte`
- Create: `packages/web/src/lib/components/Studio/Inspector.svelte`

- [ ] **Step 1: Create Inspector (parameter panel)**

```svelte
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
        <label>{def.label}</label>
        {#if def.type === 'select' && def.options}
          <select value={String(studio.params[key])} onchange={(e) => studio.updateParam(key, e.currentTarget.value)}>
            {#each def.options as opt}
              <option value={opt.value}>{opt.label}</option>
            {/each}
          </select>
        {:else if def.type === 'range'}
          <input type="range" min={def.min ?? 0} max={def.max ?? 100} value={Number(studio.params[key])}
            oninput={(e) => studio.updateParam(key, Number(e.currentTarget.value))} />
          <span class="range-val">{studio.params[key]}</span>
        {:else}
          <input type="number" min={def.min} max={def.max} value={Number(studio.params[key])}
            oninput={(e) => studio.updateParam(key, Number(e.currentTarget.value))} />
        {/if}
      </div>
    {/if}
  {/each}

  <div class="param">
    <label>Seed</label>
    <div class="seed-row">
      <input type="number" value={Number(studio.params['seed'] ?? 42)}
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
```

- [ ] **Step 2: Create StudioOverlay with animation**

```svelte
<!-- packages/web/src/lib/components/Studio/StudioOverlay.svelte -->
<script lang="ts">
  import { getContext } from 'svelte';
  import { RNG } from '@unipixel/core';
  import { BrowserRenderContext } from '$lib/engine/BrowserRenderContext.js';
  import type { StudioStore } from '$lib/stores/studio.svelte.js';
  import type { GeneratorStore } from '$lib/stores/generator.svelte.js';
  import Inspector from './Inspector.svelte';

  const studio = getContext<StudioStore>('studioStore');
  const genStore = getContext<GeneratorStore>('generatorStore');

  let canvasEl: HTMLCanvasElement;
  let renderCtx: BrowserRenderContext | null = null;

  function initAndGenerate() {
    if (!canvasEl || !studio.currentAsset) return;
    const size = 64;
    renderCtx = new BrowserRenderContext(canvasEl, size, size, genStore.palette);
    generate();
  }

  async function generate() {
    if (!renderCtx || !studio.currentAsset) return;
    renderCtx.clear();
    const seed = (studio.params['seed'] as number) ?? 42;
    await studio.currentAsset.generator.generate(renderCtx, new RNG(seed), studio.params);
  }

  async function generateVariations() {
    if (!studio.currentAsset) return;
    const thumbs: string[] = [];
    for (let i = 0; i < 4; i++) {
      const c = document.createElement('canvas');
      const ctx = new BrowserRenderContext(c, 64, 64, genStore.palette);
      const seed = Math.floor(Math.random() * 99999);
      await studio.currentAsset.generator.generate(ctx, new RNG(seed), { ...studio.params, seed });
      thumbs.push(c.toDataURL('image/png'));
    }
    studio.setVariations(thumbs);
  }

  function handleKeydown(e: KeyboardEvent) {
    if (e.key === 'Escape') studio.close();
  }

  $effect(() => {
    if (studio.isOpen && canvasEl) { initAndGenerate(); generateVariations(); }
  });

  $effect(() => {
    const _p = studio.params;
    if (studio.isOpen && renderCtx) generate();
  });
</script>

<svelte:window onkeydown={handleKeydown} />

{#if studio.isOpen}
  <div class="backdrop" onclick={() => studio.close()} role="presentation"></div>

  <div class="studio glass" role="dialog" aria-modal="true">
    <div class="studio-body">
      <!-- Center: Canvas + Variations -->
      <div class="center">
        <canvas bind:this={canvasEl} width={64} height={64}
          style="width: 256px; height: 256px; image-rendering: pixelated; border-radius: var(--radius-md); background: var(--bg-deep);" />

        <div class="variations">
          {#each studio.variations as thumb}
            <img src={thumb} alt="variation" style="image-rendering: pixelated;" class="var-thumb" />
          {/each}
          <button class="var-thumb add" onclick={generateVariations}>↻</button>
        </div>
      </div>

      <!-- Right: Inspector -->
      <Inspector />
    </div>

    <div class="studio-footer">
      <span class="hint">ESC to close · Params auto-regenerate</span>
      <button class="btn-accent" onclick={generateVariations}>Generate Pack (4 variations)</button>
    </div>
  </div>
{/if}

<style>
  .studio {
    position: fixed;
    top: 50%;
    left: 50%;
    transform: translate(-50%, -50%);
    z-index: 200;
    padding: 20px;
    max-width: 600px;
    width: 90vw;
    animation: studio-in 300ms ease-out;
  }
  @keyframes studio-in {
    from { opacity: 0; transform: translate(-50%, -50%) scale(0.9); }
    to { opacity: 1; transform: translate(-50%, -50%) scale(1); }
  }
  .studio-body {
    display: flex;
    gap: 20px;
  }
  .center {
    flex: 1;
    display: flex;
    flex-direction: column;
    align-items: center;
    gap: 12px;
  }
  .variations {
    display: flex;
    gap: 6px;
  }
  .var-thumb {
    width: 48px;
    height: 48px;
    border-radius: var(--radius-sm);
    background: var(--glass-bg);
    border: 1px solid var(--glass-border);
    cursor: pointer;
    object-fit: contain;
  }
  .var-thumb:hover { border-color: var(--accent-border); }
  .add {
    display: flex;
    align-items: center;
    justify-content: center;
    font-size: 16px;
    color: var(--text-muted);
  }
  .studio-footer {
    display: flex;
    justify-content: space-between;
    align-items: center;
    margin-top: 16px;
    padding-top: 12px;
    border-top: 1px solid var(--glass-border);
  }
  .hint { font-size: 11px; color: var(--text-muted); }

  @media (max-width: 640px) {
    .studio-body { flex-direction: column; }
    .studio { max-width: 95vw; padding: 12px; }
  }
</style>
```

- [ ] **Step 3: Commit**

```bash
git add packages/web/src/lib/components/Studio/
git commit -m "feat(web): add StudioOverlay with Inspector and animation"
```

---

### Task 7: Command Palette

**Files:**
- Create: `packages/web/src/lib/components/CommandPalette/CommandPalette.svelte`

- [ ] **Step 1: Create CommandPalette**

```svelte
<!-- packages/web/src/lib/components/CommandPalette/CommandPalette.svelte -->
<script lang="ts">
  import { getContext } from 'svelte';
  import type { CommandStore } from '$lib/stores/command.svelte.js';
  import type { ExploreStore } from '$lib/stores/explore.svelte.js';
  import type { GeneratorStore } from '$lib/stores/generator.svelte.js';

  const command = getContext<CommandStore>('commandStore');
  const explore = getContext<ExploreStore>('exploreStore');
  const genStore = getContext<GeneratorStore>('generatorStore');

  let inputEl: HTMLInputElement;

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
```

- [ ] **Step 2: Commit**

```bash
git add packages/web/src/lib/components/CommandPalette/
git commit -m "feat(web): add Command Palette with category search"
```

---

### Task 8: Wire Everything — Layout + Page

**Files:**
- Rewrite: `packages/web/src/routes/+layout.svelte`
- Rewrite: `packages/web/src/routes/+page.svelte`
- Delete: old components (`packages/web/src/lib/components/Layout/AppShell.svelte`, `packages/web/src/lib/components/Canvas/PixelCanvas.svelte`, `packages/web/src/lib/components/Generator/GeneratorPanel.svelte`, `packages/web/src/lib/components/Generator/ParamControl.svelte`, `packages/web/src/lib/components/Gallery/AssetGrid.svelte`)

- [ ] **Step 1: Rewrite layout with all stores + ⌘K listener**

```svelte
<!-- packages/web/src/routes/+layout.svelte -->
<script>
  import { setContext, onMount } from 'svelte';
  import '../app.css';
  import { GeneratorStore } from '$lib/stores/generator.svelte.js';
  import { CanvasStore } from '$lib/stores/canvas.svelte.js';
  import { ExploreStore } from '$lib/stores/explore.svelte.js';
  import { StudioStore } from '$lib/stores/studio.svelte.js';
  import { CommandStore } from '$lib/stores/command.svelte.js';
  import CommandPalette from '$lib/components/CommandPalette/CommandPalette.svelte';
  import StudioOverlay from '$lib/components/Studio/StudioOverlay.svelte';

  const generatorStore = new GeneratorStore();
  const canvasStore = new CanvasStore();
  const exploreStore = new ExploreStore();
  const studioStore = new StudioStore();
  const commandStore = new CommandStore();

  setContext('generatorStore', generatorStore);
  setContext('canvasStore', canvasStore);
  setContext('exploreStore', exploreStore);
  setContext('studioStore', studioStore);
  setContext('commandStore', commandStore);

  function handleKeydown(e) {
    if ((e.metaKey || e.ctrlKey) && e.key === 'k') {
      e.preventDefault();
      commandStore.toggle();
    }
  }

  let { children } = $props();
</script>

<svelte:window onkeydown={handleKeydown} />

<div style="background: var(--bg-gradient); min-height: 100vh;">
  {@render children()}
</div>

<CommandPalette />
<StudioOverlay />
```

- [ ] **Step 2: Rewrite page as immersive gallery**

```svelte
<!-- packages/web/src/routes/+page.svelte -->
<script>
  import Header from '$lib/components/Layout/Header.svelte';
  import FilterBar from '$lib/components/Explore/FilterBar.svelte';
  import SubFilters from '$lib/components/Explore/SubFilters.svelte';
  import AssetGrid from '$lib/components/Explore/AssetGrid.svelte';
</script>

<Header />
<FilterBar />
<SubFilters />
<AssetGrid />
```

- [ ] **Step 3: Remove old components**

```bash
rm -f packages/web/src/lib/components/Layout/AppShell.svelte
rm -f packages/web/src/lib/components/Canvas/PixelCanvas.svelte
rm -f packages/web/src/lib/components/Generator/GeneratorPanel.svelte
rm -f packages/web/src/lib/components/Generator/ParamControl.svelte
rm -rf packages/web/src/lib/components/Gallery/
```

- [ ] **Step 4: Build and verify**

```bash
cd packages/web && pnpm build
```

- [ ] **Step 5: Commit**

```bash
git add packages/web/src/
git commit -m "feat(web): wire new UI — immersive gallery with studio overlay and command palette"
```

---

### Task 9: Visual Verification in Browser

- [ ] **Step 1: Start dev server**

```bash
pnpm dev
```

- [ ] **Step 2: Verify in browser at http://localhost:5173**

Checklist:
- Dark gradient background with immersive feel
- Floating pill filter bar with category tabs
- Size chip sub-filters (16/32/64)
- Asset grid populates with 48 generated assets
- Card hover shows glass overlay with PNG/Edit buttons
- Card click opens Studio overlay with animation
- Studio shows canvas + parameter inspector + variations
- ESC closes studio
- ⌘K opens command palette
- "Load More" generates additional assets
- Responsive: try narrow window

- [ ] **Step 3: Take screenshot and commit**

```bash
git commit --allow-empty -m "chore: verify new UI in browser — all interactions working"
```
