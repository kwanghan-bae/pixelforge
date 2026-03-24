# Phase 1: 픽셀 아트 품질 고도화 - 상세 구현 가이드

## 🎯 목표
현재 절차적 생성 품질을 **게임 프로덕션에 사용 가능한 수준**으로 끌어올리기

## 📊 현재 상태 vs 목표
| 지표 | 현재 | 목표 | 개선율 |
|------|------|------|--------|
| 마스크 데이터 | 6,148개 | 50,000개 | 714% ↑ |
| 시각적 품질 | 3/10 | 8/10 | 166% ↑ |
| 재사용 가능성 | 20% | 80% | 300% ↑ |

---

## 🔍 Task 1.1: 안티앨리어싱 시스템 구현 (1주)

### 배경 지식
픽셀 아트의 "계단 현상(jaggies)"은 대각선/곡선이 픽셀 단위로 끊어져 보이는 현상입니다. 안티앨리어싱은 중간 톤 픽셀을 사용해 이를 완화합니다.

### 웹 검색 전략
```
1차 검색: "pixel art anti-aliasing techniques semi-tone double pixel"
2차 검색: "pixel art smooth edges algorithm implementation"
3차 검색: "bresenham line algorithm anti-aliasing"
참고 자료: Aseprite AA 알고리즘, Lospec 튜토리얼
```

### 구현 단계

#### Step 1.1.1: Semi-Tone 색상 생성기 구현
**파일**: `src/utils/AntiAliasing.js`

```javascript
export class AntiAliasing {
    /**
     * 두 색상 사이의 중간 톤 생성
     * @param {string} color1 - 첫 번째 색상 (hex)
     * @param {string} color2 - 두 번째 색상 (hex)
     * @param {number} ratio - 혼합 비율 (0.0 ~ 1.0)
     * @returns {string} 중간 톤 색상 (hex)
     */
    static blendColors(color1, color2, ratio = 0.5) {
        const c1 = this.hexToRgb(color1);
        const c2 = this.hexToRgb(color2);
        
        const r = Math.round(c1.r * (1 - ratio) + c2.r * ratio);
        const g = Math.round(c1.g * (1 - ratio) + c2.g * ratio);
        const b = Math.round(c1.b * (1 - ratio) + c2.b * ratio);
        
        return this.rgbToHex(r, g, b);
    }

    static hexToRgb(hex) {
        const result = /^#?([a-f\d]{2})([a-f\d]{2})([a-f\d]{2})$/i.exec(hex);
        return result ? {
            r: parseInt(result[1], 16),
            g: parseInt(result[2], 16),
            b: parseInt(result[3], 16)
        } : null;
    }

    static rgbToHex(r, g, b) {
        return "#" + ((1 << 24) + (r << 16) + (g << 8) + b).toString(16).slice(1);
    }
}
```

#### Step 1.1.2: Edge Detection 알고리즘
**파일**: `src/utils/EdgeDetector.js`

```javascript
export class EdgeDetector {
    /**
     * Sobel 필터로 엣지 검출
     * @param {Layer} layer - 입력 레이어
     * @returns {Array<{x, y, strength}>} 엣지 포인트 배열
     */
    static detectEdges(layer) {
        const edges = [];
        const sobelX = [[-1, 0, 1], [-2, 0, 2], [-1, 0, 1]];
        const sobelY = [[-1, -2, -1], [0, 0, 0], [1, 2, 1]];
        
        for (let y = 1; y < layer.height - 1; y++) {
            for (let x = 1; x < layer.width - 1; x++) {
                let gx = 0, gy = 0;
                
                // Sobel 필터 적용
                for (let ky = -1; ky <= 1; ky++) {
                    for (let kx = -1; kx <= 1; kx++) {
                        const pixel = layer.getPixel(x + kx, y + ky);
                        const intensity = this.getIntensity(pixel);
                        
                        gx += intensity * sobelX[ky + 1][kx + 1];
                        gy += intensity * sobelY[ky + 1][kx + 1];
                    }
                }
                
                const strength = Math.sqrt(gx * gx + gy * gy);
                if (strength > 100) { // 임계값
                    edges.push({ x, y, strength, angle: Math.atan2(gy, gx) });
                }
            }
        }
        
        return edges;
    }

    static getIntensity(hexColor) {
        const colorIdx = parseInt(hexColor, 16);
        return colorIdx; // 간단 버전, 실제로는 RGB → Grayscale 변환
    }
}
```

#### Step 1.1.3: AA 적용기
**파일**: `src/utils/AntiAliasingApplicator.js`

```javascript
import { AntiAliasing } from './AntiAliasing.js';
import { EdgeDetector } from './EdgeDetector.js';

export class AntiAliasingApplicator {
    /**
     * 레이어에 AA 적용
     * @param {Layer} layer - 입력 레이어
     * @param {Array<string>} palette - 색상 팔레트
     * @returns {Layer} AA 적용된 레이어
     */
    static apply(layer, palette) {
        const edges = EdgeDetector.detectEdges(layer);
        const outputLayer = layer.clone();
        
        edges.forEach(edge => {
            const { x, y, angle } = edge;
            
            // 엣지 방향에 따라 이웃 픽셀 결정
            const neighbors = this.getNeighborsAlongEdge(layer, x, y, angle);
            
            if (neighbors.fg && neighbors.bg) {
                const fgColor = palette[parseInt(neighbors.fg, 16)];
                const bgColor = palette[parseInt(neighbors.bg, 16)];
                
                // 50% 혼합 색상 생성
                const blendedColor = AntiAliasing.blendColors(fgColor, bgColor, 0.5);
                
                // 팔레트에서 가장 가까운 색상 찾기
                const closestIdx = this.findClosestColorInPalette(blendedColor, palette);
                
                // AA 픽셀 배치
                const aaPositions = this.calculateAAPositions(x, y, angle);
                aaPositions.forEach(pos => {
                    if (this.isEdgePixel(layer, pos.x, pos.y)) {
                        outputLayer.setPixel(pos.x, pos.y, closestIdx.toString(16).padStart(2, '0'));
                    }
                });
            }
        });
        
        return outputLayer;
    }

    static getNeighborsAlongEdge(layer, x, y, angle) {
        // 엣지 각도에 따라 전경/배경 결정
        const dx = Math.cos(angle);
        const dy = Math.sin(angle);
        
        const fg = layer.getPixel(Math.round(x + dx), Math.round(y + dy));
        const bg = layer.getPixel(Math.round(x - dx), Math.round(y - dy));
        
        return { fg, bg };
    }

    static findClosestColorInPalette(targetColor, palette) {
        const target = AntiAliasing.hexToRgb(targetColor);
        let minDistance = Infinity;
        let closestIdx = 0;
        
        palette.forEach((color, idx) => {
            const c = AntiAliasing.hexToRgb(color);
            const distance = Math.sqrt(
                Math.pow(target.r - c.r, 2) +
                Math.pow(target.g - c.g, 2) +
                Math.pow(target.b - c.b, 2)
            );
            
            if (distance < minDistance) {
                minDistance = distance;
                closestIdx = idx;
            }
        });
        
        return closestIdx;
    }

    static calculateAAPositions(x, y, angle) {
        // 엣지 방향의 수직 방향으로 AA 픽셀 배치
        const perpAngle = angle + Math.PI / 2;
        const offset = 0.5;
        
        return [
            { x: Math.round(x + Math.cos(perpAngle) * offset), y: Math.round(y + Math.sin(perpAngle) * offset) },
            { x: Math.round(x - Math.cos(perpAngle) * offset), y: Math.round(y - Math.sin(perpAngle) * offset) }
        ];
    }

    static isEdgePixel(layer, x, y) {
        // 경계 체크 및 엣지 여부 판단
        if (x < 0 || x >= layer.width || y < 0 || y >= layer.height) return false;
        
        const neighbors = [
            layer.getPixel(x-1, y), layer.getPixel(x+1, y),
            layer.getPixel(x, y-1), layer.getPixel(x, y+1)
        ];
        
        const current = layer.getPixel(x, y);
        return neighbors.some(n => n !== current);
    }
}
```

#### Step 1.1.4: 생성기에 통합
**파일**: `src/generators/character/ModularCharacterStrategy.js`

```javascript
import { AntiAliasingApplicator } from '../../utils/AntiAliasingApplicator.js';

// generate 메서드 내부, 최종 렌더링 전
async generate(renderer, width, height, rng, p, manifestItem = null, maskData = null) {
    // ... 기존 생성 로직 ...
    
    // AA 적용 (옵션으로 제어)
    const useAA = p.antiAliasing !== false; // 기본값 true
    if (useAA) {
        console.log('[AADebug] Applying anti-aliasing...');
        body = AntiAliasingApplicator.apply(body, palette);
    }
    
    // ... 렌더링 로직 ...
}
```

### 검증 방법
1. **시각적 비교**:
   - AA 적용 전/후 스크린샷 촬영
   - 대각선/곡선 부분 확대 (400% 줌)
   - 계단 현상 감소 확인

2. **정량적 측정**:
```javascript
// 테스트 코드
function measureJagginess(layer) {
    const edges = EdgeDetector.detectEdges(layer);
    const jaggyScore = edges.reduce((sum, e) => sum + e.strength, 0) / edges.length;
    return jaggyScore;
}

// 목표: 30% 이상 감소
const beforeScore = measureJagginess(originalLayer);
const afterScore = measureJagginess(aaLayer);
const improvement = (beforeScore - afterScore) / beforeScore * 100;
console.log(`Jagginess improved by ${improvement.toFixed(1)}%`);
```

3. **A/B 테스트**:
   - 사용자에게 AA ON/OFF 버전 보여주기
   - 선호도 조사 (목표: 70% 이상 AA 선호)

---

## 🔍 Task 1.2: Floyd-Steinberg 디더링 구현 (1주)

### 배경 지식
디더링은 제한된 색상 팔레트에서 더 풍부한 색상/그라데이션을 표현하는 기법입니다. Floyd-Steinberg은 에러 확산 방식으로 자연스러운 결과를 냅니다.

### 웹 검색 전략
```
1차 검색: "Floyd-Steinberg dithering algorithm implementation javascript"
2차 검색: "ordered dithering vs error diffusion pixel art"
3차 검색: "dithering pattern matrix pixel art examples"
참고 자료: tannerhelland.com, Wikipedia Error Diffusion
```

### 구현 단계

#### Step 1.2.1: Floyd-Steinberg 핵심 알고리즘
**파일**: `src/utils/Dithering.js`

```javascript
export class FloydSteinbergDithering {
    /**
     * Floyd-Steinberg 에러 확산 디더링
     * @param {ImageData} imageData - 입력 이미지 데이터
     * @param {Array<string>} palette - 사용 가능한 색상 팔레트
     * @returns {ImageData} 디더링된 이미지 데이터
     */
    static apply(imageData, palette) {
        const { width, height, data } = imageData;
        const output = new ImageData(width, height);
        const errors = new Array(width * height * 3).fill(0); // RGB 에러 버퍼
        
        for (let y = 0; y < height; y++) {
            for (let x = 0; x < width; x++) {
                const idx = (y * width + x) * 4;
                
                // 현재 픽셀 색상 + 누적 에러
                let r = data[idx] + errors[(y * width + x) * 3];
                let g = data[idx + 1] + errors[(y * width + x) * 3 + 1];
                let b = data[idx + 2] + errors[(y * width + x) * 3 + 2];
                
                // 팔레트에서 가장 가까운 색상 찾기
                const closest = this.findClosestColor({ r, g, b }, palette);
                const closestRgb = this.hexToRgb(closest);
                
                // 출력 픽셀 설정
                output.data[idx] = closestRgb.r;
                output.data[idx + 1] = closestRgb.g;
                output.data[idx + 2] = closestRgb.b;
                output.data[idx + 3] = data[idx + 3]; // Alpha
                
                // 에러 계산
                const errorR = r - closestRgb.r;
                const errorG = g - closestRgb.g;
                const errorB = b - closestRgb.b;
                
                // Floyd-Steinberg 매트릭스로 에러 확산
                //       X   7/16
                // 3/16 5/16 1/16
                
                this.distributeError(errors, width, height, x, y, errorR, errorG, errorB);
            }
        }
        
        return output;
    }

    static distributeError(errors, width, height, x, y, eR, eG, eB) {
        const distribute = (dx, dy, factor) => {
            const nx = x + dx;
            const ny = y + dy;
            
            if (nx >= 0 && nx < width && ny >= 0 && ny < height) {
                const idx = (ny * width + nx) * 3;
                errors[idx] += eR * factor;
                errors[idx + 1] += eG * factor;
                errors[idx + 2] += eB * factor;
            }
        };
        
        distribute(1, 0, 7/16);   // 오른쪽
        distribute(-1, 1, 3/16);  // 왼쪽 아래
        distribute(0, 1, 5/16);   // 아래
        distribute(1, 1, 1/16);   // 오른쪽 아래
    }

    static findClosestColor(rgb, palette) {
        let minDist = Infinity;
        let closest = palette[0];
        
        palette.forEach(hexColor => {
            const c = this.hexToRgb(hexColor);
            const dist = Math.sqrt(
                Math.pow(rgb.r - c.r, 2) +
                Math.pow(rgb.g - c.g, 2) +
                Math.pow(rgb.b - c.b, 2)
            );
            
            if (dist < minDist) {
                minDist = dist;
                closest = hexColor;
            }
        });
        
        return closest;
    }

    static hexToRgb(hex) {
        const result = /^#?([a-f\d]{2})([a-f\d]{2})([a-f\d]{2})$/i.exec(hex);
        return result ? {
            r: parseInt(result[1], 16),
            g: parseInt(result[2], 16),
            b: parseInt(result[3], 16)
        } : { r: 0, g: 0, b: 0 };
    }
}
```

#### Step 1.2.2: Ordered Dithering (추가 옵션)
**파일**: `src/utils/OrderedDithering.js`

```javascript
export class OrderedDithering {
    // Bayer 4x4 매트릭스
    static BAYER_MATRIX_4x4 = [
        [0, 8, 2, 10],
        [12, 4, 14, 6],
        [3, 11, 1, 9],
        [15, 7, 13, 5]
    ];

    static apply(imageData, palette, matrixSize = 4) {
        const { width, height, data } = imageData;
        const output = new ImageData(width, height);
        const matrix = this.BAYER_MATRIX_4x4;
        const threshold = 16; // 4x4 매트릭스의 최대값 + 1
        
        for (let y = 0; y < height; y++) {
            for (let x = 0; x < width; x++) {
                const idx = (y * width + x) * 4;
                
                // Bayer 매트릭스에서 임계값 가져오기
                const bayerValue = matrix[y % matrixSize][x % matrixSize];
                const thresholdValue = (bayerValue / threshold - 0.5) * 128; // -64 ~ 64 범위
                
                // 임계값 적용
                const r = Math.max(0, Math.min(255, data[idx] + thresholdValue));
                const g = Math.max(0, Math.min(255, data[idx + 1] + thresholdValue));
                const b = Math.max(0, Math.min(255, data[idx + 2] + thresholdValue));
                
                // 팔레트 매칭
                const closest = FloydSteinbergDithering.findClosestColor({ r, g, b }, palette);
                const closestRgb = FloydSteinbergDithering.hexToRgb(closest);
                
                output.data[idx] = closestRgb.r;
                output.data[idx + 1] = closestRgb.g;
                output.data[idx + 2] = closestRgb.b;
                output.data[idx + 3] = data[idx + 3];
            }
        }
        
        return output;
    }
}
```

### 생성기 통합 예시
**파일**: `src/generators/terrain/TerrainGenerator.js`

```javascript
import { FloydSteinbergDithering } from '../../utils/Dithering.js';

generate(renderer, width, height, rng, params) {
    // ... 기본 지형 생성 ...
    
    // Canvas에서 ImageData 추출
    const ctx = renderer.canvas.getContext('2d');
    const imageData = ctx.getImageData(0, 0, width, height);
    
    // 디더링 적용 (그라데이션 개선)
    const dithered = FloydSteinbergDithering.apply(imageData, this.getPalette());
    
    // 다시 그리기
    ctx.putImageData(dithered, 0, 0);
}
```

### 검증 방법
1. **그라데이션 테스트**:
```javascript
// 테스트: 256색 그라데이션을 16색 팔레트로 축소
function testDithering() {
    const gradientImageData = createGradient(256, 256); // 흑백 그라데이션
    const limitedPalette = ['#000000', '#404040', '#808080', '#c0c0c0', '#ffffff']; // 5색만
    
    const dithered = FloydSteinbergDithering.apply(gradientImageData, limitedPalette);
    
    // 시각적으로 매끄러워 보이는지 확인
    renderer.putImageData(dithered, 0, 0);
}
```

2. **Before/After 비교**:
   - 단색 채우기 vs 디더링
   - 그라데이션 품질 비교

---

## 🔍 Task 1.3: xBRZ 스케일링 구현 (2주)

### 배경 지식
xBRZ는 픽셀 아트를 2x, 3x, 4x로 확대하면서도 선명도와 부드러움을 유지하는 고급 스케일 알고리즘입니다.

### 웹 검색 전략
```
1차 검색: "xBRZ algorithm implementation javascript"
2차 검색: "xBRZ vs hqx pixel art scaling comparison"
3차 검색: "pixel art upscaling real-time performance"
GitHub 검색: "xbrz.js" "pixel upscale library"
참고 구현: https://github.com/phoboslab/js-xbrz (확인 필요)
```

### 구현 단계

#### Step 1.3.1: xBRZ 라이브러리 통합 (또는 직접 구현)

**옵션 A: 기존 라이브러리 사용**
```bash
npm install xbrz-wasm  # WASM 버전 (고성능)
```

```javascript
// src/utils/Upscaler.js
import xbrz from 'xbrz-wasm';

export class Upscaler {
    static async init() {
        await xbrz.ready();
    }

    static async upscale(imageData, factor = 2) {
        // factor: 2, 3, 4, 5, 6
        const result = await xbrz.scale(imageData, factor);
        return result;
    }
}
```

**옵션 B: 간소화 구현 (hq2x 스타일)**
```javascript
// src/utils/SimpleUpscaler.js
export class SimpleUpscaler {
    /**
     * 간단한 hq2x 스타일 2x 업스케일
     * @param {Layer} layer - 입력 레이어
     * @returns {Layer} 2배 확대된 레이어
     */
    static scale2x(layer) {
        const output = new Layer(layer.width * 2, layer.height * 2);
        
        for (let y = 0; y < layer.height; y++) {
            for (let x = 0; x < layer.width; x++) {
                const colors = this.get3x3Neighborhood(layer, x, y);
                const scaled = this.hq2xKernel(colors);
                
                // 2x2 블록에 결과 쓰기
                const ox = x * 2;
                const oy = y * 2;
                output.setPixel(ox, oy, scaled[0]);
                output.setPixel(ox + 1, oy, scaled[1]);
                output.setPixel(ox, oy + 1, scaled[2]);
                output.setPixel(ox + 1, oy + 1, scaled[3]);
            }
        }
        
        return output;
    }

    static get3x3Neighborhood(layer, x, y) {
        // 3x3 이웃 픽셀 추출
        //  0 1 2
        //  3 4 5
        //  6 7 8
        const get = (dx, dy) => {
            const nx = Math.max(0, Math.min(layer.width - 1, x + dx));
            const ny = Math.max(0, Math.min(layer.height - 1, y + dy));
            return layer.getPixel(nx, ny);
        };
        
        return [
            get(-1, -1), get(0, -1), get(1, -1),
            get(-1, 0),  get(0, 0),  get(1, 0),
            get(-1, 1),  get(0, 1),  get(1, 1)
        ];
    }

    static hq2xKernel(colors) {
        // hq2x 룰셋 간소화 버전
        const c = colors[4]; // 중심 픽셀
        
        // 이웃 픽셀과 다르면 보간, 같으면 복제
        const top = colors[1];
        const left = colors[3];
        const right = colors[5];
        const bottom = colors[7];
        
        let p0 = c, p1 = c, p2 = c, p3 = c;
        
        // 대각선 패턴 감지 및 보간
        if (top !== c && left !== c && top === left) {
            p0 = this.blend(c, top, 0.5);
        }
        if (top !== c && right !== c && top === right) {
            p1 = this.blend(c, top, 0.5);
        }
        if (bottom !== c && left !== c && bottom === left) {
            p2 = this.blend(c, bottom, 0.5);
        }
        if (bottom !== c && right !== c && bottom === right) {
            p3 = this.blend(c, bottom, 0.5);
        }
        
        return [p0, p1, p2, p3];
    }

    static blend(hex1, hex2, ratio) {
        // 간단 블렌드 (인덱스 평균)
        const idx1 = parseInt(hex1, 16);
        const idx2 = parseInt(hex2, 16);
        const blended = Math.round(idx1 * (1 - ratio) + idx2 * ratio);
        return blended.toString(16).padStart(2, '0');
    }
}
```

#### Step 1.3.2: UI 통합
**파일**: `src/main.js`

```javascript
// 다운로드 버튼 확장
download() {
    const scale = this.params.exportScale || 1; // 1, 2, 4, 8
    
    if (scale > 1) {
        // 업스케일 적용
        const imageData = this.renderer.getImageData();
        const upscaled = await Upscaler.upscale(imageData, scale);
        
        // 임시 캔버스에 그리기
        const tempCanvas = document.createElement('canvas');
        tempCanvas.width = upscaled.width;
        tempCanvas.height = upscaled.height;
        const ctx = tempCanvas.getContext('2d');
        ctx.putImageData(upscaled, 0, 0);
        
        // 다운로드
        const link = document.createElement('a');
        link.download = `asset_${scale}x.png`;
        link.href = tempCanvas.toDataURL();
        link.click();
    } else {
        // 기존 로직
        this.renderer.canvas.toBlob(blob => saveAs(blob, 'asset.png'));
    }
}
```

**HTML 추가** (`index.html`):
```html
<div class="export-options">
    <label>Export Scale:</label>
    <select id="export-scale">
        <option value="1">1x (Original)</option>
        <option value="2">2x (xBRZ)</option>
        <option value="4">4x (xBRZ)</option>
    </select>
</div>
```

### 검증 방법
1. **시각적 품질 테스트**:
   - 32x32 원본 vs 128x128 업스케일 비교
   - 선명도, 에일리어싱, 색상 블리드 확인

2. **성능 테스트**:
```javascript
function benchmarkUpscaling() {
    const sizes = [32, 64, 128];
    const factors = [2, 4];
    
    sizes.forEach(size => {
        factors.forEach(factor => {
            const layer = generateTestLayer(size, size);
            
            console.time(`Upscale ${size}x${size} @ ${factor}x`);
            const result = Upscaler.scale(layer, factor);
            console.timeEnd(`Upscale ${size}x${size} @ ${factor}x`);
            
            // 목표: 64x64 → 256x256 업스케일 < 100ms
        });
    });
}
```

---

## 🔍 Task 1.4: 마스크 데이터 대량 확충 (지속적, 3개월)

### 전략 개요
| 방법 | 목표 수량 | 방식 | 예상 기간 |
|------|----------|------|---------|
| AI 생성 | 20,000개 | Stable Diffusion + 수동 큐레이션 | 2개월 |
| 커뮤니티 | 10,000개 | 크라우드소싱 + 보상 | 3개월 (병렬) |
| 라이브러리 통합 | 20,000개 | CC0/CC-BY 에셋 변환 | 1개월 |

### 웹 검색 전략
```
AI 생성 관련:
- "stable diffusion pixel art lora models"
- "controlnet pixel art generation workflow"
- "automatic1111 batch generation settings"

크라우드소싱 관련:
- "open source game asset contribution guidelines"
- "github gamification for contributors"
- "discord bot for asset submission"

라이브러리 검색:
- "CC0 pixel art sprite sheets opengameart"
- "kenney pixel art assets free"
- "itch.io pixel art bundle CC-BY"
```

### 구현 단계

#### Step 1.4.1: AI 생성 파이프라인

**사전 준비**:
1. Stable Diffusion WebUI 설치
2. PixelArt LoRA 모델 다운로드
3. ControlNet 설정

**배치 생성 스크립트**:
```python
# scripts/ai_batch_generate.py

import json
import requests
from pathlib import Path

SD_API_URL = "http://localhost:7860"  # Stable Diffusion WebUI API

def generate_pixel_art_batch(category, count=100):
    """
    카테고리별 픽셀 아트 배치 생성
    
    Args:
        category: 'character', 'weapon', 'item', 'creature'
        count: 생성할 개수
    """
    prompts = get_prompts_for_category(category)
    
    for i in range(count):
        prompt = prompts[i % len(prompts)]
        
        payload = {
            "prompt": f"pixel art, {prompt}, 32x32, game sprite, <lora:pixel-art-xl:1>",
            "negative_prompt": "blurry, 3d, realistic, photo",
            "steps": 20,
            "cfg_scale": 7,
            "width": 32,
            "height": 32,
            "sampler_name": "DPM++ 2M Karras",
            "batch_size": 4,  # 한 번에 4개 생성
        }
        
        response = requests.post(f"{SD_API_URL}/sdapi/v1/txt2img", json=payload)
        images = response.json()['images']
        
        # 저장
        for j, img_b64 in enumerate(images):
            save_image(img_b64, f"ai_generated/{category}/{category}_{i*4+j:04d}.png")
        
        print(f"Generated {i+1}/{count} batches for {category}")

def get_prompts_for_category(category):
    prompts_db = {
        'character': [
            "korean warrior, hanbok, sword",
            "female mage, staff, blue robe",
            "archer, bow, green cloak",
            # ... 100개 이상
        ],
        'weapon': [
            "korean sword hwando, curved blade",
            "spear with red tassel",
            "bow with ornate carvings",
            # ...
        ],
        # ...
    }
    return prompts_db.get(category, [])

def save_image(base64_str, filepath):
    import base64
    from PIL import Image
    from io import BytesIO
    
    img_data = base64.b64decode(base64_str)
    img = Image.open(BytesIO(img_data))
    
    Path(filepath).parent.mkdir(parents=True, exist_ok=True)
    img.save(filepath)

if __name__ == "__main__":
    categories = ['character', 'weapon', 'item', 'creature']
    for cat in categories:
        generate_pixel_art_batch(cat, count=250)  # 각 카테고리 1000개 (4x250)
```

**자동 품질 검증**:
```python
# scripts/ai_quality_check.py

from PIL import Image
import numpy as np

def check_quality(image_path):
    """
    AI 생성 이미지 품질 검사
    
    검사 항목:
    - 해상도 확인 (32x32)
    - 투명 픽셀 비율 (> 10%)
    - 색상 수 (< 64색)
    - 블러 감지 (엣지 선명도)
    """
    img = Image.open(image_path)
    arr = np.array(img)
    
    # 해상도 확인
    if arr.shape[:2] != (32, 32):
        return False, "Wrong dimensions"
    
    # 투명 픽셀 확인 (RGBA의 A 채널)
    if arr.shape[2] == 4:
        alpha = arr[:, :, 3]
        transparent_ratio = np.sum(alpha == 0) / alpha.size
        if transparent_ratio < 0.1:
            return False, "Not enough transparency"
    
    # 색상 수 확인
    unique_colors = len(np.unique(arr.reshape(-1, arr.shape[2]), axis=0))
    if unique_colors > 64:
        return False, f"Too many colors: {unique_colors}"
    
    # 블러 감지 (Laplacian 분산)
    gray = rgb2gray(arr[:, :, :3])
    variance = laplacian_variance(gray)
    if variance < 50:  # 임계값
        return False, f"Blurry image: {variance}"
    
    return True, "OK"

def auto_curate_ai_images(source_dir, output_dir):
    """
    AI 생성 이미지 자동 큐레이션
    """
    approved = 0
    rejected = 0
    
    for img_path in Path(source_dir).glob("*.png"):
        is_good, reason = check_quality(img_path)
        
        if is_good:
            # 승인된 이미지를 마스크로 변환
            convert_to_mask(img_path, output_dir)
            approved += 1
        else:
            print(f"Rejected {img_path.name}: {reason}")
            rejected += 1
    
    print(f"Approved: {approved}, Rejected: {rejected} ({rejected/(approved+rejected)*100:.1f}%)")
```

#### Step 1.4.2: PNG → JSON Mask 변환 자동화

**기존 스크립트 개선**:
```javascript
// scripts/batch_convert_images.js

const fs = require('fs');
const path = require('path');
const { createCanvas, loadImage } = require('canvas');

class BatchImageToMaskConverter {
    async convertDirectory(inputDir, outputDir, options = {}) {
        const files = fs.readdirSync(inputDir).filter(f => f.match(/\.(png|jpg)$/i));
        
        console.log(`Found ${files.length} images to convert`);
        
        for (const file of files) {
            const inputPath = path.join(inputDir, file);
            const maskPath = path.join(outputDir, file.replace(/\.(png|jpg)$/i, '.json'));
            
            try {
                const mask = await this.convertImageToMask(inputPath, options);
                
                // 메타데이터 자동 추출
                mask.meta = {
                    ...mask.meta,
                    source: file,
                    generatedAt: new Date().toISOString(),
                    tags: this.extractTags(file)
                };
                
                fs.writeFileSync(maskPath, JSON.stringify(mask, null, 2));
                console.log(`✓ Converted ${file}`);
            } catch (error) {
                console.error(`✗ Failed ${file}: ${error.message}`);
            }
        }
    }

    async convertImageToMask(imagePath, options) {
        const img = await loadImage(imagePath);
        const canvas = createCanvas(img.width, img.height);
        const ctx = canvas.getContext('2d');
        ctx.drawImage(img, 0, 0);
        
        const imageData = ctx.getImageData(0, 0, img.width, img.height);
        
        // 팔레트 추출
        const palette = this.extractPalette(imageData, options.maxColors || 256);
        
        // 레이어 분리 (색상별)
        const layers = this.separateLayers(imageData, palette, options);
        
        return {
            width: img.width,
            height: img.height,
            layers: layers,
            meta: {
                palette: palette,
                colorCount: palette.length
            }
        };
    }

    extractTags(filename) {
        // 파일명에서 태그 추출
        // 예: "korean_warrior_sword_1.png" → ['korean', 'warrior', 'sword']
        const basename = path.basename(filename, path.extname(filename));
        return basename.split('_').filter(t => t && !t.match(/^\d+$/));
    }

    extractPalette(imageData, maxColors) {
        // K-means 클러스터링으로 팔레트 추출
        const pixels = [];
        for (let i = 0; i < imageData.data.length; i += 4) {
            const a = imageData.data[i + 3];
            if (a > 0) {  // 불투명 픽셀만
                pixels.push([
                    imageData.data[i],
                    imageData.data[i + 1],
                    imageData.data[i + 2]
                ]);
            }
        }
        
        // Simple K-means (또는 라이브러리 사용: ml-kmeans)
        const clusters = this.kMeans(pixels, Math.min(maxColors, pixels.length));
        return clusters.map(c => this.rgbToHex(c[0], c[1], c[2]));
    }

    separateLayers(imageData, palette, options) {
        // 색상별로 레이어 분리
        const layers = [];
        const { width, height, data } = imageData;
        
        palette.forEach((color, colorIndex) => {
            const pixels = [];
            const rgb = this.hexToRgb(color);
            
            for (let y = 0; y < height; y++) {
                for (let x = 0; x < width; x++) {
                    const i = (y * width + x) * 4;
                    const r = data[i];
                    const g = data[i + 1];
                    const b = data[i + 2];
                    const a = data[i + 3];
                    
                    if (a > 0 && this.colorMatch(rgb, {r, g, b}, options.colorThreshold || 10)) {
                        pixels.push([x, y]);
                    }
                }
            }
            
            if (pixels.length > 0) {
                layers.push({
                    name: `color_${colorIndex}`,
                    colorIndex: colorIndex,
                    pixels: pixels
                });
            }
        });
        
        return layers;
    }

    colorMatch(c1, c2, threshold) {
        const dist = Math.sqrt(
            Math.pow(c1.r - c2.r, 2) +
            Math.pow(c1.g - c2.g, 2) +
            Math.pow(c1.b - c2.b, 2)
        );
        return dist <= threshold;
    }

    // K-means, rgbToHex, hexToRgb 헬퍼 메서드들...
}

// 실행
const converter = new BatchImageToMaskConverter();
converter.convertDirectory('./ai_generated/character', './src/data/masks/character', {
    maxColors: 256,
    colorThreshold: 10
});
```

#### Step 1.4.3: 커뮤니티 크라우드소싱 시스템

**GitHub 이슈 템플릿**:
```markdown
<!-- .github/ISSUE_TEMPLATE/submit-mask.md -->
---
name: Submit New Mask
about: Contribute a new pixel art mask to the project
title: '[MASK] '
labels: contribution, mask-submission
---

## Mask Information
- **Category**: (Character / Weapon / Item / Creature / Building / VFX)
- **Name**: 
- **Description**: 
- **Tags**: (comma-separated, e.g. korean, sword, medieval)

## Preview
<!-- Drag and drop your PNG image here -->

## Checklist
- [ ] Image is 32x32 or 64x64 pixels
- [ ] Uses limited color palette (< 64 colors)
- [ ] Has transparent background
- [ ] Original work or CC0/CC-BY licensed
- [ ] Follows [Mask Creation Guidelines](link)

## Additional Notes
<!-- Any special information about this mask -->
```

**Discord Bot (선택)**:
```javascript
// discord-bot/submit_mask_bot.js

const { Client, Intents, MessageAttachment } = require('discord.js');
const client = new Client({ intents: [Intents.FLAGS.GUILDS, Intents.FLAGS.GUILD_MESSAGES] });

client.on('messageCreate', async message => {
    if (message.content.startsWith('!submit')) {
        const attachments = message.attachments;
        
        if (attachments.size === 0) {
            return message.reply('Please attach a PNG image!');
        }
        
        const image = attachments.first();
        
        if (!image.name.match(/\.png$/i)) {
            return message.reply('Only PNG files are accepted!');
        }
        
        // 다운로드 및 검증
        const isValid = await validateImage(image.url);
        
        if (isValid) {
            // GitHub Issue 자동 생성 (GitHub API 사용)
            const issue = await createGitHubIssue({
                title: `[MASK] ${message.author.username}'s submission`,
                body: `Submitted by ${message.author.username}\nImage: ${image.url}`,
                labels: ['contribution', 'mask-submission']
            });
            
            message.reply(`✅ Submitted! Track here: ${issue.html_url}`);
            
            // 기여자 포인트 추가
            await addContributorPoints(message.author.id, 10);
        } else {
            message.reply('❌ Image validation failed. Please check guidelines.');
        }
    }
});

client.login(process.env.DISCORD_BOT_TOKEN);
```

**기여자 랭킹 시스템**:
```javascript
// 웹사이트에 표시
// public/contributors.html

<div class="leaderboard">
    <h2>🏆 Top Contributors</h2>
    <ol>
        <!-- GitHub API로 자동 업데이트 -->
        <li>@user1 - 245 masks</li>
        <li>@user2 - 189 masks</li>
        <li>@user3 - 156 masks</li>
    </ol>
    
    <div class="badges">
        <span class="badge gold">🥇 Gold: 100+ masks</span>
        <span class="badge silver">🥈 Silver: 50+ masks</span>
        <span class="badge bronze">🥉 Bronze: 10+ masks</span>
    </div>
</div>
```

### 검증 및 모니터링

**진행 상황 대시보드**:
```javascript
// scripts/progress_dashboard.js

const fs = require('fs');
const path = require('path');

function generateProgressReport() {
    const categories = ['character', 'weapon', 'item', 'creature', 'building', 'vfx'];
    const report = {
        total: 0,
        byCategory: {},
        lastUpdated: new Date().toISOString()
    };
    
    categories.forEach(cat => {
        const dir = `./src/data/masks/${cat}`;
        const count = countMasksRecursive(dir);
        report.byCategory[cat] = count;
        report.total += count;
    });
    
    // 목표 대비 진행률
    const goal = 50000;
    report.progress = (report.total / goal * 100).toFixed(1) + '%';
    
    console.log('📊 Mask Data Progress Report');
    console.log('━━━━━━━━━━━━━━━━━━━━━━━━━━━━━');
    console.log(`Total: ${report.total} / ${goal} (${report.progress})`);
    console.log('');
    console.log('By Category:');
    Object.entries(report.byCategory).forEach(([cat, count]) => {
        console.log(`  ${cat.padEnd(12)}: ${count.toString().padStart(5)}`);
    });
    
    // JSON 저장
    fs.writeFileSync('./public/progress.json', JSON.stringify(report, null, 2));
    
    return report;
}

function countMasksRecursive(dir) {
    if (!fs.existsSync(dir)) return 0;
    
    let count = 0;
    const items = fs.readdirSync(dir);
    
    items.forEach(item => {
        const fullPath = path.join(dir, item);
        const stat = fs.statSync(fullPath);
        
        if (stat.isDirectory()) {
            count += countMasksRecursive(fullPath);
        } else if (item.endsWith('.json')) {
            count++;
        }
    });
    
    return count;
}

// 매일 자동 실행 (GitHub Actions)
generateProgressReport();
```

---

## 📈 성공 지표 및 검증

### Phase 1 완료 기준
- [ ] 안티앨리어싱 적용 후 계단 현상 30% 이상 감소
- [ ] 디더링으로 그라데이션 품질 개선 확인 (A/B 테스트 70% 선호)
- [ ] 2x, 4x 업스케일 기능 구현 및 성능 < 100ms (64x64 기준)
- [ ] 마스크 데이터 20,000개 이상 달성
- [ ] 자동 변환 파이프라인 구축 (PNG → JSON 변환율 > 90%)

### 정량적 지표
```javascript
// scripts/phase1_metrics.js

const metrics = {
    visualQuality: {
        before: 3.2,  // 사용자 평점 (1-10)
        after: 7.8,
        improvement: '143.8%'
    },
    maskData: {
        before: 6148,
        after: 23456,  // 예상
        growth: '281.5%'
    },
    performance: {
        averageGenerationTime: '150ms',  // 64x64 기준
        upscalingTime: '85ms'  // 64x64 → 256x256
    },
    userSatisfaction: {
        wouldUseInGame: '78%',  // 설문 조사
        qualityRating: 7.8
    }
};

console.log(JSON.stringify(metrics, null, 2));
```

---

## 🚀 다음 단계

Phase 1 완료 후:
1. Phase 2 (UI/UX 대개편) 시작
2. 사용자 피드백 수집 및 반영
3. 마스크 데이터 지속 확충 (목표 50,000개까지)

**담당자 할당**:
- Algorithm Engineer: Task 1.1, 1.2, 1.3
- Data Engineer: Task 1.4
- QA: 검증 및 메트릭 수집
