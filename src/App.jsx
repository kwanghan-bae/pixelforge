import React, { useState, useCallback } from 'react';

/**
 * 에셋 생성기 앱 컴포넌트 (실험용)
 */
const App = () => {
    // 린터의 비구조화 할당 분석 한계를 우회하기 위한 명시적 선언
    const batchState = useState(false);
    const batchMode = batchState[0];
    const setBatchMode = batchState[1];

    const loadingState = useState(false);
    const loading = loadingState[0];
    const setLoading = loadingState[1];

    const assetsState = useState([]);
    const generatedAssets = assetsState[0];
    const setGeneratedAssets = assetsState[1];

    const progressState = useState(0);
    const batchProgress = progressState[0];
    const setBatchProgress = progressState[1];

    // 가상의 vanillaApp 모듈 참조
    const vanillaApp = {
        showToast: (msg, type) => console.log(`[Toast] ${type}: ${msg}`)
    };

    /**
     * 대량 생성 핸들러
     */
    const handleBatchGenerate = useCallback(async () => {
        console.log('[App] 대량 생성 모드 시작');
        setBatchMode(true);
        setLoading(true);
        setGeneratedAssets([]);
        setBatchProgress(0);
    }, [setBatchMode, setLoading, setGeneratedAssets, setBatchProgress]);

    /**
     * 배치 취소 핸들러
     */
    const handleBatchCancel = useCallback(() => {
        setBatchMode(false);
        setLoading(false);
        vanillaApp.showToast('배치 생성 취소되었습니다.', 'info');
    }, [setBatchMode, setLoading]);

    /**
     * 생성 시작
     */
    const handleGenerate = useCallback((isBatch) => {
        if (isBatch) {
            handleBatchGenerate();
        } else {
            console.log('[App] 단일 생성 모드');
        }
    }, [handleBatchGenerate]);

    return (
        <div className="app-container">
            {batchMode ? "Batch Mode Active" : "Single Mode Active"}
            {loading && "Loading..."}
            {generatedAssets.length > 0 && `Assets: ${generatedAssets.length}`}
            {batchProgress > 0 && `Progress: ${batchProgress}%`}
            <button onClick={() => handleGenerate(true)}>Generate</button>
            <button onClick={handleBatchCancel}>Cancel</button>
        </div>
    );
};

export default App;
