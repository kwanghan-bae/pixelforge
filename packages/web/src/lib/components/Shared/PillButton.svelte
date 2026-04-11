<!-- packages/web/src/lib/components/Shared/PillButton.svelte -->
<script lang="ts">
  let { label, icon = '', active = false, onclick }: {
    label: string; icon?: string; active?: boolean; onclick?: () => void;
  } = $props();
</script>

<button class="pill" class:active onclick={onclick}>
  {#if icon}<span>{icon}</span>{/if}
  {label}
</button>
