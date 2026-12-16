import { Page, Locator } from '@playwright/test'
import { parsePriceToCents } from '../utils/price'

export class SauceDemoCheckoutOverviewPage {

    private readonly cartItems: Locator
    public readonly itemTotal: Locator
    public readonly tax: Locator
    public readonly total: Locator
    private readonly finishButton: Locator

    constructor(page: Page) {
        this.cartItems = page.locator('.cart_item')
        this.itemTotal = page.locator('.summary_subtotal_label')
        this.tax = page.locator('.summary_tax_label')
        this.total = page.locator('.summary_total_label')
        this.finishButton = page.getByRole('button', { name: 'Finish' })
    }

    getProduct(productName: string): Locator {
        return this.cartItems.filter({ hasText: productName })
    }

    async finishOrder() {
        await this.finishButton.click()
    }

    async getProductPrice(productName: string): Promise<number> {
        return parsePriceToCents(await this.getProduct(productName).locator('.inventory_item_price').innerText())
    }

    async getTotals() {
        return {
            subtotal: parsePriceToCents(await this.itemTotal.innerText()),
            tax: parsePriceToCents(await this.tax.innerText()),
            total: parsePriceToCents(await this.total.innerText())
        }
    }
}
