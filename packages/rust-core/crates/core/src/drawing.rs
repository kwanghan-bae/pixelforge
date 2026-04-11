/// 버퍼에 선을 그립니다 (Bresenham 알고리즘).
pub fn draw_line_core(
    buffer: &mut [u8],
    width: i32,
    height: i32,
    x0: i32,
    y0: i32,
    x1: i32,
    y1: i32,
    val: u8,
) {
    let dx = (x1 - x0).abs();
    let sx = if x0 < x1 { 1 } else { -1 };
    let dy = -(y1 - y0).abs();
    let sy = if y0 < y1 { 1 } else { -1 };
    let mut err = dx + dy;

    let mut curr_x = x0;
    let mut curr_y = y0;

    loop {
        if curr_x >= 0 && curr_x < width && curr_y >= 0 && curr_y < height {
            buffer[(curr_y * width + curr_x) as usize] = val;
        }

        if curr_x == x1 && curr_y == y1 {
            break;
        }

        let e2 = 2 * err;
        if e2 >= dy {
            err += dy;
            curr_x += sx;
        }
        if e2 <= dx {
            err += dx;
            curr_y += sy;
        }
    }
}

/// 버퍼에 원을 그립니다 (Midpoint circle 알고리즘).
pub fn draw_circle_core(
    buffer: &mut [u8],
    width: i32,
    height: i32,
    cx: i32,
    cy: i32,
    radius: i32,
    val: u8,
    filled: bool,
) {
    if filled {
        for y in (cy - radius)..(cy + radius + 1) {
            for x in (cx - radius)..(cx + radius + 1) {
                if x >= 0 && x < width && y >= 0 && y < height {
                    let dx = x - cx;
                    let dy = y - cy;
                    if dx * dx + dy * dy <= radius * radius {
                        buffer[(y * width + x) as usize] = val;
                    }
                }
            }
        }
    } else {
        let mut x = radius;
        let mut y = 0;
        let mut err = 0;

        while x >= y {
            let pts = [
                (cx + x, cy + y), (cx + y, cy + x),
                (cx - y, cy + x), (cx - x, cy + y),
                (cx - x, cy - y), (cx - y, cy - x),
                (cx + y, cy - x), (cx + x, cy - y),
            ];

            for (px, py) in pts {
                if px >= 0 && px < width && py >= 0 && py < height {
                    buffer[(py * width + px) as usize] = val;
                }
            }

            y += 1;
            if err <= 0 {
                err += 2 * y + 1;
            } else {
                x -= 1;
                err += 2 * (y - x) + 1;
            }
        }
    }
}

/// 레이어 합성 (오프셋 포함)
pub fn merge_layers_core(
    base: &mut [u8],
    base_w: i32,
    base_h: i32,
    top: &[u8],
    top_w: i32,
    top_h: i32,
    ox: i32,
    oy: i32,
) {
    for y in 0..top_h {
        let ty = oy + y;
        if ty < 0 || ty >= base_h { continue; }
        
        for x in 0..top_w {
            let tx = ox + x;
            if tx < 0 || tx >= base_w { continue; }
            
            let val = top[(y * top_w + x) as usize];
            if val != 0 {
                base[(ty * base_w + tx) as usize] = val;
            }
        }
    }
}

pub fn draw_rect_core(
    buffer: &mut [u8], width: i32, height: i32,
    x: i32, y: i32, w: i32, h: i32, color: u8
) {
    for j in y..(y + h) {
        if j < 0 || j >= height { continue; }
        for i in x..(x + w) {
            if i < 0 || i >= width { continue; }
            buffer[(j * width + i) as usize] = color;
        }
    }
}

/// 버퍼에 다각형을 채웁니다 (Scanline fill 알고리즘).
pub fn draw_polygon_core(
    buffer: &mut [u8],
    width: i32,
    height: i32,
    points: &[(i32, i32)],
    color: u8,
) {
    if points.len() < 3 { return; }

    let mut min_y = points[0].1;
    let mut max_y = points[0].1;
    for &(_, y) in points {
        if y < min_y { min_y = y; }
        if y > max_y { max_y = y; }
    }

    if min_y >= height || max_y < 0 { return; }
    let start_y = min_y.max(0);
    let end_y = max_y.min(height - 1);

    for y in start_y..=end_y {
        let mut nodes: Vec<i32> = Vec::new();
        let mut j = points.len() - 1;
        
        for i in 0..points.len() {
            let (xi, yi) = points[i];
            let (xj, yj) = points[j];
            
            if (yi < y && yj >= y) || (yj < y && yi >= y) {
                let inter_x = xi + (y - yi) * (xj - xi) / (yj - yi);
                nodes.push(inter_x);
            }
            j = i;
        }
        
        nodes.sort_unstable();
        
        let mut k = 0;
        while k + 1 < nodes.len() {
            let mut x_start = nodes[k];
            let mut x_end = nodes[k+1];
            
            if x_start < width && x_end >= 0 {
                x_start = x_start.max(0);
                x_end = x_end.min(width - 1);
                
                for x in x_start..=x_end {
                    buffer[(y * width + x) as usize] = color;
                }
            }
            k += 2;
        }
    }
}

#[cfg(test)]
mod tests {
    use super::*;

    #[test]
    fn test_draw_line_horizontal() {
        let mut buf = vec![0u8; 10 * 10];
        draw_line_core(&mut buf, 10, 10, 0, 5, 9, 5, 1);
        // All pixels on row 5 should be set
        for x in 0..10 {
            assert_eq!(buf[5 * 10 + x], 1, "pixel at ({}, 5) should be 1", x);
        }
    }

    #[test]
    fn test_draw_line_vertical() {
        let mut buf = vec![0u8; 10 * 10];
        draw_line_core(&mut buf, 10, 10, 3, 0, 3, 9, 2);
        for y in 0..10 {
            assert_eq!(buf[y * 10 + 3], 2, "pixel at (3, {}) should be 2", y);
        }
    }

    #[test]
    fn test_draw_circle_filled() {
        let mut buf = vec![0u8; 20 * 20];
        draw_circle_core(&mut buf, 20, 20, 10, 10, 3, 5, true);
        // Center pixel must be set
        assert_eq!(buf[10 * 20 + 10], 5);
        // Corner pixel far away must be 0
        assert_eq!(buf[0], 0);
    }

    #[test]
    fn test_merge_layers_basic() {
        let mut base = vec![0u8; 4];
        let top = vec![0u8, 7u8, 0u8, 0u8];
        merge_layers_core(&mut base, 4, 1, &top, 4, 1, 0, 0);
        // Only non-zero values from top are written
        assert_eq!(base[1], 7);
        assert_eq!(base[0], 0);
    }

    #[test]
    fn test_draw_rect() {
        let mut buf = vec![0u8; 10 * 10];
        draw_rect_core(&mut buf, 10, 10, 2, 2, 3, 3, 9);
        assert_eq!(buf[2 * 10 + 2], 9);
        assert_eq!(buf[4 * 10 + 4], 9);
        assert_eq!(buf[0], 0);
    }
}
