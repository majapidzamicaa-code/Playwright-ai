import { Page, Locator, expect } from '@playwright/test'

export class LoginPage {
    private readonly page: Page
    private readonly emailInput: Locator
    private readonly passwordInput: Locator
    private readonly submitButton: Locator
    public readonly errorMessage: Locator
    public readonly signOutButton: Locator

    constructor(page: Page) {
        this.page = page
        this.emailInput = page.locator('#userEmail')
        this.passwordInput = page.locator('#userPassword')
        this.submitButton = page.getByRole('button', { name: 'Login' })
        this.errorMessage = page.locator('#toast-container')
        this.signOutButton = page.getByRole('button', { name: 'Sign Out' })
    }

    async navigate(url: string): Promise<void> {
        await this.page.goto(url, { waitUntil: 'domcontentloaded' })
        await expect(this.emailInput).toBeVisible()
    }

    async login(email: string, password: string): Promise<void> {
        await this.emailInput.fill(email)
        await this.passwordInput.fill(password)
        await this.submitButton.click()
    }
}
