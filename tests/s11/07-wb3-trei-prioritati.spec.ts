import { test, expect } from '@playwright/test';

const taskuri = [
  { nume: 'Unu – Scăzută', valoare: 'low', eticheta: 'Scăzută' },
  { nume: 'Doi – Medie', valoare: 'medium', eticheta: 'Medie' },
  { nume: 'Trei – Ridicată', valoare: 'high', eticheta: 'Ridicată' },
];

test('trei task-uri cu priorități diferite', async ({ page }) => {
  const promo = page.getByRole('button', { name: 'Nu, mulțumesc' });
  await page.addLocatorHandler(promo, async (buton) => {
    await buton.click();
  });
  await page.goto('/');
  const randuri = page.getByRole('listitem');
  await expect(randuri).toHaveCount(5);

  for (const [i, { nume, valoare, eticheta }] of taskuri.entries()) {
    await page.getByPlaceholder('validare login').fill(nume);
    await page.getByLabel('Prioritate', { exact: true }).selectOption(valoare);
    await page.getByRole('button', { name: 'Salvează', exact: true }).click();
    await expect(randuri).toHaveCount(6 + i);

    const rand = randuri.filter({ hasText: nume });
    await expect(rand.getByText(eticheta, { exact: true })).toBeVisible();
  }
  await expect(randuri).toHaveCount(8);
});
