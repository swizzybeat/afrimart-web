import { test, expect } from '@playwright/test';

test('homepage has title and links', async ({ page }) => {
  await page.goto('/');

  // Expect a title "to contain" a substring.
  await expect(page).toHaveTitle(/Afrimart/);

  // Check for some main elements
  await expect(page.getByText('Commerce Reimagined')).toBeVisible();
  await expect(page.getByRole('link', { name: 'Explore Map' })).toBeVisible();
});

test('navigation to login works', async ({ page }) => {
  await page.goto('/');
  await page.getByRole('link', { name: 'Sign In' }).click();
  await expect(page).toHaveURL(/\/auth\/login/);
  await expect(page.getByRole('heading', { name: 'Sign In' })).toBeVisible();
});
