import {test} from '@playwright/test'
test('page.on',async ({page}) => {
    test.slow()
 await page.goto('https://www.way2automation.com/way2auto_jquery/alert.php#load_box')
 page.once('dialog',async (dialog) => {
    //!print the message of the dialog box
    let msg=dialog.message()
    console.log(msg);
    await dialog.accept('Jyoti')

 })
    await page.locator("//a[text()='Input Alert']").click()
      const frame = page.frameLocator('#example-1-tab-2 iframe'); 
       await frame.getByRole('button', {name: 'Click the button to demonstrate the Input box.'}).click();
    await page.waitForTimeout(3000)
    const msg = await frame.locator('#demo').innerText();
    console.log('Message displayed:', msg);
})
