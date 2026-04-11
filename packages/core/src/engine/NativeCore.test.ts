import { describe, it, expect, beforeEach } from 'vitest';
import { getNativeCore, resetNativeCore, setNativeCore } from './NativeCore.js';

describe('NativeCore', () => {
  beforeEach(() => { resetNativeCore(); });

  it('returns null when no native module available', () => {
    expect(getNativeCore()).toBeNull();
  });

  it('caches result after first call', () => {
    const first = getNativeCore();
    const second = getNativeCore();
    expect(first).toBe(second);
  });

  it('allows manual injection via setNativeCore', () => {
    const mock = { mergeLayers: () => new Uint8Array(0) };
    setNativeCore(mock as any);
    expect(getNativeCore()).toBe(mock);
  });

  it('reset clears the cached instance', () => {
    const mock = { mergeLayers: () => new Uint8Array(0) };
    setNativeCore(mock as any);
    resetNativeCore();
    expect(getNativeCore()).toBeNull();
  });
});
