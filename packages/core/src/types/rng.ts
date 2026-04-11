export interface IRNG {
  seed: number;
  next(): number;
  range(min: number, max: number): number;
  pick<T>(arr: readonly T[]): T;
}
