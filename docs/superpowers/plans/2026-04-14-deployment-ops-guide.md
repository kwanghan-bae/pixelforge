# PixelForge 배포 + 수익화 운영 가이드

> **For agentic workers:** 이 문서는 수동 운영 가이드입니다. 코드 구현이 아닌 외부 서비스 설정 단계를 다룹니다. 각 태스크는 독립적으로 수행 가능하지만, 순서대로 진행하는 것을 권장합니다.

**Goal:** PixelForge를 실제로 인터넷에 배포하고, 광고 수익화를 위한 모든 외부 서비스를 설정한다.

**필요 시간:** 약 2~3시간 (AdSense 승인 대기 제외)

**필요 비용:** $0.99~$2.04 (도메인 첫해)

---

## Task 1: 도메인 구매

### 1.1 Porkbun에서 .xyz 도메인 구매

- [ ] **Step 1: Porkbun 계정 생성**

  1. https://porkbun.com 접속
  2. 우측 상단 **Sign In** → **Create Account**
  3. 이메일, 비밀번호, 이름, 주소 입력
  4. 이메일 인증 완료

- [ ] **Step 2: 도메인 검색 및 구매**

  1. 홈페이지 검색창에 원하는 이름 입력 (예: `pixelforge`)
  2. `.xyz` 확장자 선택 — 첫해 약 **$2.04** (WHOIS 프라이버시 무료 포함)
  3. **Add to Cart** → **Checkout**
  4. 결제 정보 입력 (카드 또는 PayPal)
  5. 구매 완료

  > **대안:** Namecheap (https://namecheap.com)에서 `.xyz`가 $0.99인 프로모션이 있을 수 있음. 두 곳 가격 비교 추천.

- [ ] **Step 3: 구매 확인**

  Porkbun 대시보드 → **Domain Management**에서 도메인이 **Active** 상태인지 확인.

### 1.2 네임서버를 Cloudflare로 변경 (Task 2 이후 수행)

이 단계는 Task 2에서 Cloudflare 계정을 만든 후 진행합니다.

---

## Task 2: Cloudflare 계정 설정

### 2.1 Cloudflare 가입

- [ ] **Step 1: 계정 생성**

  1. https://dash.cloudflare.com/sign-up 접속
  2. 이메일 + 비밀번호로 가입
  3. 이메일 인증 완료

- [ ] **Step 2: 도메인 추가**

  1. Cloudflare 대시보드 → **Add a site**
  2. 구매한 도메인 입력 (예: `pixelforge.xyz`)
  3. **Free** 플랜 선택 → **Continue**
  4. Cloudflare가 기존 DNS 레코드를 스캔함 → **Continue**
  5. Cloudflare가 제공하는 **네임서버 2개**를 메모:
     - 예: `ada.ns.cloudflare.com`
     - 예: `ben.ns.cloudflare.com`

- [ ] **Step 3: Porkbun에서 네임서버 변경**

  1. Porkbun 대시보드 → **Domain Management** → 해당 도메인 클릭
  2. **Nameservers** 섹션 → **Edit**
  3. 기존 네임서버 삭제
  4. Cloudflare가 제공한 2개의 네임서버 입력
  5. **Save**
  6. Cloudflare 대시보드로 돌아와서 **Done, check nameservers** 클릭

  > **주의:** 네임서버 전파에 최대 24시간 소요될 수 있음. 보통 30분~2시간.

- [ ] **Step 4: 네임서버 활성화 확인**

  Cloudflare 대시보드에서 도메인 상태가 **Active**로 변경되면 성공.

  터미널에서 확인:
  ```bash
  dig pixelforge.xyz NS +short
  # 결과에 cloudflare.com 네임서버가 나오면 성공
  ```

### 2.2 Account ID 메모

- [ ] **Step 1: Account ID 확인**

  1. Cloudflare 대시보드 → 좌측 사이드바 맨 아래 또는 도메인 **Overview** 페이지
  2. 우측 하단 **API** 섹션에서 **Account ID** 복사
  3. 안전한 곳에 저장 (이후 GitHub Secrets에 사용)

---

## Task 3: Cloudflare Pages 프로젝트 생성

- [ ] **Step 1: Pages 프로젝트 생성**

  1. Cloudflare 대시보드 → 좌측 사이드바 **Workers & Pages**
  2. **Create** 버튼 클릭
  3. **Pages** 탭 선택
  4. **Connect to Git** 선택
  5. GitHub 계정 연결 → `asset-generator` 리포지토리 선택
  6. **설정:**
     - Project name: `pixelforge`
     - Production branch: `main`
     - Framework preset: **SvelteKit**
     - Build command: `pnpm build`
     - Build output directory: `packages/web/build`
     - Root directory: `/` (기본값)
  7. **Environment variables** 추가 (선택사항):
     - `VITE_ASSET_BASE_URL` = (비워두기 — 나중에 R2 설정 후 추가)
  8. **Save and Deploy** 클릭

  첫 배포가 자동으로 시작됨. 완료되면 `pixelforge.pages.dev`에서 사이트 확인 가능.

- [ ] **Step 2: 커스텀 도메인 연결**

  1. Pages 프로젝트 → **Custom domains** 탭
  2. **Set up a custom domain** 클릭
  3. `pixelforge.xyz` 입력 → **Continue**
  4. Cloudflare가 자동으로 CNAME 레코드 추가 → **Activate domain**
  5. `www.pixelforge.xyz`도 추가하고 싶으면 같은 과정 반복

- [ ] **Step 3: 배포 확인**

  브라우저에서 `https://pixelforge.xyz` 접속 → PixelForge 사이트가 보이면 성공.

  > SSL 인증서는 Cloudflare가 자동 발급. 최대 15분 소요될 수 있음.

---

## Task 4: Cloudflare R2 버킷 설정

- [ ] **Step 1: R2 버킷 생성**

  1. Cloudflare 대시보드 → 좌측 사이드바 **R2 Object Storage**
  2. **Create bucket** 클릭
  3. Bucket name: `pixelforge-assets`
  4. Location: **Automatic** (기본값)
  5. **Create bucket**

- [ ] **Step 2: 퍼블릭 액세스 활성화 (커스텀 도메인)**

  1. 생성된 버킷 → **Settings** 탭
  2. **Public access** 섹션 → **Custom Domains** → **Connect Domain**
  3. 서브도메인 입력: `assets.pixelforge.xyz`
  4. **Continue** → Cloudflare가 자동으로 DNS 레코드 추가 → **Activate**

  완료되면 `https://assets.pixelforge.xyz/{파일경로}`로 R2 파일에 접근 가능.

- [ ] **Step 3: 에셋 업로드 테스트**

  로컬에서 R2 동기화 스크립트 실행:
  ```bash
  cd /Users/joel/Desktop/git/tools/asset-generator

  # 먼저 드라이런으로 확인
  pnpm r2-sync -- --dry-run

  # 실제 업로드 (CLOUDFLARE_API_TOKEN과 CLOUDFLARE_ACCOUNT_ID 환경변수 필요)
  export CLOUDFLARE_API_TOKEN="여기에_토큰_입력"
  export CLOUDFLARE_ACCOUNT_ID="여기에_계정ID_입력"
  pnpm r2-sync
  ```

- [ ] **Step 4: Pages 환경변수 업데이트**

  R2 퍼블릭 도메인이 활성화되면:

  1. Cloudflare 대시보드 → **Workers & Pages** → `pixelforge` 프로젝트
  2. **Settings** → **Environment variables**
  3. `VITE_ASSET_BASE_URL` = `https://assets.pixelforge.xyz`
  4. **Save** → **재배포** (Settings → Deployments → 최신 배포의 **Retry** 클릭)

---

## Task 5: Cloudflare API 토큰 생성

- [ ] **Step 1: API 토큰 생성**

  1. Cloudflare 대시보드 → 우측 상단 프로필 아이콘 → **My Profile**
  2. 좌측 사이드바 **API Tokens**
  3. **Create Token** 클릭
  4. **Custom token** → **Get started**
  5. 설정:
     - Token name: `pixelforge-deploy`
     - Permissions:
       - **Account** → **Cloudflare Pages** → **Edit**
       - **Account** → **R2 Storage** → **Edit** (추가)
     - Account Resources: 본인 계정 선택
  6. **Continue to summary** → **Create Token**
  7. 표시된 토큰을 **즉시 복사** (다시 볼 수 없음!)

- [ ] **Step 2: 토큰 테스트**

  ```bash
  curl -X GET "https://api.cloudflare.com/client/v4/user/tokens/verify" \
    -H "Authorization: Bearer 여기에_토큰_입력"
  ```

  결과에 `"status": "active"`가 보이면 성공.

---

## Task 6: GitHub Secrets 설정

- [ ] **Step 1: GitHub 리포지토리 Secrets 추가**

  1. GitHub → `asset-generator` 리포지토리 → **Settings** 탭
  2. 좌측 사이드바 **Secrets and variables** → **Actions**
  3. **New repository secret** 클릭
  4. 첫 번째 시크릿:
     - Name: `CLOUDFLARE_API_TOKEN`
     - Secret: Task 5에서 복사한 API 토큰
     - **Add secret**
  5. **New repository secret** 클릭
  6. 두 번째 시크릿:
     - Name: `CLOUDFLARE_ACCOUNT_ID`
     - Secret: Task 2에서 메모한 Account ID
     - **Add secret**

- [ ] **Step 2: 배포 테스트**

  ```bash
  cd /Users/joel/Desktop/git/tools/asset-generator
  git commit --allow-empty -m "ci: test deploy workflow"
  git push origin main
  ```

  GitHub → **Actions** 탭에서 "Deploy to Cloudflare Pages" 워크플로우가 성공하는지 확인.

- [ ] **Step 3: 일일 수집 수동 테스트**

  GitHub → **Actions** 탭 → **Daily Collection & Deploy** 워크플로우 → **Run workflow** → **Run workflow** 클릭.

  완료되면 사이트에 새 에셋이 추가되었는지 확인.

---

## Task 7: 광고 플랫폼 등록

### 7.1 Adsterra (즉시 시작 가능)

- [ ] **Step 1: Adsterra 퍼블리셔 가입**

  1. https://adsterra.com 접속
  2. 상단 메뉴 **Sign Up** → **Publisher** 선택 (GET STARTED)
  3. 입력:
     - Full name
     - Email
     - Password
     - Country
     - Messenger (Telegram/Skype 등)
  4. Terms & Privacy 동의 → **Sign Up**
  5. 이메일 인증

- [ ] **Step 2: 웹사이트 추가**

  1. Adsterra 대시보드 → **Websites** → **Add Website**
  2. Website URL: `https://pixelforge.xyz`
  3. Category: **Games** 또는 **Technology**
  4. 광고 포맷 선택: **Native Banner** 추천 (사용자 경험 저해가 적음)
  5. **Submit**

- [ ] **Step 3: 광고 코드 삽입**

  승인 후 (보통 24시간 이내):
  1. Adsterra 대시보드에서 제공하는 코드 스니펫 복사
  2. `packages/web/src/app.html`의 `<head>` 안에 스크립트 삽입
  3. 또는 `AdSlot.svelte` 컴포넌트를 Adsterra 코드용으로 수정

  ```bash
  git add packages/web/src/app.html
  git commit -m "feat: integrate Adsterra ad network"
  git push
  ```

### 7.2 쿠팡 파트너스

- [ ] **Step 1: 쿠팡 파트너스 가입**

  1. https://partners.coupang.com 접속
  2. **가입하기** 클릭
  3. 쿠팡 계정으로 로그인 (없으면 새로 생성)
  4. 사업자 유형 선택:
     - **개인** 선택 (사업자등록증 없는 경우)
  5. 개인 정보 입력 (이름, 연락처, 주소)
  6. 정산 정보: 은행 계좌 입력

- [ ] **Step 2: 활동 채널 등록**

  1. 대시보드 → **채널 관리**
  2. **채널 추가** 클릭
  3. 채널 유형: **웹사이트**
  4. URL: `https://pixelforge.xyz`
  5. **저장**

- [ ] **Step 3: 활동 시작**

  1. 대시보드 → **링크 생성**
  2. 추천할 상품 검색 (예: "게임 개발 입문서", "드로잉 태블릿")
  3. **링크 생성** 클릭 → 생성된 URL 복사
  4. 블로그 콘텐츠에 해당 링크 삽입

  > **필수 문구:** 모든 게시물에 반드시 다음 문구 포함:
  > "이 포스팅은 쿠팡 파트너스 활동의 일환으로, 이에 따른 일정액의 수수료를 제공받습니다."

### 7.3 Ko-fi 후원 (선택)

- [ ] **Step 1: Ko-fi 계정 생성**

  1. https://ko-fi.com 접속 → **Sign Up**
  2. 계정 생성 후 프로필 설정
  3. Ko-fi 사용자명 메모 (예: `pixelforge`)

- [ ] **Step 2: DonateButton 활성화**

  `packages/web/src/routes/+layout.svelte`에서 DonateButton의 `kofiUsername` prop 설정:

  ```svelte
  <DonateButton kofiUsername="pixelforge" />
  ```

  ```bash
  git add packages/web/src/routes/+layout.svelte
  git commit -m "feat: activate Ko-fi donate button"
  git push
  ```

---

## Task 8: Google AdSense 신청 (도메인 숙성 후)

> **시기:** 도메인 구매 후 최소 3~6개월, 콘텐츠 20개+ 확보 후

### 8.1 사전 체크리스트

- [ ] **Step 1: 승인 요건 자체 점검**

  AdSense 신청 전 모든 항목 확인:

  | 항목 | 확인 |
  |------|------|
  | 커스텀 도메인 활성화 | `https://pixelforge.xyz` 접속 가능 |
  | SSL (HTTPS) | 자물쇠 아이콘 확인 |
  | 도메인 나이 3개월+ | 구매일로부터 3개월 경과 |
  | About 페이지 | `/about` — 충실한 내용 |
  | Privacy Policy | `/privacy` — 광고 쿠키 언급 |
  | Contact 페이지 | `/contact` — 연락 방법 명시 |
  | Terms of Service | `/terms` — 이용약관 |
  | 오리지널 콘텐츠 15개+ | 블로그 글 또는 에셋 가이드 |
  | 모바일 반응형 | 모바일에서 사이트 정상 표시 |
  | 사이트맵 | `/sitemap.xml` 존재 |
  | robots.txt | `/robots.txt` 존재 |

### 8.2 AdSense 신청

- [ ] **Step 1: AdSense 가입**

  1. https://adsense.google.com 접속
  2. **시작하기** 클릭
  3. Google 계정으로 로그인
  4. 사이트 URL: `https://pixelforge.xyz`
  5. 국가 선택, 약관 동의

- [ ] **Step 2: 사이트 소유 확인**

  AdSense에서 제공하는 확인 코드를 `packages/web/src/app.html`의 `<head>` 안에 삽입:

  ```html
  <!-- Google AdSense -->
  <script async src="https://pagead2.googlesyndication.com/pagead/js/adsbygoogle.js?client=ca-pub-XXXXXXXXXXXXXXXX"
       crossorigin="anonymous"></script>
  ```

  ```bash
  git add packages/web/src/app.html
  git commit -m "feat: add AdSense verification code"
  git push
  ```

  배포 완료 후 AdSense 대시보드에서 **확인 요청** 클릭.

- [ ] **Step 3: 승인 대기**

  - 보통 1~2주, 최대 4주 소요
  - 거절 시 사유를 확인하고 개선 후 재신청 (재신청은 즉시 가능)

### 8.3 AdSense 승인 후 광고 삽입

- [ ] **Step 1: 광고 단위 생성**

  1. AdSense 대시보드 → **광고** → **광고 단위 기준** → **새 광고 단위**
  2. **디스플레이 광고** 선택
  3. 이름: `pixelforge-footer` (또는 원하는 이름)
  4. 크기: **반응형** 선택
  5. **만들기** → 코드 복사

- [ ] **Step 2: AdSlot 컴포넌트에 적용**

  `packages/web/src/routes/+layout.svelte`에서 AdSlot props 업데이트:

  ```svelte
  <AdSlot position="footer" adClient="ca-pub-XXXXXXXXXXXXXXXX" adSlot="XXXXXXXXXX" />
  ```

  ```bash
  git add packages/web/src/routes/+layout.svelte
  git commit -m "feat: activate AdSense ads with live credentials"
  git push
  ```

---

## Task 9: SEO + 트래픽 확보 기본 설정

- [ ] **Step 1: Google Search Console 등록**

  1. https://search.google.com/search-console 접속
  2. **속성 추가** → **URL 접두사** → `https://pixelforge.xyz`
  3. Cloudflare DNS를 통해 소유 확인 (TXT 레코드 추가):
     - Cloudflare 대시보드 → DNS → **Add record**
     - Type: `TXT`, Name: `@`, Content: Google이 제공한 인증 문자열
  4. Search Console에서 **확인** 클릭

- [ ] **Step 2: 사이트맵 제출**

  1. Search Console → **Sitemaps**
  2. URL: `https://pixelforge.xyz/sitemap.xml`
  3. **제출** 클릭

- [ ] **Step 3: 도메인 URL 업데이트**

  사이트맵과 SEO 태그에 실제 도메인 반영:

  `packages/web/static/sitemap.xml` — 모든 `<loc>` 태그에 실제 도메인 추가:
  ```xml
  <loc>https://pixelforge.xyz/</loc>
  ```

  `packages/web/static/robots.txt`:
  ```
  Sitemap: https://pixelforge.xyz/sitemap.xml
  ```

  `packages/web/src/app.html` — canonical과 og:url 추가:
  ```html
  <link rel="canonical" href="https://pixelforge.xyz" />
  <meta property="og:url" content="https://pixelforge.xyz" />
  ```

  ```bash
  git add packages/web/static/sitemap.xml packages/web/static/robots.txt packages/web/src/app.html
  git commit -m "feat: update SEO tags with production domain"
  git push
  ```

---

## 전체 타임라인 요약

```
━━━ Day 1 ━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━
✅ Task 1: 도메인 구매 ($0.99~$2.04)
✅ Task 2: Cloudflare 계정 + 도메인 연결
✅ Task 3: Cloudflare Pages 프로젝트 생성
✅ Task 4: R2 버킷 생성 + 에셋 업로드
✅ Task 5: API 토큰 생성
✅ Task 6: GitHub Secrets 설정
✅ Task 7.1: Adsterra 등록 (24시간 내 승인)
✅ Task 7.2: 쿠팡 파트너스 가입
✅ Task 7.3: Ko-fi 설정
✅ Task 9: Google Search Console 등록

━━━ Week 1~3 ━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━
📝 블로그 콘텐츠 20개+ 작성
📝 Adsterra 광고 코드 삽입
📝 쿠팡 파트너스 링크 포함 게시물 작성

━━━ Month 3~6 ━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━
🕐 도메인 숙성 대기
📈 트래픽 모니터링 (Search Console)
📝 콘텐츠 지속 추가

━━━ Month 4+ ━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━
✅ Task 8: Google AdSense 신청
💰 승인 후 광고 활성화
```

---

## 문제 해결

### 빌드 실패

```bash
# GitHub Actions에서 빌드 실패 시
# 1. Actions 탭에서 에러 로그 확인
# 2. 로컬에서 동일하게 테스트:
pnpm install --frozen-lockfile
pnpm build
```

### R2 업로드 실패

```bash
# 토큰 권한 확인
curl -X GET "https://api.cloudflare.com/client/v4/user/tokens/verify" \
  -H "Authorization: Bearer $CLOUDFLARE_API_TOKEN"

# R2 버킷 존재 확인
npx wrangler r2 bucket list
```

### 커스텀 도메인 접속 불가

1. Cloudflare DNS에서 해당 도메인의 CNAME 레코드 확인
2. SSL/TLS 모드가 **Full (strict)** 또는 **Full**인지 확인
3. 네임서버 전파 대기 (최대 24시간)
4. `dig pixelforge.xyz +short` 으로 DNS 확인

### AdSense 거절

흔한 거절 사유와 대응:

| 사유 | 대응 |
|------|------|
| 콘텐츠 부족 | 블로그 글 20개+ 추가 (800자+ 오리지널) |
| 가치 없는 콘텐츠 | 에셋 가이드, 튜토리얼 등 실용적 내용 추가 |
| 사이트 탐색 불가 | 모든 페이지 링크 확인, 404 제거 |
| 정책 위반 | Privacy Policy 보강, 성인/폭력 에셋 필터링 |

거절 후 즉시 재신청 가능. 개선 후 재신청 추천.
