import {test} from '@playwright/test'

test('iframe',async ({page}) => {
    await page.goto('https://www.flipkart.com/')
    //await page.locator('#username').fill('sdf')
    //!contentFrame()
    const frame = page.frameLocator('iframe[title="Search for Products, Brands and More"]');
       //await page.getByTitle('X').click();
       test.slow()
    //await page.getByRole('button', { name: 'X' }).click();
    await page.keyboard.press('Escape');
    await frame.locator('input[name="q"]').fill('iPhone');
    await page.waitForLoadState()

})