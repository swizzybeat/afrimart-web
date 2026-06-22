import { test, expect } from '@playwright/test';

test('homepage has correct title and links', async ({ page }) => {
  await page.goto('/');
  await expect(page).toHaveTitle(/Afrimart/);

  const exploreButton = page.getByRole('link', { name: /Explore Map/i });
  await expect(exploreButton).toBeVisible();
});

test('navigation to products works', async ({ page }) => {
  await page.goto('/');
  await page.getByRole('link', { name: 'Products' }).click();
  await expect(page).toHaveURL(/\/products/);
  await expect(page.locator('h1').getByText('Marketplace')).toBeVisible();
});
