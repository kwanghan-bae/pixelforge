use crate::rng::SimpleRng;
use serde::{Deserialize, Serialize};

#[derive(Serialize, Deserialize, Debug)]
#[serde(tag = "type")]
pub enum PostProcessEffect {
    Bleed { probability: f32, color: u8 },
    Jitter { probability: f32 },
    PaperTexture { intensity: f32, noise1: u8, noise2: u8 },
    Weather { weather_type: u32, intensity: f32, color: u8 },
}

/// LightingEngine의 로직을 배치로 처리합니다.
/// 픽셀 데이터(RGBA), 위치 정보, 너비/높이 등을 받아 일괄 조명 효과를 적용합니다.
pub fn apply_lighting_pass_core(
    mut buffer: Vec<u8>,
    width: u32,
    height: u32,
    seed: u32,
) -> Vec<u8> {
    let mut rng = SimpleRng::new(seed as u64);
    let cx = width as f32 / 2.0;
    let cy = height as f32 / 2.0;
    let max_dist = (cx * cx + cy * cy).sqrt();

    for y in 0..height {
        for x in 0..width {
            let idx = ((y * width + x) * 4) as usize;
            if idx + 3 >= buffer.len() { break; }
            
            // Alpha가 0이면 건너뜀
            if buffer[idx + 3] == 0 { continue; }

            // 1. Vignette 계산
            let dx = x as f32 - cx;
            let dy = y as f32 - cy;
            let dist = (dx * dx + dy * dy).sqrt();
            let vignette = 1.0 - (dist / max_dist) * 0.4;

            // 2. Noise 계산
            let noise = (rng.next_f32() - 0.5) * 18.0;

            // 3. 색상 적용
            for i in 0..3 {
                let val = buffer[idx + i] as f32 * vignette + noise;
                buffer[idx + i] = val.max(0.0).min(255.0) as u8;
            }
        }
    }
    buffer
}

/// 잉크 번짐 효과 (Bleeding) 시뮬레이션
pub fn apply_bleed_core(
    buffer: Vec<u8>,
    width: u32,
    height: u32,
    probability: f32,
    bleed_color: [u8; 4],
) -> Vec<u8> {
    let mut rng = SimpleRng::new(42); // 고정 시드 또는 외부 주입
    let mut new_buffer = buffer.clone();

    for y in 1..(height - 1) {
        for x in 1..(width - 1) {
            let idx = ((y * width + x) * 4) as usize;
            
            // 현재 픽셀이 불투명하고 확률에 당첨되면 주변으로 번짐
            if buffer[idx + 3] > 0 && rng.next_f32() < probability {
                let neighbors = [
                    ((y * width + (x - 1)) * 4) as usize,
                    ((y * width + (x + 1)) * 4) as usize,
                    (((y - 1) * width + x) * 4) as usize,
                    (((y + 1) * width + x) * 4) as usize,
                ];

                for n_idx in neighbors {
                    if n_idx + 3 < new_buffer.len() && new_buffer[n_idx + 3] == 0 {
                        new_buffer[n_idx] = bleed_color[0];
                        new_buffer[n_idx + 1] = bleed_color[1];
                        new_buffer[n_idx + 2] = bleed_color[2];
                        new_buffer[n_idx + 3] = bleed_color[3];
                    }
                }
            }
        }
    }
    new_buffer
}

pub fn apply_jitter_indices_core(
    buffer: &mut [u8],
    width: i32,
    height: i32,
    probability: f32,
    seed: u32,
) {
    let mut rng = SimpleRng::new(seed as u64);
    for i in 0..buffer.len() {
        if buffer[i] == 0 { continue; } // 투명은 무시
        if rng.next_f32() < probability {
            let offset = (rng.next_f32() * 3.0).floor() as i32 - 1; // -1, 0, 1
            let new_val = (buffer[i] as i32 + offset).max(0).min(255) as u8;
            buffer[i] = new_val;
        }
    }
}

pub fn apply_paper_texture_core(
    buffer: &mut [u8],
    intensity: f32,
    seed: u32,
    noise1: u8,
    noise2: u8,
) {
    let mut rng = SimpleRng::new(seed as u64);
    for i in 0..buffer.len() {
        if buffer[i] != 0 && rng.next_f32() < intensity {
            buffer[i] = if rng.next_f32() > 0.5 { noise1 } else { noise2 };
        }
    }
}

pub fn apply_bleed_indices_core(
    buffer: &[u8],
    width: u32,
    height: u32,
    probability: f32,
    bleed_color: u8,
    seed: u32,
) -> Vec<u8> {
    let mut rng = SimpleRng::new(seed as u64);
    let mut new_buffer = buffer.to_vec();

    for y in 1..(height - 1) {
        for x in 1..(width - 1) {
            let idx = (y * width + x) as usize;
            if buffer[idx] != 0 && rng.next_f32() < probability {
                let neighbors = [
                    (y * width + (x - 1)) as usize,
                    (y * width + (x + 1)) as usize,
                    ((y - 1) * width + x) as usize,
                    ((y + 1) * width + x) as usize,
                ];
                for &n_idx in &neighbors {
                    if n_idx < new_buffer.len() && new_buffer[n_idx] == 0 {
                        new_buffer[n_idx] = bleed_color;
                    }
                }
            }
        }
    }
    new_buffer
}

pub fn apply_weather_indices_core(
    buffer: &mut [u8],
    width: i32,
    height: i32,
    weather_type: u32, // 1: RAIN, 2: SNOW
    intensity: f32,
    seed: u32,
    weather_color: u8,
) {
    let mut rng = SimpleRng::new(seed as u64);
    let count = ((width * height) as f32 * (intensity / 1000.0)) as i32;

    if weather_type == 1 { // RAIN
        for _ in 0..count {
            let x = (rng.next_u32() % width as u32) as i32;
            let y = (rng.next_u32() % height as u32) as i32;
            // Draw a short slanted line
            crate::drawing::draw_line_core(buffer, width, height, x, y, x - 1, y + 2, weather_color);
        }
    } else if weather_type == 2 { // SNOW
        for _ in 0..(count * 2) {
            let x = rng.next_u32() % width as u32;
            let y = rng.next_u32() % height as u32;
            let idx = (y * width as u32 + x) as usize;
            if idx < buffer.len() {
                buffer[idx] = weather_color;
            }
        }
    }
}

pub fn apply_post_processing_core(
    buffer: &mut [u8],
    width: i32,
    height: i32,
    effects: Vec<PostProcessEffect>,
    seed: u32,
) {
    let mut current_seed = seed;
    for effect in effects {
        match effect {
            PostProcessEffect::Bleed { probability, color } => {
                let result = apply_bleed_indices_core(buffer, width as u32, height as u32, probability, color, current_seed);
                buffer.copy_from_slice(&result);
            }
            PostProcessEffect::Jitter { probability } => {
                apply_jitter_indices_core(buffer, width, height, probability, current_seed);
            }
            PostProcessEffect::PaperTexture { intensity, noise1, noise2 } => {
                apply_paper_texture_core(buffer, intensity, current_seed, noise1, noise2);
            }
            PostProcessEffect::Weather { weather_type, intensity, color } => {
                apply_weather_indices_core(buffer, width, height, weather_type, intensity, current_seed, color);
            }
        }
        current_seed = current_seed.wrapping_add(12345);
    }
}
