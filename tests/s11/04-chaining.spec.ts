import { test, expect } from '@playwright/test';

test.beforeEach(async ({ page }) => {
  const promo = page.getByRole('button', { name: 'Nu, mulțumesc' });
  await page.addLocatorHandler(promo, async (buton) => {
    await buton.click();
  });
  await page.goto('/');
  await expect(page.getByRole('listitem')).toHaveCount(5);
});

test('checkbox-ul, eticheta și butonul unui rând', async ({ page }) => {
  const rand = page.getByRole('listitem')
    .filter({ hasText: 'quis ut nam facilis' });

  await expect(rand.getByText('Medie', { exact: true })).toBeVisible();
  await rand.getByRole('checkbox').check();
  await expect(rand.getByRole('checkbox')).toBeChecked();

  await rand.getByRole('button', { name: 'Șterge' }).click();
  await expect(rand).toHaveCount(0);
});

test('un task nou se bifează prin rândul lui', async ({ page }) => {
  await page.getByPlaceholder('validare login').fill('Rând pentru chaining');
  await page.getByRole('button', { name: 'Salvează', exact: true }).click();

  const rand = page.getByRole('listitem')
    .filter({ hasText: 'Rând pentru chaining' });
  await rand.getByRole('checkbox').check();
  await expect(rand.getByText('Rând pentru chaining')).toHaveClass(/completed/);
});
