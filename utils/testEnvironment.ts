export function getTestCredentials(): { email: string; password: string } {
    const email = process.env.TEST_EMAIL
    const password = process.env.TEST_PASSWORD
    if (!email || !password) {
        throw new Error('Set TEST_EMAIL and TEST_PASSWORD in your local environment or CI credentials.')
    }
    return { email, password }
}

export function getBaseUrl(): string {
    return process.env.BASE_URL || 'https://rahulshettyacademy.com/client'
}
