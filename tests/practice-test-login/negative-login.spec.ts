import { test, expect } from '@playwright/test'
import { PracticeTestLoginPage } from '../../pages/PracticeTestLoginPage'
import { practiceTestLoginData } from './practice-test-login.data'

const negativeLoginCases = [
    {
        title: 'TC02 - Verify login is rejected with an invalid username',
        username: practiceTestLoginData.invalidUsername,
        password: practiceTestLoginData.validPassword,
        expectedError: practiceTestLoginData.usernameError
    },
    {
        title: 'TC03 - Verify login is rejected with an invalid password',
        username: practiceTestLoginData.validUsername,
        password: practiceTestLoginData.invalidPassword,
        expectedError: practiceTestLoginData.passwordError
    },
    {
        title: 'TC09 - Verify username case sensitivity',
        username: practiceTestLoginData.caseSensitiveUsername,
        password: practiceTestLoginData.validPassword,
        expectedError: practiceTestLoginData.usernameError
    },
    {
        title: 'TC10 - Verify password case sensitivity',
        username: practiceTestLoginData.validUsername,
        password: practiceTestLoginData.caseSensitivePassword,
        expectedError: practiceTestLoginData.passwordError
    }
]

test.describe('Negative login', { tag: '@ai-generated' }, () => {
    let loginPage: PracticeTestLoginPage

    test.beforeEach(async ({ page }) => {
        loginPage = new PracticeTestLoginPage(page)
        await loginPage.navigate()
        await expect(page.locator('#username')).toBeEmpty()
        await expect(page.locator('#password')).toBeEmpty()
    })

    for (const scenario of negativeLoginCases) {
        test(scenario.title, async ({ page }) => {
            await loginPage.login(scenario.username, scenario.password)

            await expect(page).toHaveURL(practiceTestLoginData.loginUrl)
            await expect(loginPage.errorMessage).toHaveText(scenario.expectedError)
            await expect(page.getByRole('heading', { name: 'Logged In Successfully' })).toHaveCount(0)
            await expect(page.getByRole('link', { name: 'Log out' })).toHaveCount(0)
        })
    }

    test('TC05 - Verify login is rejected when username is empty', async ({ page }) => {
        await loginPage.enterPassword(practiceTestLoginData.validPassword)
        await loginPage.clickSubmit()

        await expect(page).toHaveURL(practiceTestLoginData.loginUrl)
        await expect(loginPage.errorMessage).toHaveText(practiceTestLoginData.usernameError)
        await expect(loginPage.successHeading).toHaveCount(0)
        await expect(page.getByRole('link', { name: 'Log out' })).toHaveCount(0)
    })

    test('TC06 - Verify login is rejected when password is empty', async ({ page }) => {
        await loginPage.enterUsername(practiceTestLoginData.validUsername)
        await loginPage.clickSubmit()

        await expect(page).toHaveURL(practiceTestLoginData.loginUrl)
        await expect(loginPage.errorMessage).toHaveText(practiceTestLoginData.passwordError)
        await expect(loginPage.successHeading).toHaveCount(0)
        await expect(page.getByRole('link', { name: 'Log out' })).toHaveCount(0)
    })
})
