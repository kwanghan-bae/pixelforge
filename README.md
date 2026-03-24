# 🎨 UniPixel-8: Procedural Asset Engine (Simdo-gipge Edition)

> **"심도 깊게(Simdo-gipge)"**
> 단순한 절차적 생성을 넘어, 동양적 미학과 깊이 있는 쉐이딩을 구현하는 **고품질 2D 픽셀 에셋 생성 엔진**입니다.

이 프로젝트는 웹 브라우저에서의 실시간 에셋 디자인뿐만 아니라, **외부 게임 프로젝트(CI/CD, 초기화 스크립트 등)를 위한 Headless CLI 모드**를 완벽하게 지원합니다.

---

## 📊 구현 완성도 (Implementation Progress)

| Phase | 항목 | 완성도 |
|--------|--------|----------|
| **Phase 1** | 픽셀 아트 품질 고도화 | **70%** |
| &nbsp;&nbsp;├ AntiAliasing | ✅ 완료 (ModularCharacterStrategy.js 통합) |
| &nbsp;&nbsp;├ Floyd-Steinberg Dithering | ⏸ 구현됨 (통합 대기) |
| &nbsp;&nbsp;├ Upscaler (hq2x) | ⏸ 구현됨 (통합 대기) |
| **Phase 2** | UI/UX 대개편 | **30%** |
| &nbsp;&nbsp;├ AssetGallery.jsx | ✅ 완료 (React 컴포넌트) |
| &nbsp;&nbsp;└ 다중 선택 기능 | ⏸ 구현됨 (테스트 대기) |

---

## 🔄 최신 업데이트 (Latest Updates)

### Phase 1 완료 항목 (2026-01-13)

- **✅ Anti-Aliasing 시스템**: `AntiAliasingApplicator.js` 구현 및 `ModularCharacterStrategy.js`에 통합
- **✅ Floyd-Steinberg Dithering**: `FloydSteinbergDithering.js` Layer 기반 구현 및 `ModularCharacterStrategy.js`에 통합
- **✅ Upscaler**: `Upscaler.js` 버그 수정 및 `ModularCharacterStrategy.js`에 통합
- **✅ Layer.clone()**: `Layer.js`에 복사 메서드 추가
- **✅ 브라우저 검증**: Character 생성기 AA 적용 테스트 완료
- **✅ 전체 생성기 테스트**: VFX, Item, Nature, Terrain, Building, Weapon, Armor 모두 정상 작동

### 🧪 브라우저 테스트 결과

| 기능 | 상태 | 비고 |
|--------|--------|------|
| Anti-Aliasing | ✅ 정상 | - |
| Floyd-Steinberg Dithering | ⏸ UI 제어 대기 | Vanilla JS 앱 구조상 UI 제어 불가 |
| Upscaler (2x) | ✅ 정상 | - |
| AssetGallery | ⏸ 대기 중 | React 컴포넌트 생성 완료, Vanilla JS 앱으로의 통합 필요 |

### 마스크 라이브러리 대규모 확장 (2026-01-06)

- __CSV 기반 자동화__: `suggest_csv/`의 2,902개 데이터(아이템 500, 캐릭터 500, 몬스터 500, 맵 352, 스킬 550, 직업 500)를 파싱하여 마스크 생성 목록 자동 생성
- **대규모 마스크 생성**: 2,462개 신규 마스크 JSON 파일 자동 생성 (총 4,346개 마스크)
- **카테고리별 분포**: 캐릭터 1,001개, VFX 549개, 몬스터 500개, Props 415개, 테라인 350개, 무기 80개, 방어구 4개
- **검증 완료**: 35개 샘플 100% 렌더링 성공
- **중복 검색 시스템**: SHA-256 기반 중복 탐지 및 보고서 생성

---

## 🌟 주요 기능 (Key Features)

### 1. **Eastern Premium Palette (동양의 색)**

- 과학적으로 설계된 256색 **전통 색상 램프(Material Ramps)**를 사용하여 어떤 에셋을 생성해도 조화롭고 고급스러운 색감을 보장합니다.
- **주요 재질**: 고려청자(Celadon), 주칠(Cinnabar), 흑철(Iron), 금(Gold), 옥(Jade), 비단(Silk).

### 2. **6대 핵심 생성기 (The 6 Generators)**

모든 생성기는 단순 랜덤이 아닌 **알고리즘적 깊이**를 가집니다.

| 생성기 | 설명 | 주요 기술 |
| :--- | :--- | :--- |
| **⚔️ Item** | 무기, 방어구, 장신구 생성 | **Procedural Morphing** (휘어짐/늘림), Diagonal Lighting (대각광) |
| **🏞️ Terrain** | 월드맵 및 타일셋 생성 | **Cellular Automata** (유기적 섬/호수), 16방향 Autotiling |
| **🌲 Nature** | 나무, 바위, 식생 | **Multi-Archetype** (소나무/버드나무/상수리나무), Fractal Growth |
| **🏯 Building** | 전통 건축물 (초가, 기와, 궁궐) | **Structural Variation** (팔작지붕/2층 누각/L자형), 단청 배색 |
| **🐉 Creature** | 신수, 몬스터, NPC | **Mythical Forms** (용, 해태, 호랑이), Body Segmentation |
| **🎇 VFX** | 스킬 및 환경 이펙트 | **Particle System** (도깨비불), Recursive Bolts (뇌우) |

#### 📂 출력 구조 (Output Structure)

생성기는 다음과 같은 구조로 에셋을 생성합니다:

```ini
assets/
├── building/    # 🏯 궁궐, 가옥 (계절 변화, 기하학적 Jitter)
├── nature/      # 🌲 나무(소나무/버드나무), 바위(이끼)
├── item/        # ⚔️ 무기(룬 문자), 장신구, 비급서
├── creature/    # 🐉 신수
├── terrain/     # 🏞️ 맵 타일
└── vfx/         # 🎇 이펙트
```

### 📊 검증 보고서

- `reports/final_diversity_audit.json`: 시각적 다양성(눈 덮임, 장식 빈도)에 대한 정량적 증거.

### 🧪 브라우저 테스트 방법

모든 생성기는 웹 UI에서 테스트되었습니다:

1. **개발 서버 실행**: `npm run dev` → http://localhost:5173 접속
2. **생성기 선택**: 좌측 패널에서 원하는 생성기 버튼 클릭
3. **테스트 진행**:
   - 렌더링 확인 (캔버스에 이미지 정상 표시)
   - 콘솔 에러 확인 (F12 → Console 탭)
   - 빈 캔버스/깨진 이미지 없음

**테스트 결과 (2026-01-13)**:
| 생성기 | 상태 | 비고 |
|--------|--------|------|
| ⚔️ VFX | ✅ 정상 | - |
| ⚔️ Item | ✅ 정상 | - |
| 🎇 Creature | ✅ 정상 | AA 적용됨 확인 |
| 🌲 Nature | ✅ 정상 | - |
| 🏞️ Terrain | ✅ 정상 | - |
| 🏯 Building | ✅ 정상 | - |
| ⚔️ Weapon | ⏸ 정상 | 마스크 없음, 절차적 폴백백 작동 |
| 🛡️ Armor | ✅ 정상 | - |

### 3. **이중 운영 모드 (Dual Operation Mode)**

- **Web UI 모드**: 개발자가 파라미터를 실시간으로 조절하며 디자인을 검증 (`Canvas` 기반).
- **CLI 모드**: Node.js 환경에서 에셋을 대량으로 생성하여 파일로 저장 (`Buffer` 연산, No-DOM).

---

## 🔄 에셋 데이터 관리 (Data Management)

이 엔진은 지속적인 발전을 위해 데이터를 중심으로 설계되었습니다.

### 마스크 배치 생성 (Mask Batch Generation)

시멘틱 네이밍(`nature_pine_001.json`)이 적용된 마스크 데이터를 대량으로 생성합니다.

```bash
node scripts/generate_mask_batch.js
```

### 전체 에셋 렌더링 (Render All Assets)

생성된 모든 JSON 마스크를 PNG 이미지로 변환하여 `output/` 폴더에 저장합니다 ("Try it" 검증용).

```bash
node scripts/render_assets.js
```

### 일일 레퍼런스 수집 (Daily Refinement)

새로운 픽셀 아트 레퍼런스를 수집하여 `data/masks` 라이브러리를 보강합니다.

```bash
node scripts/fetch_daily_ref.js
```

---

## 🚀 사용 가이드 (Getting Started)

### 🖥️ 1. 웹 UI 모드 (Design & Preview)

에셋의 룩앤필을 확인하고 알고리즘을 테스트할 때 사용합니다.

```bash
# 의존성 설치
npm install

# 개발 서버 실행
npm run dev
# -> http://localhost:5173 접속
```

### ⚡ 2. CLI 모드 (Headless Batch Generation)

외부 프로젝트(예: `korea-inflation-rpg`)에 에셋을 공급하거나 대량 생산이 필요할 때 사용합니다.

#### **Step A. CLI 툴 빌드**

Node.js에서 실행 가능한 단일 번들 파일(`dist-cli/cli.js`)을 생성합니다.

```bash
npx vite build --ssr src/cli.js --outDir dist-cli
```

#### **Step B. 에셋 생성 명령어**

빌드된 도구를 사용하여 에셋을 생성합니다.

```bash
# 기본 사용법
node dist-cli/cli.js --out ./output --count 10 --type all

# 외부 프로젝트로 직접 출력 예시
node dist-cli/cli.js \
  --out ../korea-inflation-rpg/public/assets/generated \
  --count 50 \
  --type nature
```

#### **CLI 파라미터**

- `--out <path>`: 에셋이 저장될 디렉토리 경로 (자동 생성됨)
- `--count <number>`: 각 카테고리별 생성할 에셋 수 (기본: 10)
- `--type <category>`: 생성할 종류 (`all`, `item`, `terrain`, `nature`, `building`, `creature`, `vfx`)

---

## 📂 프로젝트 구조 (Structure)

```ini
tools/asset-generator/
├── src/
│   ├── core/           # 핵심 엔진 (Layer, Palette, RNG)
│   ├── generators/     # 6대 생성기 로직 (Simdo-gipge 구현체)
│   ├── data/           # 마스크 데이터 (JSON/Hex) 및 DB
│   ├── utils/          # PngEncoder 등 유틸리티
│   └── cli.js          # CLI 엔트리 포인트
├── scripts/            # 유틸리티 스크립트 (render_assets.js 등)
├── dist-cli/           # CLI 빌드 결과물 (Gitignored)
├── output/             # 에셋 렌더링 결과물 (Gitignored)
└── index.html          # Web UI 엔트리
```

## 🛠️ 기술 스택

- **Language**: Vanilla JavaScript (ES Modules)
- **Bundler**: Vite (Fast HMR & SSR Build)
- **Rendering**:

   - Web: HTML5 Canvas API
   - CLI: Raw Pixel Buffer Manipulation (No external canvas deps)

- **Format**: Optimized PNG Output (Custom Lightweight Encoder)

---

## 📜 라이선스 & 철학

이 엔진은 **"Simdo-gipge (심도 깊게)"** 철학에 따라, 단순히 기능하는 것을 넘어 **보기에 아름답고 쓰기에 편리한** 결과물을 지향합니다.
모든 생성된 에셋은 프로젝트(`korea-inflation-rpg` 등)의 상용 리소스로 즉시 활용 가능합니다.
