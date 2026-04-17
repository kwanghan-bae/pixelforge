import { describe, it, expect } from 'vitest';
import { packIdForArtPath, isPackAlreadyCollected } from './pack-collector.js';
import fs from 'fs';
import os from 'os';
import path from 'path';

describe('pack-collector helpers', () => {
  it('packIdForArtPath is deterministic', () => {
    const a = packIdForArtPath('/content/tiny-16-basic');
    const b = packIdForArtPath('/content/tiny-16-basic');
    expect(a).toBe(b);
    expect(a).toMatch(/^pack_oga_[0-9a-f]{8}$/);
  });

  it('packIdForArtPath differs across different art paths', () => {
    expect(packIdForArtPath('/content/foo')).not.toBe(packIdForArtPath('/content/bar'));
  });

  it('isPackAlreadyCollected true when packDir has meta.json', () => {
    const tmp = fs.mkdtempSync(path.join(os.tmpdir(), 'pc-'));
    fs.mkdirSync(path.join(tmp, 'pack_oga_deadbeef'));
    fs.writeFileSync(path.join(tmp, 'pack_oga_deadbeef', 'meta.json'), '{}');
    expect(isPackAlreadyCollected(tmp, 'pack_oga_deadbeef')).toBe(true);
    fs.rmSync(tmp, { recursive: true });
  });

  it('isPackAlreadyCollected false when dir is absent', () => {
    const tmp = fs.mkdtempSync(path.join(os.tmpdir(), 'pc-'));
    expect(isPackAlreadyCollected(tmp, 'pack_oga_00000000')).toBe(false);
    fs.rmSync(tmp, { recursive: true });
  });

  it('isPackAlreadyCollected false when dir exists but meta.json missing (half-written)', () => {
    const tmp = fs.mkdtempSync(path.join(os.tmpdir(), 'pc-'));
    fs.mkdirSync(path.join(tmp, 'pack_oga_half'));
    // no meta.json
    expect(isPackAlreadyCollected(tmp, 'pack_oga_half')).toBe(false);
    fs.rmSync(tmp, { recursive: true });
  });
});
