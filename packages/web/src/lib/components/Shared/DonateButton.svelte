<!-- packages/web/src/lib/components/Shared/DonateButton.svelte -->
<script lang="ts">
  import { t } from '$lib/i18n/index.svelte.js';

  let { kofiUsername = '' }: { kofiUsername?: string } = $props();
</script>

{#if kofiUsername}
  <a
    class="donate-btn"
    href="https://ko-fi.com/{kofiUsername}"
    target="_blank"
    rel="noopener noreferrer"
  >
    {t('donate.support')}
  </a>
{/if}

<style>
  .donate-btn {
    display: inline-block;
    padding: 0.45rem 1.1rem;
    border-radius: 999px;
    background: rgba(255, 94, 91, 0.12);
    color: #ff5e5b;
    font-size: 0.875rem;
    font-weight: 500;
    text-decoration: none;
    border: 1px solid rgba(255, 94, 91, 0.25);
    transition: background 0.2s ease, border-color 0.2s ease, transform 0.1s ease;
  }

  .donate-btn:hover {
    background: rgba(255, 94, 91, 0.22);
    border-color: rgba(255, 94, 91, 0.5);
    transform: translateY(-1px);
  }

  .donate-btn:active {
    transform: translateY(0);
  }
</style>
