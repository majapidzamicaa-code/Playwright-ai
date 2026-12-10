import {test, expect } from '@playwright/test'

test ("Verify elements using CSS selectors", async({page})=>{

    await page.goto("https://testautomationpractice.blogspot.com/")

    await expect(page.locator('#name')).toBeVisible()
    await expect(page.locator('input[placeholder="Enter EMail"]')).toBeVisible()
    await expect(page.locator('input[id="phone"]')).toBeVisible()

    await expect(page.locator('input[type="radio"][value="female"]')).toBeVisible()

    await expect(page.locator('div > input[id="sunday"]')).toBeVisible()
    await expect(page.locator('textarea')).toBeVisible()


})

test ("Verify elements using XPath ", async({page})=>{

    await page.goto("https://testautomationpractice.blogspot.com/")

    await expect(page.locator('//input[@id="name"]')).toBeVisible()

    await expect(page.locator('input[@placeholder="Enter EMail"]')).toBeVisible()


    await expect(page.locator('input[@type="radio" and @value="male"]')).toBeVisible()

    await expect(page.locator('div > input[id="sunday"]')).toBeVisible()
    await expect(page.locator('textarea')).toBeVisible()

})

test("getBy Locators", async({page})=>{

    await page.goto("https://www.saucedemo.com/")
    await page.getByPlaceholder("Username").fill("standard_user")
    await page.getByPlaceholder("Password").fill("secret_sauce")

    await page.getByRole('button', {name:'login'}).click()

    await expect(page.getByText('Products',{exact:true})).toBeVisible
    
    const allProducts = page.locator('.inventory_item')

    const selectedProduct = allProducts.filter({hasText:'Sauce Labs Backpack'})

    const addToCartButton = selectedProduct.getByRole('button', {name:'Add to cart'})

    await addToCartButton.click()

    await expect(selectedProduct.getByRole('button', {name: 'Remove'})).toBeVisible()

    const shoppingCart = page.locator('.shopping_cart_badge')

    await expect(shoppingCart).toHaveText('1')


})

test("getBy Locators- novi", async({page})=>{

    await page.goto("https://www.saucedemo.com/")
    await page.getByPlaceholder("Username").fill("standard_user")
    await page.getByPlaceholder("Password").fill("secret_sauce")

    await page.getByRole('button', {name:'login'}).click()

    await expect(page.getByText('Products',{exact:true})).toBeVisible
    
    const allProducts = page.locator('.inventory_item')

    const selectedProduct = allProducts.filter({hasText:'Sauce Labs Backpack'})

    const addToCartButton = selectedProduct.getByRole('button', {name:'Add to cart'})

    await addToCartButton.click()

    await expect(selectedProduct.getByRole('button', {name: 'Remove'})).toBeVisible()

    const shoppingCart = page.locator('.shopping_cart_badge')

    await expect(shoppingCart).toHaveText('1')


})