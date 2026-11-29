import { test, expect } from '@playwright/test';

test.describe('Task Tracker – pop-up-ul Chaos, cu locatori semantici', () => {
  test.beforeEach(async ({ page }) => {
    await page.clock.install();
    await page.goto('/');
    await expect(page.getByRole('listitem')).toHaveCount(5);
  });

  test('pop-up-ul apare după cel mult 6 secunde', async ({ page }) => {
    const titlu = page.getByRole('heading', { name: 'Ofertă Specială' });
    await expect(titlu).toBeHidden();
    await page.clock.fastForward(6_000);
    await expect(titlu).toBeVisible();
  });

  test('butonul „Nu, mulțumesc” închide pop-up-ul', async ({ page }) => {
    await page.clock.fastForward(6_000);
    await page.getByRole('button', { name: 'Nu, mulțumesc' }).click();
    await expect(page.getByRole('heading', { level: 3 })).toHaveCount(0);
    await page.getByPlaceholder('validare login').fill('După pop-up');
    await expect(page.getByRole('button', { name: 'Salvează', exact: true }))
      .toBeEnabled();
  });
});
