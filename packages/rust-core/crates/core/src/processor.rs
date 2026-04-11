use std::collections::HashMap;
use crate::utils::{parse_hex_color, color_distance_squared};

pub struct LayerDataInternal {
    pub color_index: u32,
    pub pixels: Vec<Vec<u32>>,
}

pub fn process_pixels_core(
    width: u32, 
    height: u32, 
    raw_pixels: &[u8], 
    palette: &[Option<String>]
) -> Vec<LayerDataInternal> {
    // Pre-parse the palette
    let parsed_palette: Vec<Option<(u8, u8, u8)>> = palette.iter()
        .map(|hex_opt| hex_opt.as_ref().and_then(|h| parse_hex_color(h)))
        .collect();

    // Group pixels by color_index
    let mut layers_map: HashMap<usize, Vec<Vec<u32>>> = HashMap::new();

    for y in 0..height {
        for x in 0..width {
            let idx = ((y * width + x) * 4) as usize;
            let r = raw_pixels[idx];
            let g = raw_pixels[idx + 1];
            let b = raw_pixels[idx + 2];
            let a = raw_pixels[idx + 3];

            if a < 128 { continue; }

            let mut min_dist = u32::MAX;
            let mut best_index = 0;

            for (i, target_color_opt) in parsed_palette.iter().enumerate() {
                if i == 0 { continue; }
                if let Some(target_color) = target_color_opt {
                    let dist = color_distance_squared(target_color, r, g, b);
                    if dist < min_dist {
                        min_dist = dist;
                        best_index = i;
                    }
                }
            }

            layers_map
                .entry(best_index)
                .or_insert_with(Vec::new)
                .push(vec![x, y]);
        }
    }

    let mut result_layers = Vec::new();
    for (color_index, pixels) in layers_map.into_iter() {
        result_layers.push(LayerDataInternal {
            color_index: color_index as u32,
            pixels,
        });
    }
    
    result_layers.sort_by(|a, b| a.color_index.cmp(&b.color_index));
    result_layers
}

pub fn get_palette_indices_core(
    buffer: &[u8], 
    palette: &[Option<String>]
) -> Vec<u8> {
    let parsed_palette: Vec<Option<(u8, u8, u8)>> = palette.iter()
        .map(|hex_opt| hex_opt.as_ref().and_then(|h| parse_hex_color(h)))
        .collect();

    let pixel_count = buffer.len() / 4;
    let mut result = Vec::with_capacity(pixel_count);

    for i in 0..pixel_count {
        let idx = i * 4;
        let r = buffer[idx];
        let g = buffer[idx + 1];
        let b = buffer[idx + 2];
        let a = buffer[idx + 3];

        if a < 128 {
            result.push(0u8);
            continue;
        }

        let mut min_dist = u32::MAX;
        let mut best_index = 0u8;

        for (p_idx, target_color_opt) in parsed_palette.iter().enumerate() {
            if p_idx == 0 { continue; }
            if let Some(target_color) = target_color_opt {
                let dist = color_distance_squared(target_color, r, g, b);
                if dist < min_dist {
                    min_dist = dist;
                    best_index = p_idx as u8;
                }
            }
        }
        result.push(best_index);
    }
    result
}
