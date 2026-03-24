import fs from 'fs';
import zlib from 'zlib';

/**
 * PNG 파일의 고유 시그니처 (8바이트)
 */
const PNG_SIGNATURE = Buffer.from([0x89, 0x50, 0x4E, 0x47, 0x0D, 0x0A, 0x1A, 0x0A]);

/**
 * RGBA 버퍼 데이터를 PNG 파일로 인코딩하여 저장합니다.
 */
function writePng(width, height, rgbaBuffer, outputPath) {
    const IHDR = Buffer.alloc(13);
    IHDR.writeUInt32BE(width, 0);
    IHDR.writeUInt32BE(height, 4);
    IHDR.writeUInt8(8, 8);
    IHDR.writeUInt8(6, 9);
    IHDR.writeUInt8(0, 10);
    IHDR.writeUInt8(0, 11);
    IHDR.writeUInt8(0, 12);

    const scanlineSize = width * 4 + 1;
    const cleanBuffer = Buffer.alloc(height * scanlineSize);
    for (let y = 0; y < height; y++) {
        cleanBuffer[y * scanlineSize] = 0;
        const srcOffset = y * width * 4;
        const dstOffset = y * scanlineSize + 1;
        rgbaBuffer.copy(cleanBuffer, dstOffset, srcOffset, srcOffset + width * 4);
    }

    const compressed = zlib.deflateSync(cleanBuffer);

    const writeChunkSync = (type, data, stream) => {
        const len = Buffer.alloc(4);
        len.writeUInt32BE(data.length, 0);
        stream.write(len);
        const typeBuf = Buffer.from(type);
        stream.write(typeBuf);
        stream.write(data);
        const crcBuf = Buffer.alloc(4);
        const crc = calculateCRC32(Buffer.concat([typeBuf, data]));
        crcBuf.writeUInt32BE(crc >>> 0, 0);
        stream.write(crcBuf);
    };

    const file = fs.createWriteStream(outputPath);
    file.write(PNG_SIGNATURE);
    writeChunkSync('IHDR', IHDR, file);
    writeChunkSync('IDAT', compressed, file);
    writeChunkSync('IEND', Buffer.alloc(0), file);
    file.end();
}

const crcTable = [];
for (let n = 0; n < 256; n++) {
    let c = n;
    for (let k = 0; k < 8; k++) {
        if (c & 1) c = 0xedb88320 ^ (c >>> 1);
        else c = c >>> 1;
    }
    crcTable[n] = c;
}

function calculateCRC32(buf) {
    if (typeof window === 'undefined') {
        try {
            const nativeCore = require('../../tools/mask-processor/index.js');
            if (nativeCore && nativeCore.calculateCrc32Native) {
                return nativeCore.calculateCrc32Native(buf);
            }
        } catch (e) {}
    }

    let crc = -1;
    for (let i = 0; i < buf.length; i++) {
        crc = (crc >>> 8) ^ crcTable[(crc ^ buf[i]) & 0xFF];
    }
    return (crc ^ -1);
}

export { writePng };
