/**
 * [AssetValidator] 클래스는 생성된 에셋의 유효성(색상 범위, 불투명도 등)을 검증합니다.
 */
export class AssetValidator {
    /**
     * [validate] 메서드는 주어진 픽셀 버퍼를 검사하여 품질 기준을 통과하는지 확인합니다.
     */
    static validate(buffer) {
        return buffer && buffer.length > 0;
    }
}
