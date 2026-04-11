// Simple Xorshift RNG for deterministic noise/generation
pub struct SimpleRng {
    state: u64,
}

impl SimpleRng {
    pub fn new(seed: u64) -> Self {
        Self { state: if seed == 0 { 0xACE1 } else { seed } }
    }
    pub fn next_f32(&mut self) -> f32 {
        self.state ^= self.state << 13;
        self.state ^= self.state >> 7;
        self.state ^= self.state << 17;
        (self.state % 1000000) as f32 / 1000000.0
    }
    pub fn next_u32(&mut self) -> u32 {
        self.state ^= self.state << 13;
        self.state ^= self.state >> 7;
        self.state ^= self.state << 17;
        (self.state % 0xFFFFFFFF) as u32
    }
    pub fn range(&mut self, min: i32, max: i32) -> i32 {
        let r = self.next_f32();
        min + (r * (max - min + 1) as f32).floor() as i32
    }
}

#[cfg(test)]
mod tests {
    use super::*;

    #[test]
    fn test_simple_rng_determinism() {
        let mut rng1 = SimpleRng::new(42);
        let mut rng2 = SimpleRng::new(42);
        // Same seed must produce identical sequences
        for _ in 0..10 {
            assert_eq!(rng1.next_f32().to_bits(), rng2.next_f32().to_bits());
        }
    }

    #[test]
    fn test_simple_rng_next_f32_range() {
        let mut rng = SimpleRng::new(123);
        for _ in 0..100 {
            let v = rng.next_f32();
            assert!(v >= 0.0 && v < 1.0, "next_f32 should be in [0, 1), got {}", v);
        }
    }

    #[test]
    fn test_simple_rng_different_seeds_differ() {
        let mut rng1 = SimpleRng::new(1);
        let mut rng2 = SimpleRng::new(2);
        // Different seeds should not produce the same first value
        let v1 = rng1.next_u32();
        let v2 = rng2.next_u32();
        assert_ne!(v1, v2, "Different seeds should produce different values");
    }

    #[test]
    fn test_simple_rng_range_bounds() {
        let mut rng = SimpleRng::new(999);
        for _ in 0..100 {
            let v = rng.range(0, 9);
            assert!(v >= 0 && v <= 9, "range(0,9) should be in [0,9], got {}", v);
        }
    }

    #[test]
    fn test_zero_seed_uses_fallback() {
        // Seed 0 should use the fallback value and not panic
        let mut rng = SimpleRng::new(0);
        let v = rng.next_f32();
        assert!(v >= 0.0 && v < 1.0);
    }
}
