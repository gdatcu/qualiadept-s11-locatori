import { test, expect } from '@playwright/test';

test('lista are 5 rânduri, fără CSS și fără XPath', async ({ page }) => {
  await page.goto('/');
  const lista = page.getByTestId('task-list');
  await expect(lista.getByRole('listitem')).toHaveCount(5);
});

test('butonul de salvare, găsit după rol și nume', async ({ page }) => {
  await page.goto('/');
  const salveaza = page.getByRole('button', { name: 'Salvează', exact: true });
  await expect(salveaza).toBeDisabled();
  await expect(salveaza).toHaveText('Salvează');
});
