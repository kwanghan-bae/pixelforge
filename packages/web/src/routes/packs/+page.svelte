<!-- packages/web/src/routes/packs/+page.svelte -->
<script>
  import Header from '$lib/components/Layout/Header.svelte';
  import { t } from '$lib/i18n/index.svelte.js';
</script>

<Header />
<div style="padding: 80px 24px; text-align: center;">
  <h2 style="color: var(--text-primary); font-size: 24px; font-weight: 300;">{t('packs.title')}</h2>
  <p style="color: var(--text-muted); margin-top: 12px;">{t('packs.comingSoon')}</p>
  <a href="/" style="color: var(--accent); margin-top: 24px; display: inline-block;">{t('packs.backToGallery')}</a>
</div>
