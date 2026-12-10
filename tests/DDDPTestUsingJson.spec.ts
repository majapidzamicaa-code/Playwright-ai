import { test, expect } from '@playwright/test'
import { LoginPage } from '../pages/LoginPage'
import { DashboardPage } from '../pages/DashboardPage'
import datas from '../testdata/products.json'

let loginPage: LoginPage
let dashboardPage: DashboardPage

test.beforeEach(async ({ page }) => {

    loginPage = new LoginPage(page)
    dashboardPage = new DashboardPage(page)

})

for (let product of datas) {

    test(`Select and view the details of the product for ${product.productName}`, async () => {

        await loginPage.lanchURL(product.url)

        await loginPage.loginIntoApplication(
            product.username,
            product.password
        )

        await dashboardPage.searchProduct(
            product.productName, 0
        )

        await expect(dashboardPage.viewPageProductName)
            .toHaveText(product.productName)

        await expect(dashboardPage.viewPageProductPrice)
            .toHaveText(dashboardPage.homePageProductPrice!)

    })

}