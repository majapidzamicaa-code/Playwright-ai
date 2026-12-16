import { test, expect } from '@playwright/test'

test.skip("Demonstrate a skipped test", async () => {
    console.log("Demonstrate a skipped test")
})

test.fixme("Demonstrate a test marked for future correction", async () => {
    console.log("Demonstrate a test marked for future correction")
})

test.fail("Demonstrate an expected assertion failure", async () => {
    expect(25).toBe(20)
})

test("Demonstrate standard assertion execution", async () => {
    expect(2 + 2).toBe(4)
})
