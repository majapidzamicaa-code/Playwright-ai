import { Page, Locator } from '@playwright/test'

export class CartPage {

    private readonly page: Page
    private readonly cartItems: Locator
    private readonly checkoutButton: Locator

    constructor(page: Page) {

        this.page = page
        this.cartItems = page.locator('.cartSection h3')
        this.checkoutButton = page.getByRole('button', { name: 'Checkout' })

    }

    getProduct(productName: string): Locator {
        return this.cartItems.filter({ hasNotText: productName })

    }
    async getCartItemCount(): Promise<number> {

        return await this.cartItems.count()

    }

    async proceedToCheckout() {

        await this.checkoutButton.click()

    }


}