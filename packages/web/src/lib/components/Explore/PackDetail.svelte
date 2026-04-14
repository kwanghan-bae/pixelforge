<!-- packages/web/src/lib/components/Explore/PackDetail.svelte -->
<script lang="ts">
  import { getContext } from 'svelte';
  import type { AssetStore } from '$lib/stores/assets.svelte.js';
  import { t } from '$lib/i18n/index.svelte.js';
  import { assetUrl } from '$lib/config.js';

  const store = getContext<AssetStore>('assetStore');

  let copied = $state(false);

  function close() {
    store.closePack();
  }

  function handleBackdropClick(e: MouseEvent) {
    if (e.target === e.currentTarget) close();
  }

  function handleKeydown(e: KeyboardEvent) {
    if (e.key === 'Escape') close();
  }

  async function copyAttribution() {
    const pack = store.selectedPack;
    if (!pack) return;
    const text = `"${pack.title}" by ${pack.author} (${pack.license})\nSource: ${pack.sourceUrl}\nVia PixelForge`;
    try {
      await navigator.clipboard.writeText(text);
      copied = true;
      setTimeout(() => { copied = false; }, 2000);
    } catch { /* clipboard not available */ }
  }

  function downloadFile(packId: string, filename: string) {
    const a = document.createElement('a');
    a.href = assetUrl(`packs/${packId}/${filename}`);
    a.download = filename;
    a.click();
  }

  function openFile(packId: string, filename: string) {
    window.open(assetUrl(`packs/${packId}/${filename}`), '_blank');
  }

  function formatDate(iso: string): string {
    try {
      return new Date(iso).toLocaleDateString(undefined, { year: 'numeric', month: 'short', day: 'numeric' });
    } catch { return iso; }
  }
</script>

<svelte:window onkeydown={handleKeydown} />

{#if store.selectedPack !== null}
  {@const pack = store.selectedPack}
  <!-- svelte-ignore a11y_click_events_have_key_events a11y_no_static_element_interactions -->
  <div class="backdrop" onclick={handleBackdropClick}>
    <div class="panel" role="dialog" aria-modal="true" aria-label={pack.title}>
      <div class="header">
        <div class="header-left">
          <h2>{pack.title}</h2>
          <div class="header-meta">
            <span class="license-badge">{pack.license}</span>
            <span class="by">by <strong>{pack.author}</strong></span>
            <span class="source-name">{pack.sourceName}</span>
          </div>
          <div class="header-details">
            <a href={pack.sourceUrl} target="_blank" rel="noopener noreferrer" class="source-link">
              {t('pack.viewSource')} ↗
            </a>
            <span class="collected">{t('pack.collected', formatDate(pack.collectedAt))}</span>
            <span class="file-count">{t('pack.files', pack.fileCount)}</span>
          </div>
        </div>
        <div class="header-actions">
          <button class="btn-secondary" onclick={copyAttribution}>
            {copied ? t('pack.copied') : t('pack.copyAttribution')}
          </button>
          <button class="btn-close" onclick={close} aria-label={t('pack.close')}>✕</button>
        </div>
      </div>

      {#if pack.tags.length > 0}
        <div class="tags">
          {#each pack.tags as tag}
            <span class="tag">{tag}</span>
          {/each}
        </div>
      {/if}

      <div class="file-grid">
        {#each pack.files as file}
          <div class="file-card">
            <!-- svelte-ignore a11y_click_events_have_key_events a11y_no_noninteractive_element_interactions -->
            <img
              src={assetUrl(`packs/${pack.id}/${file.name}`)}
              alt={file.name}
              loading="lazy"
              style="image-rendering: pixelated;"
              onclick={() => openFile(pack.id, file.name)}
              title={t('pack.clickFullSize')}
            />
            <div class="file-info">
              <span class="file-name" title={file.name}>{file.name}</span>
              {#if file.w > 0 && file.h > 0}
                <span class="file-dims">{file.w}×{file.h}</span>
              {/if}
            </div>
            <button class="btn-dl" onclick={() => downloadFile(pack.id, file.name)} title="Download">↓</button>
          </div>
        {/each}
      </div>

      {#if pack.sprites && pack.sprites.length > 0}
        <div class="section-divider">
          <div style="display: flex; justify-content: space-between; align-items: center;">
            <div>
              <h3>{t('pack.extractedSprites', pack.sprites.length)}</h3>
              <p class="hint">{t('pack.spritesHint')}</p>
            </div>
            <button class="btn-accent" style="font-size: 12px; padding: 6px 14px; white-space: nowrap;" onclick={async () => {
              if (!pack) return;
              const zip = new (await import('https://cdn.jsdelivr.net/npm/jszip@3.10.1/+esm')).default();
              for (const sprite of pack.sprites) {
                try {
                  const res = await fetch(assetUrl(`packs/${pack.id}/sprites/${sprite.filename}`));
                  if (res.ok) zip.file(sprite.filename, await res.blob());
                } catch {}
              }
              const blob = await zip.generateAsync({ type: 'blob' });
              const a = document.createElement('a');
              a.href = URL.createObjectURL(blob);
              a.download = `${pack.id}_sprites.zip`;
              a.click();
              URL.revokeObjectURL(a.href);
            }}>↓ {t('pack.downloadZip')}</button>
          </div>
        </div>
        <div class="sprites-grid">
          {#each pack.sprites as sprite}
            <div class="sprite-card">
              <img
                src={assetUrl(`packs/${pack.id}/sprites/${sprite.filename}`)}
                alt={sprite.filename}
                loading="lazy"
                style="image-rendering: pixelated;"
              />
              <div class="sprite-info">{sprite.w}×{sprite.h}</div>
              <a
                href={assetUrl(`packs/${pack.id}/sprites/${sprite.filename}`)}
                download={sprite.filename}
                class="sprite-download"
              >↓</a>
            </div>
          {/each}
        </div>
      {/if}
    </div>
  </div>
{/if}

<style>
  .backdrop {
    position: fixed;
    inset: 0;
    background: rgba(0, 0, 0, 0.75);
    backdrop-filter: blur(4px);
    z-index: 200;
    display: flex;
    align-items: flex-start;
    justify-content: center;
    padding: 32px 16px;
    overflow-y: auto;
  }

  .panel {
    background: var(--surface, #12121e);
    border: 1px solid rgba(255, 255, 255, 0.08);
    border-radius: var(--radius-lg, 12px);
    width: 100%;
    max-width: 900px;
    box-shadow: 0 24px 80px rgba(0, 0, 0, 0.6);
    display: flex;
    flex-direction: column;
    overflow: hidden;
  }

  .header {
    display: flex;
    align-items: flex-start;
    justify-content: space-between;
    gap: 16px;
    padding: 20px 24px 16px;
    border-bottom: 1px solid rgba(255, 255, 255, 0.06);
  }

  .header-left {
    display: flex;
    flex-direction: column;
    gap: 6px;
    min-width: 0;
  }

  h2 {
    margin: 0;
    font-size: 18px;
    font-weight: 700;
    color: var(--text-primary);
    white-space: nowrap;
    overflow: hidden;
    text-overflow: ellipsis;
  }

  .header-meta {
    display: flex;
    align-items: center;
    gap: 8px;
    flex-wrap: wrap;
  }

  .license-badge {
    background: rgba(233, 69, 96, 0.18);
    color: #e94560;
    font-size: 10px;
    font-weight: 700;
    padding: 2px 7px;
    border-radius: 4px;
    border: 1px solid rgba(233, 69, 96, 0.25);
    text-transform: uppercase;
  }

  .by {
    font-size: 12px;
    color: var(--text-secondary, #aaa);
  }

  .source-name {
    font-size: 11px;
    color: var(--text-muted);
    opacity: 0.7;
  }

  .header-details {
    display: flex;
    align-items: center;
    gap: 12px;
    flex-wrap: wrap;
  }

  .source-link {
    font-size: 11px;
    color: #7b9cff;
    text-decoration: none;
  }
  .source-link:hover { text-decoration: underline; }

  .collected, .file-count {
    font-size: 11px;
    color: var(--text-muted);
  }

  .header-actions {
    display: flex;
    align-items: center;
    gap: 8px;
    flex-shrink: 0;
  }

  .btn-secondary {
    background: rgba(255, 255, 255, 0.06);
    border: 1px solid rgba(255, 255, 255, 0.1);
    color: var(--text-primary);
    font-size: 11px;
    padding: 6px 12px;
    border-radius: var(--radius-sm, 6px);
    cursor: pointer;
    transition: background var(--transition-fast);
    white-space: nowrap;
  }
  .btn-secondary:hover {
    background: rgba(255, 255, 255, 0.1);
  }

  .btn-close {
    background: rgba(255, 255, 255, 0.04);
    border: 1px solid rgba(255, 255, 255, 0.08);
    color: var(--text-muted);
    font-size: 14px;
    width: 32px;
    height: 32px;
    border-radius: var(--radius-sm, 6px);
    cursor: pointer;
    display: flex;
    align-items: center;
    justify-content: center;
    transition: background var(--transition-fast), color var(--transition-fast);
    flex-shrink: 0;
  }
  .btn-close:hover {
    background: rgba(233, 69, 96, 0.15);
    color: #e94560;
  }

  .tags {
    display: flex;
    gap: 6px;
    flex-wrap: wrap;
    padding: 10px 24px;
    border-bottom: 1px solid rgba(255, 255, 255, 0.04);
  }

  .tag {
    font-size: 10px;
    padding: 2px 7px;
    border-radius: 10px;
    background: rgba(255, 255, 255, 0.06);
    color: var(--text-muted);
    border: 1px solid rgba(255, 255, 255, 0.07);
  }

  .file-grid {
    display: grid;
    grid-template-columns: repeat(auto-fill, minmax(120px, 1fr));
    gap: 8px;
    padding: 16px 20px 20px;
    overflow-y: auto;
    max-height: 60vh;
  }

  @media (min-width: 600px) {
    .file-grid { grid-template-columns: repeat(auto-fill, minmax(140px, 1fr)); }
  }

  .file-card {
    position: relative;
    background: rgba(255, 255, 255, 0.03);
    border: 1px solid rgba(255, 255, 255, 0.05);
    border-radius: var(--radius-sm, 6px);
    overflow: hidden;
    display: flex;
    flex-direction: column;
    transition: border-color var(--transition-fast);
  }
  .file-card:hover {
    border-color: rgba(233, 69, 96, 0.2);
  }

  .file-card img {
    width: 100%;
    aspect-ratio: 1;
    object-fit: contain;
    padding: 6px;
    cursor: pointer;
    background: #0a0a14;
    display: block;
  }

  .file-info {
    padding: 4px 6px 2px;
    display: flex;
    flex-direction: column;
    gap: 1px;
  }

  .file-name {
    font-size: 9px;
    color: var(--text-muted);
    white-space: nowrap;
    overflow: hidden;
    text-overflow: ellipsis;
  }

  .file-dims {
    font-size: 8px;
    color: var(--text-muted);
    opacity: 0.6;
  }

  .btn-dl {
    background: rgba(233, 69, 96, 0.1);
    border: none;
    border-top: 1px solid rgba(255, 255, 255, 0.04);
    color: #e94560;
    font-size: 12px;
    padding: 4px 0;
    cursor: pointer;
    width: 100%;
    transition: background var(--transition-fast);
  }
  .btn-dl:hover {
    background: rgba(233, 69, 96, 0.22);
  }

  .section-divider {
    margin-top: 0;
    padding: 12px 20px 0;
    border-top: 1px solid rgba(255, 255, 255, 0.06);
  }

  .section-divider h3 {
    color: var(--accent, #e94560);
    font-size: 14px;
    font-weight: 500;
    margin: 0;
  }

  .hint {
    font-size: 11px;
    color: var(--text-muted);
    margin-top: 4px;
    margin-bottom: 0;
  }

  .sprites-grid {
    display: grid;
    grid-template-columns: repeat(auto-fill, minmax(60px, 1fr));
    gap: 6px;
    padding: 12px 20px 20px;
    max-height: 300px;
    overflow-y: auto;
  }

  .sprite-card {
    position: relative;
    aspect-ratio: 1;
    background: var(--bg-deep, #0a0a14);
    border: 1px solid rgba(255, 255, 255, 0.05);
    border-radius: var(--radius-sm, 6px);
    display: flex;
    align-items: center;
    justify-content: center;
    padding: 4px;
  }

  .sprite-card img {
    max-width: 100%;
    max-height: 100%;
    object-fit: contain;
  }

  .sprite-info {
    position: absolute;
    bottom: 2px;
    right: 2px;
    font-size: 7px;
    color: var(--text-muted);
    pointer-events: none;
  }

  .sprite-download {
    position: absolute;
    top: 2px;
    right: 2px;
    font-size: 10px;
    color: var(--accent, #e94560);
    text-decoration: none;
    opacity: 0;
    transition: opacity var(--transition-fast, 0.15s ease);
    line-height: 1;
  }

  .sprite-card:hover .sprite-download {
    opacity: 1;
  }
</style>
