

import {test, expect} from '@playwright/test'

test ("advancedInteractions", async({page})=>{

   await page.goto("https://demoqa.com/alerts")
 
   page.once('dialog', async dialog => {
 
     expect(dialog.type()).toBe('alert')
     expect(dialog.message()).toBe('You clicked a button')

     await dialog.accept()

   })

   await page.locator('#alertButton').click()

})

test (" 2 test ", async ({page})=>{

   await page.goto("https://demoqa.com/alerts")

   page.once('dialog', async dialog =>{
    await dialog.dismiss()
   })

})