import { test, expect } from '@playwright/test';

test('două task-uri bifate prin eticheta lor', async ({ page }) => {
  const promo = page.getByRole('button', { name: 'Nu, mulțumesc' });
  await page.addLocatorHandler(promo, async (buton) => {
    await buton.click();
  });
  await page.goto('/');

  const titluri = ['quis ut nam facilis et officia qui', 'et porro tempora'];
  for (const titlu of titluri) {
    await page.getByLabel(`Finalizat: ${titlu}`).check();
  }

  await expect(page.getByRole('checkbox', { checked: true })).toHaveCount(2);
  await expect(page.getByRole('checkbox', { checked: false })).toHaveCount(3);
  for (const titlu of titluri) {
    await expect(page.getByText(titlu, { exact: true })).toHaveClass(/completed/);
  }
});
