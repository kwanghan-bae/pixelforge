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
        const container = document.getElementById('generator-list');
        if (!container) return;
        container.innerHTML = '';

        this.app.generators.forEach((gen, idx) => {
            const btn = document.createElement('button');
            btn.className = `generator-btn gen-btn ${this.app.currentGen === gen ? 'active' : ''}`;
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
        const container = document.getElementById('controls-container');
        if (!container || !this.app.currentGen) return;
        container.innerHTML = '';

        Object.entries(this.app.currentGen.params).forEach(([key, param]) => {
            const div = document.createElement('div');
            div.className = 'param-group';
            
            const labelDiv = document.createElement('div');
            labelDiv.className = 'param-label';
            labelDiv.innerText = i18n.t(param.label);
            div.appendChild(labelDiv);

            if (param.options) {
                const select = document.createElement('select');
                select.id = `param-${key}`;
                if (key === 'viewMode') select.id = 'view-mode-selector';
                param.options.forEach(optObj => {
                    const opt = document.createElement('option');
                    opt.value = optObj.value;
                    opt.innerText = i18n.t(optObj.label || optObj.value);
                    if (optObj.value == param.value) opt.selected = true;
                    select.appendChild(opt);
                });
                select.onchange = (e) => {
                    const parsed = Number(e.target.value);
                    param.value = isNaN(parsed) ? e.target.value : parsed;
                    if (e.target.value === 'true' || e.target.value === 'false') param.value = e.target.value === 'true';
                    this.app.render();
                };
                div.appendChild(select);
            } else if (typeof param.value === 'boolean') {
                const checkbox = document.createElement('input');
                checkbox.type = 'checkbox';
                checkbox.checked = param.value;
                checkbox.onchange = (e) => {
                    param.value = e.target.checked;
                    this.app.render();
                };
                div.appendChild(checkbox);
            } else {
                const wrapper = document.createElement('div');
                wrapper.style.display = 'flex';
                wrapper.style.alignItems = 'center';
                wrapper.style.gap = '8px';

                const input = document.createElement('input');
                input.type = 'range';
                input.min = param.min !== undefined ? param.min : 0;
                input.max = param.max !== undefined ? param.max : 100;
                if (param.step !== undefined) input.step = param.step;
                input.value = param.value;
                
                const valSpan = document.createElement('span');
                valSpan.className = 'param-val';
                valSpan.innerText = param.value;

                input.oninput = (e) => {
                    param.value = Number(e.target.value);
                    valSpan.innerText = param.value;
                    this.app.debounceManager.debounce('renderParams', () => this.app.render());
                };
                wrapper.appendChild(input);
                wrapper.appendChild(valSpan);
                div.appendChild(wrapper);
            }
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
