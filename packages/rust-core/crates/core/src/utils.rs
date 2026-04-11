// Color and common utilities
pub fn parse_hex_color(hex: &str) -> Option<(u8, u8, u8)> {
    let hex = hex.trim_start_matches('#');
    if hex.len() != 6 {
        return None;
    }
    let r = u8::from_str_radix(&hex[0..2], 16).ok()?;
    let g = u8::from_str_radix(&hex[2..4], 16).ok()?;
    let b = u8::from_str_radix(&hex[4..6], 16).ok()?;
    Some((r, g, b))
}

pub fn color_distance_squared(c1: &(u8, u8, u8), r: u8, g: u8, b: u8) -> u32 {
    let dr = c1.0 as i32 - r as i32;
    let dg = c1.1 as i32 - g as i32;
    let db = c1.2 as i32 - b as i32;
    (dr * dr + dg * dg + db * db) as u32
}

const HEX_CHARS: &[u8; 16] = b"0123456789ABCDEF";

pub fn encode_hex(buffer: &[u8]) -> String {
    let mut result = String::with_capacity(buffer.len() * 2);
    for &b in buffer {
        result.push(HEX_CHARS[(b >> 4) as usize] as char);
        result.push(HEX_CHARS[(b & 0x0F) as usize] as char);
    }
    result
}

pub fn decode_hex(hex: &str) -> Vec<u8> {
    let hex_bytes = hex.as_bytes();
    let mut result = Vec::with_capacity(hex_bytes.len() / 2);
    for i in (0..hex_bytes.len()).step_by(2) {
        if i + 1 < hex_bytes.len() {
            let h = match hex_bytes[i] {
                b'0'..=b'9' => hex_bytes[i] - b'0',
                b'A'..=b'F' => hex_bytes[i] - b'A' + 10,
                b'a'..=b'f' => hex_bytes[i] - b'a' + 10,
                _ => 0,
            };
            let l = match hex_bytes[i+1] {
                b'0'..=b'9' => hex_bytes[i+1] - b'0',
                b'A'..=b'F' => hex_bytes[i+1] - b'A' + 10,
                b'a'..=b'f' => hex_bytes[i+1] - b'a' + 10,
                _ => 0,
            };
            result.push((h << 4) | l);
        }
    }
    result
}

const CRC_TABLE: [u32; 256] = {
    let mut table = [0u32; 256];
    let mut i = 0;
    while i < 256 {
        let mut c = i as u32;
        let mut k = 0;
        while k < 8 {
            if c & 1 != 0 {
                c = 0xedb88320 ^ (c >> 1);
            } else {
                c >>= 1;
            }
            k += 1;
        }
        table[i] = c;
        i += 1;
    }
    table
};

pub fn calculate_crc32(buf: &[u8]) -> u32 {
    let mut crc = 0xffffffffu32;
    for &b in buf {
        crc = CRC_TABLE[((crc ^ b as u32) & 0xff) as usize] ^ (crc >> 8);
    }
    crc ^ 0xffffffffu32
}
