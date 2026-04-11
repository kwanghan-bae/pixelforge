import type { INativeCore } from '../types/native.js';

let instance: INativeCore | null = null;
let loaded = false;

export function getNativeCore(): INativeCore | null {
  if (loaded) return instance;
  loaded = true;
  // eslint-disable-next-line @typescript-eslint/no-explicit-any
  const global = globalThis as any;
  // Check for injected WASM instance first (browser / bundler environment)
  if (global.__unipixelWasm) {
    instance = global.__unipixelWasm;
    return instance;
  }
  // Node.js: try NAPI module
  try {
    // eslint-disable-next-line @typescript-eslint/no-require-imports
    instance = require('@unipixel/rust-core');
  } catch {
    instance = null;
  }
  return instance;
}

export async function initWasmCore(): Promise<INativeCore | null> {
  // If not in a browser-like environment (no document), fall back to native
  if (!('document' in globalThis)) return getNativeCore();
  try {
    // eslint-disable-next-line @typescript-eslint/ban-ts-comment
    // @ts-expect-error -- optional peer dependency, may not be installed
    const wasm = await import('@unipixel/rust-core/wasm');
    instance = wasm as unknown as INativeCore;
    loaded = true;
    // eslint-disable-next-line @typescript-eslint/no-explicit-any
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
