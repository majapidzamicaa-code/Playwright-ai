import { Page, Locator, expect } from '@playwright/test'

export class SauceDemoLoginPage {

    private readonly page: Page
    private readonly username: Locator
    private readonly password: Locator
    private readonly loginButton: Locator
    public readonly loginError: Locator

    constructor(page: Page) {
        this.page = page
        this.username = page.getByPlaceholder('Username')
        this.password = page.getByPlaceholder('Password')
        this.loginButton = page.getByRole('button', { name: 'Login' })
        this.loginError = page.locator('[data-test="error"]')
    }

    async navigate(url: string) {
        await this.page.goto(url, { waitUntil: 'domcontentloaded' })
        await expect(this.username).toBeVisible()
    }

    async login(username: string, password: string) {
        await this.username.fill(username)
        await this.password.fill(password)
        await this.loginButton.click()
    }
}
