import { test, expect } from '@playwright/test'
import { PracticeTestLoginPage } from '../../pages/PracticeTestLoginPage'
import { practiceTestLoginData } from './practice-test-login.data'

const enterFocusCases = [
    {
        title: '12. Enter key submission from Username',
        roleName: 'Username'
    },
    {
        title: '13. Enter key submission from Password',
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
            await page.getByRole('textbox', { name: scenario.roleName }).press('Enter')

            await expect(page).toHaveURL(practiceTestLoginData.loginUrl)
            await expect(loginPage.errorMessage).toHaveText(practiceTestLoginData.usernameError)
            await expect(page.getByRole('heading', { name: 'Logged In Successfully' })).toHaveCount(0)
        })
    }
})
