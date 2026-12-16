import { test, expect } from '@playwright/test'
import { LoginPage } from '../pages/LoginPage'
import { DashboardPage } from '../pages/DashboardPage'
import { getBaseUrl, getTestCredentials } from '../utils/testEnvironment'
import products from '../testdata/products.json'

for (const product of products) {
    test(`Verify product details and price for ${product.productName}`, { tag: '@regression' }, async ({ page }) => {
        const loginPage = new LoginPage(page)
        const dashboardPage = new DashboardPage(page)
        const { email, password } = getTestCredentials()
        await loginPage.navigate(getBaseUrl())
        await loginPage.login(email, password)
        await expect(loginPage.signOutButton).toBeVisible()
        const expectedPrice = await dashboardPage.getProductPrice(product.productName)
        expect(expectedPrice).not.toBe('')
        await dashboardPage.viewProduct(product.productName)
        await expect(dashboardPage.productDetailsName).toHaveText(product.productName)
        await expect(dashboardPage.productDetailsPrice).toHaveText(expectedPrice)
    })
}
