import { test, expect } from '@playwright/test'
import { PracticeTestLoginPage } from '../../pages/PracticeTestLoginPage'
import { practiceTestLoginData } from './practice-test-login.data'

test.describe('Password masking', { tag: '@ai-generated' }, () => {
    let loginPage: PracticeTestLoginPage

    test.beforeEach(async ({ page }) => {
        loginPage = new PracticeTestLoginPage(page)
        await loginPage.navigate()
    })

    test('TC11 - Verify password input masks entered characters', async ({ page }) => {
        const password = page.locator('#password')
        await expect(password).toBeVisible()
        await loginPage.enterPassword(practiceTestLoginData.validPassword)

        await expect(password).toHaveAttribute('type', 'password')
        await expect(password).toHaveValue(practiceTestLoginData.validPassword)
    })
})
