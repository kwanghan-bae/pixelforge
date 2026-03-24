import { MaskManager } from './core/MaskManager.js';

/**
 * 마스크 기능을 테스트하기 위한 전역 버튼 요소입니다.
 * @type {HTMLButtonElement}
 */
const testButton = document.createElement('button');
testButton.textContent = '마스크 테스트';
testButton.style.cssText = 'margin: 10px; padding: 10px; cursor: pointer;';
testButton.addEventListener('click', () => {
  maskManager.loadAll().then(() => {
    console.log('마스크 로드 완료:', maskManager.masks.size);
    
    const charMasks = Array.from(maskManager.masks.keys())
      .filter(k => k.startsWith('character'));
    
    console.log('캐릭터 마스크 수:', charMasks.length);
    console.log('샘플 5개:', charMasks.slice(0, 5));
  });
});

document.querySelector('.panel-left').appendChild(testButton);

export { testButton };
