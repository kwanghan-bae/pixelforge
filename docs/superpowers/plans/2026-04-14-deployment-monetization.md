# PixelForge Deployment + Monetization Implementation Plan

> **For agentic workers:** REQUIRED SUB-SKILL: Use superpowers:subagent-driven-development (recommended) or superpowers:executing-plans to implement this plan task-by-task. Steps use checkbox (`- [ ]`) syntax for tracking.

**Goal:** Deploy PixelForge to Cloudflare Pages + R2, automate daily collection via GitHub Actions, add legal/ad-ready pages, and integrate ad slot infrastructure for monetization.

**Architecture:** Externalize asset image URLs behind a configurable base URL (for R2 migration), add wrangler-based R2 sync script, create GitHub Actions workflows for deploy and daily collection, add required legal pages (Privacy, Terms, Contact, DMCA, License Guide), integrate ad slot components into layout, and improve SEO.

**Tech Stack:** SvelteKit 5 (adapter-static), Cloudflare Pages, Cloudflare R2, wrangler CLI, GitHub Actions, TypeScript

---

## File Structure

### New Files
| File | Responsibility |
|------|---------------|
| `packages/web/src/lib/config.ts` | Centralized config: asset base URL, site metadata |
| `tools/r2-sync.ts` | Script to sync local assets directory to R2 bucket |
| `wrangler.toml` | Cloudflare Pages + R2 bucket configuration |
| `.github/workflows/deploy.yml` | Push-to-main deploy workflow |
| `.github/workflows/daily-collect.yml` | Daily cron: collect + build + deploy |
| `packages/web/src/routes/privacy/+page.svelte` | Privacy Policy page |
| `packages/web/src/routes/contact/+page.svelte` | Contact page |
| `packages/web/src/routes/terms/+page.svelte` | Terms of Service page |
| `packages/web/src/routes/dmca/+page.svelte` | DMCA / Takedown page |
| `packages/web/src/routes/license-guide/+page.svelte` | License Guide page |
| `packages/web/src/lib/components/Shared/AdSlot.svelte` | Configurable ad slot component |
| `packages/web/src/lib/components/Shared/DonateButton.svelte` | Ko-fi / donation button |
| `packages/web/src/lib/components/Layout/Footer.svelte` | Site footer with legal links |

### Modified Files
| File | Change |
|------|--------|
| `packages/web/src/lib/stores/assets.svelte.ts` | Use `config.assetBaseUrl` for index fetch and preview URLs |
| `packages/web/src/lib/components/Explore/PackDetail.svelte` | Use `config.assetBaseUrl` for all image paths |
| `packages/web/src/lib/components/Explore/AssetCard.svelte` | Use `config.assetBaseUrl` for preview image |
| `packages/web/src/routes/+layout.svelte` | Add Footer, ad slots |
| `packages/web/src/routes/about/+page.svelte` | Enhance content for AdSense |
| `packages/web/src/app.html` | SEO meta tags, OpenGraph |
| `packages/web/static/robots.txt` | Add sitemap reference |
| `packages/web/package.json` | Add `wrangler` dev dependency |

---

### Task 1: Asset URL Configuration Module

Externalize all hardcoded `/assets/` paths behind a configurable base URL. This is the foundation for R2 migration — when R2 is ready, change one env var and all image URLs update.

**Files:**
- Create: `packages/web/src/lib/config.ts`
- Modify: `packages/web/src/lib/stores/assets.svelte.ts`
- Modify: `packages/web/src/lib/components/Explore/PackDetail.svelte`
- Modify: `packages/web/src/lib/components/Explore/AssetCard.svelte`

- [ ] **Step 1: Create config module**

```typescript
// packages/web/src/lib/config.ts

/**
 * Asset base URL — points to local /assets in dev, R2 bucket in production.
 * Set via VITE_ASSET_BASE_URL environment variable.
 * Trailing slash is stripped.
 */
const raw = import.meta.env.VITE_ASSET_BASE_URL as string | undefined;
export const ASSET_BASE_URL = raw ? raw.replace(/\/+$/, '') : '/assets';

/** Build full asset path from relative path like "packs/pack_oga_0/preview.png" */
export function assetUrl(relativePath: string): string {
  return `${ASSET_BASE_URL}/${relativePath}`;
}
```

- [ ] **Step 2: Update AssetStore to use config**

In `packages/web/src/lib/stores/assets.svelte.ts`, find the index fetch URL and preview URL construction. Replace hardcoded `/assets/` with the config function.

Current pattern (around line 101):
```typescript
const res = await fetch(`/assets/index/${type}.json`);
```

Change to:
```typescript
import { assetUrl } from '$lib/config.js';
// ...
const res = await fetch(assetUrl(`index/${type}.json`));
```

Also find the preview URL construction (around line 170):
```typescript
preview: `/assets/packs/${packId}/preview.png`
```

Change to:
```typescript
preview: assetUrl(`packs/${packId}/preview.png`)
```

Search the file for every occurrence of `/assets/` and replace with `assetUrl()`.

- [ ] **Step 3: Update PackDetail.svelte to use config**

In `packages/web/src/lib/components/Explore/PackDetail.svelte`, import config and replace all hardcoded image paths.

Add import:
```typescript
import { assetUrl } from '$lib/config.js';
```

Replace all occurrences (lines 95, 125, 142, 149):
```svelte
<!-- Before -->
src="/assets/packs/{pack.id}/{file.name}"
href="/assets/packs/{pack.id}/sprites/{sprite.filename}"

<!-- After -->
src={assetUrl(`packs/${pack.id}/${file.name}`)}
href={assetUrl(`packs/${pack.id}/sprites/${sprite.filename}`)}
```

There are 6 occurrences in this file. Replace all of them.

- [ ] **Step 4: Update AssetCard.svelte to use config**

In `packages/web/src/lib/components/Explore/AssetCard.svelte`, find the preview image src (around line 24):

```svelte
<!-- Before -->
src={pack.preview}

<!-- After — no change needed IF the store already builds full URLs -->
```

If the store's preview field already uses `assetUrl()` from Step 2, AssetCard needs no changes. Verify by reading the store code. If AssetCard has any direct `/assets/` references, update them.

- [ ] **Step 5: Build to verify**

```bash
cd /Users/joel/Desktop/git/tools/asset-generator && pnpm build
```

Expected: Build succeeds with no errors.

- [ ] **Step 6: Commit**

```bash
git add packages/web/src/lib/config.ts packages/web/src/lib/stores/assets.svelte.ts packages/web/src/lib/components/Explore/PackDetail.svelte packages/web/src/lib/components/Explore/AssetCard.svelte
git commit -m "feat: externalize asset URLs behind VITE_ASSET_BASE_URL config"
```

---

### Task 2: Wrangler Configuration + R2 Sync Script

Create the Cloudflare configuration and a script to sync local assets to R2.

**Files:**
- Create: `wrangler.toml`
- Create: `tools/r2-sync.ts`
- Modify: `packages/web/package.json` (add wrangler)

- [ ] **Step 1: Add wrangler to devDependencies**

```bash
cd /Users/joel/Desktop/git/tools/asset-generator && pnpm add -Dw wrangler
```

- [ ] **Step 2: Create wrangler.toml**

```toml
# wrangler.toml — Cloudflare Pages + R2 configuration
# Pages project is configured via dashboard; this file is for R2 and wrangler CLI.

name = "pixelforge"
compatibility_date = "2024-12-01"

# R2 bucket for asset images
[[r2_buckets]]
binding = "ASSETS_BUCKET"
bucket_name = "pixelforge-assets"
```

- [ ] **Step 3: Create R2 sync script**

```typescript
// tools/r2-sync.ts
// Syncs local asset files to Cloudflare R2 bucket.
// Usage: npx tsx tools/r2-sync.ts [--dry-run]
//
// Requires CLOUDFLARE_API_TOKEN and CLOUDFLARE_ACCOUNT_ID env vars.
// Reads from packages/web/static/assets/ and uploads to R2 bucket "pixelforge-assets".

import { execSync } from 'child_process';
import fs from 'fs';
import path from 'path';

const ASSETS_DIR = path.resolve('packages/web/static/assets');
const BUCKET = 'pixelforge-assets';
const DRY_RUN = process.argv.includes('--dry-run');

function getAllFiles(dir: string, base: string = ''): string[] {
  const entries = fs.readdirSync(dir, { withFileTypes: true });
  const files: string[] = [];
  for (const entry of entries) {
    const rel = path.join(base, entry.name);
    if (entry.isDirectory()) {
      files.push(...getAllFiles(path.join(dir, entry.name), rel));
    } else {
      files.push(rel);
    }
  }
  return files;
}

async function main() {
  if (!fs.existsSync(ASSETS_DIR)) {
    console.error(`Assets directory not found: ${ASSETS_DIR}`);
    process.exit(1);
  }

  const files = getAllFiles(ASSETS_DIR);
  console.log(`Found ${files.length} files to sync`);

  // Filter to image and JSON files only
  const syncable = files.filter(f =>
    f.endsWith('.png') || f.endsWith('.jpg') || f.endsWith('.json')
  );
  console.log(`Syncing ${syncable.length} files (png/jpg/json)`);

  let uploaded = 0;
  let skipped = 0;

  for (const file of syncable) {
    const localPath = path.join(ASSETS_DIR, file);
    const r2Key = file; // Keep relative path as R2 key

    if (DRY_RUN) {
      console.log(`[DRY RUN] Would upload: ${r2Key}`);
      uploaded++;
      continue;
    }

    try {
      execSync(
        `npx wrangler r2 object put "${BUCKET}/${r2Key}" --file="${localPath}" --content-type="${getContentType(file)}"`,
        { stdio: 'pipe' }
      );
      uploaded++;
      if (uploaded % 50 === 0) {
        console.log(`  Uploaded ${uploaded}/${syncable.length}...`);
      }
    } catch (err) {
      console.error(`  Failed to upload ${r2Key}: ${err}`);
      skipped++;
    }
  }

  console.log(`\nDone: ${uploaded} uploaded, ${skipped} failed`);
}

function getContentType(file: string): string {
  if (file.endsWith('.png')) return 'image/png';
  if (file.endsWith('.jpg') || file.endsWith('.jpeg')) return 'image/jpeg';
  if (file.endsWith('.json')) return 'application/json';
  return 'application/octet-stream';
}

main().catch(console.error);
```

- [ ] **Step 4: Add sync script to package.json**

In root `package.json`, add to scripts:

```json
"r2-sync": "tsx tools/r2-sync.ts"
```

- [ ] **Step 5: Commit**

```bash
git add wrangler.toml tools/r2-sync.ts package.json pnpm-lock.yaml
git commit -m "feat: add wrangler config and R2 sync script for Cloudflare deployment"
```

---

### Task 3: GitHub Actions — Deploy Workflow

Create a workflow that deploys to Cloudflare Pages on push to main.

**Files:**
- Create: `.github/workflows/deploy.yml`

- [ ] **Step 1: Create deploy workflow**

```yaml
# .github/workflows/deploy.yml
name: Deploy to Cloudflare Pages

on:
  push:
    branches: [main]
  workflow_dispatch: {}

jobs:
  deploy:
    runs-on: ubuntu-latest
    permissions:
      contents: read
      deployments: write

    steps:
      - uses: actions/checkout@v4

      - uses: pnpm/action-setup@v4
        with:
          version: 9

      - uses: actions/setup-node@v4
        with:
          node-version: 20
          cache: pnpm

      - run: pnpm install --frozen-lockfile

      - run: pnpm build

      - name: Deploy to Cloudflare Pages
        uses: cloudflare/wrangler-action@v3
        with:
          apiToken: ${{ secrets.CLOUDFLARE_API_TOKEN }}
          accountId: ${{ secrets.CLOUDFLARE_ACCOUNT_ID }}
          command: pages deploy packages/web/build --project-name=pixelforge
```

- [ ] **Step 2: Commit**

```bash
git add .github/workflows/deploy.yml
git commit -m "ci: add Cloudflare Pages deploy workflow on push to main"
```

---

### Task 4: GitHub Actions — Daily Collection Workflow

Create a cron workflow that collects new assets, syncs to R2, builds, and deploys daily.

**Files:**
- Create: `.github/workflows/daily-collect.yml`

- [ ] **Step 1: Create daily collection workflow**

```yaml
# .github/workflows/daily-collect.yml
name: Daily Collection & Deploy

on:
  schedule:
    - cron: '0 19 * * *'  # UTC 19:00 = KST 04:00
  workflow_dispatch: {}     # Manual trigger

jobs:
  collect-and-deploy:
    runs-on: ubuntu-latest
    permissions:
      contents: write
      deployments: write

    steps:
      - uses: actions/checkout@v4
        with:
          token: ${{ secrets.GITHUB_TOKEN }}

      - uses: pnpm/action-setup@v4
        with:
          version: 9

      - uses: actions/setup-node@v4
        with:
          node-version: 20
          cache: pnpm

      - run: pnpm install --frozen-lockfile

      # Incremental collection: 5 new packs per category
      - name: Collect new assets
        run: pnpm collect-assets --search weapon,character,creature,building,terrain,nature,item,armor --limit 5
        timeout-minutes: 30

      # Build SvelteKit static site
      - name: Build
        run: pnpm build

      # Sync asset images to R2
      - name: Sync assets to R2
        run: pnpm r2-sync
        env:
          CLOUDFLARE_API_TOKEN: ${{ secrets.CLOUDFLARE_API_TOKEN }}
          CLOUDFLARE_ACCOUNT_ID: ${{ secrets.CLOUDFLARE_ACCOUNT_ID }}

      # Deploy static site to Cloudflare Pages
      - name: Deploy to Cloudflare Pages
        uses: cloudflare/wrangler-action@v3
        with:
          apiToken: ${{ secrets.CLOUDFLARE_API_TOKEN }}
          accountId: ${{ secrets.CLOUDFLARE_ACCOUNT_ID }}
          command: pages deploy packages/web/build --project-name=pixelforge

      # Commit updated visited cache and indices so next run is incremental
      - name: Commit collection state
        run: |
          git config user.name "github-actions[bot]"
          git config user.email "github-actions[bot]@users.noreply.github.com"
          git add data/reference-rules/.visited/ packages/web/static/assets/index/ packages/web/static/assets/.dedup.json
          git diff --cached --quiet || git commit -m "chore: update collection state [skip ci]"
          git push
```

- [ ] **Step 2: Commit**

```bash
git add .github/workflows/daily-collect.yml
git commit -m "ci: add daily collection + deploy cron workflow"
```

---

### Task 5: Footer Component + Legal Pages

Add a site footer with legal links, then create all required legal pages.

**Files:**
- Create: `packages/web/src/lib/components/Layout/Footer.svelte`
- Create: `packages/web/src/routes/privacy/+page.svelte`
- Create: `packages/web/src/routes/terms/+page.svelte`
- Create: `packages/web/src/routes/contact/+page.svelte`
- Create: `packages/web/src/routes/dmca/+page.svelte`
- Create: `packages/web/src/routes/license-guide/+page.svelte`
- Modify: `packages/web/src/routes/+layout.svelte`
- Modify: `packages/web/src/routes/about/+page.svelte`

- [ ] **Step 1: Create Footer component**

```svelte
<!-- packages/web/src/lib/components/Layout/Footer.svelte -->
<footer>
  <div class="footer-inner">
    <div class="footer-brand">
      <strong>PixelForge</strong>
      <span>Free 2D Game Assets for Indie Developers</span>
    </div>
    <nav class="footer-links">
      <a href="/about">About</a>
      <a href="/license-guide">License Guide</a>
      <a href="/contact">Contact</a>
      <a href="/privacy">Privacy Policy</a>
      <a href="/terms">Terms</a>
      <a href="/dmca">DMCA</a>
    </nav>
    <div class="footer-copy">
      <p>&copy; {new Date().getFullYear()} PixelForge. Assets are licensed under their respective creators' licenses (CC0/CC-BY/CC-BY-SA).</p>
    </div>
  </div>
</footer>

<style>
  footer {
    border-top: 1px solid rgba(255, 255, 255, 0.06);
    padding: 24px 20px;
    margin-top: 40px;
    text-align: center;
  }

  .footer-inner {
    max-width: 900px;
    margin: 0 auto;
    display: flex;
    flex-direction: column;
    gap: 12px;
    align-items: center;
  }

  .footer-brand {
    display: flex;
    flex-direction: column;
    gap: 2px;
  }

  .footer-brand strong {
    font-size: 14px;
    color: var(--accent, #e94560);
  }

  .footer-brand span {
    font-size: 11px;
    color: var(--text-muted, #555);
  }

  .footer-links {
    display: flex;
    gap: 16px;
    flex-wrap: wrap;
    justify-content: center;
  }

  .footer-links a {
    font-size: 11px;
    color: var(--text-secondary, #888);
    text-decoration: none;
    transition: color 0.15s ease;
  }

  .footer-links a:hover {
    color: var(--text-primary, #fff);
  }

  .footer-copy p {
    font-size: 10px;
    color: var(--text-muted, #555);
    margin: 0;
  }
</style>
```

- [ ] **Step 2: Add Footer to layout**

In `packages/web/src/routes/+layout.svelte`, import and add Footer after the slot:

```svelte
<script lang="ts">
  // ... existing imports ...
  import Footer from '$lib/components/Layout/Footer.svelte';
</script>

<!-- ... existing markup ... -->
<slot />
<Footer />
```

- [ ] **Step 3: Create Privacy Policy page**

```svelte
<!-- packages/web/src/routes/privacy/+page.svelte -->
<div class="legal-page">
  <h1>Privacy Policy</h1>
  <p class="updated">Last updated: April 2026</p>

  <section>
    <h2>Information We Collect</h2>
    <p>PixelForge is a static website. We do not collect personal information directly. However, our third-party services may collect data as described below.</p>
  </section>

  <section>
    <h2>Cookies and Advertising</h2>
    <p>We use third-party advertising services to display ads on our site. These services may use cookies and similar technologies to serve ads based on your prior visits to this and other websites.</p>
    <ul>
      <li><strong>Google AdSense</strong> — may use cookies for personalized advertising. You can opt out at <a href="https://adssettings.google.com" target="_blank" rel="noopener noreferrer">Google Ad Settings</a>.</li>
      <li><strong>Other ad networks</strong> — we may use additional ad networks (Adsterra, PropellerAds, Ezoic) that set their own cookies.</li>
    </ul>
  </section>

  <section>
    <h2>Analytics</h2>
    <p>We may use privacy-friendly analytics (such as Cloudflare Web Analytics) to understand how our site is used. This data is aggregated and does not identify individual users.</p>
  </section>

  <section>
    <h2>Affiliate Links</h2>
    <p>Some links on our site may be affiliate links (including Coupang Partners). When you make a purchase through these links, we may earn a commission at no extra cost to you. This post contains affiliate links and we may receive a commission for purchases made through these links.</p>
  </section>

  <section>
    <h2>Data We Don't Collect</h2>
    <ul>
      <li>We do not require account registration</li>
      <li>We do not store personal data on our servers</li>
      <li>We do not sell any data to third parties</li>
    </ul>
  </section>

  <section>
    <h2>Third-Party Assets</h2>
    <p>Assets displayed on PixelForge are sourced from public repositories (OpenGameArt.org, Kenney.nl, game-icons.net) under their respective Creative Commons licenses. All attribution information is preserved.</p>
  </section>

  <section>
    <h2>Contact</h2>
    <p>For privacy concerns, please visit our <a href="/contact">Contact page</a>.</p>
  </section>
</div>

<style>
  .legal-page {
    max-width: 700px;
    margin: 0 auto;
    padding: 40px 20px;
  }

  h1 {
    font-size: 24px;
    color: var(--text-primary, #fff);
    margin-bottom: 4px;
  }

  .updated {
    font-size: 12px;
    color: var(--text-muted, #555);
    margin-bottom: 32px;
  }

  section {
    margin-bottom: 28px;
  }

  h2 {
    font-size: 16px;
    color: var(--accent, #e94560);
    margin-bottom: 8px;
  }

  p, li {
    font-size: 13px;
    color: var(--text-secondary, #aaa);
    line-height: 1.7;
  }

  ul {
    padding-left: 20px;
  }

  a {
    color: #7b9cff;
    text-decoration: none;
  }
  a:hover { text-decoration: underline; }
</style>
```

- [ ] **Step 4: Create Terms of Service page**

```svelte
<!-- packages/web/src/routes/terms/+page.svelte -->
<div class="legal-page">
  <h1>Terms of Service</h1>
  <p class="updated">Last updated: April 2026</p>

  <section>
    <h2>About PixelForge</h2>
    <p>PixelForge is a free service that aggregates publicly available 2D game assets released under Creative Commons licenses (CC0, CC-BY, CC-BY-SA). We display these assets with full attribution to their original creators.</p>
  </section>

  <section>
    <h2>Asset Licenses</h2>
    <p>Each asset on PixelForge retains its original license as set by the creator. PixelForge does not claim ownership of any assets. Please check each asset's license before use:</p>
    <ul>
      <li><strong>CC0</strong> — Free to use for any purpose, no attribution required</li>
      <li><strong>CC-BY</strong> — Free to use, must credit the original creator</li>
      <li><strong>CC-BY-SA</strong> — Free to use, must credit and share under same license</li>
    </ul>
    <p>See our <a href="/license-guide">License Guide</a> for detailed usage instructions.</p>
  </section>

  <section>
    <h2>No Warranty</h2>
    <p>Assets are provided "as is" without warranty of any kind. PixelForge makes no guarantees about the accuracy of license information, asset quality, or availability.</p>
  </section>

  <section>
    <h2>User Responsibilities</h2>
    <ul>
      <li>Verify the license of each asset before using it in your project</li>
      <li>Provide proper attribution as required by the asset's license</li>
      <li>Do not use PixelForge for automated scraping or bulk downloading beyond normal browsing</li>
    </ul>
  </section>

  <section>
    <h2>Copyright Claims</h2>
    <p>If you believe an asset on PixelForge infringes your copyright, please see our <a href="/dmca">DMCA / Takedown page</a>.</p>
  </section>
</div>

<style>
  .legal-page { max-width: 700px; margin: 0 auto; padding: 40px 20px; }
  h1 { font-size: 24px; color: var(--text-primary, #fff); margin-bottom: 4px; }
  .updated { font-size: 12px; color: var(--text-muted, #555); margin-bottom: 32px; }
  section { margin-bottom: 28px; }
  h2 { font-size: 16px; color: var(--accent, #e94560); margin-bottom: 8px; }
  p, li { font-size: 13px; color: var(--text-secondary, #aaa); line-height: 1.7; }
  ul { padding-left: 20px; }
  a { color: #7b9cff; text-decoration: none; }
  a:hover { text-decoration: underline; }
</style>
```

- [ ] **Step 5: Create Contact page**

```svelte
<!-- packages/web/src/routes/contact/+page.svelte -->
<div class="legal-page">
  <h1>Contact</h1>

  <section>
    <h2>General Inquiries</h2>
    <p>For questions, suggestions, or feedback about PixelForge:</p>
    <p class="contact-method">GitHub Issues: <a href="https://github.com/kwanghan-bae/asset-generator/issues" target="_blank" rel="noopener noreferrer">Open an Issue</a></p>
  </section>

  <section>
    <h2>Copyright / DMCA</h2>
    <p>If you believe an asset on PixelForge infringes your copyright, please see our <a href="/dmca">DMCA / Takedown page</a> for the removal process.</p>
  </section>

  <section>
    <h2>Asset Submission</h2>
    <p>If you're an artist who would like your CC0/CC-BY assets featured on PixelForge, please open a GitHub issue with a link to your work.</p>
  </section>

  <section>
    <h2>Advertising</h2>
    <p>For advertising or sponsorship inquiries, please reach out via GitHub Issues.</p>
  </section>
</div>

<style>
  .legal-page { max-width: 700px; margin: 0 auto; padding: 40px 20px; }
  h1 { font-size: 24px; color: var(--text-primary, #fff); margin-bottom: 4px; }
  section { margin-bottom: 28px; }
  h2 { font-size: 16px; color: var(--accent, #e94560); margin-bottom: 8px; }
  p, li { font-size: 13px; color: var(--text-secondary, #aaa); line-height: 1.7; }
  .contact-method { font-size: 14px; }
  a { color: #7b9cff; text-decoration: none; }
  a:hover { text-decoration: underline; }
</style>
```

- [ ] **Step 6: Create DMCA / Takedown page**

```svelte
<!-- packages/web/src/routes/dmca/+page.svelte -->
<div class="legal-page">
  <h1>DMCA / Takedown Policy</h1>
  <p class="updated">Last updated: April 2026</p>

  <section>
    <h2>About Our Content</h2>
    <p>PixelForge aggregates game assets that are publicly available under Creative Commons licenses (CC0, CC-BY, CC-BY-SA) from sources including OpenGameArt.org, Kenney.nl, and game-icons.net. We display full attribution for all assets.</p>
  </section>

  <section>
    <h2>Copyright Infringement</h2>
    <p>While we make every effort to only include properly licensed content, if you believe that an asset displayed on PixelForge infringes your copyright, we will promptly remove it upon receiving a valid takedown notice.</p>
  </section>

  <section>
    <h2>How to File a Takedown Request</h2>
    <p>Please provide the following information via <a href="https://github.com/kwanghan-bae/asset-generator/issues" target="_blank" rel="noopener noreferrer">GitHub Issues</a>:</p>
    <ol>
      <li>Identification of the copyrighted work you claim has been infringed</li>
      <li>The URL(s) on PixelForge where the infringing material appears</li>
      <li>Your contact information (name, email)</li>
      <li>A statement that you have a good faith belief that the use is not authorized</li>
      <li>A statement, under penalty of perjury, that the information is accurate and you are the copyright owner or authorized to act on their behalf</li>
    </ol>
  </section>

  <section>
    <h2>Response Time</h2>
    <p>We aim to respond to valid takedown requests within 48 hours. Infringing content will be removed promptly upon verification.</p>
  </section>
</div>

<style>
  .legal-page { max-width: 700px; margin: 0 auto; padding: 40px 20px; }
  h1 { font-size: 24px; color: var(--text-primary, #fff); margin-bottom: 4px; }
  .updated { font-size: 12px; color: var(--text-muted, #555); margin-bottom: 32px; }
  section { margin-bottom: 28px; }
  h2 { font-size: 16px; color: var(--accent, #e94560); margin-bottom: 8px; }
  p, li { font-size: 13px; color: var(--text-secondary, #aaa); line-height: 1.7; }
  ol { padding-left: 20px; }
  a { color: #7b9cff; text-decoration: none; }
  a:hover { text-decoration: underline; }
</style>
```

- [ ] **Step 7: Create License Guide page**

```svelte
<!-- packages/web/src/routes/license-guide/+page.svelte -->
<div class="legal-page">
  <h1>License Guide</h1>
  <p class="subtitle">Understanding Creative Commons licenses for game assets</p>

  <section>
    <h2>CC0 — Public Domain</h2>
    <div class="license-card cc0">
      <div class="badge">CC0</div>
      <div class="details">
        <p><strong>You can:</strong> Use, modify, distribute, sell — anything, for any purpose.</p>
        <p><strong>You must:</strong> Nothing. No attribution required.</p>
        <p><strong>Example credit (optional but nice):</strong></p>
        <code>"Fantasy Tileset" by ArtistName (CC0) via PixelForge</code>
      </div>
    </div>
  </section>

  <section>
    <h2>CC-BY — Attribution</h2>
    <div class="license-card ccby">
      <div class="badge">CC-BY</div>
      <div class="details">
        <p><strong>You can:</strong> Use, modify, distribute, sell — anything, for any purpose.</p>
        <p><strong>You must:</strong> Credit the original creator.</p>
        <p><strong>Example credit (required):</strong></p>
        <code>"Character Sprites" by ArtistName (CC-BY 3.0)<br/>Source: https://opengameart.org/content/...</code>
      </div>
    </div>
  </section>

  <section>
    <h2>CC-BY-SA — Attribution + ShareAlike</h2>
    <div class="license-card ccbysa">
      <div class="badge">CC-BY-SA</div>
      <div class="details">
        <p><strong>You can:</strong> Use, modify, distribute, sell — anything, for any purpose.</p>
        <p><strong>You must:</strong> Credit the creator AND release your derivative work under the same (or compatible) license.</p>
        <p><strong>Example credit (required):</strong></p>
        <code>"Icon Pack" by ArtistName (CC-BY-SA 3.0)<br/>Source: https://opengameart.org/content/...<br/>Modified: resized to 32x32</code>
      </div>
    </div>
  </section>

  <section>
    <h2>Quick Reference</h2>
    <table>
      <thead>
        <tr><th>License</th><th>Commercial Use</th><th>Attribution</th><th>ShareAlike</th></tr>
      </thead>
      <tbody>
        <tr><td>CC0</td><td>Yes</td><td>Not required</td><td>No</td></tr>
        <tr><td>CC-BY</td><td>Yes</td><td>Required</td><td>No</td></tr>
        <tr><td>CC-BY-SA</td><td>Yes</td><td>Required</td><td>Required</td></tr>
      </tbody>
    </table>
  </section>

  <section>
    <h2>Copy Attribution Feature</h2>
    <p>PixelForge provides a "Copy Attribution" button on every asset pack. Click it to copy a properly formatted credit text to your clipboard, ready to paste into your game's credits.</p>
  </section>
</div>

<style>
  .legal-page { max-width: 700px; margin: 0 auto; padding: 40px 20px; }
  h1 { font-size: 24px; color: var(--text-primary, #fff); margin-bottom: 4px; }
  .subtitle { font-size: 13px; color: var(--text-secondary, #aaa); margin-bottom: 32px; }
  section { margin-bottom: 32px; }
  h2 { font-size: 16px; color: var(--accent, #e94560); margin-bottom: 12px; }
  p { font-size: 13px; color: var(--text-secondary, #aaa); line-height: 1.7; }

  .license-card {
    background: rgba(255, 255, 255, 0.03);
    border: 1px solid rgba(255, 255, 255, 0.06);
    border-radius: 8px;
    padding: 16px;
    display: flex;
    gap: 16px;
    align-items: flex-start;
  }

  .badge {
    background: rgba(233, 69, 96, 0.15);
    color: #e94560;
    font-size: 11px;
    font-weight: 700;
    padding: 4px 10px;
    border-radius: 4px;
    white-space: nowrap;
    flex-shrink: 0;
  }

  .cc0 .badge { background: rgba(80, 200, 120, 0.15); color: #50c878; }
  .ccby .badge { background: rgba(100, 149, 237, 0.15); color: #6495ed; }
  .ccbysa .badge { background: rgba(255, 165, 0, 0.15); color: #ffa500; }

  code {
    display: block;
    background: rgba(0, 0, 0, 0.3);
    padding: 8px 12px;
    border-radius: 4px;
    font-size: 11px;
    color: var(--text-primary, #fff);
    margin-top: 6px;
    line-height: 1.6;
  }

  table {
    width: 100%;
    border-collapse: collapse;
    font-size: 13px;
    margin-top: 8px;
  }

  th, td {
    padding: 8px 12px;
    border: 1px solid rgba(255, 255, 255, 0.08);
    text-align: left;
  }

  th {
    background: rgba(255, 255, 255, 0.04);
    color: var(--text-primary, #fff);
    font-weight: 600;
    font-size: 12px;
  }

  td {
    color: var(--text-secondary, #aaa);
  }

  a { color: #7b9cff; text-decoration: none; }
  a:hover { text-decoration: underline; }
</style>
```

- [ ] **Step 8: Build to verify all pages**

```bash
cd /Users/joel/Desktop/git/tools/asset-generator && pnpm build
```

Expected: Build succeeds, all new routes generated.

- [ ] **Step 9: Commit**

```bash
git add packages/web/src/lib/components/Layout/Footer.svelte packages/web/src/routes/privacy/ packages/web/src/routes/terms/ packages/web/src/routes/contact/ packages/web/src/routes/dmca/ packages/web/src/routes/license-guide/ packages/web/src/routes/+layout.svelte
git commit -m "feat(web): add footer and legal pages (privacy, terms, contact, dmca, license-guide)"
```

---

### Task 6: Ad Slot + Donation Components

Create reusable ad slot component and donation button, integrate into layout.

**Files:**
- Create: `packages/web/src/lib/components/Shared/AdSlot.svelte`
- Create: `packages/web/src/lib/components/Shared/DonateButton.svelte`
- Modify: `packages/web/src/routes/+layout.svelte`

- [ ] **Step 1: Create AdSlot component**

A component that renders an ad container. Initially shows a placeholder. When an ad network is configured, it injects the ad script.

```svelte
<!-- packages/web/src/lib/components/Shared/AdSlot.svelte -->
<script lang="ts">
  /**
   * Configurable ad slot. Renders an ad container that ad networks can target.
   * Set data-ad-slot and data-ad-client attributes for AdSense,
   * or use the generic slot for other networks.
   *
   * Props:
   *  - position: "header" | "sidebar" | "inline" | "footer" — controls sizing
   *  - adClient: AdSense client ID (optional)
   *  - adSlot: AdSense slot ID (optional)
   */
  interface Props {
    position?: 'header' | 'inline' | 'footer';
    adClient?: string;
    adSlot?: string;
  }

  let { position = 'inline', adClient = '', adSlot = '' }: Props = $props();
</script>

{#if adClient && adSlot}
  <!-- Google AdSense -->
  <div class="ad-container ad-{position}">
    <ins class="adsbygoogle"
      style="display:block"
      data-ad-client={adClient}
      data-ad-slot={adSlot}
      data-ad-format="auto"
      data-full-width-responsive="true">
    </ins>
  </div>
{:else}
  <!-- Placeholder: ad network not configured yet -->
  <div class="ad-container ad-{position} ad-placeholder" aria-hidden="true">
    <span class="ad-label">Ad Space</span>
  </div>
{/if}

<style>
  .ad-container {
    display: flex;
    align-items: center;
    justify-content: center;
    width: 100%;
    margin: 16px 0;
    overflow: hidden;
  }

  .ad-header { min-height: 90px; }
  .ad-inline { min-height: 250px; }
  .ad-footer { min-height: 90px; }

  .ad-placeholder {
    background: rgba(255, 255, 255, 0.02);
    border: 1px dashed rgba(255, 255, 255, 0.06);
    border-radius: 6px;
    display: none; /* Hidden until ad network is configured */
  }

  .ad-label {
    font-size: 9px;
    color: var(--text-muted, #555);
    text-transform: uppercase;
    letter-spacing: 1px;
  }
</style>
```

- [ ] **Step 2: Create DonateButton component**

```svelte
<!-- packages/web/src/lib/components/Shared/DonateButton.svelte -->
<script lang="ts">
  /**
   * Ko-fi / Buy Me a Coffee donation button.
   * Set kofiUsername prop to your Ko-fi username.
   */
  interface Props {
    kofiUsername?: string;
  }

  let { kofiUsername = '' }: Props = $props();
</script>

{#if kofiUsername}
  <a
    href="https://ko-fi.com/{kofiUsername}"
    target="_blank"
    rel="noopener noreferrer"
    class="donate-btn"
  >
    Support PixelForge
  </a>
{/if}

<style>
  .donate-btn {
    display: inline-flex;
    align-items: center;
    gap: 6px;
    background: rgba(255, 94, 91, 0.12);
    border: 1px solid rgba(255, 94, 91, 0.2);
    color: #ff5e5b;
    font-size: 11px;
    font-weight: 600;
    padding: 6px 14px;
    border-radius: 20px;
    text-decoration: none;
    transition: background 0.15s ease, border-color 0.15s ease;
    white-space: nowrap;
  }

  .donate-btn:hover {
    background: rgba(255, 94, 91, 0.2);
    border-color: rgba(255, 94, 91, 0.35);
  }
</style>
```

- [ ] **Step 3: Integrate into layout**

In `packages/web/src/routes/+layout.svelte`, add ad slots in strategic positions. Import the components:

```svelte
<script lang="ts">
  // ... existing imports ...
  import AdSlot from '$lib/components/Shared/AdSlot.svelte';
  import DonateButton from '$lib/components/Shared/DonateButton.svelte';
</script>
```

Add a donate button near the header area, and an ad slot before the footer. The exact placement depends on the current layout structure — read the file and place:
- `<DonateButton kofiUsername="" />` in the header actions area (leave username empty for now)
- `<AdSlot position="footer" />` just above the `<Footer />` component

- [ ] **Step 4: Build to verify**

```bash
cd /Users/joel/Desktop/git/tools/asset-generator && pnpm build
```

Expected: Build succeeds.

- [ ] **Step 5: Commit**

```bash
git add packages/web/src/lib/components/Shared/AdSlot.svelte packages/web/src/lib/components/Shared/DonateButton.svelte packages/web/src/routes/+layout.svelte
git commit -m "feat(web): add AdSlot and DonateButton components with layout integration"
```

---

### Task 7: SEO Optimization

Improve HTML meta tags, add OpenGraph, create a sitemap, update robots.txt.

**Files:**
- Modify: `packages/web/src/app.html`
- Modify: `packages/web/static/robots.txt`
- Create: `packages/web/static/sitemap.xml`

- [ ] **Step 1: Update app.html with SEO meta tags**

Read `packages/web/src/app.html` (currently has basic title and favicon). Replace with enhanced version:

```html
<!doctype html>
<html lang="ko" data-sveltekit-preload-data="hover">
  <head>
    <meta charset="utf-8" />
    <meta name="viewport" content="width=device-width, initial-scale=1" />
    <link rel="icon" href="%sveltekit.assets%/favicon.png" />

    <!-- Primary Meta -->
    <title>PixelForge — Free 2D Game Assets for Indie Developers</title>
    <meta name="description" content="Free 2D game assets (CC0/CC-BY) for indie developers. Browse characters, tilesets, objects, UI, icons, and more. Auto-extracted sprites with transparent backgrounds, ready to use." />
    <meta name="keywords" content="free game assets, pixel art, sprites, CC0, creative commons, indie game, 2D assets, tileset, character sprites, game development" />

    <!-- OpenGraph -->
    <meta property="og:type" content="website" />
    <meta property="og:title" content="PixelForge — Free 2D Game Assets" />
    <meta property="og:description" content="Free CC0/CC-BY 2D game assets for indie developers. Characters, tilesets, objects, UI, icons and more." />
    <meta property="og:url" content="https://pixelforge.xyz" />
    <meta property="og:site_name" content="PixelForge" />

    <!-- Twitter -->
    <meta name="twitter:card" content="summary_large_image" />
    <meta name="twitter:title" content="PixelForge — Free 2D Game Assets" />
    <meta name="twitter:description" content="Free CC0/CC-BY 2D game assets for indie developers." />

    <!-- Misc -->
    <meta name="robots" content="index, follow" />
    <link rel="canonical" href="https://pixelforge.xyz" />
    <meta name="theme-color" content="#0a0a1a" />

    %sveltekit.head%
  </head>
  <body data-sveltekit-preload-data="hover">
    <div style="display: contents">%sveltekit.body%</div>
  </body>
</html>
```

Note: The `og:url` and `canonical` URL should match the actual domain once purchased. Use `pixelforge.xyz` as placeholder.

- [ ] **Step 2: Create sitemap.xml**

```xml
<?xml version="1.0" encoding="UTF-8"?>
<urlset xmlns="http://www.sitemaps.org/schemas/sitemap/0.9">
  <url>
    <loc>https://pixelforge.xyz/</loc>
    <changefreq>daily</changefreq>
    <priority>1.0</priority>
  </url>
  <url>
    <loc>https://pixelforge.xyz/about</loc>
    <changefreq>monthly</changefreq>
    <priority>0.5</priority>
  </url>
  <url>
    <loc>https://pixelforge.xyz/license-guide</loc>
    <changefreq>monthly</changefreq>
    <priority>0.6</priority>
  </url>
  <url>
    <loc>https://pixelforge.xyz/privacy</loc>
    <changefreq>yearly</changefreq>
    <priority>0.3</priority>
  </url>
  <url>
    <loc>https://pixelforge.xyz/terms</loc>
    <changefreq>yearly</changefreq>
    <priority>0.3</priority>
  </url>
  <url>
    <loc>https://pixelforge.xyz/contact</loc>
    <changefreq>yearly</changefreq>
    <priority>0.3</priority>
  </url>
  <url>
    <loc>https://pixelforge.xyz/dmca</loc>
    <changefreq>yearly</changefreq>
    <priority>0.3</priority>
  </url>
</urlset>
```

- [ ] **Step 3: Update robots.txt**

Read `packages/web/static/robots.txt` and update:

```
User-agent: *
Allow: /

Sitemap: https://pixelforge.xyz/sitemap.xml
```

- [ ] **Step 4: Build to verify**

```bash
cd /Users/joel/Desktop/git/tools/asset-generator && pnpm build
```

Expected: Build succeeds, sitemap.xml and robots.txt present in `packages/web/build/`.

- [ ] **Step 5: Commit**

```bash
git add packages/web/src/app.html packages/web/static/robots.txt packages/web/static/sitemap.xml
git commit -m "feat(web): add SEO meta tags, OpenGraph, sitemap, and robots.txt"
```

---

### Task 8: Enhance About Page

Expand the About page with richer content for AdSense approval (original content requirement).

**Files:**
- Modify: `packages/web/src/routes/about/+page.svelte`

- [ ] **Step 1: Read current About page**

Read `packages/web/src/routes/about/+page.svelte` to understand current content and structure.

- [ ] **Step 2: Rewrite About page with rich content**

Replace the content with a comprehensive page that serves as original content for AdSense. Include:

1. **What is PixelForge** — mission statement, what problem it solves
2. **How It Works** — automatic collection pipeline explanation
3. **Sources** — detailed info about where assets come from
4. **Sprite Extraction** — explain the auto-extraction technology
5. **License Information** — quick reference with link to license-guide
6. **For Artists** — how creators can submit or request removal
7. **Tech Stack** — brief technical overview

The page should be informative, at least 800 words of original content, and helpful to indie game developers. Use the existing glassmorphism design patterns from the current about page.

- [ ] **Step 3: Build to verify**

```bash
cd /Users/joel/Desktop/git/tools/asset-generator && pnpm build
```

Expected: Build succeeds.

- [ ] **Step 4: Commit**

```bash
git add packages/web/src/routes/about/+page.svelte
git commit -m "feat(web): enhance About page with rich content for SEO and AdSense readiness"
```

---

### Task 9: Update Existing CI Workflow

The existing `.github/workflows/ci.yml` should be updated to complement (not conflict with) the new deploy workflow.

**Files:**
- Modify: `.github/workflows/ci.yml`

- [ ] **Step 1: Read current CI workflow**

Read `.github/workflows/ci.yml` to see current configuration.

- [ ] **Step 2: Update CI to only run on PRs (deploy handles main)**

Update triggers so CI runs on pull requests (build check), while the new `deploy.yml` handles the actual deployment on main push:

```yaml
name: CI

on:
  pull_request:
    branches: [main]
  workflow_dispatch: {}

jobs:
  build:
    runs-on: ubuntu-latest
    steps:
      - uses: actions/checkout@v4

      - uses: pnpm/action-setup@v4
        with:
          version: 9

      - uses: actions/setup-node@v4
        with:
          node-version: 20
          cache: pnpm

      - run: pnpm install --frozen-lockfile
      - run: pnpm build
```

- [ ] **Step 3: Commit**

```bash
git add .github/workflows/ci.yml
git commit -m "ci: update CI to run on PRs only (deploy.yml handles main)"
```

---
