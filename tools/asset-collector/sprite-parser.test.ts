import { describe, it, expect } from 'vitest';
import { parseSprite, parseSpritesheet } from './sprite-parser.js';
import sharp from 'sharp';

describe('SpriteParser', () => {
  it('parses a single PNG buffer into SpriteData', async () => {
    // Create a tiny 4x4 red PNG
    const buf = await sharp({ create: { width: 4, height: 4, channels: 4, background: { r: 255, g: 0, b: 0, alpha: 1 } } }).png().toBuffer();
    const sprite = await parseSprite(buf, 'weapon');
    expect(sprite.width).toBe(4);
    expect(sprite.height).toBe(4);
    expect(sprite.pixels.length).toBe(64);
    expect(sprite.pixels[0]).toBe(255); // R
    expect(sprite.category).toBe('weapon');
  });

  it('resizes to target size', async () => {
    const buf = await sharp({ create: { width: 64, height: 64, channels: 4, background: { r: 0, g: 255, b: 0, alpha: 1 } } }).png().toBuffer();
    const sprite = await parseSprite(buf, 'character', 32);
    expect(sprite.width).toBe(32);
    expect(sprite.height).toBe(32);
  });

  it('splits spritesheet into grid', async () => {
    const buf = await sharp({ create: { width: 64, height: 32, channels: 4, background: { r: 0, g: 0, b: 255, alpha: 1 } } }).png().toBuffer();
    const sprites = await parseSpritesheet(buf, 'item', 32, 32);
    expect(sprites.length).toBe(2); // 64/32 = 2 columns, 32/32 = 1 row
  });
});
