
import { test } from '@playwright/test';

test.describe('all test blocks', async () => {
    //!test.describe -which is used to group a related test blocks under one test 
    test('annotations',async () => {
        test.fixme()
        //test.fixme()- will temporarly skip that particular block
        console.log('test block1');
    })

    test('annotations2',async () => {
        test.setTimeout(120000)
        //if this test block is taking 2 mintes
        console.log('test block2');
    })
      test('annotations3',async () => {
       await test.skip()
        //to skip anyof the test blocks we will use this 
        console.log('test block3');
    })
          test('annotations4',async () => {
       test.slow()
        //when a particular test block is taking more time to execute around 60 sec
        //we at the time test will get failed to overcome this issue we can use test.slow() which will multiply the def.
        console.log('test block4');
    })

    test('annotations5',async () => {
        console.log('test block5');
    })
       test('annotations6',async () => {
        console.log('test block6');
    })
})
