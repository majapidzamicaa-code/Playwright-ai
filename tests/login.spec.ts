import { test, expect } from '@playwright/test';


test.describe('Practice Test Automation login', () => {

    test.beforeAll(() => {

        console.log('Starting Login Test Suite')

    })

    test.beforeEach(async ({ page }) => {

        await page.goto("https://practicetestautomation.com/practice-test-login/")
        console.log('Starting individual test')

    })

    test.describe('Login page validation', () => {

        test("Verify login page elements are visible", async ({ page }) => {


            await expect(page.getByText("Test login", { exact: true })).toBeVisible()

            await expect(page.locator('#username')).toBeVisible()
            //await expect(page.getByPlaceholder('Username')).toBeVisible()

            await expect(page.locator('#password')).toBeVisible()

            await expect(page.locator('#submit')).toBeVisible()


        })
    })
    test.describe('Successful authentication', () => {

        test("Verify successful login with valid credentials", async ({ page }) => {


            await page.locator('#username').fill('student')
            await page.locator('#password').fill('Password123')

            await page.getByRole('button', { name: 'Submit' }).click()


            await expect(page).toHaveURL('https://practicetestautomation.com/logged-in-successfully/')

            await expect(page.getByText('Logged In Successfully')).toBeVisible()

            await expect(page.getByRole('link', { name: 'Log out' })).toBeVisible()


        })
        test("Verify logout returns the user to the login page", async ({ page }) => {


            await page.locator('#username').fill('student')
            await page.locator('#password').fill('Password123')

            await page.getByRole('button', { name: 'Submit' }).click()


            await expect(page).toHaveURL('https://practicetestautomation.com/logged-in-successfully/')

            await expect(page.getByText('Logged In Successfully')).toBeVisible()

            await page.getByRole('link', { name: 'Log out' }).click()

            await expect(page).toHaveURL('https://practicetestautomation.com/practice-test-login/')


            await expect(page.locator('#username')).toBeVisible()
            await expect(page.locator('#password')).toBeVisible()

            await expect(page.getByRole('link', { name: 'Log out' })).not.toBeVisible()

        })


    })

    test.afterEach(async () => {

        console.log('Individual test finished')

    })

    test.afterAll(() => {

        console.log('Login Test Suite finished')

    })

    const negativeLoginData = [{
        testName: 'Verify login is rejected with an invalid username',
        username: 'incorrectUser',
        password: 'Password123',
        expectedError: 'Your username is invalid!'
    },
    {
        testName: 'Verify login is rejected with an invalid password',
        username: 'student',
        password: 'incorrectPassword',
        expectedError: 'Your password is invalid!'
    }]

    for (const data of negativeLoginData) {

        test(data.testName, async ({ page }) => {

            await page.locator('#username').fill(data.username)
            await page.locator('#password').fill(data.password)

            await page.getByRole('button', { name: 'Submit' }).click()


            await expect(page).toHaveURL("https://practicetestautomation.com/practice-test-login/")

            const errorMessage = page.locator('//div[@id="error"]')
            await expect(errorMessage).toBeVisible()
            await expect(errorMessage).toHaveText(data.expectedError)

        })

    }

})
