import type { INativeCore } from '../types/native.js';

let instance: INativeCore | null = null;
let loaded = false;

export function getNativeCore(): INativeCore | null {
  if (loaded) return instance;
  loaded = true;
  try {
    if (typeof window !== 'undefined') {
      instance = (globalThis as any).__unipixelWasm ?? null;
    } else {
      instance = require('@unipixel/rust-core');
    }
  } catch {
    instance = null;
  }
  return instance;
}

export async function initWasmCore(): Promise<INativeCore | null> {
  if (typeof window === 'undefined') return getNativeCore();
  try {
    const wasm = await import('@unipixel/rust-core/wasm');
    instance = wasm as unknown as INativeCore;
    loaded = true;
    (globalThis as any).__unipixelWasm = instance;
    return instance;
  } catch {
    loaded = true;
    return null;
  }
}

export function setNativeCore(core: INativeCore | null): void {
  instance = core;
  loaded = true;
}

export function resetNativeCore(): void {
  instance = null;
  loaded = false;
}
