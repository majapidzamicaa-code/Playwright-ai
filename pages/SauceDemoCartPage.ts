import { Page, Locator } from '@playwright/test'

export class SauceDemoCartPage {

    private readonly cartItems: Locator
    private readonly checkoutButton: Locator

    constructor(page: Page) {
        this.cartItems = page.locator('.cart_item')
        this.checkoutButton = page.getByRole('button', { name: 'Checkout' })
    }

    getProduct(productName: string): Locator {
        return this.cartItems.filter({ hasText: productName })
    }

    async proceedToCheckout() {
        await this.checkoutButton.click()
    }
}
