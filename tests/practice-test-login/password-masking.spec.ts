import { test, expect } from '@playwright/test'
import { PracticeTestLoginPage } from '../../pages/PracticeTestLoginPage'
import { practiceTestLoginData } from './practice-test-login.data'

test.describe('Password masking', { tag: '@ai-generated' }, () => {
    let loginPage: PracticeTestLoginPage

    test.beforeEach(async ({ page }) => {
        loginPage = new PracticeTestLoginPage(page)
        await loginPage.navigate()
    })

    test('11. Password field masking', async ({ page }) => {
        const password = page.locator('#password')
        await loginPage.enterPassword(practiceTestLoginData.validPassword)

        await expect(password).toHaveAttribute('type', 'password')
        await expect(password).toHaveValue(practiceTestLoginData.validPassword)
    })
})
