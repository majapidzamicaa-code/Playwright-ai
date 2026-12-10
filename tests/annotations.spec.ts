import { test, expect } from '@playwright/test'

test.skip("Test1", async () => {
    console.log("Test1")
})

test.fixme("Test2", async () => {
    console.log("Test2")
})

test.fail("Test3", async () => {
    expect(25).toBe(20)
})

test("Test4", async () => {
    console.log("Test4")
})