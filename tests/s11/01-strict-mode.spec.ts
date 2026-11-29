import { test, expect } from '@playwright/test';

test.beforeEach(async ({ page }) => {
  const promo = page.getByRole('button', { name: 'Nu, mulțumesc' });
  await page.addLocatorHandler(promo, async (buton) => {
    await buton.click();
  });
  await page.goto('/');
  await expect(page.getByRole('listitem')).toHaveCount(5);
});

test('un locator ambiguu găsește toate butoanele Șterge', async ({ page }) => {
  const toateButoanele = page.getByRole('button', { name: 'Șterge' });
  await expect(toateButoanele).toHaveCount(5); // toHaveCount nu e strict
});

test('restrâng locatorul la rândul dorit și apoi acționez', async ({ page }) => {
  const rand = page.getByRole('listitem')
    .filter({ hasText: 'fugiat veniam minus' });
  await rand.getByRole('button', { name: 'Șterge' }).click();
  await expect(rand).toHaveCount(0);
  await expect(page.getByRole('listitem')).toHaveCount(4);
});

test('un fragment specific de text face filtrul unic', async ({ page }) => {
  const preaGeneral = page.getByRole('listitem').filter({ hasText: 'et' });
  await expect(preaGeneral).toHaveCount(3);

  const unic = page.getByRole('listitem').filter({ hasText: 'et porro' });
  await expect(unic).toHaveCount(1);
  await expect(unic).toBeVisible();
});
