import { describe, it, expect } from 'vitest';
import { PaletteManager } from './PaletteManager.js';

describe('PaletteManager', () => {
  it('starts with a default 256-color palette', () => {
    const pm = new PaletteManager();
    const colors = pm.getColors();
    expect(colors.length).toBe(256);
    expect(colors[0]).toBeNull();
    expect(colors[1]).toBe('#000000');
  });

  it('registers and switches presets', () => {
    const pm = new PaletteManager();
    const custom = new Array<string | null>(256).fill('#ff0000');
    custom[0] = null;
    pm.registerPreset('test', custom);
    pm.setPalette('test');
    expect(pm.getColors()[1]).toBe('#ff0000');
  });

  it('lists registered preset names', () => {
    const pm = new PaletteManager();
    pm.registerPreset('A', []);
    pm.registerPreset('B', []);
    expect(pm.getPresets()).toContain('A');
    expect(pm.getPresets()).toContain('B');
  });

  it('notifies subscribers on palette change', () => {
    const pm = new PaletteManager();
    let called = false;
    pm.subscribe(() => { called = true; });
    const custom = new Array<string | null>(256).fill('#00ff00');
    custom[0] = null;
    pm.registerPreset('test', custom);
    pm.setPalette('test');
    expect(called).toBe(true);
  });

  it('toRgb converts palette index to RGB', () => {
    const pm = new PaletteManager();
    const rgb = pm.toRgb(1);
    expect(rgb).toEqual({ r: 0, g: 0, b: 0 });
  });

  it('findNearest returns closest palette index', () => {
    const pm = new PaletteManager();
    expect(pm.findNearest(0, 0, 0)).toBe(1);
  });

  it('subscribe returns unsubscribe function', () => {
    const pm = new PaletteManager();
    let count = 0;
    const unsub = pm.subscribe(() => { count++; });
    const custom = new Array<string | null>(256).fill('#ff0000');
    custom[0] = null;
    pm.registerPreset('test', custom);
    pm.setPalette('test');
    expect(count).toBe(1);
    unsub();
    pm.setPalette('test');
    expect(count).toBe(1); // not called after unsubscribe
  });
});
