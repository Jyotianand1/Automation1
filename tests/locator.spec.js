import {test} from '@playwright/test'
test ('css locator',async ({page}) => {
    await page.goto('https://demoapps.qspiders.com/ui?scenario=1')
   await page.locator('//contains').click();
})


