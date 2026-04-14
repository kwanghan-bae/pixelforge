// packages/web/src/lib/i18n/index.ts
import { browser } from '$app/environment';
import en from './en.js';
import ko from './ko.js';

export type Locale = 'ko' | 'en';

const translations: Record<Locale, Record<string, string>> = { en, ko };

function detectLocale(): Locale {
  if (!browser) return 'ko';
  const stored = localStorage.getItem('locale');
  if (stored === 'ko' || stored === 'en') return stored;
  const lang = navigator.language?.slice(0, 2);
  return lang === 'en' ? 'en' : 'ko';
}

// Svelte 5 rune-based reactive locale state
let _locale = $state<Locale>('ko');

// Initialise on first import (browser only)
if (browser) {
  _locale = detectLocale();
}

export const locale = {
  get current(): Locale { return _locale; },
  set(value: Locale) {
    _locale = value;
    if (browser) localStorage.setItem('locale', value);
  },
  toggle() {
    this.set(_locale === 'ko' ? 'en' : 'ko');
  },
};

/**
 * Look up a translation key and substitute positional placeholders {0}, {1}, …
 * This function reads _locale reactively — when locale changes, derived values
 * that call t() will automatically update.
 */
export function t(key: string, ...args: (string | number)[]): string {
  const dict = translations[_locale] as Record<string, string>;
  let str = dict[key] ?? (translations['en'] as Record<string, string>)[key] ?? key;
  for (let i = 0; i < args.length; i++) {
    str = str.replaceAll(`{${i}}`, String(args[i]));
  }
  return str;
}
