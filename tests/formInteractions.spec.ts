import {test, expect} from "@playwright/test"

test ("Popunavanje formulara", async({page})=>{

    await page.goto("https://testautomationpractice.blogspot.com/")

    await page.getByPlaceholder("Enter Name").fill("Marija")
    await expect(page.getByPlaceholder('Enter Name')).toHaveValue("Marija")

    await page.getByPlaceholder("Enter EMail").fill("qa@example.com")
    await expect(page.getByPlaceholder('Enter EMail')).toHaveValue("qa@example.com")

    await page.getByPlaceholder("Enter Phone").fill("1234567890")
    await expect(page.getByPlaceholder('Enter Phone')).toHaveValue("1234567890")

    await page.locator('#textarea').fill("Minhen")
    await expect(page.locator('#textarea')).toHaveValue("Minhen")

    await page.locator('input[type="radio"][value="female"]').check()
    await expect(page.locator('input[type="radio"][value="female"]')).toBeChecked()
    await expect(page.locator('input[type="radio"][value="male"]')).not.toBeChecked()

    await page.locator('input[type="checkbox"][value="monday"]').check()
    await page.locator('input[type="checkbox"][value="friday"]').check()

    await expect(page.locator('input[type="checkbox"][value="monday"]')).toBeChecked()
    await expect(page.locator('input[type="checkbox"][value="friday"]')).toBeChecked()

    await page.locator('input[type="checkbox"][value="monday"]').click()
    await expect(page.locator('input[type="checkbox"][value="monday"]')).not.toBeChecked()

    await page.locator('#country').selectOption({value:'germany'})
    await expect(page.locator('#country')).toHaveValue('germany')


})