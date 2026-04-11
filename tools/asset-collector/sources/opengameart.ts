import type { AssetSource, AssetMetadata } from './types.js';
import { CATEGORY_SEARCH_TERMS } from './types.js';
import { isAllowedByRobots } from './robots.js';
import fs from 'fs';
import path from 'path';

const BASE = 'https://opengameart.org';
const HEADERS = { 'User-Agent': 'UniPixel8-Collector/2.1 (research; open-source)' };
const DELAY_MS = 400; // Reduced from 800ms — still respectful
const PNG_BATCH_SIZE = 5; // Download 5 PNGs in parallel
const VISITED_CACHE_DIR = path.resolve('data/reference-rules/.visited');

async function fetchText(url: string): Promise<string | null> {
  try {
    const res = await fetch(url, { headers: HEADERS });
    if (!res.ok) return null;
    return await res.text();
  } catch { return null; }
}

async function fetchPng(url: string): Promise<Buffer | null> {
  try {
    const res = await fetch(url);
    if (!res.ok) return null;
    const buf = Buffer.from(await res.arrayBuffer());
    if (buf.length > 2 * 1024 * 1024 || buf.length < 100) return null;
    return buf;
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

function extractLicense(html: string): AssetMetadata['license'] {
  if (html.includes('CC0') || html.includes('Public Domain')) return 'CC0';
  if (html.includes('CC-BY-SA 4')) return 'CC-BY-SA-4.0';
  if (html.includes('CC-BY-SA 3') || html.includes('CC-BY-SA')) return 'CC-BY-SA-3.0';
  if (html.includes('CC-BY 4')) return 'CC-BY-4.0';
  if (html.includes('CC-BY 3') || html.includes('CC-BY ')) return 'CC-BY-3.0';
  return undefined;
}

function extractAuthor(html: string): string | undefined {
  const match = html.match(/class="username"[^>]*>([^<]+)</);
  return match ? match[1]!.trim() : undefined;
}

function loadVisitedPages(category: string): Set<string> {
  const filePath = path.join(VISITED_CACHE_DIR, `${category}.json`);
  if (!fs.existsSync(filePath)) return new Set();
  try {
    return new Set(JSON.parse(fs.readFileSync(filePath, 'utf-8')) as string[]);
  } catch { return new Set(); }
}

function saveVisitedPages(category: string, visited: Set<string>): void {
  fs.mkdirSync(VISITED_CACHE_DIR, { recursive: true });
  fs.writeFileSync(path.join(VISITED_CACHE_DIR, `${category}.json`), JSON.stringify([...visited]));
}

export const openGameArt: AssetSource = {
  name: 'opengameart',
  async *collect(category: string, limit: number) {
    const terms = CATEGORY_SEARCH_TERMS[category] ?? [category];
    let totalCount = 0;
    const visitedArtPages = loadVisitedPages(category);
    const newVisited = new Set<string>();

    for (const term of terms) {
      if (totalCount >= limit) break;

      for (let page = 0; page < 20; page++) {
        if (totalCount >= limit) break;

        const searchUrl = `${BASE}/art-search-advanced?keys=${encodeURIComponent('pixel art ' + term)}&field_art_type_tid%5B%5D=9&sort_by=count&sort_order=DESC&page=${page}`;
        const searchHtml = await fetchText(searchUrl);
        if (!searchHtml) break;

        const artLinks = extractArtLinks(searchHtml);
        if (artLinks.length === 0) break;

        for (const artPath of artLinks) {
          if (totalCount >= limit) break;
          if (visitedArtPages.has(artPath) || newVisited.has(artPath)) continue;
          newVisited.add(artPath);

          if (!(await isAllowedByRobots(`${BASE}${artPath}`, 'UniPixel8-Collector'))) continue;

          const artHtml = await fetchText(`${BASE}${artPath}`);
          if (!artHtml || !isPermissiveLicense(artHtml)) continue;

          const pngUrls = extractPngUrls(artHtml);

          // Parallel PNG download in batches of PNG_BATCH_SIZE
          for (let i = 0; i < pngUrls.length; i += PNG_BATCH_SIZE) {
            if (totalCount >= limit) break;
            const batch = pngUrls.slice(i, i + PNG_BATCH_SIZE);
            const results = await Promise.allSettled(batch.map(url => fetchPng(url)));

            for (let j = 0; j < results.length; j++) {
              if (totalCount >= limit) break;
              const result = results[j]!;
              if (result.status === 'fulfilled' && result.value) {
                yield {
                  buffer: result.value,
                  filename: batch[j]!.split('/').pop() ?? `oga_${totalCount}.png`,
                  meta: {
                    license: extractLicense(artHtml),
                    author: extractAuthor(artHtml),
                    sourceUrl: `${BASE}${artPath}`,
                    title: artPath.split('/').pop()?.replace(/-/g, ' '),
                  },
                };
                totalCount++;
              }
            }
          }

          await new Promise(r => setTimeout(r, DELAY_MS));
        }
      }
    }

    // Merge new visited pages into cache and persist
    for (const p of newVisited) visitedArtPages.add(p);
    saveVisitedPages(category, visitedArtPages);
  },
};
