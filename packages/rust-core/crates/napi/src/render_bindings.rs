use napi::bindgen_prelude::*;
use napi_derive::napi;

use pixelforge_core::rng::SimpleRng;
use pixelforge_core::render::{apply_lighting_pass_core, apply_bleed_core};

#[derive(serde::Serialize, serde::Deserialize)]
#[napi(object)]
pub struct EdgePoint {
    pub x: u32,
    pub y: u32,
    pub strength: f64,
    pub angle: f64,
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
    let result = pixelforge_core::render::apply_bleed_indices_core(&buffer, width, height, probability as f32, bleed_color, seed);
    result.into()
}

#[napi]
pub fn apply_paper_texture_native(mut buffer: Buffer, intensity: f64, seed: u32, noise1: u8, noise2: u8) -> Buffer {
    pixelforge_core::render::apply_paper_texture_core(&mut buffer, intensity as f32, seed, noise1, noise2);
    buffer
}

#[napi]
pub fn apply_noise_native(mut buffer: Buffer, intensity: f64, seed: u32) -> Buffer {
    let mut rng_inst = SimpleRng::new(seed as u64);
    let intensity_f32 = intensity as f32;

    for i in (0..buffer.len()).step_by(4) {
        if buffer[i + 3] == 0 { continue; }
        let noise = (rng_inst.next_f32() * 2.0 - 1.0) * intensity_f32 * 255.0;
        for j in 0..3 {
            let val = buffer[i + j] as f32 + noise;
            buffer[i + j] = val.max(0.0).min(255.0) as u8;
        }
    }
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
    pixelforge_core::render::apply_weather_indices_core(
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
    let effects: Vec<pixelforge_core::render::PostProcessEffect> = serde_json::from_str(&effects_json)
        .map_err(|e| Error::new(Status::InvalidArg, format!("Failed to parse effects JSON: {}", e)))?;

    pixelforge_core::render::apply_post_processing_core(
        &mut buffer,
        width,
        height,
        effects,
        seed,
    );
    Ok(buffer)
}

#[napi(js_name = "scale2xNative")]
pub fn scale2x_native(buffer: Buffer, width: u32, height: u32) -> Result<Buffer> {
    let result = pixelforge_core::image_proc::scale2x_core(&buffer, width, height);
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

    let result = pixelforge_core::image_proc::apply_dithering_core(&buffer, width, height, &palette);
    Ok(Buffer::from(result))
}

#[napi(js_name = "generateNoiseBufferNative")]
pub fn generate_noise_buffer_native(seed: u32, width: u32, height: u32, scale: f64, z: f64) -> Result<Buffer> {
    let perlin = pixelforge_core::noise::Perlin::new(seed);
    let result = perlin.generate_buffer(width, height, scale, z);

    let bytes: Vec<u8> = result.into_iter()
        .flat_map(|f| f.to_le_bytes().to_vec())
        .collect();

    Ok(Buffer::from(bytes))
}

#[napi(js_name = "calculateCrc32Native")]
pub fn calculate_crc32_native(buffer: Buffer) -> u32 {
    pixelforge_core::utils::calculate_crc32(&buffer)
}

#[napi(js_name = "detectEdgesNative")]
pub fn detect_edges_native(buffer: Buffer, width: u32, height: u32) -> Result<Vec<EdgePoint>> {
    let edges = pixelforge_core::image_proc::detect_edges_core(&buffer, width, height);
    Ok(edges.into_iter().map(|e| EdgePoint {
        x: e.x,
        y: e.y,
        strength: e.strength,
        angle: e.angle,
    }).collect())
}
