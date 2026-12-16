import { Page, Locator, expect } from '@playwright/test'

export class PracticeTestLoginPage {

    private readonly page: Page
    private readonly username: Locator
    private readonly password: Locator
    private readonly submitButton: Locator

    public readonly errorMessage: Locator
    public readonly successHeading: Locator

    constructor(page: Page) {

        this.page = page
        this.username = page.locator('#username')
        this.password = page.locator('#password')
        this.submitButton = page.getByRole('button', { name: 'submit' })

        this.errorMessage = page.locator('#error')
        this.successHeading = page.getByRole('heading', { name: 'Logged in Successfully' })

    }

    async navigate() {
        await this.page.goto("https://practicetestautomation.com/practice-test-login/", { waitUntil: 'domcontentloaded' })
        await expect(this.username).toBeVisible()
        await expect(this.password).toBeVisible()
    }

    async enterUsername(username: string) {

       await this.username.fill(username)
    }

    async enterPassword(password: string) {

       await this.password.fill(password)
    }
    async clickSubmit() {

       await this.submitButton.click()
    }

    async login(username: string, password: string) {

       await this.enterUsername(username)
       await this.enterPassword(password)
       await this.clickSubmit()
    }

    async pressEnterOnUsername() {
        await this.username.press('Enter')
    }

    async pressEnterOnPassword() {
        await this.password.press('Enter')
    }
}
