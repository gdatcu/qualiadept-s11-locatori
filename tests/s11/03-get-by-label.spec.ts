import { test, expect } from '@playwright/test';

test.beforeEach(async ({ page }) => {
  const promo = page.getByRole('button', { name: 'Nu, mulțumesc' });
  await page.addLocatorHandler(promo, async (buton) => {
    await buton.click();
  });
  await page.goto('/');
  await expect(page.getByRole('listitem')).toHaveCount(5);
});

test('prioritatea se alege prin eticheta selectului', async ({ page }) => {
  const prioritate = page.getByLabel('Prioritate', { exact: true });
  await expect(prioritate).toHaveValue('medium');
  await prioritate.selectOption({ label: 'Ridicată' });
  await expect(prioritate).toHaveValue('high');
});

test('un task se bifează prin eticheta checkbox-ului', async ({ page }) => {
  const bifa = page.getByLabel('Finalizat: et porro tempora');
  await bifa.check();
  await expect(bifa).toBeChecked();
});

test('câmpul de nume nu are etichetă (defectul A11Y-01)', async ({ page }) => {
  await expect(page.getByLabel('Numele task-ului')).toHaveCount(0);
});
