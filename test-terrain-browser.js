import { chromium } from 'playwright';
(async () => {
  const browser = await chromium.launch();
  const page = await browser.newPage();
  page.on('console', msg => console.log('BROWSER CONSOLE:', msg.text()));
  page.on('pageerror', error => console.error('BROWSER ERROR:', error));
  
  await page.goto('http://localhost:5175');
  await page.waitForFunction(() => window.appReady === true);
  
  await page.evaluate(async () => {
    // Select Terrain
    const genIndex = window.app.generators.findIndex(g => g.getId() === 'generators.terrain');
    window.app.selectGenerator(genIndex);
    await window.app.regenerate();
  });
  
  await page.waitForTimeout(3000);
  await browser.close();
})();
