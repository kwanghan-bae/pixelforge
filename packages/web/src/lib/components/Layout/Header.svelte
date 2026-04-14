<!-- packages/web/src/lib/components/Layout/Header.svelte -->
<script lang="ts">
  import { getContext } from 'svelte';
  import type { CommandStore } from '$lib/stores/command.svelte.js';
  const command = getContext<CommandStore>('commandStore');
</script>

<header>
  <div class="logo">PIXELFORGE</div>
  <nav>
    <a href="/" class="nav-link active">Explore</a>
    <a href="/packs" class="nav-link">Packs</a>
    <a href="/about" class="nav-link">About</a>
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
