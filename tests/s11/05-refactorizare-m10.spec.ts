import { test, expect } from '@playwright/test';

test.describe('Task Tracker – validare și priorități (refactorizat S11)', () => {
  test.beforeEach(async ({ page }) => {
    const promo = page.getByRole('button', { name: 'Nu, mulțumesc' });
    await page.addLocatorHandler(promo, async (buton) => {
      await buton.click();
    });
    await page.goto('/');
    await expect(page.getByRole('listitem')).toHaveCount(5);
  });

  test('câmpul golit afișează eroarea și blochează salvarea', async ({ page }) => {
    const input = page.getByPlaceholder('validare login');
    await input.fill('Text temporar');
    await input.clear();
    await expect(page.getByText('Numele task-ului nu poate fi gol!'))
      .toBeVisible();
    await expect(
      page.getByRole('button', { name: 'Salvează', exact: true }),
    ).toBeDisabled();
  });

  const prioritati = [
    { valoare: 'low', eticheta: 'Scăzută' },
    { valoare: 'medium', eticheta: 'Medie' },
    { valoare: 'high', eticheta: 'Ridicată' },
  ];

  for (const { valoare, eticheta } of prioritati) {
    test(`task cu prioritatea ${eticheta}, afișat corect`, async ({ page }) => {
      const nume = `Task ${eticheta}`;
      await page.getByPlaceholder('validare login').fill(nume);
      await page.getByLabel('Prioritate', { exact: true }).selectOption(valoare);
      await page.getByRole('button', { name: 'Salvează', exact: true }).click();

      const rand = page.getByRole('listitem').filter({ hasText: nume });
      await expect(rand).toBeVisible();
      await expect(rand.getByText(eticheta, { exact: true })).toBeVisible();
      await expect(rand).toHaveAttribute('data-priority', valoare);
    });
  }
});
