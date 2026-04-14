<!-- packages/web/src/routes/dmca/+page.svelte -->
<script lang="ts">
  import { t } from '$lib/i18n/index.svelte.js';
</script>

<div class="legal-page">
  <h1>{t('dmca.title')}</h1>
  <p class="updated">{t('dmca.updated')}</p>

  <section>
    <h2>{t('dmca.aboutContent')}</h2>
    <p>{t('dmca.aboutDesc')}</p>
  </section>

  <section>
    <h2>{t('dmca.infringement')}</h2>
    <p>{t('dmca.infringementDesc')}</p>
  </section>

  <section>
    <h2>{t('dmca.howToFile')}</h2>
    <p>{t('dmca.howToFileDesc')}</p>
    <ol>
      <li>{t('dmca.requirement1')}</li>
      <li>{t('dmca.requirement2')}</li>
      <li>{t('dmca.requirement3')}</li>
      <li>{t('dmca.requirement4')}</li>
      <li>{t('dmca.requirement5')}</li>
    </ol>
  </section>

  <section>
    <h2>{t('dmca.responseTime')}</h2>
    <p>{t('dmca.responseDesc')}</p>
  </section>

  <div class="cta">
    <a
      class="btn"
      href="https://github.com/kwanghan-bae/asset-generator/issues/new"
      target="_blank"
      rel="noopener noreferrer"
    >{t('contact.githubIssues')}</a>
  </div>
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

  ol {
    padding-left: 20px;
    margin: 10px 0 0;
  }

  li {
    margin-bottom: 8px;
  }

  .cta {
    margin-top: 8px;
  }

  .btn {
    display: inline-block;
    padding: 8px 18px;
    background: rgba(233, 69, 96, 0.12);
    border: 1px solid rgba(233, 69, 96, 0.4);
    border-radius: 6px;
    font-size: 13px;
    color: #e94560;
    text-decoration: none;
    transition: background 0.15s;
  }

  .btn:hover {
    background: rgba(233, 69, 96, 0.22);
  }
</style>
