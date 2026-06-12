import { test, expect } from '@playwright/test';

test('has title', async ({ page }) => {
  await page.goto('/');
  await expect(page).toHaveTitle(/Afrimart/);
});

test('can navigate to login page', async ({ page }) => {
  await page.goto('/');
  await page.click('text=Sign In');
  await expect(page).toHaveURL(/\/auth\/login/);
  await expect(page.locator('h2')).toContainText('Sign In');
});

test('mobile menu works', async ({ page }) => {
  await page.setViewportSize({ width: 375, height: 667 });
  await page.goto('/');

  // Mobile menu button should be visible
  const menuButton = page.locator('button:has(svg.lucide-menu)');
  await expect(menuButton).toBeVisible();

  // Click menu button
  await menuButton.click();

  // Check if drawer is open and contains links
  await expect(page.locator('text=Near Me')).toBeVisible();
  await expect(page.locator('text=Join Afrimart')).toBeVisible();
});
