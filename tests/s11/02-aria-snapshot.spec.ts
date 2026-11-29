import { test, expect } from '@playwright/test';

test('antetul are titlul de nivel 1 și statusul API', async ({ page }) => {
  await page.goto('/');
  const antet = page.getByRole('banner');
  console.log(await antet.ariaSnapshot());

  await expect(antet).toMatchAriaSnapshot(`
    - banner:
      - heading "QA Task Tracker" [level=1]
      - text: API Online
  `);
});

test('snapshot-ul listei arată structura unui rând', async ({ page }) => {
  const promo = page.getByRole('button', { name: 'Nu, mulțumesc' });
  await page.addLocatorHandler(promo, async (buton) => {
    await buton.click();
  });
  await page.goto('/');
  await expect(page.getByRole('listitem')).toHaveCount(5);
  console.log(await page.getByRole('list').ariaSnapshot());

  const randul3 = page.getByRole('listitem').filter({ hasText: 'fugiat veniam' });
  await expect(randul3.getByRole('button', { name: 'Șterge' })).toBeEnabled();
});
