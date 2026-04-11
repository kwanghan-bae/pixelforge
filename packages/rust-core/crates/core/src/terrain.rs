use crate::rng::SimpleRng;

pub fn generate_terrain_indices_core(width: u32, height: u32, seed: u32, theme: u32) -> Vec<u8> {
    let mut rng = SimpleRng::new(seed as u64);
    let grid_w = width / 16;
    let grid_h = height / 16;
    let mut grid = vec![0i8; (grid_w * grid_h) as usize];

    // println!("Rust Terrain: grid_w={}, grid_h={}, theme={}", grid_w, grid_h, theme);

    // 1. Initial Seed
    let mut land_count = 0;
    for i in 0..grid.len() {
        if theme == 4 { // Palace
            grid[i] = 1;
        } else {
            let gx = (i as u32 % grid_w) as f32;
            let gy = (i as u32 / grid_w) as f32;
            
            let nx = (gx - (grid_w as f32 / 2.0)) / (grid_w as f32 / 2.0);
            let ny = (gy - (grid_h as f32 / 2.0)) / (grid_h as f32 / 2.0);
            let dist = (nx * nx + ny * ny).sqrt();
            
            // Lower base threshold to 0.4 to increase water probability
            let base_threshold = 0.4;
            let prob = rng.next_f32();
            
            // If prob > threshold, it becomes land (1).
            // We want land at center, water at edges.
            // dist = 0 at center, dist = 1 at edges.
            // threshold + dist*0.5 => at center 0.4, at edges 0.9.
            // So probability of being land decreases as we move away from center. Correct.
            if prob > (base_threshold + dist * 0.5) {
                grid[i] = 1;
                land_count += 1;
            }
        }
    }
    // println!("Rust Terrain: Initial land count = {}/{}", land_count, grid.len());

    // 2. Cellular Automata (3 passes)
    if theme != 4 {
        for _ in 0..3 {
            let mut temp = grid.clone();
            for y in 0..grid_h {
                for x in 0..grid_w {
                    let mut walls = 0;
                    for ny in (y as i32 - 1)..=(y as i32 + 1) {
                        for nx in (x as i32 - 1)..=(x as i32 + 1) {
                            if nx < 0 || ny < 0 || nx >= grid_w as i32 || ny >= grid_h as i32 {
                                walls += 1;
                            } else if grid[(ny * grid_w as i32 + nx) as usize] == 1 {
                                walls += 1;
                            }
                        }
                    }
                    if walls > 4 {
                        temp[(y * grid_w + x) as usize] = 1;
                    } else if walls < 4 {
                        temp[(y * grid_w + x) as usize] = 0;
                    }
                }
            }
            grid = temp;
        }
    }

    // 3. Final Pixel Rendering (Return Index Buffer)
    let mut result = vec![0u8; (width * height) as usize];
    for y in 0..height {
        for x in 0..width {
            let gx = x / 16;
            let gy = y / 16;
            let tile_type = grid[(gy * grid_w + gx) as usize];
            
            let color_idx: u8;
            if tile_type == 0 {
                let base = match theme {
                    2 => 101, // Winter
                    3 => 81,  // Mystic
                    _ => 36,  // Indigo/Water
                };
                let wave = (x as f32 * 0.15 + y as f32 * 0.1).sin() + (y as f32 * 0.2).cos();
                let shade = ((wave + 2.0) / 4.0 * 5.0) as u8;
                color_idx = base + shade.min(4);
            } else {
                let base = match theme {
                    1 => 76, // Fall
                    2 => 56, // Winter
                    3 => 66, // Mystic
                    4 => 16, // Palace
                    5 => 61, // Maritime
                    _ => 41, // Spring/Default
                };
                
                let noise = if (x as f32 * 1.5).sin() * (y as f32 * 1.5).cos() > 0.5 { 1 } else { 0 };
                let mut shade = 2 + noise;

                let n_n = if gy > 0 && grid[((gy - 1) * grid_w + gx) as usize] == tile_type { 1 } else { 0 };
                if n_n == 0 && (y % 16) < 2 {
                    shade = 0;
                }
                
                if theme == 4 && (x % 16 == 0 || y % 16 == 0) {
                    shade = 0;
                }

                color_idx = base + shade.min(4);
            }
            result[(y * width + x) as usize] = color_idx;
        }
    }
    result
}

#[cfg(test)]
mod tests {
    use super::*;

    #[test]
    fn test_generate_terrain_indices_output_size() {
        let width = 64u32;
        let height = 64u32;
        let result = generate_terrain_indices_core(width, height, 42, 0);
        assert_eq!(
            result.len(),
            (width * height) as usize,
            "output buffer should be width * height bytes"
        );
    }

    #[test]
    fn test_generate_terrain_indices_deterministic() {
        let result1 = generate_terrain_indices_core(64, 64, 12345, 0);
        let result2 = generate_terrain_indices_core(64, 64, 12345, 0);
        assert_eq!(result1, result2, "same seed should produce identical terrain");
    }

    #[test]
    fn test_generate_terrain_different_seeds_differ() {
        let result1 = generate_terrain_indices_core(64, 64, 1, 0);
        let result2 = generate_terrain_indices_core(64, 64, 2, 0);
        assert_ne!(result1, result2, "different seeds should produce different terrain");
    }

    #[test]
    fn test_generate_terrain_all_themes() {
        // All themes (0-5) should produce valid output without panicking
        for theme in 0..=5u32 {
            let result = generate_terrain_indices_core(64, 64, 42, theme);
            assert_eq!(result.len(), 64 * 64, "theme {} should produce correct buffer size", theme);
        }
    }
}
