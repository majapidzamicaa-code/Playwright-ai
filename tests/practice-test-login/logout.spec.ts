import { expect } from '@playwright/test'
import { test } from '../practiceTestLogin.fixture'
import { practiceTestLoginData } from './practice-test-login.data'

test.describe('Logout', { tag: '@ai-generated' }, () => {
    test('TC14 - Verify logout navigation and characterize returned page', async ({ page, authenticatedLoginPage }) => {
        await expect(page).toHaveURL(practiceTestLoginData.successUrl)

        const logoutLink = page.getByRole('link', { name: 'Log out' })
        await expect(logoutLink).toHaveAttribute('href', /practice-test-login\/?$/)
        await logoutLink.click()

        await expect(page).toHaveURL(practiceTestLoginData.loginUrl)
        await expect(page.locator('#username')).toBeEmpty()
        await expect(page.locator('#password')).toBeEmpty()
        // Characterization only: unexpected message recorded in TC14.
        await expect(authenticatedLoginPage.errorMessage).toHaveText(practiceTestLoginData.usernameError)
        await expect(page.getByRole('link', { name: 'Log out' })).toHaveCount(0)
        await expect(page.getByRole('heading', { name: 'Logged In Successfully' })).toHaveCount(0)
    })
})
