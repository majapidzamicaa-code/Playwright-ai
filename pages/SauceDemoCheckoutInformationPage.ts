import { Page, Locator } from '@playwright/test'

export type CheckoutInformation = {
    firstName: string
    lastName: string
    postalCode: string
}

export class SauceDemoCheckoutInformationPage {

    private readonly firstName: Locator
    private readonly lastName: Locator
    private readonly postalCode: Locator
    private readonly continueButton: Locator

    constructor(page: Page) {
        this.firstName = page.getByPlaceholder('First Name')
        this.lastName = page.getByPlaceholder('Last Name')
        this.postalCode = page.getByPlaceholder('Zip/Postal Code')
        this.continueButton = page.getByRole('button', { name: 'Continue' })
    }

    async enterInformation(information: CheckoutInformation) {
        await this.firstName.fill(information.firstName)
        await this.lastName.fill(information.lastName)
        await this.postalCode.fill(information.postalCode)
    }

    async continueToOverview() {
        await this.continueButton.click()
    }
}
