import React, { useState } from 'react';
import { FixedSizeGrid } from 'react-window';
import './AssetGallery.css';

/** 갤러리의 열 개수 */
const COLUMN_COUNT = 5;
/** 각 아이템의 크기 (픽셀 단위) */
const ITEM_SIZE = 150;

/**
 * 에셋 갤러리 컴포넌트입니다. 가상화된 그리드를 사용하여 대량의 에셋을 효율적으로 렌더링합니다.
 * @param {Object} props - 컴포넌트 속성
 * @param {Array} props.assets - 표시할 에셋 목록
 * @param {Function} props.onLoadMore - 추가 에셋 로드 함수
 * @param {boolean} props.hasMore - 추가 로드 가능 여부
 * @param {Function} props.onSelectAsset - 에셋 선택 시 호출되는 콜백
 */
const AssetGallery = ({ assets, onLoadMore, hasMore, onSelectAsset }) => {
    const [selectedIndices, setSelectedIndices] = useState(new Set());

    /** 아이템 로드 여부 확인 함수 */
    const isItemLoaded = index => !hasMore || index < assets.length;
    /** 추가 아이템 로드 실행 함수 */
    const loadMoreItems = hasMore ? onLoadMore : () => {};

    /**
     * 그리드의 각 셀(Cell)을 렌더링하는 내부 컴포넌트입니다.
     * @param {Object} cellProps - 셀 속성
     * @param {number} cellProps.columnIndex - 현재 열 인덱스
     * @param {number} cellProps.rowIndex - 현재 행 인덱스
     * @param {Object} cellProps.style - 전달된 스타일 객체
     */
    const Cell = ({ columnIndex, rowIndex, style }) => {
        /** 현재 행과 열을 기반으로 전체 배열에서의 아이템 인덱스를 계산합니다. */
        const index = rowIndex * COLUMN_COUNT + columnIndex;

        if (index >= assets.length) {
            return <div style={style} />;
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
                        className="asset-thumbnail"
                    />
                    <div className="asset-info">
                        <span className="asset-name">{asset.name}</span>
                        <span className="asset-size">{asset.width}x{asset.height}</span>
                    </div>
                </div>
            </div>
        );
    };

    /**
     * 셀 클릭 핸들러입니다. 다중 선택 및 단일 선택 로직을 포함합니다.
     * @param {number} index - 클릭된 아이템의 인덱스
     * @param {Event} event - 클릭 이벤트 객체
     */
    const handleCellClick = (index, event) => {
        if (event.shiftKey) {
            const newSelection = new Set(selectedIndices);
            const lastSelected = Array.from(selectedIndices).pop();

            if (lastSelected !== undefined) {
                const min = Math.min(lastSelected, index);
                const max = Math.max(lastSelected, index);
                for (let i = min; i <= max; i++) {
                    newSelection.add(i);
                }
            } else {
                newSelection.add(index);
            }
            setSelectedIndices(newSelection);
        } else if (event.ctrlKey || event.metaKey) {
            const newSelection = new Set(selectedIndices);
            if (newSelection.has(index)) {
                newSelection.delete(index);
            } else {
                newSelection.add(index);
            }
            setSelectedIndices(newSelection);
        } else {
            setSelectedIndices(new Set([index]));
            if (onSelectAsset) {
                onSelectAsset(assets[index]);
            }
        }
    };

    return (
        <div className="asset-gallery">
            <div className="gallery-header">
                <span className="gallery-stats">
                    선택됨: {selectedIndices.size} / {assets.length}
                </span>
            </div>
            <FixedSizeGrid
                columnCount={COLUMN_COUNT}
                columnWidth={ITEM_SIZE}
                height={window.innerHeight - 200}
                rowCount={Math.ceil(assets.length / COLUMN_COUNT)}
                rowHeight={ITEM_SIZE}
                width={COLUMN_COUNT * ITEM_SIZE}
            >
                {Cell}
            </FixedSizeGrid>
        </div>
    );
};

export default AssetGallery;
