import {test as base,expect} from '@playwright/test'
import { loginclass } from '../testdata/pages/register'
import login from '../testdata/register/register.json'

export let test = base.extend({
    loginpage: async ({page},use) => {
        let loginpage = new loginclass(page)
        await loginpage.launchurl(login.url)
        await page.getByRole('link', { name: 'Signup / Login' }).click();
        await loginpage.details(login.username,login.email)
        await expect(page.locator("//b[text()='Enter Account Information']")).toHaveText('Enter Account Information');
        await page.locator('#id_gender2').check();
        await loginpage.pwd(login.password);
        await page.locator('#days').selectOption('20');
        await page.locator('#months').selectOption('July');
        await page.locator('#years').selectOption('1994');
        await use(loginpage)
 }
}) 
export { expect };