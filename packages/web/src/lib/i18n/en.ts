// packages/web/src/lib/i18n/en.ts
const en: Record<string, string> = {
  // Navigation
  'nav.explore': 'Explore',
  'nav.packs': 'Packs',
  'nav.about': 'About',

  // Filter types
  'filter.characters': 'Characters',
  'filter.tilesets': 'Tilesets',
  'filter.objects': 'Objects',
  'filter.ui': 'UI',
  'filter.icons': 'Icons',
  'filter.backgrounds': 'Backgrounds',
  'filter.effects': 'Effects',
  'filter.fonts': 'Fonts',

  // AssetGrid
  'grid.showing': 'Showing {0} of {1} packs',
  'grid.empty': 'no packs collected yet. Run',
  'grid.loading': 'Loading...',
  'grid.loadMore': 'Load More (+30)',

  // AssetCard
  'card.files': '{0} files',

  // SubFilters
  'subfilter.tags': 'Tags:',

  // PackDetail
  'pack.viewSource': 'View source',
  'pack.collected': 'Collected {0}',
  'pack.files': '{0} files',
  'pack.copied': 'Copied!',
  'pack.copyAttribution': 'Copy Attribution',
  'pack.close': 'Close',
  'pack.clickFullSize': 'Click to open full size',
  'pack.extractedSprites': 'Extracted Sprites ({0})',
  'pack.spritesHint': 'Individual sprites auto-extracted with transparent backgrounds. Ready to use.',
  'pack.downloadZip': 'Download All as ZIP',

  // CommandPalette
  'cmd.placeholder': 'Search assets, types, tags...',
  'cmd.results': 'Search "{0}" — {1} results',
  'cmd.noResults': 'No results for "{0}"',

  // About page
  'about.title': 'About PixelForge',
  'about.description': 'PixelForge collects free 2D game assets from across the internet and makes them easy to browse and download. All assets are sourced from CC0 (public domain) or CC-BY (attribution required) licensed creators.',
  'about.sources': 'Sources',
  'about.licenses': 'Licenses',
  'about.license.cc0': 'Free to use, no attribution required.',
  'about.license.ccby': 'Free to use, credit the author (shown on each asset card).',

  // Packs page
  'packs.title': 'Asset Packs',
  'packs.comingSoon': 'Curated packs coming soon. Browse individual assets on the main page.',
  'packs.backToGallery': '← Back to Gallery',
};

export type TranslationKeys = keyof typeof en;
export default en;
