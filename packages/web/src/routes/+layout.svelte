<script lang="ts">
  import { setContext } from 'svelte';
  import '../app.css';
  import { GeneratorStore } from '$lib/stores/generator.svelte.js';
  import { CanvasStore } from '$lib/stores/canvas.svelte.js';

  setContext('generatorStore', new GeneratorStore());
  setContext('canvasStore', new CanvasStore());

  let { children } = $props();
</script>

{@render children()}
