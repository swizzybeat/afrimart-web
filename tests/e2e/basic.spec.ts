import { test, expect } from '@playwright/test';

test('basic navigation and landing page elements', async ({ page }) => {
  await page.goto('/');
  await expect(page).toHaveTitle(/Afrimart/);

  // Check if main heading is present
  const heading = page.getByRole('heading', { name: /Commerce/i });
  await expect(heading).toBeVisible();

  // Check if Explore Map button exists
  const exploreButton = page.getByRole('link', { name: /Explore Map/i });
  await expect(exploreButton).toBeVisible();
});

test('login page elements', async ({ page }) => {
  await page.goto('/auth/login');

  await expect(page.getByRole('heading', { name: /Sign In/i })).toBeVisible();
  await expect(page.getByLabel(/Email Address/i)).toBeVisible();
  await expect(page.getByLabel(/Password/i)).toBeVisible();
});
