/**
 * UniPixel-8 헥사 에디터 UI 클래스
 * 마스크 데이터를 시각적으로 편집할 수 있는 격자형 인터페이스를 제공합니다.
 */
export class MaskEditor {
    /**
     * MaskEditor 인스턴스를 초기화합니다.
     * @param {string} containerId - 에디터가 렌더링될 컨테이너 요소의 ID
     */
    constructor(containerId = 'editor-container') {
        this.container = document.getElementById(containerId);
        this.width = 32;
        this.height = 32;
        this.currentData = "".padStart(32 * 32 * 2, '0');
        this.palette = [];
        this.cells = [];
        this.isInitialized = false;
    }

    /**
     * 에디터에서 사용할 팔레트를 설정합니다.
     * @param {Array} palette - 색상 문자열 배열
     */
    setPalette(palette) {
        this.palette = palette;
        if (this.isInitialized) {
            this._forceUpdateAllCells();
        }
    }

    /**
     * 에디터에 표시할 마스크 데이터를 설정합니다.
     * @param {string} hexString - 16진수 마스크 데이터 문자열
     * @param {number} width - 마스크 너비 (기본값: 32)
     * @param {number} height - 마스크 높이 (기본값: 32)
     */
    setData(hexString, width = 32, height = 32) {
        this.width = width;
        this.height = height;
        this.currentData = hexString;
        this.render();
    }

    /**
     * 에디터 UI를 렌더링합니다.
     */
    render() {
        if (!this.container) return;

        if (!this.isInitialized) {
            this._initializeGrid();
            this.isInitialized = true;
        }

        this._updateCells();
    }

    /**
     * 입력 필드(셀) 격자를 생성하고 초기화합니다.
     * @private
     */
    _initializeGrid() {
        this.container.innerHTML = '';
        this.container.style.display = 'grid';
        this.container.style.gridTemplateColumns = `repeat(${this.width}, 20px)`;
        this.container.style.gap = '1px';
        this.container.style.backgroundColor = '#333';
        this.container.style.padding = '5px';
        this.container.style.overflow = 'auto';
        this.container.style.maxHeight = '500px';
        this.container.style.maxWidth = '1000px';

        this.cells = [];

        const fragment = document.createDocumentFragment();

        for (let i = 0; i < this.width * this.height; i++) {
            const cell = document.createElement('input');
            cell.type = 'text';
            cell.maxLength = 2;
            cell.className = 'hex-cell';
            cell.style.width = '20px';
            cell.style.height = '20px';
            cell.style.fontSize = '9px';
            cell.style.textAlign = 'center';
            cell.style.border = 'none';
            cell.style.padding = '0';
            cell.dataset.index = i;

            cell.oninput = (e) => this._handleCellInput(i, e.target.value);

            this.cells.push(cell);
            fragment.appendChild(cell);
        }

        this.container.appendChild(fragment);
    }

    /**
     * 특정 셀의 입력 값을 처리합니다.
     * @param {number} index - 셀 인덱스
     * @param {string} value - 입력된 값
     * @private
     */
    _handleCellInput(index, value) {
        const newVal = value.toUpperCase().padStart(2, '0');
        if (!/^[0-9A-F]{2}$/.test(newVal)) {
            return;
        }

        this.updateData(index, newVal);
    }

    /**
     * 현재 데이터를 기반으로 모든 셀의 시각적 상태를 업데이트합니다.
     * @private
     */
    _updateCells() {
        const updates = [];

        for (let i = 0; i < this.width * this.height; i++) {
            const hex = this.currentData.substring(i * 2, i * 2 + 2) || "00";
            const cell = this.cells[i];

            if (cell.value !== hex) {
                cell.value = hex;
                const colorIdx = parseInt(hex, 16);
                const bgColor = colorIdx === 0 ? 'transparent' : (this.palette[colorIdx] || '#000');
                const textColor = this.isDark(this.palette[colorIdx]) ? '#fff' : '#000';

                updates.push(() => {
                    cell.style.backgroundColor = bgColor;
                    cell.style.color = textColor;
                });
            }
        }

        requestAnimationFrame(() => {
            updates.forEach(fn => fn());
        });
    }

    /**
     * 변경 사항과 무관하게 모든 셀을 강제로 다시 그립니다.
     * @private
     */
    _forceUpdateAllCells() {
        const updates = [];

        for (let i = 0; i < this.width * this.height; i++) {
            const hex = this.currentData.substring(i * 2, i * 2 + 2) || "00";
            const cell = this.cells[i];
            cell.value = hex;
            const colorIdx = parseInt(hex, 16);
            const bgColor = colorIdx === 0 ? 'transparent' : (this.palette[colorIdx] || '#000');
            const textColor = this.isDark(this.palette[colorIdx]) ? '#fff' : '#000';

            updates.push(() => {
                cell.style.backgroundColor = bgColor;
                cell.style.color = textColor;
            });
        }

        requestAnimationFrame(() => {
            updates.forEach(fn => fn());
        });
    }

    /**
     * 특정 인덱스의 데이터를 업데이트하고 변경 이벤트를 발생시킵니다.
     * @param {number} index - 데이터 인덱스
     * @param {string} newVal - 새로운 16진수 값
     */
    updateData(index, newVal) {
        this.currentData = this.currentData.substring(0, index * 2) + newVal + this.currentData.substring(index * 2 + 2);

        const colorIdx = parseInt(newVal, 16);
        const cell = this.cells[index];
        if (cell) {
            cell.value = newVal;
            cell.style.backgroundColor = colorIdx === 0 ? 'transparent' : (this.palette[colorIdx] || '#000');
            cell.style.color = this.isDark(this.palette[colorIdx]) ? '#fff' : '#000';
        }

        if (this.onUpdate) this.onUpdate(this.currentData);
    }

    /**
     * 주어진 색상이 어두운 색인지 판별합니다. (텍스트 색상 결정용)
     * @param {string} hex - 16진수 색상 코드
     * @returns {boolean} 어두운 색상 여부
     */
    isDark(hex) {
        if (!hex) return false;
        const rgb = parseInt(hex.slice(1), 16);
        const r = (rgb >> 16) & 0xff;
        const g = (rgb >>  8) & 0xff;
        const b = (rgb >>  0) & 0xff;
        const luma = 0.2126 * r + 0.7152 * g + 0.0722 * b;
        return luma < 128;
    }
}
