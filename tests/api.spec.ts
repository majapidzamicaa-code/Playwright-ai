/*import { test, expect } from '@playwright/test'

const URL = "https://rahulshettyacademy.com/api/ecom/auth/login"

const loginPayload = {
    userEmail: process.env.email!,
    userPassword: process.env.password!
}

test("API testing for successful login", async ({ request }) => {

    const response = await request.post(URL, {
        data: loginPayload,
        headers: {
            "content-type": "application/json"
        }
    })

    expect(response.status()).toBe(200)

    const responseBody = await response.json()

    expect(responseBody).toHaveProperty("token")
    expect(responseBody).toHaveProperty("userId")
    expect(typeof responseBody.token).toBe("string")

    expect(responseBody.message).toBe("Login Successfully")

})
*/
import { test, expect } from '@playwright/test'


const URL = "https://rahulshettyacademy.com/api/ecom/auth/login"
const orderURL = "https://rahulshettyacademy.com/api/ecom/order/create-order"

const loginPayload = {

    userEmail: process.env.email,
    userPassword: process.env.password

}

const negativeLoginPayload = {

    userEmail: process.env.email,
    userPassword: "WrongPassword123"

}
const orderPayload = {
    orders: [
        {
            country: "Argentina",
            productOrderedId: "6960eac0c941646b7a8b3e68"
        }
    ]
}

let token: string
let orderID: string

test.describe("UI and API integration", () => {


    test.beforeAll(async ({ request }) => {

        const response = await request.post(URL, {
            data: loginPayload,
            headers: {
                "content-type": "application/json"
            }
        })

        expect(response.status()).toBe(200)

        const responseBody = await response.json()

        token = responseBody.token

        expect(token).toBeTruthy()

        const orderResponse = await request.post(orderURL, {
            data: orderPayload,
            headers: {
                "authorization": token,
                "content-type": "application/json"
            }
        })

        expect(orderResponse.status()).toBe(201)

        const orderJsonResponse = await orderResponse.json()

        expect(orderJsonResponse).toHaveProperty("orders")
        expect(orderJsonResponse.orders).toHaveLength(1)

        expect(orderJsonResponse.productOrderId[0])
            .toBe(orderPayload.orders[0].productOrderedId)

        expect(orderJsonResponse.message)
            .toBe("Order Placed Successfully")

        orderID = orderJsonResponse.orders[0]

        expect(orderID).toBeTruthy()

    })
    test("Lofin into application using API token", async ({ page }) => {

        await page.addInitScript((value: string) => { window.localStorage.setItem("token", value) }, token)
        await page.goto("https://rahulshettyacademy.com/client/#/auth/login")
        await expect(page).toHaveURL(/dashboard\/dash/)

        await page.getByRole("button",{name:"  ORDERS"}).click()
        const orderRow = page.locator("tbody tr").filter({hasText: orderID})

        await expect(orderRow).toBeVisible()
    })

})





test("Verify successful API login", async ({ request }) => {

    const response = await request.post(URL, {
        data: loginPayload,
        headers: {
            "content-type": "application/json"
        }
    })


    expect(response.status()).toBe(200)

    const responseBody = await response.json()

    expect(responseBody).toHaveProperty("token")
    expect(responseBody).toHaveProperty("userId")
    expect(typeof responseBody.token).toBe("string")

    expect(responseBody.message).toBe("Login Successfully")

})

test("Verify API login with incorrect password", async ({ request }) => {

    const response = await request.post(URL, {
        data: negativeLoginPayload,
        headers: {
            "content-type": "application/json"
        }
    })

    expect(response.status()).toBe(400)

    const responseBody = await response.json()

    expect(responseBody).not.toHaveProperty("token")
    expect(responseBody).not.toHaveProperty("userId")

    expect(responseBody.message).toBe("Incorrect email or password.")


})

test("Verify successful order creation via API", async ({ request }) => {

    const response = await request.post(URL, {
        data: loginPayload,
        headers: {
            "content-type": "application/json"
        }
    })

    expect(response.status()).toBe(200)

    const responseBody = await response.json()

    const token = responseBody.token

    const orderResponse = await request.post(orderURL, {
        data: orderPayload,
        headers: {
            "authorization": token,
            "content-type": "application/json"
        }
    })

    expect(orderResponse.status()).toBe(201)

    const orderJsonResponse = await orderResponse.json()

    console.log(orderJsonResponse)

    expect(orderJsonResponse).toHaveProperty('orders')
    expect(orderJsonResponse.orders).toHaveLength(1)
    expect(orderJsonResponse.productOrderedId[0]).toBe(orderPayload.orders[0].productOrderedId)



})