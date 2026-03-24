import { describe, it, expect, vi, beforeEach } from 'vitest';
import { App } from '../src/main.js';

// 1. AssetRenderer 모의 클래스
vi.mock('../src/core/AssetRenderer.js', () => {
    return {
        AssetRenderer: class {
            constructor() {
                this.canvas = { 
                    width: 32, height: 32, 
                    getContext: vi.fn().mockReturnValue({
                        clearRect: vi.fn(), fillRect: vi.fn(), save: vi.fn(), restore: vi.fn(),
                        beginPath: vi.fn(), moveTo: vi.fn(), lineTo: vi.fn(), closePath: vi.fn(),
                        stroke: vi.fn(), fill: vi.fn(), clip: vi.fn(),
                        getImageData: vi.fn().mockReturnValue({ data: new Uint8ClampedArray(4096) }),
                        putImageData: vi.fn()
                    }) 
                };
                this.ctx = this.canvas.getContext('2d');
                this.width = 32;
                this.height = 32;
                this.setSize = vi.fn();
                this.clear = vi.fn();
                this.drawPixel = vi.fn();
                this.getImageData = vi.fn().mockReturnValue({ data: new Uint8ClampedArray(4096) });
                this.putImageData = vi.fn();
                this.getExportDataURL = vi.fn().mockReturnValue('data:image/png;base64,');
            }
        }
    };
});

// 2. PaletteManager 모의 클래스
vi.mock('../src/core/PaletteManager.js', () => {
    return {
        PaletteManager: class {
            constructor() {
                this.registerPreset = vi.fn();
                this.setPalette = vi.fn();
                this.getPalette = vi.fn().mockReturnValue(['#000000', '#FFFFFF']);
                this.subscribe = vi.fn();
                this.notify = vi.fn();
            }
        }
    };
});

// 3. NatureGenerator 모의 클래스
vi.mock('../src/generators/NatureGenerator.js', () => {
    return {
        NatureGenerator: class {
            static meta = { id: 'gen_nature', name: 'generators.nature', category: 'NATURE', icon: '🌲' };
            constructor() {
                this.params = { seed: { value: 1 } };
                this.width = 32;
                this.height = 32;
                this.generate = vi.fn();
                this.getName = vi.fn().mockReturnValue('generators.nature');
            }
        }
    };
});

// 4. MaskManager 모의 객체
vi.mock('../src/core/MaskManager.js', () => {
    const mockInstance = {
        loadAll: vi.fn().mockResolvedValue(),
        loadMask: vi.fn().mockResolvedValue({}),
        register: vi.fn(),
        query: vi.fn().mockReturnValue([]),
        getRandom: vi.fn().mockReturnValue({})
    };
    return { 
        MaskManager: vi.fn().mockImplementation(() => mockInstance),
        maskManager: mockInstance
    };
});

// 5. LocaleManager 모의 객체
vi.mock('../src/core/LocaleManager.js', () => {
    return {
        i18n: {
            subscribe: vi.fn(),
            t: vi.fn().mockImplementation((key) => key),
            toggle: vi.fn()
        }
    };
});

describe('App - Render Cache', () => {
    let app;
    let mockRenderer;

    beforeEach(async () => {
        vi.clearAllMocks();
        
        // App 생성 시 내부에서 new PaletteManager() 등이 정상 호출되어야 함
        app = new App();
        
        // 테스트 용이성을 위해 인스턴스를 직접 주입/교체
        const { AssetRenderer } = await import('../src/core/AssetRenderer.js');
        mockRenderer = new AssetRenderer();
        app.renderer = mockRenderer;
    });

    it('초기화 시 renderCache가 Map이어야 함', () => {
        expect(app.renderCache instanceof Map).toBe(true);
    });

    it('캐시 키를 올바르게 생성해야 함', () => {
        app.currentGen = {
            constructor: { name: 'NatureGenerator' },
            params: { seed: { value: 1 } },
            width: 32,
            height: 32
        };
        app.viewMode = 'SIDE';

        const cacheKey = app._getCacheKey();
        
        expect(cacheKey).toContain('NatureGenerator');
        expect(cacheKey).toContain('seed');
        expect(cacheKey).toContain('SIDE');
    });

    it('같은 파라미터로 render 호출 시 캐시를 사용해야 함', () => {
        app.currentGen = {
            constructor: { name: 'TestGenerator' },
            params: { seed: { value: 1 } },
            width: 32,
            height: 32,
            generate: vi.fn()
        };
        app.viewMode = 'SIDE';

        app.render();
        const firstCallCount = mockRenderer.putImageData.mock.calls.length;

        app.render();
        const secondCallCount = mockRenderer.putImageData.mock.calls.length;

        expect(secondCallCount).toBe(firstCallCount);
    });

    it('캐시 크기가 최대 50개로 제한되어야 함', () => {
        app.renderCache.clear();

        for (let i = 0; i < 60; i++) {
            app.renderCache.set(`key${i}`, {});
        }

        expect(app.renderCache.size).toBe(60);

        app._enforceCacheLimit();

        expect(app.renderCache.size).toBe(50);
    });
});
