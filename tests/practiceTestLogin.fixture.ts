import { test as base, expect } from '@playwright/test'
import { PracticeTestLoginPage } from '../pages/PracticeTestLoginPage'
import { practiceTestLoginData } from './practice-test-login/practice-test-login.data'

export const test = base.extend<{ authenticatedLoginPage: PracticeTestLoginPage }>({
    authenticatedLoginPage: async ({ page }, use) => {
        const loginPage = new PracticeTestLoginPage(page)
        await loginPage.navigate()
        await loginPage.login(practiceTestLoginData.validUsername, practiceTestLoginData.validPassword)
        await expect(page).toHaveURL(practiceTestLoginData.successUrl)
        await use(loginPage)
    }
})
