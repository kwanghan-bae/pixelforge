<script lang="ts">
  import { setContext } from 'svelte';
  import '../app.css';
  import { AssetStore } from '$lib/stores/assets.svelte.js';
  import { CommandStore } from '$lib/stores/command.svelte.js';
  import CommandPalette from '$lib/components/CommandPalette/CommandPalette.svelte';
  import PackDetail from '$lib/components/Explore/PackDetail.svelte';
  import Footer from '$lib/components/Layout/Footer.svelte';

  const assetStore = new AssetStore();
  const commandStore = new CommandStore();
  setContext('assetStore', assetStore);
  setContext('commandStore', commandStore);

  // Init progressive loading
  assetStore.init();

  function handleKeydown(e: KeyboardEvent) {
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
  <Footer />
</div>
<CommandPalette />
<PackDetail />
