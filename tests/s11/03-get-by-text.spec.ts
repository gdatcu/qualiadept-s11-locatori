import { test, expect } from '@playwright/test';

test.beforeEach(async ({ page }) => {
  const promo = page.getByRole('button', { name: 'Nu, mulțumesc' });
  await page.addLocatorHandler(promo, async (buton) => {
    await buton.click();
  });
  await page.goto('/');
  await expect(page.getByRole('listitem')).toHaveCount(5);
});

test('getByText găsește și mesajul ascuns', async ({ page }) => {
  const eroare = page.getByText('Numele task-ului nu poate fi gol!');
  await expect(eroare).toHaveCount(1);   // există în DOM
  await expect(eroare).toBeHidden();     // dar nu se vede
  await expect(page.getByText('online')).toHaveText('API Online');
});

test('toate cele 5 task-uri inițiale au prioritatea Medie', async ({ page }) => {
  const lista = page.getByRole('list');
  await expect(lista.getByText('Medie', { exact: true })).toHaveCount(5);
  await expect(lista.getByText('Ridicată', { exact: true })).toHaveCount(0);
});

test('un task urgent schimbă numărătoarea etichetelor', async ({ page }) => {
  await page.getByPlaceholder('validare login').fill('Urgent');
  await page.getByLabel('Prioritate', { exact: true }).selectOption('high');
  await page.getByRole('button', { name: 'Salvează', exact: true }).click();

  const lista = page.getByRole('list');
  await expect(lista.getByText('Ridicată', { exact: true })).toHaveCount(1);
  await expect(lista.getByText('Medie', { exact: true })).toHaveCount(5);
});
