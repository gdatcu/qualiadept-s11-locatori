import { test, expect } from '@playwright/test';

test('pop-up-ul promo nu are rolul dialog', async ({ page }) => {
  await page.clock.install();          // controlăm timer-ul aleatoriu (S10)
  await page.goto('/');
  await page.clock.fastForward(6_000); // pop-up-ul apare sigur până la 6 s

  const titlu = page.getByRole('heading', { name: 'Ofertă Specială' });
  await expect(titlu).toBeVisible();
  await expect(page.getByRole('dialog')).toHaveCount(0); // golul de a11y

  await page.getByRole('button', { name: 'Nu, mulțumesc' }).click();
  await expect(titlu).toBeHidden();
});
