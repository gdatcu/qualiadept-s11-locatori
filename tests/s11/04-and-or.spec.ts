import { test, expect } from '@playwright/test';

test.beforeEach(async ({ page }) => {
  const promo = page.getByRole('button', { name: 'Nu, mulțumesc' });
  await page.addLocatorHandler(promo, async (buton) => {
    await buton.click();
  });
  await page.goto('/');
});

test('and(): checkbox-ul care are „porro” în etichetă', async ({ page }) => {
  const bifa = page.getByRole('checkbox').and(page.getByLabel(/porro/));
  await expect(bifa).toHaveCount(1);
});

test('or(): pagina ajunge într-o stare finală cunoscută', async ({ page }) => {
  const primulRand = page.getByRole('listitem').first();
  const eroare = page.getByText('Eroare la aducerea datelor!');
  await expect(primulRand.or(eroare)).toBeVisible();
});
