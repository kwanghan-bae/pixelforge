import { App } from './core/App.js';

/**
 * UniPixel-8 에셋 제너레이터 애플리케이션의 엔트리 포인트입니다.
 * App 인스턴스를 생성하고 초기화합니다.
 */
function bootstrap() {
    if (typeof window !== 'undefined') {
        const app = new App();
        window.app = app;
        app.init().then(() => {
            window.appReady = true;
        }).catch(err => {
            console.error('[AppInitError] 애플리케이션 초기화 중 오류가 발생했습니다:', err);
        });
    }
}

// 애플리케이션 실행
bootstrap();

export { App };
