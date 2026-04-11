import type { AssetSource } from './types.js';
import { CATEGORY_SEARCH_TERMS } from './types.js';

const BASE = 'https://opengameart.org';
const HEADERS = { 'User-Agent': 'UniPixel8-Collector/2.0 (research; open-source)' };
const DELAY_MS = 800; // Rate limiting between requests

async function fetchText(url: string): Promise<string | null> {
  try {
    const res = await fetch(url, { headers: HEADERS });
    if (!res.ok) return null;
    return await res.text();
  } catch { return null; }
}

function extractArtLinks(html: string): string[] {
  const links: string[] = [];
  const pattern = /href="(\/content\/[^"]+)"/g;
  let m: RegExpExecArray | null;
  while ((m = pattern.exec(html)) !== null) {
    const link = m[1]!;
    if (!links.includes(link) && !link.includes('/faq')) links.push(link);
  }
  return links;
}

function extractPngUrls(html: string): string[] {
  const urls: string[] = [];
  const pattern = /href="(https:\/\/opengameart\.org\/sites\/default\/files\/[^"]+\.png)"/gi;
  let m: RegExpExecArray | null;
  while ((m = pattern.exec(html)) !== null) {
    const url = m[1]!;
    if (!url.includes('license') && !url.includes('styles/') && !urls.includes(url)) {
      urls.push(url);
    }
  }
  return urls;
}

function isPermissiveLicense(html: string): boolean {
  return html.includes('CC0') || html.includes('Public Domain')
    || html.includes('CC-BY ') || html.includes('CC-BY-');
}

export const openGameArt: AssetSource = {
  name: 'opengameart',
  async *collect(category: string, limit: number) {
    const terms = CATEGORY_SEARCH_TERMS[category] ?? [category];
    let totalCount = 0;
    const visitedArtPages = new Set<string>();

    for (const term of terms) {
      if (totalCount >= limit) return;

      for (let page = 0; page < 20; page++) {
        if (totalCount >= limit) break;

        const searchUrl = `${BASE}/art-search-advanced?keys=${encodeURIComponent('pixel art ' + term)}&field_art_type_tid%5B%5D=9&sort_by=count&sort_order=DESC&page=${page}`;
        const searchHtml = await fetchText(searchUrl);
        if (!searchHtml) break;

        const artLinks = extractArtLinks(searchHtml);
        if (artLinks.length === 0) break;

        for (const artPath of artLinks) {
          if (totalCount >= limit) break;
          if (visitedArtPages.has(artPath)) continue;
          visitedArtPages.add(artPath);

          const artHtml = await fetchText(`${BASE}${artPath}`);
          if (!artHtml || !isPermissiveLicense(artHtml)) continue;

          const pngUrls = extractPngUrls(artHtml);
          for (const pngUrl of pngUrls) {
            if (totalCount >= limit) break;
            try {
              const imgRes = await fetch(pngUrl);
              if (!imgRes.ok) continue;
              const buffer = Buffer.from(await imgRes.arrayBuffer());
              if (buffer.length > 2 * 1024 * 1024 || buffer.length < 100) continue;
              yield { buffer, filename: pngUrl.split('/').pop() ?? `oga_${totalCount}.png` };
              totalCount++;
            } catch { /* skip */ }
          }

          await new Promise(r => setTimeout(r, DELAY_MS));
        }
      }
    }
  },
};
