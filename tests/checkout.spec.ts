import { test, expect } from '@playwright/test';

test('cart page shows empty state when no items', async ({ page }) => {
  await page.goto('/cart');
  // Since we use localStorage/cookies, it should be empty by default
  await expect(page.getByText(/Your cart is empty/i)).toBeVisible();
});

test('browse products button works from empty cart', async ({ page }) => {
  await page.goto('/cart');
  await page.click('text=Browse Products');
  await expect(page).toHaveURL(/.*products/);
});
