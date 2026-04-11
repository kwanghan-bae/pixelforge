<!-- packages/web/src/lib/components/Canvas/PixelCanvas.svelte -->
<script lang="ts">
  import { getContext } from 'svelte';
  import { RNG } from '@unipixel/core';
  import { BrowserRenderContext } from '$lib/engine/BrowserRenderContext.js';
  import type { GeneratorStore } from '$lib/stores/generator.svelte.js';
  import type { CanvasStore } from '$lib/stores/canvas.svelte.js';

  const generatorStore = getContext<GeneratorStore>('generatorStore');
  const canvasStore = getContext<CanvasStore>('canvasStore');

  let canvasEl: HTMLCanvasElement;
  let renderCtx: BrowserRenderContext | null = null;

  function initContext() {
    if (!canvasEl) return;
    renderCtx = new BrowserRenderContext(
      canvasEl,
      canvasStore.canvasSize,
      canvasStore.canvasSize,
      generatorStore.palette,
    );
  }

  async function generate() {
    if (!generatorStore.current || !renderCtx) return;
    generatorStore.isGenerating = true;
    try {
      renderCtx.clear();
      const rng = new RNG(generatorStore.seed);
      await generatorStore.current.generate(renderCtx, rng, generatorStore.params);
    } catch (e) {
      console.error('[Generate Error]', e);
    } finally {
      generatorStore.isGenerating = false;
    }
  }

  $effect(() => {
    if (canvasEl) initContext();
  });

  // Re-generate when params or current generator changes
  $effect(() => {
    // Touch reactive dependencies
    const _gen = generatorStore.current;
    const _params = generatorStore.params;
    const _seed = generatorStore.seed;
    if (_gen && renderCtx) generate();
  });

  function handleDownload() {
    if (!renderCtx) return;
    const link = document.createElement('a');
    link.download = `unipixel-${Date.now()}.png`;
    link.href = renderCtx.getCanvas().toDataURL('image/png');
    link.click();
  }
</script>

<div class="canvas-wrapper">
  <canvas
    bind:this={canvasEl}
    width={canvasStore.canvasSize}
    height={canvasStore.canvasSize}
    style="width: {canvasStore.canvasSize * canvasStore.zoom}px; height: {canvasStore.canvasSize * canvasStore.zoom}px; image-rendering: pixelated;"
  ></canvas>

  <div class="canvas-controls">
    <button onclick={() => canvasStore.zoomOut()}>-</button>
    <span>{canvasStore.zoom}x</span>
    <button onclick={() => canvasStore.zoomIn()}>+</button>
    <button onclick={handleDownload}>PNG</button>
  </div>
</div>

<style>
  .canvas-wrapper {
    display: flex;
    flex-direction: column;
    align-items: center;
    gap: 8px;
  }
  canvas {
    background: var(--canvas-bg);
    border: 1px solid var(--border);
  }
  .canvas-controls {
    display: flex;
    gap: 8px;
    align-items: center;
  }
  .canvas-controls span {
    font-size: 12px;
    min-width: 30px;
    text-align: center;
  }
</style>
