<!-- packages/web/src/routes/about/+page.svelte -->
<script lang="ts">
  import { t } from '$lib/i18n/index.svelte.js';
</script>

<div class="legal-page">
  <h1>{t('about.title')}</h1>

  <section>
    <h2>{t('about.whatIs')}</h2>
    <p>{t('about.whatIsDesc')}</p>
  </section>

  <section>
    <h2>{t('about.mission')}</h2>
    <p>{t('about.missionDesc')}</p>
  </section>

  <section>
    <h2>{t('about.howItWorks')}</h2>
    <p>{t('about.howItWorksDesc')}</p>
  </section>

  <section>
    <h2>{t('about.extraction')}</h2>
    <p>{t('about.extractionDesc')}</p>
  </section>

  <section>
    <h2>{t('about.sourcesTitle')}</h2>
    <div class="source-cards">
      <a class="source-card" href="https://opengameart.org" target="_blank" rel="noopener noreferrer">
        <span class="source-name">OpenGameArt.org</span>
        <span class="source-desc">{t('about.sourceOGA')}</span>
      </a>
      <a class="source-card" href="https://kenney.nl" target="_blank" rel="noopener noreferrer">
        <span class="source-name">Kenney.nl</span>
        <span class="source-desc">{t('about.sourceKenney')}</span>
      </a>
      <a class="source-card" href="https://game-icons.net" target="_blank" rel="noopener noreferrer">
        <span class="source-name">game-icons.net</span>
        <span class="source-desc">{t('about.sourceGameIcons')}</span>
      </a>
    </div>
  </section>

  <section>
    <h2>{t('about.licenses')}</h2>
    <p>
      <strong>CC0:</strong> {t('about.license.cc0')}<br/>
      <strong>CC-BY:</strong> {t('about.license.ccby')}
    </p>
    <p class="license-link">
      <a href="/license-guide">{t('footer.licenseGuide')} →</a>
    </p>
  </section>

  <section>
    <h2>{t('about.forArtists')}</h2>
    <p>{t('about.forArtistsDesc')}</p>
    <p class="license-link"><a href="/dmca">{t('footer.dmca')} →</a></p>
  </section>

  <section>
    <h2>{t('about.techStack')}</h2>
    <p>{t('about.techStackDesc')}</p>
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

  .source-cards {
    display: flex;
    flex-direction: column;
    gap: 10px;
    margin-top: 4px;
  }

  .source-card {
    display: flex;
    flex-direction: column;
    gap: 2px;
    padding: 14px 16px;
    background: var(--surface-2, rgba(255,255,255,0.04));
    border: 1px solid var(--border, rgba(255,255,255,0.08));
    border-radius: 8px;
    text-decoration: none;
    transition: border-color 0.15s;
  }

  .source-card:hover {
    border-color: #e94560;
  }

  .source-name {
    font-size: 14px;
    font-weight: 600;
    color: #e94560;
  }

  .source-desc {
    font-size: 13px;
    line-height: 1.6;
    color: var(--text-muted);
  }

  .license-link {
    margin-top: 10px;
  }

  .license-link a, p a {
    color: #e94560;
    text-decoration: none;
  }

  .license-link a:hover, p a:hover {
    text-decoration: underline;
  }
</style>
