// tools/asset-collector/sprite-extractor.ts
import sharp from 'sharp';
import fs from 'fs';
import path from 'path';

export interface ExtractedSprite {
  filename: string;
  w: number;
  h: number;
}

/**
 * Extract individual sprites from a spritesheet image.
 * Uses connected component analysis with automatic background detection.
 *
 * @param inputPath - Path to source PNG
 * @param outputDir - Directory to save extracted sprite PNGs
 * @param maxSprites - Maximum sprites to extract (default 200)
 * @returns Array of extracted sprite info
 */
export async function extractSprites(
  inputPath: string,
  outputDir: string,
  maxSprites = 200,
  filePrefix = '',
): Promise<ExtractedSprite[]> {
  // Skip mockup/screenshot/preview images by filename
  const filename = path.basename(inputPath).toLowerCase();
  // Filenames that almost always indicate usage shots, not raw spritesheets.
  // `sample` was removed (false-positives on "sampler" packs — R4).
  // `example` and `demo` kept — they consistently indicate mockups on OGA.
  const SKIP_PATTERNS = [
    'preview', 'mockup', 'screenshot', 'example', 'demo',
    'scene', 'bump', 'grayscale', 'heightmap', 'normal_map',
    'cover', 'banner', 'logo', 'icon_preview', 'thumb',
    'labeled', 'watermark', 'credit', 'licence', 'license',
  ];
  if (SKIP_PATTERNS.some(p => filename.includes(p))) return [];

  const meta = await sharp(inputPath).metadata();
  const w = meta.width ?? 0;
  const h = meta.height ?? 0;
  // 16×16 is a legitimate pixel-art sprite size (single items, tile samples).
  // Smaller than 16 is almost always a UI badge we don't want.
  if (w < 16 || h < 16) return [];

  const raw = await sharp(inputPath).ensureAlpha().raw().toBuffer();

  // Step 1: Detect background — most common color (quantized to 8-level buckets)
  const colorCounts = new Map<string, number>();
  for (let i = 0; i < raw.length; i += 4) {
    if (raw[i + 3]! < 30) continue; // Skip transparent
    // Quantize to 8-level buckets, but clamp to 0-255
    const qr = Math.max(0, Math.min(255, Math.round(raw[i]! / 8) * 8));
    const qg = Math.max(0, Math.min(255, Math.round(raw[i + 1]! / 8) * 8));
    const qb = Math.max(0, Math.min(255, Math.round(raw[i + 2]! / 8) * 8));
    const key = `${qr},${qg},${qb}`;
    colorCounts.set(key, (colorCounts.get(key) ?? 0) + 1);
  }

  const sorted = [...colorCounts.entries()].sort((a, b) => b[1] - a[1]);
  // Use top 1-2 colors as background (handles checkerboard patterns).
  // Threshold scales: prefer ≥5%, but fall back to top color if nothing is that dominant
  // so that high-variety landscapes (R1) still get a usable bg anchor.
  // For the 2nd color, only include if the top color is <80% of image
  // to avoid treating sprites as background when one color dominates significantly.
  const topCount = sorted[0]?.[1] ?? 0;
  let bgColors = sorted
    .slice(0, 2)
    .filter(([_, n], idx) => {
      if (n <= w * h * 0.05) return false; // Must be ≥5%
      if (idx === 0) return true; // Always include top color
      // For 2nd color, only include if the top color is <80% of image.
      // Above 80%, the 2nd color is very likely to be content (sprites), not background.
      return topCount < w * h * 0.8;
    })
    .map(([c]) => c.split(',').map(Number));

  if (bgColors.length === 0 && sorted.length > 0) {
    // Check if the image has meaningful transparency — if so, transparent IS the bg
    // and we don't need a color-based background at all.
    let alphaPixels = 0;
    for (let i = 3; i < raw.length; i += 4) if (raw[i]! < 30) alphaPixels++;
    const hasTransparentBg = alphaPixels > w * h * 0.1;
    if (hasTransparentBg) {
      bgColors = []; // proceed with alpha-only segmentation below
    } else {
      bgColors = [sorted[0]![0].split(',').map(Number)]; // single top color
    }
  }

  // Step 2: Build foreground mask
  let TOLERANCE = 15;
  // R5: when top-2 bg colors are close (dark-on-dark silhouettes), collapse to
  // one bg color and tighten tolerance so we don't absorb near-black foreground.
  if (bgColors.length === 2) {
    const [a, b] = bgColors;
    const dist = Math.max(Math.abs(a![0]! - b![0]!), Math.abs(a![1]! - b![1]!), Math.abs(a![2]! - b![2]!));
    if (dist <= 24) {
      bgColors = [a!];
      TOLERANCE = 8;
    }
  }
  const mask = new Uint8Array(w * h);
  for (let y = 0; y < h; y++) {
    for (let x = 0; x < w; x++) {
      const i = (y * w + x) * 4;
      const r = raw[i]!, g = raw[i + 1]!, b = raw[i + 2]!, a = raw[i + 3]!;
      if (a < 30) continue;
      let isBg = false;
      for (const bg of bgColors) {
        if (Math.abs(r - bg[0]!) < TOLERANCE && Math.abs(g - bg[1]!) < TOLERANCE && Math.abs(b - bg[2]!) < TOLERANCE) {
          isBg = true;
          break;
        }
      }
      if (!isBg) mask[y * w + x] = 1;
    }
  }

  // Step 3: Connected component labeling (8-connectivity flood fill)
  const labels = new Int32Array(w * h);
  let nextLabel = 1;

  function floodFill(sx: number, sy: number, label: number): number {
    const stack = [sx, sy];
    let count = 0;
    while (stack.length > 0) {
      const cy = stack.pop()!;
      const cx = stack.pop()!;
      if (cx < 0 || cx >= w || cy < 0 || cy >= h) continue;
      const idx = cy * w + cx;
      if (mask[idx] === 0 || labels[idx] !== 0) continue;
      labels[idx] = label;
      count++;
      stack.push(cx + 1, cy, cx - 1, cy, cx, cy + 1, cx, cy - 1);
      stack.push(cx + 1, cy + 1, cx - 1, cy - 1, cx + 1, cy - 1, cx - 1, cy + 1);
    }
    return count;
  }

  for (let y = 0; y < h; y++) {
    for (let x = 0; x < w; x++) {
      if (mask[y * w + x] === 1 && labels[y * w + x] === 0) {
        floodFill(x, y, nextLabel++);
      }
    }
  }

  // Step 4: Extract bounding boxes
  const boxes = new Map<number, { minX: number; minY: number; maxX: number; maxY: number; pixels: number }>();
  for (let y = 0; y < h; y++) {
    for (let x = 0; x < w; x++) {
      const label = labels[y * w + x];
      if (label === 0) continue;
      const b = boxes.get(label) ?? { minX: w, minY: h, maxX: 0, maxY: 0, pixels: 0 };
      if (x < b.minX) b.minX = x;
      if (x > b.maxX) b.maxX = x;
      if (y < b.minY) b.minY = y;
      if (y > b.maxY) b.maxY = y;
      b.pixels++;
      boxes.set(label, b);
    }
  }

  // Step 5: Filter and save valid sprites
  fs.mkdirSync(outputDir, { recursive: true });
  // Internal per-sprite record carries the bbox so the oversized-split pass
  // can re-scan the original pixels. _bbox and _pixels are stripped before return.
  type InternalSprite = ExtractedSprite & { _bbox: { minX: number; minY: number; maxX: number; maxY: number }; _pixels: number };
  const results: InternalSprite[] = [];

  for (const [label, box] of boxes) {
    if (results.length >= maxSprites) break;
    const bw = box.maxX - box.minX + 1;
    const bh = box.maxY - box.minY + 1;

    // Filter out noise, text labels, and oversized components
    if (bw < 8 || bh < 8) continue;          // 8x8 is a common legitimate size
    if (box.pixels < 20) continue;             // Min pixel count
    if (bw / bh > 5 || bh / bw > 5) continue; // Extreme aspect = text/border
    if (bw > w * 0.7 && bh > h * 0.7) continue; // Too large (whole image)
    // Fill ratio: sprite pixels / bounding box area. Very low = noise/border
    const fillRatio = box.pixels / (bw * bh);
    if (fillRatio < 0.08) continue;            // <8% fill = noise

    // Create sprite with transparent background
    const spriteData = Buffer.alloc(bw * bh * 4);
    for (let sy = 0; sy < bh; sy++) {
      for (let sx = 0; sx < bw; sx++) {
        const srcX = box.minX + sx;
        const srcY = box.minY + sy;
        const srcIdx = (srcY * w + srcX) * 4;
        const dstIdx = (sy * bw + sx) * 4;
        if (labels[srcY * w + srcX] === label) {
          spriteData[dstIdx] = raw[srcIdx]!;
          spriteData[dstIdx + 1] = raw[srcIdx + 1]!;
          spriteData[dstIdx + 2] = raw[srcIdx + 2]!;
          spriteData[dstIdx + 3] = 255;
        }
      }
    }

    const filename = `${filePrefix}sprite_${results.length}_${bw}x${bh}.png`;
    await sharp(spriteData, { raw: { width: bw, height: bh, channels: 4 } })
      .png()
      .toFile(path.join(outputDir, filename));

    results.push({ filename, w: bw, h: bh, _bbox: { minX: box.minX, minY: box.minY, maxX: box.maxX, maxY: box.maxY }, _pixels: box.pixels });
  }

  // Oversized-component split (D2, D3).
  //
  // Motivation: flood fill sometimes leaks across the gutter between grid
  // cells (e.g. rpg tileset's 77×79 character block, roguedb32's 217×109
  // sprite strip), producing one giant "sprite" where there should have
  // been many. Detect outsized components post-hoc and try a grid-based
  // sub-division. Reject the split when sub-cell content variance is high
  // (= it's probably a scene, not a grid) so we don't fragment previews.
  //
  // Guard: skip when the image has a transparent background (bgColors=[]).
  // Without a bg color reference, every opaque pixel counts as foreground,
  // making dense landscape/scene images appear as uniformly-filled grids
  // with low CV → false splits that turn a 16-sprite result into 500+ cells.
  if (results.length >= 4 && bgColors.length > 0) {
    const areas = results.map(s => s.w * s.h).sort((a, b) => a - b);
    const medianArea = areas[Math.floor(areas.length / 2)]!;
    const medianDim = Math.max(12, Math.round(Math.sqrt(medianArea)));

    const replaced: InternalSprite[] = [];
    for (const sprite of results) {
      const area = sprite.w * sprite.h;
      if (area < medianArea * 4) { replaced.push(sprite); continue; }

      // Dense-scene guard: components where >70% of the bounding box is
      // covered by fg pixels are likely scene segments (tilemaps, scenes),
      // not merged sprite grids. Skip the split to avoid fragmentation.
      const compFillRatio = sprite._pixels / area;
      if (compFillRatio > 0.70) { replaced.push(sprite); continue; }

      // Try candidate grid sizes in order of specificity.
      const candidates = Array.from(new Set([medianDim, 16, 24, 32, 48])).filter(g => g >= 8 && g <= 96);

      let bestCells: Array<{ minX: number; minY: number; maxX: number; maxY: number; pixels: number }> = [];
      let bestVariance = Infinity;

      for (const gs of candidates) {
        if (sprite.w < gs * 2 || sprite.h < gs * 2) continue; // must fit at least a 2×2 grid

        const cols = Math.floor(sprite.w / gs);
        const rows = Math.floor(sprite.h / gs);
        if (cols * rows < 2) continue;

        const fgCounts: number[] = [];
        const cells: typeof bestCells = [];
        for (let r = 0; r < rows; r++) {
          for (let c = 0; c < cols; c++) {
            const cMinX = sprite._bbox.minX + c * gs;
            const cMinY = sprite._bbox.minY + r * gs;
            // Count foreground pixels in this cell (reuses outer bgColors + TOLERANCE).
            let fg = 0;
            for (let y = cMinY; y < cMinY + gs; y++) {
              for (let x = cMinX; x < cMinX + gs; x++) {
                const i = (y * w + x) * 4;
                const rr = raw[i]!, gg = raw[i + 1]!, bb = raw[i + 2]!, aa = raw[i + 3]!;
                if (aa < 30) continue;
                let isBg = false;
                for (const bg of bgColors) {
                  if (Math.abs(rr - bg[0]!) < TOLERANCE && Math.abs(gg - bg[1]!) < TOLERANCE && Math.abs(bb - bg[2]!) < TOLERANCE) { isBg = true; break; }
                }
                if (!isBg) fg++;
              }
            }
            fgCounts.push(fg);
            if (fg >= Math.max(20, gs * gs * 0.1)) {
              cells.push({ minX: cMinX, minY: cMinY, maxX: cMinX + gs - 1, maxY: cMinY + gs - 1, pixels: fg });
            }
          }
        }

        if (cells.length < 2) continue;

        // Variance guard: scene detection. Compute coefficient of variation
        // (stddev / mean) over NON-ZERO cell fg counts. A true grid of
        // similar sprites has CV ≤ ~0.7; a dungeon scene mixes empty-sky
        // cells with fully-tiled ground and has CV > 1.0.
        const nonZero = fgCounts.filter(v => v > 0);
        if (nonZero.length === 0) continue;
        const mean = nonZero.reduce((a, b) => a + b, 0) / nonZero.length;
        const variance = nonZero.reduce((a, v) => a + (v - mean) * (v - mean), 0) / nonZero.length;
        const cv = Math.sqrt(variance) / (mean || 1);
        if (cv > 1.0) continue; // likely a scene — don't split

        if (cells.length > bestCells.length || (cells.length === bestCells.length && cv < bestVariance)) {
          bestCells = cells;
          bestVariance = cv;
        }
      }

      if (bestCells.length >= 2) {
        // Discard the merged PNG; write one PNG per sub-cell.
        const originalPath = path.join(outputDir, sprite.filename);
        if (fs.existsSync(originalPath)) fs.unlinkSync(originalPath);
        for (const cell of bestCells) {
          const bw = cell.maxX - cell.minX + 1;
          const bh = cell.maxY - cell.minY + 1;
          const spriteData = Buffer.alloc(bw * bh * 4);
          for (let sy = 0; sy < bh; sy++) {
            for (let sx = 0; sx < bw; sx++) {
              const srcX = cell.minX + sx;
              const srcY = cell.minY + sy;
              const srcIdx = (srcY * w + srcX) * 4;
              const dstIdx = (sy * bw + sx) * 4;
              const rr = raw[srcIdx]!, gg = raw[srcIdx + 1]!, bbb = raw[srcIdx + 2]!, aa = raw[srcIdx + 3]!;
              if (aa < 30) continue;
              let isBg = false;
              for (const bg of bgColors) {
                if (Math.abs(rr - bg[0]!) < TOLERANCE && Math.abs(gg - bg[1]!) < TOLERANCE && Math.abs(bbb - bg[2]!) < TOLERANCE) { isBg = true; break; }
              }
              if (isBg) continue;
              spriteData[dstIdx] = rr;
              spriteData[dstIdx + 1] = gg;
              spriteData[dstIdx + 2] = bbb;
              spriteData[dstIdx + 3] = 255;
            }
          }
          const filename = `${filePrefix}split_${replaced.length}_${bw}x${bh}.png`;
          await sharp(spriteData, { raw: { width: bw, height: bh, channels: 4 } }).png().toFile(path.join(outputDir, filename));
          replaced.push({ filename, w: bw, h: bh, _bbox: { minX: cell.minX, minY: cell.minY, maxX: cell.maxX, maxY: cell.maxY }, _pixels: cell.pixels });
        }
      } else {
        replaced.push(sprite);
      }
    }
    results.length = 0;
    results.push(...replaced);
  }

  // Fallback: if connected component found very few sprites, try grid-based splitting
  if (results.length < 5 && w >= 64 && h >= 64) {
    // Try common grid sizes
    for (const gridSize of [8, 16, 32]) {
      if (w % gridSize !== 0 || h % gridSize !== 0) continue;
      const cols = w / gridSize;
      const rows = h / gridSize;
      if (cols * rows < 4) continue;

      // Clean up previous results
      for (const s of results) {
        const fp = path.join(outputDir, s.filename);
        if (fs.existsSync(fp)) fs.unlinkSync(fp);
      }
      results.length = 0;

      for (let r = 0; r < rows && results.length < maxSprites; r++) {
        for (let c = 0; c < cols && results.length < maxSprites; c++) {
          const tileData = Buffer.alloc(gridSize * gridSize * 4);
          let hasContent = false;
          let uniqueColors = new Set<string>();

          for (let ty = 0; ty < gridSize; ty++) {
            for (let tx = 0; tx < gridSize; tx++) {
              const srcX = c * gridSize + tx;
              const srcY = r * gridSize + ty;
              const srcIdx = (srcY * w + srcX) * 4;
              const dstIdx = (ty * gridSize + tx) * 4;
              const ra = raw[srcIdx]!, ga = raw[srcIdx+1]!, ba = raw[srcIdx+2]!, aa = raw[srcIdx+3]!;

              // Check if this pixel is background
              let isBg = aa < 30;
              if (!isBg) {
                for (const bg of bgColors) {
                  if (Math.abs(ra - bg[0]!) < TOLERANCE && Math.abs(ga - bg[1]!) < TOLERANCE && Math.abs(ba - bg[2]!) < TOLERANCE) {
                    isBg = true; break;
                  }
                }
              }

              if (!isBg) {
                tileData[dstIdx] = ra;
                tileData[dstIdx+1] = ga;
                tileData[dstIdx+2] = ba;
                tileData[dstIdx+3] = 255;
                hasContent = true;
                uniqueColors.add(`${Math.round(ra/32)},${Math.round(ga/32)},${Math.round(ba/32)}`);
              }
            }
          }

          if (!hasContent || uniqueColors.size < 2) continue;

          const filename = `${filePrefix}tile_${results.length}_${gridSize}x${gridSize}.png`;
          await sharp(tileData, { raw: { width: gridSize, height: gridSize, channels: 4 } })
            .png().toFile(path.join(outputDir, filename));
          const cellMinX = c * gridSize;
          const cellMinY = r * gridSize;
          results.push({ filename, w: gridSize, h: gridSize, _bbox: { minX: cellMinX, minY: cellMinY, maxX: cellMinX + gridSize - 1, maxY: cellMinY + gridSize - 1 }, _pixels: 0 });
        }
      }

      if (results.length >= 5) break; // Grid worked, stop trying
    }
  }

  // Post-filter: repetitive-tilemap heuristic.
  //
  // Intent: reject brick-wall / checkerboard scenes where most components are
  // the same-sized ~16px filler block.
  //
  // Regression (R2): icon grids are also "same size" (8×8, 16×16) but have many
  // components, often >30. Those are legitimate — the more components we see,
  // the more confidence the page is actually an icon sheet, not a wall.
  //
  // Rule: only discard when same-size dominance exceeds 60% AND the total count
  // is in the "wall" range (10–29). 30+ same-sized items = icon pack, keep —
  // UNLESS dominance is near-perfect (>95%), which signals noise/gradient fragments
  // rather than a real icon collection.
  if (results.length >= 10) {
    const sizeCounts = new Map<string, number>();
    for (const s of results) {
      const key = `${s.w}x${s.h}`;
      sizeCounts.set(key, (sizeCounts.get(key) ?? 0) + 1);
    }
    const maxSameSize = Math.max(...sizeCounts.values());
    const dominance = maxSameSize / results.length;
    const isWallRange = results.length < 30;
    const isNearPerfect = dominance > 0.95; // gradient noise: all fragments identical
    if ((isWallRange && dominance > 0.6) || (!isWallRange && isNearPerfect)) {
      for (const s of results) {
        const filePath = path.join(outputDir, s.filename);
        if (fs.existsSync(filePath)) fs.unlinkSync(filePath);
      }
      return [];
    }
  }

  return results.map(s => ({ filename: s.filename, w: s.w, h: s.h }));
}
