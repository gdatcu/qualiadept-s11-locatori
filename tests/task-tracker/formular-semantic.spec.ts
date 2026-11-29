import { test, expect } from '@playwright/test';
import { inchidePromoAutomat } from '../helpers/chaos';

test.describe('Task Tracker – formularul cu locatori semantici', () => {
  test.beforeEach(async ({ page }) => {
    await inchidePromoAutomat(page);
    await page.goto('/');
    await expect(page.getByRole('listitem')).toHaveCount(5);
  });

  test('butonul se activează la prima literă', async ({ page }) => {
    const salveaza = page.getByRole('button', { name: 'Salvează', exact: true });
    await expect(salveaza).toBeDisabled();
    await page.getByPlaceholder('validare login').fill('A');
    await expect(salveaza).toBeEnabled();
  });

  test('un task urgent apare cu eticheta Ridicată', async ({ page }) => {
    await page.getByPlaceholder('validare login').fill('Lab – urgent');
    await page.getByLabel('Prioritate', { exact: true }).selectOption('high');
    await page.getByRole('button', { name: 'Salvează', exact: true }).click();

    const rand = page.getByRole('listitem').filter({ hasText: 'Lab – urgent' });
    await expect(rand.getByText('Ridicată', { exact: true })).toBeVisible();
    await expect(page.getByLabel('Prioritate', { exact: true }))
      .toHaveValue('medium');
  });

  test('câmpul golit afișează eroarea', async ({ page }) => {
    const input = page.getByPlaceholder('validare login');
    await input.fill('temporar');
    await input.clear();
    await expect(page.getByText('Numele task-ului nu poate fi gol!'))
      .toBeVisible();
  });
});
