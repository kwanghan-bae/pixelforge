use napi::bindgen_prelude::*;

pub fn apply_brick_core(
    buffer: &mut [u8],
    width: u32,
    height: u32,
    x: u32,
    y: u32,
    w: u32,
    h: u32,
    orientation: String,
    mortar_color_idx: u8,
    mask_color: Option<u8>,
) -> Result<Buffer> {
    let orientation = orientation.to_uppercase();
    let brick_h = 4;

    let m = if orientation == "LEFT" { 0.5 } 
            else if orientation == "RIGHT" { -0.5 }
            else { 0.0 };

    let c1 = y as f32 - m * x as f32;
    let c2 = (y + h) as f32 - m * x as f32;
    let c3 = y as f32 - m * (x + w) as f32;
    let c4 = (y + h) as f32 - m * (x + w) as f32;

    let c_min = c1.min(c2).min(c3).min(c4).floor();
    let c_max = c1.max(c2).max(c3).max(c4).ceil();

    let mut _count = 0;
    let mut c = c_min;
    while c <= c_max {
        for dx in 0..w {
            let cur_x = x + dx;
            let cur_y = (m * cur_x as f32 + c).round() as i32;
            
            if cur_x < width && cur_y >= 0 && cur_y < height as i32 {
                let idx = cur_y as usize * width as usize + cur_x as usize;
                
                let mut can_draw = true;
                if let Some(mc) = mask_color {
                    if buffer[idx] != mc {
                        can_draw = false;
                    }
                }
                
                if can_draw {
                    buffer[idx] = mortar_color_idx;
                    _count += 1;
                }
            }
        }
        c += brick_h as f32;
    }
    
    Ok(Buffer::from(vec![]))
}

pub fn apply_wood_core(
    buffer: &mut [u8],
    width: u32,
    height: u32,
    x: u32,
    y: u32,
    w: u32,
    h: u32,
    seed: u32,
    grain_color_idx: u8,
    mask_color: Option<u8>,
) -> Result<Buffer> {
    use crate::rng::SimpleRng;
    let mut rng = SimpleRng::new(seed as u64);
    
    let count = 5 + (rng.next_f32() * 5.0) as u32;

    for _ in 0..count {
        let lx = x + (rng.next_f32() * w as f32) as u32;
        if lx >= width { continue; }
        
        for dy in 0..h {
            let ty = y + dy;
            if ty >= height { break; }
            let idx = ty as usize * width as usize + lx as usize;
            
            let mut can_draw = true;
            if let Some(mc) = mask_color {
                if buffer[idx] != mc {
                    can_draw = false;
                }
            }
            if can_draw {
                buffer[idx] = grain_color_idx;
            }
        }
    }

    Ok(Buffer::from(vec![]))
}
