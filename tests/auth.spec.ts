import { test, expect } from '@playwright/test';

test.describe('Auth Flow', () => {
  test('should show login page', async ({ page }) => {
    await page.goto('/auth/login');
    await expect(page.locator('h2')).toContainText('Sign In');
  });

  test('should show registration page', async ({ page }) => {
    await page.goto('/auth/register');
    await expect(page.locator('h1')).toContainText('START YOUR JOURNEY');
  });
});
