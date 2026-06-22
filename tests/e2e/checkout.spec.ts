import { test, expect } from '@playwright/test';

test.describe('E2E Checkout Flow', () => {
  test('should navigate through the partial purchase flow', async ({ page }) => {
    // 1. Browse Products
    await page.goto('/products');
    await expect(page.locator('h1').getByText('Marketplace')).toBeVisible();

    // 2. View Cart
    await page.goto('/cart');
    // The cart might be empty, so we check for either "Your cart is empty" or "Shopping Cart"
    const heading = page.getByRole('heading');
    await expect(heading.first()).toBeVisible();

    const headingText = await heading.first().innerText();
    if (headingText.includes('Shopping Cart')) {
        // 3. Proceed to Checkout (Should redirect to login if not authenticated)
        await page.getByRole('link', { name: /Checkout/i }).click();
        await expect(page).toHaveURL(/\/auth\/login/);
    } else {
        expect(headingText).toContain('Your cart is empty');
    }
  });
});

test.describe('Role-Based Access Control', () => {
  test('unauthenticated user is redirected from orders', async ({ page }) => {
    await page.goto('/orders');
    await expect(page).toHaveURL(/\/auth\/login/);
  });

  test('unauthenticated user is redirected from vendor dashboard', async ({ page }) => {
    await page.goto('/vendor/dashboard');
    await expect(page).toHaveURL(/\/auth\/login/);
  });
});
