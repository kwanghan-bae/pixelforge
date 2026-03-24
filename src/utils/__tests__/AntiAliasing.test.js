/**
 * AntiAliasing 테스트
 * TDD Red 단계: 실패하는 테스트 작성
 */

import { AntiAliasing } from '../AntiAliasing.js';

describe('AntiAliasing', () => {
    describe('blendColors', () => {
        test('두 색상의 중간 톤을 생성해야 함 (50% 비율)', () => {
            // 검정(#000000)과 흰색(#ffffff)의 중간은 회색(#808080)
            const result = AntiAliasing.blendColors('#000000', '#ffffff', 0.5);
            expect(result).toBe('#808080');
        });

        test('0% 비율일 때 첫 번째 색상 반환', () => {
            const result = AntiAliasing.blendColors('#000000', '#ffffff', 0.0);
            expect(result).toBe('#000000');
        });

        test('100% 비율일 때 두 번째 색상 반환', () => {
            const result = AntiAliasing.blendColors('#000000', '#ffffff', 1.0);
            expect(result).toBe('#ffffff');
        });

        test('다른 색상 블렌딩 테스트 (#FF0000 + #0000FF = #800080)', () => {
            const result = AntiAliasing.blendColors('#FF0000', '#0000FF', 0.5);
            expect(result).toBe('#800080');
        });

        test('소수점 비율 처리 테스트', () => {
            const result = AntiAliasing.blendColors('#000000', '#ffffff', 0.25);
            expect(result).toBe('#404040');
        });
    });

    describe('hexToRgb', () => {
        test('HEX를 RGB 객체로 변환', () => {
            const result = AntiAliasing.hexToRgb('#FF0000');
            expect(result).toEqual({ r: 255, g: 0, b: 0 });
        });

        test('소문자 HEX도 처리 가능', () => {
            const result = AntiAliasing.hexToRgb('#ff0000');
            expect(result).toEqual({ r: 255, g: 0, b: 0 });
        });

        test('# 없는 HEX도 처리 가능', () => {
            const result = AntiAliasing.hexToRgb('FF0000');
            expect(result).toEqual({ r: 255, g: 0, b: 0 });
        });
    });

    describe('rgbToHex', () => {
        test('RGB를 HEX로 변환', () => {
            const result = AntiAliasing.rgbToHex(255, 0, 0);
            expect(result).toBe('#ff0000');
        });

        test('0~255 범위의 모든 값 처리', () => {
            expect(AntiAliasing.rgbToHex(0, 0, 0)).toBe('#000000');
            expect(AntiAliasing.rgbToHex(255, 255, 255)).toBe('#ffffff');
            expect(AntiAliasing.rgbToHex(128, 128, 128)).toBe('#808080');
        });
    });
});
