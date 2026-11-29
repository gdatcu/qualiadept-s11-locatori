import { test, expect } from '@playwright/test';

test.beforeEach(async ({ page }) => {
  const promo = page.getByRole('button', { name: 'Nu, mulțumesc' });
  await page.addLocatorHandler(promo, async (buton) => {
    await buton.click();
  });
});

test('mesajul de eroare apare după golirea câmpului', async ({ page }) => {
  const eroare = page.getByText('Numele task-ului nu poate fi gol!');
  const input = page.getByPlaceholder('ex: Testare validare login...');
  await page.goto('/');

  await expect(eroare).toBeHidden();
  await input.fill('A');
  await input.clear();
  await expect(eroare).toBeVisible();
});

test('niciun task nu este finalizat la pornire', async ({ page }) => {
  await page.goto('/');
  await expect(page.getByRole('checkbox')).toHaveCount(5);
  await expect(page.getByRole('checkbox', { checked: true })).toHaveCount(0);
});

test('antetul și butonul, cu locatori semantici', async ({ page }) => {
  await page.goto('/');
  await expect(
    page.getByRole('heading', { name: 'QA Task Tracker', level: 1 }),
  ).toBeVisible();
  await expect(page.getByText('API Online')).toBeVisible();
  await expect(
    page.getByRole('button', { name: 'Salvează', exact: true }),
  ).toBeDisabled();
});
