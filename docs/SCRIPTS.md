# 프로젝트 스크립트 가이드 (Project Scripts Documentation)

이 문서는 `scripts/` 디렉토리에 있는 유틸리티 스크립트들의 목적과 사용법을 설명합니다.

## 핵심 파이프라인 (Core Pipelines)

### 1. `generate_mask_batch.js` (The Factory)
*   **목적**: 시멘틱 에셋 마스크를 정의하고 생성하는 주 엔진입니다.
*   **입력**: 없음 (내부 제너레이터 함수들 사용: `makeEasternHelmet`, `makeNature` 등).
*   **출력**: `src/data/masks/` 경로에 시멘틱 네이밍(예: `nature_pine_001.json`)이 적용된 수천 개의 `.json` 파일 생성.
*   **사용법**: `node scripts/generate_mask_batch.js`

### 2. `render_assets.js` (The Exporter)
*   **목적**: 생성된 모든 JSON 마스크를 눈으로 볼 수 있는 PNG 이미지로 일괄 변환합니다.
*   **입력**: `src/data/masks/` 폴더를 재귀적으로 탐색.
*   **출력**: `output/` 디렉토리 (gitignored)에 PNG 파일 생성.
*   **사용법**: `node scripts/render_assets.js`
*   **참고**: "Try it" 검증용이나 메인 게임용 프리뷰 팩을 만들 때 유용합니다.

## 유틸리티 (Utilities)

### 3. `fetch_daily_ref.js`
*   **목적**: 영감을 주는 데일리 레퍼런스 이미지를 수집합니다. (기능)

### 4. `diversity.test.js`
*   **목적**: 제너레이터들이 충분한 다양성(기하학적 변형, 프랙탈 변형 등)을 만들어내는지 검증하는 자동화 테스트입니다.
*   **사용법**: `npm test` (`vitest`를 통해 실행됨).

## 소스 구조 (Source Structure)
*   `src/generators/`: 게임 엔진 로직이 담긴 곳입니다 (`NatureGenerator`, `VFXGenerator`).
    *   *참고*: 이 제너레이터들은 팩토리 스크립트가 만든 시멘틱 마스크를 소비하도록 업데이트되었으며, 이를 통해 Web UI에서 생성된 에셋이 올바르게 반영됩니다.
*   `src/data/masks.js`: 모든 JSON 마스크를 메모리로 로드하는 중앙 인덱스 파일입니다.
