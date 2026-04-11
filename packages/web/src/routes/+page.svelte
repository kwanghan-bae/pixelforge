<!-- packages/web/src/routes/+page.svelte -->
<script lang="ts">
  import { getContext } from 'svelte';
  import AppShell from '$lib/components/Layout/AppShell.svelte';
  import GeneratorPanel from '$lib/components/Generator/GeneratorPanel.svelte';
  import PixelCanvas from '$lib/components/Canvas/PixelCanvas.svelte';
  import AssetGrid from '$lib/components/Gallery/AssetGrid.svelte';
  import type { GeneratorStore } from '$lib/stores/generator.svelte.js';
  import type { CanvasStore } from '$lib/stores/canvas.svelte.js';

  const generatorStore = getContext<GeneratorStore>('generatorStore');
  const canvasStore = getContext<CanvasStore>('canvasStore');
</script>

<AppShell>
  {#snippet sidebar()}
    <GeneratorPanel />
  {/snippet}

  {#snippet main()}
    <PixelCanvas />
  {/snippet}

  {#snippet bottom()}
    <AssetGrid />
  {/snippet}
</AppShell>
