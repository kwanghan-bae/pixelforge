// packages/core/src/templates/VariationEngine.ts
import type { IRNG } from '../types/rng.js';

export class VariationEngine {
  /**
   * Shift all non-transparent palette indices by an offset.
   * Keeps indices within valid range (1-255), wraps around.
   */
  static colorShift(pixels: Uint8Array<ArrayBuffer>, _size: number, offset: number): Uint8Array<ArrayBuffer> {
    const result = new Uint8Array(pixels.length);
    for (let i = 0; i < pixels.length; i++) {
      if (pixels[i] === 0) { result[i] = 0; continue; }
      // Shift within 1-255 range
      let shifted = (pixels[i]! + offset) % 255;
      if (shifted <= 0) shifted += 254;
      result[i] = shifted;
    }
    return result;
  }

  /**
   * Mirror pixels horizontally.
   */
  static mirror(pixels: Uint8Array<ArrayBuffer>, width: number, height: number): Uint8Array<ArrayBuffer> {
    const result = new Uint8Array(pixels.length);
    for (let y = 0; y < height; y++) {
      for (let x = 0; x < width; x++) {
        result[y * width + x] = pixels[y * width + (width - 1 - x)] ?? 0;
      }
    }
    return result;
  }

  /**
   * Swap two color ranges — e.g., shift reds to blues.
   */
  static hueRotate(pixels: Uint8Array<ArrayBuffer>, rotateAmount: number): Uint8Array<ArrayBuffer> {
    const result = new Uint8Array(pixels.length);
    for (let i = 0; i < pixels.length; i++) {
      if (pixels[i] === 0) { result[i] = 0; continue; }
      const idx = pixels[i]!;
      // Rotate within the 6x6x6 color cube (indices 16-231)
      if (idx >= 16 && idx <= 231) {
        const cubeIdx = idx - 16;
        const r = Math.floor(cubeIdx / 36);
        const g = Math.floor((cubeIdx % 36) / 6);
        const b = cubeIdx % 6;
        // Rotate RGB channels
        const rotated = rotateAmount % 3;
        let nr = r, ng = g, nb = b;
        if (rotated === 1) { nr = g; ng = b; nb = r; }
        else if (rotated === 2) { nr = b; ng = r; nb = g; }
        result[i] = 16 + nr * 36 + ng * 6 + nb;
      } else {
        result[i] = idx;
      }
    }
    return result;
  }

  /**
   * Brighten or darken all non-transparent pixels.
   */
  static brightnessShift(pixels: Uint8Array<ArrayBuffer>, amount: number): Uint8Array<ArrayBuffer> {
    const result = new Uint8Array(pixels.length);
    for (let i = 0; i < pixels.length; i++) {
      if (pixels[i] === 0) { result[i] = 0; continue; }
      const idx = pixels[i]!;
      if (idx >= 16 && idx <= 231) {
        const cubeIdx = idx - 16;
        const r = Math.min(5, Math.max(0, Math.floor(cubeIdx / 36) + amount));
        const g = Math.min(5, Math.max(0, Math.floor((cubeIdx % 36) / 6) + amount));
        const b = Math.min(5, Math.max(0, (cubeIdx % 6) + amount));
        result[i] = 16 + r * 36 + g * 6 + b;
      } else {
        result[i] = idx;
      }
    }
    return result;
  }

  /**
   * Apply a random combination of subtle variations.
   * Keeps original palette harmony — avoids garish color shifts.
   */
  static randomVariation(pixels: Uint8Array<ArrayBuffer>, width: number, height: number, rng: IRNG): Uint8Array<ArrayBuffer> {
    let result: Uint8Array<ArrayBuffer> = Uint8Array.from(pixels);

    // 50% chance: mirror horizontally (safe, no color change)
    if (rng.next() > 0.5) {
      result = VariationEngine.mirror(result, width, height);
    }

    // 40% chance: keep original colors (best quality — no color change)
    if (rng.next() < 0.4) return result;

    // 50% of remaining: subtle brightness shift only (±1)
    if (rng.next() < 0.5) {
      return VariationEngine.brightnessShift(result, rng.pick([-1, 1]));
    }

    // Otherwise: small color shift (1-4 indices — subtle palette neighbor)
    return VariationEngine.colorShift(result, width * height, rng.range(1, 4));
  }
}
