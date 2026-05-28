import { test, expect } from '@playwright/test';

test('login page has heading', async ({ page }) => {
  await page.goto('/auth/login');
  await expect(page.getByRole('heading', { name: /sign in/i })).toBeVisible();
});

test('register page has heading', async ({ page }) => {
    await page.goto('/auth/register');
    await expect(page.getByRole('heading', { name: /start your journey/i })).toBeVisible();
});
