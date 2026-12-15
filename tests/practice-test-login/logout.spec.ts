import { expect } from '@playwright/test'
import { test } from '../practiceTestLogin.fixture'
import { practiceTestLoginData } from './practice-test-login.data'

test.describe('Logout', { tag: '@ai-generated' }, () => {
    test('14. Logout link behavior', async ({ page, loginPage }) => {
        await expect(page).toHaveURL(practiceTestLoginData.successUrl)

        await page.getByRole('link', { name: 'Log out' }).click()

        await expect(page).toHaveURL(practiceTestLoginData.loginUrl)
        await expect(page.locator('#username')).toBeEmpty()
        await expect(page.locator('#password')).toBeEmpty()
        await expect(loginPage.errorMessage).toHaveText(practiceTestLoginData.usernameError)
        await expect(page.getByRole('heading', { name: 'Logged In Successfully' })).toHaveCount(0)
    })
})
