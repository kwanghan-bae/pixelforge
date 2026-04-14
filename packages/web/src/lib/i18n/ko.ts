// packages/web/src/lib/i18n/ko.ts
import type { TranslationKeys } from './en.js';

const ko: Record<TranslationKeys, string> = {
  // Navigation
  'nav.explore': '탐색',
  'nav.packs': '팩',
  'nav.about': '소개',

  // Filter types
  'filter.characters': '캐릭터',
  'filter.tilesets': '타일셋',
  'filter.objects': '오브젝트',
  'filter.ui': 'UI',
  'filter.icons': '아이콘',
  'filter.backgrounds': '배경',
  'filter.effects': '이펙트',
  'filter.fonts': '폰트',

  // AssetGrid
  'grid.showing': '{1}개 중 {0}개 표시',
  'grid.empty': '수집된 팩이 없습니다. 실행하세요',
  'grid.loading': '불러오는 중...',
  'grid.loadMore': '더 보기 (+30)',

  // AssetCard
  'card.files': '{0}개 파일',

  // SubFilters
  'subfilter.tags': '태그:',

  // PackDetail
  'pack.viewSource': '원본 보기',
  'pack.collected': '{0} 수집',
  'pack.files': '{0}개 파일',
  'pack.copied': '복사됨!',
  'pack.copyAttribution': '저작권 복사',
  'pack.close': '닫기',
  'pack.clickFullSize': '클릭하여 전체 크기로 보기',
  'pack.extractedSprites': '추출된 스프라이트 ({0})',
  'pack.spritesHint': '투명 배경으로 자동 추출된 개별 스프라이트. 바로 사용 가능합니다.',
  'pack.downloadZip': 'ZIP으로 전체 다운로드',

  // CommandPalette
  'cmd.placeholder': '에셋, 유형, 태그 검색...',
  'cmd.results': '"{0}" 검색 — {1}개 결과',
  'cmd.noResults': '"{0}"에 대한 결과 없음',

  // About page
  'about.title': 'PixelForge 소개',
  'about.description': 'PixelForge는 인터넷 전역에서 무료 2D 게임 에셋을 수집하여 쉽게 탐색하고 다운로드할 수 있도록 합니다. 모든 에셋은 CC0(퍼블릭 도메인) 또는 CC-BY(출처 표기 필요) 라이선스 제작자로부터 수집됩니다.',
  'about.sources': '출처',
  'about.licenses': '라이선스',
  'about.license.cc0': '자유롭게 사용 가능, 출처 표기 불필요.',
  'about.license.ccby': '자유롭게 사용 가능, 저작자 표기 필요 (각 에셋 카드에 표시됨).',
  'about.whatIs': 'PixelForge란?',
  'about.whatIsDesc': 'PixelForge는 인디 게임 개발자가 고품질 2D 게임 에셋을 쉽게 찾을 수 있도록 돕는 무료 오픈소스 플랫폼입니다. 크리에이티브 커먼즈 라이선스(CC0, CC-BY, CC-BY-SA)로 공개된 에셋을 인터넷 전역의 신뢰할 수 있는 소스에서 자동으로 수집하고, 카테고리별로 정리하여 쉽게 탐색하고 다운로드할 수 있게 합니다.',
  'about.mission': '우리의 미션',
  'about.missionDesc': '무료 게임 에셋을 찾는 것이 어렵지 않아야 합니다. 모든 인디 개발자가 예산에 관계없이 양질의 아트 에셋에 접근할 수 있어야 한다고 믿습니다. PixelForge는 수천 개의 스프라이트, 타일셋, 아이콘 등을 한곳에 모아 — 명확한 라이선스 정보와 원작자에 대한 적절한 저작권 표시와 함께 제공합니다.',
  'about.howItWorks': '작동 방식',
  'about.howItWorksDesc': '자동화된 파이프라인이 신뢰할 수 있는 소스에서 에셋을 수집하고, 스프라이트시트를 처리하여 투명 배경의 개별 스프라이트를 추출하며, 모든 것을 탐색하기 쉬운 갤러리로 정리합니다. 모든 에셋에는 전체 저작자 정보와 라이선스 세부사항이 포함됩니다.',
  'about.extraction': '자동 스프라이트 추출',
  'about.extractionDesc': '많은 게임 에셋은 스프라이트시트로 제공됩니다 — 여러 스프라이트가 그리드 형태나 이미지 전체에 배치된 큰 이미지입니다. PixelForge는 자동으로 배경을 감지하고, 연결 요소 분석을 사용하여 개별 스프라이트를 식별한 후, 투명 배경으로 추출합니다 — 게임 엔진에 바로 사용할 수 있습니다.',
  'about.sourcesTitle': '에셋 출처',
  'about.sourceOGA': 'OpenGameArt.org — CC0 및 CC-BY 에셋이 수천 개 있는 최대 오픈 게임 아트 커뮤니티',
  'about.sourceKenney': 'Kenney.nl — 40,000개 이상의 게임 에셋, 모두 CC0으로 공개',
  'about.sourceGameIcons': 'game-icons.net — CC-BY 3.0 라이선스의 4,000개 이상 게임 아이콘',
  'about.forArtists': '아티스트를 위해',
  'about.forArtistsDesc': '무료 게임 에셋을 만드는 아티스트라면, 여러분의 작품을 소개하고 싶습니다. GitHub 저장소를 통해 에셋 링크를 제출해 주시면 완전한 크레딧과 함께 포함하겠습니다. PixelForge에서 본인의 작품을 발견했고 삭제를 원하시면 DMCA 페이지를 참조해 주세요.',
  'about.techStack': '기술 스택',
  'about.techStackDesc': 'SvelteKit 5, TypeScript, 이미지 처리를 위한 sharp, Cloudflare Pages 호스팅. 전체 프로젝트가 오픈소스입니다.',

  // Packs page
  'packs.title': '에셋 팩',
  'packs.comingSoon': '큐레이션된 팩이 곧 제공될 예정입니다. 메인 페이지에서 개별 에셋을 탐색하세요.',
  'packs.backToGallery': '← 갤러리로 돌아가기',

  // Donate
  'donate.support': 'PixelForge 후원하기',

  // Footer
  'footer.brand': 'PixelForge',
  'footer.tagline': '인디 게임 개발자를 위한 무료 2D 게임 에셋',
  'footer.copyright': '에셋은 각 제작자의 라이선스(CC0/CC-BY/CC-BY-SA)에 따릅니다.',
  'footer.licenseGuide': '라이선스 가이드',
  'footer.contact': '연락처',
  'footer.privacy': '개인정보처리방침',
  'footer.terms': '이용약관',
  'footer.dmca': 'DMCA',

  // Privacy page
  'privacy.title': '개인정보처리방침',
  'privacy.updated': '최종 업데이트: 2026년 4월',
  'privacy.infoCollect': '수집하는 정보',
  'privacy.infoCollectDesc': 'PixelForge는 방문자로부터 어떠한 개인 정보도 수집하지 않습니다. 에셋을 탐색하거나 다운로드하기 위해 회원가입, 로그인 또는 계정 생성이 필요하지 않습니다.',
  'privacy.cookies': '쿠키',
  'privacy.cookiesDesc': '쿠키는 오직 제3자 광고 네트워크(Google AdSense, Adsterra)를 통한 광고 표시 목적으로만 사용됩니다. 이 쿠키는 PixelForge가 아닌 광고 제공업체가 설정합니다. 브라우저 설정 또는 광고 네트워크의 옵트아웃 페이지를 통해 맞춤형 광고를 거부할 수 있습니다.',
  'privacy.analytics': '분석',
  'privacy.analyticsDesc': '전체 트래픽을 이해하기 위해 개인 정보를 보호하는 분석 도구(예: 페이지 조회 수 카운터)를 사용할 수 있습니다. 개인 식별 정보는 수집되지 않으며, 집계 통계는 서비스 개선에만 사용됩니다.',
  'privacy.affiliate': '제휴 링크',
  'privacy.affiliateDesc': '일부 페이지에는 제휴 링크(예: 쿠팡 파트너스)가 포함될 수 있습니다. 이 링크를 클릭하면 귀하에게 추가 비용 없이 PixelForge에 수수료가 지급될 수 있습니다. 제휴 쿠키는 각 제휴 프로그램에 의해 설정됩니다.',
  'privacy.noCollect': '수집하지 않는 정보',
  'privacy.noCollectItems.0': '이름, 이메일 주소 또는 기타 연락처 정보',
  'privacy.noCollectItems.1': '일시적인 서버 로그를 넘어서 저장되는 IP 주소',
  'privacy.noCollectItems.2': '개인을 식별할 수 있는 모든 데이터',
  'privacy.thirdParty': '제3자 서비스',
  'privacy.thirdPartyDesc': '이 사이트에 내장된 제3자 서비스(광고 네트워크, CDN)는 자체 개인정보처리방침을 가지고 있습니다. Google, Adsterra 및 쿠팡 파트너스의 개인정보처리방침을 검토하시기 바랍니다.',
  'privacy.contactInfo': '연락처',
  'privacy.contactDesc': '이 개인정보처리방침에 대한 문의 사항이 있으시면 GitHub 저장소에 이슈를 등록해 주세요.',

  // Terms page
  'terms.title': '이용약관',
  'terms.aboutService': '서비스 소개',
  'terms.aboutDesc': 'PixelForge는 공개 라이선스 2D 게임 에셋을 인덱싱하고 연결하는 무료 에셋 검색 서비스입니다. 원본 에셋 파일을 직접 호스팅하지 않으며, 원본 출처 링크와 허용 범위 내에서 캐시된 미리보기를 제공합니다.',
  'terms.assetLicenses': '에셋 라이선스',
  'terms.assetLicensesDesc': 'PixelForge에 표시된 각 에셋은 원본 제작자가 선택한 라이선스에 따릅니다. 사용되는 세 가지 라이선스 유형은 다음과 같습니다:',
  'terms.cc0Desc': 'CC0 — 퍼블릭 도메인. 모든 권리 포기. 제한이나 출처 표기 없이 사용, 수정, 배포가 가능합니다.',
  'terms.ccbyDesc': 'CC-BY — 출처 표기 필요. 에셋을 사용하고 수정할 수 있지만 원본 제작자를 표기해야 합니다.',
  'terms.ccbysaDesc': 'CC-BY-SA — 출처 표기 + 동일 조건 변경 허락. 제작자를 표기하고 동일한 라이선스로 파생 저작물을 배포해야 합니다.',
  'terms.noWarranty': '무보증',
  'terms.noWarrantyDesc': 'PixelForge는 명시적 또는 묵시적 보증 없이 "있는 그대로" 제공됩니다. 라이선스 메타데이터의 정확성, 링크된 소스의 가용성 또는 특정 목적에의 적합성을 보장하지 않습니다. 에셋 사용은 사용자의 책임 하에 이루어집니다.',
  'terms.userResponsibilities': '사용자 책임',
  'terms.responsibility1': '프로젝트에 사용하기 전에 에셋의 라이선스를 확인하세요.',
  'terms.responsibility2': 'CC-BY 및 CC-BY-SA 에셋에 대해 요구되는 적절한 출처 표기를 제공하세요.',
  'terms.responsibility3': 'PixelForge를 저작권 침해 또는 라이선스 조건 위반으로 에셋을 배포하는 데 사용하지 마세요.',
  'terms.copyrightClaims': '저작권 신고',
  'terms.copyrightClaimsDesc': 'PixelForge의 콘텐츠가 귀하의 저작권을 침해한다고 생각하시면 DMCA 정책을 검토하고 삭제 요청을 제출해 주세요.',

  // Contact page
  'contact.title': '연락처',
  'contact.general': '일반 문의',
  'contact.generalDesc': '일반 질문, 기능 요청 또는 버그 신고는 GitHub 저장소에 이슈를 등록해 주세요. 가장 빠르게 응답 받을 수 있는 방법입니다.',
  'contact.githubIssues': 'GitHub 이슈 등록',
  'contact.copyright': '저작권 및 DMCA',
  'contact.copyrightDesc': 'PixelForge의 콘텐츠가 귀하의 저작권을 침해한다고 생각하시면 공식 삭제 요청 방법에 대한 DMCA 페이지를 검토해 주세요.',
  'contact.submission': '에셋 제출',
  'contact.submissionDesc': '포함할 무료 에셋 팩을 제안하고 싶으신가요? 링크와 라이선스 세부 정보를 포함하여 GitHub 이슈를 등록해 주세요. 커뮤니티 제출물을 정기적으로 검토합니다.',
  'contact.advertising': '광고',
  'contact.advertisingDesc': '광고 문의는 제목에 "광고 문의"를 포함하여 GitHub 이슈를 등록해 주시면 최대한 빨리 답변드리겠습니다.',

  // DMCA page
  'dmca.title': 'DMCA 삭제 정책',
  'dmca.updated': '최종 업데이트: 2026년 4월',
  'dmca.aboutContent': '콘텐츠 소개',
  'dmca.aboutDesc': 'PixelForge는 자유롭게 라이선스된 2D 게임 에셋을 인덱싱하고 원본 소스 링크를 제공합니다. 지식재산권을 존중하며 유효한 DMCA 삭제 요청에 신속하게 대응합니다.',
  'dmca.infringement': '침해 신고',
  'dmca.infringementDesc': '저작권자이며 PixelForge의 콘텐츠가 귀하의 저작권을 침해한다고 생각하시면 GitHub 이슈를 등록하거나 직접 연락하여 DMCA 삭제 요청을 제출할 수 있습니다.',
  'dmca.howToFile': '삭제 요청 방법',
  'dmca.howToFileDesc': '삭제 요청에는 다음 사항이 모두 포함되어야 합니다:',
  'dmca.requirement1': '귀하의 전체 법적 이름 및 연락처 정보(이메일 주소).',
  'dmca.requirement2': '침해되었다고 주장하는 저작물에 대한 설명.',
  'dmca.requirement3': '침해 콘텐츠가 게시된 PixelForge의 특정 URL.',
  'dmca.requirement4': '해당 사용이 저작권자, 대리인 또는 법률에 의해 승인되지 않았다는 선의의 믿음 진술.',
  'dmca.requirement5': '위증 처벌을 감수하고 공지의 정보가 정확하며 귀하가 저작권자이거나 저작권자를 대신하여 행동할 권한이 있다는 진술.',
  'dmca.responseTime': '응답 시간',
  'dmca.responseDesc': '유효한 삭제 요청에 48시간 이내에 응답하는 것을 목표로 합니다. 유효한 공지를 받으면 조사하는 동안 침해 의혹 콘텐츠에 대한 접근을 제거하거나 비활성화합니다.',

  // License Guide page
  'license.title': '라이선스 가이드',
  'license.subtitle': 'PixelForge 에셋에 사용되는 공개 라이선스 이해하기',
  'license.cc0Title': 'CC0 — 퍼블릭 도메인',
  'license.cc0Can': '상업적 사용, 수정, 배포 가능. 출처 표기 불필요.',
  'license.cc0Must': '아무것도 필요하지 않습니다.',
  'license.cc0Example': '출처 표기 불필요 — 바로 사용하세요.',
  'license.ccbyTitle': 'CC-BY — 출처 표기',
  'license.ccbyCan': '상업적 사용, 수정, 배포 가능.',
  'license.ccbyMust': '원본 제작자를 표기해야 합니다.',
  'license.ccbyExample': '표기 예시: "아트: 제작자명, CC-BY 4.0 라이선스"',
  'license.ccbysaTitle': 'CC-BY-SA — 출처 표기 + 동일 조건 변경 허락',
  'license.ccbysaCan': '상업적 사용, 수정, 배포 가능.',
  'license.ccbysaMust': '제작자를 표기하고 파생 저작물을 CC-BY-SA로 배포해야 합니다.',
  'license.ccbysaExample': '표기 예시: "아트: 제작자명, CC-BY-SA 4.0 라이선스"',
  'license.quickRef': '빠른 참조',
  'license.commercial': '상업적 사용',
  'license.attribution': '출처 표기',
  'license.shareAlike': '동일 조건 변경 허락',
  'license.yes': '예',
  'license.no': '아니오',
  'license.required': '필요',
  'license.notRequired': '불필요',
  'license.copyFeature': '저작권 복사 버튼',
  'license.copyFeatureDesc': 'PixelForge의 모든 CC-BY 및 CC-BY-SA 에셋 카드에는 바로 사용 가능한 크레딧 문자열을 생성하는 "저작권 복사" 버튼이 있습니다. 클릭하면 올바른 출처 표기 텍스트가 클립보드에 복사됩니다.',
};

export default ko;
