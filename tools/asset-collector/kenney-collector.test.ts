import { describe, it, expect } from 'vitest';
import { kenneyPackId, extractZipUrl, KENNEY_PACKS } from './kenney-collector.js';

describe('kenney-collector helpers', () => {
  it('kenneyPackId is deterministic and prefixed', () => {
    expect(kenneyPackId('tiny-dungeon')).toBe(kenneyPackId('tiny-dungeon'));
    expect(kenneyPackId('tiny-dungeon')).toMatch(/^pack_kenney_[0-9a-f]{8}$/);
    expect(kenneyPackId('tiny-dungeon')).not.toBe(kenneyPackId('tiny-town'));
  });

  it('extractZipUrl finds a .zip URL in typical Kenney HTML', () => {
    const html = `<html><head></head><body>
      <a href="https://kenney.nl/media/pages/assets/tiny-dungeon/123/tiny-dungeon.zip">Download</a>
    </body></html>`;
    expect(extractZipUrl(html)).toBe(
      'https://kenney.nl/media/pages/assets/tiny-dungeon/123/tiny-dungeon.zip',
    );
  });

  it('extractZipUrl returns null when no zip is present', () => {
    expect(extractZipUrl('<html></html>')).toBe(null);
  });

  it('KENNEY_PACKS has at least 6 entries (known-good slugs)', () => {
    expect(KENNEY_PACKS.length).toBeGreaterThanOrEqual(6);
    for (const slug of KENNEY_PACKS) {
      expect(slug).toMatch(/^[a-z0-9-]+$/);
    }
  });
});
