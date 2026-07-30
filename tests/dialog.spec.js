import {test} from '@playwright/test'

test('dialogs',async ({page}) => {
    test.slow()
    await page.goto('https://testautomationpractice.blogspot.com/')
    await page.getByRole('button',{name:'Simple Alert'}).click()
    await page.waitForTimeout(3000)
    await page.getByRole('button',{name:'Confirmation Alert'}).click()
    await page.waitForTimeout(3000)
    await page.getByRole('button',{name:'Prompt Alert'}).click()
    await page.waitForTimeout(3000)  
    
    //!by defaultly playwright will cancel the dialog boxes
    //!to handle the dialog boxes we have use the event liseners
    //~page.once
     //~page.on
})

test('page.on',async ({page}) => {
    test.slow()
 await page.goto('https://testautomationpractice.blogspot.com/')
 page.once('dialog',async (dialog) => {
    //!print the message of the dialog box
    let msg=await dialog.message()
    console.log(msg);
    await dialog.accept()
 })
    await page.getByRole('button',{name:'Simple Alert'}).click()
    await page.getByRole('button',{name:'Confirmation Alert'}).click()
    await page.waitForTimeout(3000)
})

test('alert box',async ({page}) => {
    test.slow()
     await page.goto('https://testautomationpractice.blogspot.com/')
 page.once('dialog',async (dialog) => {
    //!print the message of the dialog box
    let msg=await dialog.message()
    console.log(msg);
    await dialog.accept()
    let type=dialog.type()
    console.log(type);
    
 })
 await page.getByRole('button',{name:'Confirmation Alert'}).click()
})

test('prompt box',async ({page}) => {
    test.slow()
      await page.goto('https://testautomationpractice.blogspot.com/')
    page.once('dialog',async (dialog) => {
    //!print the message of the dialog box
    let msg=await dialog.message()
    console.log(msg);
    dialog.accept('Jyoti')
    let type=dialog.type()
    console.log(type);
 })
  await page.getByRole('button',{name:'Prompt Alert'}).click()
})

test('multiple dialog boxes',async ({page}) => {
    test.slow()
      await page.goto('https://testautomationpractice.blogspot.com/')
      page.on('dialog',async (dialog) => {
        let type=dialog.type()
        if(type=='prompt'){
            dialog.accept('tom')
        }else{
            dialog.accept()
        }
        
      })
          await page.getByRole('button',{name:'Simple Alert'}).click()
    await page.waitForTimeout(3000)
    await page.getByRole('button',{name:'Confirmation Alert'}).click()
    await page.waitForTimeout(3000)
    await page.getByRole('button',{name:'Prompt Alert'}).click()
    await page.waitForTimeout(3000)  
})