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
  'about.whatIs': 'What is PixelForge?',
  'about.whatIsDesc': 'PixelForge is a free, open-source platform that helps indie game developers find high-quality 2D game assets. We automatically collect assets released under Creative Commons licenses (CC0, CC-BY, CC-BY-SA) from trusted sources across the internet, organize them by category, and make them easy to browse and download.',
  'about.mission': 'Our Mission',
  'about.missionDesc': 'Finding free game assets shouldn\'t be hard. We believe every indie developer deserves access to quality art assets, regardless of budget. PixelForge brings together thousands of sprites, tilesets, icons, and more — all with clear licensing information and proper attribution to original creators.',
  'about.howItWorks': 'How It Works',
  'about.howItWorksDesc': 'Our automated pipeline collects assets from trusted sources, processes spritesheets to extract individual sprites with transparent backgrounds, and organizes everything into an easy-to-browse gallery. Every asset includes full attribution information and license details.',
  'about.extraction': 'Automatic Sprite Extraction',
  'about.extractionDesc': 'Many game assets come as spritesheets — large images containing multiple sprites arranged in a grid or scattered across the image. PixelForge automatically detects backgrounds, identifies individual sprites using connected component analysis, and extracts them with transparent backgrounds — ready to drop into your game engine.',
  'about.sourcesTitle': 'Where Assets Come From',
  'about.sourceOGA': 'OpenGameArt.org — The largest open game art community with thousands of CC0 and CC-BY assets',
  'about.sourceKenney': 'Kenney.nl — Over 40,000 game assets, all released under CC0',
  'about.sourceGameIcons': 'game-icons.net — 4,000+ game icons under CC-BY 3.0',
  'about.forArtists': 'For Artists',
  'about.forArtistsDesc': 'If you\'re an artist who creates free game assets, we\'d love to feature your work. Submit a link to your assets through our GitHub repository and we\'ll include them with full credit. If you find your work on PixelForge and want it removed, please see our DMCA page.',
  'about.techStack': 'Built With',
  'about.techStackDesc': 'SvelteKit 5, TypeScript, sharp for image processing, Cloudflare Pages for hosting. The entire project is open-source.',

  // Packs page
  'packs.title': 'Asset Packs',
  'packs.comingSoon': 'Curated packs coming soon. Browse individual assets on the main page.',
  'packs.backToGallery': '← Back to Gallery',

  // Donate
  'donate.support': 'Support PixelForge',

  // Footer
  'footer.brand': 'PixelForge',
  'footer.tagline': 'Free 2D Game Assets for Indie Developers',
  'footer.copyright': 'Assets are licensed under their respective creators\u2019 licenses (CC0/CC-BY/CC-BY-SA).',
  'footer.licenseGuide': 'License Guide',
  'footer.contact': 'Contact',
  'footer.privacy': 'Privacy Policy',
  'footer.terms': 'Terms',
  'footer.dmca': 'DMCA',

  // Privacy page
  'privacy.title': 'Privacy Policy',
  'privacy.updated': 'Last updated: April 2026',
  'privacy.infoCollect': 'Information We Collect',
  'privacy.infoCollectDesc': 'PixelForge does not collect any personal information from visitors. We do not require registration, login, or any form of account creation to browse or download assets.',
  'privacy.cookies': 'Cookies',
  'privacy.cookiesDesc': 'We use cookies solely for the purpose of displaying advertisements through third-party ad networks (Google AdSense, Adsterra). These cookies are set by the ad providers, not by PixelForge directly. You can opt out of personalised ads via your browser settings or visiting the ad network\u2019s opt-out page.',
  'privacy.analytics': 'Analytics',
  'privacy.analyticsDesc': 'We may use privacy-respecting analytics (such as page view counters) to understand overall traffic. No personally identifiable information is collected. Aggregate statistics are used solely to improve the service.',
  'privacy.affiliate': 'Affiliate Links',
  'privacy.affiliateDesc': 'Some pages may contain affiliate links (e.g., Coupang Partners). Clicking these links may result in a commission being paid to PixelForge at no additional cost to you. Affiliate cookies are set by the respective affiliate programs.',
  'privacy.noCollect': 'We Do Not Collect',
  'privacy.noCollectItems.0': 'Your name, email address, or any contact information',
  'privacy.noCollectItems.1': 'IP addresses stored beyond transient server logs',
  'privacy.noCollectItems.2': 'Any data that identifies you as an individual',
  'privacy.thirdParty': 'Third-Party Services',
  'privacy.thirdPartyDesc': 'Third-party services embedded on this site (ad networks, CDNs) have their own privacy policies. We encourage you to review the privacy policies of Google, Adsterra, and Coupang Partners for details on how they handle data.',
  'privacy.contactInfo': 'Contact',
  'privacy.contactDesc': 'If you have questions about this privacy policy, please open an issue on our GitHub repository.',

  // Terms page
  'terms.title': 'Terms of Use',
  'terms.aboutService': 'About This Service',
  'terms.aboutDesc': 'PixelForge is a free asset discovery service that indexes and links to openly licensed 2D game assets. We do not host the original asset files; we provide links to original sources and, where permitted, cached previews.',
  'terms.assetLicenses': 'Asset Licenses',
  'terms.assetLicensesDesc': 'Each asset displayed on PixelForge is governed by the license chosen by its original creator. The three license types used are:',
  'terms.cc0Desc': 'CC0 \u2014 Public Domain Dedication. No rights reserved. You may use, modify, and distribute without restriction or attribution.',
  'terms.ccbyDesc': 'CC-BY \u2014 Attribution Required. You may use and modify the asset, but must credit the original creator.',
  'terms.ccbysaDesc': 'CC-BY-SA \u2014 Attribution + Share-Alike. You must credit the creator and distribute derivative works under the same license.',
  'terms.noWarranty': 'No Warranty',
  'terms.noWarrantyDesc': 'PixelForge is provided \u201cas-is\u201d without any warranties, express or implied. We do not guarantee the accuracy of license metadata, the availability of linked sources, or fitness for any particular purpose. Use of assets is at your own risk.',
  'terms.userResponsibilities': 'User Responsibilities',
  'terms.responsibility1': 'Verify the license of any asset before using it in your project.',
  'terms.responsibility2': 'Provide proper attribution for CC-BY and CC-BY-SA assets as required.',
  'terms.responsibility3': 'Do not use PixelForge to infringe copyright or distribute assets in violation of their license terms.',
  'terms.copyrightClaims': 'Copyright Claims',
  'terms.copyrightClaimsDesc': 'If you believe content on PixelForge infringes your copyright, please review our DMCA policy and submit a takedown request.',

  // Contact page
  'contact.title': 'Contact',
  'contact.general': 'General Inquiries',
  'contact.generalDesc': 'For general questions, feature requests, or bug reports, please open an issue on our GitHub repository. This is the fastest way to get a response.',
  'contact.githubIssues': 'Open a GitHub Issue',
  'contact.copyright': 'Copyright & DMCA',
  'contact.copyrightDesc': 'If you believe content on PixelForge infringes your copyright, please review our DMCA page for instructions on filing a formal takedown request.',
  'contact.submission': 'Asset Submissions',
  'contact.submissionDesc': 'Want to suggest a free asset pack for inclusion? Open a GitHub issue with the link and license details. We review community submissions regularly.',
  'contact.advertising': 'Advertising',
  'contact.advertisingDesc': 'For advertising inquiries, please open a GitHub issue with the subject \u201cAdvertising Inquiry\u201d and we will respond as soon as possible.',

  // DMCA page
  'dmca.title': 'DMCA Takedown Policy',
  'dmca.updated': 'Last updated: April 2026',
  'dmca.aboutContent': 'About Our Content',
  'dmca.aboutDesc': 'PixelForge indexes freely licensed 2D game assets and provides links to original sources. We respect intellectual property rights and will respond promptly to valid DMCA takedown notices.',
  'dmca.infringement': 'Reporting Infringement',
  'dmca.infringementDesc': 'If you are a copyright holder and believe that content on PixelForge infringes your copyright, you may submit a DMCA takedown request by opening a GitHub issue or contacting us directly.',
  'dmca.howToFile': 'How to File a Takedown Request',
  'dmca.howToFileDesc': 'Your takedown request must include all of the following:',
  'dmca.requirement1': 'Your full legal name and contact information (email address).',
  'dmca.requirement2': 'A description of the copyrighted work you claim has been infringed.',
  'dmca.requirement3': 'The specific URL(s) on PixelForge where the allegedly infringing content appears.',
  'dmca.requirement4': 'A statement that you have a good-faith belief that the use is not authorised by the copyright owner, its agent, or the law.',
  'dmca.requirement5': 'A statement, under penalty of perjury, that the information in your notice is accurate and that you are the copyright owner or authorised to act on their behalf.',
  'dmca.responseTime': 'Response Time',
  'dmca.responseDesc': 'We aim to respond to valid takedown requests within 48 hours. Upon receipt of a valid notice, we will remove or disable access to the allegedly infringing content while we investigate.',

  // License Guide page
  'license.title': 'License Guide',
  'license.subtitle': 'Understanding the open licenses used by assets on PixelForge',
  'license.cc0Title': 'CC0 \u2014 Public Domain',
  'license.cc0Can': 'Use commercially, modify, distribute, no attribution needed.',
  'license.cc0Must': 'Nothing required.',
  'license.cc0Example': 'No attribution needed \u2014 just use it.',
  'license.ccbyTitle': 'CC-BY \u2014 Attribution',
  'license.ccbyCan': 'Use commercially, modify, distribute.',
  'license.ccbyMust': 'Credit the original creator.',
  'license.ccbyExample': 'Example credit: \u201cArt by Creator Name, licensed CC-BY 4.0\u201d',
  'license.ccbysaTitle': 'CC-BY-SA \u2014 Attribution + Share-Alike',
  'license.ccbysaCan': 'Use commercially, modify, distribute.',
  'license.ccbysaMust': 'Credit the creator and license derivatives under CC-BY-SA.',
  'license.ccbysaExample': 'Example credit: \u201cArt by Creator Name, licensed CC-BY-SA 4.0\u201d',
  'license.quickRef': 'Quick Reference',
  'license.commercial': 'Commercial Use',
  'license.attribution': 'Attribution',
  'license.shareAlike': 'Share-Alike',
  'license.yes': 'Yes',
  'license.no': 'No',
  'license.required': 'Required',
  'license.notRequired': 'Not Required',
  'license.copyFeature': 'Copy Attribution Button',
  'license.copyFeatureDesc': 'Every CC-BY and CC-BY-SA asset card on PixelForge has a \u201cCopy Attribution\u201d button that generates a ready-to-use credit string. Click it to copy the correct attribution text to your clipboard.',
};

export type TranslationKeys = keyof typeof en;
export default en;
