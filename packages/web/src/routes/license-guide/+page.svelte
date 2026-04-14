<!-- packages/web/src/routes/license-guide/+page.svelte -->
<script lang="ts">
  import { t } from '$lib/i18n/index.svelte.js';
</script>

<div class="legal-page">
  <h1>{t('license.title')}</h1>
  <p class="subtitle">{t('license.subtitle')}</p>

  <!-- CC0 -->
  <div class="license-card">
    <div class="badge badge-cc0">CC0</div>
    <h2>{t('license.cc0Title')}</h2>
    <p><strong>{t('license.cc0Can')}</strong></p>
    <p class="must">{t('license.cc0Must')}</p>
    <p class="example">{t('license.cc0Example')}</p>
  </div>

  <!-- CC-BY -->
  <div class="license-card">
    <div class="badge badge-ccby">CC-BY</div>
    <h2>{t('license.ccbyTitle')}</h2>
    <p><strong>{t('license.ccbyCan')}</strong></p>
    <p class="must">{t('license.ccbyMust')}</p>
    <p class="example">{t('license.ccbyExample')}</p>
  </div>

  <!-- CC-BY-SA -->
  <div class="license-card">
    <div class="badge badge-ccbysa">CC-BY-SA</div>
    <h2>{t('license.ccbysaTitle')}</h2>
    <p><strong>{t('license.ccbysaCan')}</strong></p>
    <p class="must">{t('license.ccbysaMust')}</p>
    <p class="example">{t('license.ccbysaExample')}</p>
  </div>

  <!-- Quick reference table -->
  <section class="quick-ref">
    <h2>{t('license.quickRef')}</h2>
    <div class="table-wrap">
      <table>
        <thead>
          <tr>
            <th></th>
            <th>CC0</th>
            <th>CC-BY</th>
            <th>CC-BY-SA</th>
          </tr>
        </thead>
        <tbody>
          <tr>
            <td>{t('license.commercial')}</td>
            <td class="yes">{t('license.yes')}</td>
            <td class="yes">{t('license.yes')}</td>
            <td class="yes">{t('license.yes')}</td>
          </tr>
          <tr>
            <td>{t('license.attribution')}</td>
            <td class="no">{t('license.notRequired')}</td>
            <td class="req">{t('license.required')}</td>
            <td class="req">{t('license.required')}</td>
          </tr>
          <tr>
            <td>{t('license.shareAlike')}</td>
            <td class="no">{t('license.no')}</td>
            <td class="no">{t('license.no')}</td>
            <td class="req">{t('license.required')}</td>
          </tr>
        </tbody>
      </table>
    </div>
  </section>

  <!-- Copy Attribution feature callout -->
  <section class="callout">
    <h2>{t('license.copyFeature')}</h2>
    <p>{t('license.copyFeatureDesc')}</p>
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

  .subtitle {
    font-size: 14px;
    color: var(--text-muted);
    margin-bottom: 40px;
  }

  .license-card {
    background: var(--glass-bg);
    border: 1px solid var(--glass-border);
    border-radius: 10px;
    padding: 24px;
    margin-bottom: 20px;
    position: relative;
  }

  .badge {
    display: inline-block;
    font-size: 11px;
    font-weight: 700;
    letter-spacing: 1px;
    padding: 3px 10px;
    border-radius: 20px;
    margin-bottom: 10px;
  }

  .badge-cc0 {
    background: rgba(52, 199, 89, 0.18);
    color: #34c759;
    border: 1px solid rgba(52, 199, 89, 0.35);
  }

  .badge-ccby {
    background: rgba(0, 122, 255, 0.18);
    color: #4f9eff;
    border: 1px solid rgba(0, 122, 255, 0.35);
  }

  .badge-ccbysa {
    background: rgba(255, 159, 10, 0.18);
    color: #ff9f0a;
    border: 1px solid rgba(255, 159, 10, 0.35);
  }

  h2 {
    font-size: 16px;
    font-weight: 600;
    color: var(--text-primary);
    margin-bottom: 8px;
  }

  p {
    font-size: 14px;
    line-height: 1.7;
    color: var(--text-muted);
    margin: 4px 0;
  }

  .must {
    font-size: 13px;
    color: var(--text-muted);
    opacity: 0.7;
  }

  .example {
    font-size: 12px;
    font-style: italic;
    color: var(--text-muted);
    opacity: 0.6;
    margin-top: 8px;
  }

  .quick-ref {
    margin-top: 40px;
    margin-bottom: 36px;
  }

  .quick-ref h2 {
    font-size: 16px;
    font-weight: 600;
    color: #e94560;
    margin-bottom: 16px;
  }

  .table-wrap {
    overflow-x: auto;
  }

  table {
    width: 100%;
    border-collapse: collapse;
    font-size: 13px;
  }

  th, td {
    padding: 10px 14px;
    text-align: center;
    border-bottom: 1px solid var(--glass-border);
  }

  th {
    color: var(--text-muted);
    font-weight: 600;
    font-size: 12px;
    letter-spacing: 0.5px;
  }

  td:first-child {
    text-align: left;
    color: var(--text-primary);
  }

  .yes { color: #34c759; font-weight: 600; }
  .req { color: #ff9f0a; font-weight: 600; }
  .no  { color: var(--text-muted); opacity: 0.6; }

  .callout {
    background: rgba(233, 69, 96, 0.06);
    border: 1px solid rgba(233, 69, 96, 0.2);
    border-radius: 10px;
    padding: 24px;
    margin-top: 8px;
  }

  .callout h2 {
    color: #e94560;
    margin-bottom: 10px;
  }
</style>
