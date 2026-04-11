import type { AssetSource } from './types.js';

const API_BASE = 'https://opengameart.org/api/1.0';

export const openGameArt: AssetSource = {
  name: 'opengameart',
  async *collect(category: string, limit: number) {
    const terms = ['pixel art', category].join('+');
    const url = `${API_BASE}/art?type=2d&tags=${encodeURIComponent(terms)}&license=cc0&per_page=${Math.min(limit, 50)}`;

    try {
      const res = await fetch(url);
      if (!res.ok) { console.warn(`[OGA] API error: ${res.status}`); return; }
      const data = await res.json() as { results?: { files?: string[] }[] };

      let count = 0;
      for (const item of data.results ?? []) {
        for (const fileUrl of item.files ?? []) {
          if (count >= limit) return;
          if (!fileUrl.endsWith('.png')) continue;
          try {
            const imgRes = await fetch(fileUrl);
            if (!imgRes.ok) continue;
            const buffer = Buffer.from(await imgRes.arrayBuffer());
            yield { buffer, filename: fileUrl.split('/').pop() ?? `oga_${count}.png` };
            count++;
          } catch { /* skip failed downloads */ }
        }
      }
    } catch (e) {
      console.warn(`[OGA] Collection failed for ${category}:`, e);
    }
  },
};
