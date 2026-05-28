const { chromium } = require('playwright');

(async () => {
    const browser = await chromium.launch({ headless: true });

    try {
        const page = await browser.newPage();

        await page.goto('https://test.netlify.app/');

        // Fill contact form
        await page.getByLabel('name').fill('Israel Israeli');
        await page.getByLabel('email').fill('israelisraeli@gmail.com');
        await page.getByLabel('phone').fill('0501234567');
        await page.getByLabel('company').fill('Israel Israeli Company');
        await page.getByLabel('website').fill('http://www.israelisraeli.co.il');
        await page.getByLabel('number of employees').selectOption('51-500');

        // Capture screenshot before submission
        await page.screenshot({ path: 'screenshot.png', fullPage: true });

        await page.getByRole('button', { name: 'Request a call back' }).click();

        await page.waitForURL('**/thank-you.html*');
        console.log('Successfully reached the thank you page!');
    } catch (error) {
        console.error('Automation failed:', error.message);
    }
    finally {
        await browser.close();
    }
})();