import { test, expect } from "@playwright/test";
import {PracticeTestLoginPage} from '../pages/PracticeTestLoginPage'

let loginPage: PracticeTestLoginPage 

test.beforeEach(async ({page})=>{

    loginPage = new PracticeTestLoginPage(page)

    await loginPage.navigate()

})

test ("Verify successful login with valid credentials", async ({page})=>{

    await loginPage.login("student","Password123")

    await expect(loginPage.successHeading).toBeVisible()
    await expect(page.getByRole('link', { name: 'Log out' })).toBeVisible()
    await expect(page).toHaveURL("https://practicetestautomation.com/logged-in-successfully/")

})

test ("Verify login is rejected with an invalid username", async ({ page })=>{

    await loginPage.login("wrongUser","Password123")

    await expect(page).toHaveURL('https://practicetestautomation.com/practice-test-login/')
    await expect(loginPage.errorMessage).toHaveText("Your username is invalid!")


})

test ("Verify login is rejected with an invalid password", async ({ page })=>{

    await loginPage.login("student","wrongPassword")

    await expect(page).toHaveURL('https://practicetestautomation.com/practice-test-login/')
    await expect(loginPage.errorMessage).toHaveText("Your password is invalid!")


})
