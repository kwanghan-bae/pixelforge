<!-- packages/web/src/lib/components/Layout/Footer.svelte -->
<script lang="ts">
  import { t } from '$lib/i18n/index.svelte.js';
</script>

<footer>
  <div class="footer-inner">
    <div class="footer-brand">
      <span class="brand-name">{t('footer.brand')}</span>
      <span class="tagline">{t('footer.tagline')}</span>
    </div>

    <nav class="footer-nav">
      <a href="/about">{t('nav.about')}</a>
      <a href="/license-guide">{t('footer.licenseGuide')}</a>
      <a href="/contact">{t('footer.contact')}</a>
      <a href="/privacy">{t('footer.privacy')}</a>
      <a href="/terms">{t('footer.terms')}</a>
      <a href="/dmca">{t('footer.dmca')}</a>
    </nav>

    <p class="copyright">{t('footer.copyright')}</p>
  </div>
</footer>

<style>
  footer {
    margin-top: 64px;
    border-top: 1px solid var(--glass-border);
    background: rgba(10, 10, 26, 0.6);
    backdrop-filter: blur(12px);
    -webkit-backdrop-filter: blur(12px);
  }

  .footer-inner {
    max-width: 960px;
    margin: 0 auto;
    padding: 32px 24px 24px;
    display: flex;
    flex-direction: column;
    align-items: center;
    gap: 20px;
    text-align: center;
  }

  .footer-brand {
    display: flex;
    flex-direction: column;
    gap: 6px;
  }

  .brand-name {
    font-size: 16px;
    font-weight: 200;
    letter-spacing: 4px;
    color: var(--text-primary);
    text-transform: uppercase;
  }

  .tagline {
    font-size: 12px;
    color: var(--text-muted);
  }

  .footer-nav {
    display: flex;
    flex-wrap: wrap;
    justify-content: center;
    gap: 8px 20px;
  }

  .footer-nav a {
    font-size: 12px;
    color: var(--text-muted);
    text-decoration: none;
    transition: color var(--transition-fast);
  }

  .footer-nav a:hover {
    color: var(--accent);
  }

  .copyright {
    font-size: 11px;
    color: var(--text-muted);
    opacity: 0.6;
    max-width: 520px;
    line-height: 1.6;
    margin: 0;
  }
</style>
