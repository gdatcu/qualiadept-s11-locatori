import { test, expect } from '@playwright/test';

test('imaginea rucsacului are textul alternativ corect', async ({ page }) => {
  await page.goto('/');
  await page.getByPlaceholder('Username').fill('standard_user');
  await page.getByPlaceholder('Password').fill('secret_sauce');
  await page.getByRole('button', { name: 'Login' }).click();

  await expect(page.getByText('Products', { exact: true })).toBeVisible();
  await expect(page.getByAltText('Sauce Labs Backpack')).toBeVisible();
});
