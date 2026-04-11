<!-- packages/web/src/lib/components/Studio/StudioOverlay.svelte -->
<script lang="ts">
  import { getContext } from 'svelte';
  import { RNG } from '@pixelforge/core';
  import { BrowserRenderContext } from '$lib/engine/BrowserRenderContext.js';
  import type { StudioStore } from '$lib/stores/studio.svelte.js';
  import type { GeneratorStore } from '$lib/stores/generator.svelte.js';
  import Inspector from './Inspector.svelte';

  const studio = getContext<StudioStore>('studioStore');
  const genStore = getContext<GeneratorStore>('generatorStore');

  let canvasEl = $state<HTMLCanvasElement>(null!);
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
          style="width: 256px; height: 256px; image-rendering: pixelated; border-radius: var(--radius-md); background: var(--bg-deep);"></canvas>

        <div class="variations">
          {#each studio.variations as thumb, i}
            <img src={thumb} alt="variation {i}"
              style="image-rendering: pixelated; cursor: pointer;"
              class="var-thumb"
              onclick={() => {
                if (canvasEl) {
                  const img = new Image();
                  img.onload = () => {
                    const ctx2d = canvasEl.getContext('2d');
                    if (ctx2d) {
                      ctx2d.clearRect(0, 0, canvasEl.width, canvasEl.height);
                      ctx2d.drawImage(img, 0, 0, canvasEl.width, canvasEl.height);
                    }
                  };
                  img.src = thumb;
                }
              }}
              onkeydown={(e) => { if (e.key === 'Enter' || e.key === ' ') e.currentTarget.click(); }}
              role="button"
              tabindex="0"
            />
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
