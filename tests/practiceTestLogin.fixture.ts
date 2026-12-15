import { test as base } from '@playwright/test'
import { PracticeTestLoginPage } from '../pages/PracticeTestLoginPage'

type LoginFixtures = {
    loginPage: PracticeTestLoginPage
}

export const test = base.extend<LoginFixtures>({

    loginPage: async ({ page }, use) => {

        const loginPage = new PracticeTestLoginPage(page)

        await loginPage.navigate()
        await loginPage.enterUsername("student")
        await loginPage.enterPassword("Password123")
        await loginPage.clickSubmit()

        await use(loginPage)

    }

})
