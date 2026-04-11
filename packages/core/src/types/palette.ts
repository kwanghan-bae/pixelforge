export interface RGB {
  r: number;
  g: number;
  b: number;
}

export interface IPalette {
  getColors(): ReadonlyArray<string | null>;
  toRgb(index: number): RGB;
  findNearest(r: number, g: number, b: number): number;
}
