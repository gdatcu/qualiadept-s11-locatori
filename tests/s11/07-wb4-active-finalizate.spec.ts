import { test, expect } from '@playwright/test';

test('numărătoarea task-urilor active și finalizate', async ({ page }) => {
  const promo = page.getByRole('button', { name: 'Nu, mulțumesc' });
  await page.addLocatorHandler(promo, async (buton) => {
    await buton.click();
  });
  await page.goto('/');

  const randuri = page.getByRole('listitem');
  const bifat = page.getByRole('checkbox', { checked: true });
  const finalizate = randuri.filter({ has: bifat });
  const active = randuri.filter({ hasNot: bifat });

  for (const fragment of ['delectus', 'fugiat', 'laboriosam']) {
    await randuri.filter({ hasText: fragment }).getByRole('checkbox').check();
  }
  await expect(finalizate).toHaveCount(3);
  await expect(active).toHaveCount(2);

  await randuri.filter({ hasText: 'fugiat' }).getByRole('checkbox').uncheck();
  await expect(finalizate).toHaveCount(2);
  await expect(active).toHaveCount(3);
});
