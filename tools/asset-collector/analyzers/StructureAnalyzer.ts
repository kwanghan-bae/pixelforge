import type { SpriteData, PartInfo } from './types.js';

export interface StructureResult {
  parts: Record<string, PartInfo>;
}

interface Region {
  minX: number; maxX: number; minY: number; maxY: number; pixelCount: number;
}

/**
 * Analyze sprite structure by horizontal slice analysis.
 * Divides sprite into horizontal bands, detects width changes as part boundaries.
 */
export function analyzeStructure(sprite: SpriteData): StructureResult {
  const { width, height, pixels } = sprite;

  // Compute row widths (non-transparent pixel span per row)
  const rows: { minX: number; maxX: number; count: number }[] = [];
  let globalMinY = height, globalMaxY = 0;

  for (let y = 0; y < height; y++) {
    let rowMinX = width, rowMaxX = 0, rowCount = 0;
    for (let x = 0; x < width; x++) {
      if ((pixels[(y * width + x) * 4 + 3] ?? 0) > 128) {
        if (x < rowMinX) rowMinX = x;
        if (x > rowMaxX) rowMaxX = x;
        rowCount++;
      }
    }
    rows.push({ minX: rowMinX, maxX: rowMaxX, count: rowCount });
    if (rowCount > 0) {
      if (y < globalMinY) globalMinY = y;
      if (y > globalMaxY) globalMaxY = y;
    }
  }

  const totalH = globalMaxY - globalMinY + 1;
  if (totalH <= 0) return { parts: {} };

  // Detect part boundaries by significant width changes
  const boundaries: number[] = [globalMinY];
  for (let y = globalMinY + 1; y <= globalMaxY; y++) {
    const prev = rows[y - 1]!;
    const curr = rows[y]!;
    const prevW = prev.count > 0 ? prev.maxX - prev.minX + 1 : 0;
    const currW = curr.count > 0 ? curr.maxX - curr.minX + 1 : 0;
    if (prevW > 0 && currW > 0 && Math.abs(currW - prevW) > Math.max(prevW, currW) * 0.5) {
      boundaries.push(y);
    }
  }
  boundaries.push(globalMaxY + 1);

  // Per-category part name map
  const PART_NAMES: Record<string, string[]> = {
    weapon:     ['blade', 'guard', 'hilt', 'pommel'],
    character:  ['head', 'torso', 'legs', 'feet'],
    creature:   ['head', 'body', 'limbs', 'tail'],
    building:   ['roof', 'walls', 'door', 'foundation'],
    terrain:    ['surface', 'subsurface', 'bedrock', 'detail'],
    nature:     ['canopy', 'trunk', 'roots', 'ground'],
    armor:      ['crest', 'plate', 'waist', 'greaves'],
    item:       ['cap', 'body', 'base', 'detail'],
    vfx:        ['core', 'emission', 'trail', 'ambient'],
    ui:         ['header', 'content', 'footer', 'border'],
    equipment:  ['gem', 'band', 'setting', 'chain'],
    props:      ['top', 'body', 'base', 'detail'],
    vehicle:    ['cabin', 'chassis', 'wheels', 'cargo'],
    food:       ['garnish', 'main', 'plate', 'steam'],
    portrait:   ['hair', 'face', 'neck', 'shoulders'],
    animation:  ['head', 'torso', 'arms', 'legs'],
    dungeon:    ['ceiling', 'walls', 'floor', 'feature'],
    clothing:   ['collar', 'chest', 'waist', 'hem'],
    tool:       ['head', 'shaft', 'grip', 'tip'],
    decoration: ['top', 'middle', 'bottom', 'mount'],
  };

  // Name parts based on position
  const partNames = PART_NAMES[sprite.category] ?? ['top', 'middle', 'bottom', 'base'];

  const parts: Record<string, PartInfo> = {};
  for (let i = 0; i < boundaries.length - 1 && i < partNames.length; i++) {
    const startY = boundaries[i]!;
    const endY = boundaries[i + 1]!;
    const partH = endY - startY;
    let partMaxW = 0;
    for (let y = startY; y < endY; y++) {
      const row = rows[y]!;
      if (row.count > 0) {
        const w = row.maxX - row.minX + 1;
        if (w > partMaxW) partMaxW = w;
      }
    }
    parts[partNames[i]!] = {
      heightRatio: partH / totalH,
      widthRatio: partMaxW / width,
    };
  }

  return { parts };
}
