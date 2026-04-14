# PixelForge 배포 + 수익화 + 자동화 설계

**Goal:** PixelForge를 Cloudflare Pages + R2에 무료로 배포하고, GitHub Actions로 매일 자동 수집/빌드/배포하며, 저렴한 도메인으로 Google AdSense 수익화를 달성한다.

**Architecture:** Cloudflare Pages(정적 사이트) + R2(이미지 스토리지) + GitHub Actions(CI/CD + 일일 수집) + 저렴한 커스텀 도메인(.xyz 등) + AdSense

---

## 1. 배포 인프라

### 1.1 Cloudflare Pages (정적 사이트 호스팅)

- **역할**: SvelteKit 빌드 결과물(HTML/JS/CSS + 인덱스 JSON) 호스팅
- **무료 한도**: 대역폭 무제한, 빌드 500회/월, 파일 20,000개, 파일당 25MB
- **빌드 설정**: Framework preset = SvelteKit, Build command = `pnpm build`, Output = `packages/web/build`
- **자동 배포**: GitHub main 브랜치 push 시 자동 빌드 + 배포

### 1.2 Cloudflare R2 (이미지 스토리지)

- **역할**: 에셋 이미지 파일 저장 (팩별 원본 PNG + 추출 스프라이트 + 프리뷰)
- **무료 한도**: 10GB 스토리지, 1M Class A ops/월, 10M Class B ops/월, egress 0원
- **이유**: Pages 20,000파일 제한 회피. 에셋 이미지를 R2에서 직접 서빙
- **접근 방식**: R2 Public Bucket + 커스텀 도메인 (assets.pixelforge.xyz 등)
- **현재 49MB → 10GB까지 무료. 초과 시 GB당 $0.015/월**

### 1.3 아키텍처 다이어그램

```
GitHub (main push / cron)
  ↓
GitHub Actions
  ├── 수집 스크립트 → 새 에셋 증분 수집
  ├── 스프라이트 추출 + 인덱스 재생성
  ├── wrangler r2 → 이미지 R2 업로드
  └── wrangler pages → SvelteKit 빌드 배포
  ↓
Cloudflare Pages ──── SvelteKit 정적 사이트
  ↓ (이미지 요청)
Cloudflare R2 ──── 에셋 이미지 서빙 (egress 무료)
```

### 1.4 SvelteKit 어댑터 변경

현재 `adapter-static` 사용 중. 두 가지 선택지:

- **Option A: adapter-static 유지** — 순수 정적 사이트. R2는 별도 서브도메인으로 서빙. 프론트엔드에서 이미지 URL을 R2 도메인으로 변경.
- **Option B: adapter-cloudflare로 전환** — Pages Functions로 R2 바인딩. 이미지 요청을 Pages Function이 R2에서 프록시. 단일 도메인으로 운영 가능.

**결정: Option A (adapter-static 유지)**
- 단순함. 서버리스 함수 불필요.
- R2 Public Bucket으로 직접 서빙하면 CDN 캐시도 자동 적용.
- 이미지 URL만 환경변수로 관리하면 됨.

---

## 2. 자동화 파이프라인

### 2.1 GitHub Actions 워크플로우

**트리거:**
- `push` to main → 빌드 + 배포
- `schedule: cron '0 19 * * *'` → 매일 KST 04:00에 수집 + 빌드 + 배포

**일일 수집 워크플로우:**
```yaml
name: Daily Collection & Deploy
on:
  schedule:
    - cron: '0 19 * * *'  # UTC 19:00 = KST 04:00
  workflow_dispatch: {}    # 수동 트리거 가능

jobs:
  collect-and-deploy:
    runs-on: ubuntu-latest
    steps:
      - uses: actions/checkout@v4
      - uses: pnpm/action-setup@v4
      - uses: actions/setup-node@v4
        with: { node-version: 20 }
      - run: pnpm install

      # 증분 수집 (새 에셋만)
      - run: pnpm collect-assets --search weapon,character,creature,building,terrain,nature,item,armor --limit 5
        env:
          COLLECTION_MODE: incremental

      # 빌드
      - run: pnpm build

      # R2에 이미지 업로드
      - run: npx wrangler r2 object put ...
        env:
          CLOUDFLARE_API_TOKEN: ${{ secrets.CF_API_TOKEN }}

      # Pages 배포
      - run: npx wrangler pages deploy packages/web/build --project-name=pixelforge
        env:
          CLOUDFLARE_API_TOKEN: ${{ secrets.CF_API_TOKEN }}
```

**무료 한도 체크:**
| 리소스 | 일일 사용 | 월간 사용 | 무료 한도 |
|--------|----------|----------|---------|
| GitHub Actions 분 | ~30분 | ~900분 | 2,000분 |
| Cloudflare 빌드 | 1회 | 30회 | 500회 |
| R2 Class A ops | ~1,000회 | ~30,000회 | 1,000,000회 |

### 2.2 증분 수집 전략

- 방문한 OGA 페이지 캐시 (`data/reference-rules/.visited/`) 활용
- 이미 수집한 팩은 스킵 (SHA-256 dedup)
- 매일 카테고리당 5개씩 새 팩 수집 (8카테고리 × 5 = 40팩/일)
- visited 캐시를 Git에 커밋하여 상태 유지

### 2.3 데이터 소스 확장: HuggingFace OGA 데이터셋

스크래핑 대신 HuggingFace에 공개된 OGA 데이터셋 활용 가능:
- `nyuuzyou/OpenGameArt-OGA-BY-3.0` — CC-BY 3.0 에셋
- `nyuuzyou/OpenGameArt-OGA-BY-4.0` — CC-BY 4.0 에셋
- 메타데이터 JSONL + ZIP 아카이브로 정리됨
- 스크래핑 없이 합법적으로 대량 데이터 확보 가능
- ToS 위반 리스크 제거

---

## 3. 도메인

### 3.1 도메인 선택

- **TLD**: `.xyz` (첫해 $0.99, 갱신 ~$13/년)
- **이름 후보**: `pixelforge.xyz`, `pixelforge-assets.xyz` 등
- **등록처**: Porkbun 또는 Namecheap에서 구매 → Cloudflare로 이전 (원가 갱신)

### 3.2 DNS 구성

```
pixelforge.xyz          → Cloudflare Pages (CNAME)
assets.pixelforge.xyz   → Cloudflare R2 Public Bucket (CNAME)
```

### 3.3 HTTPS

Cloudflare에서 자동 SSL 인증서 발급 (무료).

---

## 4. Google AdSense 수익화

### 4.1 승인 요건 충족 계획

| 요건 | 현재 상태 | 필요 작업 |
|------|----------|----------|
| 커스텀 도메인 | 없음 | .xyz 도메인 구매 |
| 도메인 나이 3~6개월 | 없음 | 빨리 구매해서 숙성 시작 |
| 15~25개 오리지널 콘텐츠 | 없음 | 블로그/가이드 페이지 작성 |
| About 페이지 | 있음 (기본) | 보강 필요 |
| Privacy Policy | 없음 | 추가 필요 |
| Contact 페이지 | 없음 | 추가 필요 |
| 모바일 반응형 | 있음 | OK |
| HTTPS | Cloudflare 자동 | OK |

### 4.2 오리지널 콘텐츠 전략

단순 에셋 aggregation만으로는 AdSense 승인 거절 가능. 부가 콘텐츠 필요:

**블로그 섹션 (/blog) 추가:**
1. 에셋 사용 가이드 시리즈
   - "무료 타일셋으로 RPG 맵 만들기"
   - "CC0 캐릭터 스프라이트 활용법"
   - "인디 게임에 무료 에셋 제대로 쓰는 법"
2. 주간 에셋 큐레이션
   - "이주의 추천 에셋 팩 Top 5"
   - "장르별 무료 에셋 모음: 플랫포머 편"
3. 라이선스 가이드
   - "CC0 vs CC-BY vs CC-BY-SA 완벽 가이드"
   - "게임 크레딧에 저작권 표기하는 법"
4. 게임개발 팁
   - "스프라이트시트에서 애니메이션 만들기"
   - "무료 에셋으로 프로토타입 빠르게 만드는 법"

**필수 페이지:**
- `/about` — 서비스 소개, 운영자 정보
- `/privacy` — 개인정보처리방침 (AdSense 필수)
- `/contact` — 연락처
- `/license-guide` — 라이선스 안내

### 4.3 AdSense 타임라인

```
Week 1:   도메인 구매 + Cloudflare 연결 + 배포
Week 1-3: 블로그 콘텐츠 20개+ 작성
Month 1-3: 도메인 숙성 + SEO 최적화 + 트래픽 확보
Month 4:  AdSense 신청
Month 4-5: 승인 대기 (1~4주)
Month 5+: 광고 수익 시작
```

### 4.4 광고 플랫폼 비교 (AdSense + 대안)

AdSense만 고집할 필요 없음. 초기에는 승인이 쉬운 플랫폼으로 시작하고, 트래픽이 쌓이면 고수익 플랫폼으로 갈아타는 전략.

#### 즉시 시작 가능 (승인 쉬움 / 트래픽 요건 없음)

| 플랫폼 | 최소 트래픽 | 승인 속도 | 광고 형태 | 최소 출금 | 비고 |
|--------|-----------|----------|----------|----------|------|
| **[Adsterra](https://adsterra.com/)** | 없음 | 24시간 | 배너, 팝언더, 네이티브 | $100 | 초기 수익화에 가장 적합 |
| **[PropellerAds](https://propellerads.com/)** | 없음 | 빠름 | 푸시, 팝언더, 네이티브 | $5 | 최소 출금 $5로 초보자 최적 |
| **[AdMaven](https://ad-maven.com/)** | 없음 | 빠름 | 팝, 푸시, 인터스티셜 | $50 | 신규 사이트 환영 |

#### 중기 목표 (3~6개월 후)

| 플랫폼 | 최소 트래픽 | 승인 속도 | 수익성 | 비고 |
|--------|-----------|----------|--------|------|
| **Google AdSense** | 없음 (실질적 3~6개월 도메인 나이) | 1~4주 | 중 | 가장 안정적 |
| **[Ezoic](https://ezoic.com/)** | 없음 (Access Now 프로그램) | 며칠 | 중~상 | AI 기반 광고 최적화 |
| **[Media.net](https://media.net/)** | 낮음 | 며칠 | 중 | Yahoo/Bing 네트워크. 영문 콘텐츠에 강함 |

#### 장기 목표 (트래픽 확보 후)

| 플랫폼 | 최소 트래픽 | 수익성 | 비고 |
|--------|-----------|--------|------|
| **[Mediavine](https://mediavine.com/)** | 50,000 세션/월 | 최상 | 프리미엄. 목표 |
| **[Raptive (AdThrive)](https://raptive.com/)** | 100,000 PV/월 | 최상 | 최고 수익률 |

#### 쿠팡 파트너스 (제휴 마케팅)

한국 사용자 대상 추가 수익 채널:

- **가입**: 즉시 가능, 누구나 신청
- **최종 승인**: 누적 판매 15만원 달성 시 자동 심사
- **수수료**: 링크 통한 구매액의 **3%**
- **정산**: 월 1회 (누적 수익 1만원 이상 시)
- **필수**: 게시글에 "쿠팡 파트너스 활동의 일환으로 수수료를 제공받습니다" 문구 표시
- **활용법**: 게임개발 관련 장비/서적 추천 글에 쿠팡 링크 삽입
  - "인디 게임 개발자를 위한 태블릿 추천"
  - "픽셀아트 입문 추천 도서"
  - "게임 개발에 좋은 모니터"

#### 수익화 로드맵

```
Day 1:     Ko-fi 후원 버튼 + 쿠팡 파트너스 가입
Week 1:    Adsterra 또는 PropellerAds 광고 삽입 (즉시 승인)
Month 1:   쿠팡 파트너스 콘텐츠 시작 (장비/서적 추천)
Month 3:   Ezoic 신청 (AI 광고 최적화)
Month 4:   Google AdSense 신청 (도메인 숙성 완료)
Month 6+:  트래픽에 따라 Mediavine 목표
```

### 4.5 기타 수익 모델

| 모델 | 구현 난이도 | 시기 | 비고 |
|------|-----------|------|------|
| Ko-fi / Buy Me a Coffee | 쉬움 | Day 1 | 후원 버튼 |
| 쿠팡 파트너스 | 쉬움 | Day 1 | 장비/서적 제휴 |
| 게임엔진 제휴 링크 | 쉬움 | Month 1+ | Unity, Godot 등 |
| 프리미엄 큐레이션 팩 | 중 | Month 3+ | 직접 편집한 테마별 팩 판매 |
| GitHub Sponsors | 쉬움 | Month 1+ | 오픈소스 후원 |

---

## 5. 저작권 및 법률

### 5.1 라이선스별 허용 범위

| 라이선스 | 수집 | 재배포 | 상업 이용 (광고) | 조건 |
|---------|------|--------|----------------|------|
| CC0 | O | O | O | 없음 |
| CC-BY 3.0/4.0 | O | O | O | 저작자 표시 필수 |
| CC-BY-SA | O | O | O | 저작자 표시 + 동일 라이선스 |

### 5.2 리스크 대응

| 리스크 | 확률 | 대응 |
|--------|------|------|
| 잘못된 라이선스로 업로드된 에셋 | 낮음 | DMCA takedown 절차 마련. `/dmca` 페이지에 신고 방법 안내 |
| OGA 프리뷰 이미지 라이선스 문제 | 중간 | 프리뷰 이미지 사용 금지. 원본 파일에서 직접 썸네일 생성 |
| 스크래핑 IP 차단 | 중간 | HuggingFace 데이터셋 우선 활용. 직접 수집 시 500ms+ 딜레이 |
| OGA ToS 위반 주장 | 낮음 | HuggingFace 데이터셋 사용으로 회피. 직접 수집은 느린 속도 + 캐시 |

### 5.3 필수 법적 페이지

- **Privacy Policy**: AdSense 필수. 쿠키 사용, 광고 개인화 등 명시
- **Terms of Service**: 서비스 이용 약관
- **DMCA / Takedown**: 저작권 침해 신고 절차
- **License Guide**: 각 에셋의 라이선스 설명 + 올바른 사용법

---

## 6. 비용 요약

| 항목 | 월 비용 | 연 비용 |
|------|--------|--------|
| Cloudflare Pages | $0 | $0 |
| Cloudflare R2 (10GB 이내) | $0 | $0 |
| GitHub Actions | $0 | $0 |
| .xyz 도메인 | - | $0.99 (첫해) / ~$13 (갱신) |
| **합계** | **$0** | **$0.99~$13** |

---

## 7. 구현 우선순위

1. **Phase 1 — 배포 기반** (즉시)
   - .xyz 도메인 구매
   - Cloudflare Pages + R2 설정
   - GitHub Actions CI/CD 구성
   - 현재 사이트 배포

2. **Phase 2 — AdSense 준비** (1~3주)
   - Privacy Policy, Contact, About 보강
   - 블로그 섹션 + 콘텐츠 20개 작성
   - Ko-fi/Buy Me a Coffee 후원 버튼

3. **Phase 3 — 자동화** (2~4주)
   - 일일 수집 GitHub Actions cron
   - HuggingFace 데이터셋 통합
   - R2 업로드 자동화

4. **Phase 4 — 수익화** (Month 4+)
   - AdSense 신청
   - SEO 최적화
   - 추가 수익 모델 검토
