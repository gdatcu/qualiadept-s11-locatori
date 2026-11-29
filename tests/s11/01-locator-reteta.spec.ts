import { test, expect } from '@playwright/test';

test.beforeEach(async ({ page }) => {
  const promo = page.getByRole('button', { name: 'Nu, mulțumesc' });
  await page.addLocatorHandler(promo, async (buton) => {
    await buton.click();
  });
});

test('un locator este reevaluat la fiecare folosire', async ({ page }) => {
  // Rețeta există înainte ca pagina să fie încărcată: nu se caută nimic încă
  const randuri = page.getByRole('listitem');
  const input = page.getByPlaceholder('ex: Testare validare login...');
  const salveaza = page.getByRole('button', { name: 'Salvează' });

  await page.goto('/');
  await expect(randuri).toHaveCount(5);   // prima căutare, cu reîncercare

  await input.fill('Rând adăugat de test');
  await salveaza.click();
  await expect(randuri).toHaveCount(6);   // aceeași rețetă, DOM nou

  await page.reload();
  await expect(randuri).toHaveCount(5);   // date proaspete de la server
});

test('rândul adăugat dispare după ștergere', async ({ page }) => {
  const randuri = page.getByRole('listitem');
  await page.goto('/');
  await expect(randuri).toHaveCount(5);

  await page.getByPlaceholder('ex: Testare validare login...').fill('De șters');
  await page.getByRole('button', { name: 'Salvează' }).click();
  await expect(randuri).toHaveCount(6);

  const randNou = randuri.filter({ hasText: 'De șters' });
  await randNou.getByRole('button', { name: 'Șterge' }).click();
  await expect(randuri).toHaveCount(5);
});
