import { test, expect } from '@playwright/test';

test('Verify Playwright homepage title', async ({ page }) => {
  await page.goto('https://playwright.dev/');

  // Expect a title "to contain" a substring.
  await expect(page).toHaveTitle(/Playwright/);
});

test('Verify navigation to Playwright installation guide', async ({ page }) => {
  await page.goto('https://playwright.dev/');

  // Click the Verify navigation to Playwright installation guide.
  await page.getByRole('link', { name: 'Get started' }).click();

  // Expects page to have a heading with the name of Installation.
  await expect(page.getByRole('heading', { name: 'Installation' })).toBeVisible();
});
