// packages/core/src/templates/TemplateLoader.ts
export interface TemplateFetcher {
  listTemplates(category: string, size: number): Promise<string[]>;
  loadTemplate(id: string): Promise<{ pixels: Uint8Array; size: number }>;
}

export class TemplateLoader {
  private fetcher: TemplateFetcher;
  private cache = new Map<string, { pixels: Uint8Array; size: number }>();
  private listCache = new Map<string, string[]>();

  constructor(fetcher: TemplateFetcher) {
    this.fetcher = fetcher;
  }

  async listTemplates(category: string, size: number): Promise<string[]> {
    const key = `${category}/${size}`;
    if (this.listCache.has(key)) return this.listCache.get(key)!;
    const list = await this.fetcher.listTemplates(category, size);
    this.listCache.set(key, list);
    return list;
  }

  async loadTemplate(id: string): Promise<{ pixels: Uint8Array; size: number }> {
    if (this.cache.has(id)) return this.cache.get(id)!;
    const tmpl = await this.fetcher.loadTemplate(id);
    this.cache.set(id, tmpl);
    return tmpl;
  }

  async loadRandom(category: string, size: number): Promise<{ pixels: Uint8Array; size: number } | null> {
    const list = await this.listTemplates(category, size);
    if (list.length === 0) return null;
    const id = list[Math.floor(Math.random() * list.length)]!;
    return this.loadTemplate(id);
  }
}
