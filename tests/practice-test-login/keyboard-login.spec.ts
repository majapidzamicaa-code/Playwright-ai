import { test, expect } from '@playwright/test'
import { PracticeTestLoginPage } from '../../pages/PracticeTestLoginPage'
import { practiceTestLoginData } from './practice-test-login.data'

const enterFocusCases = [
    {
        title: 'TC12 - Characterize Enter key behavior from username',
        roleName: 'Username'
    },
    {
        title: 'TC13 - Characterize Enter key behavior from password',
        roleName: 'Password'
    }
]

test.describe('Keyboard login', { tag: '@ai-generated' }, () => {
    let loginPage: PracticeTestLoginPage

    test.beforeEach(async ({ page }) => {
        loginPage = new PracticeTestLoginPage(page)
        await loginPage.navigate()
    })

    for (const scenario of enterFocusCases) {
        test(scenario.title, async ({ page }) => {
            await loginPage.enterUsername(practiceTestLoginData.validUsername)
            await loginPage.enterPassword(practiceTestLoginData.validPassword)
            await expect(page.locator('#username')).toHaveValue(practiceTestLoginData.validUsername)
            await expect(page.locator('#password')).toHaveValue(practiceTestLoginData.validPassword)
            if (scenario.roleName === 'Username') {
                await loginPage.pressEnterOnUsername()
            } else {
                await loginPage.pressEnterOnPassword()
            }
            // Observed behavior in the plan, not an approved authentication requirement.

            await expect(page).toHaveURL(practiceTestLoginData.loginUrl)
            await expect(loginPage.errorMessage).toHaveText(practiceTestLoginData.usernameError)
            await expect(page.getByRole('heading', { name: 'Logged In Successfully' })).toHaveCount(0)
        })
    }
})
