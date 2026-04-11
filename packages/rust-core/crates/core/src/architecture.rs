use crate::drawing::{draw_polygon_core, draw_rect_core};
use crate::rng::SimpleRng;

pub struct PrismParams {
    pub cx: i32,
    pub bottom_y: i32,
    pub w: i32,
    pub d: i32,
    pub h: i32,
    pub c_top: u8,
    pub c_left: u8,
    pub c_right: u8,
}

pub fn draw_prism_core(
    buffer: &mut [u8],
    width: i32,
    height: i32,
    params: &PrismParams,
) {
    let top_center_y = params.bottom_y - params.h;
    
    let lx = params.w * 2;
    let ly = params.w;
    let rx = params.d * 2;
    let ry = params.d;
    
    // Top face
    let vt_bottom = (params.cx, top_center_y);
    let vt_left = (params.cx - lx, top_center_y - ly);
    let vt_right = (params.cx + rx, top_center_y - ry);
    let vt_top = (params.cx - lx + rx, top_center_y - ly - ry);
    
    draw_polygon_core(buffer, width, height, &[vt_bottom, vt_left, vt_top, vt_right], params.c_top);
    
    // Left face
    let vb_bottom = (params.cx, params.bottom_y);
    let vb_left = (params.cx - lx, params.bottom_y - ly);
    draw_polygon_core(buffer, width, height, &[vt_bottom, vt_left, vb_left, vb_bottom], params.c_left);
    
    // Right face
    let vb_right = (params.cx + rx, params.bottom_y - ry);
    draw_polygon_core(buffer, width, height, &[vt_bottom, vt_right, vb_right, vb_bottom], params.c_right);
}

pub fn apply_noise_to_face(
    buffer: &mut [u8], width: i32, height: i32,
    bounds_x: i32, bounds_y: i32, bounds_w: i32, bounds_h: i32,
    target_colors: &[u8], intensity: f32, seed: u32,
) {
    let mut rng = SimpleRng::new(seed as u64);
    for y in bounds_y..(bounds_y + bounds_h) {
        if y < 0 || y >= height { continue; }
        for x in bounds_x..(bounds_x + bounds_w) {
            if x < 0 || x >= width { continue; }
            let idx = (y * width + x) as usize;
            let current = buffer[idx];
            
            if target_colors.contains(&current) {
                // simple indexed noise (shift color up/down)
                let noise_shift = ((rng.next_f32() * 2.0 - 1.0) * intensity * 5.0) as i32;
                if noise_shift != 0 {
                    let new_val = (current as i32 + noise_shift).clamp(1, 255) as u8;
                    buffer[idx] = new_val;
                }
            }
        }
    }
}

pub fn generate_building_asset_core(
    buffer: &mut [u8], width: i32, height: i32,
    b_type: &str, material: &str, view_mode: &str,
    cx: i32, cy: i32, 
    c_base: u8, c_top: u8, c_left: u8, c_right: u8,
    seed: u32,
) {
    let mut rng = SimpleRng::new(seed as u64);

    if view_mode == "ISOMETRIC" {
        let mut w = 12;
        let mut d = 12;
        let mut h = 16;
        if b_type == "Tower" { w = 8; d = 8; h = 24; }
        if b_type == "Wall" { w = 4; d = 20; h = 10; }

        let params = PrismParams {
            cx, bottom_y: cy, w, d, h, c_top, c_left, c_right
        };
        draw_prism_core(buffer, width, height, &params);

        let bounds_x = cx - 32;
        let bounds_y = cy - 32;
        
        if material == "Stone" || material == "Brick" {
            apply_noise_to_face(buffer, width, height, bounds_x, bounds_y, 64, 64, &[c_top, c_left, c_right], 0.15, rng.next_u32());
            if material == "Brick" {
                // Left face brick
                crate::textures::apply_brick_core(buffer, width as u32, height as u32,
                    bounds_x.max(0) as u32, bounds_y.max(0) as u32, 64, 64, "LEFT".to_string(),
                    if c_left > 5 { c_left - 2 } else { 1 }, Some(c_left)
                ).ok();
                // Right face brick
                crate::textures::apply_brick_core(buffer, width as u32, height as u32,
                    bounds_x.max(0) as u32, bounds_y.max(0) as u32, 64, 64, "RIGHT".to_string(),
                    if c_right > 5 { c_right - 2 } else { 1 }, Some(c_right)
                ).ok();
            }
        } else if material == "Wood" {
            crate::textures::apply_wood_core(buffer, width as u32, height as u32, 
                bounds_x.max(0) as u32, bounds_y.max(0) as u32, 64, 64, rng.next_u32(), 
                if c_left > 5 { c_left - 3 } else { 1 }, Some(c_left)
            ).ok();
        }

    } else if view_mode == "TOP" {
        let rw = if b_type == "Wall" { 4 } else { 20 };
        let rh = if b_type == "Wall" { 20 } else { 20 };
        let rx = if b_type == "Wall" { cx - 2 } else { cx - 10 };
        let ry = cy - 10;
        draw_rect_core(buffer, width, height, rx, ry, rw, rh, c_top);
    } else { // SIDE view
        draw_rect_core(buffer, width, height, cx - 10, cy - 20, 20, 20, c_left);
        // Door
        draw_rect_core(buffer, width, height, cx - 3, cy - 8, 6, 8, if c_left > 10 { c_left - 5 } else { 1 });
    }
}

