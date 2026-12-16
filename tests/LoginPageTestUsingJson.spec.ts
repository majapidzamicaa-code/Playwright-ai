import { test, expect } from '@playwright/test'
import { LoginPage } from '../pages/LoginPage'
import { getTestCredentials } from '../utils/testEnvironment'
import loginData from '../testdata/login.json'

test.describe('Login using JSON test data', () => {
    test('Verify successful login using JSON test data', async ({ page }) => {
        const loginPage = new LoginPage(page)
        const { email, password } = getTestCredentials()
        await loginPage.navigate(loginData.url)
        await loginPage.login(email, password)
        await expect(page).toHaveURL(/dashboard\/dash/)
        await expect(loginPage.signOutButton).toBeVisible()
    })

    test('Verify login is rejected with an incorrect password', async ({ page }) => {
        const loginPage = new LoginPage(page)
        const { email } = getTestCredentials()
        await loginPage.navigate(loginData.url)
        await loginPage.login(email, loginData.incorrectPassword)
        await expect(loginPage.errorMessage).toHaveText('Incorrect email or password.')
        await expect(loginPage.signOutButton).not.toBeVisible()
    })
})
