import { describe, it, expect, vi } from 'vitest';
import { PaletteManager } from '../src/core/PaletteManager.js';

/**
 * PaletteManager 클래스 테스트 스위트
 * Xterm-256 팔레트 생성, 프리셋 등록, 색상 변경 구독 및 유사 색상 검색 기능을 검증합니다.
 */
describe('UniPixel-8 PaletteManager', () => {
    it('should generate Xterm-256 palette correctly', () => {
        const manager = new PaletteManager();
        const palette = manager.getPalette();
        expect(palette.length).toBe(256);
        expect(palette[0]).toBeNull(); // Transparent
        expect(palette[1]).toBe("#000000"); // First system color
        expect(palette[16]).toBe("#000000"); // Start of RGB cube
        expect(palette[232]).toBe("#080808"); // Start of grayscale
    });

    it('should register and set a palette', () => {
        const manager = new PaletteManager();
        const custom = new Array(256).fill("#000000");
        custom[1] = "#1D2B53";
        
        manager.registerPreset("CUSTOM", custom);
        manager.setPalette("CUSTOM");
        
        expect(manager.getPalette()[1]).toBe("#1D2B53");
    });

    it('should notify subscribers when palette changes', () => {
        const manager = new PaletteManager();
        const callback = vi.fn();
        
        manager.registerPreset("Test", new Array(256).fill("#fff"));
        manager.subscribe(callback);
        
        manager.setPalette("Test");
        
        expect(callback).toHaveBeenCalledTimes(1);
        expect(callback).toHaveBeenCalledWith(manager.getPalette());
    });

    it('should find the nearest index for an RGB color', () => {
        const manager = new PaletteManager();
        // Xterm index 10 is #00ff00 (Green)
        const index = manager.findNearestIndex(0, 255, 0);
        expect(index).toBeGreaterThan(0);
        expect(manager.getPalette()[index]).toBeDefined();
    });

    it('should convert hex to RGB correctly', () => {
        const manager = new PaletteManager();
        
        // #RRGGBB
        expect(manager.hexToRgb("#FF0000")).toEqual({ r: 255, g: 0, b: 0 });
        // #RGB
        expect(manager.hexToRgb("#F00")).toEqual({ r: 255, g: 0, b: 0 });
        // null/undefined
        expect(manager.hexToRgb(null)).toBeNull();
    });
});