/**
 * 아이템 정보를 바탕으로 이미지 검색 쿼리를 생성합니다.
 * @param {Object} item - 검색할 아이템 객체
 * @param {string} item.name - 아이템 이름
 * @param {string} [item.keywords] - 쉼표로 구분된 키워드 문자열
 * @param {string} [item.period] - 시대/배경 정보
 * @returns {string} 생성된 검색 쿼리 문자열
 */
export function buildSearchQuery(item) {
  const { name, keywords, period } = item;

  const terms = [name];
  if (keywords && keywords.length > 0) {
    const keywordStr = keywords.replace(/["']/g, '');
    terms.push(...keywordStr.split(',').slice(0, 2).map(k => k.trim()));
  }

  if (period && period !== 'common') {
    terms.push(period);
  }

  const searchTerm = terms.join(' ');
  return `${searchTerm} pixel art reference`;
}

/**
 * 파일명으로 사용할 수 있도록 문자열을 정제합니다.
 * 특수문자를 언더스코어로 변경하고 길이를 제한합니다.
 * @param {string} name - 정제할 원본 문자열
 * @returns {string} 정제된 파일명 문자열
 */
export function sanitizeFilename(name) {
  return name
    .replace(/[^a-zA-Z0-9가-힣_-]/g, '_')
    .substring(0, 100);
}
