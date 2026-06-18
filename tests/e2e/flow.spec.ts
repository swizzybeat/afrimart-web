import { test, expect } from '@playwright/test';

test.describe('Authentication and Cart Flow', () => {
  test('should allow user to view products and see empty cart', async ({ page }) => {
    await page.goto('/');

    // Navigate to products
    await page.click('text=Explore Map');
    await expect(page).toHaveURL(/\/map/);

    await page.goto('/products');

    // Check cart
    await page.click('button[aria-label="Cart"], a[href="/cart"]');
    await expect(page).toHaveURL(/\/cart/);
    await expect(page.locator('text=Your cart is empty')).toBeVisible();
  });

  test('login page elements are present', async ({ page }) => {
    await page.goto('/auth/login');
    await expect(page.locator('h2')).toContainText('Sign In');
    await expect(page.locator('button[type="submit"]')).toBeVisible();
  });
});
