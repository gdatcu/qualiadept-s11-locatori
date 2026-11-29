import { test, expect } from '@playwright/test';

test('starea inițială a aplicației, citită ca un utilizator', async ({ page }) => {
  const promo = page.getByRole('button', { name: 'Nu, mulțumesc' });
  await page.addLocatorHandler(promo, async (buton) => {
    await buton.click();
  });
  await page.goto('/');

  await expect(page.getByRole('heading', { level: 1 }))
    .toHaveText('QA Task Tracker');
  await expect(page.getByRole('banner').getByText('API Online')).toBeVisible();
  await expect(page.getByRole('heading', { level: 2 })).toHaveText([
    'Adaugă un Scenariu Nou',
    'Scenarii de Testare (Live)',
  ]);
  await expect(page.getByPlaceholder('validare login')).toHaveValue('');
  await expect(page.getByLabel('Prioritate', { exact: true }))
    .toHaveValue('medium');
  await expect(page.getByRole('button', { name: 'Salvează', exact: true }))
    .toBeDisabled();
  await expect(page.getByRole('listitem')).toHaveCount(5);
});
