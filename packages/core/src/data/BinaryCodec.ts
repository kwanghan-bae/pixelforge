import { encode, decode } from '@msgpack/msgpack';
import type { MaskFile } from '../types/mask.js';

interface EncodedMaskFile {
  meta: MaskFile['meta'];
  pixels: Uint8Array;
}

export class BinaryCodec {
  static encode(mask: MaskFile): Uint8Array {
    const payload: EncodedMaskFile = { meta: mask.meta, pixels: mask.pixels };
    return encode(payload);
  }

  static decode(buf: Uint8Array): MaskFile {
    const payload = decode(buf) as EncodedMaskFile;
    return { meta: payload.meta, pixels: new Uint8Array(payload.pixels) };
  }
}
