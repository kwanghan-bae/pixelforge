# PixelForge

인디 게임 개발자를 위한 무료 프로시저럴 픽셀 아트 에셋 생성기.

무기, 캐릭터, 건물, 몬스터 등 게임에 필요한 픽셀 아트를 탐색하고, 커스터마이즈하고, 다운로드하세요. 모든 에셋은 프로시저럴로 생성되어 고유하며, 상업적 사용이 자유롭습니다.

---

## 로컬 구동 가이드

### 사전 요구사항

| 도구 | 버전 | 설치 방법 |
|------|------|----------|
| **Node.js** | 18 이상 | [nodejs.org](https://nodejs.org) 또는 `nvm install 18` |
| **pnpm** | 9 이상 | `corepack enable pnpm` 또는 `npm i -g pnpm` |
| **Rust** (선택) | stable | [rustup.rs](https://rustup.rs) — CLI 네이티브 가속에만 필요 |

### 1단계: 설치

```bash
git clone <repository-url>
cd asset-generator

# 의존성 설치 (모든 패키지 자동 링크)
pnpm install
```

### 2단계: 빌드

```bash
# TypeScript 패키지 전체 빌드 (core → generators → cli → web)
pnpm build
```

빌드 순서는 pnpm이 워크스페이스 의존성을 자동으로 해석합니다.
첫 빌드는 약 10-15초 소요됩니다.

### 3단계: 개발 서버 실행

```bash
pnpm dev
```

브라우저에서 **http://localhost:5173** 을 열면 됩니다.

첫 로딩 시 48개 에셋이 자동 생성됩니다 (2-3초 소요). 이후 "Load More"로 추가 생성 가능.

### 4단계: 사용하기

| 동작 | 방법 |
|------|------|
| **카테고리 필터** | 상단 필 버튼 (Weapon, Character, Building, ...) 클릭 |
| **사이즈 변경** | Size: 16 / 32 / 64 칩 클릭 |
| **에셋 다운로드** | 카드 호버 → "↓ PNG" 클릭 |
| **에셋 커스터마이즈** | 카드 호버 → "✦ Edit" 또는 카드 클릭 → Studio 오버레이 |
| **파라미터 조정** | Studio 우측 인스펙터에서 Type, Seed 등 변경 (실시간 반영) |
| **시드 랜덤** | Studio에서 🎲 버튼 |
| **변형 생성** | Studio 하단 "Generate Pack (4 variations)" |
| **빠른 검색** | ⌘K (Mac) / Ctrl+K (Windows) → 카테고리명 입력 |
| **Studio 닫기** | ESC 또는 배경 클릭 |

### 문제 해결

```bash
# 빌드 에러 시: 클린 빌드
pnpm clean && pnpm build

# pnpm이 없을 때
corepack enable pnpm

# 포트 충돌 시
pnpm dev -- --port 3000

# 의존성 꼬였을 때
rm -rf node_modules packages/*/node_modules
pnpm install
```

---

## 주요 기능

- **20개 에셋 카테고리** — 무기, 캐릭터, 몬스터, 건물, 지형, 자연, 갑옷, 아이템, 이펙트, UI, 장비, 소품 외 8종
- **몰입형 갤러리** — 48개 이상 사전 생성 에셋을 카테고리/사이즈 필터로 탐색
- **스튜디오 오버레이** — 에셋 클릭 시 파라미터 조정, 변형 생성, PNG 내보내기
- **커맨드 팔레트** — ⌘K로 즉시 검색/필터
- **3가지 해상도** — 16×16, 32×32, 64×64
- **후처리 파이프라인** — 자동 셰이딩, 색상 아웃라인, 앰비언트 오클루전, 디더링, 하이라이트
- **결정론적 시드** — 같은 시드는 항상 같은 에셋 생성
- **CLI 배치 생성** — 명령줄에서 수백 개 에셋 일괄 생성
- **Rust 네이티브 가속** — WASM(브라우저) + NAPI(CLI) 듀얼 타겟

---

## CLI 사용법

웹 UI 없이 명령줄에서 에셋을 대량 생성할 수 있습니다.

```bash
# CLI 빌드 (최초 1회)
pnpm build

# 기본 사용법: [카테고리] [개수] [출력 폴더]
node packages/cli/dist/cli.js weapon 10 ./output
node packages/cli/dist/cli.js building 50 ./output
node packages/cli/dist/cli.js character 100 ./my-game/assets
```

사용 가능한 카테고리:
`weapon` `building` `terrain` `nature` `character` `creature` `armor` `item` `vfx` `ui` `equipment` `props`

출력 폴더에 `{카테고리}_{시드}.png` 파일이 생성됩니다.

---

## 참조 에셋 수집 파이프라인

프로시저럴 생성 품질을 높이기 위해, 인터넷의 무료 픽셀 아트를 분석하여 통계 규칙을 추출합니다. **원본 이미지는 저장하지 않고 패턴만 보존합니다.**

```bash
# 전체 카테고리 수집 (OGA + Kenney + game-icons, 카테고리당 500개 제한)
pnpm collect-and-analyze

# 특정 카테고리만
pnpm collect-and-analyze --categories weapon,character

# 특정 소스만
pnpm collect-and-analyze --sources opengameart,kenney

# 개수 제한
pnpm collect-and-analyze --limit 100
```

수집 소스:

- **OpenGameArt.org** — HTML 스크래핑, CC0/CC-BY 필터, 다중 검색어 + 페이지네이션
- **Kenney.nl** — ZIP 팩 다운로드 (전체 CC0)
- **game-icons.net** — GitHub SVG 아카이브 → PNG 래스터화 (CC-BY-3.0)

중복 방지: SHA-256 해시 기반. 재실행 시 이미 수집한 에셋은 스킵.

---

## 아키텍처

```ini
packages/
├── core/          # TypeScript 엔진 (Layer, RNG, HexCodec, PaletteManager, Pipeline)
├── generators/    # 12개 프로시저럴 생성기
├── web/           # SvelteKit 5 프론트엔드 (Explore 갤러리 + Studio 오버레이)
├── cli/           # CLI 배치 생성 도구
└── rust-core/     # Cargo 워크스페이스 (순수 코어 + NAPI + WASM)

tools/
└── asset-collector/  # 참조 데이터 수집 파이프라인

data/
└── reference-rules/  # 12,000+ 참조 스프라이트에서 추출한 통계 규칙
```

### 기술 스택

| 레이어 | 기술 |
|--------|------|
| 프론트엔드 | SvelteKit 5, Svelte 5 runes, 글라스모피즘 CSS |
| 엔진 | TypeScript (strict), Layer 픽셀 버퍼, 256색 팔레트 |
| 생성기 | 12개 프로시저럴 알고리즘, PostProcessPipeline (5개 이펙트) |
| 네이티브 | Rust, napi-rs (CLI), wasm-bindgen (브라우저) |
| 테스트 | Vitest (207개), cargo test (28개) |
| CI | GitHub Actions (TS + Rust + 통합 + 빌드) |

---

## 후처리 파이프라인

모든 생성 에셋은 5가지 픽셀 아트 이펙트를 거칩니다:

| 이펙트 | 설명 |
|--------|------|
| **AutoShading** | Top-Left 광원 기반 하이라이트/섀도 자동 적용 |
| **SelOutline** | 실루엣에 색상 아웃라인 (50% 어두운 색) |
| **AmbientOcclusion** | 오목한 부분 (이웃 6개 이상) 자동 어둡게 |
| **Dithering** | 색상 경계에 체커보드 블렌딩 |
| **SubPixelHighlight** | 볼록한 표면에 반사 하이라이트 |

생성기별 커스터마이즈:

- 무기/갑옷: 전체 + 하이라이트
- 지형: 전체 + 디더링
- VFX: 셰이딩/아웃라인 없음
- UI: AO 없음

---

## 테스트

```bash
# TypeScript 전체 (207개)
pnpm test

# 크로스 패키지 통합 테스트
pnpm test:integration

# 전부 한번에
pnpm test:all

# Rust 테스트 (28개)
cd packages/rust-core && cargo test

# 커버리지 리포트
pnpm test:coverage
```

---

## 개발 참여

```bash
# 새 Generator 추가하기
# 1. packages/generators/src/{name}/ 폴더 생성
# 2. BaseGenerator 상속, IGenerator 인터페이스 구현
# 3. 5가지 표준 테스트 패턴 작성 (non-empty, deterministic, bounds, params, seeds)
# 4. packages/generators/src/index.ts에 export 추가
# 5. pnpm test && pnpm build

# 새 PostProcess 이펙트 추가하기
# 1. packages/core/src/pipeline/{Name}.ts 생성
# 2. PipelineEffect 인터페이스 구현: { name, process(layer, palette, config) }
# 3. packages/core/src/pipeline/index.ts에 등록
```

---

## 라이선스

생성된 에셋은 프로시저럴로 만들어져 상업용 게임 포함 모든 프로젝트에서 자유롭게 사용할 수 있습니다.
