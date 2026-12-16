import { test, expect } from '@playwright/test'

test.beforeEach(async ({ page }) => {
    await page.goto('https://testautomationpractice.blogspot.com/', { waitUntil: 'domcontentloaded' })
})

test('Verify submenu appears on mouse hover', async ({ page }) => {
    await page.getByRole('button', { name: 'Point Me' }).hover()
    await expect(page.getByRole('link', { name: 'Mobiles' })).toBeVisible()
})

test('Verify text is copied on double-click', async ({ page }) => {
    const originalText = await page.locator('#field1').inputValue()
    expect(originalText).not.toBe('')
    await page.getByRole('button', { name: 'Copy Text' }).dblclick()
    await expect(page.locator('#field2')).toHaveValue(originalText)
})

test('Verify successful drag and drop', async ({ page }) => {
    const target = page.locator('#droppable')
    await page.locator('#draggable').dragTo(target)
    await expect(target).toHaveText('Dropped!')
})
