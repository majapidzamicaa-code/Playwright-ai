import { expect } from '@playwright/test'
import { test } from '../practiceTestLogin.fixture'
import { practiceTestLoginData } from './practice-test-login.data'

test.describe('Positive login', { tag: '@ai-generated' }, () => {
    test('1. Valid credentials login through Submit', async ({ page, loginPage }) => {
        await expect(page).toHaveURL(practiceTestLoginData.successUrl)
        await expect(loginPage.successHeading).toBeVisible()
        await expect(page.getByRole('link', { name: 'Log out' })).toBeVisible()
    })
})
