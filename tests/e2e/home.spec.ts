import { test, expect } from '@playwright/test';

test('homepage has title and links', async ({ page }) => {
  await page.goto('/');
  await expect(page).toHaveTitle(/Afrimart/);

  const exploreButton = page.getByRole('link', { name: /Explore Map/i });
  await expect(exploreButton).toBeVisible();
});

test('navigation to login page', async ({ page }) => {
  await page.goto('/');
  // Assuming there is a login link in the navbar
  const loginLink = page.getByRole('link', { name: /Login/i }).first();
  if (await loginLink.isVisible()) {
    await loginLink.click();
    await expect(page).toHaveURL(/\/auth\/login/);
  }
});
