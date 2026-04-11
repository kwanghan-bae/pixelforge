use wasm_bindgen::prelude::*;

/// Merge two palette-index layers (top over base, ignoring zeros). Returns new merged buffer.
#[wasm_bindgen]
pub fn merge_layers(
    base: &[u8],
    base_w: i32,
    base_h: i32,
    top: &[u8],
    top_w: i32,
    top_h: i32,
    ox: i32,
    oy: i32,
) -> Vec<u8> {
    let mut buf = base.to_vec();
    pixelforge_core::drawing::merge_layers_core(&mut buf, base_w, base_h, top, top_w, top_h, ox, oy);
    buf
}

/// Draw a Bresenham line on a palette-index buffer. Returns new buffer with line drawn.
#[wasm_bindgen]
pub fn draw_line(
    buffer: &[u8],
    width: i32,
    height: i32,
    x0: i32,
    y0: i32,
    x1: i32,
    y1: i32,
    val: u8,
) -> Vec<u8> {
    let mut buf = buffer.to_vec();
    pixelforge_core::drawing::draw_line_core(&mut buf, width, height, x0, y0, x1, y1, val);
    buf
}

/// Draw a filled or outline circle on a palette-index buffer. Returns new buffer.
#[wasm_bindgen]
pub fn draw_circle(
    buffer: &[u8],
    width: i32,
    height: i32,
    cx: i32,
    cy: i32,
    radius: i32,
    val: u8,
    filled: bool,
) -> Vec<u8> {
    let mut buf = buffer.to_vec();
    pixelforge_core::drawing::draw_circle_core(&mut buf, width, height, cx, cy, radius, val, filled);
    buf
}

/// Draw a filled rectangle on a palette-index buffer. Returns new buffer.
#[wasm_bindgen]
pub fn draw_rect(
    buffer: &[u8],
    width: i32,
    height: i32,
    x: i32,
    y: i32,
    w: i32,
    h: i32,
    val: u8,
) -> Vec<u8> {
    let mut buf = buffer.to_vec();
    pixelforge_core::drawing::draw_rect_core(&mut buf, width, height, x, y, w, h, val);
    buf
}

/// Apply bleed (ink-spread) effect on a palette-index buffer. Returns new buffer.
#[wasm_bindgen]
pub fn apply_bleed_indices(
    buffer: &[u8],
    width: u32,
    height: u32,
    probability: f64,
    bleed_color: u8,
    seed: u32,
) -> Vec<u8> {
    pixelforge_core::render::apply_bleed_indices_core(buffer, width, height, probability as f32, bleed_color, seed)
}

/// Generate terrain palette-index buffer.
#[wasm_bindgen]
pub fn generate_terrain_indices(width: u32, height: u32, seed: u32, theme: u32) -> Vec<u8> {
    pixelforge_core::terrain::generate_terrain_indices_core(width, height, seed, theme)
}

/// Apply weather (rain/snow) effect to a palette-index buffer. Returns new buffer.
#[wasm_bindgen]
pub fn apply_weather_indices(
    buffer: &[u8],
    width: i32,
    height: i32,
    weather_type: u32,
    intensity: f64,
    seed: u32,
    weather_color: u8,
) -> Vec<u8> {
    let mut buf = buffer.to_vec();
    pixelforge_core::render::apply_weather_indices_core(&mut buf, width, height, weather_type, intensity as f32, seed, weather_color);
    buf
}

/// Apply post-processing effects defined by a JSON string. Returns new buffer, or empty Vec on parse error.
#[wasm_bindgen]
pub fn apply_post_processing(
    buffer: &[u8],
    width: i32,
    height: i32,
    effects_json: &str,
    seed: u32,
) -> Vec<u8> {
    match serde_json::from_str(effects_json) {
        Ok(effects) => {
            let mut buf = buffer.to_vec();
            pixelforge_core::render::apply_post_processing_core(&mut buf, width, height, effects, seed);
            buf
        }
        Err(_) => Vec::new(),
    }
}
