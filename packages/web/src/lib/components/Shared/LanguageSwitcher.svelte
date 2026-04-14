<!-- packages/web/src/lib/components/Shared/LanguageSwitcher.svelte -->
<script lang="ts">
  import { locale } from '$lib/i18n/index.svelte.js';
</script>

<button class="lang-toggle" onclick={() => locale.toggle()} aria-label="Toggle language">
  {locale.current === 'ko' ? 'KO' : 'EN'}
</button>

<style>
  .lang-toggle {
    background: var(--glass-bg);
    border: 1px solid var(--glass-border);
    padding: 4px 10px;
    border-radius: var(--radius-pill);
    font-size: 11px;
    color: var(--accent);
    cursor: pointer;
    font-weight: 600;
    letter-spacing: 0.5px;
    transition: background var(--transition-fast), border-color var(--transition-fast);
  }
  .lang-toggle:hover {
    background: var(--accent-soft);
    border-color: var(--accent);
  }
</style>
