import { test, expect } from '@playwright/test';

test.beforeEach(async ({ page }) => {
  const promo = page.getByRole('button', { name: 'Nu, mulțumesc' });
  await page.addLocatorHandler(promo, async (buton) => {
    await buton.click();
  });
  await page.goto('/');
  await expect(page.getByRole('listitem')).toHaveCount(5);
});

test('pagina are structura așteptată de un cititor de ecran', async ({ page }) => {
  await expect(page.getByRole('banner')).toBeVisible();
  await expect(page.getByRole('main')).toBeVisible();
  await expect(page.getByRole('heading', { level: 1 }))
    .toHaveText('QA Task Tracker');
  await expect(page.getByRole('heading', { level: 2 })).toHaveCount(2);
  await expect(page.getByRole('textbox')).toHaveCount(1);
  await expect(page.getByRole('combobox')).toHaveCount(1);
  await expect(page.getByRole('list')).toHaveCount(1);
  await expect(page.getByRole('checkbox')).toHaveCount(5);
});

test('cele două secțiuni au titlurile corecte, în ordine', async ({ page }) => {
  await expect(page.getByRole('heading', { level: 2 })).toHaveText([
    'Adaugă un Scenariu Nou',
    'Scenarii de Testare (Live)',
  ]);
});
