import {test} from '@playwright/test'

test('TC_Register',async ({page}) => {
    test.slow()
    await page.goto('https://automationexercise.com/')
    await page.getByRole('link', { name: 'Signup / Login' }).click();
     await page.waitForLoadState()
     let msg= await page.locator("//h2[text()='New User Signup!']").textContent();
   if(msg===`New User Signup!`)
    console.log("True");
else
    console.log("false");
})
