use napi::bindgen_prelude::*;

pub fn scale2x_core(input: &[u8], width: u32, height: u32) -> Vec<u8> {
    let new_w = width * 2;
    let new_h = height * 2;
    let mut output = vec![0u8; (new_w * new_h) as usize];

    for y in 0..height {
        for x in 0..width {
            let p = input[(y * width + x) as usize];
            
            // Neighbors
            let a = if y > 0 { input[((y - 1) * width + x) as usize] } else { p };
            let b = if x < width - 1 { input[(y * width + x + 1) as usize] } else { p };
            let c = if x > 0 { input[(y * width + x - 1) as usize] } else { p };
            let d = if y < height - 1 { input[((y + 1) * width + x) as usize] } else { p };

            // Scale2x Algorithm (EPX)
            // 1 2
            // 3 4
            let (mut p1, mut p2, mut p3, mut p4) = (p, p, p, p);
            
            if c == a && c != d && a != b { p1 = a; }
            if a == b && a != c && b != d { p2 = b; }
            if b == d && b != a && d != c { p4 = d; }
            if d == c && d != b && c != a { p3 = c; }

            output[(y * 2 * new_w + x * 2) as usize] = p1;
            output[(y * 2 * new_w + x * 2 + 1) as usize] = p2;
            output[((y * 2 + 1) * new_w + x * 2) as usize] = p3;
            output[((y * 2 + 1) * new_w + x * 2 + 1) as usize] = p4;
        }
    }
    output
}

pub fn apply_dithering_core(
    input: &[u8],
    width: u32,
    height: u32,
    palette: &[(u8, u8, u8)],
) -> Vec<u8> {
    let mut output = vec![0u8; (width * height) as usize];
    let mut errors = vec![0.0f32; (width * height * 3) as usize];

    for y in 0..height {
        for x in 0..width {
            let idx = (y * width + x) as usize;
            let color_idx = input[idx];

            if color_idx == 0 { // Transparent
                output[idx] = 0;
                continue;
            }

            let (r_base, g_base, b_base) = palette[color_idx as usize];
            let e_idx = idx * 3;
            
            let r = r_base as f32 + errors[e_idx];
            let g = g_base as f32 + errors[e_idx + 1];
            let b = b_base as f32 + errors[e_idx + 2];

            // Clamp
            let r_clamped = r.max(0.0).min(255.0);
            let g_clamped = g.max(0.0).min(255.0);
            let b_clamped = b.max(0.0).min(255.0);

            // Find nearest in palette (Euclidean)
            let mut min_dist = f32::MAX;
            let mut closest_idx = 1u8; // Skip transparent
            
            for (i, p_color) in palette.iter().enumerate() {
                if i == 0 { continue; }
                let dr = r_clamped - p_color.0 as f32;
                let dg = g_clamped - p_color.1 as f32;
                let db = b_clamped - p_color.2 as f32;
                let dist = dr*dr + dg*dg + db*db;
                if dist < min_dist {
                    min_dist = dist;
                    closest_idx = i as u8;
                }
            }

            output[idx] = closest_idx;

            let (cr, cg, cb) = palette[closest_idx as usize];
            let err_r = r - cr as f32;
            let err_g = g - cg as f32;
            let err_b = b - cb as f32;

            // Distribute error
            let distribute = |dx: i32, dy: i32, factor: f32, errors: &mut [f32], x: u32, y: u32, w: u32, h: u32, er: f32, eg: f32, eb: f32| {
                let nx = x as i32 + dx;
                let ny = y as i32 + dy;
                if nx >= 0 && nx < w as i32 && ny >= 0 && ny < h as i32 {
                    let n_idx = (ny * w as i32 + nx) as usize * 3;
                    errors[n_idx] += er * factor;
                    errors[n_idx + 1] += eg * factor;
                    errors[n_idx + 2] += eb * factor;
                }
            };

            distribute(1, 0, 7.0/16.0, &mut errors, x, y, width, height, err_r, err_g, err_b);
            distribute(-1, 1, 3.0/16.0, &mut errors, x, y, width, height, err_r, err_g, err_b);
            distribute(0, 1, 5.0/16.0, &mut errors, x, y, width, height, err_r, err_g, err_b);
            distribute(1, 1, 1.0/16.0, &mut errors, x, y, width, height, err_r, err_g, err_b);
        }
    }
    output
}

#[derive(serde::Serialize, serde::Deserialize)]
#[napi_derive::napi(object)]
pub struct EdgePoint {
    pub x: u32,
    pub y: u32,
    pub strength: f64,
    pub angle: f64,
}

pub fn detect_edges_core(
    buffer: &[u8],
    width: u32,
    height: u32,
) -> Vec<EdgePoint> {
    let mut edges = Vec::new();
    let sobel_x = [[-1i32, 0, 1], [-2, 0, 2], [-1, 0, 1]];
    let sobel_y = [[-1i32, -2, -1], [0, 0, 0], [1, 2, 1]];

    for y in 1..(height - 1) {
        for x in 1..(width - 1) {
            let mut gx = 0i32;
            let mut gy = 0i32;

            for ky in -1..=1 {
                for kx in -1..=1 {
                    let px = (x as i32 + kx) as u32;
                    let py = (y as i32 + ky) as u32;
                    let intensity = buffer[(py * width + px) as usize] as i32;
                    
                    gx += intensity * sobel_x[(ky + 1) as usize][(kx + 1) as usize];
                    gy += intensity * sobel_y[(ky + 1) as usize][(kx + 1) as usize];
                }
            }

            let strength = ((gx * gx + gy * gy) as f64).sqrt();
            if strength > 10.0 {
                edges.push(EdgePoint {
                    x,
                    y,
                    strength,
                    angle: (gy as f64).atan2(gx as f64),
                });
            }
        }
    }
    edges
}
