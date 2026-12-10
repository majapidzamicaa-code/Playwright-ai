import { test, expect } from "@playwright/test";
import {PracticeTestLoginPage} from '../pages/PracticeTestLoginPage'

let loginPage: PracticeTestLoginPage 

test.beforeEach(async ({page})=>{

    loginPage = new PracticeTestLoginPage(page)

    await loginPage.navigate()

})

test ("Positive Login", async ({page})=>{

    await loginPage.loginIntoApplication("student","Password123")

    await expect(loginPage.successHeading).toBeVisible()
    await expect(page).toHaveURL("https://practicetestautomation.com/logged-in-successfully/")

})

test ("Invalid Username", async ()=>{

    await loginPage.loginIntoApplication("wrongUser","Password123")

    await expect(loginPage.errorMessage).toHaveText("Your username is invalid!")


})

test ("Invalid Password", async ()=>{

    await loginPage.loginIntoApplication("student","wrongPassword")

    await expect(loginPage.errorMessage).toHaveText("Your password is invalid!")


})


