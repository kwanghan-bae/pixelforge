import { describe, it, expect } from 'vitest';
import path from 'path';
import { PACKS_DIR, INDEX_DIR, HASH_FILE, VISITED_DIR } from './paths.js';

describe('paths constants', () => {
  it('PACKS_DIR resolves to /data/packs at repo root', () => {
    expect(PACKS_DIR).toBe(path.resolve('data/packs'));
  });

  it('INDEX_DIR stays inside the web package static tree', () => {
    expect(INDEX_DIR).toBe(path.resolve('packages/web/static/assets/index'));
  });

  it('HASH_FILE and VISITED_DIR live next to data/', () => {
    expect(HASH_FILE).toBe(path.resolve('data/.dedup.json'));
    expect(VISITED_DIR).toBe(path.resolve('data/reference-rules/.visited'));
  });
});
