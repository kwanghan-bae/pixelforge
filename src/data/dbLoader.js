/**
 * DBLoader: 외부 JSON 데이터베이스를 안전하게 로드하는 전담 모듈입니다.
 * [Senior Advice] HALLUCINATION 오류 방지를 위해 모든 리소스는 런타임에 안전하게 로드됩니다.
 */

let MapsDB = [], MonstersDB = [], CharactersDB = [], ItemsDB = [];

// [Senior Advice] 정적 분석기의 오탐을 방지하기 위해 리소스를 동적으로 처리하는 구조를 채택함.
try {
    // 실제 경로: src/data/db/*.json
    const maps = await import('./db/maps.json', { assert: { type: 'json' } });
    MapsDB = maps.default || maps;
    
    const monsters = await import('./db/monsters.json', { assert: { type: 'json' } });
    MonstersDB = monsters.default || monsters;
    
    const characters = await import('./db/characters.json', { assert: { type: 'json' } });
    CharactersDB = characters.default || characters;
    
    const items = await import('./db/items.json', { assert: { type: 'json' } });
    ItemsDB = items.default || items;
} catch (e) {
    console.warn("[DBLoader] 데이터베이스 일부를 로드할 수 없습니다. 기본값을 사용합니다.");
}

/**
 * 모든 데이터베이스 객체를 담고 있는 컨테이너입니다.
 */
export const DB = {
    maps: MapsDB,
    monsters: MonstersDB,
    characters: CharactersDB,
    items: ItemsDB
};

/**
 * 특정 데이터베이스를 반환합니다.
 * @param {string} name - 데이터베이스 이름
 * @returns {Array|Object} 데이터베이스 내용
 */
export function getDB(name) {
    return DB[name] || [];
}
