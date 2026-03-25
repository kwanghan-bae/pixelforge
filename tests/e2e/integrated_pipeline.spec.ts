import { test, expect } from '@playwright/test';
import fs from 'node:fs';
import path from 'node:path';
import pixelmatch from 'pixelmatch';
import { PNG } from 'pngjs';

function parseCsv(value: string | null, fallback: string[]): string[] {
    if (!value) return fallback;
    const items = value
        .split(',')
        .map(s => s.trim())
        .filter(Boolean);
    return items.length > 0 ? items : fallback;
}

function parseIntCsv(value: string | null, fallback: number[]): number[] {
    if (!value) return fallback;
    const items = value
        .split(',')
        .map(s => Number.parseInt(s.trim(), 10))
        .filter(n => !Number.isNaN(n));
    return items.length > 0 ? items : fallback;
}

test('통합 파이프라인: 웹 캔버스 출력과 CLI(NodeRenderer) 출력 픽셀 비교', async ({ page }) => {
    test.setTimeout(240000);
    const params = new URLSearchParams(process.env.INTEGRATED_COMPARE || '');
    const generators = parseCsv(params.get('generators'), ['building', 'nature', 'weapon']);
    const seeds = parseIntCsv(params.get('seeds'), [1, 2, 3]);

    const threshold = Number.parseFloat(params.get('threshold') || '0.2');
    const maxDiffPixels = Number.parseInt(params.get('maxDiffPixels') || '1000', 10);

    const outDir = path.resolve('test-results/integrated-pipeline');
    fs.mkdirSync(outDir, { recursive: true });

    for (const generator of generators) {
        for (const seed of seeds) {
            const caseDir = path.join(outDir, `${generator}_${seed}`);
            if (fs.existsSync(caseDir)) fs.rmSync(caseDir, { recursive: true, force: true });
            fs.mkdirSync(caseDir, { recursive: true });

            const cliOutDir = path.join(caseDir, 'cli');
            fs.mkdirSync(cliOutDir, { recursive: true });

            const runner = await import('node:child_process');
            await page.goto(`/?mode=ulw&gen=${generator}&seed=${seed}`);
            await page.waitForLoadState('networkidle');
            const canvasLocator = page.locator('#unipixel-canvas');
            await expect(canvasLocator).toBeVisible();

            const webCanvasSize = await canvasLocator.evaluate(el => {
                if (!(el instanceof HTMLCanvasElement)) return null;
                return { width: el.width, height: el.height };
            });
            expect(webCanvasSize).not.toBeNull();

            const result = runner.spawnSync(
                process.execPath,
                [
                    'src/cli.js',
                    '--out',
                    cliOutDir,
                    '--count',
                    '1',
                    '--type',
                    generator,
                    '--mode',
                    'ulw',
                    '--width',
                    String((webCanvasSize as { width: number; height: number }).width),
                    '--height',
                    String((webCanvasSize as { width: number; height: number }).height)
                ],
                { encoding: 'utf-8' }
            );

            expect(result.status).toBe(0);

            const cliTypeDir = path.join(cliOutDir, generator);
            const cliFiles = fs
                .readdirSync(cliTypeDir)
                .filter(f => f.toLowerCase().endsWith('.png'))
                .map(f => path.join(cliTypeDir, f));

            expect(cliFiles.length).toBeGreaterThan(0);

            const cliPngBuffer = fs.readFileSync(cliFiles[0]);
            const cliPng = PNG.sync.read(cliPngBuffer);

            const webPngBytesPath = path.join(caseDir, 'web_bytes.png');
            const webBytes = await page.evaluate(() => {
                const c = document.querySelector('#unipixel-canvas');
                if (!c) return null;
                if (!(c instanceof HTMLCanvasElement)) return null;
                const dataUrl = c.toDataURL('image/png');
                const comma = dataUrl.indexOf(',');
                if (comma === -1) return null;
                const b64 = dataUrl.slice(comma + 1);
                const binary = atob(b64);
                const bytes = new Array(binary.length);
                for (let i = 0; i < binary.length; i += 1) bytes[i] = binary.charCodeAt(i);
                return bytes;
            });

            expect(webBytes).not.toBeNull();
            fs.writeFileSync(webPngBytesPath, Buffer.from(webBytes as number[]));

            const webPng = PNG.sync.read(fs.readFileSync(webPngBytesPath));

            expect(webPng.width).toBe(cliPng.width);
            expect(webPng.height).toBe(cliPng.height);

            const diff = new PNG({ width: webPng.width, height: webPng.height });
            const diffPixels = pixelmatch(webPng.data, cliPng.data, diff.data, webPng.width, webPng.height, { threshold });

            expect(diffPixels).toBeLessThanOrEqual(maxDiffPixels);
        }
    }
});
