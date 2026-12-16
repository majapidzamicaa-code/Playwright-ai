import { test, expect } from '@playwright/test'

test.beforeEach(async ({ page }) => {
    await page.goto('https://testautomationpractice.blogspot.com/', { waitUntil: 'domcontentloaded' })
})

test('Verify text input fields accept entered values', async ({ page }) => {
    for (const [placeholder, value] of [
        ['Enter Name', 'QA Test User'], ['Enter EMail', 'qa@example.com'], ['Enter Phone', '1234567890']
    ]) {
        const field = page.getByPlaceholder(placeholder)
        await field.fill(value)
        await expect(field).toHaveValue(value)
    }
    await page.locator('#textarea').fill('Test address')
    await expect(page.locator('#textarea')).toHaveValue('Test address')
})

test('Verify radio button selection is mutually exclusive', async ({ page }) => {
    const female = page.locator('input[type="radio"][value="female"]')
    const male = page.locator('input[type="radio"][value="male"]')
    await male.check()
    await expect(male).toBeChecked()
    await female.check()
    await expect(female).toBeChecked()
    await expect(male).not.toBeChecked()
})

test('Verify checkboxes can be selected and deselected', async ({ page }) => {
    const monday = page.locator('input[type="checkbox"][value="monday"]')
    const friday = page.locator('input[type="checkbox"][value="friday"]')
    await monday.check()
    await friday.check()
    await expect(monday).toBeChecked()
    await expect(friday).toBeChecked()
    await monday.uncheck()
    await expect(monday).not.toBeChecked()
    await expect(friday).toBeChecked()
})

test('Verify country selection from dropdown', async ({ page }) => {
    await page.locator('#country').selectOption({ value: 'germany' })
    await expect(page.locator('#country')).toHaveValue('germany')
})
