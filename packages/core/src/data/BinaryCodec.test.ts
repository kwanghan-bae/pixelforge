import { describe, it, expect } from 'vitest';
import { BinaryCodec } from './BinaryCodec.js';
import type { MaskFile } from '../types/mask.js';

describe('BinaryCodec', () => {
  const testMask: MaskFile = {
    meta: { category: 'terrain', variant: 'grass_01', width: 4, height: 4 },
    pixels: new Uint8Array([1, 2, 3, 4, 5, 6, 7, 8, 9, 10, 11, 12, 13, 14, 15, 16]),
  };

  it('encodes and decodes roundtrip', () => {
    const encoded = BinaryCodec.encode(testMask);
    expect(encoded).toBeInstanceOf(Uint8Array);
    const decoded = BinaryCodec.decode(encoded);
    expect(decoded.meta).toEqual(testMask.meta);
    expect(new Uint8Array(decoded.pixels)).toEqual(testMask.pixels);
  });

  it('encoded size is smaller than JSON', () => {
    const jsonSize = new TextEncoder().encode(JSON.stringify({
      meta: testMask.meta, pixels: Array.from(testMask.pixels),
    })).length;
    expect(BinaryCodec.encode(testMask).length).toBeLessThan(jsonSize);
  });

  it('handles empty pixels', () => {
    const empty: MaskFile = {
      meta: { category: 'test', variant: 'empty', width: 0, height: 0 },
      pixels: new Uint8Array(0),
    };
    const decoded = BinaryCodec.decode(BinaryCodec.encode(empty));
    expect(decoded.meta).toEqual(empty.meta);
    expect(decoded.pixels.length).toBe(0);
  });
});
