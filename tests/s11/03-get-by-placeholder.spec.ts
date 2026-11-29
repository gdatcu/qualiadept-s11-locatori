import { test, expect } from '@playwright/test';

test.beforeEach(async ({ page }) => {
  const promo = page.getByRole('button', { name: 'Nu, mulțumesc' });
  await page.addLocatorHandler(promo, async (buton) => {
    await buton.click();
  });
  await page.goto('/');
});

test('placeholder complet și fragment: același câmp', async ({ page }) => {
  const complet = page.getByPlaceholder('ex: Testare validare login...');
  const fragment = page.getByPlaceholder('validare login');

  await complet.fill('Scris prin placeholder');
  await expect(fragment).toHaveValue('Scris prin placeholder');
  await expect(page.getByRole('textbox')).toHaveValue('Scris prin placeholder');
});

test('task nou cu prioritate scăzută, fără testid', async ({ page }) => {
  await expect(page.getByRole('listitem')).toHaveCount(5);
  await page.getByPlaceholder('validare login').fill('Prioritate mică');
  await page.getByLabel('Prioritate', { exact: true }).selectOption('low');
  await page.getByRole('button', { name: 'Salvează', exact: true }).click();

  const rand = page.getByRole('listitem').filter({ hasText: 'Prioritate mică' });
  await expect(rand).toBeVisible();
  await expect(rand.getByText('Scăzută')).toBeVisible();
});
