import { Page, Locator, expect } from '@playwright/test'

export class DashboardPage {
    private readonly products: Locator
    private readonly cartButton: Locator
    public readonly productDetailsName: Locator
    public readonly productDetailsPrice: Locator

    constructor(private readonly page: Page) {
        this.products = page.locator('.card')
        this.cartButton = page.locator('button[routerlink="/dashboard/cart"]')
        this.productDetailsName = page.locator('div.rtl-text h2')
        this.productDetailsPrice = page.locator('div.rtl-text h3')
    }

    private getProductCard(productName: string): Locator {
        return this.products.filter({ hasText: productName })
    }

    async getProductCount(): Promise<number> {
        return this.products.count()
    }

    async addProductToCart(productName: string): Promise<void> {

        await this.getProductCard(productName)
            .getByRole('button', { name: /add to cart/i })
            .click()

        await expect(this.page.getByText('Product Added To Cart', {
            exact: true
        })).toBeVisible()
    }

    async getProductPrice(productName: string): Promise<string> {
        return (await this.getProductCard(productName).locator('.text-muted').innerText()).trim()
    }

    async viewProduct(productName: string): Promise<void> {
        await this.getProductCard(productName).getByRole('button', {
            name: 'View', exact: true
        }).click()
    }

    async navigateToCart(): Promise<void> {
        await this.cartButton.click()
    }
}
