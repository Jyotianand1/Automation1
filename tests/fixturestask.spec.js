
import { test } from '@playwright/test';
// 1st test - page fixture
test('page fixture', async ({ page }) => {
    test.setTimeout(60000);
    await page.goto('https://www.amazon.com');
    await page.goto('https://www.flipkart.com');
});

// 2nd test - browser fixture
test.only('browser fixture', async ({ browser }) => {
    test.setTimeout(60000);
    let context = await browser.newContext();
    let page1 = await context.newPage();
    await page1.goto('https://www.swiggy.com');

    let context2 = await browser.newContext();
    let page2 = await context2.newPage();
    await page2.goto('https://www.myntra.com');
});
//3rd test- 

test('browser fixture2', async ({ browser }) => {
    test.setTimeout(60000);
    let context = await browser.newContext();  

    let page3 = await context.newPage();
    await page3.goto('https://www.blinkit.com');

    let page4 = await context.newPage();
    await page4.goto('https://www.zomato.com');

    let page5 = await context.newPage();
    await page5.goto('https://www.meesho.com');
});
