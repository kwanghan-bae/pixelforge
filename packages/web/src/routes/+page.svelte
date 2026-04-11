<!-- packages/web/src/routes/+page.svelte -->
<script lang="ts">
  import AppShell from '$lib/components/Layout/AppShell.svelte';
  import GeneratorPanel from '$lib/components/Generator/GeneratorPanel.svelte';
  import PixelCanvas from '$lib/components/Canvas/PixelCanvas.svelte';
  import AssetGrid from '$lib/components/Gallery/AssetGrid.svelte';
  import { GeneratorStore } from '$lib/stores/generator.svelte.js';
  import { CanvasStore } from '$lib/stores/canvas.svelte.js';

  const generatorStore = new GeneratorStore();
  const canvasStore = new CanvasStore();
</script>

<AppShell>
  {#snippet sidebar()}
    <GeneratorPanel store={generatorStore} />
  {/snippet}

  {#snippet main()}
    <PixelCanvas {generatorStore} {canvasStore} />
  {/snippet}

  {#snippet bottom()}
    <AssetGrid
      generator={generatorStore.current}
      palette={generatorStore.palette}
    />
  {/snippet}
</AppShell>
