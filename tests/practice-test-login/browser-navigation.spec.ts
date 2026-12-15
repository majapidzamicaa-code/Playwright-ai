import { test, expect } from '@playwright/test'
import { PracticeTestLoginPage } from '../../pages/PracticeTestLoginPage'
import { practiceTestLoginData } from './practice-test-login.data'

test.describe('Browser navigation', { tag: '@ai-generated' }, () => {
    let loginPage: PracticeTestLoginPage

    test.beforeEach(async ({ page }) => {
        loginPage = new PracticeTestLoginPage(page)
        await loginPage.navigate()
    })

    test('15. Direct success URL and browser history', async ({ page }) => {
        await page.goto(practiceTestLoginData.successUrl)

        await expect(page).toHaveURL(practiceTestLoginData.successUrl)
        await expect(page.getByRole('heading', { name: 'Logged In Successfully' })).toBeVisible()
        await expect(page.getByRole('link', { name: 'Log out' })).toBeVisible()

        await page.goto(practiceTestLoginData.loginUrl)
        await page.goBack()
        await expect(page).toHaveURL(practiceTestLoginData.successUrl)

        await page.goForward()
        await expect(page).toHaveURL(practiceTestLoginData.loginUrl)

        await expect(loginPage.errorMessage).toBeVisible()
    })
})
