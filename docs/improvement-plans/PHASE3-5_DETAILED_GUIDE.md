# Phase 3-5: 사용성, 최적화, 커뮤니티 통합 가이드

## 🎯 Phase 3: 사용성 극대화 (2~3개월)

### Task 3.1: 키보드 단축키 시스템

**웹 검색 전략**:
```
"javascript keyboard shortcut library" "mousetrap.js" "hotkeys-js"
"react keyboard event handling best practices"
```

**구현**:
```javascript
// src/utils/KeyboardShortcuts.js
import Mousetrap from 'mousetrap';

export class KeyboardShortcuts {
    static init(app) {
        // 재생성
        Mousetrap.bind('r', () => app.regenerate());
        
        // 전체 선택
        Mousetrap.bind('ctrl+a', (e) => {
            e.preventDefault();
            app.selectAll();
        });
        
        // 삭제
        Mousetrap.bind('del', () => app.deleteSelected());
        
        // 실행 취소/재실행
        Mousetrap.bind('ctrl+z', () => app.undo());
        Mousetrap.bind('ctrl+shift+z', () => app.redo());
        
        // 빠른 미리보기
        Mousetrap.bind('space', (e) => {
            e.preventDefault();
            app.quickPreview();
        });
        
        // 복제
        Mousetrap.bind('ctrl+d', () => app.duplicateSelected());
    }
}
```

### Task 3.2: 드래그앤드롭

**웹 검색**:
```
"html5 drag and drop api react" "file drop zone component"
```

**구현**:
```jsx
// src/components/DropZone.jsx
const DropZone = ({ onFileDrop }) => {
    const [isDragging, setIsDragging] = useState(false);
    
    const handleDrop = async (e) => {
        e.preventDefault();
        setIsDragging(false);
        
        const files = Array.from(e.dataTransfer.files);
        const imageFiles = files.filter(f => f.type.startsWith('image/'));
        
        for (const file of imageFiles) {
            const imageData = await loadImage File(file);
            const mask = await ImageToMaskConverter.convert(imageData);
            onFileDrop(mask);
        }
    };
    
    return (
        <div 
            className={`drop-zone ${isDragging ? 'dragging' : ''}`}
            onDragOver={e => { e.preventDefault(); setIsDragging(true); }}
            onDragLeave={() => setIsDragging(false)}
            onDrop={handleDrop}
        >
            {isDragging ? '📥 Drop images here' : '🖼️ Drag images to convert'}
        </div>
    );
};
```

### Task 3.3: 인라인 에셋 편집기

**웹 검색**:
```
"pixi.js sprite editor" "fabric.js canvas manipulation"
```

**구현 (Fabric.js 사용)**:
```javascript
// src/components/AssetEditor.jsx
import { fabric } from 'fabric';

class AssetEditor {
    constructor(canvasElement) {
        this.canvas = new fabric.Canvas(canvasElement, {
            width: 256,
            height: 256,
            preserveObjectStacking: true
        });
    }
    
    loadAsset(imageData) {
        const img = new fabric.Image(imageData);
        this.canvas.add(img);
        this.canvas.renderAll();
    }
    
    // 회전
    rotate(angle) {
        const activeObject = this.canvas.getActiveObject();
        if (activeObject) {
            activeObject.rotate(angle);
            this.canvas.renderAll();
        }
    }
    
    // 색조 변경
    adjustHue(delta) {
        const activeObject = this.canvas.getActiveObject();
        if (activeObject) {
            activeObject.filters.push(new fabric.Image.filters.HueRotation({
                rotation: delta
            }));
            activeObject.applyFilters();
            this.canvas.renderAll();
        }
    }
    
    // 밝기/대비
    adjustBrightness(value) {
        const activeObject = this.canvas.getActiveObject();
        if (activeObject) {
            activeObject.filters.push(new fabric.Image.filters.Brightness({
                brightness: value
            }));
            activeObject.applyFilters();
            this.canvas.renderAll();
        }
    }
}
```

---

## 🚀 Phase 4: 프로덕션 최적화 (2개월)

### Task 4.1: Web Worker 병렬 처리

**웹 검색**:
```
"web worker pixel processing performance"
"comlink library worker communication"
```

**구현**:
```javascript
// src/workers/generationWorker.js
import { expose } from 'comlink';

const GenerationWorker = {
    async generateAsset(generatorType, params) {
        // OffscreenCanvas 사용
        const canvas = new OffscreenCanvas(64, 64);
        const renderer = new AssetRenderer(canvas);
        
        // 생성 실행
        const generator = createGenerator(generatorType);
        await generator.generate(renderer, 64, 64, new RNG(params.seed), params);
        
        // ImageData 반환
        const ctx = canvas.getContext('2d');
        return ctx.getImageData(0, 0, 64, 64);
    }
};

expose(GenerationWorker);
```

**메인 스레드에서 호출**:
```javascript
// src/core/WorkerPool.js
import { wrap } from 'comlink';

class WorkerPool {
    constructor(workerCount = 4) {
        this.workers = Array.from({ length: workerCount }, () => {
            const worker = new Worker(new URL('../workers/generationWorker.js', import.meta.url));
            return wrap(worker);
        });
        this.currentIndex = 0;
    }
    
    async generateAsset(generatorType, params) {
        const worker = this.workers[this.currentIndex];
        this.currentIndex = (this.currentIndex + 1) % this.workers.length;
        
        return await worker.generateAsset(generatorType, params);
    }
}
```

### Task 4.2: IndexedDB 캐싱

**웹 검색**:
```
"indexeddb wrapper library dexie.js"
"browser storage best practices large data"
```

**구현 (Dexie.js)**:
```javascript
// src/db/AssetDatabase.js
import Dexie from 'dexie';

class AssetDatabase extends Dexie {
    constructor() {
        super('UniPixelAssets');
        
        this.version(1).stores({
            assets: '++id, name, category, *tags, createdAt',
            masks: 'id, category, lastUsed'
        });
    }
    
    async cacheAsset(asset) {
        return await this.assets.add({
            ...asset,
            createdAt: Date.now()
        });
    }
    
    async getRecentAssets(limit = 100) {
        return await this.assets
            .orderBy('createdAt')
            .reverse()
            .limit(limit)
            .toArray();
    }
    
    async searchByTag(tag) {
        return await this.assets
            .where('tags')
            .equals(tag)
            .toArray();
    }
}

export const assetDB = new AssetDatabase();
```

### Task 4.3: WebGL 렌더링 (PixiJS)

**웹 검색**:
```
"pixijs sprite rendering performance"
"webgl vs canvas 2d benchmark pixel art"
```

**구현**:
```javascript
// src/renderers/PixiRenderer.js
import * as PIXI from 'pixi.js';

export class PixiRenderer {
    constructor(width, height) {
        this.app = new PIXI.Application({
            width,
            height,
            backgroundColor: 0x000000,
            antialias: false, // 픽셀 아트는 안티앨리어싱 OFF
        });
        
        this.container = new PIXI.Container();
        this.app.stage.addChild(this.container);
    }
    
    drawPixel(x, y, color) {
        const graphics = new PIXI.Graphics();
        graphics.beginFill(parseInt(color.replace('#', ''), 16));
        graphics.drawRect(x, y, 1, 1);
        graphics.endFill();
        
        this.container.addChild(graphics);
    }
    
    // 배치 렌더링 (성능 최적화)
    drawPixels(pixels) {
        const graphics = new PIXI.Graphics();
        
        pixels.forEach(({ x, y, color }) => {
            graphics.beginFill(parseInt(color.replace('#', ''), 16));
            graphics.drawRect(x, y, 1, 1);
            graphics.endFill();
        });
        
        this.container.addChild(graphics);
    }
    
    clear() {
        this.container.removeChildren();
    }
}
```

---

## 🌐 Phase 5: 커뮤니티 & 생태계 (지속적)

### Task 5.1: 플러그인 시스템

**웹 검색**:
```
"javascript plugin architecture pattern"
"event emitter plugin system design"
```

**플러그인 API 설계**:
```javascript
// src/core/PluginManager.js

export class PluginManager {
    constructor() {
        this.plugins = new Map();
        this.hooks = new Map();
    }
    
    /**
     * 플러그인 등록
     * @param {Object} plugin - 플러그인 객체
     * @param {string} plugin.name - 플러그인 이름
     * @param {string} plugin.version - 버전
     * @param {Function} plugin.init - 초기화 함수
     */
    register(plugin) {
        if (this.plugins.has(plugin.name)) {
            throw new Error(`Plugin ${plugin.name} already registered`);
        }
        
        this.plugins.set(plugin.name, plugin);
        
        // 플러그인 초기화
        plugin.init(this.createPluginAPI());
    }
    
    createPluginAPI() {
        return {
            // Hook 등록
            registerHook: (hookName, callback) => {
                if (!this.hooks.has(hookName)) {
                    this.hooks.set(hookName, []);
                }
                this.hooks.get(hookName).push(callback);
            },
            
            // 커스텀 생성기 추가
            addGenerator: (name, generator) => {
                this.emit('generator:add', { name, generator });
            },
            
            // UI 메뉴 항목 추가
            addMenuItem: (label, action) => {
                this.emit('menu:add', { label, action });
            }
        };
    }
    
    // Hook 실행
    async runHook(hookName, data) {
        const hooks = this.hooks.get(hookName) || [];
        
        for (const hook of hooks) {
            data = await hook(data);
        }
        
        return data;
    }
}
```

**플러그인 예시**:
```javascript
// plugins/custom-filter-plugin.js

export const CustomFilterPlugin = {
    name: 'custom-filter',
    version: '1.0.0',
    
    init(api) {
        // 후크 등록: 생성 후 필터 적용
        api.registerHook('asset:generated', async (asset) => {
            // 커스텀 필터 적용
            asset.imageData = await this.applyVintageFilter(asset.imageData);
            return asset;
        });
        
        // UI 메뉴 추가
        api.addMenuItem('Apply Vintage Filter', () => {
            console.log('Applying vintage filter...');
        });
    },
    
    async applyVintageFilter(imageData) {
        // ... 필터 로직 ...
        return imageData;
    }
};
```

### Task 5.2: Unity/Godot 패키지

**Unity Package 구조**:
```
UniPixel8-Unity/
├── package.json
├── Editor/
│   ├── UniPixel8Window.cs
│   └── UniPixel8Importer.cs
├── Runtime/
│   ├── PixelArtAtlas.cs
│   └── PixelArtSprite.cs
└── Samples~/
    └── DemoScene/
```

**Unity Editor 스크립트 예시**:
```csharp
// Editor/UniPixel8Window.cs
using UnityEditor;
using UnityEngine;
using System.Net.Http;

public class UniPixel8Window : EditorWindow
{
    private string apiUrl = "http://localhost:5174/api";
    private string generatorType = "character";
    
    [MenuItem("Tools/UniPixel-8 Generator")]
    public static void ShowWindow()
    {
        GetWindow<UniPixel8Window>("UniPixel-8");
    }
    
    private void OnGUI()
    {
        GUILayout.Label("UniPixel-8 Asset Generator", EditorStyles.boldLabel);
        
        generatorType = EditorGUILayout.TextField("Generator Type", generatorType);
        
        if (GUILayout.Button("Generate"))
        {
            GenerateAsset();
        }
    }
    
    private async void GenerateAsset()
    {
        using (var client = new HttpClient())
        {
            var response = await client.GetAsync($"{apiUrl}/generate/{generatorType}");
            var imageBytes = await response.Content.ReadAsByteArrayAsync();
            
            // Texture2D 생성
           Texture2D texture = new Texture2D(64, 64);
            texture.LoadImage(imageBytes);
            texture.filterMode = FilterMode.Point; // 픽셀 아트
            
            // 저장
            string path = $"Assets/Generated/{generatorType}_{System.DateTime.Now.Ticks}.png";
            System.IO.File.WriteAllBytes(path, texture.EncodeToPNG());
            AssetDatabase.Refresh();
        }
    }
}
```

### Task 5.3: 공식 문서 사이트

**웹 검색**:
```
"vitepress documentation site setup"
"docusaurus vs vitepress comparison"
```

**구조** (VitePress):
```
docs/
├── .vitepress/
│   └── config.js
├── index.md
├── guide/
│   ├── getting-started.md
│   ├── generators.md
│   ├── batch-generation.md
│   └── plugins.md
└── api/
    ├── core.md
    └── plugin-api.md
```

**예시 설정**:
```javascript
// .vitepress/config.js
export default {
    title: 'UniPixel-8',
    description: '256 Color Pixel Art Asset Generator',
    
    themeConfig: {
        nav: [
            { text: 'Guide', link: '/guide/getting-started' },
            { text: 'API Reference', link: '/api/core' },
            { text: 'Plugins', link: '/plugins/' }
        ],
        
        sidebar: {
            '/guide/': [
                {
                    text: 'Introduction',
                    items: [
                        { text: 'Getting Started', link: '/guide/getting-started' },
                        { text: 'Core Concepts', link: '/guide/concepts' }
                    ]
                },
                {
                    text: 'Features',
                    items: [
                        { text: 'Generators', link: '/guide/generators' },
                        { text: 'Batch Generation', link: '/guide/batch-generation' },
                        { text: 'Filtering', link: '/guide/filtering' }
                    ]
                }
            ]
        }
    }
};
```

---

## 📊 전체 Phase 완료 체크리스트

### Phase 3 (사용성)
- [ ] 키보드 단축키 10개 이상 구현
- [ ] 드래그앤드롭 이미지 변환 기능
- [ ] 인라인 편집기 (회전, 색상 조정)
- [ ] 실행 취소/재실행 시스템

### Phase 4 (최적화)
- [ ] Web Worker 병렬 처리 (4 workers)
- [ ] IndexedDB 캐싱 (1000개 이상 에셋)
- [ ] WebGL 렌더링 옵션
- [ ] 배치 생성 성능 < 1초/10에셋

### Phase 5 (커뮤니티)
- [ ] 플러그인 API 문서화
- [ ] Unity Package 배포
- [ ] Godot Plugin 배포
- [ ] VitePress 문서 사이트 온라인
- [ ] GitHub Stars 500+

---

## 🎯 최종 목표 지표

| 지표 | 초기 | 목표 | 달성 기준 |
|------|------|------|---------|
| 사용자 만족도 | 3/10 | 9/10 | 설문 조사 |
| 생성 속도 | 1개/click | 100개/30초 | 성능 테스트 |
| 마스크 데이터 | 6,148개 | 50,000개 | 데이터베이스 |
| 커뮤니티 | 0명 | 100명+ | Discord |
| GitHub Stars | 0 | 500+ | GitHub |

**모든 Phase가 완료되면 UniPixel-8은 진정한 프로덕션급 픽셀 아트 생성 플랫폼이 됩니다!**
