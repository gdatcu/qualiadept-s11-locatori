import { test, expect } from '@playwright/test';

test.beforeEach(async ({ page }) => {
  const promo = page.getByRole('button', { name: 'Nu, mulțumesc' });
  await page.addLocatorHandler(promo, async (buton) => {
    await buton.click();
  });
  await page.goto('/');
});

test('câmpul golit afișează eroarea și blochează salvarea', async ({ page }) => {
  const input = page.getByPlaceholder('validare login');
  await input.fill('Text temporar');
  await input.clear();
  await expect(page.getByText('Numele task-ului nu poate fi gol!')).toBeVisible();
  await expect(
    page.getByRole('button', { name: 'Salvează', exact: true }),
  ).toBeDisabled();
});

test('statusul API este afișat în antet', async ({ page }) => {
  const antet = page.getByRole('banner');
  await expect(antet.getByText('API Online')).toBeVisible();
});

test('task-ul 5 are prioritatea Medie', async ({ page }) => {
  const rand = page.getByRole('listitem').filter({ hasText: 'laboriosam' });
  await expect(rand.getByText('Medie', { exact: true })).toBeVisible();
});
