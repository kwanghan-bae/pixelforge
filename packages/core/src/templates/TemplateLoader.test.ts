// packages/core/src/templates/TemplateLoader.test.ts
import { describe, it, expect } from 'vitest';
import { TemplateLoader } from './TemplateLoader.js';

describe('TemplateLoader', () => {
  const mockFetcher = {
    async listTemplates(_category: string, _size: number): Promise<string[]> {
      return ['weapon_32_0', 'weapon_32_1', 'weapon_32_2'];
    },
    async loadTemplate(_id: string): Promise<{ pixels: Uint8Array; size: number }> {
      const pixels = new Uint8Array(32 * 32);
      pixels.fill(40); // non-transparent
      pixels[0] = 0; // one transparent pixel
      return { pixels, size: 32 };
    },
  };

  it('lists available templates', async () => {
    const loader = new TemplateLoader(mockFetcher);
    const list = await loader.listTemplates('weapon', 32);
    expect(list.length).toBe(3);
  });

  it('loads a template as pixel buffer', async () => {
    const loader = new TemplateLoader(mockFetcher);
    const tmpl = await loader.loadTemplate('weapon_32_0');
    expect(tmpl.pixels.length).toBe(32 * 32);
    expect(tmpl.size).toBe(32);
  });

  it('loads random template', async () => {
    const loader = new TemplateLoader(mockFetcher);
    const tmpl = await loader.loadRandom('weapon', 32);
    expect(tmpl).not.toBeNull();
    expect(tmpl!.pixels.length).toBe(32 * 32);
  });
});
