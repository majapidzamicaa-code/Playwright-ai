import { test, expect } from '@playwright/test'

test.beforeEach(async ({ page }) => {
    await page.goto('https://testautomationpractice.blogspot.com/', { waitUntil: 'domcontentloaded' })
})

test('Verify the price of Learn Java in the book table', async ({ page }) => {
    const bookTable = page.locator('table[name="BookTable"]')
    const row = bookTable.getByRole('row').filter({
        has: page.getByRole('cell', { name: 'Learn Java', exact: true })
    })
    await expect(row).toHaveCount(1)
    await expect(row.locator('td').last()).toHaveText('500')
})

test('Verify authors and prices in the book table', async ({ page }) => {
    const bookTable = page.locator('table[name="BookTable"]')
    await expect(bookTable).toBeVisible()
    const mukeshRows = bookTable.getByRole('row').filter({
        has: page.getByRole('cell', { name: 'Mukesh', exact: true })
    })
    await expect(mukeshRows).toHaveCount(2)
    await expect(mukeshRows.locator('td:last-child')).toHaveText(['500', '3000'])
    const masterInJsRow = bookTable.getByRole('row').filter({
        has: page.getByRole('cell', { name: 'Master In JS', exact: true })
    })
    await expect(masterInJsRow.locator('td').nth(1)).toHaveText('Amit')
})
