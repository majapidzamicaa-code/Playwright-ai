import {test,expect} from '@playwright/test'

import {LoginPage} from '../pages/LoginPage'
import {DashboardPage} from '../pages/DashboardPage'
import {CartPage} from '../pages/CartPage'
import { CheckoutPage} from '../pages/CheckoutPage'
import { OrderConfirmationPage} from '../pages/OrderConfirmationPage'
import { getBaseUrl, getTestCredentials } from '../utils/testEnvironment'

test('Verify successful purchase from cart to order confirmation', { tag: '@regression' }, async ({ page }) => {

    const loginPage = new LoginPage(page)
    const dashboardPage = new DashboardPage(page)
    const cartPage = new CartPage(page)
    const checkoutPage = new CheckoutPage(page)
    const orderConfirmationPage = new OrderConfirmationPage(page)

    const { email, password } = getTestCredentials()
    const productName = 'ZARA COAT 3'
    const country = 'Germany'

    await loginPage.navigate(getBaseUrl())

    await loginPage.login(email, password)

    await expect(page).toHaveURL(/dashboard\/dash/)

    await dashboardPage.addProductToCart(productName)

    await dashboardPage.navigateToCart()
    await expect(cartPage.getProduct(productName)).toBeVisible()

    await cartPage.proceedToCheckout()

    await checkoutPage.selectCountry(country)

    await checkoutPage.placeOrder()

    await expect(orderConfirmationPage.confirmationMessage).toHaveText('Thankyou for the order.')

    await expect(orderConfirmationPage.orderId).toBeVisible()
    expect(await orderConfirmationPage.getOrderId()).not.toBe('')

    
})
