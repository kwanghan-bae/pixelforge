/// Perlin Noise implementation.
/// Based on the classic Perlin Noise algorithm with a permutation table.

pub struct Perlin {
    p: [u8; 512],
}

impl Perlin {
    pub fn new(seed: u32) -> Self {
        let mut p = [0u8; 512];
        let mut permutation = [0u8; 256];
        for i in 0..256 {
            permutation[i] = i as u8;
        }

        // Simple seed-based shuffle for the permutation table
        // Note: Using a simple LCG-like shuffle for reproducibility and speed
        let mut internal_seed = seed;
        for i in (1..256).rev() {
            internal_seed = internal_seed.wrapping_mul(1103515245).wrapping_add(12345);
            let j = (internal_seed % (i as u32 + 1)) as usize;
            permutation.swap(i, j);
        }

        for i in 0..256 {
            p[i] = permutation[i];
            p[i + 256] = permutation[i];
        }

        Perlin { p }
    }

    fn fade(t: f64) -> f64 {
        t * t * t * (t * (t * 6.0 - 15.0) + 10.0)
    }

    fn lerp(t: f64, a: f64, b: f64) -> f64 {
        a + t * (b - a)
    }

    fn grad(hash: u8, x: f64, y: f64, z: f64) -> f64 {
        let h = hash & 15;
        let u = if h < 8 { x } else { y };
        let v = if h < 4 { y } else if h == 12 || h == 14 { x } else { z };
        let res_u = if (h & 1) == 0 { u } else { -u };
        let res_v = if (h & 2) == 0 { v } else { -v };
        res_u + res_v
    }

    pub fn noise(&self, mut x: f64, mut y: f64, mut z: f64) -> f64 {
        let unit_x = x.floor() as i32 & 255;
        let unit_y = y.floor() as i32 & 255;
        let unit_z = z.floor() as i32 & 255;

        let x_rel = x - x.floor();
        let y_rel = y - y.floor();
        let z_rel = z - z.floor();

        let u = Self::fade(x_rel);
        let v = Self::fade(y_rel);
        let w = Self::fade(z_rel);

        let ux = unit_x as usize;
        let uy = unit_y as usize;
        let uz = unit_z as usize;

        let a = self.p[ux] as usize + uy;
        let aa = self.p[a] as usize + uz;
        let ab = self.p[a + 1] as usize + uz;
        let b = self.p[ux + 1] as usize + uy;
        let ba = self.p[b] as usize + uz;
        let bb = self.p[b + 1] as usize + uz;

        Self::lerp(w,
            Self::lerp(v,
                Self::lerp(u, Self::grad(self.p[aa], x_rel, y_rel, z_rel), Self::grad(self.p[ba], x_rel - 1.0, y_rel, z_rel)),
                Self::lerp(u, Self::grad(self.p[ab], x_rel, y_rel - 1.0, z_rel), Self::grad(self.p[bb], x_rel - 1.0, y_rel - 1.0, z_rel))),
            Self::lerp(v,
                Self::lerp(u, Self::grad(self.p[aa + 1], x_rel, y_rel, z_rel - 1.0), Self::grad(self.p[ba + 1], x_rel - 1.0, y_rel, z_rel - 1.0)),
                Self::lerp(u, Self::grad(self.p[ab + 1], x_rel, y_rel - 1.0, z_rel - 1.0), Self::grad(self.p[bb + 1], x_rel - 1.0, y_rel - 1.0, z_rel - 1.0)))
        )
    }

    /// Generates a buffer of noise values for a specified range.
    pub fn generate_buffer(&self, width: u32, height: u32, scale: f64, z: f64) -> Vec<f32> {
        let mut buffer = Vec::with_capacity((width * height) as usize);
        for y in 0..height {
            for x in 0..width {
                let val = self.noise(x as f64 * scale, y as f64 * scale, z);
                buffer.push(val as f32);
            }
        }
        buffer
    }
}

#[cfg(test)]
mod tests {
    use super::*;

    #[test]
    fn test_perlin_output_range() {
        let perlin = Perlin::new(42);
        let buf = perlin.generate_buffer(8, 8, 0.1, 0.0);
        assert_eq!(buf.len(), 64);
        for &v in &buf {
            assert!(v >= -1.0 && v <= 1.0, "noise value {} out of range [-1, 1]", v);
        }
    }

    #[test]
    fn test_perlin_deterministic() {
        let p1 = Perlin::new(1337);
        let p2 = Perlin::new(1337);
        let b1 = p1.generate_buffer(4, 4, 0.1, 0.5);
        let b2 = p2.generate_buffer(4, 4, 0.1, 0.5);
        assert_eq!(b1, b2, "same seed should produce identical noise");
    }

    #[test]
    fn test_perlin_different_seeds() {
        let p1 = Perlin::new(1);
        let p2 = Perlin::new(2);
        let b1 = p1.generate_buffer(4, 4, 0.1, 0.0);
        let b2 = p2.generate_buffer(4, 4, 0.1, 0.0);
        assert_ne!(b1, b2, "different seeds should usually produce different noise");
    }
}
