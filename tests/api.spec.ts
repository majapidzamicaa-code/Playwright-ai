import { test, expect, APIRequestContext } from '@playwright/test'
import { getBaseUrl, getTestCredentials } from '../utils/testEnvironment'

const loginUrl = 'https://rahulshettyacademy.com/api/ecom/auth/login'
const createOrderUrl = 'https://rahulshettyacademy.com/api/ecom/order/create-order'
const orderPayload = {
    orders: [{ country: 'Argentina', productOrderedId: '6960eac0c941646b7a8b3e68' }]
}

async function authenticate(request: APIRequestContext): Promise<string> {
    const { email, password } = getTestCredentials()
    const response = await request.post(loginUrl, {
        data: { userEmail: email, userPassword: password }
    })
    expect(response.status()).toBe(200)
    const body = await response.json()
    expect(body.token).toEqual(expect.any(String))
    expect(body.token.trim()).not.toBe('')
    expect(body.userId).toEqual(expect.any(String))
    expect(body.userId.trim()).not.toBe('')
    expect(body.message).toBe('Login Successfully')
    return body.token
}

async function createOrder(request: APIRequestContext, token: string): Promise<string> {
    const response = await request.post(createOrderUrl, {
        data: orderPayload,
        headers: { authorization: token }
    })
    expect(response.status()).toBe(201)
    const body = await response.json()
    expect(body.orders).toHaveLength(1)
    // Candidate contract from the original integration test; confirm against the live response.
    expect(body.productOrderId).toEqual([orderPayload.orders[0].productOrderedId])
    expect(body.message).toBe('Order Placed Successfully')
    expect(body.orders[0]).toEqual(expect.any(String))
    expect(body.orders[0].trim()).not.toBe('')
    return body.orders[0]
}

test.describe('API authentication and orders', { tag: '@regression' }, () => {
    test('Verify successful API authentication with valid credentials', async ({ request }) => {
        await authenticate(request)
    })

    test('Verify API authentication rejects an incorrect password', async ({ request }) => {
        const { email } = getTestCredentials()
        const response = await request.post(loginUrl, {
            data: { userEmail: email, userPassword: 'WrongPassword123' }
        })
        expect(response.status()).toBe(400)
        const body = await response.json()
        expect(body).not.toHaveProperty('token')
        expect(body).not.toHaveProperty('userId')
        expect(body.message).toBe('Incorrect email or password.')
    })

    test('Verify an authenticated user can create an order via API', async ({ request }) => {
        await createOrder(request, await authenticate(request))
    })

    test('Verify an API-created order is displayed in the UI', async ({ request, page }) => {
        const token = await authenticate(request)
        const orderId = await createOrder(request, token)
        await page.addInitScript((value: string) => {
            window.localStorage.setItem('token', value)
        }, token)
        await page.goto(`${getBaseUrl().replace(/\/$/, '')}/#/auth/login`, { waitUntil: 'domcontentloaded' })
        await expect(page).toHaveURL(/dashboard\/dash/)
        await page.getByRole('button', { name: 'ORDERS' }).click()
        const orderRow = page.locator('tbody tr').filter({ hasText: orderId })
        await expect(orderRow).toHaveCount(1)
        await expect(orderRow).toBeVisible()
    })
})
