import { test, expect } from '@playwright/test'
import { PracticeTestLoginPage } from '../../pages/PracticeTestLoginPage'
import { practiceTestLoginData } from './practice-test-login.data'

const negativeLoginCases = [
    {
        title: '2. Invalid username with valid password',
        username: practiceTestLoginData.invalidUsername,
        password: practiceTestLoginData.validPassword,
        expectedError: practiceTestLoginData.usernameError
    },
    {
        title: '3. Valid username with invalid password',
        username: practiceTestLoginData.validUsername,
        password: practiceTestLoginData.invalidPassword,
        expectedError: practiceTestLoginData.passwordError
    },
    {
        title: '9. Username case sensitivity',
        username: practiceTestLoginData.caseSensitiveUsername,
        password: practiceTestLoginData.validPassword,
        expectedError: practiceTestLoginData.usernameError
    },
    {
        title: '10. Password case sensitivity',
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
    })

    for (const scenario of negativeLoginCases) {
        test(scenario.title, async ({ page }) => {
            await loginPage.loginIntoApplication(scenario.username, scenario.password)

            await expect(page).toHaveURL(practiceTestLoginData.loginUrl)
            await expect(loginPage.errorMessage).toHaveText(scenario.expectedError)
            await expect(page.getByRole('heading', { name: 'Logged In Successfully' })).toHaveCount(0)
            await expect(page.getByRole('link', { name: 'Log out' })).toHaveCount(0)
        })
    }

    test('5. Empty username with valid password', async ({ page }) => {
        await loginPage.enterPassword(practiceTestLoginData.validPassword)
        await loginPage.clickSubmit()

        await expect(page).toHaveURL(practiceTestLoginData.loginUrl)
        await expect(loginPage.errorMessage).toHaveText(practiceTestLoginData.usernameError)
    })

    test('6. Valid username with empty password', async ({ page }) => {
        await loginPage.enterUsername(practiceTestLoginData.validUsername)
        await loginPage.clickSubmit()

        await expect(page).toHaveURL(practiceTestLoginData.loginUrl)
        await expect(loginPage.errorMessage).toHaveText(practiceTestLoginData.passwordError)
    })
})
