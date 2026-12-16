import { test, expect } from '@playwright/test'
import { PracticeTestLoginPage } from '../../pages/PracticeTestLoginPage'
import { practiceTestLoginData } from './practice-test-login.data'

test('TC01 - Verify successful login with valid credentials', { tag: '@ai-generated' }, async ({ page }) => {
    const loginPage = new PracticeTestLoginPage(page)
    await loginPage.navigate()
    await expect(page.locator('#username')).toBeEmpty()
    await expect(page.locator('#password')).toBeEmpty()
    await loginPage.login(practiceTestLoginData.validUsername, practiceTestLoginData.validPassword)
    await expect(page).toHaveURL(practiceTestLoginData.successUrl)
    await expect(loginPage.successHeading).toBeVisible()
    await expect(page.getByRole('link', { name: 'Log out' })).toBeVisible()
})
