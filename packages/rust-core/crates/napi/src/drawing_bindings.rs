use napi::bindgen_prelude::*;
use napi_derive::napi;

use pixelforge_core::drawing::{draw_line_core, draw_circle_core, merge_layers_core, draw_rect_core};
use pixelforge_core::render::apply_jitter_indices_core;

#[napi]
pub fn encode_hex(buffer: Buffer) -> String {
    pixelforge_core::utils::encode_hex(&buffer)
}

#[napi]
pub fn decode_hex(hex: String) -> Buffer {
    pixelforge_core::utils::decode_hex(&hex).into()
}

#[napi]
pub fn draw_line(mut buffer: Buffer, width: i32, height: i32, x0: i32, y0: i32, x1: i32, y1: i32, val: u8) -> Buffer {
    draw_line_core(&mut buffer, width, height, x0, y0, x1, y1, val);
    buffer
}

#[napi]
pub fn draw_circle(mut buffer: Buffer, width: i32, height: i32, cx: i32, cy: i32, radius: i32, val: u8, filled: bool) -> Buffer {
    draw_circle_core(&mut buffer, width, height, cx, cy, radius, val, filled);
    buffer
}

#[napi]
pub fn draw_rect(mut buffer: Buffer, width: i32, height: i32, x: i32, y: i32, w: i32, h: i32, val: u8) -> Buffer {
    draw_rect_core(&mut buffer, width, height, x, y, w, h, val);
    buffer
}

#[napi]
pub fn draw_polygon(
    mut buffer: Buffer,
    width: i32,
    height: i32,
    points: Vec<Vec<i32>>,
    val: u8,
) -> Buffer {
    let mut mapped_points = Vec::with_capacity(points.len());
    for p in points {
        if p.len() >= 2 {
            mapped_points.push((p[0], p[1]));
        }
    }
    pixelforge_core::drawing::draw_polygon_core(&mut buffer, width, height, &mapped_points, val);
    buffer
}

#[napi]
pub fn merge_layers(mut base: Buffer, base_w: i32, base_h: i32, top: Buffer, top_w: i32, top_h: i32, ox: i32, oy: i32) -> Buffer {
    merge_layers_core(&mut base, base_w, base_h, &top, top_w, top_h, ox, oy);
    base
}

#[napi]
pub fn apply_vfx_jitter(mut buffer: Buffer, width: i32, height: i32, prob: f64, seed: u32) -> Buffer {
    apply_jitter_indices_core(&mut buffer, width, height, prob as f32, seed);
    buffer
}
