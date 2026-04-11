import { describe, it, expect, beforeEach } from 'vitest';
import { Deduplicator } from './dedup.js';
import fs from 'fs';

describe('Deduplicator', () => {
  const hashFile = '/tmp/test-dedup-hashes.json';

  beforeEach(() => {
    if (fs.existsSync(hashFile)) fs.unlinkSync(hashFile);
  });

  it('accepts first occurrence of a buffer', () => {
    const dedup = new Deduplicator(hashFile);
    const buf = Buffer.from([1, 2, 3, 4]);
    expect(dedup.isNew(buf)).toBe(true);
  });

  it('rejects duplicate buffer', () => {
    const dedup = new Deduplicator(hashFile);
    const buf = Buffer.from([1, 2, 3, 4]);
    dedup.isNew(buf);
    expect(dedup.isNew(buf)).toBe(false);
  });

  it('accepts different buffers', () => {
    const dedup = new Deduplicator(hashFile);
    expect(dedup.isNew(Buffer.from([1, 2]))).toBe(true);
    expect(dedup.isNew(Buffer.from([3, 4]))).toBe(true);
  });

  it('persists hashes to disk and loads on restart', () => {
    const d1 = new Deduplicator(hashFile);
    d1.isNew(Buffer.from([10, 20, 30]));
    d1.save();
    const d2 = new Deduplicator(hashFile);
    expect(d2.isNew(Buffer.from([10, 20, 30]))).toBe(false);
    expect(d2.isNew(Buffer.from([40, 50]))).toBe(true);
  });

  it('reports count', () => {
    const dedup = new Deduplicator(hashFile);
    dedup.isNew(Buffer.from([1]));
    dedup.isNew(Buffer.from([2]));
    dedup.isNew(Buffer.from([1])); // duplicate
    expect(dedup.count).toBe(2);
  });
});
