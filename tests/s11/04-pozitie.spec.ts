import { test, expect } from '@playwright/test';

test('task-ul nou este ultimul rând din listă', async ({ page }) => {
  const promo = page.getByRole('button', { name: 'Nu, mulțumesc' });
  await page.addLocatorHandler(promo, async (buton) => {
    await buton.click();
  });
  await page.goto('/');
  const randuri = page.getByRole('listitem');
  await expect(randuri).toHaveCount(5);

  await page.getByPlaceholder('validare login').fill('Apare la final');
  await page.getByRole('button', { name: 'Salvează', exact: true }).click();

  // Poziția ESTE cerința: last() este potrivit aici
  await expect(randuri.last()).toContainText('Apare la final');
  await expect(randuri.filter({ hasText: 'Apare la final' })).toHaveCount(1);
});
