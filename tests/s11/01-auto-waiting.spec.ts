import { test, expect } from '@playwright/test';

test('scriu locatorul rândului înainte să-l creez', async ({ page }) => {
  const promo = page.getByRole('button', { name: 'Nu, mulțumesc' });
  await page.addLocatorHandler(promo, async (buton) => {
    await buton.click();
  });
  await page.goto('/');

  const randViitor = page.getByRole('listitem')
    .filter({ hasText: 'Creat după POST' });
  await expect(randViitor).toHaveCount(0);

  await page.getByPlaceholder('ex: Testare validare login...')
    .fill('Creat după POST');
  await page.getByRole('button', { name: 'Salvează' }).click();

  // Asertarea reîncearcă până când răspunsul POST desenează rândul
  await expect(randViitor).toBeVisible();
  await expect(randViitor.getByText('Medie')).toBeVisible();
});
