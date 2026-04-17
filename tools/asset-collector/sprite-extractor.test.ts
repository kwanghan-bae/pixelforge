import { describe, it, expect, beforeEach, afterEach } from 'vitest';
import fs from 'fs';
import os from 'os';
import path from 'path';
import { fileURLToPath } from 'url';
import { extractSprites } from './sprite-extractor.js';

const FIX = path.resolve(path.dirname(fileURLToPath(import.meta.url)), 'fixtures');
let tmpOut: string;

beforeEach(() => {
  tmpOut = fs.mkdtempSync(path.join(os.tmpdir(), 'spr-test-'));
});
afterEach(() => {
  fs.rmSync(tmpOut, { recursive: true, force: true });
});

describe('sprite-extractor regression (R1–R5)', () => {
  it('R1: landscape without dominant bg color still extracts sprites', async () => {
    const r = await extractSprites(path.join(FIX, 'landscape_512.png'), tmpOut, 500);
    // 32x32 tileset with trees/rocks/fire/grass → expect at least a handful.
    expect(r.length).toBeGreaterThanOrEqual(10);
  });

  it('R2a: 8x8 icon grid is preserved, not killed as a tilemap', async () => {
    const r = await extractSprites(path.join(FIX, 'icons_equipment.png'), tmpOut, 500);
    // ~30+ distinct equipment icons on the page.
    expect(r.length).toBeGreaterThanOrEqual(20);
  });

  it('R2b: 8x8 symbols grid is preserved', async () => {
    const r = await extractSprites(path.join(FIX, 'icons_symbols.png'), tmpOut, 500);
    expect(r.length).toBeGreaterThanOrEqual(20);
  });

  it('R3: 16x16 minimum accepts small tiles', async () => {
    // Synthesize a 24x24 image with one 10x10 sprite — exercises min-size path.
    const sharp = (await import('sharp')).default;
    const raw = Buffer.alloc(24 * 24 * 4, 0);
    // Fill bg (white) everywhere
    for (let i = 0; i < raw.length; i += 4) { raw[i]=255; raw[i+1]=255; raw[i+2]=255; raw[i+3]=255; }
    // Draw a 10x10 red block at (7,7)
    for (let y = 7; y < 17; y++) for (let x = 7; x < 17; x++) {
      const o = (y * 24 + x) * 4;
      raw[o]=200; raw[o+1]=40; raw[o+2]=40; raw[o+3]=255;
    }
    const small = path.join(tmpOut, 'small.png');
    await sharp(raw, { raw: { width: 24, height: 24, channels: 4 } }).png().toFile(small);
    const r = await extractSprites(small, tmpOut, 50);
    expect(r.length).toBe(1);
    expect(r[0]!.w).toBe(10);
    expect(r[0]!.h).toBe(10);
  });

  it('R4: filename containing "sample" is NOT skipped by default', async () => {
    // Re-use equipment fixture but rename on copy.
    const sampled = path.join(tmpOut, 'my-sampler-pack.png');
    fs.copyFileSync(path.join(FIX, 'icons_equipment.png'), sampled);
    const r = await extractSprites(sampled, tmpOut, 500);
    expect(r.length).toBeGreaterThanOrEqual(10);
  });

  it('R4: filename containing "preview" IS still skipped', async () => {
    const preview = path.join(tmpOut, 'thing-preview.png');
    fs.copyFileSync(path.join(FIX, 'icons_equipment.png'), preview);
    const r = await extractSprites(preview, tmpOut, 500);
    expect(r.length).toBe(0);
  });

  it('R5: low-contrast silhouette tileset yields multiple sprites', async () => {
    const r = await extractSprites(path.join(FIX, 'silhouette_tileset.png'), tmpOut, 500);
    // Visible objects: gate, arches, lamp, moon, platforms = at least 4 distinct shapes.
    expect(r.length).toBeGreaterThanOrEqual(4);
  });

  it('negative control: gradient background returns no sprites', async () => {
    const r = await extractSprites(path.join(FIX, 'gradient_bg.png'), tmpOut, 500);
    expect(r.length).toBe(0);
  });

  it('happy path: tiny16 character sheet still extracts many sprites', async () => {
    const r = await extractSprites(path.join(FIX, 'tiny16_characters.png'), tmpOut, 500);
    expect(r.length).toBeGreaterThanOrEqual(20);
  });

  it('C1: multi-file extraction does not collide when filePrefix is used', async () => {
    // Simulate a pack with two source images: both would produce a "sprite_0_*.png"
    // without a prefix. With prefixes "a_" and "b_" they should all survive to disk.
    const rA = await extractSprites(path.join(FIX, 'icons_equipment.png'), tmpOut, 50, 'a_');
    const rB = await extractSprites(path.join(FIX, 'icons_symbols.png'), tmpOut, 50, 'b_');

    const allNames = [...rA.map(s => s.filename), ...rB.map(s => s.filename)];
    const unique = new Set(allNames);
    expect(unique.size).toBe(allNames.length); // no name duplication

    // Every listed filename should exist on disk (no overwrites)
    for (const name of allNames) {
      expect(fs.existsSync(path.join(tmpOut, name))).toBe(true);
    }

    // Prefixes are applied
    expect(rA.every(s => s.filename.startsWith('a_'))).toBe(true);
    expect(rB.every(s => s.filename.startsWith('b_'))).toBe(true);
  });

  it('happy path: font sheet extracts without throwing', async () => {
    // Fonts are wide-and-short; the extractor may return zero sprites (fine),
    // but it must never throw on legitimate font images.
    await expect(
      extractSprites(path.join(FIX, 'tiny16_font.png'), tmpOut, 500),
    ).resolves.not.toThrow();
  });

  it('maxSprites cap is respected', async () => {
    // tiny16_characters naturally yields ~56 diverse-sized sprites; cap at 35
    // must stop at 35. Cap chosen above the 29-item wall-range so the tilemap
    // post-filter never fires. Protects against the caller accidentally
    // reintroducing a tight limit that crops big atlases.
    const r = await extractSprites(path.join(FIX, 'tiny16_characters.png'), tmpOut, 35);
    expect(r.length).toBe(35);
  });

  it('D3: rpg tileset splits merged components into individual sprites', async () => {
    // Baseline (pre-fix): 34 sprites, with 77×79 / 80×33 / 64×49 "merged" blobs.
    // After the oversized-split pass, the 77×79 character strip and the 80×33
    // wall/door combo should disaggregate. Lower bound is conservative — any
    // materially-more-than-baseline number is a win.
    const r = await extractSprites(path.join(FIX, 'rpg_tileset_merged.png'), tmpOut, 500);
    expect(r.length).toBeGreaterThanOrEqual(45);
    // No single sprite should be larger than ~1/4 of the image (160×180 = 28800).
    // If we still have a 7000+ pixel component, the split didn't fire.
    const maxArea = Math.max(...r.map(s => s.w * s.h));
    expect(maxArea).toBeLessThanOrEqual(7200);
  });

  it('D2: roguedb32 splits the main sprites grid', async () => {
    // Baseline (pre-fix): 12 sprites, dominated by 217×109 (main sprites grid),
    // 127×46 (bricks grid), and 210×194 (sample map scene). The two grids should
    // split; the scene is a false-split risk — the variance guard should keep it
    // intact (stays as ≤1 component).
    const r = await extractSprites(path.join(FIX, 'roguedb32_merged.png'), tmpOut, 2000);
    expect(r.length).toBeGreaterThanOrEqual(50);
    // Scene guard: no more than 60 sprites should come from a single split —
    // if the sample-map (210×194 = 40740 px) exploded into 150+ fragments,
    // the variance guard failed.
    expect(r.length).toBeLessThanOrEqual(250);
  });
});
