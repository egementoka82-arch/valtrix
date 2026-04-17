import puppeteer from 'puppeteer';

(async () => {
  try {
    const browser = await puppeteer.launch({ headless: 'new' });
    const page = await browser.newPage();
    
    page.on('console', msg => {
      if (msg.type() === 'error') {
        console.log('BROWSER_ERROR_LOG:', msg.text());
      }
    });

    page.on('pageerror', error => {
      console.log('BROWSER_PAGE_ERROR:', error.message);
    });

    await page.goto('http://localhost:5175', { waitUntil: 'domcontentloaded', timeout: 5000 });
    
    // Wait for dynamic React mount
    await new Promise(r => setTimeout(r, 2000));
    
    await browser.close();
    console.log('TEST_COMPLETE');
  } catch (err) {
    console.log('TEST_ERROR:', err.message);
  }
})();
