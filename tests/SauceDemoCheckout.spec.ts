import { test, expect } from '@playwright/test'
import { randomBytes, randomInt } from 'node:crypto'
import { SauceDemoLoginPage } from '../pages/SauceDemoLoginPage'
import { SauceDemoInventoryPage } from '../pages/SauceDemoInventoryPage'
import { SauceDemoProductPage } from '../pages/SauceDemoProductPage'
import { SauceDemoCartPage } from '../pages/SauceDemoCartPage'
import { SauceDemoCheckoutInformationPage } from '../pages/SauceDemoCheckoutInformationPage'
import { SauceDemoCheckoutOverviewPage } from '../pages/SauceDemoCheckoutOverviewPage'
import { SauceDemoOrderCompletePage } from '../pages/SauceDemoOrderCompletePage'
import sauceDemoData from '../testdata/sauceDemo.json'

test.describe('SauceDemo checkout', { tag: '@ai-saucedemo' }, () => {
    let loginPage: SauceDemoLoginPage
    let inventoryPage: SauceDemoInventoryPage
    let productPage: SauceDemoProductPage
    let cartPage: SauceDemoCartPage
    let checkoutInformationPage: SauceDemoCheckoutInformationPage
    let checkoutOverviewPage: SauceDemoCheckoutOverviewPage
    let orderCompletePage: SauceDemoOrderCompletePage

    test.beforeEach(async ({ page }) => {
        loginPage = new SauceDemoLoginPage(page)
        inventoryPage = new SauceDemoInventoryPage(page)
        productPage = new SauceDemoProductPage(page)
        cartPage = new SauceDemoCartPage(page)
        checkoutInformationPage = new SauceDemoCheckoutInformationPage(page)
        checkoutOverviewPage = new SauceDemoCheckoutOverviewPage(page)
        orderCompletePage = new SauceDemoOrderCompletePage(page)

        await loginPage.navigate(sauceDemoData.url)
        await loginPage.login(sauceDemoData.username, sauceDemoData.password)
        await expect(inventoryPage.pageTitle).toHaveText('Products')
    })

    test('Verify successful checkout and accurate pricing for Sauce Labs Backpack', async ({ page }) => {
        await inventoryPage.selectProduct(sauceDemoData.productName)
        await expect(productPage.productName).toHaveText(sauceDemoData.productName)

        const productPrice = await productPage.getPrice()
        expect(productPrice).toBeGreaterThan(0)

        await productPage.addToCart()
        await expect(productPage.removeFromCartButton).toBeVisible()
        await expect(inventoryPage.cartBadge).toHaveText('1')

        await inventoryPage.openCart()
        await expect(cartPage.getProduct(sauceDemoData.productName)).toBeVisible()
        expect(await cartPage.getProductPrice(sauceDemoData.productName)).toBe(productPrice)
        await cartPage.proceedToCheckout()

        const checkoutInformation = {
            firstName: `QA${randomBytes(4).toString('hex')}`,
            lastName: `Test${randomBytes(4).toString('hex')}`,
            postalCode: String(randomInt(10000, 100000))
        }

        await checkoutInformationPage.enterInformation(checkoutInformation)
        await checkoutInformationPage.continueToOverview()

        await expect(page).toHaveURL(/checkout-step-two\.html/)
        await expect(checkoutOverviewPage.getProduct(sauceDemoData.productName)).toBeVisible()
        await expect(checkoutOverviewPage.itemTotal).toBeVisible()
        await expect(checkoutOverviewPage.tax).toBeVisible()
        await expect(checkoutOverviewPage.total).toBeVisible()

        expect(await checkoutOverviewPage.getProductPrice(sauceDemoData.productName)).toBe(productPrice)
        const { subtotal, tax, total } = await checkoutOverviewPage.getTotals()
        expect(subtotal).toBe(productPrice)
        expect(tax).toBeGreaterThanOrEqual(0)
        expect(total).toBe(subtotal + tax)

        await checkoutOverviewPage.finishOrder()
        await expect(orderCompletePage.confirmationMessage)
            .toHaveText(sauceDemoData.confirmationMessage)
    })
})
