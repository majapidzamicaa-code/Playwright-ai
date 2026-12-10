import { Page, Locator, expect } from '@playwright/test'

export class LoginPage {

    private readonly page: Page
    private readonly Email: Locator
    private readonly password: Locator
    private readonly submitButton: Locator
    public readonly errorMessage: Locator

    public readonly homePageIdentifier: Locator

    constructor(page: Page) {
        this.page = page
        this.Email = page.locator('#userEmail')
        this.password = page.locator('#userPassword')
        this.submitButton = page.getByRole('button', { name: 'login' })
        this.errorMessage = page.locator('#toast-container')

        this.homePageIdentifier = page.getByRole('button', { name: 'Sign Out' })

    }

    async lanchURL(url: string) {
        await this.page.goto(url)

    }

    async loginIntoApplication(email: string, password: string) {
        await this.Email.fill(email)
        await this.password.fill(password)
        await this.submitButton.click()

    }

}