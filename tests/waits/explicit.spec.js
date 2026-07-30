import {test} from "@playwright/test";
import { log } from "console";
test('explicit wait',async ({page}) => {
    test.slow();
    await page.goto('https://www.amazon.in/')
    await page.locator('//input[@id="twotabsearchtextbox"]').fill('shoes')
    await page.locator('//div[@role="row"]',{hasText:'for men'}).first().waitFor({state:'visible'})
    let all_ele=await page.locator('//div[@role="row"]').allTextContents()
    console.log(all_ele)
    await page.locator('//div[@role="new"]').first().click();
    await page.waitForLoadState('load')
    await page.locator('//h2[@class="a-carousel-card _c2Itd_carouselItem_26-CA"]').first().click(); 
   
})