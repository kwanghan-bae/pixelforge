# 🎨 UniPixel-8: Procedural Asset Engine (Simdo-gipge Edition)

> **"심도 깊게(Simdo-gipge)"**
> 단순한 절차적 생성을 넘어, 동양적 미학과 딥 쉐이딩, 그리고 **압도적인 렌더링 퍼포먼스(Rust Native)**를 자랑하는 **고품질 2D 픽셀 에셋 생성 엔진**입니다.

이 프로젝트는 웹 브라우저에서의 실시간 에셋 디자인뿐만 아니라, **외부 게임 프로젝트(CI/CD, 초기화 스크립트 등)를 위한 Headless CLI 모드**를 완벽하게 지원합니다. 모든 파이프라인에서 Canvas API 의존성을 제거하여 서버사이드 대량 렌더링(Server-Side Batch Rendering)이 가능합니다.

---

## 🚀 주요 아키텍처 및 업데이트 (v2.0)

과거 순수 JavaScript(Canvas API) 기반으로 동작하던 물리적 한계점을 극복하기 위해 프로젝트 전반에 **Rust ↔ Node.js (napi-rs) Native Integration** 아키텍처를 도입하고 최적화(Phase 1~9)를 완수했습니다. 

### ⚡ Napi-rs Native Acceleration (성능 최적화 완료)
*   **Drawing Primitives & Compositing**: 픽셀 드로잉, 블렌딩, 마스킹 연산을 Rust로 이관하여 대규모 스프라이트 생성 속도 비약적 향상
*   **Algorithm Acceleration**: Perlin Noise, Floyd-Steinberg Dithering, Upscaler(hq2x), Edge Detection(Sobel) 등 CPU 집약적 연산을 Native Layer로 100% 오프로딩
*   **Layer Effects**: Paper Texture, Color Bleed 시뮬레이션을 Rust 기반 메모리 직가공 모듈로 포팅하여 병목 극복

### 🧪 100% Playwright E2E 안정성 (Zero Failing Tests)
*   모든 제너레이터(Building, Nature, Weapon, Armor, Terrain, UI 등)에 대한 UI 컴포넌트 동적 매핑 완벽 대응
*   **통합 파이프라인(CLI ⇄ 브라우저) 비교 검증 테스트 (integrated_pipeline.spec)** 통과
*   **스튜디오 워크플로우(배치 자동화) 검증 (studio_workflow.spec)** 통과
*   총 23/23 E2E 테스트 스위트 100% 통과 보장 (CI 환경 즉시 적용 가능)

---

## 🌟 6대 핵심 생성기 (The 6 Generators)

모든 생성기는 단순 랜덤이 아닌 **알고리즘적 깊이**를 가집니다. (이외 UI, Character 확장 포함)

| 생성기 | 설명 | 주요 기술 |
| :--- | :--- | :--- |
| **⚔️ Item / Weapon** | 무기, 방어구, 장신구 생성 | **Procedural Morphing**(휘어짐/늘림), Napi-rs 기반 재질 렌더러 |
| **🏞️ Terrain** | 월드맵 및 타일셋 생성 | **Cellular Automata** (섬/호수), 16방향 Autotiling |
| **🌲 Nature** | 나무, 바위, 식생 | **Multi-Archetype** (소나무/버드나무), Fractal Growth 렌더링 가속 |
| **🏯 Building** | 전통 건축물 (가옥, 기와, 궁궐) | **Structural Variation** (팔작지붕/2층 누각), Napi-rs 단청/벽체 렌더러 |
| **🐉 Creature** | 신수, 몬스터, NPC | **Mythical Forms** (용, 해태, 호랑이), Body Segmentation |
| **🎇 VFX** | 스킬 및 환경 이펙트 | **Particle System** (도깨비불), Recursive Bolts (뇌우) |

---

## 🎨 주요 특징 (Key Features)

### 1. **Eastern Premium Palette (동양의 색)**
과학적으로 설계된 256색 전통 색상 램프를 사용하여 어떤 에셋을 생성해도 조화롭고 고급스러운 색감을 보장합니다.
(고려청자, 주칠, 흑철, 옥, 비단 등)

### 2. **이중 운영 모드 (Dual Operation Mode)**
*   **Web UI 모드 (`npm run dev`)**: 브라우저 기반 GUI로 파라미터를 실시간으로 조절하며 디자인을 검증 (`Canvas` 기반 렌더링)
    *   신규 지원: URL 쿼리를 통한 **스튜디오 배치 자동화 모드** (`?mode=ulw&gen=building&seed=1`) 탑재
*   **CLI 모드 (`node src/cli.js`)**: Headless Node.js 환경에서 에셋을 대량으로 생성. (`NodeRenderer` + `Buffer` 연산 기반, Zero-DOM)

---

## 🚀 사용 가이드 (Getting Started)

### 🖥️ 1. 웹 스튜디오 (Design & Preview)
```bash
# 의존성 설치
npm install

# 개발 서버 실행
npm run dev
# -> http://localhost:5173 접속
```

**[배치 모드 (Batch Grid Mode)]**
*   `http://localhost:5173/?mode=ulw` 로 접속 시 20개의 랜덤 시드 에셋이 즉시 배치(Grid) 생성됩니다.
*   하단의 [Download All] 버튼으로 한 번에 PNG 추출이 가능합니다.

### ⚡ 2. 헤드리스 통합 파이프라인 (CLI Batch)
외부 프로젝트 엔진이나 CI/CD 환경에서 대규모 파이프라인으로 사용할 때 적합합니다. 

```bash
# 기본 사용법 (전체 종류 혼합으로 10개씩 생성)
node src/cli.js --out ./output --count 10 --type all

# 외부 프로젝트로 직접 출력 예시 (예: building 카테고리만 50개 생성)
node src/cli.js \
  --out ../korea-inflation-rpg/public/assets/generated \
  --count 50 \
  --type building
```

**CLI 파라미터**
*   `--out <path>`: 에셋이 저장될 디렉토리 경로 (자동 생성됨)
*   `--count <number>`: 각 카테고리별 생성할 에셋 수 (기본: 1)
*   `--type <category>`: 생성할 종류 (`all`, `item`, `weapon`, `terrain`, `nature`, `building`, `creature`, `vfx`, `armor` 등)
*   `--seed <number>`: 특정 난수 기반의 결정론적 생성 (단일 이미지 확인용)

---

## 📂 프로젝트 구조 (Structure)

```ini
tools/asset-generator/
├── src/
│   ├── core/           # 핵심 엔진 (Layer, TextureManager, NodeRenderer)
│   ├── generators/     # 6대 생성기 + 파생 생성기 로직
│   ├── data/           # 마스크 데이터 (JSON/Hex) 및 DB
│   └── cli.js          # CLI 파이프라인 엔트리 포인트
├── tools/
│   └── mask-processor/ # 🦀 Napi-rs Rust Native Core 모듈 (드로잉, 알고리즘 최적화)
├── tests/
│   └── e2e/            # Playwright 통합/회귀 스위트 (100% Coverage)
└── index.html          # Web UI 스튜디오 엔트리
```

---

## 📜 라이선스 & 철학
이 엔진은 **"Simdo-gipge (심도 깊게)"** 철학에 따라, 단순히 기능하는 것을 넘어 **보기에 아름답고 쓰기에 편리하며 생성 속도에 타협이 없는** 결과물을 지향합니다. 모든 생성된 에셋은 프로젝트(`korea-inflation-rpg` 등)의 상용 리소스로 직결 활용 가능합니다.
