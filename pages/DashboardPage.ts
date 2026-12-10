import { Page, Locator } from '@playwright/test'

export class DashboardPage {

    private page: Page
    private readonly products: Locator
    private readonly cartButton: Locator

    public homePageProductPrice: string | null
    public readonly viewPageProductName: Locator
    public readonly viewPageProductPrice: Locator

    constructor(page: Page) {

        this.page = page
        this.products = page.locator('.card')
        this.cartButton = page.getByRole('button', { name: 'Cart' })

        this.homePageProductPrice = ''
        this.viewPageProductName = page.locator("div.rtl-text h2")
        this.viewPageProductPrice = page.locator("div.rtl-text h3")

    }

    async getProductCount(): Promise<number> {

        return await this.products.count()

    }

    async addProductToChart(productname: string) {

        const product = this.products.filter({ hasText: productname })

        await product.getByRole('button', { name: 'Add To Cart' }).click()

    }
    async getProductPrice(productName: string): Promise<string> {

        const product = this.products.filter({
            hasText: productName
        })

        return await product.locator('.text-muted').innerText()

    }

    async navigateToCart() {

        await this.cartButton.click()

    }

    async searchProduct(productName: string, index: number){
        this.homePageProductPrice= await this.products.filter({hasText: productName}).locator("div.text-muted").textContent()
        await this.products.filter({hasText:productName}).locator("button").nth(index).click()

    }
}