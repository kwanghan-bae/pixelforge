import { describe, it, expect } from 'vitest';
import { i18n } from '../src/core/LocaleManager.js';

describe('LocaleManager (i18n)', () => {
    it('should translate keys correctly', () => {
        // Force English for predictable test
        i18n.lang = 'en';
        expect(i18n.t('ui.title')).toBe('AssetGenerator');
        expect(i18n.t('generators.vfx')).toBe('VFX (Special Effects)');
    });

    it('should toggle languages', () => {
        const startLang = i18n.lang;
        const newLang = i18n.toggle();
        expect(newLang).not.toBe(startLang);
        
        // Check if Korean title appears
        if (newLang === 'ko') {
            expect(i18n.t('ui.title')).toBe('에셋 생성기');
        } else {
            expect(i18n.t('ui.title')).toBe('AssetGenerator');
        }
    });

    it('should handle nested keys', () => {
        expect(i18n.t('params.seed')).toBeDefined();
    });

    it('should return the key itself if not found', () => {
        expect(i18n.t('non.existent.key')).toBe('non.existent.key');
    });
});
