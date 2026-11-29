import { test, expect } from '@playwright/test';

test.beforeEach(async ({ page }) => {
  const promo = page.getByRole('button', { name: 'Nu, mulțumesc' });
  await page.addLocatorHandler(promo, async (buton) => {
    await buton.click();
  });
  await page.goto('/');
});

test('name ca subșir, exact și regex', async ({ page }) => {
  const subsir = page.getByRole('heading', { name: 'scenarii' });
  const exact = page.getByRole('heading', { name: 'Scenarii', exact: true });
  const regex = page.getByRole('heading', { name: /^Adaugă/ });

  await expect(subsir).toHaveText('Scenarii de Testare (Live)');
  await expect(exact).toHaveCount(0);
  await expect(regex).toHaveText('Adaugă un Scenariu Nou');
});

test('exact: true pentru butonul Salvează', async ({ page }) => {
  const salveaza = page.getByRole('button', { name: 'Salvează', exact: true });
  await expect(salveaza).toBeDisabled();
  await page.getByPlaceholder('ex: Testare validare login...').fill('Exact');
  await expect(salveaza).toBeEnabled();
});

test('un titlu de task poate „fura” o etichetă', async ({ page }) => {
  await expect(page.getByRole('listitem')).toHaveCount(5);
  await page.getByPlaceholder('ex: Testare validare login...')
    .fill('Verific prioritatea');
  await page.getByRole('button', { name: 'Salvează', exact: true }).click();
  await expect(page.getByRole('listitem')).toHaveCount(6);

  await expect(page.getByLabel('Prioritate')).toHaveCount(2);
  await expect(page.getByLabel('Prioritate', { exact: true })).toHaveCount(1);
});
