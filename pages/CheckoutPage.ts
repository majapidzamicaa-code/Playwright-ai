import { Page, Locator } from '@playwright/test'

export class CheckoutPage {

    private readonly page: Page
    private readonly countryInput: Locator
    private readonly countryOptions: Locator
    private readonly placeOrderButton: Locator

    constructor(page: Page) {

        this.page = page

        this.countryInput = page.getByPlaceholder(
            'Select Country'
        )

        this.countryOptions = page.locator('.ta-results button')

        this.placeOrderButton = page.locator('.action__submit')

    }

    async selectCountry(country: string) {

        await this.countryInput.fill(country)

        await this.countryOptions.getByText(country, {
            exact: true
        }).click()

    }

    async placeOrder() {

        await this.placeOrderButton.click()

    }

}