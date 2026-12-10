import {test,expect} from '@playwright/test'

import {LoginPage} from '../pages/LoginPage'
import {DashboardPage} from '../pages/DashboardPage'
import {CartPage} from '../pages/CartPage'
import { CheckoutPage} from '../pages/CheckoutPage'
import { OrderConfirmationPage} from '../pages/OrderConfirmationPage'

test (" Verify successful product purchase", async ({page})=>{

    const loginPage = new LoginPage(page)
    const dashboardPage = new DashboardPage(page)
    const cartPage = new CartPage(page)
    const checkoutPage = new CheckoutPage(page)
    const orderConfirmationPage = new OrderConfirmationPage(page)

    const emial = process.env.TEST_EMAIL!
    const password = process.env.TEST_PASSWORD!
    const productName = 'ZARA COAT 3'
    const country = 'Germany'

    await loginPage.lanchURL("https://rahulshettyacademy.com/client")

    await loginPage.loginIntoApplication(emial, password)

    await expect(page).toHaveURL(/dashboard\/dash/)

    await dashboardPage.addProductToChart(productName)

    await dashboardPage.navigateToCart()
    await expect(cartPage.getProduct(productName)).toBeVisible()

    await cartPage.proceedToCheckout()

    await checkoutPage.selectCountry(country)

    await checkoutPage.placeOrder()

    await expect(orderConfirmationPage.confirmationMessage).toHaveText('Thank you for order.')

    await expect(orderConfirmationPage.orderId).toBeVisible()

    
})