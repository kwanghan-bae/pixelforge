use crate::drawing::merge_layers_core;

pub fn merge_entity_parts_core(
    base: &mut [u8],
    width: i32,
    height: i32,
    parts: Vec<(Vec<u8>, i32, i32, i32, i32)>, // (buffer, w, h, ox, oy)
) {
    for (part_buf, p_w, p_h, ox, oy) in parts {
        merge_layers_core(base, width, height, &part_buf, p_w, p_h, ox, oy);
    }
}

pub fn apply_armor_remapping_core(
    buffer: &mut [u8],
    rule: &str, // "hq", "yoroi", etc.
) {
    if rule == "hq" || rule == "yoroi" {
        for pixel in buffer.iter_mut() {
            if *pixel == 1 { *pixel = 240; }
            else if *pixel == 3 { *pixel = 255; }
        }
    }
}
