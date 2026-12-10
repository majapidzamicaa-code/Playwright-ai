import { Page, Locator } from '@playwright/test'

export class OrderConfirmationPage {

    public readonly confirmationMessage: Locator
    public readonly orderId: Locator

    constructor(page: Page) {

        this.confirmationMessage = page.locator('.hero-primary')

        this.orderId = page.locator('.em-spacer-1 .ng-star-inserted')

    }

    async getOrderId(): Promise<string> {

        const id = await this.orderId.innerText()

        return id.replace(/\|/g, '').trim()

    }

}