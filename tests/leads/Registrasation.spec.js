// import {test ,expect} from '@playwright/test'
import login from '../../testdata/register/register.json'
import { loginclass } from '../../testdata/pages/register.js';
import {test ,expect} from '../../fixtures/register'

test('pom',async ({page}) => {
    let signin = new loginclass(page);
    await page.goto(login.url)
    
  await page.getByRole('link', { name: 'Signup / Login' }).click();
    await signin.username.fill(login.username)
    await signin.email.fill(login.email)
    await signin.button.click()
})

test('Register using JSON data',async ({page}) => {
    test.slow()
  let sign=new loginclass(page)
  await sign.launchurl(login.url)
  await page.getByRole('link', { name: 'Signup / Login' }).click();
  await sign.details(login.username,login.email)
  //await sign.button.click();
  await expect(page.locator("//b[text()='Enter Account Information']")).toHaveText('Enter Account Information');
  await page.locator('//input[@id="id_gender2"]').check()
  await sign.pwd(login.password)
  console.log(login.password);
if (!login.password) {
throw new Error('Password is missing in test data');
}
  await page.locator('#days').selectOption('20')
  await page.locator('#months').selectOption('July')
  await page.locator('#years').selectOption('1994')
  await sign.addressinfo(login)
 await page.waitForTimeout(5000)
})

test.only('login fixture',async ({loginpage}) => {
    test.slow()
await loginpage.launchurl(login.url);
 await loginpage.page.getByRole('link', { name: 'Signup / Login' }).click();
  await loginpage.details(login.username,login.email);
  await expect(loginpage.page.locator("//b[text()='Enter Account Information']")).toHaveText('Enter Account Information');
    await loginpage.page.locator('//input[@id="id_gender2"]').check()
 await loginpage.pwd(login.password);
  console.log(login.password);
if (!login.password) {
throw new Error('Password is missing in test data');
}
await loginpage.addressinfo(login);
await loginpage.page.waitForTimeout(5000);
}) 
