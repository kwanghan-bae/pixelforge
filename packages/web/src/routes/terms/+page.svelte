<!-- packages/web/src/routes/terms/+page.svelte -->
<script lang="ts">
  import { t } from '$lib/i18n/index.svelte.js';
</script>

<div class="legal-page">
  <h1>{t('terms.title')}</h1>

  <section>
    <h2>{t('terms.aboutService')}</h2>
    <p>{t('terms.aboutDesc')}</p>
  </section>

  <section>
    <h2>{t('terms.assetLicenses')}</h2>
    <p>{t('terms.assetLicensesDesc')}</p>
    <ul>
      <li>{t('terms.cc0Desc')}</li>
      <li>{t('terms.ccbyDesc')}</li>
      <li>{t('terms.ccbysaDesc')}</li>
    </ul>
  </section>

  <section>
    <h2>{t('terms.noWarranty')}</h2>
    <p>{t('terms.noWarrantyDesc')}</p>
  </section>

  <section>
    <h2>{t('terms.userResponsibilities')}</h2>
    <ul>
      <li>{t('terms.responsibility1')}</li>
      <li>{t('terms.responsibility2')}</li>
      <li>{t('terms.responsibility3')}</li>
    </ul>
  </section>

  <section>
    <h2>{t('terms.copyrightClaims')}</h2>
    <p>
      {t('terms.copyrightClaimsDesc')}
      <a href="/dmca">DMCA</a>
    </p>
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

  a {
    color: #e94560;
    text-decoration: none;
  }

  a:hover {
    text-decoration: underline;
  }
</style>
