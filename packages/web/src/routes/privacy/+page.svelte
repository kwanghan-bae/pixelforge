<!-- packages/web/src/routes/privacy/+page.svelte -->
<script lang="ts">
  import { t } from '$lib/i18n/index.svelte.js';
</script>

<div class="legal-page">
  <h1>{t('privacy.title')}</h1>
  <p class="updated">{t('privacy.updated')}</p>

  <section>
    <h2>{t('privacy.infoCollect')}</h2>
    <p>{t('privacy.infoCollectDesc')}</p>
  </section>

  <section>
    <h2>{t('privacy.noCollect')}</h2>
    <ul>
      <li>{t('privacy.noCollectItems.0')}</li>
      <li>{t('privacy.noCollectItems.1')}</li>
      <li>{t('privacy.noCollectItems.2')}</li>
    </ul>
  </section>

  <section>
    <h2>{t('privacy.cookies')}</h2>
    <p>{t('privacy.cookiesDesc')}</p>
  </section>

  <section>
    <h2>{t('privacy.analytics')}</h2>
    <p>{t('privacy.analyticsDesc')}</p>
  </section>

  <section>
    <h2>{t('privacy.affiliate')}</h2>
    <p>{t('privacy.affiliateDesc')}</p>
  </section>

  <section>
    <h2>{t('privacy.thirdParty')}</h2>
    <p>{t('privacy.thirdPartyDesc')}</p>
  </section>

  <section>
    <h2>{t('privacy.contactInfo')}</h2>
    <p>{t('privacy.contactDesc')}</p>
  </section>
</div>

<style>
  .legal-page {
    max-width: 700px;
    margin: 0 auto;
    padding: 48px 24px 80px;
    color: var(--text-primary);
  }

  h1 {
    font-size: 28px;
    font-weight: 600;
    color: #e94560;
    margin-bottom: 8px;
  }

  .updated {
    font-size: 12px;
    color: var(--text-muted);
    margin-bottom: 40px;
  }

  section {
    margin-bottom: 36px;
  }

  h2 {
    font-size: 16px;
    font-weight: 600;
    color: #e94560;
    margin-bottom: 10px;
  }

  p, li {
    font-size: 14px;
    line-height: 1.8;
    color: var(--text-muted);
  }

  ul {
    padding-left: 20px;
    margin: 0;
  }

  li {
    margin-bottom: 6px;
  }
</style>
