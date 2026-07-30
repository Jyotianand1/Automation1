import {test} from '@playwright/test';
test('dropdowns',async ({page}) => {
    test.slow();
    await page.goto('https://demoapps.qspiders.com/ui/dropdown?sublist=0',{waitUntil:'load'});
    //!selection the value from thselect3e dropdown through the value
    //await page.locator('//select[@id="select3"]').selectoption({value:"Canada"});

    //!selecting the value from dropdown through the text
   //await page.locator('//select[@id="select3"]').selectoption('China');

       //!selecting the value from dropdown through the index
   await page.locator('//select[@id="select3"]').selectOption({index:3});

    //await page.goto('https://www.amazon.in/',{waitUntil:'load'}); 
//await page.locator('//a[text()="Price: High to Low"]').click();
})

test('select',async ({page}) => {
    await page.goto('https://www.amazon.in/s?k=shoes&s=relevanceblender&crid=38Y9H2TFPGVVX&qid=1782788266&sprefix=shoes%2Caps%2C227&ref=sr_st_relevanceblender&ds=v1%3Aif52kmmr1m1%2B%2FEy6XqcytI0564FaFMin62fAwrGVQVo',{waitUntil:'load'});
   //await page.locator('//select[@id="s-result-sort-select"]').selectOption({value:'relevanceblender'});
   await page.locator('//span[text()="Featured"]').click();
      await page.locator('//a[text()="Newest Arrivals"]').click();

})
test.only('multi select',async ({page}) => {
    test.slow();
    await page.goto('https://demoapps.qspiders.com/ui/dropdown/multiSelect?sublist=1',{waitUntil:'load'});
      await page.locator('//select[@id="select-multiple-native"]').selectOption([{value:'Fjallraven - Foldsac...|Mens Casual Premium...|Mens Cotton Jacket...'}]);
      await page.locator('//button[text()="Add"]').click();

})