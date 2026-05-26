import { test, expect } from '@playwright/test';

test('login page loads and has heading', async ({ page }) => {
  await page.goto('/auth/login');
  await expect(page.getByRole('heading', { name: /Sign In/i })).toBeVisible();
});

test('can fill login form', async ({ page }) => {
  await page.goto('/auth/login');
  await page.fill('input[type="email"]', 'test@example.com');
  await page.fill('input[type="password"]', 'password123');
  // Just verify they are filled, we don't necessarily need to submit if no backend is running
  expect(await page.inputValue('input[type="email"]')).toBe('test@example.com');
});
