import { test, expect } from '@playwright/test'

test.describe('JavaScript dialogs', () => {
    test.beforeEach(async ({ page }) => {
        await page.goto('https://demoqa.com/alerts', { waitUntil: 'domcontentloaded' })
    })

    test('Verify alert message and acceptance', async ({ page }) => {
        const dialogPromise = page.waitForEvent('dialog').then(async dialog => {
            const type = dialog.type()
            const message = dialog.message()
            await dialog.accept()
            return { type, message }
        })
        const [dialog] = await Promise.all([dialogPromise, page.locator('#alertButton').click()])
        expect(dialog.type).toBe('alert')
        expect(dialog.message).toBe('You clicked a button')
    })

    test('Verify confirmation dialog cancellation', async ({ page }) => {
        const dialogPromise = page.waitForEvent('dialog').then(async dialog => {
            const type = dialog.type()
            const message = dialog.message()
            await dialog.dismiss()
            return { type, message }
        })
        const [dialog] = await Promise.all([dialogPromise, page.locator('#confirmButton').click()])
        expect(dialog.type).toBe('confirm')
        expect(dialog.message).toBe('Do you confirm action?')
        await expect(page.locator('#confirmResult')).toHaveText('You selected Cancel')
    })
})
