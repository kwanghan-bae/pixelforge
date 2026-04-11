use napi::bindgen_prelude::*;
use napi_derive::napi;
use serde::{Deserialize, Serialize};

use pixelforge_core::rng::SimpleRng;
use pixelforge_core::terrain::generate_terrain_indices_core;
use pixelforge_core::processor::{process_pixels_core, get_palette_indices_core};

// ─── NAPI-exposed structs ────────────────────────────────────────────────────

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

// ─── NAPI exported functions ─────────────────────────────────────────────────

#[napi]
pub fn get_closest_palette_index(r: u8, g: u8, b: u8, palette: Vec<Option<String>>) -> u32 {
    let parsed_palette: Vec<Option<(u8, u8, u8)>> = palette.into_iter()
        .map(|hex_opt| hex_opt.and_then(|h| pixelforge_core::utils::parse_hex_color(&h)))
        .collect();

    let mut min_dist = u32::MAX;
    let mut closest_idx = 1;

    for (p, color_rgb) in parsed_palette.iter().enumerate() {
        if p == 0 { continue; }
        if let Some(rgb) = color_rgb {
            let dist = pixelforge_core::utils::color_distance_squared(rgb, r, g, b);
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
pub fn generate_terrain_indices(width: u32, height: u32, seed: u32, theme: u32) -> Buffer {
    let indices = generate_terrain_indices_core(width, height, seed, theme);
    indices.into()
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
        pixelforge_core::nature::generate_ground_core(&mut buffer, width, height, ground_y, ground_color, rng.next_u32());
    }

    // 2. Trunk
    let trunk_dna = pixelforge_core::nature::TrunkDna {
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

    let tip = pixelforge_core::nature::draw_trunk_core(
        &mut buffer, width, height, root_x as f32, root_y as f32,
        &trunk_dna, trunk_mid, trunk_dark, rng.next_u32()
    );

    // 3. Canopy
    let canopy_dna = pixelforge_core::nature::CanopyDna {
        style: canopy.style,
        color_style: "".to_string(),
    };

    pixelforge_core::nature::draw_canopy_core(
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
    pixelforge_core::textures::apply_brick_core(&mut buffer, width, height, x, y, w, h, orientation, mortar_color_idx, None)
        .map_err(|e| Error::new(Status::InvalidArg, e))?;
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
    pixelforge_core::textures::apply_wood_core(&mut buffer, width, height, x, y, w, h, seed, grain_color_idx, None)
        .map_err(|e| Error::new(Status::InvalidArg, e))?;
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
    pixelforge_core::architecture::generate_building_asset_core(
        &mut buffer, width, height,
        &b_type, &material, &view_mode,
        cx, cy, c_base, c_top, c_left, c_right, seed
    );
    buffer
}

#[napi]
pub fn render_item_part(
    mut buffer: Buffer,
    width: i32,
    height: i32,
    part_name: String,
    color_ramp_base: u8,
) -> Buffer {
    pixelforge_core::item::generate_item_asset_core(&mut buffer, width, height, &part_name, color_ramp_base);
    buffer
}

#[napi]
pub fn apply_armor_remapping(mut buffer: Buffer, rule: String) -> Buffer {
    pixelforge_core::entity::apply_armor_remapping_core(&mut buffer, &rule);
    buffer
}
