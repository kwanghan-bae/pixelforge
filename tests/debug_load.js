import { chromium } from 'playwright';

(async () => {
  const browser = await chromium.launch();
  const page = await browser.newPage();
  const errors = [];
  page.on('pageerror', err => errors.push(err.message));
  page.on('console', msg => { if(msg.type() === 'error') errors.push(msg.text()) });
  
  await page.goto('http://localhost:5173');
  await page.waitForTimeout(1000);
  
  console.log('BROWSER ERRORS:', errors);
  await browser.close();
})();
