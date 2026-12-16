import { test, expect } from '@playwright/test'
import { PracticeTestLoginPage } from '../../pages/PracticeTestLoginPage'
import { practiceTestLoginData } from './practice-test-login.data'

test.describe('Browser navigation', { tag: '@ai-generated' }, () => {
    let loginPage: PracticeTestLoginPage

    test.beforeEach(async ({ page }) => {
        loginPage = new PracticeTestLoginPage(page)
        await loginPage.navigate()
    })

    test('TC15 - Characterize direct success-page access and browser history', async ({ page }) => {
        await page.goto(practiceTestLoginData.successUrl, { waitUntil: 'domcontentloaded' })

        await expect(page).toHaveURL(practiceTestLoginData.successUrl)
        await expect(page.getByRole('heading', { name: 'Logged In Successfully' })).toBeVisible()
        await expect(page.getByRole('link', { name: 'Log out' })).toBeVisible()

        await page.goto(practiceTestLoginData.loginUrl, { waitUntil: 'domcontentloaded' })
        await page.goBack({ waitUntil: 'domcontentloaded' })
        await expect(page).toHaveURL(practiceTestLoginData.successUrl)

        await page.goForward({ waitUntil: 'domcontentloaded' })
        await expect(page).toHaveURL(practiceTestLoginData.loginUrl)

        // TC15 documents navigation only; no server-side authorization claim.
        await expect(page.locator('#username')).toBeVisible()
    })
})
