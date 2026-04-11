<!-- packages/web/src/lib/components/Layout/AppShell.svelte -->
<script lang="ts">
  import type { Snippet } from 'svelte';

  let { sidebar, main, bottom }: {
    sidebar: Snippet;
    main: Snippet;
    bottom: Snippet;
  } = $props();
</script>

<div class="app-shell">
  <header class="topbar">
    <h1>UniPixel-8 Studio</h1>
    <span class="version">v3.0</span>
  </header>

  <div class="body">
    <aside class="sidebar">
      {@render sidebar()}
    </aside>
    <main class="main">
      {@render main()}
    </main>
  </div>

  <footer class="bottom">
    {@render bottom()}
  </footer>
</div>

<style>
  .app-shell {
    display: flex;
    flex-direction: column;
    height: 100vh;
  }
  .topbar {
    display: flex;
    align-items: center;
    gap: 12px;
    padding: 8px 16px;
    background: var(--bg-secondary);
    border-bottom: 1px solid var(--border);
  }
  .topbar h1 { font-size: 16px; font-weight: 600; }
  .version { font-size: 11px; color: var(--text-secondary); }
  .body {
    display: flex;
    flex: 1;
    overflow: hidden;
  }
  .sidebar {
    width: 260px;
    border-right: 1px solid var(--border);
    background: var(--bg-secondary);
    overflow-y: auto;
  }
  .main {
    flex: 1;
    display: flex;
    justify-content: center;
    align-items: center;
    padding: 24px;
    overflow: auto;
  }
  .bottom {
    border-top: 1px solid var(--border);
    background: var(--bg-secondary);
    max-height: 40vh;
    overflow-y: auto;
  }
</style>
