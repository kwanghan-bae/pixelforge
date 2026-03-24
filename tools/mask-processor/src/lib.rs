#![deny(clippy::all)]

use napi::bindgen_prelude::*;
#[cfg(feature = "wasm")]
use wasm_bindgen::prelude::*;
use napi_derive::napi;
use serde::{Deserialize, Serialize};

mod utils;
mod rng;
mod processor;
mod terrain;
mod render;
mod drawing;
mod nature;
mod textures;
mod image_proc;
mod noise;
mod architecture;
mod entity;
mod item;

use crate::rng::SimpleRng;
use crate::processor::{process_pixels_core, get_palette_indices_core};
use crate::terrain::generate_terrain_indices_core;
use crate::render::{apply_lighting_pass_core, apply_bleed_core, apply_jitter_indices_core};
use crate::drawing::{draw_line_core, draw_circle_core, merge_layers_core, draw_rect_core};

#[napi(object)]
pub struct TrunkParams {
    pub style: String,
    pub width: f64,
    pub height: f64,
    pub scale_height: f64,
    pub taper: bool,
    pub count_min: i32,
    pub count_max: i32,
    pub segmented: bool,
    pub segment_height: i32,
    pub curve: f64,
    pub texture: String,
}

#[napi(object)]
pub struct CanopyParams {
    pub style: String,
}

#[derive(Serialize, Deserialize, Debug)]
#[napi(object)]
pub struct LayerData {
    pub name: String,
    pub color_index: u32,
    pub pixels: Vec<Vec<u32>>, // Array of [x, y]
}

#[napi]
pub fn get_closest_palette_index(r: u8, g: u8, b: u8, palette: Vec<Option<String>>) -> u32 {
    let parsed_palette: Vec<Option<(u8, u8, u8)>> = palette.into_iter()
        .map(|hex_opt| hex_opt.and_then(|h| utils::parse_hex_color(&h)))
        .collect();
    
    let mut min_dist = u32::MAX;
    let mut closest_idx = 1;

    for (p, color_rgb) in parsed_palette.iter().enumerate() {
        if p == 0 { continue; }
        if let Some(rgb) = color_rgb {
            let dist = utils::color_distance_squared(rgb, r, g, b);
            if dist < min_dist {
                min_dist = dist;
                closest_idx = p as u32;
            }
        }
    }
    closest_idx
}

#[napi]
pub fn extract_pixels(buffer: Buffer, palette: Vec<Option<String>>) -> Result<Vec<LayerData>> {
    let img = image::load_from_memory(&buffer).map_err(|e| {
        Error::new(Status::InvalidArg, format!("Failed to read image: {}", e))
    })?;
    let rgba_img = img.to_rgba8();
    let internal_layers = process_pixels_core(rgba_img.width(), rgba_img.height(), rgba_img.as_raw(), &palette);
    
    Ok(internal_layers.into_iter().map(|l| LayerData {
        name: format!("color_{}", l.color_index),
        color_index: l.color_index,
        pixels: l.pixels,
    }).collect())
}

#[napi]
pub fn extract_pixels_from_raw(buffer: Buffer, width: u32, height: u32, palette: Vec<Option<String>>) -> Result<Vec<LayerData>> {
    if buffer.len() as u32 != width * height * 4 {
        return Err(Error::new(Status::InvalidArg, "Buffer size does not match width * height * 4".to_string()));
    }
    let internal_layers = process_pixels_core(width, height, &buffer, &palette);
    
    Ok(internal_layers.into_iter().map(|l| LayerData {
        name: format!("color_{}", l.color_index),
        color_index: l.color_index,
        pixels: l.pixels,
    }).collect())
}

#[napi]
pub fn get_palette_indices(buffer: Buffer, palette: Vec<Option<String>>) -> Result<Buffer> {
    let indices = get_palette_indices_core(&buffer, &palette);
    Ok(indices.into())
}

#[napi]
pub fn apply_noise_native(mut buffer: Buffer, intensity: f64, seed: u32) -> Buffer {
    let mut rng_inst = SimpleRng::new(seed as u64);
    let intensity_f32 = intensity as f32;

    for i in (0..buffer.len()).step_by(4) {
        if buffer[i + 3] == 0 {
            continue;
        }
        let noise = (rng_inst.next_f32() * 2.0 - 1.0) * intensity_f32 * 255.0;
        
        for j in 0..3 {
            let val = buffer[i + j] as f32 + noise;
            buffer[i + j] = val.max(0.0).min(255.0) as u8;
        }
    }
    buffer
}

#[napi]
pub fn generate_terrain_indices(width: u32, height: u32, seed: u32, theme: u32) -> Buffer {
    let indices = generate_terrain_indices_core(width, height, seed, theme);
    indices.into()
}

#[napi]
pub fn apply_lighting_pass(buffer: Buffer, width: u32, height: u32, seed: u32) -> Buffer {
    let result = apply_lighting_pass_core(buffer.to_vec(), width, height, seed);
    result.into()
}

#[napi]
pub fn apply_bleed(buffer: Buffer, width: u32, height: u32, probability: f64, r: u8, g: u8, b: u8, a: u8) -> Buffer {
    let result = apply_bleed_core(buffer.to_vec(), width, height, probability as f32, [r, g, b, a]);
    result.into()
}

#[napi]
pub fn apply_bleed_indices(buffer: Buffer, width: u32, height: u32, probability: f64, bleed_color: u8, seed: u32) -> Buffer {
    let result = crate::render::apply_bleed_indices_core(&buffer, width, height, probability as f32, bleed_color, seed);
    result.into()
}

#[napi]
pub fn apply_paper_texture_native(mut buffer: Buffer, intensity: f64, seed: u32, noise1: u8, noise2: u8) -> Buffer {
    crate::render::apply_paper_texture_core(&mut buffer, intensity as f32, seed, noise1, noise2);
    buffer
}

#[napi]
pub fn encode_hex(buffer: Buffer) -> String {
    utils::encode_hex(&buffer)
}

#[napi]
pub fn decode_hex(hex: String) -> Buffer {
    utils::decode_hex(&hex).into()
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
    crate::drawing::draw_polygon_core(&mut buffer, width, height, &mapped_points, val);
    buffer
}
#[napi]
pub fn apply_vfx_jitter(mut buffer: Buffer, width: i32, height: i32, prob: f64, seed: u32) -> Buffer {
    apply_jitter_indices_core(&mut buffer, width, height, prob as f32, seed);
    buffer
}

#[napi]
pub fn merge_layers(mut base: Buffer, base_w: i32, base_h: i32, top: Buffer, top_w: i32, top_h: i32, ox: i32, oy: i32) -> Buffer {
    merge_layers_core(&mut base, base_w, base_h, &top, top_w, top_h, ox, oy);
    base
}

#[napi]
pub fn generate_nature_asset(
    mut buffer: Buffer,
    width: i32,
    height: i32,
    ground_y: i32,
    ground_color: u8,
    root_x: f64,
    root_y: f64,
    trunk: TrunkParams,
    trunk_mid: u8,
    trunk_dark: u8,
    canopy: CanopyParams,
    leaf_mid: u8,
    leaf_highlight: u8,
    leaf_shadow: u8,
    leaf_deep: u8,
    seed: u32,
) -> Buffer {
    let mut rng = SimpleRng::new(seed as u64);
    
    // 1. Ground
    if ground_y > 0 {
        crate::nature::generate_ground_core(&mut buffer, width, height, ground_y, ground_color, rng.next_u32());
    }

    // 2. Trunk
    let trunk_dna = crate::nature::TrunkDna {
        style: trunk.style,
        width: trunk.width as f32,
        height: trunk.height as f32,
        scale_height: trunk.scale_height as f32,
        taper: trunk.taper,
        count_min: trunk.count_min,
        count_max: trunk.count_max,
        segmented: trunk.segmented,
        segment_height: trunk.segment_height,
        curve: trunk.curve as f32,
        texture: trunk.texture,
    };
    
    let tip = crate::nature::draw_trunk_core(
        &mut buffer, width, height, root_x as f32, root_y as f32, 
        &trunk_dna, trunk_mid, trunk_dark, rng.next_u32()
    );

    // 3. Canopy
    let canopy_dna = crate::nature::CanopyDna {
        style: canopy.style,
        color_style: "".to_string(), // Currently unused in core
    };

    crate::nature::draw_canopy_core(
        &mut buffer, width, height, tip.0, tip.1,
        &canopy_dna, leaf_mid, leaf_highlight, leaf_shadow, leaf_deep, rng.next_u32()
    );

    buffer
}

#[napi]
pub fn apply_brick_native(
    mut buffer: Buffer,
    width: u32,
    height: u32,
    x: u32,
    y: u32,
    w: u32,
    h: u32,
    orientation: String,
    mortar_color_idx: u8,
) -> Result<Buffer> {
    crate::textures::apply_brick_core(&mut buffer, width, height, x, y, w, h, orientation, mortar_color_idx, None)?;
    Ok(buffer)
}

#[napi]
pub fn apply_wood_native(
    mut buffer: Buffer,
    width: u32,
    height: u32,
    x: u32,
    y: u32,
    w: u32,
    h: u32,
    seed: u32,
    grain_color_idx: u8,
) -> Result<Buffer> {
    crate::textures::apply_wood_core(&mut buffer, width, height, x, y, w, h, seed, grain_color_idx, None)?;
    Ok(buffer)
}

#[napi]
pub fn generate_building_asset(
    mut buffer: Buffer,
    width: i32,
    height: i32,
    b_type: String,
    material: String,
    view_mode: String,
    cx: i32,
    cy: i32,
    c_base: u8,
    c_top: u8,
    c_left: u8,
    c_right: u8,
    seed: u32,
) -> Buffer {
    crate::architecture::generate_building_asset_core(
        &mut buffer, width, height,
        &b_type, &material, &view_mode,
        cx, cy, c_base, c_top, c_left, c_right, seed
    );
    buffer
}

#[napi(js_name = "scale2xNative")]
pub fn scale2x_native(buffer: Buffer, width: u32, height: u32) -> Result<Buffer> {
    let result = crate::image_proc::scale2x_core(&buffer, width, height);
    Ok(Buffer::from(result))
}

#[napi(js_name = "applyDitheringNative")]
pub fn apply_dithering_native(
    buffer: Buffer,
    width: u32,
    height: u32,
    palette_buffer: Buffer,
) -> Result<Buffer> {
    let palette: Vec<(u8, u8, u8)> = palette_buffer
        .chunks_exact(3)
        .map(|c| (c[0], c[1], c[2]))
        .collect();
    
    let result = crate::image_proc::apply_dithering_core(&buffer, width, height, &palette);
    Ok(Buffer::from(result))
}

#[napi(js_name = "generateNoiseBufferNative")]
pub fn generate_noise_buffer_native(seed: u32, width: u32, height: u32, scale: f64, z: f64) -> Result<Buffer> {
    let perlin = crate::noise::Perlin::new(seed);
    let result = perlin.generate_buffer(width, height, scale, z);
    
    // Convert Vec<f32> to Buffer (Uint8Array-like in JS)
    // We'll interpret the noise [-1.0, 1.0] to [0, 255] for easier consumption in some JS parts,
    // OR just return the raw float buffer if needed. 
    // The implementation_plan says "buffer of noise values", usually floats are better for Perlin.
    // However, NAPI Buffer is a byte buffer. We can transmute the Vec<f32> to Vec<u8>.
    
    let bytes: Vec<u8> = result.into_iter()
        .flat_map(|f| f.to_le_bytes().to_vec())
        .collect();
        
    Ok(Buffer::from(bytes))
}

#[napi(js_name = "calculateCrc32Native")]
pub fn calculate_crc32_native(buffer: Buffer) -> u32 {
    crate::utils::calculate_crc32(&buffer)
}

#[napi]
pub fn render_item_part(
    mut buffer: Buffer,
    width: i32,
    height: i32,
    part_name: String,
    color_ramp_base: u8,
) -> Buffer {
    crate::item::generate_item_asset_core(&mut buffer, width, height, &part_name, color_ramp_base);
    buffer
}

#[napi]
pub fn merge_entity_parts(
    mut base: Buffer,
    width: i32,
    height: i32,
    parts: Vec<Buffer>, // Each buffer should be [pixels..., w, h, ox, oy] or similar, 
    // but for simplicity, let's take a flat list of buffers if they are all 32x32.
    // Actually, let's use a struct or just multiple calls.
    // merge_layers already exists!
) -> Buffer {
    base
}

#[napi]
pub fn apply_armor_remapping(mut buffer: Buffer, rule: String) -> Buffer {
    crate::entity::apply_armor_remapping_core(&mut buffer, &rule);
    buffer
}

#[napi]
pub fn apply_weather_indices(
    mut buffer: Buffer,
    width: i32,
    height: i32,
    weather_type: u32,
    intensity: f64,
    seed: u32,
    weather_color: u8,
) -> Buffer {
    crate::render::apply_weather_indices_core(
        &mut buffer,
        width,
        height,
        weather_type,
        intensity as f32,
        seed,
        weather_color,
    );
    buffer
}

#[napi]
pub fn apply_post_processing(
    mut buffer: Buffer,
    width: i32,
    height: i32,
    effects_json: String,
    seed: u32,
) -> Result<Buffer> {
    let effects: Vec<crate::render::PostProcessEffect> = serde_json::from_str(&effects_json)
        .map_err(|e| Error::new(Status::InvalidArg, format!("Failed to parse effects JSON: {}", e)))?;
    
    crate::render::apply_post_processing_core(
        &mut buffer,
        width,
        height,
        effects,
        seed,
    );
    Ok(buffer)
}

#[napi(js_name = "detectEdgesNative")]
pub fn detect_edges_native(buffer: Buffer, width: u32, height: u32) -> Result<Vec<crate::image_proc::EdgePoint>> {
    let edges = crate::image_proc::detect_edges_core(&buffer, width, height);
    Ok(edges)
}

// --- WASM Compatibility Layer ---

#[cfg(feature = "wasm")]
#[wasm_bindgen]
pub fn apply_bleed_wasm(buffer: &mut [u8], width: u32, height: u32, probability: f64, bleed_color: u8, seed: u32) {
    let result = crate::render::apply_bleed_indices_core(buffer, width, height, probability as f32, bleed_color, seed);
    buffer.copy_from_slice(&result);
}

#[cfg(feature = "wasm")]
#[wasm_bindgen]
pub fn apply_weather_wasm(buffer: &mut [u8], width: i32, height: i32, weather_type: u32, intensity: f64, seed: u32, color: u8) {
    crate::render::apply_weather_indices_core(buffer, width, height, weather_type, intensity as f32, seed, color);
}

#[cfg(feature = "wasm")]
#[wasm_bindgen]
pub fn apply_post_processing_wasm(buffer: &mut [u8], width: i32, height: i32, effects_json: String, seed: u32) {
    if let Ok(effects) = serde_json::from_str(&effects_json) {
        crate::render::apply_post_processing_core(buffer, width, height, effects, seed);
    }
}

#[cfg(test)]
mod tests {
    use crate::utils;

    #[test]
    fn test_utils_integration() {
        assert_eq!(utils::parse_hex_color("#FF0000"), Some((255, 0, 0)));
    }
}
