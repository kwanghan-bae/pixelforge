# Phase 2: UI/UX 대개편 - 상세 구현 가이드

## 🎯 목표
단일 에셋 생성 도구를 **배치 생성 + 갤러리 관리 플랫폼**으로 전환

## 📊 현재 상태 vs 목표
| 항목 | 현재 | 목표 | 개선 |
|------|------|------|------|
| 한 번에 생성 | 1개 | 10~100개 | 100x |
| 미리보기 | 1개 캔버스 | 무한 스크롤 그리드 | ∞ |
| 필터링 | 없음 | 다중 조건 | NEW |
| 다운로드 | 개별 PNG | ZIP 일괄 | NEW |

---

## 🔍 Task 2.1: 갤러리 그리드 뷰 구현 (2주)

### 배경 지식
대량의 에셋을 효율적으로 표시하려면 Virtual Scrolling (화면에 보이는 항목만 렌더링)이 필수입니다.

### 웹 검색 전략
```
1차 검색: "react virtual scrolling infinite scroll best practices"
2차 검색: "masonry grid layout javascript performance"
3차 검색: "thumbnail generation canvas webworker"
라이브러리 검색: "react-window", "react-virtualized", "react-grid-layout"
참고 도구: Figma 에셋 패널, Adobe Stock, Shutterstock 갤러리
```

### 구현 단계

#### Step 2.1.1: Virtual Scrolling 그리드 구현

**기술 스택 선택**:
- **Option A**: 순수 JavaScript (현재 프로젝트 유지)
- **Option B**: React (`create-react-app`) - 권장
- **Option C**: Vue 3 (`create-vue`)

**React 기반 구현 (권장)**:

```bash
# 프로젝트 리팩토링
cd /Users/joel/Desktop/git/tools/asset-generator
mkdir ui-v2
cd ui-v2
npx create-vite@latest . --template react
npm install react-window react-window-infinite-loader
```

**핵심 컴포넌트**:
```jsx
// src/components/AssetGallery.jsx

import React, { useState, useCallback, useRef } from 'react';
import { FixedSizeGrid } from 'react-window';
import InfiniteLoader from 'react-window-infinite-loader';

const COLUMN_COUNT = 5;
const ITEM_SIZE = 150; // 썸네일 크기 (px)

const AssetGallery = ({ assets, onLoadMore, hasMore, onSelectAsset }) => {
    const [selectedIndices, setSelectedIndices] = useState(new Set());
    
    // 무한 스크롤 설정
    const isItemLoaded = index => !hasMore || index < assets.length;
    const loadMoreItems = hasMore ? onLoadMore : () => {};

    // 썸네일 렌더링
    const Cell = ({ columnIndex, rowIndex, style }) => {
        const index = rowIndex * COLUMN_COUNT + columnIndex;
        
        if (index >= assets.length) {
            return <div style={style} />; // 빈 셀
        }
        
        const asset = assets[index];
        const isSelected = selectedIndices.has(index);
        
        return (
            <div
                style={{
                    ...style,
                    padding: 8,
                }}
                onClick={(e) => handleCellClick(index, e)}
            >
                <div className={`asset-card ${isSelected ? 'selected' : ''}`}>
                    <img 
                        src={asset.thumbnail} 
                        alt={asset.name}
                        loading="lazy"
                    />
                    <div className="asset-info">
                        <span className="asset-name">{asset.name}</span>
                        <span className="asset-size">{asset.width}x{asset.height}</span>
                    </div>
                </div>
            </div>
        );
    };

    const handleCellClick = (index, event) => {
        if (event.shiftKey) {
            // Shift+Click: 범위 선택
            const newSelection = new Set(selectedIndices);
            // ... 범위 선택 로직
            setSelectedIndices(newSelection);
        } else if (event.ctrlKey || event.metaKey) {
            // Ctrl+Click: 토글
            const newSelection = new Set(selectedIndices);
            if (newSelection.has(index)) {
                newSelection.delete(index);
            } else {
                newSelection.add(index);
            }
            setSelectedIndices(newSelection);
        } else {
            // 단일 선택
            setSelectedIndices(new Set([index]));
            onSelectAsset(assets[index]);
        }
    };

    return (
        <div className="asset-gallery">
            <InfiniteLoader
                isItemLoaded={isItemLoaded}
                itemCount={hasMore ? assets.length + 1 : assets.length}
                loadMoreItems={loadMoreItems}
            >
                {({ onItemsRendered, ref }) => (
                    <FixedSizeGrid
                        ref={ref}
                        columnCount={COLUMN_COUNT}
                        columnWidth={ITEM_SIZE}
                        height={window.innerHeight - 200}
                        rowCount={Math.ceil(assets.length / COLUMN_COUNT)}
                        rowHeight={ITEM_SIZE}
                        width={COLUMN_COUNT * ITEM_SIZE}
                        onItemsRendered={({
                            visibleRowStartIndex,
                            visibleRowStopIndex,
                        }) => {
                            onItemsRendered({
                                visibleStartIndex: visibleRowStartIndex * COLUMN_COUNT,
                                visibleStopIndex: visibleRowStopIndex * COLUMN_COUNT,
                            });
                        }}
                    >
                        {Cell}
                    </FixedSizeGrid>
                )}
            </InfiniteLoader>
        </div>
    );
};

export default AssetGallery;
```

**CSS 스타일링**:
```css
/* src/components/AssetGallery.css */

.asset-gallery {
    background: #1a1a1a;
    padding: 20px;
}

.asset-card {
    background: #2a2a2a;
    border-radius: 8px;
    cursor: pointer;
    transition: all 0.2s;
    height: 100%;
    display: flex;
    flex-direction: column;
    border: 2px solid transparent;
}

.asset-card:hover {
    background: #3a3a3a;
    transform: translateY(-2px);
    box-shadow: 0 4px 12px rgba(0,0,0,0.3);
}

.asset-card.selected {
    border-color: #4a9eff;
    background: #2a3a4a;
}

.asset-card img {
    width: 100%;
    height: 100px;
    object-fit: contain;
    background: #1a1a1a;
    border-radius: 4px;
    image-rendering: pixelated; /* 픽셀 아트 선명도 유지 */
}

.asset-info {
    padding: 8px;
    display: flex;
    flex-direction: column;
    gap: 4px;
}

.asset-name {
    font-size: 12px;
    color: #fff;
    overflow: hidden;
    text-overflow: ellipsis;
    white-space: nowrap;
}

.asset-size {
    font-size: 10px;
    color: #888;
}
```

#### Step 2.1.2: 썸네일 생성 시스템

**Web Worker로 오프로드**:
```javascript
// src/workers/thumbnailWorker.js

self.addEventListener('message', async (e) => {
    const { imageData, maxSize = 64 } = e.data;
    
    try {
        // Canvas API는 Worker에서 직접 사용 불가
        // OffscreenCanvas 사용 (최신 브라우저)
        const canvas = new OffscreenCanvas(maxSize, maxSize);
        const ctx = canvas.getContext('2d');
        
        // 비율 유지하며 리사이즈
        const scale = Math.min(maxSize / imageData.width, maxSize / imageData.height);
        const width = imageData.width * scale;
        const height = imageData.height * scale;
        
        // 임시 이미지 비트맵 생성
        const bitmap = await createImageBitmap(imageData);
        ctx.drawImage(bitmap, 0, 0, width, height);
        
        // Blob 변환
        const blob = await canvas.convertToBlob({ type: 'image/png' });
        const url = URL.createObjectURL(blob);
        
        self.postMessage({ success: true, thumbnailUrl: url });
    } catch (error) {
        self.postMessage({ success: false, error: error.message });
    }
});
```

**메인 스레드에서 호출**:
```javascript
// src/utils/ThumbnailGenerator.js

class ThumbnailGenerator {
    constructor() {
        this.worker = new Worker(new URL('../workers/thumbnailWorker.js', import.meta.url));
        this.pendingRequests = new Map();
        
        this.worker.addEventListener('message', (e) => {
            const { requestId, success, thumbnailUrl, error } = e.data;
            const resolve = this.pendingRequests.get(requestId);
            
            if (resolve) {
                if (success) {
                    resolve(thumbnailUrl);
                } else {
                    console.error('Thumbnail generation failed:', error);
                    resolve(null);
                }
                this.pendingRequests.delete(requestId);
            }
        });
    }

    async generate(imageData) {
        return new Promise((resolve) => {
            const requestId = Math.random().toString(36);
            this.pendingRequests.set(requestId, resolve);
            
            this.worker.postMessage({
                requestId,
                imageData,
                maxSize: 128
            });
        });
    }
}

export const thumbnailGenerator = new ThumbnailGenerator();
```

---

## 🔍 Task 2.2: 배치 생성 시스템 (2주)

### 배경 지식
대량 에셋 생성은 UI 스레드를 차단하지 않도록 Queue + Worker 패턴을 사용합니다.

### 웹 검색 전략
```
1차 검색: "javascript job queue implementation best practices"
2차 검색: "web worker batch processing pattern"
3차 검색: "progress bar real-time update debounce"
라이브러리: "bull-queue browser alternative", "p-queue"
```

### 구현 단계

#### Step 2.2.1: 생성 큐 시스템

```javascript
// src/core/GenerationQueue.js

import PQueue from 'p-queue';

export class GenerationQueue {
    constructor() {
        this.queue = new PQueue({ concurrency: 4 }); // 4개 동시 실행
        this.jobs = [];
        this.listeners = [];
    }

    /**
     * 배치 생성 작업 추가
     * @param {Object} config - 생성 설정
     * @param {string} config.generator - 생성기 타입
     * @param {number} config.count - 생성 개수
     * @param {Object} config.params - 생성 파라미터
     */
    async addBatch(config) {
        const { generator, count, params } = config;
        
        for (let i = 0; i < count; i++) {
            const job = {
                id: `${generator}_${Date.now()}_${i}`,
                generator,
                params: {
                    ...params,
                    seed: params.seed + i // 각기 다른 seed
                },
                status: 'pending'
            };
            
            this.jobs.push(job);
            
            // 큐에 작업 추가
            this.queue.add(() => this.processJob(job));
        }
        
        this.emit('queue-updated', { total: this.jobs.length });
    }

    async processJob(job) {
        job.status = 'processing';
        this.emit('job-start', job);
        
        try {
            // 생성기 실행
            const result = await this.generateAsset(job.generator, job.params);
            
            job.status = 'completed';
            job.result = result;
            this.emit('job-complete', job);
            
            return result;
        } catch (error) {
            job.status = 'failed';
            job.error = error.message;
            this.emit('job-failed', job);
            
            throw error;
        }
    }

    async generateAsset(generatorType, params) {
        // 실제 생성 로직 (기존 생성기 활용)
        const generator = this.getGenerator(generatorType);
        
        // Canvas 생성 (오프스크린)
        const canvas = new OffscreenCanvas(generator.width, generator.height);
        const renderer = new As setRenderer(canvas);
        
        // RNG 생성
        const rng = new RNG(params.seed);
        
        // 생성 실행
        await generator.generate(renderer, generator.width, generator.height, rng, params);
        
        // ImageData 추출
        const ctx = canvas.getContext('2d');
        const imageData = ctx.getImageData(0, 0, generator.width, generator.height);
        
        // 결과 반환
        return {
            imageData,
            thumbnail: await this.createThumbnail(imageData),
            metadata: {
                generator: generatorType,
                params,
                createdAt: new Date().toISOString()
            }
        };
    }

    async createThumbnail(imageData) {
        // 썸네일 생성 (별도 Worker 활용)
        return await thumbnailGenerator.generate(imageData);
    }

    getGenerator(type) {
        // 생성기 인스턴스 반환
        const generators = {
            'character': new CharacterGenerator(this.paletteManager),
            'weapon': new WeaponGenerator(this.paletteManager),
            // ...
        };
        return generators[type];
    }

    // 이벤트 리스너
    on(event, callback) {
        this.listeners.push({ event, callback });
    }

    emit(event, data) {
        this.listeners
            .filter(l => l.event === event)
            .forEach(l => l.callback(data));
    }

    // 큐 통계
    getStats() {
        return {
            pending: this.jobs.filter(j => j.status === 'pending').length,
            processing: this.jobs.filter(j => j.status === 'processing').length,
            completed: this.jobs.filter(j => j.status === 'completed').length,
            failed: this.jobs.filter(j => j.status === 'failed').length,
            total: this.jobs.length
        };
    }
}
```

#### Step 2.2.2: 배치 생성 UI

```jsx
// src/components/BatchGenerationPanel.jsx

import React, { useState, useEffect } from 'react';
import { GenerationQueue } from '../core/GenerationQueue';

const BatchGenerationPanel = ({ onBatchComplete }) => {
    const [queue] = useState(() => new GenerationQueue());
    const [stats, setStats] = useState({ pending: 0, processing: 0, completed: 0, failed: 0 });
    const [config, setConfig] = useState({
        generator: 'character',
        count: 10,
        params: { seed: 1, style: 0 }
    });

    useEffect(() => {
        queue.on('job-complete', () => {
            setStats(queue.getStats());
        });
        
        queue.on('job-failed', (job) => {
            console.error('Job failed:', job.error);
            setStats(queue.getStats());
        });
    }, [queue]);

    const handleStartBatch = async () => {
        await queue.addBatch(config);
    };

    const progress = stats.total === 0 ? 0 : (stats.completed / stats.total) * 100;

    return (
        <div className="batch-panel">
            <h3>🚀 Batch Generation</h3>
            
            <div className="config-section">
                <label>Generator:</label>
                <select 
                    value={config.generator}
                    onChange={e => setConfig({...config, generator: e.target.value})}
                >
                    <option value="character">Character</option>
                    <option value="weapon">Weapon</option>
                    <option value="creature">Creature</option>
                    <option value="item">Item</option>
                </select>
                
                <label>Count:</label>
                <input 
                    type="number" 
                    value={config.count}
                    onChange={e => setConfig({...config, count: parseInt(e.target.value)})}
                    min="1"
                    max="100"
                />
                
                <button onClick={handleStartBatch} disabled={stats.pending > 0}>
                    Start Batch Generation
                </button>
            </div>
            
            {stats.total > 0 && (
                <div className="progress-section">
                    <div className="progress-bar">
                        <div 
                            className="progress-fill" 
                            style={{ width: `${progress}%` }}
                        />
                    </div>
                    
                    <div className="stats">
                        <span>{stats.completed} / {stats.total} completed</span>
                        <span>{progress.toFixed(1)}%</span>
                    </div>
                    
                    {stats.processing > 0 && (
                        <div className="processing-indicator">
                            Processing {stats.processing} assets...
                        </div>
                    )}
                    
                    {stats.failed > 0 && (
                        <div className="error-indicator">
                            ⚠️ {stats.failed} failed
                        </div>
                    )}
                </div>
            )}
        </div>
    );
};

export default BatchGenerationPanel;
```

---

## 🔍 Task 2.3: 고급 필터링 시스템 (1주)

### 웹 검색 전략
```
1차 검색: "multi-select filter ui best practices"
2차 검색: "fuse.js fuzzy search implementation"
3차 검색: "tag input component react"
라이브러리: "fuse.js", "react-select", "react-tag-autocomplete"
```

### 구현 단계

```jsx
// src/components/FilterPanel.jsx

import React, { useState, useEffect } from 'react';
import Fuse from 'fuse.js';
import Select from 'react-select';

const FilterPanel = ({ assets, onFilterChange }) => {
    const [filters, setFilters] = useState({
        categories: [],
        tags: [],
        colors: [],
        sizeRange: [16, 128],
        searchQuery: ''
    });

    // Fuse.js 설정 (전체 텍스트 검색)
    const fuse = new Fuse(assets, {
        keys: ['name', 'tags', 'metadata.description'],
        threshold: 0.4
    });

    // 필터 적용
    useEffect(() => {
        let filtered = [...assets];
        
        // 카테고리 필터
        if (filters.categories.length > 0) {
            filtered = filtered.filter(a => 
                filters.categories.includes(a.category)
            );
        }
        
        // 태그 필터
        if (filters.tags.length > 0) {
            filtered = filtered.filter(a =>
                filters.tags.some(tag => a.tags?.includes(tag))
            );
        }
        
        // 색상 필터 (주요 색상 기준)
        if (filters.colors.length > 0) {
            filtered = filtered.filter(a =>
                filters.colors.some(color => 
                    a.dominantColors?.includes(color)
                )
            );
        }
        
        // 크기 필터
        filtered = filtered.filter(a =>
            a.width >= filters.sizeRange[0] && 
            a.width <= filters.sizeRange[1]
        );
        
        // 검색 쿼리
        if (filters.searchQuery) {
            const results = fuse.search(filters.searchQuery);
            filtered = results.map(r => r.item);
        }
        
        onFilterChange(filtered);
    }, [filters, assets]);

    // 사용 가능한 태그 추출
    const availableTags = [...new Set(assets.flatMap(a => a.tags || []))].map(tag => ({
        value: tag,
        label: tag
    }));

    return (
        <div className="filter-panel">
            <h3>🔍 Filters</h3>
            
            {/* 전체 텍스트 검색 */}
            <div className="filter-group">
                <label>Search:</label>
                <input 
                    type="text"
                    placeholder="Search assets..."
                    value={filters.searchQuery}
                    onChange={e => setFilters({...filters, searchQuery: e.target.value})}
                />
            </div>
            
            {/* 카테고리 필터 */}
            <div className="filter-group">
                <label>Category:</label>
                <Select
                    isMulti
                    options={[
                        { value: 'character', label: 'Character' },
                        { value: 'weapon', label: 'Weapon' },
                        { value: 'creature', label: 'Creature' },
                        { value: 'item', label: 'Item' }
                    ]}
                    onChange={selected => 
                        setFilters({...filters, categories: selected.map(s => s.value)})
                    }
                />
            </div>
            
            {/* 태그 필터 */}
            <div className="filter-group">
                <label>Tags:</label>
                <Select
                    isMulti
                    options={availableTags}
                    onChange={selected =>
                        setFilters({...filters, tags: selected.map(s => s.value)})
                    }
                />
            </div>
            
            {/* 색상 필터 */}
            <div className="filter-group">
                <label>Colors:</label>
                <div className="color-picker-grid">
                    {['red', 'blue', 'green', 'yellow', 'purple', 'orange'].map(color => (
                        <div
                            key={color}
                            className={`color-swatch ${filters.colors.includes(color) ? 'selected' : ''}`}
                            style={{ backgroundColor: color }}
                            onClick={() => {
                                const newColors = filters.colors.includes(color)
                                    ? filters.colors.filter(c => c !== color)
                                    : [...filters.colors, color];
                                setFilters({...filters, colors: newColors});
                            }}
                        />
                    ))}
                </div>
            </div>
            
            {/* 크기 범위 슬라이더 */}
            <div className="filter-group">
                <label>Size Range:</label>
                <input
                    type="range"
                    min="16"
                    max="128"
                    value={filters.sizeRange[0]}
                    onChange={e => 
                        setFilters({...filters, sizeRange: [parseInt(e.target.value), filters.sizeRange[1]]})
                    }
                />
                <span>{filters.sizeRange[0]}px - {filters.sizeRange[1]}px</span>
            </div>
            
            {/* 필터 초기화 */}
            <button 
                className="reset-filters"
                onClick={() => setFilters({
                    categories: [],
                    tags: [],
                    colors: [],
                    sizeRange: [16, 128],
                    searchQuery: ''
                })}
            >
                Clear All Filters
            </button>
        </div>
    );
};

export default FilterPanel;
```

---

## 🔍 Task 2.4: 일괄 다운로드 시스템 (3일)

### 웹 검색 전략
```
1차 검색: "javascript create zip file client-side jszip"
2차 검색: "sprite sheet generation algorithm texture atlas"
3차 검색: "canvas to blob download multiple files"
라이브러리: "jszip", "file-saver"
```

### 구현

```javascript
// src/utils/BatchDownloader.js

import JSZip from 'jszip';
import { saveAs } from 'file-saver';

export class BatchDownloader {
    /**
     * 선택된 에셋들을 ZIP으로 다운로드
     * @param {Array} assets - 에셋 배열
     * @param {Object} options - 다운로드 옵션
     */
    static async downloadAsZip(assets, options = {}) {
        const zip = new JSZip();
        const folder = zip.folder('assets');
        
        for (const asset of assets) {
            const blob = await this.assetToBlob(asset);
            const filename = `${asset.category}/${asset.name}.png`;
            folder.file(filename, blob);
            
            // 메타데이터도 포함
            if (options.includeMetadata) {
                const metaJson = JSON.stringify(asset.metadata, null, 2);
                folder.file(`${asset.category}/${asset.name}.json`, metaJson);
            }
        }
        
        // ZIP 생성
        const content = await zip.generateAsync({ type: 'blob' });
        saveAs(content, `pixel-assets-${Date.now()}.zip`);
    }

    /**
     * 스프라이트 시트 생성
     * @param {Array} assets - 에셋 배열
     * @param {Object} options - 옵션 (padding, maxWidth)
     */
    static async createSpriteSheet(assets, options = {}) {
        const { padding = 2, maxWidth = 512 } = options;
        
        // 레이아웃 계산 (Bin Packing 알고리즘)
        const layout = this.calculateLayout(assets, maxWidth, padding);
        
        // 캔버스 생성
        const canvas = document.createElement('canvas');
        canvas.width = layout.width;
        canvas.height = layout.height;
        const ctx = canvas.getContext('2d');
        
        // 각 에셋 그리기
        for (const item of layout.items) {
            const img = await this.loadImage(item.asset.imageData);
            ctx.drawImage(img, item.x, item.y, item.width, item.height);
        }
        
        // 메타데이터 생성 (Unity/Godot 호환)
        const metadata = {
            frames: layout.items.map(item => ({
                filename: item.asset.name,
                frame: { x: item.x, y: item.y, w: item.width, h: item.height },
                sourceSize: { w: item.width, h: item.height }
            })),
            meta: {
                app: 'UniPixel-8 Generator',
                version: '1.0',
                image: 'spritesheet.png',
                size: { w: layout.width, h: layout.height }
            }
        };
        
        // 다운로드
        canvas.toBlob(blob => {
            const zip = new JSZip();
            zip.file('spritesheet.png', blob);
            zip.file('spritesheet.json', JSON.stringify(metadata, null, 2));
            
            zip.generateAsync({ type: 'blob' }).then(content => {
                saveAs(content, 'spritesheet.zip');
            });
        });
    }

    static calculateLayout(assets, maxWidth, padding) {
        // 간단한 Shelf Packing 알고리즘
        const items = [];
        let currentX = 0;
        let currentY = 0;
        let rowHeight = 0;
        let maxUsedWidth = 0;
        
        for (const asset of assets) {
            const width = asset.width + padding * 2;
            const height = asset.height + padding * 2;
            
            // 줄바꿈 필요한지 확인
            if (currentX + width > maxWidth) {
                currentX = 0;
                currentY += rowHeight;
                rowHeight = 0;
            }
            
            items.push({
                asset,
                x: currentX + padding,
                y: currentY + padding,
                width: asset.width,
                height: asset.height
            });
            
            currentX += width;
            rowHeight = Math.max(rowHeight, height);
            maxUsedWidth = Math.max(maxUsedWidth, currentX);
        }
        
        return {
            items,
            width: maxUsedWidth,
            height: currentY + rowHeight
        };
    }

    static async assetToBlob(asset) {
        // ImageData → Blob 변환
        const canvas = document.createElement('canvas');
        canvas.width = asset.width;
        canvas.height = asset.height;
        const ctx = canvas.getContext('2d');
        ctx.putImageData(asset.imageData, 0, 0);
        
        return new Promise(resolve => {
            canvas.toBlob(resolve);
        });
    }

    static async loadImage(imageData) {
        const canvas = document.createElement('canvas');
        canvas.width = imageData.width;
        canvas.height = imageData.height;
        const ctx = canvas.getContext('2d');
        ctx.putImageData(imageData, 0, 0);
        
        const img = new Image();
        img.src = canvas.toDataURL();
        
        return new Promise(resolve => {
            img.onload = () => resolve(img);
        });
    }
}
```

**UI 통합**:
```jsx
// src/components/DownloadMenu.jsx

import React from 'react';
import { BatchDownloader } from '../utils/BatchDownloader';

const DownloadMenu = ({ selectedAssets }) => {
    const handleDownloadZip = () => {
        BatchDownloader.downloadAsZip(selectedAssets, {
            includeMetadata: true
        });
    };

    const handleDownloadSpriteSheet = () => {
        BatchDownloader.createSpriteSheet(selectedAssets, {
            padding: 2,
            maxWidth: 512
        });
    };

    return (
        <div className="download-menu">
            <button onClick={handleDownloadZip} disabled={selectedAssets.length === 0}>
                📦 Download as ZIP ({selectedAssets.length} assets)
            </button>
            
            <button onClick={handleDownloadSpriteSheet} disabled={selectedAssets.length === 0}>
                🖼️ Download as Sprite Sheet
            </button>
        </div>
    );
};

export default DownloadMenu;
```

---

## 📈 Phase 2 완료 기준

- [ ] 갤러리 뷰: 100+ 에셋 동시 표시 성능 저하 없음
- [ ] 배치 생성: 50개 에셋 생성 < 30초
- [ ] 필터링: 10,000개 에셋에서 실시간 검색 (< 100ms)
- [ ] 다운로드: ZIP 100개 에셋 < 5초

## 🚀 다음 에이전트 인수인계
Phase 2 작업 시작 전:
1. React/Vue 프레임워크 선택 결정
2. UI 목테스트 와이어프레임 제작
3. 성능 벤치마크 기준선 측정
