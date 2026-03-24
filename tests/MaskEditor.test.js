import { describe, it, expect, vi, beforeEach, afterEach } from 'vitest';
import { MaskEditor } from '../src/core/MaskEditor.js';

describe('MaskEditor', () => {
    let editor;
    let mockContainer;

    beforeEach(() => {
        mockContainer = {
            style: {},
            appendChild: vi.fn(),
            innerHTML: '',
            children: [],
        };
        document.getElementById = vi.fn().mockReturnValue(mockContainer);
        vi.useFakeTimers();
        editor = new MaskEditor('mock-container');
    });

    afterEach(() => {
        vi.restoreAllMocks();
    });

    it('초기화 시 grid 템플릿 설정이 되어야 함', () => {
        editor.render();
        expect(editor.container.style.display).toBe('grid');
        expect(editor.container.style.gridTemplateColumns).toBe('repeat(32, 20px)');
    });

    it('두 번째 render() 호출 시 DOM 요소를 재생성하지 않아야 함', () => {
        editor.render();
        vi.runAllTimers();
        const initialAppendCalls = mockContainer.appendChild.mock.calls.length;
        editor.render();
        vi.runAllTimers();
        expect(mockContainer.appendChild.mock.calls.length).toBe(initialAppendCalls);
    });

    it('데이터 변경 시 변경된 셀만 업데이트해야 함', () => {
        editor.setData('FF'.repeat(32 * 32), 32, 32);
        const firstCell = editor.cells[0];
        const originalBackgroundColor = firstCell.style.backgroundColor;

        editor.updateData(0, 'AA');

        expect(firstCell.style.backgroundColor).not.toBe(originalBackgroundColor);
        expect(firstCell.value).toBe('AA');
    });

    it('유효하지 않은 hex 값은 무시해야 함', () => {
        editor.setData('FF'.repeat(32 * 32), 32, 32);
        const firstCell = editor.cells[0];
        const originalValue = firstCell.value;

        editor._handleCellInput(0, 'ZZ');

        expect(firstCell.value).toBe(originalValue);
    });

    it('팔레트가 변경되면 셀 색상이 업데이트되어야 함', () => {
        editor.setData('01'.repeat(32 * 32), 32, 32);
        editor.setPalette(['#000000', '#FFFFFF']);
        vi.runAllTimers();

        const firstCell = editor.cells[0];
        const originalBackgroundColor = firstCell.style.backgroundColor;

        editor.setPalette(['#000000', '#FF0000', '#00FF00']);
        editor.render();
        vi.runAllTimers();

        expect(firstCell.style.backgroundColor).not.toBe(originalBackgroundColor);
    });

    it('onUpdate 콜백이 데이터 변경 시 호출되어야 함', () => {
        const updateCallback = vi.fn();
        editor.onUpdate = updateCallback;

        editor.updateData(0, 'AA');

        expect(updateCallback).toHaveBeenCalledWith(expect.stringContaining('AA'));
    });
});
