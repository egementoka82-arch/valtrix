import { chromium } from 'playwright';

(async () => {
  const browser = await chromium.launch();
  const page = await browser.newPage();
  page.on('pageerror', err => console.log('ERROR:', err.message));
  page.on('console', msg => console.log('CONSOLE:', msg.text()));
  await page.goto('http://localhost:5175');
  await page.waitForTimeout(2000);
  await browser.close();
})();
