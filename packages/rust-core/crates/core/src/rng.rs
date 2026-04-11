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
