/**
 * Fuse.js: 퍼지 검색 라이브러리
 */

export class Fuse {
    /**
     * 퍼지 검색 실행
     * @param {string} query - 검색어
     * @param {Array} items - 검색 대상 배열
     * @returns {Array} 검색 결과
     */
    static search(query, items) {
        if (!query || !items || !items.length) return [];

        const queryLower = query.toLowerCase();
        
        // 점수가 없는 경우 전체 반환
        if (!queryLower) {
            return items.map(item => ({
                ...item,
                score: 1 // 전체 매칭
            }));
        }

        // 퍼지 점수 검색
        let scores = items.map(item => {
            let score = 0;
            const nameLower = (item.name || '').toLowerCase();
            
            // 이름 정확 일치 (50점)
            if (queryLower.includes(nameLower)) {
                score += 50;
            }
            
            // 설명 검색 (20점)
            if (queryLower.includes((item.description || '').toLowerCase())) {
                score += 20;
            }
            
            // 카테고리 검색 (10점)
            if (item.category && queryLower.includes(item.category.toLowerCase())) {
                score += 10;
            }
            
            return score;
        });

        // 점수가 있는 항목만 필터링
        const filtered = items.filter(item => {
            const itemLower = (item.name || '').toLowerCase();
            return itemLower.includes(queryLower) || 
                   queryLower.includes((item.description || '').toLowerCase()) ||
                   (item.category && queryLower.includes(item.category.toLowerCase()));
        });

        // 점수가 있는 항목만 정렬
        return scores
            .filter((a, b) => b.score - a.score)
            .map(result => ({ ...result, score: result.score }));
    }
}

export default Fuse;
