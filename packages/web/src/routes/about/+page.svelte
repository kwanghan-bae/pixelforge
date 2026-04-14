<!-- packages/web/src/routes/about/+page.svelte -->
<script>
  import Header from '$lib/components/Layout/Header.svelte';
</script>

<Header />
<div style="max-width: 640px; margin: 0 auto; padding: 40px 24px;">
  <h2 style="color: var(--text-primary); font-weight: 300;">About PixelForge</h2>
  <p style="color: var(--text-secondary); margin-top: 16px; line-height: 1.7;">
    PixelForge collects free 2D game assets from across the internet and makes them easy to browse and download.
    All assets are sourced from CC0 (public domain) or CC-BY (attribution required) licensed creators.
  </p>
  <h3 style="color: var(--text-primary); margin-top: 32px; font-weight: 400;">Sources</h3>
  <ul style="color: var(--text-secondary); margin-top: 8px; line-height: 2;">
    <li><a href="https://opengameart.org" style="color: var(--accent);">OpenGameArt.org</a> — CC0 / CC-BY</li>
    <li><a href="https://kenney.nl" style="color: var(--accent);">Kenney.nl</a> — CC0 (40,000+ assets)</li>
    <li><a href="https://game-icons.net" style="color: var(--accent);">game-icons.net</a> — CC-BY-3.0 (4,000+ icons)</li>
  </ul>
  <h3 style="color: var(--text-primary); margin-top: 32px; font-weight: 400;">Licenses</h3>
  <p style="color: var(--text-secondary); margin-top: 8px; line-height: 1.7;">
    <strong>CC0:</strong> Free to use, no attribution required.<br/>
    <strong>CC-BY:</strong> Free to use, credit the author (shown on each asset card).
  </p>
</div>
