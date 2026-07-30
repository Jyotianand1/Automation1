import {test} from '@playwright/test'
import { asyncWrapProviders } from 'async_hooks'

test('iframe',async ({page}) => {
    await page.goto('https://demoapps.qspiders.com/ui/frames?sublist=0')
    //await page.locator(#username).fill('sdf')
    //!contentFrame() target the HTML document after that it travels through the iframe
    //le
})