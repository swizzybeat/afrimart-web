import { test, expect } from '@playwright/test';

test('critical user flow: browsing and cart', async ({ page }) => {
  await page.goto('/');
  await expect(page.locator('h1')).toContainText('Commerce');
  await page.goto('/products');
  await expect(page.locator('h1')).toContainText('Marketplace');
});

test('cart page accessibility', async ({ page }) => {
  await page.goto('/cart');
  // Since we have no backend, it should show the empty cart state
  await expect(page.getByText('Your cart is empty')).toBeVisible();
  await expect(page.locator('h2')).toContainText('Your cart is empty');
});

test('checkout protection', async ({ page }) => {
  await page.goto('/checkout');
  await page.waitForURL('**/auth/login');
  await expect(page).toHaveURL(/.*login/);
});
