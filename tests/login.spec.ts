import { test, expect } from '@playwright/test';
import { array } from 'node:stream/iter';


test.describe('Main Suite', () => {

    test.beforeAll(() => {

        console.log('Starting Login Test Suite')

    })

    test.beforeEach(async ({ page }) => {

        await page.goto("https://practicetestautomation.com/practice-test-login/")
        console.log('Starting individual test')

    })

    test.describe('Login validation suite', () => {

        test("Verify login page elements are visible", async ({ page }) => {

            //await page.goto("https://practicetestautomation.com/practice-test-login/")

            await expect(page.getByText("Test login", { exact: true })).toBeVisible()

            await expect(page.locator('#username')).toBeVisible()
            //await expect(page.getByPlaceholder('Username')).toBeVisible()

            await expect(page.locator('#password')).toBeVisible()

            await expect(page.locator('#submit')).toBeVisible()


        })
    })
    test.describe('Positive Login suite', () => {

        test("Login to the page - positive scenario", async ({ page }) => {

            //await page.goto("https://practicetestautomation.com/practice-test-login/")

            await page.locator('#username').fill('student')
            await page.locator('#password').fill('Password123')

            await page.getByRole('button', { name: 'Submit' }).click()


            await expect(page).toHaveURL('https://practicetestautomation.com/logged-in-successfully/')

            await expect(page.getByText('Logged In Successfully')).toBeVisible()

            await expect(page.getByRole('link', { name: 'Log out' })).toBeVisible()


        })
        test("Verify successful logout", async ({ page }) => {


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

    test.describe('Negativ Login suite', () => {

        test('Login to the page - Invalid username', async ({ page }) => {

            await page.locator('#username').fill('incorrectUser')
            await page.locator('#password').fill('Password123')

            await page.getByRole('button', { name: 'Submit' }).click()


            await expect(page).toHaveURL("https://practicetestautomation.com/practice-test-login/")

            const errorMessage = page.locator('//div[@id="error"]')
            await expect(errorMessage).toBeVisible()
            await expect(errorMessage).toHaveText('Your username is invalid!')
        })


        test('Login to the page - Invalid Password', async ({ page }) => {

            //await page.goto("https://practicetestautomation.com/practice-test-login/")

            await page.locator('#username').fill('student')
            await page.locator('#password').fill('incorrectPassword')

            await page.getByRole('button', { name: 'Submit' }).click()


            await expect(page).toHaveURL("https://practicetestautomation.com/practice-test-login/")

            const errorMessage = page.locator('//div[@id="error"]')
            await expect(errorMessage).toBeVisible()
            await expect(errorMessage).toHaveText('Your password is invalid!')
        })
    })

    test.afterEach(async ({ page }) => {

        console.log('Individual test finished')

    })

    test.afterAll(() => {

        console.log('Login Test Suite finished')

    })

    const negativeLoginData = [{
        testName: 'Login to the page - Invalid username',
        username: 'incorrectUser',
        password: 'Password123',
        expectedError: 'Your username is invalid!'
    },
    {
        testName: 'Login to the page - Invalid password',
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