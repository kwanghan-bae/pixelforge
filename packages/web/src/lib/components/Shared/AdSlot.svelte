<!-- packages/web/src/lib/components/Shared/AdSlot.svelte -->
<script lang="ts">
  let { position = 'footer', adClient = '', adSlot = '' }: {
    position?: 'header' | 'inline' | 'footer';
    adClient?: string;
    adSlot?: string;
  } = $props();

  const minHeights: Record<string, string> = {
    header: '90px',
    inline: '250px',
    footer: '90px',
  };

  const hasCredentials = $derived(adClient && adSlot);
  const minHeight = $derived(minHeights[position] ?? '90px');
</script>

{#if hasCredentials}
  <div class="ad-wrapper" style="min-height: {minHeight};">
    <ins
      class="adsbygoogle"
      style="display:block; min-height:{minHeight};"
      data-ad-client={adClient}
      data-ad-slot={adSlot}
      data-ad-format="auto"
      data-full-width-responsive="true"
    ></ins>
  </div>
{:else}
  <div class="ad-placeholder" style="min-height: {minHeight};"></div>
{/if}

<style>
  .ad-wrapper {
    width: 100%;
    display: flex;
    align-items: center;
    justify-content: center;
    border: 1px dashed rgba(233, 69, 96, 0.2);
    border-radius: 8px;
    background: rgba(255, 255, 255, 0.02);
    backdrop-filter: blur(4px);
    overflow: hidden;
  }

  .ad-placeholder {
    display: none;
  }
</style>
