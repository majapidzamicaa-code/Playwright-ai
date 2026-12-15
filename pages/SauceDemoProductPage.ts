import { Page, Locator } from '@playwright/test'

export class SauceDemoProductPage {

    public readonly productName: Locator
    private readonly addToCartButton: Locator
    public readonly removeFromCartButton: Locator

    constructor(page: Page) {
        this.productName = page.locator('.inventory_details_name')
        this.addToCartButton = page.getByRole('button', { name: 'Add to cart' })
        this.removeFromCartButton = page.getByRole('button', { name: 'Remove' })
    }

    async addToCart() {
        await this.addToCartButton.click()
    }
}
