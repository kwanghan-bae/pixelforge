export interface MaskFile {
  meta: {
    category: string;
    variant: string;
    width: number;
    height: number;
  };
  pixels: Uint8Array;
}

export interface MaskQuery {
  category?: string;
  type?: string;
  region?: string;
}

export interface MaskIndexEntry {
  variants: string[];
  count: number;
  totalSize: number;
}

export type MaskIndex = Record<string, MaskIndexEntry>;
