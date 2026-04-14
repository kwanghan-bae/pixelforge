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

  // Packs page
  'packs.title': '에셋 팩',
  'packs.comingSoon': '큐레이션된 팩이 곧 제공될 예정입니다. 메인 페이지에서 개별 에셋을 탐색하세요.',
  'packs.backToGallery': '← 갤러리로 돌아가기',
};

export default ko;
