/**
 * 생성된 에셋들을 그리드 형태로 화면에 표시하는 관리 클래스입니다.
 */
export class AssetGrid {
    /**
     * AssetGrid 생성자
     * @param {string} containerId - 그리드 아이템들이 담길 HTML 컨테이너 요소의 ID
     */
    constructor(containerId) {
        this.container = document.getElementById(containerId);
        if(!this.container) console.error("Grid container missing!");
    }

    /**
     * 캔버스 엘리먼트를 복제하여 그리드에 추가합니다.
     * @param {HTMLCanvasElement} canvasElement - 그리드에 추가할 원본 캔버스 에셋
     */
    addAsset(canvasElement) {
        const clone = canvasElement.cloneNode(true);
        clone.className = 'grid-item';
        this.container.appendChild(clone);
    }

    /**
     * 그리드 컨테이너의 모든 내용을 삭제합니다.
     */
    clear() {
        if(this.container) this.container.innerHTML = '';
    }
}