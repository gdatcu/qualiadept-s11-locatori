import { test, expect } from '@playwright/test';

test('ștergerea tuturor task-urilor care conțin cuvântul „et”', async ({ page }) => {
  const promo = page.getByRole('button', { name: 'Nu, mulțumesc' });
  await page.addLocatorHandler(promo, async (buton) => {
    await buton.click();
  });
  await page.goto('/');
  await expect(page.getByRole('listitem')).toHaveCount(5);

  const cuEt = page.getByRole('listitem').filter({ hasText: /\bet\b/ });
  await expect(cuEt).toHaveCount(3);

  for (let ramase = 3; ramase > 0; ramase--) {
    await cuEt.first().getByRole('button', { name: 'Șterge' }).click();
    await expect(cuEt).toHaveCount(ramase - 1);
  }
  await expect(page.getByRole('listitem')).toContainText([
    'delectus aut autem',
    'fugiat veniam minus',
  ]);
});
