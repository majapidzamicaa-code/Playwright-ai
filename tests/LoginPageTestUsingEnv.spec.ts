import { test, expect } from '@playwright/test'
import { LoginPage } from '../pages/LoginPage'
import { getBaseUrl, getTestCredentials } from '../utils/testEnvironment'

test('Verify successful login with environment-specific credentials', { tag: ['@smoke', '@regression'] }, async ({ page }) => {
    const loginPage = new LoginPage(page)
    const { email, password } = getTestCredentials()
    await loginPage.navigate(getBaseUrl())
    await test.step('Submit valid credentials', async () => {
        await loginPage.login(email, password)
    })
    await test.step('Verify successful authentication', async () => {
        await expect(page).toHaveURL(/dashboard\/dash/)
        await expect(loginPage.signOutButton).toBeVisible()
    })
})
