import sharp from 'sharp';
import type { SpriteData } from './analyzers/types.js';

export async function parseSprite(pngBuffer: Buffer, category: string, targetSize?: number): Promise<SpriteData> {
  let img = sharp(pngBuffer).ensureAlpha();
  const meta = await img.metadata();
  const w = meta.width ?? 32;
  const h = meta.height ?? 32;

  if (targetSize && (w !== targetSize || h !== targetSize)) {
    img = img.resize(targetSize, targetSize, { fit: 'contain', background: { r: 0, g: 0, b: 0, alpha: 0 } });
  }

  const { data, info } = await img.raw().toBuffer({ resolveWithObject: true });

  return {
    width: info.width,
    height: info.height,
    pixels: new Uint8Array(data),
    category,
  };
}

export async function parseSpritesheet(
  pngBuffer: Buffer, category: string, tileW: number, tileH: number,
): Promise<SpriteData[]> {
  const meta = await sharp(pngBuffer).metadata();
  const sheetW = meta.width ?? 0;
  const sheetH = meta.height ?? 0;
  const cols = Math.floor(sheetW / tileW);
  const rows = Math.floor(sheetH / tileH);
  const sprites: SpriteData[] = [];

  for (let r = 0; r < rows; r++) {
    for (let c = 0; c < cols; c++) {
      const tileBuf = await sharp(pngBuffer)
        .extract({ left: c * tileW, top: r * tileH, width: tileW, height: tileH })
        .ensureAlpha()
        .raw()
        .toBuffer();

      // Skip fully transparent tiles
      let hasContent = false;
      for (let i = 3; i < tileBuf.length; i += 4) {
        if ((tileBuf[i] ?? 0) > 0) { hasContent = true; break; }
      }
      if (!hasContent) continue;

      sprites.push({
        width: tileW,
        height: tileH,
        pixels: new Uint8Array(tileBuf),
        category,
      });
    }
  }

  return sprites;
}
