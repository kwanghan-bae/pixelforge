<!-- packages/web/src/routes/contact/+page.svelte -->
<script lang="ts">
  import { t } from '$lib/i18n/index.svelte.js';
</script>

<div class="legal-page">
  <h1>{t('contact.title')}</h1>

  <section>
    <h2>{t('contact.general')}</h2>
    <p>{t('contact.generalDesc')}</p>
    <a
      class="btn"
      href="https://github.com/kwanghan-bae/asset-generator/issues/new"
      target="_blank"
      rel="noopener noreferrer"
    >{t('contact.githubIssues')}</a>
  </section>

  <section>
    <h2>{t('contact.copyright')}</h2>
    <p>
      {t('contact.copyrightDesc')}
      <a href="/dmca">DMCA</a>
    </p>
  </section>

  <section>
    <h2>{t('contact.submission')}</h2>
    <p>{t('contact.submissionDesc')}</p>
  </section>

  <section>
    <h2>{t('contact.advertising')}</h2>
    <p>{t('contact.advertisingDesc')}</p>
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

  p {
    font-size: 14px;
    line-height: 1.8;
    color: var(--text-muted);
  }

  a {
    color: #e94560;
    text-decoration: none;
  }

  a:hover {
    text-decoration: underline;
  }

  .btn {
    display: inline-block;
    margin-top: 12px;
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
    text-decoration: none;
  }
</style>
