use crate::rng::SimpleRng;

pub fn generate_ground_core(
    buffer: &mut [u8],
    width: i32,
    height: i32,
    ground_y: i32,
    color_idx: u8,
    seed: u32,
) {
    let mut rng = SimpleRng::new(seed as u64);
    for x in 0..width {
        let noise = if ( ((x as f32 * 0.5).sin() + rng.next_f32()) > 1.0 ) { 1 } else { 0 };
        for y in (ground_y - noise)..(height) {
            if x >= 0 && x < width && y >= 0 && y < height {
                buffer[(y * width + x) as usize] = color_idx;
            }
        }
    }
}

pub struct TrunkDna {
    pub style: String,
    pub width: f32,
    pub height: f32,
    pub scale_height: f32,
    pub taper: bool,
    pub count_min: i32,
    pub count_max: i32,
    pub segmented: bool,
    pub segment_height: i32,
    pub curve: f32,
    pub texture: String,
}

pub struct CanopyDna {
    pub style: String,
    pub color_style: String,
}

pub fn draw_trunk_core(
    buffer: &mut [u8],
    width: i32,
    height_img: i32,
    root_x: f32,
    root_y: f32,
    dna: &TrunkDna,
    mid_color: u8,
    dark_color: u8,
    seed: u32,
) -> (f32, f32) {
    let mut rng = SimpleRng::new(seed as u64);
    
    if dna.style == "multiStem" {
        let count = rng.range(dna.count_min, dna.count_max);
        let spacing = 3.0;
        let start_x = root_x - ((count as f32 - 1.0) * spacing) / 2.0;
        let base_h = 20.0 + rng.next_f32() * 5.0;
        let mut final_tip = (root_x, root_y - base_h);

        for i in 0..count {
            let sx = (start_x + i as f32 * spacing + (rng.next_f32() - 0.5)) as i32;
            let sh = (base_h - ((i as f32 - count as f32 / 2.0).abs() * 2.0) + rng.next_f32() * 3.0) as i32;
            
            for y in 0..sh {
                let py = (root_y as i32 - y);
                let col = if dna.segmented && (y % dna.segment_height == 0) { dark_color } else { mid_color };
                
                if sx >= 0 && sx < width && py >= 0 && py < height_img {
                    buffer[(py * width + sx) as usize] = col;
                }
                if dna.width > 1.0 && sx + 1 < width && py >= 0 && py < height_img {
                     buffer[(py * width + sx + 1) as usize] = col;
                }
            }
            if i == count / 2 {
                final_tip = (sx as f32, root_y - sh as f32);
            }
        }
        final_tip
    } else if dna.style == "curved" {
        let h = 18.0 + rng.next_f32() * 4.0;
        let cs = dna.curve;
        let dir = if rng.next_f32() > 0.5 { 1.0 } else { -1.0 };
        
        for y in 0..(h as i32) {
            let px = (root_x + (y as f32 / h).powi(2) * cs * dir) as i32;
            let py = root_y as i32 - y;
            let col = if dna.texture == "rough" && rng.next_f32() > 0.7 { dark_color } else { mid_color };
            
            if px >= 0 && px < width && py >= 0 && py < height_img {
                buffer[(py * width + px) as usize] = col;
                if px + 1 < width {
                    buffer[(py * width + px + 1) as usize] = col;
                }
            }
        }
        ((root_x + cs * dir), root_y - h)
    } else {
        let h_base = if dna.height > 0.0 { dna.height } else { 14.0 + rng.next_f32() * 6.0 };
        let h = (h_base * dna.scale_height) as i32;
        let mut cx = root_x;
        for y in 0..h {
            if dna.style == "wobbly" {
                cx += (rng.next_f32() - 0.5) * 1.5;
            }
            let py = root_y as i32 - y;
            let cw = if dna.taper { dna.width * (1.0 - (y as f32 / h as f32) * 0.7) } else { dna.width };
            
            let start_x = (cx - cw / 2.0).floor() as i32;
            let end_x = (cx + cw / 2.0).ceil() as i32;
            
            for x in start_x..end_x {
                if x >= 0 && x < width && py >= 0 && py < height_img {
                    let col = if x == start_x { dark_color } else { mid_color };
                    buffer[(py * width + x) as usize] = col;
                }
            }
        }
        (cx, root_y - h as f32)
    }
}

pub fn draw_canopy_core(
    buffer: &mut [u8],
    width: i32,
    height_img: i32,
    tx: f32,
    ty: f32,
    dna: &CanopyDna,
    mid: u8,
    highlight: u8,
    shadow: u8,
    deep: u8,
    seed: u32,
) {
    let mut rng = SimpleRng::new(seed as u64);
    
    if dna.style == "starBurst" {
        let lc = 5 + (rng.next_f32() * 3.0) as i32;
        for i in 0..lc {
            let angle = std::f32::consts::PI + (std::f32::consts::PI / lc as f32) * i as f32 + (rng.next_f32() - 0.5) * 0.5;
            let length = 8.0 + rng.next_f32() * 4.0;
            for r in 0..(length as i32) {
                let px = (tx + angle.cos() * r as f32) as i32;
                let py = (ty + angle.sin() * r as f32 + (r as f32 / length).powi(2) * 5.0) as i32;
                
                if px >= 0 && px < width && py >= 0 && py < height_img {
                    buffer[(py * width + px) as usize] = mid;
                    if r < (length as i32 / 2) && py + 1 < height_img {
                        buffer[((py + 1) * width + px) as usize] = shadow;
                    }
                }
            }
        }
    } else if dna.style == "triangleLayered" {
        for l in 0..3 {
            let ly = ty as i32 + (l * 4);
            let w = 3 + l * 2;
            for y in 0..3 {
                for x in (-w + y)..=(w - y) {
                    let px = tx as i32 + x;
                    let py = ly + y;
                    let ny = y as f32 / 3.0;
                    if px >= 0 && px < width && py >= 0 && py < height_img {
                        let col = if ny < 0.25 { highlight } else if ny > 0.75 { deep } else { mid };
                        buffer[(py * width + px) as usize] = col;
                    }
                }
            }
        }
    } else {
        // Blob / Circular
        let r = 6.0 + rng.next_f32() * 2.0;
        let r_sq = r * r;
        for y in -(r as i32)..=(r as i32) {
            for x in -(r as i32)..=(r as i32) {
                if (x as f32 * x as f32 + y as f32 * y as f32) <= r_sq {
                    let px = tx as i32 + x;
                    let py = ty as i32 + y;
                    let ny = (y as f32 + r) / (r * 2.0);
                    if px >= 0 && px < width && py >= 0 && py < height_img {
                        let col = if ny < 0.2 { highlight } else if ny > 0.8 { deep } else if ny > 0.6 { shadow } else { mid };
                        buffer[(py * width + px) as usize] = col;
                    }
                }
            }
        }
    }
}
