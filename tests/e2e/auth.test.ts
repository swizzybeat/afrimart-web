import { test, expect } from '@playwright/test';

test('user can see login page', async ({ page }) => {
  await page.goto('/auth/login');
  await expect(page.locator('h2')).toContainText('Sign In');
});

test('user can see register page', async ({ page }) => {
  await page.goto('/auth/register');
  await expect(page.locator('h1')).toContainText('START YOUR');
});
