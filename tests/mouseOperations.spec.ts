import {test,expect} from '@playwright/test'

test ("Mis operacije", async ({page})=>{

    await page.goto("https://testautomationpractice.blogspot.com/")

    await page.getByRole('button', {name: 'Point me'}).hover()
    await expect(page.getByRole('link', {name: 'Mobiles'})).toBeVisible()

    
} )


test("Verify mouse operations", async ({ page }) => {

    await page.goto("https://testautomationpractice.blogspot.com/")

    // 1. Hover

    await page.getByRole('button', { name: 'Point Me' }).hover()

    await expect(page.getByRole('link', { name: 'Mobiles' }))
        .toBeVisible()

    // 2. Double Click

    await page.getByRole('button', { name: 'Copy Text' }).dblclick()

    const originalText = await page.locator('#field1').inputValue()

    await expect(page.locator('#field2')).toHaveValue(originalText)

    // 3. Drag & Drop

    const source = page.locator('#draggable')
    const target = page.locator('#droppable')

    await source.dragTo(target)

    await expect(target).toHaveText('Dropped!')

})