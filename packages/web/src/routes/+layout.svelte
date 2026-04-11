<script>
  import { setContext } from 'svelte';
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
