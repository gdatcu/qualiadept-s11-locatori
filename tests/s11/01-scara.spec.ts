import { test, expect } from '@playwright/test';

test.beforeEach(async ({ page }) => {
  const promo = page.getByRole('button', { name: 'Nu, mulțumesc' });
  await page.addLocatorHandler(promo, async (buton) => {
    await buton.click();
  });
  await page.goto('/');
});

test('trei locatori diferiți indică același select', async ({ page }) => {
  const prinTestId = page.getByTestId('select-task-priority');
  const prinEticheta = page.getByLabel('Prioritate', { exact: true });
  const prinRol = page.getByRole('combobox', { name: 'Prioritate' });

  await prinRol.selectOption('high');
  await expect(prinTestId).toHaveValue('high');
  await expect(prinEticheta).toHaveValue('high');
});
