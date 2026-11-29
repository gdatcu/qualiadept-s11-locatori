import { test, expect } from '@playwright/test';

test('pop-up-ul are un titlu de nivel 3', async ({ page }) => {
  await page.clock.install();
  await page.goto('/');
  await page.clock.fastForward(6_000);
  await expect(page.getByRole('heading', { level: 3 }))
    .toContainText('Ofertă Specială!');
});

test('checkbox găsit cu un nume parțial regex', async ({ page }) => {
  const promo = page.getByRole('button', { name: 'Nu, mulțumesc' });
  await page.addLocatorHandler(promo, async (buton) => {
    await buton.click();
  });
  await page.goto('/');
  const bifa = page.getByRole('checkbox', { name: /^Finalizat: quis ut nam/ });
  await bifa.check();
  await expect(bifa).toBeChecked();
});

test('selectul de prioritate este accesibil', async ({ page }) => {
  await page.goto('/');
  const select = page.getByTestId('select-task-priority');
  await expect(select).toHaveRole('combobox');
  await expect(select).toHaveAccessibleName('Prioritate');
});
