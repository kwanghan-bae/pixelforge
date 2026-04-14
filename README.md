# PixelForge

인디 게임 개발자를 위한 무료 2D 게임 에셋 허브.

인터넷에 흩어진 무료 게임 에셋(CC0/CC-BY)을 자동으로 수집하고, 스프라이트시트에서 개별 스프라이트를 자동 추출하여, 한곳에서 편하게 탐색하고 다운로드할 수 있는 서비스입니다.

---

## 주요 기능

- **자동 에셋 수집** — OpenGameArt, Kenney, game-icons.net에서 CC0/CC-BY 에셋 자동 크롤링
- **자동 스프라이트 추출** — 스프라이트시트에서 개별 스프라이트를 자동 분리 (배경 제거 + Connected Component Analysis)
- **팩 기반 구조** — OGA 아트 페이지 1개 = 팩 1개. 원본 파일 보존 + 추출된 개별 스프라이트 함께 제공
- **완전한 저작권 표시** — 모든 팩에 작성자, 라이선스, 출처 URL, 수집 일시 명시
- **Copy Attribution** — 클릭 한 번으로 저작권 표기 텍스트 복사
- **ZIP 다운로드** — 추출된 스프라이트를 ZIP으로 일괄 다운로드
- **카테고리 분류** — Characters, Tilesets, Objects, UI, Icons, Backgrounds, Effects, Fonts
- **태그 필터** — 콘텐츠, 스타일, 장르별 세부 필터
- **글라스모피즘 UI** — 다크 테마, ⌘K 검색, 반응형 레이아웃

---

## 로컬 구동 가이드

### 사전 요구사항

| 도구 | 버전 | 설치 |
|------|------|------|
| **Node.js** | 18 이상 | [nodejs.org](https://nodejs.org) |
| **pnpm** | 9 이상 | `corepack enable pnpm` |
| **sharp** | (자동 설치) | 이미지 처리용 |

### 1단계: 설치

```bash
git clone <repository-url>
cd asset-generator
pnpm install
```

### 2단계: 에셋 수집

```bash
# 전체 카테고리 수집 (카테고리당 20팩, 약 30-60분 소요)
pnpm collect-assets --search weapon,character,creature,building,terrain,nature,item,armor --limit 20

# 특정 카테고리만 소규모 수집 (테스트용)
pnpm collect-assets --search weapon --limit 5
```

수집 과정:

1. OGA 아트 페이지 크롤링 (CC0/CC-BY 필터)
2. 모든 PNG 파일 원본 다운로드
3. 스프라이트시트 자동 추출 (배경 제거 + 개별 분리)
4. 프리뷰 썸네일 생성
5. 메타데이터 저장 (작성자, 라이선스, 출처, 수집일)
6. 카테고리 인덱스 생성

### 3단계: 빌드 & 실행

```bash
pnpm build    # SvelteKit 정적 빌드
pnpm dev      # 개발 서버 → http://localhost:5173
```

### 문제 해결

```bash
# pnpm이 없을 때
corepack enable pnpm

# 빌드 에러
pnpm clean && pnpm build

# 수집 데이터 초기화
rm -rf packages/web/static/assets/packs/*
rm -rf packages/web/static/assets/index/*
rm -rf data/reference-rules/.visited/packs_*
```

---

## 아키텍처

```ini
packages/web/               # SvelteKit 5 프론트엔드
  ├── src/
  │   ├── lib/
  │   │   ├── components/   # Svelte 컴포넌트
  │   │   │   ├── Explore/  # 갤러리 (AssetCard, AssetGrid, FilterBar, PackDetail)
  │   │   │   ├── CommandPalette/
  │   │   │   ├── Layout/
  │   │   │   └── Shared/
  │   │   └── stores/       # Svelte 5 runes 스토어 (assets, command)
  │   └── routes/           # 페이지 (/, /packs, /about)
  └── static/assets/        # 수집된 에셋 (gitignored)
      ├── packs/{pack_id}/  # 팩별 디렉토리
      │   ├── meta.json     # 메타데이터 (제목, 작성자, 라이선스, 출처...)
      │   ├── preview.png   # 프리뷰 썸네일
      │   ├── *.png         # 원본 파일
      │   └── sprites/      # 자동 추출된 개별 스프라이트
      └── index/{type}.json # 카테고리별 인덱스

tools/asset-collector/      # 수집 파이프라인
  ├── pack-collector.ts     # 메인 수집기 (OGA 크롤링)
  ├── sprite-extractor.ts   # 스프라이트 자동 추출 (Connected Component Analysis)
  ├── dedup.ts              # SHA-256 중복 제거
  ├── sprite-parser.ts      # sharp 기반 이미지 파싱
  └── sources/              # 수집 소스별 커넥터
      ├── opengameart.ts    # OGA HTML 스크래핑
      ├── kenney.ts         # Kenney ZIP 다운로드
      └── gameicons.ts      # game-icons SVG→PNG
```

### 기술 스택

| 레이어 | 기술 |
|--------|------|
| 프론트엔드 | SvelteKit 5, Svelte 5 runes, 글라스모피즘 CSS |
| 수집 | TypeScript, sharp, HTML 스크래핑 |
| 추출 | Connected Component Analysis, 자동 배경 감지 |
| 중복제거 | SHA-256 해싱 |
| 배포 | 정적 빌드 (Cloudflare Pages / Netlify / Vercel) |

---

## 에셋 수집 파이프라인 상세

### 수집 소스

| 소스 | 방법 | 라이선스 |
|------|------|---------|
| **OpenGameArt.org** | HTML 스크래핑 + PNG 다운로드 | CC0, CC-BY, CC-BY-SA |
| **Kenney.nl** | ZIP 팩 다운로드 | CC0 (전체) |
| **game-icons.net** | GitHub SVG → PNG 래스터화 | CC-BY-3.0 |

### 자동 스프라이트 추출

수집된 스프라이트시트에서 개별 스프라이트를 자동 분리합니다:

1. **배경색 자동 감지** — 가장 빈번한 색상 탐지 (체크무늬 배경 포함)
2. **Connected Component Analysis** — 8방향 연결 요소 탐지로 개별 오브젝트 분리
3. **바운딩 박스 추출** — 각 요소의 최소 사각형으로 크롭
4. **노이즈 필터링** — 너무 작은 조각(< 8x8), 텍스트 라벨, 빈 영역 제거
5. **그리드 폴백** — 밀착 타일셋은 8/16/32px 그리드로 자동 분할
6. **반복 타일 감지** — 같은 크기 타일이 60%+ 이면 타일맵 장면으로 판단하여 스킵

### 중복 방지

- SHA-256 해시 기반 중복 감지
- 방문한 OGA 페이지 캐시 (재실행 시 스킵)
- 재수집 시 기존 데이터와 자동 병합

---

## 카테고리 체계

### 1차 분류 (탭)

| 탭 | 설명 |
|----|------|
| **Characters** | 캐릭터, NPC, 적, 워크 사이클, 공격 애니메이션 |
| **Tilesets** | 지형, 벽, 바닥, 플랫폼 타일 |
| **Objects** | 무기, 방어구, 아이템, 소품, 가구 |
| **UI** | 버튼, 프레임, 체력바, 인벤토리, 메뉴 |
| **Icons** | 아이템 아이콘, 스킬 아이콘, 상태 아이콘 |
| **Backgrounds** | 배경, 하늘, 패럴랙스 레이어 |
| **Effects** | 불, 얼음, 번개, 연기, 폭발 |
| **Fonts** | 픽셀 폰트, 비트맵 폰트 |

### 2차 필터 (태그)

콘텐츠, 스타일, 크기, 시점, 장르, 라이선스별 세부 필터 지원.

---

## 팩 메타데이터

각 팩에 포함되는 정보:

```json
{
  "id": "pack_oga_42",
  "title": "Fantasy Character Sprites",
  "author": "ArtistName",
  "license": "CC0",
  "sourceUrl": "https://opengameart.org/content/...",
  "sourceName": "OpenGameArt.org",
  "collectedAt": "2026-04-14T12:30:00Z",
  "files": [{"name": "spritesheet.png", "w": 480, "h": 320}],
  "sprites": [{"filename": "sprite_0_24x32.png", "w": 24, "h": 32}, ...],
  "tags": ["character", "pixel-art", "rpg", "fantasy"]
}
```

---

## 배포

정적 빌드로 CDN에 배포 가능:

```bash
pnpm build    # → packages/web/build/

# Cloudflare Pages
npx wrangler pages deploy packages/web/build

# Netlify
netlify deploy --dir=packages/web/build --prod

# Vercel
vercel --cwd packages/web
```

---

## 라이선스

수집된 에셋은 각 원작자의 라이선스(CC0/CC-BY/CC-BY-SA)를 따릅니다. 모든 에셋에 원작자와 라이선스가 명시되어 있으며, "Copy Attribution" 기능으로 저작권 표기를 쉽게 복사할 수 있습니다.

- **CC0**: 자유 사용, 저작권 표기 불필요
- **CC-BY**: 자유 사용, 원작자 표기 필요
- **CC-BY-SA**: 자유 사용, 원작자 표기 + 동일 라이선스 적용 필요
