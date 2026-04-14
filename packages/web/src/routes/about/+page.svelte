<!-- packages/web/src/routes/about/+page.svelte -->
<script>
  import Header from '$lib/components/Layout/Header.svelte';
  import { t } from '$lib/i18n/index.js';
</script>

<Header />
<div style="max-width: 640px; margin: 0 auto; padding: 40px 24px;">
  <h2 style="color: var(--text-primary); font-weight: 300;">{t('about.title')}</h2>
  <p style="color: var(--text-secondary); margin-top: 16px; line-height: 1.7;">
    {t('about.description')}
  </p>
  <h3 style="color: var(--text-primary); margin-top: 32px; font-weight: 400;">{t('about.sources')}</h3>
  <ul style="color: var(--text-secondary); margin-top: 8px; line-height: 2;">
    <li><a href="https://opengameart.org" style="color: var(--accent);">OpenGameArt.org</a> — CC0 / CC-BY</li>
    <li><a href="https://kenney.nl" style="color: var(--accent);">Kenney.nl</a> — CC0 (40,000+ assets)</li>
    <li><a href="https://game-icons.net" style="color: var(--accent);">game-icons.net</a> — CC-BY-3.0 (4,000+ icons)</li>
  </ul>
  <h3 style="color: var(--text-primary); margin-top: 32px; font-weight: 400;">{t('about.licenses')}</h3>
  <p style="color: var(--text-secondary); margin-top: 8px; line-height: 1.7;">
    <strong>CC0:</strong> {t('about.license.cc0')}<br/>
    <strong>CC-BY:</strong> {t('about.license.ccby')}
  </p>
</div>
