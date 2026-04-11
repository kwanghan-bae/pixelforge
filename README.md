# PixelForge

인디 게임 개발자를 위한 무료 프로시저럴 픽셀 아트 에셋 생성기.

무기, 캐릭터, 건물, 몬스터 등 게임에 필요한 픽셀 아트를 탐색하고, 커스터마이즈하고, 다운로드하세요. 모든 에셋은 프로시저럴로 생성되어 고유하며, 상업적 사용이 자유롭습니다.

---

## 시작하기

```bash
pnpm install
pnpm build
pnpm dev          # → http://localhost:5173
```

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

## 아키텍처

```
packages/
├── core/          # TypeScript 엔진 (Layer, RNG, HexCodec, PaletteManager, Pipeline)
├── generators/    # 12개 프로시저럴 생성기
├── web/           # SvelteKit 5 프론트엔드 (Explore 갤러리 + Studio 오버레이)
├── cli/           # CLI 배치 생성 도구
└── rust-core/     # Cargo 워크스페이스 (순수 코어 + NAPI + WASM)

tools/
└── asset-collector/  # 참조 데이터 수집 파이프라인 (OGA, Kenney, game-icons)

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

## 사용법

### 웹 UI (Explore + Studio)

```bash
pnpm dev
```

- **Explore**: 몰입형 에셋 그리드. 카테고리 필 버튼과 사이즈 칩으로 필터링
- **Studio**: 에셋 클릭 → 오버레이에서 라이브 프리뷰, 파라미터 조정, 변형 생성
- **⌘K**: 커맨드 팔레트로 카테고리 즉시 검색
- **다운로드**: 카드 호버 → "↓ PNG" 버튼, 또는 Studio에서 Export

### CLI 배치 생성

```bash
# 무기 에셋 10개 생성
node packages/cli/dist/cli.js weapon 10 ./output

# 건물 에셋 50개 생성
node packages/cli/dist/cli.js building 50 ./output
```

### 참조 에셋 수집

OpenGameArt, Kenney, game-icons.net에서 CC0/CC-BY 픽셀 아트를 수집하고, 통계 규칙(실루엣, 셰이딩, 색상, 구조)을 추출합니다. 원본 픽셀은 삭제되고 패턴만 보존됩니다.

```bash
pnpm collect-and-analyze --categories weapon,character --sources opengameart,kenney,gameicons --limit 500
```

## 후처리 파이프라인

모든 생성 에셋은 5가지 픽셀 아트 이펙트를 거칩니다:

| 이펙트 | 설명 |
|--------|------|
| **AutoShading** | Top-Left 광원 기반 하이라이트/섀도 자동 적용 |
| **SelOutline** | 실루엣에 색상 아웃라인 (50% 어두운 색) |
| **AmbientOcclusion** | 오목한 부분 (이웃 6개 이상) 자동 어둡게 |
| **Dithering** | 색상 경계에 체커보드 블렌딩 |
| **SubPixelHighlight** | 볼록한 표면에 반사 하이라이트 |

생성기별 이펙트 커스터마이즈:
- 무기/갑옷: 전체 + 하이라이트
- 지형: 전체 + 디더링
- VFX: 셰이딩/아웃라인 없음
- UI: AO 없음

## 테스트

```bash
pnpm test              # TypeScript 전체 (207개)
pnpm test:integration  # 크로스 패키지 통합 테스트
cd packages/rust-core && cargo test  # Rust 테스트 (28개)
```

## 라이선스

생성된 에셋은 프로시저럴로 만들어져 상업용 게임 포함 모든 프로젝트에서 자유롭게 사용할 수 있습니다.
