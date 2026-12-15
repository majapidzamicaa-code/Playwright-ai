import { Page, Locator } from '@playwright/test'

export class SauceDemoInventoryPage {

    private readonly page: Page
    private readonly inventoryItems: Locator
    private readonly cartLink: Locator
    public readonly pageTitle: Locator
    public readonly cartBadge: Locator

    constructor(page: Page) {
        this.page = page
        this.inventoryItems = page.locator('.inventory_item')
        this.cartLink = page.locator('.shopping_cart_link')
        this.pageTitle = page.locator('.title')
        this.cartBadge = page.locator('.shopping_cart_badge')
    }

    async selectProduct(productName: string) {
        await this.inventoryItems
            .filter({ hasText: productName })
            .getByText(productName, { exact: true })
            .click()
    }

    async addProductToCart(productName: string) {
        await this.inventoryItems
            .filter({ hasText: productName })
            .getByRole('button', { name: 'Add to cart' })
            .click()
    }

    async openCart() {
        await this.cartLink.click()
    }
}
