import { Page, Locator } from '@playwright/test'

export class CheckoutPage {

    private readonly countryInput: Locator
    private readonly countryOptions: Locator
    private readonly placeOrderButton: Locator

    constructor(page: Page) {


        this.countryInput = page.getByPlaceholder(
            'Select Country'
        )

        this.countryOptions = page.locator('.ta-results button')

        this.placeOrderButton = page.locator('.action__submit')

    }

    async selectCountry(country: string): Promise<void> {
        await this.countryInput.fill('')

        await this.countryInput.pressSequentially(country, {
            delay: 100
        })

        await this.countryOptions.filter({
            hasText: country
        }).click()
    }

    async placeOrder() {

        await this.placeOrderButton.click()

    }

}
