import { test, expect } from '@playwright/test'
import { PracticeTestLoginPage } from '../../pages/PracticeTestLoginPage'
import { practiceTestLoginData } from './practice-test-login.data'

const boundaryCases = [
    {
        title: 'TC07 - Verify username validation with surrounding whitespace',
        username: practiceTestLoginData.usernameWhitespace,
        password: practiceTestLoginData.validPassword,
        expectedError: practiceTestLoginData.usernameError
    },
    {
        title: 'TC08 - Verify password validation with surrounding whitespace',
        username: practiceTestLoginData.validUsername,
        password: practiceTestLoginData.passwordWhitespace,
        expectedError: practiceTestLoginData.passwordError
    }
]

test.describe('Login input validation', { tag: '@ai-generated' }, () => {
    let loginPage: PracticeTestLoginPage

    test.beforeEach(async ({ page }) => {
        loginPage = new PracticeTestLoginPage(page)
        await loginPage.navigate()
        await expect(page.locator('#username')).toBeEmpty()
        await expect(page.locator('#password')).toBeEmpty()
    })

    test('TC04 - Verify login is rejected when both credentials are empty', async ({ page }) => {
        await loginPage.clickSubmit()

        await expect(page).toHaveURL(practiceTestLoginData.loginUrl)
        await expect(loginPage.errorMessage).toHaveText(practiceTestLoginData.usernameError)
        await expect(loginPage.successHeading).toHaveCount(0)
        await expect(page.getByRole('link', { name: 'Log out' })).toHaveCount(0)
    })

    for (const scenario of boundaryCases) {
        test(scenario.title, async ({ page }) => {
            await loginPage.enterUsername(scenario.username)
            await loginPage.enterPassword(scenario.password)
            await expect(page.locator('#username')).toHaveValue(scenario.username)
            await expect(page.locator('#password')).toHaveValue(scenario.password)
            await loginPage.clickSubmit()

            await expect(page).toHaveURL(practiceTestLoginData.loginUrl)
            await expect(loginPage.errorMessage).toHaveText(scenario.expectedError)
            await expect(loginPage.successHeading).toHaveCount(0)
            await expect(page.getByRole('link', { name: 'Log out' })).toHaveCount(0)
        })
    }
})
