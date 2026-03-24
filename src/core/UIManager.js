import { i18n } from './LocaleManager.js';

/**
 * [UIManager] 클래스는 애플리케이션의 UI 초기화 및 드래그 앤 드롭 이벤트를 관리합니다.
 */
export class UIManager {
    /**
     * [constructor] UIManager 생성자입니다.
     * @param {App} app - 메인 애플리케이션 인스턴스
     */
    constructor(app) {
        this.app = app;
    }

    /**
     * [initUI] 메서드는 에셋 제너레이터의 좌측 패널과 상단 컨트롤러 UI를 초기화합니다.
     */
    initUI() {
        const container = document.getElementById('generator-controls');
        if (!container) return;
        container.innerHTML = '';

        this.app.generators.forEach((gen, idx) => {
            const btn = document.createElement('button');
            btn.className = `gen-btn ${this.app.currentGen === gen ? 'active' : ''}`;
            btn.setAttribute('data-gen-id', gen.getId());
            btn.innerHTML = `${gen.icon || '📦'} <span>${i18n.t(gen.getName())}</span>`;
            btn.onclick = () => {
                this.app.currentGen = gen;
                this.initUI();
                this.app.render();
            };
            container.appendChild(btn);
        });

        this.renderParams();
    }

    /**
     * [renderParams] 현재 선택된 제너레이터의 파라미터 조절 UI를 렌더링합니다.
     */
    renderParams() {
        const container = document.getElementById('param-controls');
        if (!container || !this.app.currentGen) return;
        container.innerHTML = '';

        Object.entries(this.app.currentGen.params).forEach(([key, param]) => {
            const div = document.createElement('div');
            div.className = 'param-group';
            div.innerHTML = `<label>${i18n.t(param.label)}</label>`;

            const input = document.createElement('input');
            input.type = param.options ? 'select' : 'range';
            // ... (파라미터 타입별 UI 생성 로직)
            container.appendChild(div);
        });
    }

    /**
     * [initDragDrop] 외부 마스크 파일을 브라우저로 끌어와서 등록하는 기능을 초기화합니다.
     */
    initDragDrop() {
        window.addEventListener('dragover', (e) => e.preventDefault());
        window.addEventListener('drop', async (e) => {
            e.preventDefault();
            const files = Array.from(e.dataTransfer.files);
            for (const file of files) {
                if (file.name.endsWith('.json')) {
                    const text = await file.text();
                    this.app.editor.loadMaskData(JSON.parse(text));
                }
            }
        });
    }
}
