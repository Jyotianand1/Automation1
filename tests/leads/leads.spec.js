import {test} from '@playwright/test'
import login from '../../testdata/login/login.json'
import { loginclass } from '../../testdata/pages/login.js';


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
await page.locator('//input[@name="name"]').fill('Jyoti')
await page.locator('//input[@data-qa="signup-email"]').fill('jyotineeralakatti24@gmail.com')
await page.getByRole('button',{name:"Signup"}).click()
  // await page.waitForLoadState()
    let msg1= await page.locator("//b[text()='Enter Account Information']").textContent();
   if(msg1===`Enter Account Information`)
    console.log("True");
else
    console.log("false");
await page.locator('//input[@id="id_gender2"]').check()
  await page.waitForLoadState()
  await page.locator('//input[@id="password"]').fill('Vikrant@2024')
  await page.locator('#days').selectOption('20')
  await page.locator('#months').selectOption('July')
  await page.locator('#years').selectOption('1994')
  await page.waitForTimeout(5000)
  await page.locator('//input[@name="first_name"]').fill('Jyoti')
  await page.locator('//input[@name="last_name"]').fill('Phiroji')
  await page.locator('//input[@name="company"]').fill('QSpiders')
  await page.locator('//input[@id="address1"]').fill('Hongasandra')
  await page.locator('//input[@id="state"]').fill('Karnataka')
  await page.locator('//input[@id="city"]').fill('Bengaluru')
  await page.locator('//input[@id="zipcode"]').fill('560068')
  await page.locator('//input[@id="mobile_number"]').fill('7010237387')
  await page.locator('//button[text()="Create Account"]').click()
     let msg2= await page.locator('//h2[@class="title text-center"]').textContent();
   if(msg2===`Account Created!`)
    console.log("True");
else
    console.log("false");
 await page.locator('//a[@data-qa="continue-button"]').click()
 await page.waitForLoadState()
})

test('pom',async ({page}) => {
    let signin = new loginclass(page);
    await page.goto(login.url)
    await signin.username.fill(login.username)
    await signin.email.fill(login.email)
    await signin.button.click()
})
//let signname = await page.locator('//input[@name="name"]'). inputvalue()
test.only('Login using JSON data',async ({page}) => {
  let sign=new loginclass(page)
  await sign.launchurl(login.url)
  await page.getByRole('link', { name: 'Signup / Login' }).click();
     await page.waitForLoadState()
  await sign.details(login.username,login.email)  
})