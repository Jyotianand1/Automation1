import {test} from '@playwright/test'

test.only('',async ({page}) => {
    test.slow()
    await page.goto('https://demoapps.qspiders.com/ui/browser/newTab?sublist=1')
    //!page.waitForEventbwhich will trigger the new tab]
    //![popup] is a variable which is completly storing the action
    //!waitForEvent('popup) it is the event which is getting triggered.
let [popup]=await Promise.all([page.waitForEvent('popup'),page.getByRole('button',{name:'view more'}).first().click()])
    await popup.getByRole('button',{name:'Add to Cart'}).click()//we have to use the popup variable because the 
    // complete url will be stored in tht variable and we have to perform the action in that url
console.log(popup.url());
//await page.bringToFront()
await page.waitForLoadState()

})

// test('amazon',async ({page}) => {
//     await page.goto('https://www.amazon.in/s?k=shoes&crid=3GJ6BSPTIUEAX&sprefix=sho%2Caps%2C260&ref=nb_sb_ss_mvt-t11-ranker_ci_hl-bn-left_1_3')
//     let [a]=await Promise.all([page.waitForEvent('popup'),page.locator('//div[')])
// })
