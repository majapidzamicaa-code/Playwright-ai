import { Page, Locator } from '@playwright/test'

export class SauceDemoOrderCompletePage {

    public readonly confirmationMessage: Locator

    constructor(page: Page) {
        this.confirmationMessage = page.getByRole('heading', {
            name: 'Thank you for your order!'
        })
    }
}
