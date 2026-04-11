use crate::drawing::draw_rect_core;

pub fn generate_item_asset_core(
    buffer: &mut [u8],
    width: i32,
    height: i32,
    part_name: &str,
    color_ramp_base: u8,
) {
    let cx = width / 2;
    let cy = height / 2;

    if part_name.contains("blade") {
        draw_rect_core(buffer, width, height, cx - 2, 4, 4, 20, color_ramp_base);
    } else if part_name.contains("guard") {
        draw_rect_core(buffer, width, height, cx - 6, 20, 12, 4, color_ramp_base);
    } else if part_name.contains("hilt") {
        draw_rect_core(buffer, width, height, cx - 1, 24, 2, 6, 61); // Wooden hilt
    }
}
