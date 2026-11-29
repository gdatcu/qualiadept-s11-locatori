import { test, expect } from '@playwright/test';

test('spinner-ul dispare când sosesc datele', async ({ page }) => {
  const promo = page.getByRole('button', { name: 'Nu, mulțumesc' });
  await page.addLocatorHandler(promo, async (buton) => {
    await buton.click();
  });
  await page.goto('/');

  await expect(page.getByTestId('loading-spinner')).toBeHidden();
  const lista = page.getByTestId('task-list');
  await expect(lista.getByRole('listitem')).toHaveCount(5);
});

test('testid-ul unui task nou se schimbă la fiecare rulare', async ({ page }) => {
  const promo = page.getByRole('button', { name: 'Nu, mulțumesc' });
  await page.addLocatorHandler(promo, async (buton) => {
    await buton.click();
  });
  await page.goto('/');
  await page.getByPlaceholder('validare login').fill('ID dinamic');
  await page.getByRole('button', { name: 'Salvează', exact: true }).click();

  const buton = page.getByRole('listitem').filter({ hasText: 'ID dinamic' })
    .getByRole('button', { name: 'Șterge' });
  const testId = await buton.getAttribute('data-testid');
  console.log(testId);                    // ex: delete-btn-1764432000123
  expect(testId).toMatch(/^delete-btn-\d{13}$/);
});
