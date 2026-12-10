import { test, expect } from '@playwright/test'
import { LoginPage } from '../pages/LoginPage'
import loginData  from '../testdata/login.json'

let lp: LoginPage

test.beforeEach(async ({ page }) => {

    lp = new LoginPage(page)

    await lp.lanchURL(loginData.url)

})

test ("Login into application using correct credentials", async ()=>{

    await lp.loginIntoApplication(loginData.username, loginData.password)

    await expect(lp.homePageIdentifier).toBeVisible()
})

test ("Login into application using incorrect credentials", async ()=>{

    await lp.loginIntoApplication(loginData.username, loginData.incorrectPassword)

    await expect(lp.errorMessage).toHaveText("Incorrect email or password.")
    
})
