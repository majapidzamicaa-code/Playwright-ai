import { test, expect } from '@playwright/test'
import { PracticeTestLoginPage } from '../../pages/PracticeTestLoginPage'
import { practiceTestLoginData } from './practice-test-login.data'

const boundaryCases = [
    {
        title: '7. Username with leading and trailing whitespace',
        username: practiceTestLoginData.usernameWhitespace,
        password: practiceTestLoginData.validPassword,
        expectedError: practiceTestLoginData.usernameError
    },
    {
        title: '8. Password with leading and trailing whitespace',
        username: practiceTestLoginData.validUsername,
        password: practiceTestLoginData.passwordWhitespace,
        expectedError: practiceTestLoginData.passwordError
    }
]

test.describe('Boundary login', { tag: '@ai-generated' }, () => {
    let loginPage: PracticeTestLoginPage

    test.beforeEach(async ({ page }) => {
        loginPage = new PracticeTestLoginPage(page)
        await loginPage.navigate()
    })

    test('4. Both credentials empty', async ({ page }) => {
        await loginPage.clickSubmit()

        await expect(page).toHaveURL(practiceTestLoginData.loginUrl)
        await expect(loginPage.errorMessage).toHaveText(practiceTestLoginData.usernameError)
    })

    for (const scenario of boundaryCases) {
        test(scenario.title, async ({ page }) => {
            await loginPage.loginIntoApplication(scenario.username, scenario.password)

            await expect(page).toHaveURL(practiceTestLoginData.loginUrl)
            await expect(loginPage.errorMessage).toHaveText(scenario.expectedError)
        })
    }
})
