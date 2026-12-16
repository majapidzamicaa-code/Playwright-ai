import { Page, Locator } from '@playwright/test'

export class CartPage {

    private readonly cartItems: Locator
    private readonly checkoutButton: Locator

    constructor(page: Page) {

        this.cartItems = page.locator('.cartSection h3')
        this.checkoutButton = page.getByRole('button', { name: 'Checkout' })

    }

    getProduct(productName: string): Locator {
        return this.cartItems.filter({ hasText: productName })

    }
    async getCartItemCount(): Promise<number> {

        return await this.cartItems.count()

    }

    async proceedToCheckout() {

        await this.checkoutButton.click()

    }


}
