export function createEasternPalette(): (string | null)[] {
  const p = new Array<string | null>(256).fill('#000000');
  p[0] = null;

  const base = [
    '#000000', '#7f0909', '#0e500e', '#7f7f0e', '#0e0e7f', '#7f0e7f', '#0e7f7f', '#c0c0c0',
    '#808080', '#ff1a1a', '#1aff1a', '#ffff1a', '#1a1aff', '#ff1aff', '#1affff',
  ];
  for (let i = 0; i < base.length; i++) {
    p[i + 1] = base[i]!;
  }

  let colorIdx = 16;
  const steps = [0, 95, 135, 175, 215, 255];
  for (const r of steps) {
    for (const g of steps) {
      for (const b of steps) {
        p[colorIdx++] = `#${r.toString(16).padStart(2, '0')}${g.toString(16).padStart(2, '0')}${b.toString(16).padStart(2, '0')}`;
      }
    }
  }

  for (let i = 0; i < 24; i++) {
    const val = (8 + i * 10).toString(16).padStart(2, '0');
    p[232 + i] = `#${val}${val}${val}`;
  }

  return p;
}
